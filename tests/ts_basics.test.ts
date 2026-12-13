// TypeScript language basics, written as tests so every example type-checks and runs.
// Run them with `npm run test:basics`, or one lesson with `node --test --test-name-pattern=variables tests/ts_basics.test.ts`.

// node:test runs describe() and test() itself; their returned promises need no await.
// oxlint-disable typescript/no-floating-promises

import assert from 'node:assert/strict';
import { describe, test } from 'node:test';

describe('variables', () => {
    test('const cannot be reassigned, let can', () => {
        const title = 'Learn TypeScript';
        let count = 0;

        count += 1;

        assert.equal(title, 'Learn TypeScript');
        assert.equal(count, 1);
    });

    test('types are inferred or annotated', () => {
        const todos: number = 3;
        const progress = 0.5;
        const done: boolean = todos > 2;

        assert.equal(done, true);
        assert.equal(progress * 2, 1);
        assert.equal(7 / 2, 3.5);
        assert.equal(Math.floor(7 / 2), 3);
    });

    test('=== compares without converting', () => {
        const input: unknown = '1';

        assert.equal(input === 1, false);
        assert.equal(Number(input) === 1, true);
    });

    test('template literals replace interpolation', () => {
        const name = 'Taylor';
        const count = 3;

        assert.equal(`${name} has ${count} todos`, 'Taylor has 3 todos');
    });

    test('null and undefined are both "nothing"', () => {
        const completedAt: string | null = null;
        let notSetYet: string | undefined;

        assert.equal(completedAt ?? 'not done', 'not done');
        assert.equal(notSetYet ?? 'empty', 'empty');

        notSetYet = 'set';

        assert.equal(notSetYet, 'set');
    });
});

describe('functions', () => {
    function label(title: string, done = false): string {
        return done ? `[x] ${title}` : `[ ] ${title}`;
    }

    test('parameters and return values are typed', () => {
        assert.equal(label('Learn TS'), '[ ] Learn TS');
        assert.equal(label('Learn TS', true), '[x] Learn TS');
    });

    test('optional parameters may be undefined', () => {
        function greet(name?: string): string {
            return `Hello, ${name ?? 'stranger'}`;
        }

        assert.equal(greet(), 'Hello, stranger');
        assert.equal(greet('Taylor'), 'Hello, Taylor');
    });

    test('arrow functions capture variables without use()', () => {
        const prefix = 'Learn: ';
        const withPrefix = (title: string) => prefix + title;

        assert.equal(withPrefix('Rust'), 'Learn: Rust');
    });

    test('functions are values', () => {
        const apply = (value: number, fn: (n: number) => number) => fn(value);

        assert.equal(
            apply(4, (n) => n * 2),
            8,
        );
    });
});

describe('arrays and objects', () => {
    const points = [3, 8, 1, 5];

    test('array methods replace array_map and friends', () => {
        assert.deepEqual(
            points.filter((p) => p > 2).map((p) => p * 2),
            [6, 16, 10],
        );
        assert.equal(
            points.reduce((sum, p) => sum + p, 0),
            17,
        );
        assert.equal(
            points.find((p) => p > 4),
            8,
        );
        assert.equal(
            points.some((p) => p > 7),
            true,
        );
    });

    test('object literals hold named fields', () => {
        const todo = { id: 1, title: 'Learn objects', completedAt: null };

        assert.equal(todo.title, 'Learn objects');
        assert.equal(todo.completedAt, null);
    });

    test('destructuring pulls values out', () => {
        const todo = { id: 1, title: 'Destructure me' };
        const { title } = todo;
        const [first, ...rest] = points;

        assert.equal(title, 'Destructure me');
        assert.equal(first, 3);
        assert.deepEqual(rest, [8, 1, 5]);
    });

    test('spread copies and merges', () => {
        const todo = { id: 1, title: 'Old', done: false };
        const renamed = { ...todo, title: 'New' };

        assert.deepEqual(renamed, { id: 1, title: 'New', done: false });
        assert.equal(todo.title, 'Old');
        assert.deepEqual([...points, 9], [3, 8, 1, 5, 9]);
    });

    test('?. and ?? work as in PHP', () => {
        const user: { profile?: { city?: string } } = {};

        assert.equal(user.profile?.city ?? 'unknown', 'unknown');
    });
});

describe('types', () => {
    interface Task {
        id: number;
        title: string;
        lessonSlug?: string;
    }

    type Status = 'new' | 'started' | 'learned';

    type Result = { ok: true; value: number } | { ok: false; error: string };

    test('interfaces describe the shape of objects', () => {
        const task: Task = { id: 1, title: 'Learn interfaces' };

        assert.equal(task.lessonSlug, undefined);
    });

    test('literal unions act like enums', () => {
        const next = (status: Status): Status => (status === 'new' ? 'started' : 'learned');

        assert.equal(next('new'), 'started');
        assert.equal(next('started'), 'learned');
    });

    test('checks narrow a union to one member', () => {
        function describeResult(result: Result): string {
            if (result.ok) {
                return `got ${result.value}`;
            }

            return `failed: ${result.error}`;
        }

        assert.equal(describeResult({ ok: true, value: 3 }), 'got 3');
        assert.equal(describeResult({ ok: false, error: 'nope' }), 'failed: nope');
    });

    test('generics keep the type of what goes in', () => {
        function firstOf<T>(items: T[]): T | undefined {
            return items[0];
        }

        const title = firstOf(['a', 'b']);
        const counts: Record<string, number> = { all: 3, done: 1 };

        assert.equal(title?.toUpperCase(), 'A');
        assert.equal(counts.done, 1);
    });
});

describe('async', () => {
    const fetchTitle = async (id: number): Promise<string> => {
        if (id < 1) {
            throw new Error('Todo not found');
        }

        return `Todo ${id}`;
    };

    test('await reads the value of a promise', async () => {
        const title = await fetchTitle(1);

        assert.equal(title, 'Todo 1');
    });

    test('Promise.all waits for several at once', async () => {
        const titles = await Promise.all([fetchTitle(1), fetchTitle(2)]);

        assert.deepEqual(titles, ['Todo 1', 'Todo 2']);
    });

    test('try and catch handle a rejected promise', async () => {
        let message = '';

        try {
            await fetchTitle(0);
        } catch (error) {
            message = error instanceof Error ? error.message : 'unknown';
        }

        assert.equal(message, 'Todo not found');
    });
});
