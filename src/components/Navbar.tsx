import DarkModeToggle from './DarkModeToggle'

const Navbar = () => {
    return (
        <header className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-6 sm:px-8">
            <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white/85 p-5 shadow-soft backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/85">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="text-sm uppercase tracking-[0.3em] text-purple-600 dark:text-purple-300">AI Wishlist</p>
                        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
                            Dream, plan, and track your next wishlist.
                        </h1>
                    </div>
                    <DarkModeToggle />
                </div>

                <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
                    Add items, organize them by category, and mark your highest-priority ideas as complete with a clean responsive dashboard.
                </p>
            </div>
        </header>
    )
}

export default Navbar
