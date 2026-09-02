'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, Mail, Menu, Pencil, X } from 'lucide-react'

const portfolio = {
  name: 'Mohamed Eid',
  role: 'Data Engineer | Data Analyst',
  intro: 'Building data pipelines, analyzing data, and turning raw information into meaningful insights.',
  email: 'eidm73354@gmail.com',
  linkedin: 'http://www.linkedin.com/in/mohammed-eid-82193a304',
  github: 'https://github.com/Mohamed-Eid-Developer',
  projects: [
    { title: 'Titanic Survival Prediction & Data Analysis', type: 'DATA ANALYSIS · MACHINE LEARNING', description: 'An end-to-end data analysis project exploring the Titanic dataset. Performed EDA and data cleaning using Pandas, and uncovered key survival factors using Seaborn and Scikit-Learn.', stack: ['Python', 'Pandas', 'Seaborn', 'Scikit-Learn'], link: 'https://github.com/Mohamed-Eid-Developer/Titanic-Data-Analysis', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/survival_gender-C6G6CQGk9YgBzIvsqeFDWEBfNSjXm7.png' },
    { title: 'Power BI Analysis & Performance Report', type: 'BUSINESS INTELLIGENCE · ANALYTICS', description: 'A technical Power BI report focused on modeling performance data, preparing analysis-ready tables, and presenting business-facing findings through clear dashboards.', stack: ['Power BI', 'DAX', 'SQL Server'], link: 'https://github.com/Mohamed-Eid-Developer/Analysis-Performance', image: '/images/power-bi-analysis.png' },
    { title: 'AI Voice Assistant Project', type: 'PYTHON · ARTIFICIAL INTELLIGENCE', description: 'An intelligent voice assistant built using Python, OpenAI API, and conversational AI patterns. It listens for spoken commands and turns them into useful actions through a simple, approachable interface.', stack: ['Python', 'OpenAI', 'SpeechRecognition'], link: 'https://github.com/Mohamed-Eid-Developer/AI-Voice-Assistant', image: '/images/ai-assistant.png' },
    { title: 'Ironman Face', type: 'PYTHON · CREATIVE CODING', description: 'A creative Python drawing project that uses the turtle graphics library to render a layered Ironman-inspired face with structured geometry and a bold crimson-and-gold palette. It highlights programmatic drawing, reusable functions, and visual experimentation.', stack: ['Python', 'Turtle Graphics', 'Creative Coding'], link: 'https://github.com/Mohamed-Eid-Developer/Ironman-Face', image: '/images/ironman-face.png' },
    { title: 'University Course Management System', type: 'SOFTWARE · OBJECT-ORIENTED PROGRAMMING', description: 'A university course management system for handling students, courses, and related operations using object-oriented programming principles.', stack: ['Java', 'OOP', 'Systems Design'], link: 'https://github.com/Mohamed-Eid-Developer/University-Course-Management-System', image: '/images/university-management.png' },
  ],
  skills: [
    { name: 'Python (Programming Language)', category: 'Tools & Technology', group: 'Programming & Tools', source: 'Mind Luster', mark: 'PY', icon: 'https://api.iconify.design/logos:python.svg', proficiency: 90 },
    { name: 'SQL Server', category: 'Tools & Technology', group: 'Programming & Tools', source: 'ITI', mark: 'SQL', icon: 'https://api.iconify.design/simple-icons:microsoftsqlserver.svg?color=%23a6b4c7', proficiency: 88 },
    { name: 'DAX', category: 'Tools & Technology', group: 'Programming & Tools', source: 'ITI', mark: 'DAX', icon: 'https://api.iconify.design/simple-icons:powerbi.svg?color=%23f2c811', proficiency: 74 },
    { name: 'Power BI', category: 'Tools & Technology', group: 'Programming & Tools', source: 'ITI', mark: 'PBI', icon: 'https://api.iconify.design/simple-icons:powerbi.svg?color=%23f2c811', proficiency: 82 },
    { name: 'Microsoft Excel', category: 'Tools & Technology', group: 'Programming & Tools', source: 'ITI', mark: 'X', icon: 'https://api.iconify.design/simple-icons:microsoftexcel.svg?color=%23217c4b', proficiency: 85 },
    { name: 'Tableau', category: 'Tools & Technology', group: 'Programming & Tools', source: 'ITI', mark: 'T', icon: 'https://api.iconify.design/logos:tableau-icon.svg', proficiency: 70 },
    { name: 'Microsoft Azure', category: 'Tools & Technology', group: 'Data Engineering', source: 'Microsoft', mark: 'AZ', icon: 'https://api.iconify.design/logos:microsoft-azure.svg', proficiency: 65 },
    { name: 'Data Modeling', category: 'Industry Knowledge', group: 'Data Engineering', source: 'ITI', mark: 'DB', icon: 'https://api.iconify.design/mdi:database-cog.svg?color=%236fa8dc', proficiency: 68 },
    { name: 'Data Preparation', category: 'Industry Knowledge', group: 'Data Engineering', source: 'ITI', mark: 'ETL', icon: 'https://api.iconify.design/mdi:database-sync.svg?color=%236fa8dc', proficiency: 66 },
    { name: 'Data Cleaning', category: 'Industry Knowledge', group: 'Data Engineering', source: 'ITI', mark: 'QC', icon: 'https://api.iconify.design/mdi:broom.svg?color=%236fa8dc', proficiency: 72 },
    { name: 'Statistics', category: 'Industry Knowledge', group: 'Foundational Concepts', source: 'ITI', mark: 'Σ', icon: 'https://api.iconify.design/mdi:chart-bell-curve.svg?color=%236fa8dc', proficiency: 71 },
    { name: 'Business Intelligence (BI)', category: 'Industry Knowledge', group: 'Foundational Concepts', source: 'ITI', mark: 'BIZ', icon: 'https://api.iconify.design/simple-icons:powerbi.svg?color=%23f2c811', proficiency: 76 },
    { name: 'Business', category: 'Industry Knowledge', group: 'Foundational Concepts', source: 'Alexandria University', mark: 'AU', icon: 'https://api.iconify.design/mdi:briefcase-outline.svg?color=%236fa8dc', proficiency: 64 },
  ],
  certifications: [
    { title: 'Freelancing Basics', organization: 'ITI Platform / Mahara-Tech', date: '24/08/26', image: '/certificates/freelancing-basics.png' },
    { title: 'AZ-104: Prerequisites for Azure administrators', organization: 'Microsoft', date: 'August 19, 2026', image: '/certificates/azure-administrators.png' },
    { title: 'AI Fundamentals', organization: 'Google · Coursera', date: 'Aug 19, 2026', image: '/certificates/ai-fundamentals.png' },
    { title: 'Digital Safety and Security Awareness', organization: 'Cisco Networking Academy', date: '24 Aug 2026', image: '/certificates/digital-safety.png' },
    { title: 'Python programming language', organization: 'Mind Luster', date: '2026-08-23', credentialId: '0c046a0c', image: '/certificates/python-programming.jpg' },
  ],
}

const navItems = ['About', 'Skills', 'Projects', 'Experience', 'Education', 'Certifications', 'Contact']

function SectionLabel({ children }: { children: React.ReactNode }) { return <p className="section-label"><span className="label-line" />{children}</p> }

function ProjectCard({ project, index }: { project: typeof portfolio.projects[number]; index: number }) {
  return <article className={`project-card group ${index === 1 ? 'power-bi-project' : ''}`}><div className="project-topline"><span>{String(index + 1).padStart(2, '0')}</span><span>Repository project</span></div><div className="project-visual"><img src={project.image} alt={`${project.title} preview`} /></div><div className="project-copy"><p className="eyebrow">{project.type}</p><h3>{project.title}</h3><p>{project.description}</p><div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="project-actions"><a className="project-action primary" href={project.link} target="_blank" rel="noreferrer">View Code <ArrowUpRight size={14} /></a></div></div></article>
}

const workflowDetails = [
  { title: 'Data Sources', summary: 'Collect reliable inputs before the pipeline begins.', tools: ['CSV and Excel files', 'SQL Server', 'APIs and operational systems'], example: 'A sales export is profiled for column names, missing values, duplicates, and date formats before it enters the pipeline.', code: "source = pd.read_csv('sales.csv')\nsource.info()\nsource = source.drop_duplicates()" },
  { title: 'ETL / Data Processing', summary: 'Clean, transform, and validate data for downstream use.', tools: ['Python + Pandas', 'SQL transformations', 'Data quality checks'], example: 'Orders are standardized, null customer IDs are handled, and business-ready metrics are calculated before loading.', code: "orders['order_date'] = pd.to_datetime(orders['order_date'])\norders['revenue'] = orders['quantity'] * orders['unit_price']\nclean_orders = orders.dropna(subset=['customer_id'])" },
  { title: 'Data Warehouse', summary: 'Model trusted data into a structure built for repeatable analysis.', tools: ['Star schema', 'Fact and dimension tables', 'SQL Server warehouse'], example: 'A fact_sales table connects to dim_customer, dim_product, and dim_date to keep reporting consistent and fast.', code: "SELECT d.month_name, SUM(f.revenue) AS revenue\nFROM fact_sales f\nJOIN dim_date d ON d.date_key = f.date_key\nGROUP BY d.month_name;" },
  { title: 'Analytics → Dashboard', summary: 'Turn prepared data into clear decisions and business insight.', tools: ['Power BI', 'DAX measures', 'Interactive dashboards'], example: 'A stakeholder can filter revenue by region, category, or time period and quickly see the performance trend.', code: "Total Revenue = SUM(FactSales[Revenue])\nYoY Growth = DIVIDE([Total Revenue] - [Prior Year], [Prior Year])" },
]

function SkillsSection() {
  const [filter, setFilter] = useState('All')
  const filters = ['All', 'Industry Knowledge', 'Tools & Technology']
  const visibleSkills = portfolio.skills.filter((skill) => filter === 'All' || skill.category === filter)
  return <section id="skills" className="section-wrap skills-section"><div className="skills-mobile-header"><button aria-label="Back to About" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>←</button><h2>Skills</h2><div className="skills-actions"><button aria-label="Search skills">⌕</button><button aria-label="Add skill">+</button></div></div><div className="section-heading skills-desktop-heading"><SectionLabel>Skills &amp; tools</SectionLabel><h2>Growing a practical<br />technical toolkit.</h2><p>Essential skills across data engineering, analytics, and business systems.</p></div><div className="skills-tabs" role="tablist" aria-label="Skill categories">{filters.map((item) => <button key={item} role="tab" aria-selected={filter === item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>{item}</button>)}</div><div className="curated-skills-list">{visibleSkills.map((skill) => <div className="curated-skill" key={skill.name}><span className={`skill-mark ${skill.mark.toLowerCase()} ${skill.icon?.includes('simple-icons') ? 'simple-logo' : ''}`}>{skill.mark}</span><div className="skill-info"><div className="skill-heading"><strong>{skill.name}</strong><span>{skill.proficiency}%</span></div><small>{skill.source} · {skill.group}</small><div className="skill-progress" role="progressbar" aria-label={`${skill.name} proficiency`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={skill.proficiency}><span style={{ width: `${skill.proficiency}%` }} /></div></div><button aria-label={`Edit ${skill.name}`}><Pencil size={15} /></button></div>)}</div></section>
}

function WorkflowSection() {
  const [selected, setSelected] = useState<number | null>(null)
  const detail = selected === null ? null : workflowDetails[selected]
  return <section id="experience" className="section-wrap approach-section"><div className="approach-intro"><SectionLabel>Data Engineering Workflow</SectionLabel><h2>From source<br /><em>to insight.</em></h2></div><div className="workflow-list">{workflowDetails.map((step, index) => <button className="workflow-card" key={step.title} onClick={() => setSelected(index)} aria-haspopup="dialog"><span className="workflow-index">{String(index + 1).padStart(2, '0')}</span><span className="workflow-card-copy"><strong>{step.title}</strong><span>{step.summary}</span></span><ArrowUpRight className="workflow-arrow" size={17} /></button>)}</div>{detail && <div className="workflow-modal" role="dialog" aria-modal="true" aria-labelledby="workflow-modal-title" onClick={() => setSelected(null)}><div className="workflow-modal-inner" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)} aria-label="Close workflow details"><X size={18} /></button><p className="eyebrow">Pipeline stage · {String(selected + 1).padStart(2, '0')}</p><h3 id="workflow-modal-title">{detail.title}</h3><p className="workflow-modal-summary">{detail.summary}</p><div className="workflow-detail-grid"><div><span className="detail-label">Tools &amp; techniques</span><ul>{detail.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul></div><div><span className="detail-label">Real example</span><p>{detail.example}</p></div></div><div><span className="detail-label">Example snippet</span><pre><code>{detail.code}</code></pre></div></div></div>}</section>
}

function CertificateGallery() {
  const [selected, setSelected] = useState<typeof portfolio.certifications[number] | null>(null)
  return <>
    <div className="certificate-grid">{portfolio.certifications.map((certificate) => <article className="certificate-card" key={certificate.title}>
      <button className="certificate-preview" onClick={() => setSelected(certificate)} aria-label={`View ${certificate.title}`}><img src={certificate.image} alt={`${certificate.title} certificate`} /></button>
      <div className="certificate-copy"><p className="eyebrow">{certificate.organization}</p><h3>{certificate.title}</h3>{certificate.date && <p className="certificate-meta">{certificate.date}</p>}{certificate.credentialId && <p className="certificate-meta">Credential ID: {certificate.credentialId}</p>}<button className="text-link" onClick={() => setSelected(certificate)}>View Certificate <ArrowUpRight size={14} /></button></div>
    </article>)}</div>
    {selected && <div className="certificate-modal" role="dialog" aria-modal="true" aria-label={`${selected.title} certificate`} onClick={() => setSelected(null)}><div className="certificate-modal-inner" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)} aria-label="Close certificate">×</button><img src={selected.image} alt={`${selected.title} certificate full view`} /><div><p className="eyebrow">{selected.organization}</p><h3>{selected.title}</h3></div></div></div>}
  </>
}

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('About')
  const [copied, setCopied] = useState(false)
  useEffect(() => { const sections = navItems.map((item) => document.getElementById(item.toLowerCase())); const observer = new IntersectionObserver((entries) => { const visible = entries.find((entry) => entry.isIntersecting); if (visible) setActive(visible.target.id.charAt(0).toUpperCase() + visible.target.id.slice(1)) }, { rootMargin: '-30% 0px -55% 0px' }); sections.forEach((section) => section && observer.observe(section)); return () => observer.disconnect() }, [])
  const copyEmail = async () => { await navigator.clipboard?.writeText(portfolio.email); setCopied(true); setTimeout(() => setCopied(false), 1800) }
  return <main>
    <header className="site-header"><a className="wordmark" href="#about" aria-label="Back to top"><span className="wordmark-mark">∕</span>{portfolio.name}</a><nav className="desktop-nav" aria-label="Main navigation">{navItems.map((item) => <a key={item} className={active === item ? 'active' : ''} href={`#${item.toLowerCase()}`}>{item}</a>)}</nav><div className="header-social"><a href={portfolio.github} target="_blank" rel="noreferrer" aria-label="GitHub">GH</a><a href={portfolio.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">IN</a><a className="header-contact" href="#contact">Let&apos;s connect <ArrowUpRight size={15} /></a></div><button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button></header>
    {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">{navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}<ArrowUpRight size={16} /></a>)}<a href={portfolio.github} target="_blank" rel="noreferrer">GitHub<ArrowUpRight size={16} /></a></nav>}

    <section id="about" className="hero section-wrap"><div className="hero-copy"><p className="eyebrow">MIS student <span className="availability"><i /> Open to internships &amp; junior opportunities</span></p><h1>{portfolio.role}</h1><p className="hero-bio">{portfolio.intro}</p><div className="hero-actions"><a className="button-primary" href="#projects">View My Projects <ArrowUpRight size={16} /></a><a className="text-link" href="/Mohamed-Eid-CV.pdf" download>Download CV <ArrowUpRight size={15} /></a><a className="text-link" href={portfolio.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a><a className="text-link" href={portfolio.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} /></a></div></div><div className="hero-aside hero-photo"><img src="/images/mohamed-eid-hero.png" alt="Mohamed Eid in a suit surrounded by data technology references" /></div></section>

    <section className="section-wrap content-section"><div className="section-heading"><SectionLabel>About me</SectionLabel><h2>Building the foundation<br />behind useful data.</h2><p>I&apos;m an MIS student building a strong foundation in Data Analysis and moving toward Data Engineering through practical projects and continuous learning.</p></div></section><SkillsSection />
    <section id="projects" className="section-wrap content-section"><div className="section-heading"><SectionLabel>Selected work</SectionLabel><h2>Projects that make data useful.</h2><p>Practical work across analysis, databases, programming, and data tools.</p></div><div className="projects-grid">{portfolio.projects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}</div></section>
    <WorkflowSection />
    
    <section id="education" className="section-wrap credentials-section"><div><SectionLabel>Education</SectionLabel><h2>Learning the systems<br />behind the business.</h2></div><div className="education-copy"><h3>Bachelor in Management Information Systems (MIS)</h3><p>Focusing on database management, systems analysis, and enterprise data architecture. Building the bridge between business needs and technical data solutions.</p><span>Current student · Building toward data-focused opportunities</span></div></section>
    <section id="certifications" className="section-wrap credentials-section"><div><SectionLabel>Certifications</SectionLabel><h2>Learning in public<br />and staying curious.</h2></div><CertificateGallery /></section>
    <section className="section-wrap activity-section"><SectionLabel>Experience &amp; Activities</SectionLabel><h2>Opportunities I&apos;m<br />working toward.</h2><div className="activity-row"><div><strong>Hackathons &amp; technical events</strong><p>Targeting upcoming AI and Data hackathons to build real-world pipelines under pressure.</p><span>Upcoming</span></div><div><strong>Training programs &amp; competitions</strong><p>Advanced Apache Airflow and Cloud Data Warehousing certifications/bootcamps.</p><span>In Progress</span></div><div><strong>Relevant experience</strong><p>Looking for Junior Data Engineer or ETL Developer intern roles.</p><span>Actively Seeking</span></div></div></section>
    <section id="contact" className="section-wrap contact-section"><SectionLabel>Contact</SectionLabel><div className="contact-content"><h2>Let&apos;s connect on<br />something useful.</h2><a className="button-primary" href={`mailto:${portfolio.email}`}>Send an email <Mail size={16} /></a><p>Open to internship, junior, and learning opportunities in data.</p></div><div className="contact-details"><button onClick={copyEmail} aria-label="Copy email address">{copied ? <Check size={15} /> : <Mail size={15} />}{copied ? 'Copied' : portfolio.email}</button><a href={portfolio.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a><a href={portfolio.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a></div></section>
    <footer className="site-footer"><span>© 2026 {portfolio.name}</span><span>Designed &amp; built with intention.</span><a href="#about">Back to top ↑</a></footer>
  </main>
}
