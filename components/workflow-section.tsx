'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { workflowDetails } from '@/lib/portfolio-data'
import { useLanguage } from './language-provider'
import { SectionLabel } from './section-label'

export function WorkflowSection() {
  const { language, copy } = useLanguage()
  const [selected, setSelected] = useState<number | null>(null)
  const detail = selected === null ? null : workflowDetails[selected]

  useEffect(() => {
    if (selected === null) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selected])

  return (
    <section id="workflow" className="section-wrap approach-section workflow-section">
      <div className="approach-intro">
        <SectionLabel>{copy.workflowLabel}</SectionLabel>
        <h2>
          {copy.workflowTitle}
          <br />
          <em>{copy.workflowTitle2}</em>
        </h2>
        <p>{copy.workflowDescription}</p>
      </div>
      <div className="workflow-list">
        {workflowDetails.map((step, index) => (
          <button
            type="button"
            className="workflow-card"
            key={step.title}
            onClick={() => setSelected(index)}
            aria-haspopup="dialog"
          >
            <span className="workflow-index">{String(index + 1).padStart(2, '0')}</span>
            <span className="workflow-card-copy">
              <strong>{copy.workflowSteps[index]}</strong>
              <span>{copy.workflowSummary[index]}</span>
            </span>
            <ArrowUpRight className="workflow-arrow" size={17} />
          </button>
        ))}
      </div>
      {detail && (
        <div
          className="workflow-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="workflow-modal-title"
          onClick={() => setSelected(null)}
        >
          <div className="workflow-modal-inner" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setSelected(null)} aria-label="Close workflow details">
              <X size={18} />
            </button>
            <p className="eyebrow">
              {language === 'ar' ? 'مرحلة المسار · ' : 'Pipeline stage · '}
              {String((selected ?? 0) + 1).padStart(2, '0')}
            </p>
            <h3 id="workflow-modal-title">{language === 'ar' ? copy.workflowSteps[selected ?? 0] : detail.title}</h3>
            <p className="workflow-modal-summary">{language === 'ar' ? copy.workflowSummary[selected ?? 0] : detail.summary}</p>
            <div className="workflow-detail-grid">
              <div>
                <span className="detail-label">{language === 'ar' ? 'الأدوات والتقنيات' : 'Tools & techniques'}</span>
                <ul>
                  {detail.tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="detail-label">{language === 'ar' ? 'مثال واقعي' : 'Real example'}</span>
                <p>{detail.example}</p>
              </div>
            </div>
            <div>
              <span className="detail-label">{language === 'ar' ? 'مقتطف برمجي' : 'Example snippet'}</span>
              <pre>
                <code>{detail.code}</code>
              </pre>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
