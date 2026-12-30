import { Link, useLocation } from 'react-router-dom'

const linkClass = (active) =>
  `rounded px-3 py-2 text-sm font-medium ${active ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'}`

const Header = () => {
  const { pathname } = useLocation()
  const onCards = pathname === '/cards' // every other page belongs to the form

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between p-4">
        <span className="text-lg font-bold">Card Gallery</span>
        <nav className="flex gap-2" aria-label="Main">
          <Link to="/step1" className={linkClass(!onCards)} aria-current={onCards ? undefined : 'page'}>
            Card form
          </Link>
          <Link to="/cards" className={linkClass(onCards)} aria-current={onCards ? 'page' : undefined}>
            Saved cards
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Header