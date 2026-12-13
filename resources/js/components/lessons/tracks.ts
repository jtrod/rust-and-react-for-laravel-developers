import type { Track } from '@/types';

export const TRACKS: Record<
    Track,
    { title: string; to: string; source: string; text: string; bar: string; tint: string; border: string }
> = {
    'rust-basics': {
        title: 'Rust basics',
        to: 'Rust',
        source: 'Rust, runnable with cargo test',
        text: 'text-rust',
        bar: 'bg-rust',
        tint: 'bg-rust/8',
        border: 'border-rust',
    },
    rust: {
        title: 'Rust backend',
        to: 'Rust',
        source: 'Rust in this app',
        text: 'text-rust',
        bar: 'bg-rust',
        tint: 'bg-rust/8',
        border: 'border-rust',
    },
    'ts-basics': {
        title: 'TypeScript basics',
        to: 'TypeScript',
        source: 'TypeScript, runnable with npm run test:basics',
        text: 'text-react',
        bar: 'bg-react',
        tint: 'bg-react/8',
        border: 'border-react',
    },
    react: {
        title: 'React frontend',
        to: 'React',
        source: 'React in this app',
        text: 'text-react',
        bar: 'bg-react',
        tint: 'bg-react/8',
        border: 'border-react',
    },
};
