'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { CertificateGallery } from '@/components/certificate-gallery'
import { PageHead } from '@/components/page-head'
import { useLanguage } from '@/components/language-provider'
import { getUiCopy } from '@/lib/portfolio-config'

export function CertificationsView() {
  const { language, copy } = useLanguage()
  const ui = getUiCopy(language)

  return (
    <div className="page">
      <PageHead label={copy.certificationsLabel} title={copy.certificatesTitle} lede={ui.certificationsLede} />

      <div className="section-wrap page-body">
        <CertificateGallery />
        <div className="page-next">
          <p>{ui.educationLede}</p>
          <Link className="text-link" href="/education">
            {copy.educationLabel} <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  )
}
