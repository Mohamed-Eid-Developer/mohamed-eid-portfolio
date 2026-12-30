import type { Metadata } from 'next'
import { ContactView } from '@/components/views/contact-view'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Mohamed Eid by email, LinkedIn, or GitHub — open to internship, junior, and learning opportunities in data.',
}

export default function ContactPage() {
  return <ContactView />
}
