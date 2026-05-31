import { Outlet } from 'react-router-dom'

export default function MainLayout() {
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
