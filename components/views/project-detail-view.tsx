'use client'

import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { getAdjacentProjects, getProjectBySlug, getUiCopy } from '@/lib/portfolio-config'

export function ProjectDetailView({ slug }: { slug: string }) {
  const { language } = useLanguage()
  const ui = getUiCopy(language)
  const project = getProjectBySlug(slug)
  if (!project) return null

  const { previous, next } = getAdjacentProjects(slug)
  const description = language === 'ar' ? project.descriptionAr : project.description

  return (
    <article className="page project-page">
      <div className="section-wrap project-wrap">
        <Link className="back-link" href="/projects">
          <ArrowLeft className="dir-icon" size={15} /> {ui.backToProjects}
        </Link>

        <header className="project-head">
          <p className="eyebrow">{project.type}</p>
          <h1>{project.title}</h1>
          <p className="project-lead">{description}</p>
          <div className="tag-list">
            {project.stack.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <div className="project-actions">
            <a className="button-primary" href={project.link} target="_blank" rel="noreferrer">
              {language === 'ar' ? 'عرض الكود' : 'View Code'} <ArrowUpRight size={16} />
            </a>
            <Link className="text-link" href="/projects">
              {ui.allProjects} <ArrowUpRight size={15} />
            </Link>
          </div>
        </header>

        <figure className={`project-hero-media${project.slug === 'power-bi-analysis' ? ' is-contained' : ''}`}>
          <img src={project.image} alt={`${project.title} preview`} />
        </figure>

        <section className="project-details" aria-label={ui.projectDetails}>
          <h2 className="details-title">{ui.projectOverview}</h2>
          <div className="detail-grid">
            <div className="detail-card">
              <span>{ui.problem}</span>
              <p>{project.problem}</p>
            </div>
            <div className="detail-card">
              <span>{ui.solution}</span>
              <p>{project.solution}</p>
            </div>
            <div className="detail-card">
              <span>{ui.tools}</span>
              <div className="tag-list">
                {project.stack.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
            <div className="detail-card">
              <span>{ui.process}</span>
              <p>{project.process}</p>
            </div>
            <div className="detail-card detail-card-wide">
              <span>{ui.outcome}</span>
              <p>{project.outcome}</p>
            </div>
          </div>
        </section>

        <nav className="project-pager" aria-label={ui.projectDetails}>
          {previous ? (
            <Link className="pager-link" href={`/projects/${previous.slug}`}>
              <span>
                <ArrowLeft className="dir-icon" size={15} /> {ui.previousProject}
              </span>
              <strong>{previous.title}</strong>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link className="pager-link pager-next" href={`/projects/${next.slug}`}>
              <span>
                {ui.nextProject} <ArrowRight className="dir-icon" size={15} />
              </span>
              <strong>{next.title}</strong>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </div>
    </article>
  )
}
