use laravel::inertia::{self, Page, props};
use laravel::prelude::*;

use crate::http::visitor;
use crate::models::Todo;

pub async fn index(session: Session) -> laravel::Result<Page> {
    let todos = Todo::of(&visitor(&session)).await?;

    Ok(inertia::render("Lessons/Index", props! { todos }))
}
