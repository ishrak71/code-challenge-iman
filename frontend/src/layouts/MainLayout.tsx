/**
 * MainLayout
 *
 * Shared layout wrapper for authenticated pages. Renders a top navigation
 * bar and an Outlet for nested child routes.
 *
 * @props - none
 */

// packages
import type { FC } from 'react'
import { Outlet } from 'react-router-dom'

const MainLayout: FC = () => {
  return (
    <div>
      <header>
        <nav>Code Challenge</nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default MainLayout
