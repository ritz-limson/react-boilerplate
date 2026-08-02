import { Outlet } from 'react-router'
import { Header } from './header'
import { Footer } from './footer'

export const Layout = () => {
  return (
    <div className="grid min-h-screen grid-rows-[auto_1fr_auto] items-center antialiased">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
