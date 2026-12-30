'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { getUiCopy, PROJECT_CATEGORIES, type ProjectEntry } from '@/lib/portfolio-config'

const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
const CLOSE_DURATION_MS = 180

type ProjectDetailsModalProps = {
  project: ProjectEntry | null
  onClose: () => void
}

export function ProjectDetailsModal({ project, onClose }: ProjectDetailsModalProps) {
  const { language } = useLanguage()
  const ui = getUiCopy(language)
  const [closing, setClosing] = useState(false)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeTimer = useRef<number | null>(null)
  const closingRef = useRef(false)
  const triggerRef = useRef<HTMLElement | null>(null)

  const requestClose = useCallback(() => {
    if (closingRef.current) return
    closingRef.current = true
    setClosing(true)
    closeTimer.current = window.setTimeout(() => onClose(), CLOSE_DURATION_MS)
  }, [onClose])

  useEffect(() => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
    if (project) {
      closingRef.current = false
      setClosing(false)
    }
  }, [project])

  useEffect(() => () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
  }, [])

  // Lock background scrolling while open and restore scroll + focus afterwards.
  useEffect(() => {
    if (!project) return
    triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const scrollPosition = window.scrollY
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    const previousOverflow = document.documentElement.style.overflow
    const previousPaddingRight = document.body.style.paddingRight

    document.documentElement.style.overflow = 'hidden'
    if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`
    const focusTimer = window.setTimeout(() => dialogRef.current?.focus({ preventScroll: true }), 0)

    return () => {
      window.clearTimeout(focusTimer)
      document.documentElement.style.overflow = previousOverflow
      document.body.style.paddingRight = previousPaddingRight
      window.scrollTo(0, scrollPosition)
      triggerRef.current?.focus({ preventScroll: true })
      triggerRef.current = null
    }
  }, [project])

  // Escape to close and focus trap inside the dialog.
  useEffect(() => {
    if (!project) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        requestClose()
        return
      }
      if (event.key !== 'Tab') return
      const dialog = dialogRef.current
      if (!dialog) return
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (element) => element.getClientRects().length > 0,
      )
      if (focusable.length === 0) {
        event.preventDefault()
        dialog.focus()
        return
      }
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement
      if (event.shiftKey) {
        if (active === first || active === dialog) {
          event.preventDefault()
          last.focus()
        }
      } else if (active === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [project, requestClose])

  if (!project) return null

  const description = language === 'ar' ? project.descriptionAr : project.description
  const category = PROJECT_CATEGORIES.find((item) => item.id === project.category)
  const categoryLabel = category ? (language === 'ar' ? category.ar : category.en) : project.type

  return (
    <div
      className={`project-modal-layer${closing ? ' is-closing' : ' is-open'}`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) requestClose()
      }}
    >
      <div
        ref={dialogRef}
        className="project-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        aria-describedby="project-dialog-lead"
        tabIndex={-1}
      >
        <button type="button" className="project-dialog-close" onClick={requestClose} aria-label={ui.closeDialog}>
          <X size={18} />
        </button>

        <figure className={`project-dialog-media${project.slug === 'power-bi-analysis' ? ' is-contained' : ''}`}>
          <img src={project.image} alt={`${project.title} preview`} decoding="async" />
        </figure>

        <div className="project-dialog-body">
          <div className="project-dialog-meta">
            <span className="project-dialog-category">{categoryLabel}</span>
            <span className="eyebrow">{project.type}</span>
          </div>
          <h2 id="project-dialog-title">{project.title}</h2>
          <p className="project-dialog-lead" id="project-dialog-lead">
            {description}
          </p>

          <div className="detail-grid">
            <div className="detail-card">
              <span>{ui.problem}</span>
              <p>{project.problem}</p>
            </div>
            <div className="detail-card">
              <span>{ui.solution}</span>
              <p>{project.solution}</p>
            </div>
            <div className="detail-card">
              <span>{ui.tools}</span>
              <div className="tag-list">
                {project.stack.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
            <div className="detail-card">
              <span>{ui.process}</span>
              <p>{project.process}</p>
            </div>
            <div className="detail-card detail-card-wide">
              <span>{ui.outcome}</span>
              <p>{project.outcome}</p>
            </div>
          </div>

          <div className="project-dialog-actions">
            {project.link && (
              <a className="button-primary" href={project.link} target="_blank" rel="noreferrer">
                {ui.codeOnGithub} <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
