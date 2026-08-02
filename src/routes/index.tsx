import { createBrowserRouter } from 'react-router'
import { Layout } from '@/components/shared/layout'
import Home from '@/pages/home'

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: '/',
        element: <Home />,
      },
    ],
  },
])
