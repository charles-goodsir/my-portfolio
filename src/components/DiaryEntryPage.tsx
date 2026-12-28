import { lazy, Suspense, useState, type ComponentType } from 'react'
import { LoadedDiaryEntry, loadDiaryEntry } from './loadDiaryEntry'

const Lazy = lazy(loadDiaryEntry)

function DiaryEntryPage() {
  // Picked once per visit: swapping components later would remount it.
  const [Page] = useState<ComponentType>(() => LoadedDiaryEntry ?? Lazy)
  return (
    <Suspense
      fallback={
        <p role="status" className="py-16 text-center text-ink-muted">
          Loading entry…
        </p>
      }
    >
      <Page />
    </Suspense>
  )
}

export default DiaryEntryPage
