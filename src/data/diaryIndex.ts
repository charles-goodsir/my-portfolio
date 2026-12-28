// The parts of each entry that lists need: Home, Lab Notes, page titles. The
// full entries load only with an article (see loadDiaryEntry.ts).
// In a production build, vite.config.ts replaces this file with its own output,
// so cyberDiaryEntries.ts stays out of the main bundle. Export only plain data.
import { cyberDiaryEntries } from './cyberDiaryEntries.ts'

export const diaryIndex = cyberDiaryEntries.map((e) => ({
  id: e.id,
  date: e.date,
  category: e.category,
  title: e.title,
  milestone: e.milestone,
  /** Shown in the notebook list. */
  summary: e.body.at(-1) ?? e.workedOn[0],
}))
