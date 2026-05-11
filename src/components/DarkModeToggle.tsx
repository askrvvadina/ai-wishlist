import { useEffect, useState } from 'react'
import { useDarkMode } from '../hooks/useDarkMode'

const DarkModeToggle = () => {
    const [darkMode, setDarkMode] = useDarkMode()
    const [ready, setReady] = useState(false)

    useEffect(() => {
        setReady(true)
    }, [])

    if (!ready) {
        return <div className="h-12 w-12 rounded-full bg-slate-200 dark:bg-slate-700" />
    }

    return (
        <button
            type="button"
            onClick={() => setDarkMode((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-3xl border border-slate-200 bg-slate-100 px-4 py-3 text-sm font-medium text-slate-800 transition hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
        >
            <span className="mr-2 text-base">{darkMode ? 'Dark' : 'Light'}</span>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-purple-500 to-cyan-400 text-white shadow-lg shadow-purple-500/25">
                {darkMode ? '🌙' : '☀️'}
            </span>
        </button>
    )
}

export default DarkModeToggle
