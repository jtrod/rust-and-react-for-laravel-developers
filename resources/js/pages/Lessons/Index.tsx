import CourseOutline from '@/components/lessons/CourseOutline';
import LessonView from '@/components/lessons/LessonView';
import { TRACKS } from '@/components/lessons/tracks';
import { useSelectedLesson } from '@/hooks/useSelectedLesson';
import AppLayout from '@/layouts/AppLayout';
import { lessonProgress, lessonStatus, lessons } from '@/lessons';
import type { Todo } from '@/types';

interface Props {
    todos: Todo[];
}

export default function Index({ todos }: Props) {
    const [slug, select] = useSelectedLesson(lessons[0].slug);

    const index = Math.max(
        lessons.findIndex((lesson) => lesson.slug === slug),
        0,
    );
    const lesson = lessons[index];
    const trackLessons = lessons.filter((candidate) => candidate.track === lesson.track);
    const progress = lessonProgress(todos);
    const learned = lessons.filter((candidate) => lessonStatus(progress.get(candidate.slug)) === 'learned').length;

    function open(next: string) {
        select(next);
        window.scrollTo({ top: 0 });
    }

    return (
        <AppLayout
            title={lesson.title}
            header={
                <p className="text-sm text-muted">
                    <strong className="text-ink">{learned}</strong> of {lessons.length} lessons learned
                </p>
            }
        >
            <div className="grid gap-8 lg:grid-cols-[17rem_minmax(0,1fr)]">
                <aside className="hidden lg:block">
                    <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-1 pb-6">
                        <CourseOutline lessons={lessons} current={lesson} progress={progress} onSelect={open} />
                    </div>
                </aside>

                <div className="flex min-w-0 flex-col gap-6">
                    <label className="flex flex-col gap-1 text-sm text-muted lg:hidden">
                        Lesson
                        <select
                            value={lesson.slug}
                            onChange={(event) => open(event.target.value)}
                            className="rounded-md border border-rule bg-surface px-3 py-2 text-base text-ink"
                        >
                            {lessons.map((candidate) => (
                                <option key={candidate.slug} value={candidate.slug}>
                                    {TRACKS[candidate.track].title}: {candidate.title}
                                </option>
                            ))}
                        </select>
                    </label>

                    <LessonView
                        lesson={lesson}
                        position={trackLessons.indexOf(lesson) + 1}
                        trackLength={trackLessons.length}
                        todo={progress.get(lesson.slug)}
                        previous={lessons[index - 1]}
                        next={lessons[index + 1]}
                        onSelect={open}
                    />
                </div>
            </div>
        </AppLayout>
    );
}
