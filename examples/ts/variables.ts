// Variables & types, line for line with the PHP. Run it with `node examples/ts/variables.ts`.

const title = 'Learn TypeScript';
let count = 0;
count++;
console.log(title, count);

const todos = 3;
const progress = 0.5;
console.log(todos, progress);
console.log(7 / 2); // 3.5
console.log(Math.floor(7 / 2)); // 3

const input: unknown = '1';
console.log(Number(input) === 1); // true: you convert on purpose
console.log(input === 1); // false

const name = 'Taylor';
const message = `${name} has ${count} todos`;
console.log(message);

const completedAt = null as Date | null;
console.log(completedAt?.toLocaleDateString() ?? 'not done');
