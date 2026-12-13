import { Form } from '@inertiajs/react';

export default function NewTodoForm() {
    return (
        <Form action="/todos" method="post" resetOnSuccess options={{ preserveScroll: true }}>
            {({ errors, processing }) => (
                <>
                    <div className="flex gap-2">
                        <input
                            name="title"
                            placeholder="Add a todo"
                            aria-label="New todo"
                            aria-invalid={errors.title ? true : undefined}
                            className="min-w-0 flex-1 rounded-md border border-rule bg-paper px-3 py-2 placeholder:text-muted focus:border-ink focus:bg-surface focus:outline-none"
                        />
                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-md bg-ink px-4 py-2 font-bold text-white hover:bg-ink/85 disabled:opacity-50"
                        >
                            Add
                        </button>
                    </div>
                    {errors.title && <p className="mt-1.5 text-sm text-rust">{errors.title}</p>}
                </>
            )}
        </Form>
    );
}
