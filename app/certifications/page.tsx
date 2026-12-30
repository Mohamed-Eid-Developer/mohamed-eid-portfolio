import type { Metadata } from 'next'
import { CertificationsView } from '@/components/views/certifications-view'

export const metadata: Metadata = {
  title: 'Certifications',
  description: 'Courses and certificates completed by Mohamed Eid, including Microsoft AZ-104 prerequisites, Google AI Fundamentals, Python programming, and more.',
}

export default function CertificationsPage() {
  return <CertificationsView />
}
