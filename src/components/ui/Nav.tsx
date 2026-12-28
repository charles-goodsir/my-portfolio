import { useEffect, useId, useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import { navItems } from './navItems'

function linkClass({ isActive }: { isActive: boolean }) {
  return `transition-colors ${
    isActive
      ? 'text-primary font-semibold'
      : 'text-ink-muted hover:text-primary'
  }`
}

function Nav() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const { pathname } = useLocation()

  // Close the mobile menu on route change.
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Close on Escape.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="bg-card border-b border-line sticky top-0 z-10">
      <div className="max-w-[45rem] mx-auto flex justify-between md:justify-start md:gap-10 items-center p-4">
        <NavLink
          to="/"
          end
          className="text-xl font-bold text-ink whitespace-nowrap"
        >
          Charles Goodsir
        </NavLink>

        <nav className="hidden md:flex md:gap-5 md:text-sm md:whitespace-nowrap">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={linkClass}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="md:hidden -m-3 min-h-11 min-w-11 p-3 text-ink-muted hover:text-primary"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {open && (
        <nav
          id={menuId}
          className="md:hidden border-t border-line px-4 py-2 flex flex-col"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={(state) => `py-2.5 ${linkClass(state)}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}

export default Nav
