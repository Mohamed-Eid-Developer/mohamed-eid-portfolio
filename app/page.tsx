'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, Database, Mail, Menu, X } from 'lucide-react'

const portfolio = {
  name: 'Mohamed Eid',
  role: 'MIS Student | Aspiring Data Engineer',
  location: 'University MIS student',
  intro: 'I’m an MIS student building practical projects in data analysis, databases, Python, and data engineering.',
  bio: 'I’m building a foundation in programming, databases, SQL, and data concepts through practical projects, dashboards, and continuous learning.',
  email: 'eidm73354@gmail.com',
  linkedin: 'http://www.linkedin.com/in/mohammed-eid-82193a304',
  github: 'https://github.com/Mohamed-Eid-Developer',
  projects: [
    { title: 'AdventureWorks Sales Dashboard', type: 'DATA ANALYSIS · BUSINESS INTELLIGENCE', description: 'Interactive sales dashboard built using AdventureWorks data to analyze sales performance, products, territories, and key business metrics.', stack: ['Power BI', 'SQL Server', 'Power Query'], status: 'Practical project', link: '' },
    { title: 'University Management System', type: 'SOFTWARE · OOP', description: 'A university management system designed to manage students, courses, and related operations using object-oriented programming.', stack: ['Java', 'OOP'], status: 'Practical project', link: '' },
    { title: 'Data Analysis Project', type: 'DATA ANALYSIS', description: 'A practical data analysis project focused on cleaning, exploring, and extracting insights from a real dataset.', stack: ['Python', 'Pandas'], status: 'Practical project', link: '' },
  ],
  certifications: [
    { name: 'Certificate Name', organization: 'Organization', date: 'Completion Date' },
    { name: 'Certificate Name', organization: 'Organization', date: 'Completion Date' },
    { name: 'Certificate Name', organization: 'Organization', date: 'Completion Date' },
  ],
  skills: [
    ['Programming', 'Python', 'Java', 'C++'],
    ['Data & Databases', 'SQL', 'SQL Server', 'PostgreSQL', 'Power BI', 'Excel', 'Power Query', 'Pandas'],
    ['Tools', 'Git', 'GitHub', 'Docker', 'VS Code'],
  ],
}

const navItems = ['About', 'Projects', 'Approach', 'Contact']

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="section-label"><span className="label-line" />{children}</p>
}

function ProjectCard({ project, index }: { project: typeof portfolio.projects[number]; index: number }) {
  return (
    <article className="project-card group">
      <div className="project-topline"><span>0{index + 1}</span><span>{project.status}</span></div>
      <div className="project-visual" aria-hidden="true">
        <div className="visual-grid" />
        <div className="pipeline-node node-a" /><div className="pipeline-node node-b" /><div className="pipeline-node node-c" />
        <div className="pipeline-line line-a" /><div className="pipeline-line line-b" />
        <Database className="visual-icon" size={25} strokeWidth={1.2} />
      </div>
      <div className="project-copy">
        <p className="eyebrow">{project.type}</p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
        {project.link ? <a href={project.link} className="project-link">View case study <ArrowUpRight size={15} /></a> : <span className="project-link placeholder-note">Case study link to be added</span>}
      </div>
    </article>
  )
}

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('About')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const sections = navItems.map((item) => document.getElementById(item.toLowerCase()))
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.find((entry) => entry.isIntersecting)
      if (visible) setActive(visible.target.id.charAt(0).toUpperCase() + visible.target.id.slice(1))
    }, { rootMargin: '-30% 0px -55% 0px' })
    sections.forEach((section) => section && observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const copyEmail = async () => { await navigator.clipboard?.writeText(portfolio.email); setCopied(true); setTimeout(() => setCopied(false), 1800) }

  return (
    <main>
      <header className="site-header"><a className="wordmark" href="#about" aria-label="Back to top"><span className="wordmark-mark">∕</span>{portfolio.name}</a>
        <nav className="desktop-nav" aria-label="Main navigation">{navItems.map((item) => <a key={item} className={active === item ? 'active' : ''} href={`#${item.toLowerCase()}`}>{item}</a>)}</nav>
        <a className="header-contact" href="#contact">Let&apos;s connect <ArrowUpRight size={15} /></a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </header>
      {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">{navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}<ArrowUpRight size={16} /></a>)}</nav>}

      <section id="about" className="hero section-wrap"><div className="hero-copy"><p className="eyebrow">MIS student <span className="availability"><i /> Open to learning</span></p><h1>{portfolio.role}</h1><p className="hero-bio">{portfolio.intro}</p><div className="hero-actions"><a className="button-primary" href="#projects">Explore my work <ArrowUpRight size={16} /></a><a className="text-link" href={`mailto:${portfolio.email}`}>Send an email <Mail size={15} /></a></div></div><div className="hero-aside"><div className="signal-mark"><span>DATA</span><div className="signal-lines">{Array.from({ length: 7 }).map((_, i) => <i key={i} style={{ width: `${40 + i * 9}%` }} />)}</div><span>ENGINEERING</span></div><p>{portfolio.location}<br />Focused on the systems behind the insight.</p></div></section>

      <section id="projects" className="section-wrap content-section"><div className="section-heading"><SectionLabel>Selected work</SectionLabel><h2>Projects that make data useful.</h2><p>Practical university projects and hands-on work across analysis, databases, programming, and data tools.</p></div><div className="projects-grid">{portfolio.projects.map((project, index) => <ProjectCard key={`${project.title}-${index}`} project={project} index={index} />)}</div></section>

      <section id="approach" className="section-wrap approach-section"><div className="approach-intro"><SectionLabel>How I learn &amp; build</SectionLabel><h2>Learn with intent.<br /><em>Build with purpose.</em></h2></div><div className="approach-list"><div><span>01</span><div><h3>Learn the fundamentals</h3><p>Build a strong foundation in programming, databases, SQL, and data concepts.</p></div></div><div><span>02</span><div><h3>Build practical projects</h3><p>Turn what I learn into real projects and dashboards instead of relying only on tutorials.</p></div></div><div><span>03</span><div><h3>Keep improving</h3><p>Explore new tools and gradually move toward data engineering and more advanced data workflows.</p></div></div></div></section>

      <section className="section-wrap toolkit-section"><div><SectionLabel>Skills &amp; tools</SectionLabel><h2>Skills I use to<br />keep learning.</h2></div><div className="skills-grid">{portfolio.skills.map(([heading, ...items]) => <div key={heading}><h3>{heading}</h3>{items.map((item) => <p key={item}>{item}<Check size={14} /></p>)}</div>)}</div></section>

      <section className="section-wrap credentials-section"><div><SectionLabel>Learning in public</SectionLabel><h2>Always building<br />the foundation.</h2></div><div className="credentials-list">{portfolio.certifications.map((item, i) => <div key={`${item.name}-${i}`}><span>0{i + 1}</span><p>{item.name}<small>{item.organization} · {item.date}</small></p><span className="placeholder-note">Placeholder</span></div>)}</div></section>

      <section id="contact" className="section-wrap contact-section"><SectionLabel>Contact</SectionLabel><div className="contact-content"><h2>Have a data problem<br />worth exploring?</h2><a className="button-primary" href={`mailto:${portfolio.email}`}>Start a conversation <ArrowUpRight size={16} /></a><p>Whether you&apos;re hiring, collaborating, or just comparing notes, I&apos;d be glad to hear from you.</p></div><div className="contact-details"><button onClick={copyEmail} aria-label="Copy email address">{copied ? <Check size={15} /> : <Mail size={15} />}{copied ? 'Copied' : portfolio.email}</button><a href={portfolio.linkedin === 'YOUR_LINKEDIN_URL' ? undefined : portfolio.linkedin}>LinkedIn <ArrowUpRight size={14} /></a><a href={portfolio.github === 'YOUR_GITHUB_URL' ? undefined : portfolio.github}>GitHub <ArrowUpRight size={14} /></a></div></section>
      <footer className="site-footer"><span>© 2026 {portfolio.name}</span><span>Designed &amp; built with intention.</span><a href="#about">Back to top ↑</a></footer>
    </main>
  )
}
