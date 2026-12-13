use app::http::handlers::{completed_todos, lessons, todos};
use app::models::Todo;
use laravel::model::create;
use laravel::testing::prelude::*;

const ME: &str = "visitor-me";
const SOMEONE_ELSE: &str = "visitor-someone-else";

fn me() -> serde_json::Value {
    json!({ "visitor": ME })
}

#[laravel::test]
async fn the_todo_list_renders_only_my_todos(app: Application) -> laravel::Result<()> {
    let mine = Todo::factory().of(ME).create().await?;
    Todo::factory().of(SOMEONE_ELSE).create().await?;

    app.get(route!(todos::index)?)
        .with_session(me())
        .await
        .assert_inertia()
        .component("Todos/Index")
        .has_count("todos", 1)
        .equals("todos.0.title", mine.title.as_str());

    Ok(())
}

#[laravel::test]
async fn a_new_visitor_gets_an_id_in_their_session(app: Application) -> laravel::Result<()> {
    app.get(route!(todos::index)?).await.assert_session_present("visitor");

    Ok(())
}

#[laravel::test]
async fn a_todo_can_be_created(app: Application) -> laravel::Result<()> {
    app.post(route!(todos::index)?)
        .with_session(me())
        .from(&route!(todos::index)?)
        .form([("title", "Learn borrowing")])
        .await
        .assert_redirect_back();

    app.assert_database_has(
        "todos",
        json!({ "title": "Learn borrowing", "lesson_slug": null, "visitor": ME }),
    )
    .await;

    Ok(())
}

#[laravel::test]
async fn a_todo_can_be_created_from_a_lesson(app: Application) -> laravel::Result<()> {
    app.post(route!(todos::index)?)
        .with_session(me())
        .from(&route!(lessons::index)?)
        .form([("title", "Learn: Ownership"), ("lesson_slug", "rust-ownership")])
        .await
        .assert_redirect_to(route!(lessons::index)?);

    app.assert_database_has("todos", json!({ "lesson_slug": "rust-ownership", "visitor": ME }))
        .await;

    Ok(())
}

#[laravel::test]
async fn a_todo_needs_a_title(app: Application) -> laravel::Result<()> {
    app.post(route!(todos::index)?)
        .with_session(me())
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
        lesson_slug: "rust-ownership",
        visitor: ME,
    })
    .await?;

    app.post(route!(todos::index)?)
        .with_session(me())
        .form([("title", "Learn: Ownership"), ("lesson_slug", "rust-ownership")])
        .await
        .assert_invalid(&["lesson_slug"]);

    app.assert_database_count("todos", 1).await;

    Ok(())
}

#[laravel::test]
async fn two_visitors_can_start_the_same_lesson(app: Application) -> laravel::Result<()> {
    create!(Todo {
        title: "Learn: Ownership",
        lesson_slug: "rust-ownership",
        visitor: SOMEONE_ELSE,
    })
    .await?;

    app.post(route!(todos::index)?)
        .with_session(me())
        .from(&route!(lessons::index)?)
        .form([("title", "Learn: Ownership"), ("lesson_slug", "rust-ownership")])
        .await
        .assert_redirect_to(route!(lessons::index)?);

    app.assert_database_count("todos", 2).await;

    Ok(())
}

#[laravel::test]
async fn renaming_a_todo_keeps_its_lesson(app: Application) -> laravel::Result<()> {
    let todo = create!(Todo {
        title: "Learn: Ownership",
        lesson_slug: "rust-ownership",
        visitor: ME,
    })
    .await?;

    app.patch(route!(todos::update, &todo)?)
        .with_session(me())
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
    let todo = Todo::factory().of(ME).create().await?;

    app.delete(route!(todos::destroy, &todo)?)
        .with_session(me())
        .await
        .assert_redirect_to(route!(todos::index)?);

    app.assert_model_missing(&todo).await;

    Ok(())
}

#[laravel::test]
async fn a_missing_todo_is_not_found(app: Application) {
    app.delete("/todos/999999").with_session(me()).await.assert_not_found();
}

#[laravel::test]
async fn someone_elses_todo_cannot_be_changed(app: Application) -> laravel::Result<()> {
    let theirs = Todo::factory().of(SOMEONE_ELSE).create().await?;

    app.patch(route!(todos::update, &theirs)?)
        .with_session(me())
        .form([("title", "Hijacked")])
        .await
        .assert_not_found();
    app.delete(route!(todos::destroy, &theirs)?)
        .with_session(me())
        .await
        .assert_not_found();
    app.post(route!(completed_todos::store, &theirs)?)
        .with_session(me())
        .await
        .assert_not_found();

    app.assert_database_has(
        "todos",
        json!({ "id": theirs.id, "title": theirs.title.as_str(), "completed_at": null }),
    )
    .await;

    Ok(())
}

#[laravel::test]
async fn a_todo_can_be_completed(app: Application) -> laravel::Result<()> {
    let todo = Todo::factory().of(ME).create().await?;

    app.post(route!(completed_todos::store, &todo)?)
        .with_session(me())
        .from(&route!(todos::index)?)
        .await
        .assert_redirect_back();

    app.assert_database_missing("todos", json!({ "id": todo.id, "completed_at": null }))
        .await;

    Ok(())
}

#[laravel::test]
async fn a_completed_todo_can_be_reopened(app: Application) -> laravel::Result<()> {
    let todo = Todo::factory().of(ME).completed().create().await?;

    app.delete(route!(completed_todos::destroy, &todo)?)
        .with_session(me())
        .from(&route!(lessons::index)?)
        .await
        .assert_redirect_to(route!(lessons::index)?);

    app.assert_database_has("todos", json!({ "id": todo.id, "completed_at": null }))
        .await;

    Ok(())
}
