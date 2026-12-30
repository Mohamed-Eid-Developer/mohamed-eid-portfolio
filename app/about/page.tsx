import type { Metadata } from 'next'
import { AboutView } from '@/components/views/about-view'

export const metadata: Metadata = {
  title: 'About',
  description: 'Personal introduction, academic background, focus areas, and career direction of Mohamed Eid, an MIS student building toward Data Engineering and Data Analysis.',
}

export default function AboutPage() {
  return <AboutView />
}
