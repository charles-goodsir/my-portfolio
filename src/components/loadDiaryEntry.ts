import type { ComponentType } from 'react'

/** Set once the chunk has loaded, so the page can render straight away. */
export let LoadedDiaryEntry: ComponentType | undefined

/** Downloads every full entry. main.tsx waits for this on an article URL. */
export async function loadDiaryEntry() {
  const module = await import('./DiaryEntry')
  LoadedDiaryEntry = module.default
  return module
}
