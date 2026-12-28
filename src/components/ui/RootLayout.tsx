import { Outlet, useLocation } from 'react-router'
import Nav from './Nav'
import ScrollToTop from './ScrollToTop'

function RootLayout() {
  const { state } = useLocation()
  const fromGame = (state as { fromGame?: boolean } | null)?.fromGame

  return (
    <>
      {/* Arriving from the CTF map: fade in out of its cyan-white exit glow */}
      {fromGame && (
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-50 bg-[#e0fbff] animate-glow-out"
        />
      )}
      <ScrollToTop />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-20 focus:bg-card focus:px-4 focus:py-2 focus:rounded focus:shadow-card"
      >
        Skip to content
      </a>
      <Nav />
      {/* Focusable so the skip link and page changes can move focus here */}
      <main id="main" tabIndex={-1} className="bg-page outline-none">
        <Outlet />
      </main>
      <footer className="border-t border-line">
        <div className="max-w-[45rem] mx-auto px-4 py-8 text-sm text-ink-muted">
          Charles Goodsir
        </div>
      </footer>
    </>
  )
}

export default RootLayout
