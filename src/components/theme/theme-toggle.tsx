import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/components/theme/theme-provider'

export const ThemeToggle = () => {
  const { theme, setTheme } = useTheme()

  // Check if the current theme is dark
  const isDark = theme === 'dark'

  return (
    <button
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="hover:bg-accent/50 flex size-9 cursor-pointer items-center justify-center rounded-md transition-colors">
      {isDark ? <Moon className="size-5" /> : <Sun className="size-5" />}
    </button>
  )
}
