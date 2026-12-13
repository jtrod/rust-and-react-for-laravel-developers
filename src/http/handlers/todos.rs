use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;
use laravel::validation::{Rule, Rules, ValidatesRequest};

use crate::http::visitor;
use crate::models::Todo;

#[laravel::input(fills = Todo)]
pub struct NewTodo {
    #[validate(required, max_length(255))]
    pub title: String,
    #[validate(max_length(64))]
    pub lesson_slug: Option<String>,
}

impl ValidatesRequest for NewTodo {
    async fn authorize(_request: &Request) -> laravel::Result<bool> {
        Ok(true)
    }

    async fn rules(&self, request: &Request, rules: Rules) -> laravel::Result<Rules> {
        let visitor = visitor(request.session()?);

        Ok(rules.field(
            "lesson_slug",
            [Rule::unique(Todo::lesson_slug).filter(Todo::visitor.eq(visitor))],
        ))
    }
}

#[laravel::input(fills = Todo)]
#[validate(anyone)]
pub struct EditTodo {
    #[validate(required, max_length(255))]
    pub title: String,
}

pub async fn index(session: Session) -> laravel::Result<Page> {
    let todos = Todo::of(&visitor(&session)).await?;

    Ok(inertia::render("Todos/Index", props! { todos }))
}

pub async fn store(session: Session, Valid(input): Valid<NewTodo>) -> laravel::Result<Redirect> {
    create!(Todo {
        visitor: visitor(&session),
        ..input
    })
    .await?;

    Ok(Redirect::back())
}

pub async fn update(session: Session, mut todo: Todo, Valid(input): Valid<EditTodo>) -> laravel::Result<Redirect> {
    laravel::abort_unless(todo.visitor == visitor(&session), 404)?;

    update!(todo { ..input }).await?;

    Ok(redirect!(index))
}

pub async fn destroy(session: Session, todo: Todo) -> laravel::Result<Redirect> {
    laravel::abort_unless(todo.visitor == visitor(&session), 404)?;

    todo.delete().await?;

    Ok(redirect!(index))
}
