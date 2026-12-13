export type Filter = 'all' | 'active' | 'done';

interface Props {
    value: Filter;
    counts: Record<Filter, number>;
    onChange: (filter: Filter) => void;
}

const FILTERS: { filter: Filter; label: string }[] = [
    { filter: 'all', label: 'All' },
    { filter: 'active', label: 'To do' },
    { filter: 'done', label: 'Done' },
];

export default function TodoFilters({ value, counts, onChange }: Props) {
    return (
        <div role="group" aria-label="Show" className="grid grid-cols-3 rounded-md bg-paper p-1 text-sm">
            {FILTERS.map(({ filter, label }) => (
                <button
                    key={filter}
                    type="button"
                    aria-pressed={filter === value}
                    onClick={() => onChange(filter)}
                    className={`rounded px-2 py-1 ${
                        filter === value ? 'bg-surface font-bold shadow-sm' : 'text-muted hover:text-ink'
                    }`}
                >
                    {label} <span className="text-muted tabular-nums">{counts[filter]}</span>
                </button>
            ))}
        </div>
    );
}
