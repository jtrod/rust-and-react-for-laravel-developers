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
    return (
        <nav aria-label="Course outline" className="flex flex-col gap-8">
            {(Object.keys(TRACKS) as Track[]).map((track) => {
                const style = TRACKS[track];
                const inTrack = lessons.filter((lesson) => lesson.track === track);
                const learned = inTrack.filter((lesson) => lessonStatus(progress.get(lesson.slug)) === 'learned');
                return (
                    <section key={track}>
                        <div className="mb-1 flex items-baseline justify-between">
                            <h2 className="font-bold">{style.title}</h2>
                            <span className="text-sm text-muted">
                                {learned.length} of {inTrack.length}
                            </span>
                        </div>
                        <div className="mb-3 h-1 rounded-full bg-rule">
                            <div
                                className={`h-full rounded-full ${style.bar} transition-[width]`}
                                style={{ width: `${(learned.length / inTrack.length) * 100}%` }}
                            />
                        </div>

                        <ol className="flex flex-col">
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
