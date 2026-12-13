use laravel::inertia::{self, Page, props};

use crate::models::Todo;

pub async fn index() -> laravel::Result<Page> {
    let todos = Todo::query().order_by(Todo::id).get().await?;

    Ok(inertia::render("Lessons/Index", props! { todos }))
}
