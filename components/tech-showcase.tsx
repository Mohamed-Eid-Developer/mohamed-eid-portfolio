import { portfolio, type Language, type Skill } from '@/lib/portfolio-data'
import { FEATURED_TOOLKIT_NAMES, skillDisplayName, skillLevel } from '@/lib/portfolio-config'

export function TechShowcase({ language }: { language: Language }) {
  const tools = FEATURED_TOOLKIT_NAMES.map((name) => portfolio.skills.find((skill) => skill.name === name)).filter(
    (skill): skill is Skill => Boolean(skill),
  )

  return (
    <ul className="tech-showcase">
      {tools.map((skill) => (
        <li className="tech-item" key={skill.name} title={`${skillLevel(skill, language)} · ${skill.source}`}>
          <span className="tech-icon">
            <img src={skill.icon} alt="" loading="lazy" />
          </span>
          <span className="tech-name">{skillDisplayName(skill.name)}</span>
        </li>
      ))}
    </ul>
  )
}
