//! Variables & types, line for line with the PHP. Run it with `cargo run --example variables`.

const MAX_TITLE: usize = 255;

fn main() {
    let title = "Learn Rust";
    let mut count = 0;
    count += 1;

    let todos: u32 = 3;
    let progress: f64 = 0.5;
    let done = todos > 2;
    dbg!(title, count, progress, done);

    let completed: u32 = 2;
    let total: u32 = 3;
    dbg!(completed as f64 / total as f64); // 0.666…: only because you asked for floats
    dbg!(completed / total); // 0

    let input = " 42 ";
    let input: u32 = input.trim().parse().unwrap();
    dbg!(input);

    dbg!(MAX_TITLE);
}
