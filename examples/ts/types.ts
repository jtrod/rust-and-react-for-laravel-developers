// Interfaces & union types, line for line with the PHP. Run it with `node examples/ts/types.ts`.

interface Task {
    id: number;
    title: string;
    lessonSlug?: string;
}

type Status = 'new' | 'started' | 'learned';

const next = (status: Status): Status => (status === 'new' ? 'started' : 'learned');

type Result = { ok: true; value: number } | { ok: false; error: string };

function describeResult(result: Result): string {
    return result.ok ? `got ${result.value}` : `failed: ${result.error}`;
}

function firstOf<T>(items: T[]): T | undefined {
    return items[0];
}

const task: Task = { id: 1, title: 'Learn interfaces' };
console.log(task, next('new'), describeResult({ ok: false, error: 'nope' }), firstOf([task])?.title);
