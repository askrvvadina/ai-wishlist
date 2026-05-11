import type { WishlistItem } from '../types'

interface WishlistCardProps {
    item: WishlistItem
    onToggleComplete: (id: string) => void
    onDelete: (id: string) => void
}

const WishlistCard = ({ item, onToggleComplete, onDelete }: WishlistCardProps) => {
    return (
        <article className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white/95 p-5 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/90">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="rounded-full bg-purple-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-purple-700 dark:text-purple-300">
                        {item.category}
                    </p>
                    <h3 className="mt-4 text-xl font-semibold text-slate-900 dark:text-slate-100">{item.title}</h3>
                </div>
                <button
                    type="button"
                    onClick={() => onDelete(item.id)}
                    className="rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600 transition hover:border-rose-400 hover:bg-rose-50 hover:text-rose-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-rose-500/10"
                >
                    Delete
                </button>
            </div>

            <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">{item.description}</p>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="text-sm text-slate-500 dark:text-slate-400">
                    Created {new Date(item.createdAt).toLocaleDateString()}
                </div>
                <button
                    type="button"
                    onClick={() => onToggleComplete(item.id)}
                    className={`inline-flex items-center justify-center rounded-3xl px-4 py-3 text-sm font-semibold transition ${item.completed
                            ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-200'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-100'
                        }`}
                >
                    {item.completed ? 'Completed ✓' : 'Mark completed'}
                </button>
            </div>
        </article>
    )
}

export default WishlistCard
