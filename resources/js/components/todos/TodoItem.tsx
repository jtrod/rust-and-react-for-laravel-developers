import { Link, router, useForm } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';

import { lessonHref } from '@/hooks/useSelectedLesson';
import type { Todo } from '@/types';

interface Props {
    todo: Todo;
}

export default function TodoItem({ todo }: Props) {
    const [editing, setEditing] = useState(false);
    const form = useForm({ title: todo.title });
    const done = todo.completed_at !== null;

    function toggle() {
        const url = `/todos/${todo.id}/completion`;

        if (done) {
            router.delete(url, { preserveScroll: true });
        } else {
            router.post(url, {}, { preserveScroll: true });
        }
    }

    function edit() {
        form.setData('title', todo.title);
        setEditing(true);
    }

    function save(event: FormEvent) {
        event.preventDefault();
        form.patch(`/todos/${todo.id}`, {
            preserveScroll: true,
            onSuccess: () => setEditing(false),
        });
    }

    function cancel() {
        form.clearErrors();
        setEditing(false);
    }

    function destroy() {
        router.delete(`/todos/${todo.id}`, { preserveScroll: true });
    }

    return (
        <li className="group flex items-start gap-3 rounded-md px-2 py-2 hover:bg-paper">
            <input
                type="checkbox"
                checked={done}
                onChange={toggle}
                aria-label={done ? `Mark “${todo.title}” as not done` : `Mark “${todo.title}” as done`}
                className="mt-1 size-4 shrink-0 accent-learned"
            />

            <div className="min-w-0 flex-1">
                {editing ? (
                    <form onSubmit={save}>
                        <input
                            autoFocus
                            value={form.data.title}
                            onChange={(event) => form.setData('title', event.target.value)}
                            onKeyDown={(event) => event.key === 'Escape' && cancel()}
                            aria-label="Todo title"
                            className="w-full rounded border border-ink bg-surface px-2 py-0.5"
                        />
                        {form.errors.title && <p className="mt-1 text-sm text-rust">{form.errors.title}</p>}
                    </form>
                ) : (
                    <p
                        onDoubleClick={edit}
                        className={`leading-snug break-words ${done ? 'text-muted line-through' : ''}`}
                    >
                        {todo.title}
                    </p>
                )}

                {todo.lesson_slug && (
                    <Link
                        href={lessonHref(todo.lesson_slug)}
                        className="mt-0.5 inline-block text-sm text-muted underline underline-offset-4 hover:text-ink"
                    >
                        Open lesson
                    </Link>
                )}
            </div>

            <button
                type="button"
                onClick={destroy}
                title={todo.lesson_slug ? 'Delete. This also resets the lesson’s progress.' : 'Delete'}
                aria-label={`Delete “${todo.title}”`}
                className="rounded px-1.5 text-lg leading-none text-muted opacity-0 group-hover:opacity-100 hover:bg-rust/10 hover:text-rust focus:opacity-100"
            >
                ×
            </button>
        </li>
    );
}
