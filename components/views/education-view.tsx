'use client'

import Link from 'next/link'
import { ArrowUpRight, GraduationCap } from 'lucide-react'
import { PageHead } from '@/components/page-head'
import { SectionLabel } from '@/components/section-label'
import { useLanguage } from '@/components/language-provider'
import { getUiCopy, skillDisplayName } from '@/lib/portfolio-config'
import { portfolio } from '@/lib/portfolio-data'

export function EducationView() {
  const { language, copy } = useLanguage()
  const ui = getUiCopy(language)
  const focusSkills = portfolio.skills.filter((skill) => skill.category === 'Industry Knowledge')

  return (
    <div className="page">
      <PageHead label={copy.educationLabel} title={copy.educationTitle} lede={ui.educationLede} />

      <div className="section-wrap page-body education-layout">
        <section className="panel education-card">
          <span className="education-icon">
            <GraduationCap size={24} strokeWidth={1.5} />
          </span>
          <p className="eyebrow">{ui.degree}</p>
          <h2>{copy.educationDegree}</h2>
          <p>{copy.educationText}</p>
          <span className="status-pill">
            <i /> {copy.currentStudent}
          </span>
        </section>

        <aside className="education-side">
          <section className="panel">
            <SectionLabel>{ui.focusAreas}</SectionLabel>
            <ul className="focus-chips">
              {focusSkills.map((skill) => (
                <li key={skill.name} className="focus-chip">
                  <img src={skill.icon} alt="" loading="lazy" />
                  <span>{skillDisplayName(skill.name)}</span>
                </li>
              ))}
            </ul>
            <div className="panel-actions">
              <Link className="text-link" href="/skills">
                {ui.viewSkills} <ArrowUpRight size={15} />
              </Link>
              <Link className="text-link" href="/certifications">
                {copy.certificationsLabel} <ArrowUpRight size={15} />
              </Link>
            </div>
          </section>

          <section className="panel">
            <SectionLabel>{ui.opportunitiesLabel}</SectionLabel>
            <p>{copy.contactText}</p>
            <div className="panel-actions">
              <Link className="button-primary" href="/contact">
                {ui.getInTouch} <ArrowUpRight size={15} />
              </Link>
            </div>
          </section>
        </aside>
      </div>
    </div>
  )
}
