import { useEffect, useRef, useState } from 'react';

import { TRACKS } from '@/components/lessons/tracks';
import type { Lesson, SourceFile } from '@/types';

interface Props {
    lesson: Lesson;
}

export default function CodeCompare({ lesson }: Props) {
    const sides = leftSides(lesson);
    const [chosen, setChosen] = useState(0);
    const index = Math.min(chosen, sides.length - 1);
    const track = TRACKS[lesson.track];
    const vue = sides[index].label === 'Vue';

    const tabs = sides.length > 1 && (
        <Tabs
            label="Compare with"
            items={sides.map((side) => side.label)}
            index={index}
            onSelect={setChosen}
            active={`${vue ? 'bg-vue/10 text-vue' : 'bg-php/10 text-php'} font-medium`}
        />
    );

    return (
        <div className="grid divide-y divide-rule overflow-hidden rounded-md border border-rule bg-surface xl:grid-cols-2 xl:divide-x xl:divide-y-0">
            <Pane title={sides[index].label} swatch={vue ? 'bg-vue' : 'bg-php'} extra={tabs}>
                <CodeBlock code={sides[index].code} tall />
            </Pane>
            <SourcePane key={lesson.slug} lesson={lesson} title={track.source} />
        </div>
    );
}

function leftSides(lesson: Lesson): { label: string; code: string }[] {
    switch (lesson.track) {
        case 'rust-basics':
        case 'ts-basics':
            return [{ label: 'PHP', code: lesson.php }];
        case 'rust':
            return [{ label: 'Laravel', code: lesson.laravel }];
        case 'react':
            return [
                { label: lesson.flavor, code: lesson.blade },
                { label: 'Vue', code: lesson.vue.code },
            ];
        default: {
            const unreachable: never = lesson;
            return unreachable;
        }
    }
}

function SourcePane({ lesson, title }: { lesson: Lesson; title: string }) {
    const [index, setIndex] = useState(0);
    const source: SourceFile = lesson.files[index];
    const track = TRACKS[lesson.track];

    const tabs = (
        <Tabs
            label="Files"
            items={lesson.files.map((file) => file.file)}
            index={index}
            onSelect={setIndex}
            active={`${track.tint} ${track.text} font-medium`}
        />
    );

    return (
        <Pane title={title} swatch={track.bar} extra={tabs}>
            <CodeBlock code={source.code} focus={source.focus} highlight={`${track.wash} ${track.border}`} tall />
        </Pane>
    );
}

interface TabsProps {
    label: string;
    items: string[];
    index: number;
    onSelect: (index: number) => void;
    active: string;
}

function Tabs({ label, items, index, onSelect, active }: TabsProps) {
    return (
        <div role="tablist" aria-label={label} className="flex flex-wrap gap-1">
            {items.map((item, i) => (
                <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    onClick={() => onSelect(i)}
                    className={`rounded px-2 py-0.5 font-mono text-xs ${
                        i === index ? active : 'text-muted hover:text-ink'
                    }`}
                >
                    {item}
                </button>
            ))}
        </div>
    );
}

interface PaneProps {
    title: string;
    swatch: string;
    extra?: React.ReactNode;
    children: React.ReactNode;
}

function Pane({ title, swatch, extra, children }: PaneProps) {
    return (
        <section className="flex min-w-0 flex-col">
            <header className="flex min-h-12 flex-wrap items-center gap-x-4 gap-y-2 border-b border-rule bg-paper/60 px-4 py-2">
                <h3 className="flex items-center gap-2 text-sm font-bold">
                    <span className={`size-2.5 rounded-sm ${swatch}`} />
                    {title}
                </h3>
                {extra}
            </header>
            {children}
        </section>
    );
}

interface CodeBlockProps {
    code: string;
    focus?: string;
    highlight?: string;
    tall?: boolean;
}

function CodeBlock({ code, focus, highlight = '', tall = false }: CodeBlockProps) {
    const container = useRef<HTMLPreElement>(null);
    const lines = code.replace(/\n$/, '').split('\n');
    const [start, end] = focusRange(lines, focus);

    useEffect(() => {
        const line = container.current?.querySelector<HTMLElement>('[data-focus-start]');

        if (container.current) {
            container.current.scrollTop = line ? line.offsetTop - 40 : 0;
        }
    }, [code, focus]);

    return (
        <>
            {focus && start === -1 && (
                <p className="border-b border-rule px-4 py-2 text-sm text-rust">
                    This lesson points at “{focus}”, which is no longer in the file.
                </p>
            )}
            <pre
                ref={container}
                className={`relative overflow-auto py-4 font-mono text-sm leading-6 ${tall ? 'max-h-[32rem]' : ''}`}
            >
                {lines.map((line, i) => {
                    const focused = i >= start && i <= end;

                    return (
                        <div
                            key={i}
                            data-focus-start={i === start ? '' : undefined}
                            className={`flex border-l-[3px] pr-4 ${focused ? highlight : 'border-transparent'}`}
                        >
                            <span className="w-12 shrink-0 pr-4 text-right text-muted select-none">{i + 1}</span>
                            <code className="whitespace-pre">{line || ' '}</code>
                        </div>
                    );
                })}
            </pre>
        </>
    );
}

function focusRange(lines: string[], focus?: string): [number, number] {
    if (!focus) {
        return [-1, -1];
    }

    const start = lines.findIndex((line) => line.includes(focus));

    if (start === -1) {
        return [-1, -1];
    }

    const indent = indentOf(lines[start]);

    for (let i = start + 1; i < lines.length; i++) {
        const line = lines[i];

        if (line.trim() === '' || indentOf(line) > indent) {
            continue;
        }

        if (/^[})\]]/.test(line.trim())) {
            return [start, i];
        }

        let end = i - 1;
        while (end > start && lines[end].trim() === '') {
            end--;
        }

        return [start, end];
    }

    return [start, lines.length - 1];
}

function indentOf(line: string) {
    return line.length - line.trimStart().length;
}
