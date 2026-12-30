'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { DataPipelineVisual } from '@/components/data-pipeline/data-pipeline-visual'
import { ProjectCard } from '@/components/project-card'
import { ProjectDetailsModal } from '@/components/project-details-modal'
import { SectionLabel } from '@/components/section-label'
import { TechShowcase } from '@/components/tech-showcase'
import { useLanguage } from '@/components/language-provider'
import { FEATURED_PROJECTS, getUiCopy, type ProjectEntry } from '@/lib/portfolio-config'
import { portfolio } from '@/lib/portfolio-data'

export function HomeView() {
  const { language, copy } = useLanguage()
  const ui = getUiCopy(language)
  const [activeProject, setActiveProject] = useState<ProjectEntry | null>(null)

  return (
    <div className="home">
      <section id="about" className="hero section-wrap">
        <div className="hero-copy">
          <p className="eyebrow">
            MIS student{' '}
            <span className="availability">
              <i /> {copy.open}
            </span>
          </p>
          <h1>{copy.role}</h1>
          <p className="hero-bio">{copy.intro}</p>
          <div className="hero-actions">
            <Link className="button-primary" href="/projects">
              {copy.viewProjects} <ArrowUpRight size={16} />
            </Link>
            <a className="text-link" href="/Mohamed-Eid-CV.pdf" download="Mohamed-Eid-CV.pdf">
              {copy.download} <ArrowUpRight size={15} />
            </a>
            <a className="text-link" href={portfolio.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={15} />
            </a>
            <a className="text-link" href={portfolio.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
        <div className="hero-aside">
          <DataPipelineVisual language={language} />
        </div>
      </section>

      <section className="section-wrap home-section home-intro">
        <SectionLabel>{ui.homeIntroLabel}</SectionLabel>
        <div className="home-intro-row">
          <h2>{ui.homeIntroTitle}</h2>
          <div>
            <p>{copy.aboutText}</p>
            <div className="home-links">
              <Link className="text-link" href="/about">
                {ui.moreAbout} <ArrowUpRight size={15} />
              </Link>
              <Link className="text-link" href="/experience">
                {copy.activitiesLabel} <ArrowUpRight size={15} />
              </Link>
              <Link className="text-link" href="/contact">
                {ui.getInTouch} <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-wrap home-section home-featured">
        <div className="section-heading">
          <div>
            <SectionLabel>{ui.featuredLabel}</SectionLabel>
            <h2>{ui.featuredTitle}</h2>
          </div>
          <p>{ui.featuredText}</p>
        </div>
        <div className="gallery-grid">
          {FEATURED_PROJECTS.map((project) => (
            <ProjectCard key={project.slug} project={project} language={language} onOpen={setActiveProject} />
          ))}
        </div>
        <div className="home-cta-row">
          <Link className="button-primary" href="/projects">
            {ui.viewAllProjects} <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <section className="section-wrap home-section">
        <div className="section-heading">
          <div>
            <SectionLabel>{ui.toolkitLabel}</SectionLabel>
            <h2>{ui.toolkitTitle}</h2>
          </div>
          <p>{ui.toolkitText}</p>
        </div>
        <TechShowcase language={language} />
        <div className="home-cta-row">
          <Link className="text-link" href="/skills">
            {ui.viewAllSkills} <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>

      <ProjectDetailsModal project={activeProject} onClose={() => setActiveProject(null)} />
    </div>
  )
}
