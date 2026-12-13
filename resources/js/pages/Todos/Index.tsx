import TodoPanel from '@/components/todos/TodoPanel';
import AppLayout from '@/layouts/AppLayout';
import type { Todo } from '@/types';

interface Props {
    todos: Todo[];
}

export default function Index({ todos }: Props) {
    return (
        <AppLayout title="Todos">
            <div className="mx-auto flex max-w-2xl flex-col gap-6">
                <header className="flex flex-col gap-2">
                    <h1 className="text-4xl leading-tight font-bold tracking-tight">The example app</h1>
                    <p className="text-lg leading-relaxed text-ink/85">
                        Every lesson's code comes from this todo list: the Rust handlers behind it and the React
                        components on this page. Lessons you start show up here too.
                    </p>
                </header>

                <TodoPanel todos={todos} />
            </div>
        </AppLayout>
    );
}
