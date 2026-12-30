import type { Metadata } from 'next'
import { ProjectsView } from '@/components/views/projects-view'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'A gallery of practical projects by Mohamed Eid across data analysis, business intelligence, AI, creative coding, and software.',
}

export default function ProjectsPage() {
  return <ProjectsView />
}
