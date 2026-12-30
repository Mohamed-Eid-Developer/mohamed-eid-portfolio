'use client'

import { PageHead } from '@/components/page-head'
import { WorkflowSection } from '@/components/workflow-section'
import { useLanguage } from '@/components/language-provider'
import { getUiCopy } from '@/lib/portfolio-config'

export function ExperienceView() {
  const { language, copy } = useLanguage()
  const ui = getUiCopy(language)

  return (
    <div className="page">
      <PageHead label={copy.activitiesLabel} title={copy.activitiesTitle} lede={ui.experienceLede} />

      <div className="section-wrap page-body">
        <div className="experience-grid">
          {copy.activities.map((activity, index) => (
            <article className="experience-card" key={activity}>
              <span className="experience-index">{String(index + 1).padStart(2, '0')}</span>
              <h2>{activity}</h2>
              <p>{copy.activityText[index]}</p>
              <span className="status-pill">{copy.statuses[index]}</span>
            </article>
          ))}
        </div>
      </div>

      <WorkflowSection />
    </div>
  )
}
