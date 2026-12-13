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

    create!(Todo {
        title: "Read the Rust Book chapter on ownership"
    })
    .await?;
    create!(Todo {
        title: "Install rust-analyzer in the editor"
    })
    .await?;
    Todo::factory().completed().count(2).create().await?;

    Ok(())
}
