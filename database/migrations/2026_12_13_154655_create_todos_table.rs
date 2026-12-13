use laravel::db::Transaction;

pub async fn migrate(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("todos", |table| {
            table.id();
            table.string("title");
            table.string("lesson_slug").nullable().unique();
            table.timestamp("completed_at").nullable();
            table.timestamps();
        })
        .await
}
