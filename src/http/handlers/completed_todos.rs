use laravel::model::update;
use laravel::prelude::*;

use crate::models::Todo;

pub async fn store(mut todo: Todo) -> laravel::Result<Redirect> {
    update!(todo {
        completed_at: laravel::now()
    })
    .await?;

    Ok(Redirect::back())
}

pub async fn destroy(mut todo: Todo) -> laravel::Result<Redirect> {
    update!(todo { completed_at: None }).await?;

    Ok(Redirect::back())
}
