interface ToastProps {
    message: string
    onClose: () => void
}

const Toast = ({ message, onClose }: ToastProps) => {
    return (
        <div className="fixed bottom-6 right-6 z-50 min-w-[260px] rounded-3xl border border-slate-200 bg-white px-5 py-4 shadow-2xl shadow-slate-900/10 backdrop-blur-xl dark:border-slate-700 dark:bg-slate-950/95">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Success</p>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{message}</p>
                </div>
                <button
                    type="button"
                    className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
                    onClick={onClose}
                >
                    ✕
                </button>
            </div>
        </div>
    )
}

export default Toast
