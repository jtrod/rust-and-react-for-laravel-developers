use laravel::model::{Faker, IntoCreate, create, factory, model};
use laravel::str;
use laravel::time::Timestamp;

#[model]
pub struct Todo {
    pub id: u64,
    pub title: String,
    pub lesson_slug: Option<String>,
    pub completed_at: Option<Timestamp>,
    #[serde(skip)]
    pub visitor: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

impl Todo {
    pub async fn of(visitor: &str) -> laravel::Result<Vec<Todo>> {
        Todo::query()
            .filter(Todo::visitor.eq(visitor))
            .order_by(Todo::id)
            .get()
            .await
    }
}

#[factory(Todo)]
pub struct TodoFactory;

impl TodoFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Todo> {
        create!(Todo {
            title: fake.sentence(),
            visitor: str::uuid().to_string(),
        })
    }

    pub fn completed(self) -> Self {
        self.state(|todo, _| todo.completed_at(laravel::now()))
    }

    pub fn of(self, visitor: impl Into<String>) -> Self {
        let visitor = visitor.into();

        self.state(move |todo, _| todo.visitor(&visitor))
    }
}
