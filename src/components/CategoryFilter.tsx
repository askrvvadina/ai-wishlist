import type { Category } from '../types'

interface CategoryFilterProps {
    category: Category | 'All'
    onChange: (category: Category | 'All') => void
}

const categoryLabels: Array<Category | 'All'> = ['All', 'Tech', 'Travel', 'Clothes', 'Education']

const CategoryFilter = ({ category, onChange }: CategoryFilterProps) => {
    return (
        <div className="flex flex-wrap gap-3 rounded-[2rem] border border-slate-200 bg-white/85 p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900/85">
            {categoryLabels.map((label) => (
                <button
                    key={label}
                    type="button"
                    onClick={() => onChange(label)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition ${category === label
                            ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-lg shadow-purple-500/20'
                            : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-purple-400 hover:text-purple-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-purple-400 dark:hover:text-purple-300'
                        }`}
                >
                    {label}
                </button>
            ))}
        </div>
    )
}

export default CategoryFilter
