import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.tsx'
import ErrorBoundary from './components/ui/ErrorBoundary.tsx'
import { pathFromOldHash } from './pageMeta.ts'

const oldPath = pathFromOldHash(window.location.hash)
if (oldPath) window.history.replaceState(null, '', oldPath)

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
