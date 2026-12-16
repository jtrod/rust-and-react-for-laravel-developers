//! Strings, line for line with the PHP. Run it with `cargo run --example strings`.

use laravel::str::Str;

fn main() {
    let borrowed = "todo";
    let mut owned = String::from("my ");
    owned.push_str(borrowed);
    dbg!(&owned);

    let (name, count) = ("Taylor", 3);
    let message = format!("{name} has {count} todos");
    dbg!(&message);

    let title = "Learn Rust";
    dbg!("  Learn Rust  ".trim().to_uppercase());
    dbg!(title.contains("Rust"));
    dbg!(title.replace("Rust", "React"));
    dbg!("Learn Rust today".slug());
    dbg!("lesson_slug".headline());
    dbg!("Ownership is the big idea".limit(9));
    dbg!("todo".plural());

    dbg!(shout(title));
}

fn shout(text: &str) -> String {
    format!("{}!", text.to_uppercase())
}
