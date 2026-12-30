import type { Metadata } from 'next'
import { ExperienceView } from '@/components/views/experience-view'

export const metadata: Metadata = {
  title: 'Experience',
  description: 'Training programs, hackathons, and practical experience of Mohamed Eid, including ITI Data Analysis training, NASA Space Apps Challenge, and CIB training.',
}

export default function ExperiencePage() {
  return <ExperienceView />
}
