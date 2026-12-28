import { Link } from 'react-router'
import Me from '../assets/MyPic/me.webp'
import { diaryIndex } from '../data/diaryIndex'
import { claudeProjects, projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import Button from './ui/Button'
import VisitorBadge from './ui/VisitorBadge'
import { hasFinePointer } from './Play/device'

// The data file is newest first; skip the projects Claude built.
const latest = diaryIndex.find((e) => !claudeProjects.has(e.category))!
const featured = projects.slice(0, 3)

const linkClass = 'text-primary hover:underline underline-offset-2'

function Home() {
  return (
    <section className="max-w-[45rem] mx-auto px-4 py-16">
      <div className="flex flex-col-reverse gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-display font-bold text-ink mb-4">
            Hi, I'm Charles
          </h1>
          <p className="text-lg text-ink-muted mb-4">
            Application Engineer in Auckland, moving into DevSecOps and AppSec
          </p>
          <p className="text-ink max-w-[52ch]">
            I build apps and pipelines, attack them, then fix what I find. Most
            recently I ran 24 access control attacks against my own Azure app
            with real tokens, and all 24 were refused.
          </p>
        </div>
        <img
          src={Me}
          alt="Charles Goodsir"
          width={112}
          height={112}
          decoding="async"
          className="h-28 w-28 shrink-0 rounded-full border-2 border-line object-cover"
        />
      </div>

      <p className="mt-4 text-sm text-ink-muted">
        CompTIA Security+ · 5+ years at Datacom · NZ and UK citizen, open to
        Auckland, Melbourne, London or remote
      </p>

      <div className="mt-8 flex flex-col sm:flex-row gap-4">
        <Button to="/projects" variant="primary">
          View my work
        </Button>
        <a
          href={`${import.meta.env.BASE_URL}Charles_Goodsir_CV.pdf`}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center justify-center rounded-lg px-6 py-3 font-semibold transition-colors border border-primary text-primary hover:bg-primary/10"
        >
          Read my CV
        </a>
        <Button to="/contact" variant="secondary">
          Contact me
        </Button>
      </div>

      <h2 className="mt-16 mb-4 text-2xl font-semibold text-ink">
        Featured work
      </h2>
      <ul className="space-y-4">
        {featured.map((project) => (
          <li key={project.id}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>

      <h2 className="mt-16 mb-4 text-2xl font-semibold text-ink">
        More to look at
      </h2>
      <ul className="space-y-2 text-ink-muted">
        <li>
          Latest in Lab Notes:{' '}
          <Link to={`/diary/${latest.id}`} className={linkClass}>
            {latest.title}
          </Link>
        </li>
        <li>
          Code on{' '}
          <a
            href="https://github.com/charles-goodsir"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            GitHub
          </a>
        </li>
      </ul>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        {/* The map needs a keyboard or mouse, so no button on phones */}
        {hasFinePointer && (
          <Button to="/play" variant="secondary">
            Play CTF Map
          </Button>
        )}
        <VisitorBadge />
      </div>
    </section>
  )
}

export default Home
