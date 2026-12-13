import { useEffect, useState } from 'react';

const PREFIX = '#lesson=';
const STORAGE_KEY = 'selected-lesson';

export function useSelectedLesson(fallback: string) {
    const [slug, setSlug] = useState(fallback);

    useEffect(() => {
        function readHash() {
            if (window.location.hash.startsWith(PREFIX)) {
                setSlug(window.location.hash.slice(PREFIX.length));
            }
        }

        setSlug(window.localStorage.getItem(STORAGE_KEY) ?? fallback);
        readHash();
        window.addEventListener('hashchange', readHash);

        return () => window.removeEventListener('hashchange', readHash);
    }, [fallback]);

    useEffect(() => {
        window.localStorage.setItem(STORAGE_KEY, slug);
    }, [slug]);

    function select(next: string) {
        window.history.replaceState(window.history.state, '', PREFIX + next);
        setSlug(next);
    }

    return [slug, select] as const;
}

export function lessonHref(slug: string) {
    return '/lessons' + PREFIX + slug;
}
