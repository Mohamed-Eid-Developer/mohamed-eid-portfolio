'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, ChevronDown, Database, Github, Linkedin, Mail, Menu, X } from 'lucide-react'

const portfolio = {
  name: 'Your Name',
  role: 'Aspiring Data Engineer',
  location: 'Based in [Your City]',
  intro: 'I build reliable data systems that turn messy inputs into clear, useful decisions.',
  bio: 'Curious about the infrastructure behind trustworthy analytics. I enjoy designing pipelines, modeling data, and making complex systems easier to understand.',
  email: 'your.email@example.com',
  projects: [
    { title: 'Project name', type: 'Data pipeline · Analytics', description: 'A short description of the problem, the system you built, and the outcome it enabled.', stack: ['Python', 'SQL', 'dbt'], status: 'Case study available', link: '#' },
    { title: 'Project name', type: 'Warehouse · Modeling', description: 'A short description of the problem, the system you built, and the outcome it enabled.', stack: ['PostgreSQL', 'Airflow', 'Docker'], status: 'Case study available', link: '#' },
    { title: 'Project name', type: 'Data quality · Automation', description: 'A short description of the problem, the system you built, and the outcome it enabled.', stack: ['Python', 'Great Expectations', 'AWS'], status: 'Case study available', link: '#' },
  ],
  certifications: ['Certification or course name', 'Certification or course name', 'Certification or course name'],
  skills: [
    ['Languages', 'Python', 'SQL', 'Bash'],
    ['Data systems', 'PostgreSQL', 'dbt', 'Apache Airflow', 'Spark'],
    ['Cloud & tools', 'AWS', 'Docker', 'Git', 'Linux'],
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
        <a href={project.link} className="project-link">View case study <ArrowUpRight size={15} /></a>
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

      <section id="about" className="hero section-wrap"><div className="hero-copy"><p className="eyebrow">{portfolio.role} <span className="availability"><i /> Open to opportunities</span></p><h1>{portfolio.intro}</h1><p className="hero-bio">{portfolio.bio}</p><div className="hero-actions"><a className="button-primary" href="#projects">Explore my work <ArrowUpRight size={16} /></a><a className="text-link" href={`mailto:${portfolio.email}`}>Send an email <Mail size={15} /></a></div></div><div className="hero-aside"><div className="signal-mark"><span>DATA</span><div className="signal-lines">{Array.from({ length: 7 }).map((_, i) => <i key={i} style={{ width: `${40 + i * 9}%` }} />)}</div><span>ENGINEERING</span></div><p>{portfolio.location}<br />Focused on the systems behind the insight.</p></div></section>

      <section id="projects" className="section-wrap content-section"><div className="section-heading"><SectionLabel>Selected work</SectionLabel><h2>Projects that make data useful.</h2><p>Hands-on work across ingestion, transformation, orchestration, and the habits that keep data dependable.</p></div><div className="projects-grid">{portfolio.projects.map((project, index) => <ProjectCard key={`${project.title}-${index}`} project={project} index={index} />)}</div></section>

      <section id="approach" className="section-wrap approach-section"><div className="approach-intro"><SectionLabel>Working approach</SectionLabel><h2>Build for clarity.<br /><em>Operate with care.</em></h2></div><div className="approach-list"><div><span>01</span><div><h3>Understand the shape</h3><p>Start with the question, the source, and the people who need the result. Good systems begin with context.</p></div></div><div><span>02</span><div><h3>Make the flow visible</h3><p>Model transformations deliberately and document the decisions that make a pipeline trustworthy.</p></div></div><div><span>03</span><div><h3>Leave it better</h3><p>Add tests, observability, and simple runbooks so the next person can operate what you built.</p></div></div></div></section>

      <section className="section-wrap toolkit-section"><div><SectionLabel>Toolkit</SectionLabel><h2>Tools I use to<br />solve problems.</h2></div><div className="skills-grid">{portfolio.skills.map(([heading, ...items]) => <div key={heading}><h3>{heading}</h3>{items.map((item) => <p key={item}>{item}<Check size={14} /></p>)}</div>)}</div></section>

      <section className="section-wrap credentials-section"><div><SectionLabel>Learning in public</SectionLabel><h2>Always building<br />the foundation.</h2></div><div className="credentials-list">{portfolio.certifications.map((item, i) => <div key={`${item}-${i}`}><span>0{i + 1}</span><p>{item}</p><span className="placeholder-note">Add details</span></div>)}</div></section>

      <section id="contact" className="section-wrap contact-section"><SectionLabel>Contact</SectionLabel><div className="contact-content"><h2>Have a data problem<br />worth exploring?</h2><a className="button-primary" href={`mailto:${portfolio.email}`}>Start a conversation <ArrowUpRight size={16} /></a><p>Whether you&apos;re hiring, collaborating, or just comparing notes, I&apos;d be glad to hear from you.</p></div><div className="contact-details"><button onClick={copyEmail} aria-label="Copy email address">{copied ? <Check size={15} /> : <Mail size={15} />}{copied ? 'Copied' : portfolio.email}</button><a href="#">LinkedIn <ArrowUpRight size={14} /></a><a href="#">GitHub <ArrowUpRight size={14} /></a></div></section>
      <footer className="site-footer"><span>© 2026 {portfolio.name}</span><span>Designed &amp; built with intention.</span><a href="#about">Back to top ↑</a></footer>
    </main>
  )
}
