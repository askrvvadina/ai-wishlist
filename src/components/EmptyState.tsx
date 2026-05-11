const EmptyState = () => {
    return (
        <section className="animate-fade-in rounded-3xl border border-dashed border-slate-300 bg-white/80 p-10 text-center shadow-soft dark:border-slate-700 dark:bg-slate-900/80">
            <div className="mx-auto max-w-xl">
                <p className="mb-4 text-sm uppercase tracking-[0.3em] text-purple-500">No items yet</p>
                <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100 sm:text-3xl">
                    Your wishlist is waiting for its first idea.
                </h2>
                <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
                    Add a new wishlist item to see your future goals come alive. Filter ideas by category and mark them complete as you go.
                </p>
            </div>
        </section>
    )
}

export default EmptyState
