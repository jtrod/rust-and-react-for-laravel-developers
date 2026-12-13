import { useState } from 'react';

import { TRACKS } from '@/components/lessons/tracks';
import { lessonStatus } from '@/lessons';
import type { Lesson, LessonStatus, Todo, Track } from '@/types';

interface Props {
    lessons: Lesson[];
    current: Lesson;
    progress: Map<string, Todo>;
    onSelect: (slug: string) => void;
}

export default function CourseOutline({ lessons, current, progress, onSelect }: Props) {
    const [opened, setOpened] = useState<Track[]>([]);

    function toggle(track: Track) {
        setOpened((tracks) => (tracks.includes(track) ? tracks.filter((t) => t !== track) : [...tracks, track]));
    }

    return (
        <nav aria-label="Course outline" className="flex flex-col gap-6">
            {(Object.keys(TRACKS) as Track[]).map((track) => {
                const style = TRACKS[track];
                const inTrack = lessons.filter((lesson) => lesson.track === track);
                const learned = inTrack.filter((lesson) => lessonStatus(progress.get(lesson.slug)) === 'learned');
                const isCurrent = track === current.track;
                const open = isCurrent || opened.includes(track);

                return (
                    <section key={track}>
                        <h2>
                            <button
                                type="button"
                                onClick={() => toggle(track)}
                                disabled={isCurrent}
                                aria-expanded={open}
                                aria-controls={`outline-${track}`}
                                className="group flex w-full items-center gap-2 rounded-md py-1 text-left enabled:hover:text-ink"
                            >
                                <span className="font-display text-lg font-semibold">{style.title}</span>
                                <span className="ml-auto text-sm text-muted tabular-nums">
                                    {learned.length} of {inTrack.length}
                                </span>
                                {!isCurrent && (
                                    <span
                                        aria-hidden
                                        className={`text-muted transition-transform ${open ? 'rotate-90' : ''}`}
                                    >
                                        ›
                                    </span>
                                )}
                            </button>
                        </h2>
                        <div className="mt-1 mb-3 h-1 rounded-full bg-rule">
                            <div
                                className={`h-full rounded-full ${style.bar} transition-[width]`}
                                style={{ width: `${(learned.length / inTrack.length) * 100}%` }}
                            />
                        </div>

                        <ol id={`outline-${track}`} hidden={!open} className="flex flex-col">
                            {inTrack.map((lesson, i) => {
                                const active = lesson.slug === current.slug;
                                const status = lessonStatus(progress.get(lesson.slug));

                                return (
                                    <li key={lesson.slug}>
                                        <button
                                            type="button"
                                            onClick={() => onSelect(lesson.slug)}
                                            aria-current={active ? 'page' : undefined}
                                            className={`flex w-full items-center gap-3 rounded-md border-l-[3px] py-1.5 pr-2 pl-2.5 text-left text-[15px] leading-snug ${
                                                active
                                                    ? `${style.border} bg-surface font-bold shadow-sm`
                                                    : 'border-transparent text-ink/80 hover:bg-surface/70 hover:text-ink'
                                            }`}
                                        >
                                            <StatusMark status={status} track={track} />
                                            <span className="w-5 shrink-0 text-right text-sm text-muted tabular-nums">
                                                {i + 1}
                                            </span>
                                            <span>
                                                {lesson.title}
                                                <span className="sr-only">, {STATUS_LABELS[status]}</span>
                                            </span>
                                        </button>
                                    </li>
                                );
                            })}
                        </ol>
                    </section>
                );
            })}
        </nav>
    );
}

const STATUS_LABELS: Record<LessonStatus, string> = {
    new: 'not started',
    started: 'in progress',
    learned: 'learned',
};

function StatusMark({ status, track }: { status: LessonStatus; track: Track }) {
    if (status === 'learned') {
        return (
            <span aria-hidden className="grid size-4 shrink-0 place-items-center rounded-full bg-learned text-white">
                <svg viewBox="0 0 16 16" className="size-2.5" fill="none" stroke="currentColor" strokeWidth={2.5}>
                    <path d="M3 8.5 6.5 12 13 4.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </span>
        );
    }

    if (status === 'started') {
        return (
            <span
                aria-hidden
                className={`size-4 shrink-0 rounded-full border-2 ${TRACKS[track].border} bg-[linear-gradient(90deg,currentColor_50%,transparent_50%)] ${TRACKS[track].text}`}
            />
        );
    }

    return <span aria-hidden className="size-4 shrink-0 rounded-full border-2 border-muted/70" />;
}
