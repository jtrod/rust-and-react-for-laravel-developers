use app::http::handlers::lessons;
use app::models::Todo;
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn the_home_page_redirects_to_the_lessons(app: Application) {
    app.get("/").await.assert_redirect_to("/lessons");
}

#[laravel::test]
async fn the_lessons_page_receives_todos_to_track_progress(app: Application) -> laravel::Result<()> {
    create!(Todo {
        title: "Learn: Ownership",
        lesson_slug: "rust-ownership",
        visitor: "visitor-me",
    })
    .await?;

    app.get(route!(lessons::index)?)
        .with_session(json!({ "visitor": "visitor-me" }))
        .await
        .assert_inertia()
        .component("Lessons/Index")
        .has_count("todos", 1)
        .equals("todos.0.lesson_slug", "rust-ownership");

    Ok(())
}
