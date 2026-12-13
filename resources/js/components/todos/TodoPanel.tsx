import { useState } from 'react';

import NewTodoForm from '@/components/todos/NewTodoForm';
import TodoFilters, { type Filter } from '@/components/todos/TodoFilters';
import TodoItem from '@/components/todos/TodoItem';
import type { Todo } from '@/types';

interface Props {
    todos: Todo[];
}

export default function TodoPanel({ todos }: Props) {
    const [filter, setFilter] = useState<Filter>('all');

    const active = todos.filter((todo) => todo.completed_at === null);
    const done = todos.filter((todo) => todo.completed_at !== null);
    const visible = { all: todos, active, done }[filter];

    return (
        <section
            aria-labelledby="todos-heading"
            className="flex flex-col gap-4 rounded-xl border border-rule bg-surface p-6 shadow-sm"
        >
            <div>
                <h2 id="todos-heading" className="font-display text-2xl font-semibold">
                    My todos
                </h2>
                <p className="text-sm text-muted">
                    The app every lesson is built from. Double-click a todo to rename it.
                </p>
            </div>

            <NewTodoForm />

            <TodoFilters
                value={filter}
                counts={{ all: todos.length, active: active.length, done: done.length }}
                onChange={setFilter}
            />

            {visible.length > 0 ? (
                <ul className="-mx-2">
                    {visible.map((todo) => (
                        <TodoItem key={todo.id} todo={todo} />
                    ))}
                </ul>
            ) : (
                <p className="py-4 text-center text-sm text-muted">
                    {filter === 'done' ? 'Nothing finished yet.' : 'Nothing to do. Add a todo or start a lesson.'}
                </p>
            )}
        </section>
    );
}
