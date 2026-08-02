import { RouterProvider } from 'react-router'
import { ThemeProvider } from '@/components/theme/theme-provider'
import { router } from './routes'

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <RouterProvider router={router} />
    </ThemeProvider>
  )
}

export default App
