import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.tsx'
import { loadDiaryEntry } from './components/loadDiaryEntry.ts'
import ErrorBoundary from './components/ui/ErrorBoundary.tsx'
import { pathFromOldHash } from './pageMeta.ts'

const oldPath = pathFromOldHash(window.location.hash)
if (oldPath) window.history.replaceState(null, '', oldPath)

// An article is already on screen as pre-rendered HTML. Wait for its code before
// taking over, so it doesn't flash a loading message. If this fails, carry on:
// the page tries again and ErrorBoundary catches it.
if (window.location.pathname.startsWith('/diary/'))
  await loadDiaryEntry().catch(() => {})

// createRoot, not hydrateRoot: it swaps out the pre-rendered HTML, so a page
// that depends on the visitor's device can't mismatch it.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>,
)
