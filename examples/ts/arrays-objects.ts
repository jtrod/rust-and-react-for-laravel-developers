// Arrays & objects, line for line with the PHP. Run it with `node examples/ts/arrays-objects.ts`.

const points = [3, 8, 1, 5];

console.log(points.filter((p) => p > 2).map((p) => p * 2));
console.log(points.reduce((sum, p) => sum + p, 0));
console.log(points.find((p) => p > 4));

const todo = { id: 1, title: 'Learn objects', completedAt: null };
console.log(todo.title);

const { title } = todo;
const [first, ...rest] = points;
console.log(title, first, rest);

const renamed = { ...todo, title: 'New' };
const { completedAt, ...withoutCompletedAt } = todo;
console.log(renamed, completedAt, withoutCompletedAt);
console.log([...points, 9]);

const user: { profile?: { city?: string } } = {};
console.log(user.profile?.city ?? 'unknown');
