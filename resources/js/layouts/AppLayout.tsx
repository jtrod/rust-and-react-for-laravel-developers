import { Head, Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

import type { SharedProps } from '@/types';

interface Props {
    title: string;
    header?: ReactNode;
    children: ReactNode;
}

const NAV = [
    { href: '/lessons', label: 'Lessons' },
    { href: '/todos', label: 'Example app' },
];

const SOURCE_URL = 'https://github.com/jtrod/rust-and-react-for-laravel-developers';

export default function AppLayout({ title, header, children }: Props) {
    const { name } = usePage<SharedProps>().props;
    const { url } = usePage();

    return (
        <>
            <Head title={`${title} | ${name}`} />

            <div className="min-h-screen bg-paper font-sans text-ink">
                <header className="sticky top-0 z-10 border-b border-rule bg-surface/95 backdrop-blur">
                    <div className="mx-auto flex max-w-[110rem] flex-wrap items-center justify-between gap-x-8 gap-y-2 px-6 py-3">
                        <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
                            <p className="font-display text-xl font-semibold tracking-tight">
                                Rust and React for Laravel Developers
                            </p>
                            <nav aria-label="Main" className="flex gap-1">
                                {NAV.map((item) => {
                                    const active = url.startsWith(item.href);

                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            aria-current={active ? 'page' : undefined}
                                            className={`rounded-md px-3 py-1.5 text-sm font-bold ${
                                                active
                                                    ? 'bg-ink text-white'
                                                    : 'text-muted hover:bg-paper hover:text-ink'
                                            }`}
                                        >
                                            {item.label}
                                        </Link>
                                    );
                                })}
                                <a
                                    href={SOURCE_URL}
                                    className="rounded-md px-3 py-1.5 text-sm font-bold text-muted hover:bg-paper hover:text-ink"
                                >
                                    Source on GitHub
                                </a>
                            </nav>
                        </div>
                        {header}
                    </div>
                </header>

                <main className="mx-auto max-w-[110rem] px-6 py-6">{children}</main>
            </div>
        </>
    );
}
