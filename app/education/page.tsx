import type { Metadata } from 'next'
import { EducationView } from '@/components/views/education-view'

export const metadata: Metadata = {
  title: 'Education',
  description: 'Academic background of Mohamed Eid: Bachelor in Management Information Systems (MIS), focusing on database management, systems analysis, and enterprise data architecture.',
}

export default function EducationPage() {
  return <EducationView />
}
