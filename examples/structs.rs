//! Structs & methods, line for line with the PHP. Run it with `cargo run --example structs`.

#[derive(Debug, Clone, PartialEq)]
struct Task {
    title: String,
    done: bool,
}

impl Task {
    fn new(title: &str) -> Self {
        Self {
            title: title.to_string(),
            done: false,
        }
    }

    fn label(&self) -> String {
        let mark = if self.done { "x" } else { " " };

        format!("[{mark}] {}", self.title)
    }

    fn complete(&mut self) {
        self.done = true;
    }
}

fn main() {
    let mut task = Task::new("Learn structs");
    task.complete();
    dbg!(task.label());

    let copy = task.clone();
    dbg!(task == copy);
    dbg!(&task);
}
