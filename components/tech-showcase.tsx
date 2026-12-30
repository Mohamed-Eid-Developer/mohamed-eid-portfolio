import { portfolio, type Language } from '@/lib/portfolio-data'
import { skillDisplayName, skillLevel } from '@/lib/portfolio-config'

export function TechShowcase({ language }: { language: Language }) {
  const tools = portfolio.skills.filter((skill) => skill.category === 'Tools & Technology')
  return (
    <ul className="tech-showcase">
      {tools.map((skill) => (
        <li className="tech-item" key={skill.name} title={`${skillLevel(skill.proficiency, language)} · ${skill.source}`}>
          <span className="tech-icon">
            <img src={skill.icon} alt="" loading="lazy" />
          </span>
          <span className="tech-name">{skillDisplayName(skill.name)}</span>
        </li>
      ))}
    </ul>
  )
}
