// Title and description for every page, plus the list of pages to pre-render.
// Used in the browser (App.tsx) and at build time (prerender.tsx).
import { cyberDiaryEntries } from './data/cyberDiaryEntries.ts'
import { owaspTop10 } from './data/owaspTop10.ts'
import { projects } from './data/projects.ts'

export interface PageMeta {
  title: string
  description: string
}

const pages: Record<string, PageMeta> = {
  '/': {
    title: 'Charles Goodsir · Application Engineer moving into AppSec',
    description:
      'I build apps and pipelines, attack them, then fix what I find. Security projects, Lab Notes and CV from an Application Engineer in Auckland.',
  },
  '/about': {
    title: 'About',
    description:
      'Application Engineer at Datacom, CompTIA Security+ certified, moving into DevSecOps and application security. Experience, skills and CV.',
  },
  '/projects': {
    title: 'Projects',
    description:
      'Security projects on Azure, Terraform and .NET, each with what it proved, plus earlier apps.',
  },
  '/diary': {
    title: 'Lab Notes',
    description:
      'A dated log of security labs and projects, one notebook per project, with the mistakes left in.',
  },
  '/owasp': {
    title: 'OWASP Top 10 (2025)',
    description:
      "The ten most critical web application security risks, and how far I've got with each one.",
  },
  '/contact': {
    title: 'Contact',
    description:
      'Email, LinkedIn and GitHub for Charles Goodsir. Open to roles in Auckland, Melbourne, London or remote.',
  },
  '/visitors': {
    title: 'Visitors',
    description:
      'An anonymous, country-level visit counter that resets every two weeks.',
  },
  '/visitors/risk-assessment': {
    title: 'Risk assessment: visitor map',
    description:
      'A lightweight risk assessment of the visitor counter, mapped to NIST CSF 2.0.',
  },
  '/play': {
    title: 'CTF map',
    description:
      'An optional 3D capture-the-flag map of this site. Needs a keyboard or a mouse.',
  },
}

function shorten(text: string, max = 155) {
  if (text.length <= max) return text
  return `${text.slice(0, text.lastIndexOf(' ', max))}…`
}

for (const p of projects)
  pages[`/projects/${p.id}`] = {
    title: p.title,
    description: shorten([p.summary, p.result].filter(Boolean).join(' ')),
  }
for (const e of cyberDiaryEntries)
  pages[`/diary/${e.id}`] = {
    title: e.title,
    description: shorten(e.body[0] ?? e.workedOn[0]),
  }
for (const r of owaspTop10)
  pages[`/owasp/${r.rank.slice(0, 3).toLowerCase()}`] = {
    title: `${r.rank} ${r.title}`,
    description: shorten(r.summary),
  }

export const paths = Object.keys(pages)

/** Undefined for an address that isn't a page. */
export function metaFor(pathname: string, search = ''): PageMeta | undefined {
  const path = pathname.replace(/(.)\/+$/, '$1')
  const meta = Object.hasOwn(pages, path) ? pages[path] : undefined
  if (!meta || path === '/') return meta
  const notebook =
    path === '/diary' && new URLSearchParams(search).get('project')
  return {
    ...meta,
    title: `${notebook || meta.title} · Charles Goodsir`,
  }
}

/**
 * Links shared before the site had real URLs look like /#/projects. Returns the
 * real path, or undefined if this isn't one. Leading slashes are collapsed so
 * a crafted '#//evil.com' stays a path on this site.
 */
export function pathFromOldHash(hash: string): string | undefined {
  if (!hash.startsWith('#/')) return undefined
  return `/${hash.slice(1).replace(/^[\\/]+/, '')}`
}
