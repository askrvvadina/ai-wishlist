import type { Category, WishlistItem } from '../types'
import type { Dispatch, SetStateAction, FormEvent } from 'react'
import { useState } from 'react'
import { categories } from '../data/categories'

interface WishlistFormProps {
    onSubmit: (item: WishlistItem) => void
}

const WishlistForm = ({ onSubmit }: WishlistFormProps) => {
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [category, setCategory] = useState<Category>('Tech')
    const [error, setError] = useState('')

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        if (title.trim().length === 0) {
            setError('Please enter a title for your wishlist item.')
            return
        }
        if (title.trim().length < 4) {
            setError('Title should be at least 4 characters long.')
            return
        }
        if (description.trim().length === 0) {
            setError('Please add a short description.')
            return
        }

        const newItem: WishlistItem = {
            id: crypto.randomUUID(),
            title: title.trim(),
            description: description.trim(),
            category,
            completed: false,
            createdAt: new Date().toISOString(),
        }

        onSubmit(newItem)
        setTitle('')
        setDescription('')
        setCategory('Tech')
        setError('')
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="animate-fade-in rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-soft transition dark:border-slate-800 dark:bg-slate-900/90"
        >
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-purple-500">Add item</p>
                    <h2 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">Create a new wishlist entry.</h2>
                </div>
                <div className="rounded-3xl bg-gradient-to-r from-purple-500 via-cyan-400 to-pink-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-purple-500/25">
                    powered by ideas
                </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="space-y-2">
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Title</span>
                    <input
                        value={title}
                        onChange={(event) => setTitle(event.target.value)}
                        placeholder="AI notebook upgrade"
                        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm transition focus:border-purple-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                    />
                </label>
                <label className="space-y-2">
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Category</span>
                    <select
                        value={category}
                        onChange={(event) => setCategory(event.target.value as Category)}
                        className="w-full cursor-pointer rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm transition focus:border-purple-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                    >
                        {categories.map((item) => (
                            <option key={item} value={item}>{item}</option>
                        ))}
                    </select>
                </label>
            </div>

            <label className="mt-4 block space-y-2">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Description</span>
                <textarea
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    rows={4}
                    placeholder="Describe why this item belongs on your wishlist."
                    className="min-h-[140px] w-full rounded-[28px] border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm transition focus:border-purple-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
            </label>

            {error && (
                <p className="mt-4 rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:bg-rose-500/10 dark:text-rose-200">{error}</p>
            )}

            <button
                type="submit"
                className="mt-6 inline-flex items-center justify-center rounded-3xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white transition hover:scale-[1.01] hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
                Add to wishlist
            </button>
        </form>
    )
}

export default WishlistForm
