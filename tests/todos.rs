use app::http::handlers::{completed_todos, lessons, todos};
use app::models::Todo;
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn the_todo_list_renders_every_todo(app: Application) -> laravel::Result<()> {
    let todo = Todo::factory().create().await?;

    app.get(route!(todos::index)?)
        .await
        .assert_inertia()
        .component("Todos/Index")
        .has_count("todos", 1)
        .equals("todos.0.title", todo.title.as_str());

    Ok(())
}

#[laravel::test]
async fn a_todo_can_be_created(app: Application) -> laravel::Result<()> {
    app.post(route!(todos::index)?)
        .from(&route!(todos::index)?)
        .form([("title", "Learn borrowing")])
        .await
        .assert_redirect_back();

    app.assert_database_has("todos", json!({ "title": "Learn borrowing", "lesson_slug": null }))
        .await;

    Ok(())
}

#[laravel::test]
async fn a_todo_can_be_created_from_a_lesson(app: Application) -> laravel::Result<()> {
    app.post(route!(todos::index)?)
        .from(&route!(lessons::index)?)
        .form([("title", "Learn: Ownership"), ("lesson_slug", "rust-ownership")])
        .await
        .assert_redirect_to(route!(lessons::index)?);

    app.assert_database_has("todos", json!({ "lesson_slug": "rust-ownership" }))
        .await;

    Ok(())
}

#[laravel::test]
async fn a_todo_needs_a_title(app: Application) -> laravel::Result<()> {
    app.post(route!(todos::index)?)
        .form([("title", "   ")])
        .await
        .assert_invalid(&["title"]);

    app.assert_database_empty("todos").await;

    Ok(())
}

#[laravel::test]
async fn a_lesson_can_only_be_added_once(app: Application) -> laravel::Result<()> {
    create!(Todo {
        title: "Learn: Ownership",
        lesson_slug: "rust-ownership"
    })
    .await?;

    app.post(route!(todos::index)?)
        .form([("title", "Learn: Ownership"), ("lesson_slug", "rust-ownership")])
        .await
        .assert_invalid(&["lesson_slug"]);

    app.assert_database_count("todos", 1).await;

    Ok(())
}

#[laravel::test]
async fn renaming_a_todo_keeps_its_lesson(app: Application) -> laravel::Result<()> {
    let todo = create!(Todo {
        title: "Learn: Ownership",
        lesson_slug: "rust-ownership"
    })
    .await?;

    app.patch(route!(todos::update, &todo)?)
        .form([("title", "Learn: Ownership & moves")])
        .await
        .assert_redirect_to(route!(todos::index)?);

    app.assert_database_has(
        "todos",
        json!({ "id": todo.id, "title": "Learn: Ownership & moves", "lesson_slug": "rust-ownership" }),
    )
    .await;

    Ok(())
}

#[laravel::test]
async fn a_todo_can_be_deleted(app: Application) -> laravel::Result<()> {
    let todo = Todo::factory().create().await?;

    app.delete(route!(todos::destroy, &todo)?)
        .await
        .assert_redirect_to(route!(todos::index)?);

    app.assert_model_missing(&todo).await;

    Ok(())
}

#[laravel::test]
async fn a_missing_todo_is_not_found(app: Application) {
    app.delete("/todos/999999").await.assert_not_found();
}

#[laravel::test]
async fn a_todo_can_be_completed(app: Application) -> laravel::Result<()> {
    let todo = Todo::factory().create().await?;

    app.post(route!(completed_todos::store, &todo)?)
        .from(&route!(todos::index)?)
        .await
        .assert_redirect_back();

    app.assert_database_missing("todos", json!({ "id": todo.id, "completed_at": null }))
        .await;

    Ok(())
}

#[laravel::test]
async fn a_completed_todo_can_be_reopened(app: Application) -> laravel::Result<()> {
    let todo = Todo::factory().completed().create().await?;

    app.delete(route!(completed_todos::destroy, &todo)?)
        .from(&route!(lessons::index)?)
        .await
        .assert_redirect_to(route!(lessons::index)?);

    app.assert_database_has("todos", json!({ "id": todo.id, "completed_at": null }))
        .await;

    Ok(())
}
