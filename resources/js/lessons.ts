import collectionsRs from '/examples/collections.rs?raw';
import controlFlowRs from '/examples/control_flow.rs?raw';
import stringsRs from '/examples/strings.rs?raw';
import structsRs from '/examples/structs.rs?raw';
import arraysObjectsTs from '/examples/ts/arrays-objects.ts?raw';
import functionsTs from '/examples/ts/functions.ts?raw';
import modulesAsyncTs from '/examples/ts/modules-async.ts?raw';
import typesExampleTs from '/examples/ts/types.ts?raw';
import variablesTs from '/examples/ts/variables.ts?raw';
import variablesRs from '/examples/variables.rs?raw';
import cargoToml from '/Cargo.toml?raw';
import todosMigration from '/database/migrations/2026_12_13_154655_create_todos_table.rs?raw';
import seeders from '/database/seeders/mod.rs?raw';
import appRs from '/src/app.rs?raw';
import completedTodosRs from '/src/http/handlers/completed_todos.rs?raw';
import todosRs from '/src/http/handlers/todos.rs?raw';
import inertiaMiddlewareRs from '/src/http/middleware/handle_inertia_requests.rs?raw';
import libRs from '/src/lib.rs?raw';
import todoModelRs from '/src/models/todo.rs?raw';
import webRs from '/src/routes/web.rs?raw';
import lessonsTestRs from '/tests/lessons.rs?raw';
import rustBasicsRs from '/tests/rust_basics.rs?raw';
import todosTestRs from '/tests/todos.rs?raw';
import tsBasicsTs from '/tests/ts_basics.test.ts?raw';

import codeCompareTsx from '@/components/lessons/CodeCompare.tsx?raw';
import todoPanelTsx from '@/components/todos/TodoPanel.tsx?raw';
import newTodoFormTsx from '@/components/todos/NewTodoForm.tsx?raw';
import todoFiltersTsx from '@/components/todos/TodoFilters.tsx?raw';
import todoItemTsx from '@/components/todos/TodoItem.tsx?raw';
import useSelectedLessonTs from '@/hooks/useSelectedLesson.ts?raw';
import appLayoutTsx from '@/layouts/AppLayout.tsx?raw';
import lessonsIndexTsx from '@/pages/Lessons/Index.tsx?raw';
import indexTsx from '@/pages/Todos/Index.tsx?raw';
import typesTs from '@/types/index.ts?raw';
import type { Lesson, LessonStatus, Todo } from '@/types';

const code = (strings: TemplateStringsArray, ...values: unknown[]) => String.raw(strings, ...values).trim();

// Vue snippets contain template literals, so their backticks and ${ arrive escaped.
const vue = (strings: TemplateStringsArray, ...values: unknown[]) =>
    code(strings, ...values)
        .replaceAll('\\`', '`')
        .replaceAll('\\${', '${');

const MIGRATION = 'database/migrations/2026_12_13_154655_create_todos_table.rs';

export const lessons: Lesson[] = [
    {
        track: 'rust-basics',
        slug: 'rust-variables',
        phrase: { from: '$count = 0; $count++;', to: 'let mut count = 0; count += 1;' },
        title: 'Variables & types',
        intro: 'PHP variables can hold anything and change at any time. Rust bindings are typed, immutable by default, and the compiler infers most of the types for you.',
        php: code`
const MAX_TITLE = 255;

$title = 'Learn Rust';
$count = 0;
$count++;

$todos = 3; // int
$progress = 0.5; // float
$done = $todos > 2; // bool
dump($title, $count, $progress, $done);

$completed = 2;
$total = 3;
dump($completed / $total); // 0.666…: the int silently became a float
dump(intdiv($completed, $total)); // 0

$input = ' 42 ';
$input = Str::of($input)->trim()->toInteger();
dump($input);

dump(MAX_TITLE);`,
        files: [
            { file: 'examples/variables.rs', code: variablesRs },
            { file: 'tests/rust_basics.rs', code: rustBasicsRs, focus: 'mod variables' },
        ],
        concepts: [
            'The first tab is the same program in Rust. `cargo run --example variables` runs it, the way you would paste the PHP into `php artisan tinker`. The `tests/rust_basics.rs` tab holds the exercises: `cargo test --test rust_basics variables` runs just this lesson.',
            '`dbg!(value)` is `dump()`: it prints the expression, its value, and the file and line it came from. `println!("{value}")` is `echo`.',
            '`let` declares a binding that cannot change. Write `let mut` when it must. The compiler complains if you forget `mut`, and warns if you add it for nothing.',
            'Types are inferred from the value, so `let inferred = 42;` is an `i32`. Annotate with `let todos: u32 = 3;` when you want a specific type.',
            'Integers come in sizes and signs: `i32`, `u32`, `u64`, and `usize` for lengths and indexes. Floats are `f64`. PHP has one `int` and one `float`.',
            'Nothing is converted for you. `2 / 3` between integers is `0`, and adding a `u32` to an `f64` does not compile. Convert explicitly with `as f64`.',
            'Shadowing: `let input: u32 = input.trim().parse().unwrap();` declares a new binding with the same name and a new type. It replaces `Str::of($input)->trim()->toInteger()`, except that `parse` can fail, so it returns a `Result` and `.unwrap()` says "crash if it isn\'t a number".',
            '`const MAX_TITLE: usize = 255;` always has a type, and its value is known at compile time, like a class constant.',
        ],
        exercise:
            'In `bindings_are_immutable_unless_marked_mut`, remove `mut` and run `cargo test --test rust_basics variables`. Read error E0384, "cannot assign twice to immutable variable", then put `mut` back.',
    },
    {
        track: 'rust-basics',
        slug: 'rust-strings',
        phrase: { from: "Str::slug('Learn Rust today')", to: '"Learn Rust today".slug()' },
        title: 'Strings',
        intro: 'PHP has one string type. Rust has two: `String`, which owns its text and can grow, and `&str`, a borrowed view of text that lives somewhere else. Most of `Str::` comes along as methods.',
        php: code`
$borrowed = 'todo';
$owned = 'my ';
$owned .= $borrowed;
dump($owned);

[$name, $count] = ['Taylor', 3];
$message = "{$name} has {$count} todos";
dump($message);

$title = 'Learn Rust';
dump(Str::of('  Learn Rust  ')->trim()->upper());
dump(Str::contains($title, 'Rust'));
dump(Str::replace('Rust', 'React', $title));
dump(Str::slug('Learn Rust today'));
dump(Str::headline('lesson_slug'));
dump(Str::limit('Ownership is the big idea', 9));
dump(Str::plural('todo'));

dump(shout($title));

function shout(string $text): string
{
    return Str::upper($text).'!';
}`,
        files: [
            { file: 'examples/strings.rs', code: stringsRs },
            { file: 'tests/rust_basics.rs', code: rustBasicsRs, focus: 'mod strings' },
        ],
        concepts: [
            'The first tab runs with `cargo run --example strings`. The tests tab holds the exercises: `cargo test --test rust_basics strings`.',
            'A literal like `"todo"` is a `&str`: borrowed text baked into the program. `String::from("my ")` or `"my ".to_string()` makes an owned `String` you can change.',
            '`.push_str()` is `.=`. Joining with `+` exists but uses up the left-hand `String`, so prefer `format!`.',
            '`format!("{name} has {count} todos")` is interpolation. `{name}` reads a variable in scope, and `{task:?}` prints debug output, like `dump()`.',
            'The basics are standard methods on the string itself: `trim()`, `to_uppercase()`, `contains()`, `replace()`. You call them on the value, not through a facade.',
            'Laravel for Rust brings the rest of `Str::` as a trait. With `use laravel::str::Str;` (the `laravel::prelude` already includes it), every string gains `.slug()`, `.headline()`, `.limit()`, `.plural()`, `.snake()`, `.studly()` and more. A trait adds methods to a type you did not write, like a `Str::macro()` that works on every string.',
            'Take `&str` in parameters and return `String`. A `&String` turns into a `&str` automatically, so `shout(&owned)` and `shout("done")` both work.',
            'Strings are UTF-8 and cannot be indexed with `title[0]`, because one character can take several bytes. Walk characters with `title.chars()`, or use `.take(1)` from `Str`.',
        ],
        exercise:
            'Add a test that builds `"3 of 5 lessons learned"` with `format!` from two `u32` variables. Then try `let first = "Rust"[0];` and read why it does not compile.',
    },
    {
        track: 'rust-basics',
        slug: 'rust-control-flow',
        phrase: {
            from: "$label = $count === 1 ? 'todo' : 'todos';",
            to: 'let label = if count == 1 { "todo" } else { "todos" };',
        },
        title: 'Control flow & match',
        intro: "Rust's `if`, `match` and `loop` are expressions that produce a value, so the ternary operator and many temporary variables disappear.",
        php: code`
$completed = 3;
$total = 3;

$label = $completed === 1 ? 'todo' : 'todos';
dump($label);

$status = match (true) {
    $completed === 0 => 'not started',
    $completed === $total => 'finished',
    default => 'in progress',
};
dump($status);

$sum = 0;
foreach (range(1, 3) as $n) {
    $sum += $n;
}
dump($sum);
dump(collect(range(1, 3))->sum());

$attempts = 0;
while (true) {
    $attempts++;

    if ($attempts === 3) {
        $result = $attempts * 10;
        break;
    }
}
dump($result);`,
        files: [
            { file: 'examples/control_flow.rs', code: controlFlowRs },
            { file: 'tests/rust_basics.rs', code: rustBasicsRs, focus: 'mod control_flow' },
        ],
        concepts: [
            'The first tab runs with `cargo run --example control_flow`. The tests tab holds the exercises: `cargo test --test rust_basics control_flow`.',
            '`if` returns a value, so `let label = if … { "todo" } else { "todos" };` replaces the ternary. Conditions need no parentheses, but they must be a real `bool`: `if count { … }` does not compile, where PHP and Blade would happily test any truthy value.',
            '`==` only compares values of the same type, so there is no `==` versus `===`. Comparing a `u32` with a `&str` is a compile error.',
            "`match` is PHP 8's `match` with patterns: ranges like `1..=9`, guards like `n if n == total`, and `_` for `default`. It must cover every case, or it does not compile.",
            '`for n in 1..=3` loops over a range: `..=` includes the end and `..` excludes it. `for todo in &todos` loops over a collection without consuming it.',
            'A range is an iterator, so `(1..=3).sum()` is `collect(range(1, 3))->sum()`. The Collection-style methods in the next lesson work on it directly.',
            '`loop` runs until `break`, and `break value` makes the whole loop evaluate to that value, so `$result` needs no declaration outside the loop. `while condition { … }` works as in PHP.',
        ],
        exercise:
            'In `status`, delete the `_ => "in progress"` arm and run `cargo test --test rust_basics control_flow`. Error E0004, "non-exhaustive patterns", lists the numbers you no longer handle. Put the arm back.',
    },
    {
        track: 'rust-basics',
        slug: 'rust-collections',
        phrase: {
            from: 'collect($points)->filter(fn ($p) => $p > 2)->map(fn ($p) => $p * 2)',
            to: 'points.iter().filter(|&&p| p > 2).map(|p| p * 2)',
        },
        title: 'Vec, HashMap & iterators',
        intro: "PHP's array is a list and a dictionary at once, and Laravel wraps both in `collect()`. Rust splits them into `Vec` for lists and `HashMap` for keyed data, and its iterator chains read like Collection methods.",
        php: code`
$titles = collect(['Install Rust', 'Read the book']);
$titles->push('Build the todo app');
dump($titles->count());
dump($titles->get(9)); // null

$progress = collect();
$progress->put('rust-basics', true);
dump($progress->get('react-state')); // null

$points = [3, 8, 1, 5];
$doubled = collect($points)->filter(fn ($p) => $p > 2)->map(fn ($p) => $p * 2)->values()->all();
dump($doubled);
dump(collect($points)->sum());

dump($titles->contains(fn ($t) => Str::startsWith($t, 'Read')));
dump($titles->search('Read the book')); // 1`,
        files: [
            { file: 'examples/collections.rs', code: collectionsRs },
            { file: 'tests/rust_basics.rs', code: rustBasicsRs, focus: 'mod collections' },
        ],
        concepts: [
            'The first tab runs with `cargo run --example collections`. The tests tab holds the exercises: `cargo test --test rust_basics collections`.',
            '`vec![…]` creates a `Vec`, a growable list in which every item has the same type: a typed `Collection`. `.push()` is `->push()` and `.len()` is `->count()`.',
            '`titles[9]` panics when the index is out of range. `titles.get(9)` returns an `Option` instead (`None` here), where `->get(9)` returns `null`.',
            '`HashMap::new()` is the keyed collection: `.insert()` is `->put()`. Its `.get(key)` also returns an `Option`, because the key might be missing. Import it with `use std::collections::HashMap;`.',
            '`[3, 8, 1, 5]` without `vec!` is a fixed-size array, for when the length never changes.',
            '`.iter()` starts a chain like `collect()`. `filter`, `map`, `sum` and `count` keep their names, `any` is `->contains(fn)` and `position` is `->search()`. Iterators are lazy like a `LazyCollection`: nothing runs until a consumer such as `.collect()` or `.sum()`.',
            '`.collect()` needs to know what to build, so you name the target type: `let doubled: Vec<i32> = …`. There is no `->values()`, because a `Vec` never has gaps in its keys.',
        ],
        exercise:
            'Write `fn titles_with(word: &str, titles: &[&str]) -> Vec<String>` that keeps the titles containing `word` and upper-cases them, using `filter`, `map` and `collect`. Test it with the titles from `iterator_helpers_read_like_collections`.',
    },
    {
        track: 'rust-basics',
        slug: 'rust-structs',
        phrase: {
            from: 'public function complete(): void { $this->done = true; }',
            to: 'fn complete(&mut self) { self.done = true; }',
        },
        title: 'Structs & methods',
        intro: 'A class becomes two parts: a `struct` that declares the data, and an `impl` block with its methods. There is no inheritance, no `new` keyword and no magic constructor.',
        php: code`
final class Task
{
    public bool $done = false;

    public function __construct(public string $title) {}

    public function label(): string
    {
        $mark = $this->done ? 'x' : ' ';

        return "[{$mark}] {$this->title}";
    }

    public function complete(): void
    {
        $this->done = true;
    }
}

$task = new Task('Learn structs');
$task->complete();
dump($task->label());

$copy = clone $task;
dump($task == $copy);
dump($task);`,
        files: [
            { file: 'examples/structs.rs', code: structsRs },
            { file: 'tests/rust_basics.rs', code: rustBasicsRs, focus: 'mod structs' },
        ],
        concepts: [
            'The first tab runs with `cargo run --example structs`. The tests tab holds the exercises: `cargo test --test rust_basics structs`.',
            'A `struct` lists typed fields, like a DTO or a `spatie/laravel-data` object. Its methods live separately in `impl Task { … }`.',
            '`fn new(title: &str) -> Self` is a convention, not a keyword: an associated function called as `Task::new(…)`, like a static `Task::make()` constructor.',
            'The first parameter says what a method needs: `&self` reads, `&mut self` changes, and plain `self` uses the value up. It replaces `$this` and puts mutation in the signature.',
            '`task.complete()` only compiles if `task` was declared with `let mut`.',
            '`#[derive(Debug, Clone, PartialEq)]` generates `dbg!` printing, `.clone()` and `==`. PHP gives every object these; Rust makes you opt in, the way a model opts in to behaviour with `use HasFactory;`.',
            "Fields are private to their module unless marked `pub`. That is why the app's `Todo` model writes `pub title: String`. The model is this same kind of struct plus `#[model]`, as the backend track shows.",
        ],
        exercise:
            'Add `fn reopen(&mut self)` to `Task`, call it on a task bound with plain `let`, and read error E0596. Then fix it and add a `#[test]` that completes and reopens a task.',
    },
    {
        track: 'rust',
        slug: 'rust-tooling',
        phrase: {
            from: 'composer require laravel/framework',
            to: 'cargo add laravel-rust',
        },
        title: 'Tooling & modules',
        intro: 'Composer, artisan and PSR-4 autoloading have direct Rust counterparts. The biggest surprise is that nothing is autoloaded: you tell the compiler about every file.',
        laravel: code`
// composer.json
{
    "require": {
        "php": "^8.3",
        "laravel/framework": "^12.0"
    },
    "autoload": {
        "psr-4": { "App\\": "app/" }
    }
}

// bootstrap/app.php
return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        $middleware->web(append: [HandleInertiaRequests::class]);
    })
    ->create();`,
        files: [
            { file: 'Cargo.toml', code: cargoToml, focus: '[dependencies]' },
            { file: 'src/lib.rs', code: libRs },
            { file: 'src/app.rs', code: appRs, focus: 'pub fn configure' },
        ],
        concepts: [
            '`Cargo.toml` is your `composer.json`, crates.io is Packagist, and `cargo add serde` is `composer require`. Features like `database-sqlite` switch optional parts of a crate on at compile time.',
            'There is no autoloader. A file only exists once a parent declares it with `mod models;`, and `src/lib.rs` is the root of that tree (your PSR-4 map).',
            'Everything is private by default. `pub` exports it, and `use crate::models::Todo;` imports it, like PHP `use`.',
            '`src/app.rs` is `bootstrap/app.php`: the same `Application::configure()` builder, with Rust closures `|routing, _| { … }` instead of `function (…) { … }`.',
            'Daily loop: `cargo check` (fast type-check), `cargo clippy` (≈ Larastan), `cargo fmt` (≈ Pint), `cargo test` (≈ `php artisan test`).',
            'Artisan is still here: `laravel route:list`, `laravel migrate` and `laravel make:migration` work as they do in Artisan, or `cargo run -- route:list` without the CLI installed.',
        ],
        exercise:
            'In `src/lib.rs`, comment out `pub mod models;` and run `cargo check`. Read the unresolved-import errors, then run `rustc --explain` with the error code it prints. Restore the line.',
    },
    {
        track: 'rust',
        slug: 'rust-models',
        phrase: {
            from: "protected $casts = ['completed_at' => 'datetime'];",
            to: 'pub completed_at: Option<Timestamp>,',
        },
        title: 'Structs & Option (models)',
        intro: 'An Eloquent model is a class whose columns live in the database. A Laravel-for-Rust model is a struct whose columns are typed fields, so the compiler knows every column.',
        laravel: code`
class Todo extends Model
{
    protected $fillable = ['title', 'lesson_slug'];

    protected function casts(): array
    {
        return [
            'completed_at' => 'datetime',
        ];
    }
}

$todo->title;         // string (hopefully)
$todo->completed_at;  // ?Carbon: null when not done
$todo->titel;         // typo: silently null`,
        files: [
            {
                file: 'src/models/todo.rs',
                code: todoModelRs,
                focus: 'pub struct Todo',
            },
        ],
        concepts: [
            'A `struct` is a class that holds only data: no inheritance, no `extends Model`. The `#[model]` attribute macro generates `query()`, `find()` and `delete()`, and derives `Clone`, `Debug` and `Serialize`.',
            '`#[serde(skip)]` on `visitor` keeps that column out of the JSON sent to the browser, like adding it to `$hidden`.',
            'Every column is a typed field, so `todo.titel` is a compile error rather than a silent `null`.',
            '`String` is an owned, growable string. `u64` is an unsigned 64-bit integer. Rust has many number types where PHP has just `int`.',
            "`Option<Timestamp>` is PHP's `?Carbon`, except the compiler will not let you use the value until you have handled the `None` case.",
            "`$casts` disappears: the field's type is the cast.",
            'Traits you `use` in a model, such as `HasFactory` or `HasUuids`, become attributes and derives: `#[model]` and the `#[factory(Todo)]` beside it generate that behaviour at compile time.',
        ],
        exercise:
            'Change `completed_at: Option<Timestamp>` to `completed_at: Timestamp` and run `cargo check`. Follow the "mismatched types" (E0308) errors into `completed_todos.rs`, where `None` no longer fits. Revert.',
    },
    {
        track: 'rust',
        slug: 'rust-functions',
        phrase: {
            from: "Schema::create('todos', function (Blueprint $table) {",
            to: 'tx.schema().create("todos", |table| {',
        },
        title: 'Functions, async & closures',
        intro: "A migration is a small function, and it already shows most of Rust's function syntax: typed signatures, async, closures and an implicit return.",
        laravel: code`
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('todos', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('lesson_slug')->nullable()->unique();
            $table->timestamp('completed_at')->nullable();
            $table->timestamps();
        });
    }
};`,
        files: [{ file: MIGRATION, code: todosMigration, focus: 'pub async fn migrate' }],
        concepts: [
            'Every parameter and the return type are declared: `-> laravel::Result<()>`. There is no `mixed`.',
            '`async fn` and `.await`: database calls do not block the server. Without `.await` the query never runs, and the compiler warns about an unused future.',
            'The last expression without a `;` is the return value. Here that is the result of `.create(…).await`, so there is no `return` keyword.',
            "`|table| { … }` is a closure, PHP's `function (Blueprint $table) { … }`. The type of `table` is inferred.",
            '`&mut Transaction` means "borrowed, and allowed to change it". `\'_` is a lifetime: "this borrow lives somewhere, let the compiler work out where". You can ignore lifetimes for a long while.',
        ],
        exercise:
            'Add a `;` after the final `.await` and run `cargo check`. You get E0308, "expected `Result<(), Error>`, found `()`": the semicolon turned the value into a statement. Remove it again.',
    },
    {
        track: 'rust',
        slug: 'rust-routing',
        phrase: {
            from: "Route::resource('todos', TodoController::class);",
            to: 'resource!(todos::{index, store, update, destroy});',
        },
        title: 'Routing',
        intro: 'Routes point at functions, not strings. Renaming a handler can no longer break a link at runtime, because the build fails first.',
        laravel: code`
use App\Http\Controllers\LessonController;
use App\Http\Controllers\TodoController;
use App\Http\Controllers\TodoCompletionController;

Route::redirect('/', '/lessons');

Route::resource('lessons', LessonController::class)->only(['index']);

Route::resource('todos', TodoController::class)
    ->only(['index', 'store', 'update', 'destroy']);

Route::post('/todos/{todo}/completion', [TodoCompletionController::class, 'store']);
Route::delete('/todos/{todo}/completion', [TodoCompletionController::class, 'destroy']);

// Elsewhere: a string name, checked at runtime
return to_route('todos.index');`,
        files: [{ file: 'src/routes/web.rs', code: webRs, focus: 'pub fn routes' }],
        concepts: [
            '`route: &mut Router`: the function borrows the router mutably to register routes. It does not own it or return it.',
            "Handlers are plain functions (`completed_todos::store`), not `[Class::class, 'method']` arrays.",
            '`resource!(todos::{index, store, update, destroy})` is a macro: the `!` means code is generated at compile time. It works like `->only([…])`, but a missing function is a build error.',
            'There are no route names. You link with `redirect!(todos::index)`, so a renamed handler fails the build instead of throwing `RouteNotFoundException` in production.',
        ],
        exercise:
            'Rename `pub async fn index` to `list` in `todos.rs` and run `cargo check`. It points at the `resource!` call, every `redirect!(index)` and the tests that use `route!`. Rename it back.',
    },
    {
        track: 'rust',
        slug: 'rust-handlers',
        phrase: {
            from: "return Inertia::render('Todos/Index', ['todos' => $todos]);",
            to: 'Ok(inertia::render("Todos/Index", props! { todos }))',
        },
        title: 'Handlers & props',
        intro: 'A controller method becomes a free async function. Its signature is the documentation: what it receives and what it can return.',
        laravel: code`
class TodoController extends Controller
{
    public function index(): Response
    {
        $todos = Todo::query()
            ->where('visitor', session('visitor'))
            ->orderBy('id')
            ->get();

        return Inertia::render('Todos/Index', [
            'todos' => $todos,
        ]);
    }
}`,
        files: [
            {
                file: 'src/http/handlers/todos.rs',
                code: todosRs,
                focus: 'pub async fn index',
            },
            { file: 'src/models/todo.rs', code: todoModelRs, focus: 'pub async fn of' },
        ],
        concepts: [
            'Handlers are free `async fn`s, not methods. The module `todos.rs` groups them the way a controller class does.',
            '`-> laravel::Result<Page>` declares the outcome up front: an Inertia page, or an error.',
            '`session: Session` is an extractor: asking for it in the signature is how a handler gets the session, like type-hinting `Request $request` and calling `$request->session()`.',
            'Each browser only sees its own todos. `visitor(&session)` reads a random id from the session, and `Todo::of` filters by it, like a local scope `Todo::ofVisitor()`.',
            "`Todo::visitor.eq(…)` and `order_by(Todo::id)` use typed column constants, not the strings `'visitor'` and `'id'`.",
            '`Todo::of(…).await?` gives a `Vec<Todo>`, a growable typed array (≈ `Collection<Todo>`).',
            "`props! { todos }` is `['todos' => $todos]`. It works because `#[model]` derived `Serialize`, so serde turns the structs into JSON.",
            'A bare name in `props! { todos }` is borrowed, so you can still use `todos` afterwards. `todos => todos` would move it into the props instead.',
        ],
        exercise:
            "Add a `remaining` prop: `let remaining = todos.iter().filter(|todo| todo.completed_at.is_none()).count();` and pass `props! { todos, remaining }`. Then add `remaining: number` to the page's `Props` and show it next to the filters.",
    },
    {
        track: 'rust',
        slug: 'rust-errors',
        phrase: {
            from: 'Todo::create($data); // may throw',
            to: 'create!(Todo { ..input }).await?;',
        },
        title: 'Result, ? & enums',
        intro: 'Rust has no exceptions. Failure is a value you return, and the `?` operator makes passing it upward as short as letting an exception bubble.',
        laravel: code`
public function store(StoreTodoRequest $request)
{
    try {
        Todo::create($request->validated());
    } catch (QueryException $e) {
        report($e);
        abort(500);
    }

    return to_route('todos.index');
}

// More often, you just let it bubble up:
$todo = Todo::findOrFail($id); // throws ModelNotFoundException`,
        files: [
            {
                file: 'src/http/handlers/todos.rs',
                code: todosRs,
                focus: 'pub async fn store',
            },
            {
                file: 'src/http/middleware/handle_inertia_requests.rs',
                code: inertiaMiddlewareRs,
                focus: 'status =>',
            },
        ],
        concepts: [
            'A function that can fail returns `Result<T, E>`, which is either `Ok(value)` or `Err(error)`.',
            '`?` means "if this is `Err`, return it from my function right now, otherwise unwrap the `Ok`". Laravel turns an `Err` from a handler into the error page, just like an uncaught exception.',
            '`Result` and `Option` are enums whose variants carry data: `Ok(T)`/`Err(E)`, `Some(T)`/`None`. PHP enum cases cannot hold a value; Rust ones can.',
            'Handle them with `match` (exhaustive: the compiler checks every case) or `if let Some(x) = …`.',
            'In the middleware, `.ok().and_then(…)` turns a `Result` into an `Option` without a single `if`, a bit like `optional($x)?->foo`.',
            '`.unwrap()` means "crash (panic) if this is an error". It is fine in tests and scripts; avoid it in handlers.',
            'Swallowing an error on purpose is `rescue()`: `.unwrap_or_default()` or `.ok()` turn a failure into a fallback value. `abort_unless(…)?` is the `abort_unless()` helper, returning the error instead of throwing it.',
        ],
        exercise:
            'In `store`, replace `create!(Todo { ..input }).await?;` with a `match` that has `Ok(_) => {}` and `Err(error) => return Err(error)` arms. It behaves identically, because that is exactly what `?` does for you. Revert.',
    },
    {
        track: 'rust',
        slug: 'rust-validation',
        phrase: {
            from: "'title' => ['required', 'max:255'],",
            to: '#[validate(required, max_length(255))]',
        },
        title: 'Validation & input structs',
        intro: 'A FormRequest becomes a typed struct. Rules sit on the fields, and authorization is not optional: forgetting it fails the build.',
        laravel: code`
class StoreTodoRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'lesson_slug' => [
                'nullable', 'string', 'max:64',
                Rule::unique('todos')->where('visitor', session('visitor')),
            ],
        ];
    }
}

public function store(StoreTodoRequest $request)
{
    Todo::create($request->validated());

    return to_route('todos.index');
}`,
        files: [
            {
                file: 'src/http/handlers/todos.rs',
                code: todosRs,
                focus: 'pub struct NewTodo',
            },
        ],
        concepts: [
            "`NewTodo` is a FormRequest with types: the struct is the shape, and `#[validate(…)]` holds each field's rules.",
            'Every input says who may submit it. `EditTodo` uses `#[validate(anyone)]`, which is `authorize(): true`.',
            '`NewTodo` needs the session for one rule, so it implements `ValidatesRequest` instead: `authorize` returns `true`, and `rules` adds `Rule::unique(Todo::lesson_slug).filter(…)`, the `Rule::unique()->where()` you know.',
            '`fills = Todo` replaces `$fillable`: only these fields can be written from this request.',
            '`Valid(input): Valid<NewTodo>` destructures in the parameter list, unwrapping the validated struct straight into `input`. The handler only runs if validation passed.',
            '`String` is owned text and `&str` is a borrowed view of text. Input structs own their data, so they use `String`; a literal like `"Learn: Ownership"` is a `&str`.',
            "`create!(Todo { ..input })` looks like Rust's struct-update syntax but is macro syntax that copies matching fields. Real `..other` only works between values of the same type.",
        ],
        exercise:
            'Delete the `#[validate(anyone)]` line above `EditTodo` and run `cargo check`. The error says the input has no authorization: Rust has turned a forgotten `authorize()` into a build failure. Put it back.',
    },
    {
        track: 'rust',
        slug: 'rust-borrowing',
        phrase: {
            from: '$todo->update($request->validated());',
            to: 'update!(todo { ..input }).await?;',
        },
        title: 'Updating & borrowing',
        intro: 'In PHP any code holding an object can change it at any time. Rust tracks who may read and who may write, and checks it at compile time.',
        laravel: code`
public function update(UpdateTodoRequest $request, Todo $todo)
{
    // $todo is a shared handle: anyone holding it can change it.
    $todo->update($request->validated());

    return to_route('todos.index');
}`,
        files: [
            {
                file: 'src/http/handlers/todos.rs',
                code: todosRs,
                focus: 'pub async fn update',
            },
        ],
        concepts: [
            'Variables are immutable by default. `mut todo: Todo` declares "this handler will change `todo`"; without `mut`, `update!` does not compile.',
            'You either own a value, borrow it read-only (`&T`, as many as you like), or borrow it mutably (`&mut T`, exactly one at a time).',
            '"Many readers or one writer" is enforced by the compiler. That is why "who changed this object?" bugs mostly disappear.',
            '`update!` borrows `todo` mutably, writes only the changed columns, and updates the struct in memory.',
            "`laravel::abort_unless(todo.visitor == visitor(&session), 404)?` runs first: another visitor's todo answers as if it did not exist.",
            '`EditTodo` has only `title`. An `Option` field missing from a request would write `NULL`, so leaving `lesson_slug` out keeps a rename from wiping the lesson link.',
        ],
        exercise:
            'Remove `mut` from `mut todo: Todo` in `update` and run `cargo check`. You get E0596, "cannot borrow `todo` as mutable, as it is not declared as mutable". Add it back.',
    },
    {
        track: 'rust',
        slug: 'rust-ownership',
        phrase: { from: '$todo->delete();', to: 'todo.delete().await?;' },
        title: 'Deleting & ownership',
        intro: 'Every value has exactly one owner. Some methods take ownership, and once a value has moved, the compiler will not let you touch it.',
        laravel: code`
public function destroy(Todo $todo)
{
    $todo->delete();

    // Still allowed: a "zombie" model whose row is gone.
    logger($todo->title);

    return to_route('todos.index');
}`,
        files: [
            {
                file: 'src/http/handlers/todos.rs',
                code: todosRs,
                focus: 'pub async fn destroy',
            },
        ],
        concepts: [
            "When a value's owner goes out of scope, the value is dropped (freed). There is no garbage collector.",
            '`delete(self)` takes the model by value, moving `todo` into the method. After that line `todo` is gone, so the zombie-model bug cannot happen.',
            'Method receivers state the contract: `self` consumes, `&self` reads, `&mut self` modifies.',
            'Need a second copy? Call `.clone()` explicitly. Heap data like `String` is never copied silently.',
        ],
        exercise:
            'After `todo.delete().await?;` add `tracing::info!("deleted {}", todo.title);` and run `cargo check`. You get E0382, "borrow of moved value: `todo`". Fix it by taking `let title = todo.title.clone();` before the delete, then remove the line.',
    },
    {
        track: 'rust',
        slug: 'rust-option',
        phrase: {
            from: "$todo->update(['completed_at' => null]);",
            to: 'update!(todo { completed_at: None }).await?;',
        },
        title: 'Sub-resources & None',
        intro: '"Complete a todo" is not a CRUD verb, so it becomes its own small resource. It is also the clearest place to practise Option.',
        laravel: code`
class TodoCompletionController extends Controller
{
    public function store(Todo $todo)
    {
        $todo->update(['completed_at' => now()]);

        return back();
    }

    public function destroy(Todo $todo)
    {
        $todo->update(['completed_at' => null]);

        return back();
    }
}`,
        files: [
            {
                file: 'src/http/handlers/completed_todos.rs',
                code: completedTodosRs,
                focus: 'pub async fn store',
            },
        ],
        concepts: [
            'Instead of a custom `toggle` action, completion is a resource with `store` (complete) and `destroy` (reopen), like a dedicated controller in Laravel.',
            'Both the lessons page and the example app complete todos, so these return `Redirect::back()`, the `back()` helper, and the user stays on whichever page they clicked from.',
            'Use `laravel::now()`, not the system clock, so tests can time-travel. It is the `now()` / `Carbon::setTestNow()` pair.',
            '`completed_at: laravel::now()` fills an `Option` column; the macro wraps it in `Some(…)` for you.',
            '`completed_at: None` is `null`. Where the type cannot be inferred, such as in a factory, you write `None::<Timestamp>`. That `::<T>` is called the turbofish.',
            'Inspect an `Option` with `.is_some()`/`.is_none()`, or unpack it with `if let Some(at) = todo.completed_at { … }`.',
            '`todo.completed_at.map(|at| …)` is `optional($todo->completed_at)` or `$todo->completed_at?->…`: the closure only runs when there is a value, and `.unwrap_or(…)` supplies the `??` fallback.',
        ],
        exercise:
            'Make `store` do nothing for an already-completed todo: after the visitor check, add `if todo.completed_at.is_some() { return Ok(Redirect::back()); }`. Then write the test in lesson 13.',
    },
    {
        track: 'rust',
        slug: 'rust-traits',
        phrase: {
            from: 'class HandleInertiaRequests extends Middleware',
            to: 'impl inertia::Middleware for HandleInertiaRequests',
        },
        title: 'Traits & impl',
        intro: 'Rust has no classes and no inheritance. Traits play the role of both interfaces and abstract classes.',
        laravel: code`
class HandleInertiaRequests extends Middleware
{
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'name' => config('app.name'),
        ];
    }
}

interface HasDefinition
{
    public function definition(): array;
}`,
        files: [
            {
                file: 'src/http/middleware/handle_inertia_requests.rs',
                code: inertiaMiddlewareRs,
                focus: 'impl inertia::Middleware',
            },
            {
                file: 'src/models/todo.rs',
                code: todoModelRs,
                focus: 'impl TodoFactory',
            },
        ],
        concepts: [
            'A trait is an interface that can also carry default method bodies, so one tool covers interfaces and abstract classes.',
            '`impl inertia::Middleware for HandleInertiaRequests` is `implements Middleware`, written apart from the struct. You can even implement your own traits for types you did not write.',
            '`share` is required; `error_page` overrides a default method. There is no `parent::` because there is no parent.',
            '`impl TodoFactory { … }` without `for` adds ordinary methods to that one type.',
            '`-> impl IntoCreate<Todo>` means "returns some type that implements this trait", like returning an interface type.',
            '`#[derive(…)]` and `#[model]` generate trait implementations (`Clone`, `Debug`, `Serialize`) for you.',
            'Traits also do the job of `Str::macro()` and `Collection::macro()`: implementing a trait for a type you did not write adds methods to it everywhere the trait is imported. That is how `"Learn Rust".slug()` works.',
        ],
        exercise:
            'In `share`, add `tagline => "Learn by building"` to the `props!`. Then do lesson R9 to read it in React.',
    },
    {
        track: 'rust',
        slug: 'rust-factories',
        phrase: {
            from: 'Todo::factory()->completed()->count(2)->create();',
            to: 'Todo::factory().completed().count(2).create().await?;',
        },
        title: 'Factories & seeders',
        intro: 'Factories look almost the same, but the builder pattern and closures show how Rust moves values through a chain.',
        laravel: code`
class TodoFactory extends Factory
{
    public function definition(): array
    {
        return ['title' => fake()->sentence()];
    }

    public function completed(): static
    {
        return $this->state(fn (array $attributes) => [
            'completed_at' => now(),
        ]);
    }
}

// DatabaseSeeder::run()
Todo::factory()->completed()->count(2)->create();`,
        files: [
            {
                file: 'src/models/todo.rs',
                code: todoModelRs,
                focus: '#[factory(Todo)]',
            },
            {
                file: 'database/seeders/mod.rs',
                code: seeders,
                focus: 'pub async fn database',
            },
        ],
        concepts: [
            '`completed(self) -> Self` consumes the factory and returns a new one. That is the builder pattern, so `Todo::factory().completed().count(2)` chains like `->state()->count()`.',
            'In `|todo, _| todo.completed_at(laravel::now())`, `_` ignores the `Faker` argument you do not need.',
            'A closure that captures an outside variable needs `move` so it owns its copy. The `of` state does this: `move |todo, _| todo.visitor(&visitor)`.',
            "Call custom states before `.count(n)`: `count` changes the builder's type, so `.count(2).completed()` does not compile. The types encode the order of operations.",
            '`#[seeder(default)]` is `DatabaseSeeder::run()`. Run it with `laravel migrate:fresh --seed`.',
        ],
        exercise:
            'Add `pub fn for_lesson(self, slug: impl Into<String>) -> Self { let slug = slug.into(); self.state(move |todo, _| todo.lesson_slug(&slug)) }` to `TodoFactory`, and use it in a test.',
    },
    {
        track: 'rust',
        slug: 'rust-testing',
        phrase: {
            from: '$this->from($page)->post($url)->assertRedirect($page);',
            to: 'app.post(&url).from(&page).await.assert_redirect_back();',
        },
        title: 'Testing',
        intro: 'Feature tests read almost like Pest, but URLs come from handlers and every test returns a Result.',
        laravel: code`
it('completes a todo', function () {
    $todo = Todo::factory()->create(['visitor' => 'me']);

    $this->withSession(['visitor' => 'me'])
        ->from(route('todos.index'))
        ->post("/todos/{$todo->id}/completion")
        ->assertRedirect(route('todos.index'));

    $this->assertDatabaseMissing('todos', [
        'id' => $todo->id,
        'completed_at' => null,
    ]);
});`,
        files: [
            {
                file: 'tests/todos.rs',
                code: todosTestRs,
                focus: 'async fn a_todo_can_be_completed',
            },
            {
                file: 'tests/lessons.rs',
                code: lessonsTestRs,
                focus: '.assert_inertia()',
            },
        ],
        concepts: [
            "`#[laravel::test]` is Pest's `it()`. Each test gets a fresh `Application` and runs inside a rolled-back transaction, like `RefreshDatabase`.",
            '`tests/` compiles as a separate crate that imports the app as `app::…`, so tests can only use what you made `pub`.',
            'Tests return `laravel::Result<()>` so `?` works inside them, and they end with `Ok(())`.',
            '`route!(completed_todos::store, &todo)?` builds the URL from the handler: no hard-coded `/todos/1`, and the ID comes from the factory.',
            "`.from(&route!(todos::index)?)` sets the `Referer` header, like Laravel's `$this->from()`. `assert_redirect_back()` then checks that the handler's `Redirect::back()` returned there. `.from` takes a `&str`, so you borrow the `String` that `route!` returns with `&`.",
            '`assert_inertia()` is `assertInertia(fn (Assert $page) => …)`: `.component("Lessons/Index")` checks the page and `.has_count("todos", 1)` checks its props. It fails if the page file is missing from `resources/js/pages`.',
            '`json!({ … })` writes JSON inline for the database assertions.',
            '`.with_session(me())` starts the request with `visitor` already in the session, like `withSession()`. `Todo::factory().of(ME)` makes the todo belong to that visitor.',
            '`cargo test a_todo_can_be_completed` runs matching tests, like `--filter`.',
        ],
        exercise:
            'TDD the lesson-10 guard: write `completing_twice_keeps_the_first_timestamp` with `Todo::factory().completed()`, post to the completion route, reload the todo and assert `completed_at` did not change. Watch it fail, then add the guard.',
    },
    {
        track: 'ts-basics',
        slug: 'ts-variables',
        phrase: { from: '"{$name} has {$count} todos"', to: '`${name} has ${count} todos`' },
        title: 'Variables & types',
        intro: 'TypeScript is JavaScript with types added. The types are checked by `tsc` and then removed, so what runs in the browser is plain JavaScript.',
        php: code`
$title = 'Learn TypeScript';
$count = 0;
$count++;
dump($title, $count);

$todos = 3; // int
$progress = 0.5; // float
dump($todos, $progress);
dump(7 / 2); // 3.5
dump(intdiv(7, 2)); // 3

$input = '1';
dump($input == 1); // true: PHP converts for you
dump($input === 1); // false

$name = 'Taylor';
$message = "{$name} has {$count} todos";
dump($message);

$completedAt = null; // ?Carbon
dump($completedAt?->toDateString() ?? 'not done');`,
        files: [
            { file: 'examples/ts/variables.ts', code: variablesTs },
            { file: 'tests/ts_basics.test.ts', code: tsBasicsTs, focus: "describe('variables'" },
        ],
        concepts: [
            'The first tab is the same program in TypeScript. `node examples/ts/variables.ts` runs it, the way you would paste the PHP into `php artisan tinker`. The `tests/ts_basics.test.ts` tab holds the exercises: `npm run test:basics` runs them, and `npm run types:check` checks their types.',
            '`console.log(…)` is `dump()`. In the browser it prints to the DevTools console, where you can expand objects as you would in a `dump()` in the debug bar.',
            '`const` is a binding you cannot reassign, and `let` is one you can. Prefer `const`, and never use the old `var`. A `const` array or object can still change inside; only the name is fixed.',
            'There is one number type, `number`, so `7 / 2` is `3.5`. `Math.floor` replaces `intdiv`.',
            'Types are inferred: `const progress = 0.5` is a `number`. Annotate with `const done: boolean = …` when it helps.',
            "Always use `===`. `==` converts types like PHP's `==` does, and the linter rejects it. `unknown` is a safe `mixed`: you must check or convert it, as `Number(input)` does, before you can use it.",
            'Template literals use back-quotes instead of quotes, and `${name}` instead of `{$name}`.',
            'There are two kinds of nothing: `null`, set on purpose, and `undefined`, meaning never set. `?.` and `??` treat both as missing, like `?->` and `??` on a nullable Carbon.',
        ],
        exercise:
            'In `types are inferred or annotated`, change `const todos: number = 3` to `= "3"` and run `npm run types:check`. Read error TS2322, then undo it. Then add `title = "x";` to the first test and read TS2588.',
    },
    {
        track: 'ts-basics',
        slug: 'ts-functions',
        phrase: { from: 'fn ($title) => $prefix.$title', to: '(title: string) => prefix + title' },
        title: 'Functions & arrow functions',
        intro: 'Functions look almost the same as in PHP, with the types after the names. Closures are shorter and capture outside variables automatically.',
        php: code`
function label(string $title, bool $done = false): string
{
    return $done ? "[x] {$title}" : "[ ] {$title}";
}

function greet(?string $name = null): string
{
    return 'Hello, '.($name ?? 'stranger');
}

$prefix = 'Learn: ';
$withPrefix = fn (string $title) => $prefix.$title;

$apply = fn (int $value, callable $fn) => $fn($value);

dump(label('Learn TS'), greet(), $withPrefix('Rust'), $apply(4, fn ($n) => $n * 2));
dump(collect(['Rust', 'React'])->map($withPrefix)->all());`,
        files: [
            { file: 'examples/ts/functions.ts', code: functionsTs },
            { file: 'tests/ts_basics.test.ts', code: tsBasicsTs, focus: "describe('functions'" },
        ],
        concepts: [
            'The first tab runs with `node examples/ts/functions.ts`. The tests tab holds the exercises.',
            'Types come after the name: `title: string`, and the return type after the parentheses, `): string`. Default values work as in PHP.',
            '`name?: string` is optional: callers may leave it out, and inside the function it is `string | undefined`.',
            'Arrow functions, `(title) => …`, are short closures like `fn`. Every closure captures outside variables automatically, so there is never a `function () use ($prefix)`.',
            'Functions are values. A parameter typed `(n: number) => number` is a typed `callable`, so TypeScript checks what you pass in. Passing `withPrefix` to `.map()` is `->map($withPrefix)`.',
            'React event handlers are these functions: `onClick={() => …}` passes an arrow function as a value, where Blade would write `wire:click="…"`.',
            '`+` joins strings, where PHP uses `.`.',
        ],
        exercise:
            'Call `label(42)` in a test and run `npm run types:check`: TS2345 says a `number` is not a `string`. Then give `greet` a second parameter, `greeting = "Hello"`, and test both calls.',
    },
    {
        track: 'ts-basics',
        slug: 'ts-arrays-objects',
        phrase: { from: 'collect($points)->filter(fn ($p) => $p > 2)', to: 'points.filter((p) => p > 2)' },
        title: 'Arrays & objects',
        intro: "PHP's array does two jobs. TypeScript uses arrays for lists and objects for keyed data, and the array helpers are methods you chain like a Laravel collection.",
        php: code`
$points = [3, 8, 1, 5];

dump(collect($points)->filter(fn ($p) => $p > 2)->map(fn ($p) => $p * 2)->values()->all());
dump(collect($points)->sum());
dump(collect($points)->first(fn ($p) => $p > 4));

$todo = ['id' => 1, 'title' => 'Learn objects', 'completed_at' => null];
dump(Arr::get($todo, 'title'));

['title' => $title] = $todo;
[$first, $rest] = [Arr::first($points), array_slice($points, 1)];
dump($title, $first, $rest);

$renamed = [...$todo, 'title' => 'New'];
$withoutCompletedAt = Arr::except($todo, 'completed_at');
dump($renamed, $todo['completed_at'], $withoutCompletedAt);
dump([...$points, 9]);

$user = [];
dump(data_get($user, 'profile.city', 'unknown'));`,
        files: [
            { file: 'examples/ts/arrays-objects.ts', code: arraysObjectsTs },
            { file: 'tests/ts_basics.test.ts', code: tsBasicsTs, focus: "describe('arrays and objects'" },
        ],
        concepts: [
            'The first tab runs with `node examples/ts/arrays-objects.ts`. The tests tab holds the exercises.',
            'Arrays are lists only, and they come with Collection methods built in: `filter`, `map`, `find` (≈ `->first(fn)`), `some` (≈ `->contains(fn)`) and `reduce` chain left to right, with no `collect()` to wrap them in. There is no `sum()`, so `reduce` adds the numbers up.',
            '`filter` and `map` return new arrays and leave the original alone, and there are no gaps to close with `->values()`. `push` and `sort` change the array in place, which matters for React state.',
            'Keyed data is an object literal, `{ id: 1, title: "…" }`. Read a field with a dot, `todo.title`, instead of `$todo["title"]` or `Arr::get`.',
            'Destructuring: `const { title } = todo` and `const [first, ...rest] = points`. React props arrive this way, as in `function TodoItem({ todo }: Props)`.',
            '`{ ...todo, title: "New" }` copies an object and overrides one field, and `const { completedAt, ...rest } = todo` is `Arr::except`. It is how React updates state without changing the old value.',
            '`user.profile?.city ?? "unknown"` is `data_get($user, "profile.city", "unknown")`, checked by the compiler instead of a dotted string.',
            '`===` on two arrays or objects compares identity, not contents, so `[1] === [1]` is `false`. The tests use `assert.deepEqual` to compare contents.',
        ],
        exercise:
            "Add a test that gets the titles of the done todos from `[{ title: 'a', done: true }, { title: 'b', done: false }]` with `filter` and `map`, like `->where('done', true)->pluck('title')`. Then count them with `reduce` instead.",
    },
    {
        track: 'ts-basics',
        slug: 'ts-types',
        phrase: {
            from: "enum Status: string { case New = 'new'; … }",
            to: "type Status = 'new' | 'started' | 'learned';",
        },
        title: 'Interfaces & union types',
        intro: "TypeScript's type system describes the shape of data rather than classes. Unions of literal values do the job of PHP enums, and generics are real syntax instead of docblocks.",
        php: code`
final class Task
{
    public function __construct(
        public int $id,
        public string $title,
        public ?string $lessonSlug = null,
    ) {}
}

enum Status: string
{
    case New = 'new';
    case Started = 'started';
    case Learned = 'learned';

    public function next(): self
    {
        return $this === self::New ? self::Started : self::Learned;
    }
}

/** @param array{ok: true, value: int}|array{ok: false, error: string} $result */
function describeResult(array $result): string
{
    return $result['ok'] ? "got {$result['value']}" : "failed: {$result['error']}";
}

/**
 * @template T
 * @param  Collection<int, T>  $items
 * @return T|null
 */
function firstOf(Collection $items): mixed
{
    return $items->first();
}

$task = new Task(id: 1, title: 'Learn interfaces');
dump($task, Status::New->next(), describeResult(['ok' => false, 'error' => 'nope']), firstOf(collect([$task]))?->title);`,
        files: [
            { file: 'examples/ts/types.ts', code: typesExampleTs },
            { file: 'tests/ts_basics.test.ts', code: tsBasicsTs, focus: "describe('types'" },
            { file: 'resources/js/types/index.ts', code: typesTs, focus: 'export interface Todo' },
        ],
        concepts: [
            'The first tab runs with `node examples/ts/types.ts`. The tests tab holds the exercises.',
            '`interface Task { … }` describes the shape of an object, like a DTO with no code or constructor. It disappears when the code runs, and a plain object literal satisfies it.',
            '`lessonSlug?: string` marks an optional field. A `type` alias can describe objects too, and can also name unions.',
            "A union of string literals, `'new' | 'started' | 'learned'`, works like a backed enum cast on a model: any other string is a compile error, and the values travel as plain strings in JSON, just as `$casts` serialises an enum to its value.",
            'Narrowing: inside `result.ok ? … : …`, TypeScript knows which member of the union you have, so `result.value` is allowed on one side and `result.error` on the other. PHPStan can only check this from the docblock; here it is the type.',
            'Generics such as `firstOf<T>(items: T[]): T | undefined` are real syntax for what PHPStan writes in `@template` docblocks, like `Collection<int, Task>`.',
            '`Record<string, number>` is an object used as a dictionary, the TypeScript type for `array<string, int>`.',
            "The app's `types/index.ts` is where the API Resource shapes live: `interface Todo` mirrors what the Rust model serialises, and `type Lesson` is a union narrowed on `track`.",
        ],
        exercise:
            "Add `'archived'` to `Status` and run `npm run types:check`. Nothing fails, because `next` returns `'learned'` for anything else. Rewrite `next` as a `switch` with a `never` default, and the new status becomes an error.",
    },
    {
        track: 'ts-basics',
        slug: 'ts-modules-async',
        phrase: { from: 'use Illuminate\\Support\\Facades\\Http;', to: "import { useState } from 'react';" },
        title: 'Modules & async',
        intro: 'Every file is a module that imports what it uses, by path. Work that finishes later, such as a network request, is a Promise that you `await`.',
        php: code`
namespace App\Support;

use Illuminate\Http\Client\Pool;
use Illuminate\Http\Client\RequestException;
use Illuminate\Support\Facades\Http;

function fetchTitle(int $id): string
{
    return Http::get("https://todos.test/todos/{$id}")->throw()->json('title');
}

try {
    fetchTitle(0);
} catch (RequestException $e) {
    dump($e->getMessage());
}

dump(Http::pool(fn (Pool $pool) => [
    $pool->get('https://todos.test/todos/1'),
    $pool->get('https://todos.test/todos/2'),
]));`,
        files: [
            { file: 'examples/ts/modules-async.ts', code: modulesAsyncTs },
            { file: 'tests/ts_basics.test.ts', code: tsBasicsTs, focus: "describe('async'" },
            {
                file: 'resources/js/components/todos/TodoPanel.tsx',
                code: todoPanelTsx,
                focus: "import { useState } from 'react';",
            },
        ],
        concepts: [
            'The first tab runs with `node examples/ts/modules-async.ts`. A short `wait` stands in for the network, so it runs offline. The tests tab holds the exercises.',
            "Each file is a module. `export` makes something public, and `import { useState } from 'react'` pulls it in, like `use` but by path instead of namespace. Nothing is global, and there are no facades.",
            "`export default` marks a file's main export, which you import without braces. Every Inertia page is an `export default function`.",
            '`import type { Todo }` imports only a type, and it is erased when the code runs.',
            '`@/` is an alias for `resources/js/`, set in `tsconfig.json`, much as `App\\` maps to `app/` in `composer.json`.',
            'An `async` function returns a `Promise`, a value that arrives later, and `await` waits for it, like `.await` in Rust. `Http::get()` simply blocks instead.',
            '`Promise.all` waits for several promises at once, like `Http::pool` or `Concurrency::run`.',
            'A rejected promise throws at the `await`, as `->throw()` does for a failed response, so `try`/`catch` works as in PHP. The caught value is `unknown`, so check `error instanceof Error` before reading `.message`.',
        ],
        exercise:
            "Add `fetchTitle(0)` to the `Promise.all` test and run `npm run test:basics`: one failure rejects the whole batch. Then switch to `Promise.allSettled` and assert on each result's `status`.",
    },
    {
        track: 'react',
        slug: 'react-components',
        phrase: {
            from: '<x-todo-item :todo="$todo" />',
            to: '<TodoItem todo={todo} />',
        },
        title: 'Pages, components & JSX',
        intro: 'Blade components become functions that return markup. An Inertia page is just the top-level component for a route.',
        flavor: 'Blade',
        blade: code`
{{-- resources/views/todos/index.blade.php --}}
<x-app-layout title="Todos">
    <ul>
        @foreach ($todos as $todo)
            <x-todo-item :todo="$todo" />
        @endforeach
    </ul>
</x-app-layout>

{{-- resources/views/components/todo-item.blade.php --}}
<li @class(['line-through' => $todo->completed_at])>
    {{ $todo->title }}
</li>`,
        vue: {
            phrase: '<TodoItem :todo="todo" />',
            code: vue`
<!-- resources/js/pages/Todos/Index.vue -->
<script setup lang="ts">
import TodoItem from '@/components/todos/TodoItem.vue';
import AppLayout from '@/layouts/AppLayout.vue';
import type { Todo } from '@/types';

defineProps<{ todos: Todo[] }>();
</script>

<template>
    <AppLayout title="Todos">
        <ul>
            <TodoItem v-for="todo in todos" :key="todo.id" :todo="todo" />
        </ul>
    </AppLayout>
</template>

<!-- resources/js/components/todos/TodoItem.vue -->
<template>
    <li :class="{ 'line-through': todo.completed_at }">
        {{ todo.title }}
    </li>
</template>`,
        },
        files: [
            {
                file: 'resources/js/pages/Todos/Index.tsx',
                code: indexTsx,
                focus: 'export default function Index',
            },
            {
                file: 'resources/js/components/todos/TodoItem.tsx',
                code: todoItemTsx,
                focus: 'return (',
            },
        ],
        concepts: [
            'A component is a function that returns JSX. `TodoItem` is your `<x-todo-item>`, and its file is the component.',
            'JSX is HTML inside JavaScript. `{todo.title}` is `{{ $todo->title }}`, auto-escaped just like Blade.',
            'It is `className`, not `class`, because JSX is JavaScript. Conditional classes are a template string, which plays the role of `@class([…])`.',
            '`<>…</>` is a fragment: a wrapper that renders nothing, used to return several elements.',
            '`inertia::render("Todos/Index", …)` in Rust loads `resources/js/pages/Todos/Index.tsx`. It is `view(\'todos.index\')` for Inertia.',
            'In Vue the same component is a `.vue` file with a `<template>`, so it reads like Blade: `{{ todo.title }}` and `:class="{ \u2026 }"` (\u2248 `@class`). React has no template language; the markup is a JavaScript expression, which is why `class` becomes `className` and loops become `.map()`.',
            '`inertia::render("Todos/Index", \u2026)` would load `Todos/Index.vue` with the Vue adapter. The Rust side does not change when you swap React for Vue.',
        ],
        exercise:
            'In `TodoItem.tsx`, show the creation date under the title with `{new Date(todo.created_at).toLocaleDateString()}`. Vite hot-reloads it instantly.',
    },
    {
        track: 'react',
        slug: 'react-props',
        phrase: {
            from: "@props(['todo'])",
            to: 'function TodoItem({ todo }: Props)',
        },
        title: 'Props, children & types',
        intro: "Props are a component's typed arguments. They mirror the Rust structs, because JSON is the only thing that crosses the wire.",
        flavor: 'Blade',
        blade: code`
{{-- components/todo-item.blade.php --}}
@props(['todo'])

<li>{{ $todo->title }}</li>

{{-- components/app-layout.blade.php --}}
@props(['title'])

<html>
    <head><title>{{ $title }}</title></head>
    <body>{{ $slot }}</body>
</html>`,
        vue: {
            phrase: 'const { todo } = defineProps<{ todo: Todo }>();',
            code: vue`
<!-- resources/js/components/todos/TodoItem.vue -->
<script setup lang="ts">
import type { Todo } from '@/types';

const { todo } = defineProps<{ todo: Todo }>();
</script>

<template>
    <li>{{ todo.title }}</li>
</template>

<!-- resources/js/layouts/AppLayout.vue -->
<script setup lang="ts">
import { Head } from '@inertiajs/vue3';

defineProps<{ title: string }>();
</script>

<template>
    <Head :title="title" />
    <main>
        <slot />
    </main>
</template>`,
        },
        files: [
            {
                file: 'resources/js/components/todos/TodoItem.tsx',
                code: todoItemTsx,
                focus: 'interface Props',
            },
            {
                file: 'resources/js/layouts/AppLayout.tsx',
                code: appLayoutTsx,
                focus: 'export default function AppLayout',
            },
            {
                file: 'resources/js/types/index.ts',
                code: typesTs,
                focus: 'export interface Todo',
            },
        ],
        concepts: [
            "`function TodoItem({ todo }: Props)` destructures the props, like `@props(['todo'])` but typed.",
            'Props are read-only. A child never changes them; it asks the parent, or the server, to change them.',
            '`interface Todo` mirrors the Rust `struct Todo`. A Rust `Option<String>` arrives as JSON `null`, so the TS type is `string | null`. `lesson_slug?: string` would mean "the key may be missing", which is a different thing.',
            '`children` is `{{ $slot }}`: whatever you nest between `<AppLayout>` tags.',
            "`<Head title=…>` sets the document title, like `@section('title')`.",
            '`defineProps<{ todo: Todo }>()` is the Vue spelling of `({ todo }: Props)`. Both are a typed `@props`, and in both a child never writes to its props.',
            "`children` is Vue's default `<slot />` and Blade's `{{ $slot }}`. Named slots (`<template #header>`, `<x-slot:header>`) become ordinary props in React, like `header` on `AppLayout`.",
        ],
        exercise:
            'Delete `title: string;` from `interface Todo` and run `npm run types:check`. Every `todo.title` lights up, like a missing struct field in Rust. Restore it. Then notice that changing `string | null` to `string` would produce no error: TypeScript trusts what you declare, so keeping it in sync with Rust is your job.',
    },
    {
        track: 'react',
        slug: 'react-lists',
        phrase: {
            from: '@foreach ($todos as $todo)',
            to: '{todos.map((todo) => <TodoItem key={todo.id} todo={todo} />)}',
        },
        title: 'Lists, conditionals & keys',
        intro: 'There are no directives in JSX. Loops and conditions are ordinary JavaScript expressions.',
        flavor: 'Blade',
        blade: code`
@forelse ($visible as $todo)
    <x-todo-item :todo="$todo" wire:key="todo-{{ $todo->id }}" />
@empty
    <p>Nothing here yet.</p>
@endforelse

@if ($todo->lesson_slug)
    <a href="/lessons#lesson={{ $todo->lesson_slug }}">Open lesson →</a>
@endif`,
        vue: {
            phrase: '<TodoItem v-for="todo in todos" :key="todo.id" :todo="todo" />',
            code: vue`
<!-- resources/js/components/todos/TodoPanel.vue -->
<template>
    <ul v-if="visible.length > 0">
        <TodoItem v-for="todo in visible" :key="todo.id" :todo="todo" />
    </ul>
    <p v-else>Nothing here yet.</p>
</template>

<!-- resources/js/components/todos/TodoItem.vue -->
<template>
    <Link v-if="todo.lesson_slug" :href="lessonHref(todo.lesson_slug)">
        Open lesson
    </Link>
</template>`,
        },
        files: [
            {
                file: 'resources/js/components/todos/TodoPanel.tsx',
                code: todoPanelTsx,
                focus: 'visible.length > 0',
            },
            {
                file: 'resources/js/components/todos/TodoItem.tsx',
                code: todoItemTsx,
                focus: '{todo.lesson_slug && (',
            },
        ],
        concepts: [
            '`@foreach` becomes `array.map()`, turning each todo into an element.',
            "`key={todo.id}` tells React which row is which between renders, like `wire:key`. Without a stable key, React can attach one row's state to another.",
            '`@forelse/@empty` becomes a ternary: `condition ? <ul>…</ul> : <p>…</p>`.',
            '`@if` without an `else` becomes `{condition && <a>…</a>}`. Watch out: `{0 && …}` renders a literal `0`.',
            'Vue keeps directives: `v-for` with `:key` is `@foreach` with `wire:key`, and `v-if`/`v-else` is `@if`/`@else`. React has none, so the same logic is `.map()`, a ternary and `&&`.',
            'Keys matter for the same reason in all three: Vue, React and Livewire match rows between renders by key, not by position.',
        ],
        exercise:
            'In `TodoPanel.tsx`, change `key={todo.id}` to `key={index}` using `visible.map((todo, index) => …)`. Double-click a todo to edit it, then delete the todo above it: the edit box jumps to the wrong row. Revert.',
    },
    {
        track: 'react',
        slug: 'react-state',
        phrase: {
            from: 'x-data="{ editing: false }"',
            to: 'const [editing, setEditing] = useState(false);',
        },
        title: 'Events & state',
        intro: "Alpine's `x-data` is the closest thing to React state: local, in the browser, and the markup follows it.",
        flavor: 'Alpine',
        blade: code`
<li x-data="{ editing: false }">
    <span x-show="!editing" @dblclick="editing = true">
        {{ $todo->title }}
    </span>

    <input x-show="editing" @keydown.escape="editing = false">
</li>`,
        vue: {
            phrase: 'const editing = ref(false);',
            code: vue`
<!-- resources/js/components/todos/TodoItem.vue -->
<script setup lang="ts">
import { ref } from 'vue';

const editing = ref(false);

function edit() {
    editing.value = true;
}
</script>

<template>
    <li>
        <span v-if="!editing" @dblclick="edit">{{ todo.title }}</span>
        <input v-else @keydown.esc="editing = false" />
    </li>
</template>`,
        },
        files: [
            {
                file: 'resources/js/components/todos/TodoItem.tsx',
                code: todoItemTsx,
                focus: 'const [editing, setEditing]',
            },
        ],
        concepts: [
            '`useState(false)` is `x-data="{ editing: false }"`: local UI state that lives in the browser.',
            'It returns `[value, setter]`. `setEditing(true)` does not mutate anything; it schedules a re-render with the new value.',
            'React re-runs the whole `TodoItem` function on every render. Values like `done` are simply recomputed, and the JSX is chosen fresh each time, so there is no `x-show`.',
            '`onDoubleClick={edit}` is `@dblclick`. Pass the function; do not call it, because `onClick={edit()}` would run during render.',
            'Rules of hooks: call `useState` and `useEffect` at the top level of a component, never inside an `if` or a loop. React matches hooks by call order.',
            'Never mutate state with `todos.push(x)`. Create a new value with `[...todos, x]` so React notices the change.',
            "`ref(false)` is Vue's `useState(false)`, but you change it by assigning: `editing.value = true` in the script, `editing = false` in the template. Vue tracks the assignment and updates only what read the value; React needs the setter and re-runs the whole component function.",
            "Vue's `@dblclick` and `@keydown.esc` are Alpine's syntax. React spells them `onDoubleClick` and `onKeyDown`, and checks `event.key === 'Escape'` itself.",
            'Vue has no rules of hooks. `setup` runs once per component, so a `ref()` inside an `if` is fine there; React calls the component again on every render and matches hooks by call order.',
        ],
        exercise:
            'Add `const [hovered, setHovered] = useState(false)`, set it with `onMouseEnter`/`onMouseLeave` on the `<li>`, and use it to show the delete button instead of the `group-hover` class.',
    },
    {
        track: 'react',
        slug: 'react-forms',
        phrase: {
            from: "@error('title') {{ $message }} @enderror",
            to: '{errors.title && <p>{errors.title}</p>}',
        },
        title: 'Forms & validation errors',
        intro: 'Inertia forms post to the Rust handlers, and the `#[validate]` errors come back as props, the way `@error` works with Blade.',
        flavor: 'Blade',
        blade: code`
<form method="POST" action="/todos">
    @csrf
    <input name="title" value="{{ old('title') }}">
    @error('title')
        <p>{{ $message }}</p>
    @enderror
    <button>Add</button>
</form>

{{-- Livewire: two-way binding --}}
<input wire:model="title">`,
        vue: {
            phrase: '<input v-model="form.title" />',
            code: vue`
<!-- resources/js/components/todos/NewTodoForm.vue -->
<script setup lang="ts">
import { Form } from '@inertiajs/vue3';
</script>

<template>
    <Form action="/todos" method="post" reset-on-success #default="{ errors, processing }">
        <input name="title" placeholder="Add a todo" />
        <button type="submit" :disabled="processing">Add</button>
        <p v-if="errors.title">{{ errors.title }}</p>
    </Form>
</template>

<!-- resources/js/components/todos/TodoItem.vue -->
<script setup lang="ts">
import { useForm } from '@inertiajs/vue3';

const { todo } = defineProps<{ todo: Todo }>();
const form = useForm({ title: todo.title });

function save() {
    form.patch(\`/todos/\${todo.id}\`, { preserveScroll: true });
}
</script>

<template>
    <form @submit.prevent="save">
        <input v-model="form.title" />
        <p v-if="form.errors.title">{{ form.errors.title }}</p>
    </form>
</template>`,
        },
        files: [
            {
                file: 'resources/js/components/todos/NewTodoForm.tsx',
                code: newTodoFormTsx,
                focus: '<Form',
            },
            {
                file: 'resources/js/components/todos/TodoItem.tsx',
                code: todoItemTsx,
                focus: 'const form = useForm',
            },
        ],
        concepts: [
            '`<Form action="/todos" method="post">` is Inertia\'s `<form>`: it submits over XHR, handles CSRF for you and keeps the page alive.',
            "Its child is a render prop, a function `({ errors, processing }) => …` that the form calls with its current state. `errors.title` is `@error('title')`, filled by the Rust `#[validate]` rules.",
            'Uncontrolled input: `<Form>` reads `name="title"` from the DOM on submit, like a classic HTML form.',
            'Controlled input, used by the inline edit: `useForm` holds `data.title`, `value=` displays it and `onChange` writes every keystroke back. This is what `wire:model` does, minus the server round-trip.',
            '`resetOnSuccess` clears the field after a successful submit; `processing` disables the button while the request runs.',
            'The Inertia Vue adapter has the same `<Form>` and `useForm`. Its `<Form>` hands `errors` and `processing` to a scoped slot, `#default="{ errors }"`, where React passes them to a render-prop function.',
            '`v-model="form.title"` is `wire:model` without the round-trip. React has no two-way binding, so the controlled input pairs `value=` with `onChange` by hand, and `@submit.prevent` becomes the `event.preventDefault()` in `save`.',
        ],
        exercise:
            'Submit an empty todo and read the error: it is the Rust validation message. Then paste 300 characters and watch `max_length(255)` reject it.',
    },
    {
        track: 'react',
        slug: 'react-server',
        phrase: {
            from: 'wire:click="toggle({{ $todo->id }})"',
            to: 'router.post(`/todos/${todo.id}/completion`)',
        },
        title: 'Talking to the server',
        intro: 'Livewire calls methods on a server component. Inertia makes ordinary HTTP visits to your Rust handlers and receives fresh props back.',
        flavor: 'Livewire',
        blade: code`
{{-- Livewire --}}
<input type="checkbox"
       wire:click="toggle({{ $todo->id }})"
       @checked($todo->completed_at)>

<button wire:click="delete({{ $todo->id }})">×</button>

{{-- Plain Blade --}}
<form method="POST" action="/todos/{{ $todo->id }}">
    @csrf
    @method('DELETE')
    <button>×</button>
</form>`,
        vue: {
            phrase: '<input type="checkbox" :checked="done" @change="toggle" />',
            code: vue`
<!-- resources/js/components/todos/TodoItem.vue -->
<script setup lang="ts">
import { router } from '@inertiajs/vue3';
import { computed } from 'vue';

import type { Todo } from '@/types';

const { todo } = defineProps<{ todo: Todo }>();
const done = computed(() => todo.completed_at !== null);

function toggle() {
    const url = \`/todos/\${todo.id}/completion\`;

    if (done.value) {
        router.delete(url, { preserveScroll: true });
    } else {
        router.post(url, {}, { preserveScroll: true });
    }
}
</script>

<template>
    <input type="checkbox" :checked="done" @change="toggle" />
    <button @click="router.delete(\`/todos/\${todo.id}\`, { preserveScroll: true })">×</button>
</template>`,
        },
        files: [
            {
                file: 'resources/js/components/todos/TodoItem.tsx',
                code: todoItemTsx,
                focus: 'function toggle',
            },
        ],
        concepts: [
            '`router.post/patch/delete(url)` is an Inertia visit: XHR to a Rust handler, which redirects, and Inertia swaps in the new props. It is the `wire:click` round-trip without a server-side component class.',
            'Server props are the source of truth. `checked={done}` comes from `todo.completed_at`, so there is no local copy to drift out of sync.',
            '`preserveScroll: true` keeps your place when the page re-renders after the redirect.',
            'Real `DELETE` and `PATCH` requests: no `@method` spoofing.',
            "The URLs here are hand-written strings. Compare Rust's `redirect!(todos::index)`, which cannot go stale.",
            '`router` from `@inertiajs/vue3` is the same object with the same `post`, `patch` and `delete`, so this lesson barely changes in Vue: `@change` instead of `onChange`, `:checked` instead of `checked={\u2026}`. The Rust handlers cannot tell which adapter sent the request.',
        ],
        exercise:
            'Open DevTools → Network and tick a todo. Follow the POST to `/todos/{id}/completion`, the 302 to `/todos`, and the JSON page response carrying the fresh `todos` prop.',
    },
    {
        track: 'react',
        slug: 'react-derived',
        phrase: {
            from: '#[Computed] public function visible()',
            to: 'const visible = { all: todos, active, done }[filter];',
        },
        title: 'Derived state & lifting state up',
        intro: 'Keep the smallest possible state and compute everything else during render. That is a computed property, minus the ceremony.',
        flavor: 'Livewire',
        blade: code`
class TodoList extends Component
{
    public string $filter = 'all';

    #[Computed]
    public function visible()
    {
        return match ($this->filter) {
            'active' => $this->todos->whereNull('completed_at'),
            'done' => $this->todos->whereNotNull('completed_at'),
            default => $this->todos,
        };
    }
}`,
        vue: {
            phrase: 'const visible = computed(() => ({ all: todos, active, done })[filter.value]);',
            code: vue`
<!-- resources/js/components/todos/TodoPanel.vue -->
<script setup lang="ts">
import { computed, ref } from 'vue';

import TodoFilters from '@/components/todos/TodoFilters.vue';
import type { Filter, Todo } from '@/types';

const { todos } = defineProps<{ todos: Todo[] }>();
const filter = ref<Filter>('all');

const active = computed(() => todos.filter((todo) => todo.completed_at === null));
const done = computed(() => todos.filter((todo) => todo.completed_at !== null));
const visible = computed(() => ({ all: todos, active: active.value, done: done.value })[filter.value]);
</script>

<template>
    <TodoFilters v-model="filter" />
</template>

<!-- resources/js/components/todos/TodoFilters.vue -->
<script setup lang="ts">
const filter = defineModel<Filter>({ required: true });
</script>`,
        },
        files: [
            {
                file: 'resources/js/components/todos/TodoPanel.tsx',
                code: todoPanelTsx,
                focus: 'const [filter, setFilter]',
            },
            {
                file: 'resources/js/components/todos/TodoFilters.tsx',
                code: todoFiltersTsx,
                focus: 'export default function TodoFilters',
            },
        ],
        concepts: [
            'Only `filter` is state. `active`, `done` and `visible` are computed from props and state on every render: a `#[Computed]` property without the attribute.',
            'Do not copy props into state with `useState(todos)`. The copy goes stale as soon as the server sends new props.',
            'Lifting state up: `TodoFilters` does not own the filter; `TodoPanel` does, and passes `value` and an `onChange` callback down, and children talk to parents through callbacks.',
            '`useMemo` caches an expensive calculation between renders. Filtering a few dozen todos is cheap, so plain variables are clearer.',
            "`type Filter = 'all' | 'active' | 'done'` is a string-literal union, TypeScript's lightweight enum, so `setFilter('finished')` is a type error.",
            '`computed()` is the Vue twin of `#[Computed]`: it caches the value and recomputes only when `todos` or `filter` change. React has no cache by default; it recomputes on every render, and `useMemo` is the opt-in cache.',
            'Lifting state up is `v-model` on a component in Vue, with `defineModel()` in the child, much like `wire:model` on a nested Livewire component. React writes out both halves: `value` down and `onChange` up.',
        ],
        exercise:
            'Add a `lessons` filter: extend `Filter`, add it to `FILTERS`, then run `npm run types:check` and let the errors in `TodoPanel.tsx` guide you to every place that needs it.',
    },
    {
        track: 'react',
        slug: 'react-effects',
        phrase: {
            from: 'x-init="\u2026" @hashchange.window="\u2026"',
            to: 'useEffect(() => { \u2026 }, []);',
        },
        title: 'Effects, refs & custom hooks',
        intro: '`useEffect` is the most misused hook. Its one job is to sync React with something outside React, such as the URL hash or the DOM.',
        flavor: 'Alpine',
        blade: code`
<div x-data="{ lesson: 'rust-tooling' }"
     x-init="lesson = location.hash.slice(8) || lesson"
     @hashchange.window="lesson = location.hash.slice(8)">
    <pre x-ref="code">…</pre>
</div>

{{-- Livewire --}}
#[Url]
public string $lesson = 'rust-tooling';`,
        vue: {
            phrase: 'onMounted(() => { \u2026 }); watch(slug, \u2026);',
            code: vue`
// resources/js/composables/useSelectedLesson.ts
import { onMounted, onUnmounted, ref, watch } from 'vue';

export function useSelectedLesson(fallback: string) {
    const slug = ref(fallback);

    function readHash() {
        if (window.location.hash.startsWith('#lesson=')) {
            slug.value = window.location.hash.slice('#lesson='.length);
        }
    }

    onMounted(() => {
        slug.value = window.localStorage.getItem('selected-lesson') ?? fallback;
        readHash();
        window.addEventListener('hashchange', readHash);
    });

    onUnmounted(() => window.removeEventListener('hashchange', readHash));

    watch(slug, (next) => window.localStorage.setItem('selected-lesson', next));

    return slug;
}

<!-- resources/js/components/lessons/CodeCompare.vue -->
<script setup lang="ts">
import { useTemplateRef } from 'vue';

const container = useTemplateRef<HTMLPreElement>('code');
</script>

<template>
    <pre ref="code">…</pre>
</template>`,
        },
        files: [
            {
                file: 'resources/js/hooks/useSelectedLesson.ts',
                code: useSelectedLessonTs,
                focus: 'useEffect(() => {',
            },
            {
                file: 'resources/js/components/lessons/CodeCompare.tsx',
                code: codeCompareTsx,
                focus: 'const container = useRef',
            },
            {
                file: 'resources/js/pages/Lessons/Index.tsx',
                code: lessonsIndexTsx,
                focus: 'useSelectedLesson(',
            },
        ],
        concepts: [
            '`useEffect` runs after render. The empty dependency array `[]` means "once, on mount" (≈ `x-init`), and the function it returns is the cleanup, which removes the listener.',
            'Use it only for external systems, like the URL hash and `localStorage` here. If a value can be computed from props or state, compute it during render (lesson R7).',
            'An effect that only copies one state into another causes an extra render with a stale value.',
            "`useRef` holds a DOM element or value across renders without causing one. `CodeCompare` uses it to scroll the code to the focus line, like Alpine's `x-ref`.",
            'A custom hook such as `useSelectedLesson` is just a function that calls hooks. It makes the logic reusable, a bit like a Livewire trait.',
            'Vue splits `useEffect` into named hooks: `onMounted` and `onUnmounted` for setup and cleanup, and `watch(slug, \u2026)` for "run when this changes". React folds all three into `useEffect`, its cleanup function and its dependency array.',
            "`useTemplateRef('code')` with `ref=\"code\"` is `useRef` with `ref={container}`, and Alpine's `x-ref`. A Vue composable is a React custom hook: both are plain functions whose names start with `use`.",
        ],
        exercise:
            "In `LessonView`, add `const [heading, setHeading] = useState(''); useEffect(() => setHeading(lesson.title), [lesson]);` and render `heading` in the `<h1>`. Switch lessons and notice the flash of the old title. Then replace it with `const heading = lesson.title;`.",
    },
    {
        track: 'react',
        slug: 'react-shared',
        phrase: {
            from: "View::share('name', config('app.name'));",
            to: 'const { name } = usePage<SharedProps>().props;',
        },
        title: 'Shared data & typed unions',
        intro: 'Here the two tracks meet: a Rust trait shares props with every page, and a TypeScript union plays the role of a Rust enum.',
        flavor: 'Blade',
        blade: code`
// HandleInertiaRequests.php
public function share(Request $request): array
{
    return [
        ...parent::share($request),
        'name' => config('app.name'),
    ];
}

// Blade-only apps
View::share('name', config('app.name'));`,
        vue: {
            phrase: 'const page = usePage<SharedProps>();',
            code: vue`
<!-- resources/js/layouts/AppLayout.vue -->
<script setup lang="ts">
import { Head, usePage } from '@inertiajs/vue3';
import { computed } from 'vue';

import type { SharedProps } from '@/types';

const { title } = defineProps<{ title: string }>();
const page = usePage<SharedProps>();
const name = computed(() => page.props.name);
</script>

<template>
    <Head :title="\`\${title} | \${name}\`" />
    <p>{{ $page.props.name }}</p>
</template>`,
        },
        files: [
            {
                file: 'src/http/middleware/handle_inertia_requests.rs',
                code: inertiaMiddlewareRs,
                focus: 'async fn share',
            },
            {
                file: 'resources/js/layouts/AppLayout.tsx',
                code: appLayoutTsx,
                focus: 'usePage<SharedProps>',
            },
            {
                file: 'resources/js/types/index.ts',
                code: typesTs,
                focus: 'export type Lesson =',
            },
            {
                file: 'resources/js/components/lessons/CodeCompare.tsx',
                code: codeCompareTsx,
                focus: 'switch (lesson.track)',
            },
        ],
        concepts: [
            'Shared props are set once in Rust, in `HandleInertiaRequests::share`, and arrive on every page. `usePage<SharedProps>().props.name` reads them anywhere.',
            'The boundary is JSON: Rust struct → serde → JSON → TS interface. Nothing checks that the two sides agree, so keep `SharedProps` and `Todo` in step with the Rust code.',
            "`type Lesson = RustLesson | ReactLesson` is a discriminated union on `track`, TypeScript's version of a Rust `enum` with data. Each variant carries different fields: `laravel` for the backend track, `blade` and `vue` for this one.",
            '`switch (lesson.track)` narrows the type in each case, like `match`. The `never` default makes it exhaustive: add another track and it stops compiling, just like a missing `match` arm in Rust.',
            'In Vue, `usePage()` returns a reactive page, so you read `page.props.name` inside `computed()`, or straight from `$page.props` in a template. React re-renders on every visit, so `usePage().props` can simply be destructured.',
            'Discriminated unions and `never` checks work the same in a Vue `<script setup lang="ts">`. Type-check `.vue` files with `vue-tsc` instead of `tsc`.',
        ],
        exercise:
            'Finish the lesson-11 exercise: add `tagline: string` to `SharedProps` and render it in `AppLayout`. Then add another member to the `Lesson` union and watch the `never` check in `CodeCompare` fail.',
    },
];

export function lessonProgress(todos: Todo[]): Map<string, Todo> {
    return new Map(todos.flatMap((todo) => (todo.lesson_slug ? [[todo.lesson_slug, todo] as const] : [])));
}

export function lessonStatus(todo: Todo | undefined): LessonStatus {
    if (!todo) {
        return 'new';
    }

    return todo.completed_at === null ? 'started' : 'learned';
}
