//! Vec, HashMap & iterators, line for line with the PHP. Run it with `cargo run --example collections`.

use std::collections::HashMap;

fn main() {
    let mut titles = vec!["Install Rust", "Read the book"];
    titles.push("Build the todo app");
    dbg!(titles.len());
    dbg!(titles.get(9)); // None

    let mut progress = HashMap::new();
    progress.insert("rust-basics", true);
    dbg!(progress.get("react-state")); // None

    let points = [3, 8, 1, 5];
    let doubled: Vec<i32> = points.iter().filter(|&&p| p > 2).map(|p| p * 2).collect();
    dbg!(doubled);
    dbg!(points.iter().sum::<i32>());

    dbg!(titles.iter().any(|t| t.starts_with("Read")));
    dbg!(titles.iter().position(|&t| t == "Read the book")); // Some(1)
}
