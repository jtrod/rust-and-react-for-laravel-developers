//! Rust language basics, written as tests so every example compiles and runs.
//! Run one lesson with `cargo test --test rust_basics variables`.

mod variables {
    #[test]
    fn bindings_are_immutable_unless_marked_mut() {
        let title = "Learn Rust";
        let mut count = 0;

        count += 1;

        assert_eq!(title, "Learn Rust");
        assert_eq!(count, 1);
    }

    #[test]
    fn every_value_has_one_type() {
        let todos: u32 = 3;
        let progress: f64 = 0.5;
        let done: bool = todos > 2;
        let inferred = 42;

        assert!(done);
        assert_eq!(progress * 2.0, 1.0);
        assert_eq!(inferred, 42_i32);
    }

    #[test]
    fn numbers_are_never_converted_for_you() {
        let completed: u32 = 2;
        let total: u32 = 3;

        let ratio = completed as f64 / total as f64;

        assert_eq!(completed / total, 0);
        assert!(ratio > 0.66 && ratio < 0.67);
    }

    #[test]
    fn shadowing_reuses_a_name_for_a_new_value() {
        let input = " 42 ";
        let input = input.trim();
        let input: u32 = input.parse().unwrap();

        assert_eq!(input, 42);
    }

    const MAX_TITLE: usize = 255;

    #[test]
    fn constants_are_typed_and_known_at_compile_time() {
        assert_eq!(MAX_TITLE, 255);
    }
}

mod strings {
    #[test]
    fn literals_are_borrowed_str_and_string_is_owned() {
        let borrowed: &str = "todo";
        let mut owned: String = String::from("my ");

        owned.push_str(borrowed);

        assert_eq!(owned, "my todo");
    }

    #[test]
    fn format_replaces_interpolation() {
        let name = "Taylor";
        let count = 3;

        let message = format!("{name} has {count} todos");

        assert_eq!(message, "Taylor has 3 todos");
    }

    #[test]
    fn string_helpers_are_methods() {
        let title = "  Learn Rust  ";

        assert_eq!(title.trim(), "Learn Rust");
        assert_eq!(title.trim().to_uppercase(), "LEARN RUST");
        assert!(title.contains("Rust"));
        assert_eq!(title.trim().replace("Rust", "React"), "Learn React");
    }

    fn shout(text: &str) -> String {
        format!("{}!", text.to_uppercase())
    }

    #[test]
    fn functions_take_str_and_return_string() {
        let owned = String::from("done");

        assert_eq!(shout("done"), "DONE!");
        assert_eq!(shout(&owned), "DONE!");
    }
}

mod control_flow {
    #[test]
    fn if_is_an_expression() {
        let completed = 3;

        let label = if completed == 1 { "todo" } else { "todos" };

        assert_eq!(label, "todos");
    }

    fn status(completed: u32, total: u32) -> &'static str {
        match completed {
            0 => "not started",
            n if n == total => "finished",
            _ => "in progress",
        }
    }

    #[test]
    fn match_must_cover_every_case() {
        assert_eq!(status(0, 3), "not started");
        assert_eq!(status(1, 3), "in progress");
        assert_eq!(status(3, 3), "finished");
    }

    #[test]
    fn for_loops_over_ranges_and_collections() {
        let mut sum = 0;

        for n in 1..=3 {
            sum += n;
        }

        assert_eq!(sum, 6);
    }

    #[test]
    fn loop_can_return_a_value() {
        let mut attempts = 0;

        let result = loop {
            attempts += 1;

            if attempts == 3 {
                break attempts * 10;
            }
        };

        assert_eq!(result, 30);
    }
}

mod collections {
    use std::collections::HashMap;

    #[test]
    fn vec_is_a_list() {
        let mut titles = vec!["Install Rust", "Read the book"];

        titles.push("Build the todo app");

        assert_eq!(titles.len(), 3);
        assert_eq!(titles[0], "Install Rust");
        assert_eq!(titles.get(9), None);
    }

    #[test]
    fn hashmap_is_a_keyed_array() {
        let mut progress = HashMap::new();

        progress.insert("rust-basics", true);
        progress.insert("rust-routing", false);

        assert_eq!(progress.get("rust-basics"), Some(&true));
        assert_eq!(progress.get("react-state"), None);
    }

    #[test]
    fn iterators_replace_array_map_and_filter() {
        let points = [3, 8, 1, 5];

        let doubled_big: Vec<i32> = points.into_iter().filter(|&p| p > 2).map(|p| p * 2).collect();
        let total: i32 = points.iter().sum();

        assert_eq!(doubled_big, vec![6, 16, 10]);
        assert_eq!(total, 17);
    }

    #[test]
    fn iterator_helpers_read_like_collections() {
        let titles = ["Install Rust", "Learn React", "Learn Rust"];

        assert!(titles.iter().any(|t| t.starts_with("Learn")));
        assert_eq!(titles.iter().position(|t| *t == "Learn React"), Some(1));
        assert_eq!(titles.iter().filter(|t| t.contains("Rust")).count(), 2);
    }
}

mod structs {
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

    #[test]
    fn structs_hold_data_and_impl_adds_methods() {
        let mut task = Task::new("Learn structs");

        assert_eq!(task.label(), "[ ] Learn structs");

        task.complete();

        assert_eq!(task.label(), "[x] Learn structs");
    }

    #[test]
    fn derive_generates_common_behaviour() {
        let task = Task::new("Compare me");
        let copy = task.clone();

        assert_eq!(task, copy);
        assert_eq!(format!("{task:?}"), r#"Task { title: "Compare me", done: false }"#);
    }
}
