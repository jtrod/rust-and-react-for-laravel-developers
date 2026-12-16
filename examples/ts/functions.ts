// Functions & arrow functions, line for line with the PHP. Run it with `node examples/ts/functions.ts`.

function label(title: string, done = false): string {
    return done ? `[x] ${title}` : `[ ] ${title}`;
}

function greet(name?: string): string {
    return 'Hello, ' + (name ?? 'stranger');
}

const prefix = 'Learn: ';
const withPrefix = (title: string) => prefix + title;

const apply = (value: number, fn: (n: number) => number) => fn(value);

console.log(
    label('Learn TS'),
    greet(),
    withPrefix('Rust'),
    apply(4, (n) => n * 2),
);
console.log(['Rust', 'React'].map(withPrefix));
