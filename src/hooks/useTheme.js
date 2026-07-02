import { useEffect } from 'react'
import useLocalStorage from './useLocalStorage'

const STORAGE_KEY = 'taskflow-theme'

/**
 * useTheme
 * Manages light/dark theme state, persists the choice to Local Storage,
 * and keeps the `dark` class on <html> in sync (Tailwind's darkMode: 'class').
 *
 * @returns {{ theme: 'light'|'dark', toggleTheme: () => void }}
 */
export default function useTheme() {
  const [theme, setTheme] = useLocalStorage(STORAGE_KEY, () =>
    window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  )

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [theme])

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))

  return { theme, toggleTheme }
}
