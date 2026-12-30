import { ArrowUpRight } from 'lucide-react'
import type { Language } from '@/lib/portfolio-data'
import { getUiCopy, type ProjectEntry } from '@/lib/portfolio-config'

type ProjectCardProps = {
  project: ProjectEntry
  language: Language
  onOpen: (project: ProjectEntry) => void
}

export function ProjectCard({ project, language, onOpen }: ProjectCardProps) {
  const ui = getUiCopy(language)
  const description = language === 'ar' ? project.descriptionAr : project.description

  return (
    <article
      className="gallery-card"
      onClick={(event) => {
        if ((event.target as Element).closest('a, button')) return
        onOpen(project)
      }}
    >
      <button
        type="button"
        className="gallery-card-media"
        onClick={() => onOpen(project)}
        aria-label={`${ui.viewDetails}: ${project.title}`}
        tabIndex={-1}
      >
        <img
          className={project.slug === 'power-bi-analysis' ? 'is-contained' : undefined}
          src={project.image}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </button>
      <div className="gallery-card-body">
        <p className="eyebrow">{project.type}</p>
        <h3>
          <button type="button" className="gallery-card-title" onClick={() => onOpen(project)}>
            {project.title}
          </button>
        </h3>
        <p className="gallery-card-desc">{description}</p>
        <div className="tag-list">
          {project.stack.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="gallery-card-actions">
          <button type="button" className="project-action primary" onClick={() => onOpen(project)}>
            {ui.viewDetails} <ArrowUpRight size={14} />
          </button>
          <a className="project-action" href={project.link} target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()}>
            {language === 'ar' ? 'عرض الكود' : 'View Code'} <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </article>
  )
}
