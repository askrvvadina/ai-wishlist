interface SearchBarProps {
    searchQuery: string
    onSearchChange: (value: string) => void
}

const SearchBar = ({ searchQuery, onSearchChange }: SearchBarProps) => {
    return (
        <div className="rounded-[2rem] border border-slate-200 bg-white/90 p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900/85">
            <label className="relative block w-full">
                <span className="sr-only">Search wishlist items</span>
                <input
                    value={searchQuery}
                    onChange={(event) => onSearchChange(event.target.value)}
                    placeholder="Search by title or description"
                    className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-slate-900 shadow-sm transition focus:border-purple-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
            </label>
        </div>
    )
}

export default SearchBar
