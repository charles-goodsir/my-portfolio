import type { Project } from '../data/projects'
import Card from './ui/Card'
import Tag from './ui/Tag'

// One 640x360 crop per project, named after its id. Decorative: the card text
// says everything the crop does, and the full screenshot is on the project page.
const thumbs = import.meta.glob('../assets/thumbs/*.webp', {
  eager: true,
  import: 'default',
}) as Record<string, string>

function ProjectCard({ project }: { project: Project }) {
  const thumb = thumbs[`../assets/thumbs/${project.id}.webp`]
  return (
    <Card
      to={`/projects/${project.id}`}
      className="sm:flex sm:items-start sm:gap-6"
    >
      {thumb && (
        <img
          src={thumb}
          alt=""
          width={640}
          height={360}
          loading="lazy"
          decoding="async"
          className="mb-4 aspect-video w-full rounded border border-line object-cover sm:mb-0 sm:w-52 sm:shrink-0"
        />
      )}
      <div className="min-w-0">
        <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 className="text-xl font-bold text-ink">{project.title}</h3>
          <Tag variant={project.status === 'Complete' ? 'success' : 'warn'}>
            {project.status}
          </Tag>
        </div>
        <p className="text-ink-muted">{project.summary}</p>
        {project.result && (
          <p className="mt-2 font-medium text-ink">{project.result}</p>
        )}
        <p className="mt-3 text-sm text-ink-muted">
          {project.technologies.join(' · ')}
        </p>
      </div>
    </Card>
  )
}

export default ProjectCard
