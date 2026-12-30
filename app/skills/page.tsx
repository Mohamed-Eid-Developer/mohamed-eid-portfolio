import type { Metadata } from 'next'
import { SkillsView } from '@/components/views/skills-view'

export const metadata: Metadata = {
  title: 'Skills & Tools',
  description: 'Technical skills and tools of Mohamed Eid across programming, databases, data analysis, data engineering, and development tools.',
}

export default function SkillsPage() {
  return <SkillsView />
}
