import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="page not-found-page">
      <div className="section-wrap not-found-wrap">
        <p className="section-label">
          <span className="label-line" />
          404
        </p>
        <h1>This page could not be found.</h1>
        <p lang="ar" dir="rtl">تعذّر العثور على هذه الصفحة.</p>
        <Link className="button-primary" href="/">
          Back to home
        </Link>
      </div>
    </div>
  )
}
