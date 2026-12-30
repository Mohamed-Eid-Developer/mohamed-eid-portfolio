import type { Metadata } from 'next'
import { HomeView } from '@/components/views/home-view'

export const metadata: Metadata = {
  title: 'Mohamed Eid | MIS Student & Aspiring Data Engineer',
  description: 'Portfolio of Mohamed Eid, an MIS student building practical projects in data analysis, databases, Python, and data engineering.',
}

export default function Page() {
  return <HomeView />
}
