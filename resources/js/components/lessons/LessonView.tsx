import { router } from '@inertiajs/react';

import CodeCompare from '@/components/lessons/CodeCompare';
import { TRACKS } from '@/components/lessons/tracks';
import { lessonStatus } from '@/lessons';
import type { Lesson, Todo } from '@/types';

interface Props {
    lesson: Lesson;
    position: number;
    trackLength: number;
    todo?: Todo;
    previous?: Lesson;
    next?: Lesson;
    onSelect: (slug: string) => void;
}

export default function LessonView({ lesson, position, trackLength, todo, previous, next, onSelect }: Props) {
    const track = TRACKS[lesson.track];

    return (
        <article className="flex min-w-0 flex-col gap-12">
            <header className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                    <p className={`text-xs font-bold tracking-[0.12em] uppercase ${track.text}`}>
                        {track.title} · Lesson {position} of {trackLength}
                    </p>
                    <h1 className="font-display text-4xl leading-[1.1] font-semibold tracking-tight sm:text-5xl">
                        {lesson.title}
                    </h1>
                </div>

                <p className="max-w-[65ch] text-lg leading-relaxed text-ink/85">
                    <RichText text={lesson.intro} />
                </p>

                <PhrasePair lesson={lesson} />

                <ProgressAction lesson={lesson} todo={todo} next={next} onSelect={onSelect} />
            </header>

            <CodeCompare lesson={lesson} />

            <div className="grid gap-8 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
                <section>
                    <h2 className="mb-4 font-display text-2xl font-semibold">What’s different in {track.to}</h2>
                    <ul className="flex flex-col gap-3">
                        {lesson.concepts.map((concept) => (
                            <li key={concept} className="flex max-w-[72ch] gap-3 leading-relaxed">
                                <span className={`mt-2.5 size-1.5 shrink-0 rounded-full ${track.bar}`} />
                                <span>
                                    <RichText text={concept} />
                                </span>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className={`self-start rounded-xl border-t-4 ${track.border} bg-surface p-6 shadow-sm`}>
                    <h2 className="mb-3 font-display text-2xl font-semibold">Try it</h2>
                    <p className="leading-relaxed">
                        <RichText text={lesson.exercise} />
                    </p>
                </section>
            </div>

            <nav aria-label="Lesson navigation" className="grid grid-cols-2 gap-4 border-t border-rule pt-8">
                {previous ? <PagerLink lesson={previous} label="Previous" onSelect={onSelect} /> : <span />}
                {next && <PagerLink lesson={next} label="Next" onSelect={onSelect} alignEnd />}
            </nav>
        </article>
    );
}

function PhrasePair({ lesson }: { lesson: Lesson }) {
    const track = TRACKS[lesson.track];
    const from = lesson.track === 'react' ? lesson.flavor : 'PHP';

    return (
        <dl className="grid max-w-4xl grid-cols-[3.5rem_minmax(0,1fr)] items-baseline gap-x-3 gap-y-2 rounded-xl border border-rule bg-surface px-4 py-4 font-mono text-sm shadow-sm sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-x-4 sm:px-6 sm:text-base">
            <dt className="font-sans text-xs font-bold tracking-[0.12em] text-php uppercase">{from}</dt>
            <dd className="overflow-x-auto whitespace-pre text-ink/60">{lesson.phrase.from}</dd>
            <dt className={`font-sans text-xs font-bold tracking-[0.12em] uppercase ${track.text}`}>{track.to}</dt>
            <dd className="overflow-x-auto font-medium whitespace-pre">{lesson.phrase.to}</dd>
        </dl>
    );
}

interface ProgressActionProps {
    lesson: Lesson;
    todo?: Todo;
    next?: Lesson;
    onSelect: (slug: string) => void;
}

function ProgressAction({ lesson, todo, next, onSelect }: ProgressActionProps) {
    const status = lessonStatus(todo);
    const options = { preserveScroll: true };

    if (status === 'new' || !todo) {
        return (
            <div className="flex flex-wrap items-center gap-4">
                <button
                    type="button"
                    onClick={() =>
                        router.post('/todos', { title: `Learn: ${lesson.title}`, lesson_slug: lesson.slug }, options)
                    }
                    className="rounded-md bg-ink px-5 py-2.5 font-bold text-white hover:bg-ink/85"
                >
                    Start lesson
                </button>
                <span className="text-sm text-muted">Adds it to your todos so you can pick it up later.</span>
            </div>
        );
    }

    if (status === 'started') {
        return (
            <div className="flex flex-wrap items-center gap-4">
                <button
                    type="button"
                    onClick={() => router.post(`/todos/${todo.id}/completion`, {}, options)}
                    className="rounded-md bg-learned px-5 py-2.5 font-bold text-white hover:bg-learned/85"
                >
                    Mark as learned
                </button>
                <span className="text-sm text-muted">In progress. It’s on your todo list.</span>
            </div>
        );
    }

    return (
        <div className="flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-2 rounded-md bg-learned/10 px-4 py-2.5 font-bold text-learned">
                <span className="grid size-5 place-items-center rounded-full bg-learned text-xs text-white">✓</span>
                Learned
            </span>
            {next && (
                <button
                    type="button"
                    onClick={() => onSelect(next.slug)}
                    className="rounded-md bg-ink px-5 py-2.5 font-bold text-white hover:bg-ink/85"
                >
                    Next lesson: {next.title}
                </button>
            )}
            <button
                type="button"
                onClick={() => router.delete(`/todos/${todo.id}/completion`, options)}
                className="text-sm text-muted underline underline-offset-4 hover:text-ink"
            >
                Mark as not learned
            </button>
        </div>
    );
}

interface PagerLinkProps {
    lesson: Lesson;
    label: string;
    alignEnd?: boolean;
    onSelect: (slug: string) => void;
}

function PagerLink({ lesson, label, alignEnd = false, onSelect }: PagerLinkProps) {
    return (
        <button
            type="button"
            onClick={() => onSelect(lesson.slug)}
            className={`group flex flex-col gap-0.5 rounded-lg px-4 py-3 hover:bg-surface ${alignEnd ? 'items-end text-right' : 'items-start text-left'}`}
        >
            <span className="text-sm text-muted">{label}</span>
            <span className="font-bold group-hover:underline group-hover:underline-offset-4">{lesson.title}</span>
        </button>
    );
}

function RichText({ text }: { text: string }) {
    return text.split('`').map((part, i) =>
        i % 2 === 1 ? (
            <code key={i} className="rounded bg-ink/[0.06] px-1.5 py-0.5 font-mono text-[0.85em]">
                {part}
            </code>
        ) : (
            part
        ),
    );
}
