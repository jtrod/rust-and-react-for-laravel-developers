export interface Todo {
    id: number;
    title: string;
    lesson_slug: string | null;
    completed_at: string | null;
    created_at: string;
    updated_at: string;
}

export interface SharedProps {
    name: string;
    status: string | null;
    [key: string]: unknown;
}

export interface SourceFile {
    file: string;
    code: string;
    focus?: string;
}

interface LessonBase {
    slug: string;
    title: string;
    intro: string;
    phrase: { from: string; to: string };
    files: SourceFile[];
    concepts: string[];
    exercise: string;
}

export interface RustBasicsLesson extends LessonBase {
    track: 'rust-basics';
    php: string;
}

export interface RustLesson extends LessonBase {
    track: 'rust';
    laravel: string;
}

export interface TsBasicsLesson extends LessonBase {
    track: 'ts-basics';
    php: string;
}

export interface ReactLesson extends LessonBase {
    track: 'react';
    flavor: 'Blade' | 'Livewire' | 'Alpine';
    blade: string;
    vue: { phrase: string; code: string };
}

export type Lesson = RustBasicsLesson | RustLesson | TsBasicsLesson | ReactLesson;

export type Track = Lesson['track'];

export type LessonStatus = 'new' | 'started' | 'learned';
