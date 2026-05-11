import { useEffect, useState } from 'react'

export function useDarkMode() {
    const [darkMode, setDarkMode] = useState<boolean>(() => {
        if (typeof window === 'undefined') return false
        const storedValue = window.localStorage.getItem('ai-wishlist-dark-mode')
        if (storedValue !== null) return storedValue === 'true'
        return window.matchMedia('(prefers-color-scheme: dark)').matches
    })

    useEffect(() => {
        const root = document.documentElement
        if (darkMode) {
            root.classList.add('dark')
        } else {
            root.classList.remove('dark')
        }
        window.localStorage.setItem('ai-wishlist-dark-mode', String(darkMode))
    }, [darkMode])

    return [darkMode, setDarkMode] as const
}
