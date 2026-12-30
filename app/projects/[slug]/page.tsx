import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProjectDetailView } from '@/components/views/project-detail-view'
import { PROJECTS, getProjectBySlug } from '@/lib/portfolio-config'

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return { title: 'Project not found' }
  return { title: project.title, description: project.description }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) notFound()
  return <ProjectDetailView slug={slug} />
}
