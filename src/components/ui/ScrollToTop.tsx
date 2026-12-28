import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'

/**
 * Declarative mode has no <ScrollRestoration>. On a page change, go to the top
 * and move focus to <main>, so screen readers and the Tab key start from the
 * new page. `search` counts as a page: notebooks are /diary?project=X.
 * In-page hash links are left alone.
 */
function ScrollToTop() {
  const { pathname, search, hash } = useLocation()
  const lastPage = useRef(pathname + search)

  useEffect(() => {
    const page = pathname + search
    if (hash || page === lastPage.current) return
    lastPage.current = page
    window.scrollTo(0, 0)
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname, search, hash])

  return null
}

export default ScrollToTop
