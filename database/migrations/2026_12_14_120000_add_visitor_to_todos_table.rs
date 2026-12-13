use laravel::db::Transaction;

pub async fn migrate(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .alter("todos", |table| {
            table.string("visitor").default("");
            table.drop_unique(["lesson_slug"]);
            table.unique(["visitor", "lesson_slug"]);
        })
        .await
}
