import { describe, expect, test } from 'vite-plus/test';

import { lessons } from '@/lessons';

describe('lessons', () => {
    test('every slug is unique', () => {
        const slugs = lessons.map((lesson) => lesson.slug);

        expect(new Set(slugs).size).toBe(slugs.length);
    });

    test.each(lessons.flatMap((lesson) => lesson.files.map((file) => [lesson.slug, file] as const)))(
        '%s points at a line that exists',
        (_, file) => {
            expect(file.code).not.toBe('');

            if (file.focus) {
                expect(file.code).toContain(file.focus);
            }
        },
    );
});
