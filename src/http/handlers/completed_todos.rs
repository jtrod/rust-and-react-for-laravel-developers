use laravel::model::update;
use laravel::prelude::*;

use crate::http::visitor;
use crate::models::Todo;

pub async fn store(session: Session, mut todo: Todo) -> laravel::Result<Redirect> {
    laravel::abort_unless(todo.visitor == visitor(&session), 404)?;

    update!(todo {
        completed_at: laravel::now()
    })
    .await?;

    Ok(Redirect::back())
}

pub async fn destroy(session: Session, mut todo: Todo) -> laravel::Result<Redirect> {
    laravel::abort_unless(todo.visitor == visitor(&session), 404)?;

    update!(todo { completed_at: None }).await?;

    Ok(Redirect::back())
}
