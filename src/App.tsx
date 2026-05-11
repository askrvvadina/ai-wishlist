import { useMemo, useState } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage'
import Navbar from './components/Navbar'
import WishlistForm from './components/WishlistForm'
import WishlistList from './components/WishlistList'
import EmptyState from './components/EmptyState'
import CategoryFilter from './components/CategoryFilter'
import SearchBar from './components/SearchBar'
import StatsPanel from './components/StatsPanel'
import Toast from './components/Toast'
import type { Category, WishlistItem } from './types'

const App = () => {
    const [items, setItems] = useLocalStorage<WishlistItem[]>('ai-wishlist-items', [])
    const [category, setCategory] = useState<Category | 'All'>('All')
    const [searchQuery, setSearchQuery] = useState('')
    const [toastMessage, setToastMessage] = useState('')

    const filteredItems = useMemo(() => {
        return items.filter((item) => {
            const categoryMatch = category === 'All' || item.category === category
            const searchMatch = [item.title, item.description].some((field) =>
                field.toLowerCase().includes(searchQuery.trim().toLowerCase()),
            )
            return categoryMatch && searchMatch
        })
    }, [category, items, searchQuery])

    const showToast = (message: string) => {
        setToastMessage(message)
        window.setTimeout(() => setToastMessage(''), 2800)
    }

    const addItem = (item: WishlistItem) => {
        setItems([item, ...items])
        showToast('Wishlist item added successfully!')
    }

    const toggleComplete = (id: string) => {
        setItems(
            items.map((item) =>
                item.id === id ? { ...item, completed: !item.completed } : item,
            ),
        )
        showToast('Wishlist item updated.')
    }

    const deleteItem = (id: string) => {
        setItems(items.filter((item) => item.id !== id))
        showToast('Wishlist item removed.')
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200 text-slate-900 transition duration-500 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 dark:text-slate-100">
            <Navbar />
            <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 pb-10 sm:px-8">
                <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
                    <WishlistForm onSubmit={addItem} />
                    <div className="space-y-6">
                        <StatsPanel items={items} />
                        <div className="rounded-3xl border border-slate-200 bg-white/85 p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900/85">
                            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Organize your wishlist</h2>
                            <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                                Use filters and search to surface the ideas that matter most. Completed items are saved locally for every session.
                            </p>
                        </div>
                    </div>
                </div>

                <section className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900/85">
                    <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
                        <div>
                            <p className="text-sm uppercase tracking-[0.3em] text-purple-600 dark:text-purple-300">Wishlist board</p>
                            <h2 className="mt-3 text-2xl font-semibold text-slate-900 dark:text-slate-100">Your active wishlist items</h2>
                        </div>
                        <div className="grid gap-4 sm:grid-cols-[1fr_1.5fr]">
                            <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
                            <CategoryFilter category={category} onChange={setCategory} />
                        </div>
                    </div>

                    <div className="mt-7">
                        {filteredItems.length > 0 ? (
                            <WishlistList items={filteredItems} onToggleComplete={toggleComplete} onDelete={deleteItem} />
                        ) : (
                            <EmptyState />
                        )}
                    </div>
                </section>
            </main>

            {toastMessage && <Toast message={toastMessage} onClose={() => setToastMessage('')} />}
        </div>
    )
}

export default App
