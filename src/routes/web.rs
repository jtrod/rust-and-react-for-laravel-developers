use laravel::prelude::*;
use laravel::routing::resource;

use crate::http::handlers::{completed_todos, lessons, todos};

pub fn routes(route: &mut Router) {
    route.redirect("/", "/lessons");

    resource!(lessons::{index});
    resource!(todos::{index, store, update, destroy});

    route.post("/todos/{todo}/completion", completed_todos::store);
    route.delete("/todos/{todo}/completion", completed_todos::destroy);

    route.fallback(async || laravel::abort(404));
}
