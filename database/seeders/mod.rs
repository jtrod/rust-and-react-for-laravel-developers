use laravel::db::seeder;
use laravel::model::create;

use crate::models::{Todo, User};

#[seeder(default, without_events)]
pub async fn database() -> laravel::Result<()> {
    create!(User::factory() {
        name: "Test User",
        email: "test@example.com",
    })
    .await?;

    Todo::factory().completed().count(2).create().await?;

    Ok(())
}
