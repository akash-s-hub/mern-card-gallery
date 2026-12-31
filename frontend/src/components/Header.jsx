import { Link, useLocation } from 'react-router-dom'

const linkClass = (active) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${active ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`

const Header = () => {
  const { pathname } = useLocation()
  const onCards = pathname === '/cards' // every other page belongs to the form

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 p-4">
        <span className="text-lg font-bold text-indigo-600">Card Gallery</span>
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