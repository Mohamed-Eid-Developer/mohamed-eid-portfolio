'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { portfolio, type Certificate } from '@/lib/portfolio-data'

export function CertificateGallery() {
  const [selected, setSelected] = useState<Certificate | null>(null)

  return (
    <>
      <div className="certificate-grid">
        {portfolio.certifications.map((certificate) => (
          <article className="certificate-card" key={certificate.title}>
            <button
              type="button"
              className="certificate-preview"
              onClick={() => setSelected(certificate)}
              aria-label={`View ${certificate.title}`}
            >
              <img src={certificate.image} alt={`${certificate.title} certificate`} loading="lazy" decoding="async" />
            </button>
            <div className="certificate-copy">
              <p className="eyebrow">{certificate.organization}</p>
              <h3>{certificate.title}</h3>
              {certificate.date && <p className="certificate-meta">{certificate.date}</p>}
              {certificate.credentialId && <p className="certificate-meta">Credential ID: {certificate.credentialId}</p>}
              <button type="button" className="text-link" onClick={() => setSelected(certificate)}>
                View Certificate <ArrowUpRight size={14} />
              </button>
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <div
          className="certificate-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.title} certificate`}
          onClick={() => setSelected(null)}
        >
          <div className="certificate-modal-inner" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setSelected(null)} aria-label="Close certificate">
              ×
            </button>
            <img src={selected.image} alt={`${selected.title} certificate full view`} />
            <div>
              <p className="eyebrow">{selected.organization}</p>
              <h3>{selected.title}</h3>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
