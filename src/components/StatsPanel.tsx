import type { WishlistItem } from '../types'

interface StatsPanelProps {
    items: WishlistItem[]
}

const StatsPanel = ({ items }: StatsPanelProps) => {
    const total = items.length
    const completed = items.filter((item) => item.completed).length
    const pending = total - completed

    return (
        <section className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-[2rem] border border-slate-200 bg-white/90 p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900/85">
                <p className="text-sm uppercase tracking-[0.32em] text-slate-400 dark:text-slate-500">Total items</p>
                <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-slate-100">{total}</p>
            </div>
            <div className="rounded-[2rem] border border-slate-200 bg-white/90 p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900/85">
                <p className="text-sm uppercase tracking-[0.32em] text-slate-400 dark:text-slate-500">Completed</p>
                <p className="mt-3 text-3xl font-semibold text-emerald-600 dark:text-emerald-300">{completed}</p>
            </div>
            <div className="rounded-[2rem] border border-slate-200 bg-white/90 p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900/85">
                <p className="text-sm uppercase tracking-[0.32em] text-slate-400 dark:text-slate-500">Pending</p>
                <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-slate-100">{pending}</p>
            </div>
        </section>
    )
}

export default StatsPanel
