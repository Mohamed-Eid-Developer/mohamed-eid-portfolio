import type { ReactNode } from 'react'
import { SectionLabel } from './section-label'

type PageHeadProps = {
  label: string
  title: ReactNode
  lede?: string
  children?: ReactNode
}

export function PageHead({ label, title, lede, children }: PageHeadProps) {
  return (
    <header className="page-head section-wrap">
      <SectionLabel>{label}</SectionLabel>
      <div className="page-head-row">
        <h1>{title}</h1>
        {lede && <p>{lede}</p>}
      </div>
      {children}
    </header>
  )
}
