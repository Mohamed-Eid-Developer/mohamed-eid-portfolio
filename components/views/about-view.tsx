'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { PageHead } from '@/components/page-head'
import { SectionLabel } from '@/components/section-label'
import { useLanguage } from '@/components/language-provider'
import { getUiCopy, skillDisplayName } from '@/lib/portfolio-config'
import { portfolio } from '@/lib/portfolio-data'

export function AboutView() {
  const { language, copy } = useLanguage()
  const ui = getUiCopy(language)
  const focusSkills = portfolio.skills.filter((skill) => skill.category === 'Industry Knowledge')
  const focus = language === 'ar' ? 'هندسة البيانات وتحليل البيانات' : 'Data Engineering & Data Analysis'

  return (
    <div className="page">
      <PageHead
        label={copy.aboutLabel}
        title={
          <>
            {copy.aboutTitle}
            <br />
            {copy.aboutTitle2}
          </>
        }
        lede={ui.aboutLede}
      />

      <div className="section-wrap page-body about-layout">
        <div className="about-main">
          <section className="panel about-narrative">
            <SectionLabel>{ui.homeIntroLabel}</SectionLabel>
            <p className="about-lead">{copy.aboutText}</p>
            <div className="panel-actions">
              <Link className="button-primary" href="/projects">
                {ui.viewProjects} <ArrowUpRight size={16} />
              </Link>
              <Link className="text-link" href="/skills">
                {ui.viewSkills} <ArrowUpRight size={15} />
              </Link>
            </div>
          </section>

          <section className="panel">
            <SectionLabel>{ui.academicBackground}</SectionLabel>
            <h2 className="panel-title">{copy.educationTitle}</h2>
            <h3 className="panel-subtitle">{copy.educationDegree}</h3>
            <p>{copy.educationText}</p>
            <span className="status-pill">
              <i /> {copy.currentStudent}
            </span>
            <div className="panel-actions">
              <Link className="text-link" href="/education">
                {copy.educationLabel} <ArrowUpRight size={15} />
              </Link>
              <Link className="text-link" href="/certifications">
                {copy.certificationsLabel} <ArrowUpRight size={15} />
              </Link>
            </div>
          </section>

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
                {ui.viewAllSkills} <ArrowUpRight size={15} />
              </Link>
            </div>
          </section>
        </div>

        <aside className="about-side">
          <section className="panel fact-panel">
            <SectionLabel>{ui.atAGlance}</SectionLabel>
            <dl className="fact-list">
              <div>
                <dt>{ui.degree}</dt>
                <dd>{copy.educationDegree}</dd>
              </div>
              <div>
                <dt>{ui.status}</dt>
                <dd>{copy.currentStudent}</dd>
              </div>
              <div>
                <dt>{ui.focus}</dt>
                <dd>{focus}</dd>
              </div>
              <div>
                <dt>{ui.availability}</dt>
                <dd>
                  <span className="availability">
                    <i /> {copy.open}
                  </span>
                </dd>
              </div>
            </dl>
          </section>

          <section className="panel opportunities">
            <SectionLabel>{ui.opportunitiesLabel}</SectionLabel>
            <h2 className="panel-title">{ui.opportunitiesTitle}</h2>
            <p>{copy.contactText}</p>
            <div className="panel-actions">
              <Link className="button-primary" href="/contact">
                {ui.getInTouch} <ArrowUpRight size={15} />
              </Link>
              <a className="text-link" href="/Mohamed-Eid-CV.pdf" download="Mohamed-Eid-CV.pdf">
                {copy.download} <ArrowUpRight size={15} />
              </a>
            </div>
          </section>
        </aside>
      </div>
    </div>
  )
}
