import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Language } from '@/lib/portfolio-data'
import { getUiCopy, type ProjectEntry } from '@/lib/portfolio-config'

export function ProjectCard({ project, language }: { project: ProjectEntry; language: Language }) {
  const ui = getUiCopy(language)
  const description = language === 'ar' ? project.descriptionAr : project.description
  const detailHref = `/projects/${project.slug}`

  return (
    <article className="gallery-card">
      <Link className="gallery-card-media" href={detailHref} aria-hidden="true" tabIndex={-1}>
        <img
          className={project.slug === 'power-bi-analysis' ? 'is-contained' : undefined}
          src={project.image}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </Link>
      <div className="gallery-card-body">
        <p className="eyebrow">{project.type}</p>
        <h3>
          <Link href={detailHref}>{project.title}</Link>
        </h3>
        <p className="gallery-card-desc">{description}</p>
        <div className="tag-list">
          {project.stack.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="gallery-card-actions">
          <Link className="project-action primary" href={detailHref}>
            {ui.viewDetails} <ArrowUpRight size={14} />
          </Link>
          <a className="project-action" href={project.link} target="_blank" rel="noreferrer">
            {language === 'ar' ? 'عرض الكود' : 'View Code'} <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </article>
  )
}
