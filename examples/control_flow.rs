//! Control flow & match, line for line with the PHP. Run it with `cargo run --example control_flow`.

fn main() {
    let completed = 3;
    let total = 3;

    let label = if completed == 1 { "todo" } else { "todos" };
    dbg!(label);

    let status = match completed {
        0 => "not started",
        n if n == total => "finished",
        _ => "in progress",
    };
    dbg!(status);

    let mut sum = 0;
    for n in 1..=3 {
        sum += n;
    }
    dbg!(sum);
    dbg!((1..=3).sum::<i32>());

    let mut attempts = 0;
    let result = loop {
        attempts += 1;

        if attempts == 3 {
            break attempts * 10;
        }
    };
    dbg!(result);
}
