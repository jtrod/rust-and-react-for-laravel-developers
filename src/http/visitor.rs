use laravel::prelude::*;
use laravel::str;

const KEY: &str = "visitor";

/// Every browser keeps its own todos and lesson progress, keyed by a random id in its session.
pub fn visitor(session: &Session) -> String {
    if let Some(id) = session.get::<String>(KEY) {
        return id;
    }

    let id = str::uuid().to_string();
    session.put(KEY, &id);

    id
}
