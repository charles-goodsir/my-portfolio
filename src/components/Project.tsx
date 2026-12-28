import { Link } from 'react-router'
import { projects, type Project } from '../data/projects'
import ProjectCard from './ProjectCard'
import SectionHeader from './ui/SectionHeader'

const inGroup = (group: Project['group']) =>
  projects.filter((project) => project.group === group)

function CardList({ group }: { group: Project['group'] }) {
  return (
    <ul className="space-y-4">
      {inGroup(group).map((project) => (
        <li key={project.id}>
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  )
}

function Projects() {
  return (
    <section id="projects" className="max-w-[45rem] mx-auto py-16 px-4">
      <SectionHeader title="My Projects" />

      <h2 className="text-sm font-semibold text-ink uppercase tracking-wide mb-4">
        Security work
      </h2>
      <CardList group="security" />

      <h2 className="text-sm font-semibold text-ink uppercase tracking-wide mt-14 mb-2">
        Built with Claude
      </h2>
      <p className="text-sm text-ink-muted mb-4">
        Claude wrote the code, commits and pull requests for these. I set the
        goals, reviewed the work and made the decisions.
      </p>
      <CardList group="claude" />

      <h2 className="text-sm font-semibold text-ink uppercase tracking-wide mt-14 mb-2">
        Earlier projects
      </h2>
      <ul className="divide-y divide-line border-y border-line">
        {inGroup('earlier').map((project) => (
          <li key={project.id} className="py-4">
            <Link
              to={`/projects/${project.id}`}
              className="font-medium text-ink hover:text-primary hover:underline underline-offset-2"
            >
              {project.title}
            </Link>
            <p className="text-sm text-ink-muted mt-1">{project.summary}</p>
            <p className="text-xs text-ink-muted mt-1.5">
              {project.technologies.join(' · ')}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Projects
