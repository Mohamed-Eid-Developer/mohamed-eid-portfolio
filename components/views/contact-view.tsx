'use client'

import { useState } from 'react'
import { ArrowUpRight, Check, Mail } from 'lucide-react'
import { SectionLabel } from '@/components/section-label'
import { useLanguage } from '@/components/language-provider'
import { getUiCopy } from '@/lib/portfolio-config'
import { portfolio } from '@/lib/portfolio-data'

export function ContactView() {
  const { language, copy } = useLanguage()
  const ui = getUiCopy(language)
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(portfolio.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="page contact-page">
      <section className="section-wrap contact-wrap">
        <div className="contact-panel">
          <SectionLabel>{copy.contactLabel}</SectionLabel>
          <h1>
            {copy.contactTitle}
            <br />
            {copy.contactTitle2}
          </h1>
          <p className="contact-lead">{copy.contactText}</p>

          <div className="contact-actions">
            <a className="button-primary" href={`mailto:${portfolio.email}`}>
              {copy.sendEmail} <Mail size={16} />
            </a>
            <a className="text-link" href="/Mohamed-Eid-CV.pdf" download="Mohamed-Eid-CV.pdf">
              {copy.download} <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="contact-details">
            <button type="button" onClick={copyEmail} aria-label={ui.copyEmail}>
              {copied ? <Check size={15} /> : <Mail size={15} />}
              <span aria-live="polite">{copied ? ui.copied : portfolio.email}</span>
            </button>
            <a href={portfolio.linkedin} target="_blank" rel="noreferrer">
              {ui.linkedinLabel} <ArrowUpRight size={14} />
            </a>
            <a href={portfolio.github} target="_blank" rel="noreferrer">
              {ui.githubLabel} <ArrowUpRight size={14} />
            </a>
          </div>

          <span className="status-pill">
            <i /> {copy.open}
          </span>
        </div>
      </section>
    </div>
  )
}
