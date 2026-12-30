'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { PageHead } from '@/components/page-head'
import { useLanguage } from '@/components/language-provider'
import { getSkillsByCategory, getUiCopy, SKILL_CATEGORIES, skillLevel, skillLevelKey } from '@/lib/portfolio-config'

export function SkillsView() {
  const { language, copy } = useLanguage()
  const ui = getUiCopy(language)
  const label = language === 'ar' ? 'المهارات والأدوات' : 'Skills & tools'

  return (
    <div className="page">
      <PageHead label={label} title={copy.skillsTitle} lede={ui.skillsPageLede} />

      <div className="section-wrap page-body">
        <nav className="skills-cat-nav" aria-label={ui.categories}>
          {SKILL_CATEGORIES.map((category) => (
            <a key={category.id} href={`#cat-${category.id}`}>
              {language === 'ar' ? category.ar : category.en}
            </a>
          ))}
        </nav>

        <div className="skills-categories">
          {SKILL_CATEGORIES.map((category, index) => {
            const skills = getSkillsByCategory(category.id)
            if (skills.length === 0) return null
            const categoryLabel = language === 'ar' ? category.ar : category.en
            const description = language === 'ar' ? category.descriptionAr : category.descriptionEn
            return (
              <section key={category.id} id={`cat-${category.id}`} className="skills-category">
                <div className="skills-category-head">
                  <div>
                    <span className="skills-category-index">{String(index + 1).padStart(2, '0')}</span>
                    <h2>{categoryLabel}</h2>
                  </div>
                  <p>{description}</p>
                </div>
                <ul className="skill-card-grid">
                  {skills.map((skill) => (
                    <li className="skill-card" key={skill.name}>
                      <span className="skill-card-icon">
                        <img src={skill.icon} alt="" loading="lazy" />
                      </span>
                      <div className="skill-card-copy">
                        <strong className="skill-card-name">{skill.name}</strong>
                        <div className="skill-card-meta">
                          <span className="skill-level" data-level={skillLevelKey(skill)}>
                            {skillLevel(skill, language)}
                          </span>
                          <small>
                            {skill.source} · {skill.group}
                          </small>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )
          })}
        </div>

        <div className="page-next">
          <p>{ui.projectsLede}</p>
          <Link className="button-primary" href="/projects">
            {ui.viewProjects} <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  )
}
