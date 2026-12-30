'use client'

import { useMemo, useState } from 'react'
import { PageHead } from '@/components/page-head'
import { ProjectCard } from '@/components/project-card'
import { ProjectDetailsModal } from '@/components/project-details-modal'
import { useLanguage } from '@/components/language-provider'
import { getUiCopy, PROJECT_CATEGORIES, PROJECTS, type ProjectCategoryId, type ProjectEntry } from '@/lib/portfolio-config'

type FilterValue = 'all' | ProjectCategoryId

export function ProjectsView() {
  const { language, copy } = useLanguage()
  const ui = getUiCopy(language)
  const [filter, setFilter] = useState<FilterValue>('all')
  const [activeProject, setActiveProject] = useState<ProjectEntry | null>(null)
  const visible = useMemo(
    () => (filter === 'all' ? PROJECTS : PROJECTS.filter((project) => project.category === filter)),
    [filter],
  )
  const countLabel = language === 'ar' ? 'مشاريع' : visible.length === 1 ? 'project' : 'projects'

  return (
    <div className="page">
      <PageHead label={copy.projectsLabel} title={copy.projectsTitle} lede={ui.projectsLede} />

      <div className="section-wrap page-body">
        <div className="filter-row">
          <div className="filter-bar" role="group" aria-label={ui.filterLabel}>
            <button type="button" className={filter === 'all' ? 'active' : ''} aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
              {ui.allProjects}
            </button>
            {PROJECT_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                className={filter === category.id ? 'active' : ''}
                aria-pressed={filter === category.id}
                onClick={() => setFilter(category.id)}
              >
                {language === 'ar' ? category.ar : category.en}
              </button>
            ))}
          </div>
          <span className="filter-count" aria-live="polite">
            {visible.length} {countLabel}
          </span>
        </div>

        <div className="gallery-grid">
          {visible.map((project) => (
            <ProjectCard key={project.slug} project={project} language={language} onOpen={setActiveProject} />
          ))}
        </div>
      </div>

      <ProjectDetailsModal project={activeProject} onClose={() => setActiveProject(null)} />
    </div>
  )
}
