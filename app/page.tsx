'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, Mail, Menu, Pencil, X } from 'lucide-react'
import { DataPipelineVisual } from '@/components/data-pipeline/data-pipeline-visual'

const portfolio = {
  name: 'Mohamed Eid',
  role: 'Data Engineer | Data Analyst',
  intro: 'Building data pipelines, analyzing data, and turning raw information into meaningful insights.',
  email: 'eidm73354@gmail.com',
  linkedin: 'http://www.linkedin.com/in/mohammed-eid-82193a304',
  github: 'https://github.com/Mohamed-Eid-Developer',
  projects: [
    { title: 'Titanic Survival Prediction & Data Analysis', type: 'DATA ANALYSIS · MACHINE LEARNING', description: 'An end-to-end data analysis project exploring the Titanic dataset. Performed EDA and data cleaning using Pandas, and uncovered key survival factors using Seaborn and Scikit-Learn.', descriptionAr: 'مشروع متكامل لتحليل البيانات يستكشف مجموعة بيانات تيتانيك. تم تنفيذ التحليل الاستكشافي وتنظيف البيانات باستخدام Pandas، مع تحديد أهم عوامل البقاء باستخدام Seaborn وScikit-Learn.', stack: ['Python', 'Pandas', 'Seaborn', 'Scikit-Learn'], link: 'https://github.com/Mohamed-Eid-Developer/Titanic-Data-Analysis', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/survival_gender-C6G6CQGk9YgBzIvsqeFDWEBfNSjXm7.png', problem: 'Understand which factors are associated with survival in the Titanic dataset.', solution: 'Explore, clean, and analyze the dataset to surface survival patterns.', process: 'EDA, data cleaning, and visualization with Pandas and Seaborn.', outcome: 'Practiced turning a raw dataset into evidence-backed findings.' },
    { title: 'Power BI Analysis & Performance Report', type: 'BUSINESS INTELLIGENCE · ANALYTICS', description: 'A technical Power BI report focused on modeling performance data, preparing analysis-ready tables, and presenting business-facing findings through clear dashboards.', descriptionAr: 'تقرير تقني باستخدام Power BI يركز على نمذجة بيانات الأداء، وتجهيز جداول جاهزة للتحليل، وعرض النتائج الموجهة للأعمال من خلال لوحات معلومات واضحة.', stack: ['Power BI', 'DAX', 'SQL Server'], link: 'https://github.com/Mohamed-Eid-Developer/Analysis-Performance', image: '/images/power-bi-analysis.png', problem: 'Present performance data in a clear, business-facing report.', solution: 'Model performance data into analysis-ready tables and dashboards.', process: 'Data modeling, table preparation, and dashboard presentation with Power BI, DAX, and SQL Server.', outcome: 'Practiced communicating analytical findings through a structured BI report.' },
    { title: 'AI Voice Assistant Project', type: 'PYTHON · ARTIFICIAL INTELLIGENCE', description: 'An intelligent voice assistant built using Python, OpenAI API, and conversational AI patterns. It listens for spoken commands and turns them into useful actions through a simple, approachable interface.', descriptionAr: 'مساعد صوتي ذكي مبني باستخدام Python وOpenAI API وأنماط الذكاء الاصطناعي الحواري. يستمع إلى الأوامر الصوتية ويحوّلها إلى إجراءات مفيدة من خلال واجهة بسيطة وسهلة الاستخدام.', stack: ['Python', 'OpenAI', 'SpeechRecognition'], link: 'https://github.com/Mohamed-Eid-Developer/AI-Voice-Assistant', image: '/images/ai-assistant.png', problem: 'Make spoken commands easier to turn into useful actions.', solution: 'Build a Python voice assistant using conversational AI patterns.', process: 'Speech input, OpenAI API interaction, and action handling in a simple interface.', outcome: 'Practiced connecting voice interaction with an AI-powered application.' },
    { title: 'Ironman Face', type: 'PYTHON · CREATIVE CODING', description: 'A creative Python drawing project that uses the turtle graphics library to render a layered Ironman-inspired face with structured geometry and a bold crimson-and-gold palette. It highlights programmatic drawing, reusable functions, and visual experimentation.', descriptionAr: 'مشروع إبداعي للرسم باستخدام Python ومكتبة turtle لرسم وجه مستوحى من آيرون مان بطبقات وهندسة منظمة وألوان قرمزية وذهبية مميزة. يبرز المشروع الرسم البرمجي والدوال القابلة لإعادة الاستخدام والتجريب البصري.', stack: ['Python', 'Turtle Graphics', 'Creative Coding'], link: 'https://github.com/Mohamed-Eid-Developer/Ironman-Face', image: '/images/ironman-face.png', problem: 'Explore how structured code can produce a layered visual composition.', solution: 'Create an Ironman-inspired face through programmatic drawing.', process: 'Reusable Python functions and Turtle Graphics geometry.', outcome: 'Strengthened programmatic drawing and visual experimentation skills.' },
    { title: 'University Course Management System', type: 'SOFTWARE · OBJECT-ORIENTED PROGRAMMING', description: 'A university course management system for handling students, courses, and related operations using object-oriented programming principles.', descriptionAr: 'نظام جامعي لإدارة المقررات يتولى تنظيم الطلاب والمقررات والعمليات المرتبطة بها باستخدام مبادئ البرمجة كائنية التوجه.', stack: ['Java', 'OOP', 'Systems Design'], link: 'https://github.com/Mohamed-Eid-Developer/University-Course-Management-System', image: '/images/university-management.png', problem: 'Organize students, courses, and related university operations.', solution: 'Model course management operations using object-oriented programming.', process: 'Java classes and object-oriented design for the university domain.', outcome: 'Practiced structuring a software system around related entities and operations.' },
  ],
  skills: [
    { name: 'Python (Programming Language)', category: 'Tools & Technology', group: 'Programming & Tools', source: 'Mind Luster', mark: 'PY', icon: '/skill-icons/python.svg', proficiency: 90 },
    { name: 'SQL Server', category: 'Tools & Technology', group: 'Programming & Tools', source: 'ITI', mark: 'SQL', icon: '/skill-icons/sql-server.svg', proficiency: 88 },
    { name: 'Docker', category: 'Tools & Technology', group: 'Data Engineering', source: 'Docker', mark: 'DK', icon: '/skill-icons/docker.svg', proficiency: 62 },
    { name: 'Power BI', category: 'Tools & Technology', group: 'Programming & Tools', source: 'ITI', mark: 'PBI', icon: '/skill-icons/power-bi.svg', proficiency: 82 },
    { name: 'Apache Hadoop', category: 'Tools & Technology', group: 'Data Engineering', source: 'Apache Software Foundation', mark: 'HD', icon: '/skill-icons/apache-hadoop.svg', proficiency: 62 },
    { name: 'Tableau', category: 'Tools & Technology', group: 'Programming & Tools', source: 'ITI', mark: 'T', icon: '/skill-icons/tableau.svg', proficiency: 70 },
    { name: 'Microsoft Azure', category: 'Tools & Technology', group: 'Data Engineering', source: 'Microsoft', mark: 'AZ', icon: '/skill-icons/azure.svg', proficiency: 65 },
    { name: 'Data Modeling', category: 'Industry Knowledge', group: 'Data Engineering', source: 'ITI', mark: 'DB', icon: '/skill-icons/data-modeling.svg', proficiency: 68 },
    { name: 'Data Preparation', category: 'Industry Knowledge', group: 'Data Engineering', source: 'ITI', mark: 'ETL', icon: '/skill-icons/data-preparation.svg', proficiency: 66 },
    { name: 'Data Cleaning', category: 'Industry Knowledge', group: 'Data Engineering', source: 'ITI', mark: 'QC', icon: '/skill-icons/data-cleaning.svg', proficiency: 72 },
    { name: 'Statistics', category: 'Industry Knowledge', group: 'Foundational Concepts', source: 'ITI', mark: 'Σ', icon: '/skill-icons/statistics.svg', proficiency: 71 },
    { name: 'Business Intelligence (BI)', category: 'Industry Knowledge', group: 'Foundational Concepts', source: 'ITI', mark: 'BIZ', icon: '/skill-icons/business-intelligence.svg', proficiency: 76 },
    { name: 'Business', category: 'Industry Knowledge', group: 'Foundational Concepts', source: 'Alexandria University', mark: 'AU', icon: '/skill-icons/business.svg', proficiency: 64 },
  ],
  certifications: [
    { title: 'Freelancing Basics', organization: 'ITI Platform / Mahara-Tech', date: '24/08/26', image: '/certificates/freelancing-basics.png' },
    { title: 'AZ-104: Prerequisites for Azure administrators', organization: 'Microsoft', date: 'August 19, 2026', image: '/certificates/azure-administrators.png' },
    { title: 'AI Fundamentals', organization: 'Google · Coursera', date: 'Aug 19, 2026', image: '/certificates/ai-fundamentals.png' },
    { title: 'Digital Safety and Security Awareness', organization: 'Cisco Networking Academy', date: '24 Aug 2026', image: '/certificates/digital-safety.png' },
    { title: 'Python programming language', organization: 'Mind Luster', date: '2026-08-23', credentialId: '0c046a0c', image: '/certificates/python-programming.jpg' },
  ],
}

const translations = {
  en: { nav: ['About', 'Skills', 'Projects', 'Experience', 'Education', 'Certifications', 'Contact'], language: 'العر��ية', role: 'Data Engineer | Data Analyst', intro: 'Building data pipelines, analyzing data, and turning raw information into meaningful insights.', aboutLabel: 'About me', aboutTitle: 'Building the foundation', aboutTitle2: 'behind useful data.', aboutText: "I'm an MIS student building my path toward Data Engineering and Data Analysis. I enjoy working with data, learning new technologies, and turning what I learn into practical projects. I'm currently looking for internships, training, and junior opportunities where I can gain real-world experience, learn from experienced teams, contribute to meaningful work, and continue developing my skills.", projectsLabel: 'Selected work', projectsTitle: 'Projects that make data useful.', projectsText: 'Practical work across analysis, databases, programming, and data tools.', workflowLabel: 'Data Engineering Workflow', workflowTitle: 'From source', workflowTitle2: 'to insight.', educationLabel: 'Education', certificationsLabel: 'Certifications', activitiesLabel: 'Experience, training & participation', contactLabel: 'Contact', contactTitle: "Let's connect on", contactTitle2: 'something useful.', viewProjects: 'View My Projects', download: 'Download CV', connect: "Let's connect", viewCode: 'View Code', currentStudent: 'Current student · Building toward data-focused opportunities', open: 'Open to internships & junior opportunities' },

  enExtras: { workflowLabel: 'Data Engineering Workflow', workflowDescription: 'A visual representation of the process I am currently learning and applying through practical projects.', workflowTitle: 'From source', workflowTitle2: 'to insight.', skillsTitle: 'Growing a practical technical toolkit.', skillsText: 'Essential skills across data engineering, analytics, and business systems.', skillFilters: ['All', 'Industry Knowledge', 'Tools & Technology'], workflowSteps: ['Data Sources', 'ETL / Data Processing', 'Data Warehouse', 'Analytics → Dashboard'], workflowSummary: ['Collect reliable inputs before the pipeline begins.', 'Clean, transform, and validate data for downstream use.', 'Model trusted data into a structure built for repeatable analysis.', 'Turn prepared data into clear decisions and business insight.'], educationTitle: 'Learning the systems behind the business.', educationDegree: 'Bachelor in Management Information Systems (MIS)', educationText: 'Focusing on database management, systems analysis, and enterprise data architecture. Building the bridge between business needs and technical data solutions.', certificatesTitle: 'Learning in public and staying curious.', activitiesTitle: 'Experience, training & participation.', activities: ['Data Analysis Training — ITI', 'NASA Space Apps Challenge', 'CIB Training'], activityText: ['Joined an ITI Data Analysis training track, where I learned and practiced technical Data Analysis skills, worked on practical projects, and applied concepts through hands-on work.', 'Accepted to participate in the NASA Space Apps Challenge 2026. The hackathon will take place on October 14–15, 2026.', 'Completed a training program at CIB that provided practical exposure to banking and professional skills, including management, communication, teamwork, and workplace fundamentals.'], statuses: ['Training & Practical Learning', 'Accepted Participant · Upcoming', 'Completed'], contactText: 'Open to internship, junior, and learning opportunities in data.', sendEmail: 'Send an email', copied: 'Copied', footer: 'Designed & built with intention.', backTop: 'Back to top ↑' },
  arExtras: { workflowLabel: 'مسار هندسة البيانات', workflowDescription: 'تمثيل بصري للعملية التي أتعلمها وأطبقها حاليًا من خلال المشاريع العملية.', workflowTitle: 'من المصدر', workflowTitle2: 'إلى الرؤية.', workflowSteps: ['مصادر البيانات', 'المعالجة والتحويل', 'مستودع البيانات', 'التحليلات ← لوحة المعلومات'], workflowSummary: ['جمع مدخلات موثوقة قبل بدء مسار البيانات.', 'تنظيف البيانات وتحويلها والتحقق منها للاستخدام اللاحق.', 'نمذجة البيانات الموثوقة لتحليلات قابلة للتكرار.', 'تحويل البيانات المجهزة إلى قرارات ورؤى واضحة.'], skillsTitle: 'أطوّر مجموعة أدوات تقنية عملية.', skillsText: 'مهارات أساسية في هندسة البيانات والتحليلات ونظم الأعمال.', skillFilters: ['الكل', 'معرفة المجال', 'الأدوات والتقنيات'], educationTitle: 'أتعلم الأنظمة خلف الأعمال.', educationDegree: 'بكالوريوس نظم المعلومات الإدارية (MIS)', educationText: 'أركز على إدارة قواعد البيانات وتحليل الأنظمة وهندسة بيانات المؤسسات. أبني الجسر بين احتياجات الأعمال والحلول التقنية للبيانات.', certificatesTitle: 'أتعلم علنًا وأحافظ على فضولي.', activitiesTitle: 'الخبرة والتدريب والمشاركة.', activities: ['تدريب تحليل البيانات — ITI', 'هاكاثون NASA Space Apps', 'تدريب CIB'], activityText: ['انضممت إلى مسار تدريب تحليل البيانات في ITI، حيث تعلمت ومارست مهارات تقنية مرتبطة بتحليل البيانات، وعملت على مشاريع عملية، وطبقت المفاهيم من خلال العمل التطبيقي.', 'تم قبولي للمشاركة في هاكاثون NASA Space Apps لعام 2026. سيُقام الهاكاثون في 14 و15 أكتوبر 2026.', 'أكملت برنامجًا تدريبيًا في CIB أتاح لي خبرة عملية في المهارات المصرفية والمهنية، بما في ذلك الإدارة والتواصل والعمل الجماعي وأساسيات بيئة العمل.'], statuses: ['تدريب وتعلم عملي', 'مشارك مقبول · قادم', 'مكتمل'], contactText: 'متاح لفرص التدريب وال��مل المبتدئ والتعلم في مجال البيانات.', sendEmail: 'إرسال بريد إلكتروني', copied: 'تم النسخ', footer: 'صُمم وبُني بعناية.', backTop: 'العودة إلى الأعلى ↑' },
  ar: { nav: ['نبذة', 'المهارات', 'المشاريع', 'الخبرة', 'التعليم', 'الشهادات', '����واصل'], language: 'English', role: 'مهندس بيانات | محلل بيانات', intro: 'أبني مسارات البيانات، وأحلل المعلومات، وأحوّل البيانات ال��ام إلى رؤى مفيدة.', aboutLabel: 'نبذة عني', aboutTitle: 'أبني الأساس', aboutTitle2: 'خلف البيانات المفيدة.', aboutText: 'أنا طالب نظم معلومات إدارية أبني مساري نحو هندسة البيانات وتحليل البيانات. أستمتع بالعم�� مع البيانات وتعلم التقنيات الجديدة وتحويل ما أتعلمه إلى مشاريع عملية. أبحث حاليًا عن فرص تدريب وتدريب عملي وفرص مبتدئة لاكتساب خبرة واقعية والتعلم من الفرق ذات الخبرة والمساهمة في أعمال مفيدة والاستمرار في تطوير مهاراتي.', projectsLabel: 'أعمال مختارة', projectsTitle: 'مشاريع تجعل البيانات مفيدة.', projectsText: 'أعمال عملية في التحليل وقواعد البيانات والبرمجة وأدوات البيانات.', workflowLabel: 'مسار هندسة البيانات', workflowTitle: 'من المصدر', workflowTitle2: 'إلى الرؤية.', educationLabel: 'التعليم', certificationsLabel: '��لشهادات', activitiesLabel: 'التدريب والمشاركة والفرص', contactLabel: 'تواصل', contactTitle: 'لنتواصل حول', contactTitle2: 'شيء مفيد.', viewProjects: 'شاهد مشاريعي', download: 'تحميل السيرة الذاتية', connect: 'لنتواصل', viewCode: 'عرض الكود', currentStudent: 'طالب حالي · أستعد لفرص في مجال البيانات', open: 'متاح للتدريب والفرص المبتدئة', skillsTitle: 'أطوّر مجموعة أدوات تقنية عملية.', skillsText: 'مهارات أساسية في هندسة البيانات والتحليلات ونظم الأعمال.', skillFilters: ['الكل', 'معرفة المجال', 'الأدوات والتقنيات'], workflowSteps: ['مصادر البيانات', 'المعالجة والتحويل', 'مستودع البيانات', 'التحليلات ← لوحة المعلومات'], workflowSummary: ['جمع مدخلات موثوقة قبل بدء مسار البيانات.', 'تنظيف البيانات وتحويلها والتحقق منها للاستخدام اللاحق.', 'نمذجة البيانات الموثوقة لتحليلات قابل���� للتكرار.', 'تحويل البيانات المجهزة إلى قرارات ورؤى واضحة.'], educationTitle: 'أتعلم الأنظمة خلف الأعمال.', educationDegree: 'بكالوريوس نظم المعلومات الإدارية (MIS)', educationText: 'أركز على إدارة قواعد البي��نات وتحليل الأنظمة وهندسة بيانات المؤسسات. أبني الجسر بين احتياجات الأعمال والحلول التقنية للبيانات.', certificatesTitle: 'أتعلم علنًا وأحافظ على فضولي.', activitiesTitle: 'الخبرة والتدريب والمشاركة.', activities: ['تدريب تحليل البيانات — ITI', 'هاكاثون NASA Space Apps', 'تدريب CIB'], activityText: ['انضممت إلى مسار تدريب تحليل البيانات في ITI، حيث تعلمت ومارست مهارات تقنية مرتبطة بتحليل البيانات، وعملت على مشاريع عملية، وطبقت المفاهيم من خلال العمل التطبيقي.', 'تم قبولي للمشاركة في هاكاثون NASA Space Apps لعام 2026. سيُقام الهاكاثون في 14 و15 أكتوبر 2026.', 'أكملت برنامجًا تدريبيًا في CIB أتاح لي خبرة عملية في المهارات المصرفية والمهنية، بما في ذلك الإدارة والتواصل والعمل الجماعي وأساسيات بيئة العمل.'], statuses: ['تدريب وتعلم عملي', 'مشارك مقبول · قادم', 'مكتمل'], contactText: 'متاح لفرص التدريب والعمل المبتدئ والتعلم في مجال البيانات.', sendEmail: 'إرسال بريد إلكتروني', copied: 'تم النسخ', footer: 'صُمم وبُني بعناية.', backTop: 'العودة إلى الأعلى ↑' },
} as const
const navItems = translations.en.nav

function SectionLabel({ children }: { children: React.ReactNode }) { return <p className="section-label"><span className="label-line" />{children}</p> }

function ProjectCard({ project, index, language }: { project: typeof portfolio.projects[number]; index: number; language: 'en' | 'ar' }) {
  const [open, setOpen] = useState(false)
  const labels = language === 'ar' ? { details: 'عرض تفاصيل المشروع', problem: 'المشكلة', solution: 'الحل', tools: 'الأدوات والتقنيات', process: 'العملية', outcome: 'النتيجة وما تعلمته', code: 'عرض الكود', close: 'إغلاق تفاصيل المشروع' } : { details: 'View project details', problem: 'Problem', solution: 'Solution', tools: 'Tools & Technologies', process: 'Process', outcome: 'Outcome / What I learned', code: 'View Code', close: 'Close project details' }
  return <>
    <article className={`project-card group ${index === 1 ? 'power-bi-project' : ''}`}><div className="project-topline"><span>{String(index + 1).padStart(2, '0')}</span><span>Repository project</span></div><button className="project-visual" onClick={() => setOpen(true)} aria-label={`${labels.details}: ${project.title}`}><img src={project.image} alt={`${project.title} preview`} /></button><div className="project-copy"><p className="eyebrow">{project.type}</p><h3>{project.title}</h3><p>{language === 'ar' ? project.descriptionAr : project.description}</p><div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="project-actions"><button className="project-action primary" onClick={() => setOpen(true)}>{labels.details} <ArrowUpRight size={14} /></button><a className="project-action" href={project.link} target="_blank" rel="noreferrer">{labels.code} <ArrowUpRight size={14} /></a></div></div></article>
    {open && <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby={`project-title-${index}`} onClick={() => setOpen(false)}><div className="project-modal-inner" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setOpen(false)} aria-label={labels.close}><X size={18} /></button><p className="eyebrow">{project.type}</p><h3 id={`project-title-${index}`}>{project.title}</h3><p className="project-modal-description">{language === 'ar' ? project.descriptionAr : project.description}</p><div className="project-detail-grid"><div><span>{labels.problem}</span><p>{project.problem}</p></div><div><span>{labels.solution}</span><p>{project.solution}</p></div><div><span>{labels.tools}</span><div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div></div><div><span>{labels.process}</span><p>{project.process}</p></div><div><span>{labels.outcome}</span><p>{project.outcome}</p></div></div><a className="project-action primary" href={project.link} target="_blank" rel="noreferrer">{labels.code} <ArrowUpRight size={14} /></a></div></div>}
  </>
}

const workflowDetails = [
  { title: 'Data Sources', summary: 'Collect reliable inputs before the pipeline begins.', tools: ['CSV and Excel files', 'SQL Server', 'APIs and operational systems'], example: 'A sales export is profiled for column names, missing values, duplicates, and date formats before it enters the pipeline.', code: "source = pd.read_csv('sales.csv')\nsource.info()\nsource = source.drop_duplicates()" },
  { title: 'ETL / Data Processing', summary: 'Clean, transform, and validate data for downstream use.', tools: ['Python + Pandas', 'SQL transformations', 'Data quality checks'], example: 'Orders are standardized, null customer IDs are handled, and business-ready metrics are calculated before loading.', code: "orders['order_date'] = pd.to_datetime(orders['order_date'])\norders['revenue'] = orders['quantity'] * orders['unit_price']\nclean_orders = orders.dropna(subset=['customer_id'])" },
  { title: 'Data Warehouse', summary: 'Model trusted data into a structure built for repeatable analysis.', tools: ['Star schema', 'Fact and dimension tables', 'SQL Server warehouse'], example: 'A fact_sales table connects to dim_customer, dim_product, and dim_date to keep reporting consistent and fast.', code: "SELECT d.month_name, SUM(f.revenue) AS revenue\nFROM fact_sales f\nJOIN dim_date d ON d.date_key = f.date_key\nGROUP BY d.month_name;" },
  { title: 'Analytics → Dashboard', summary: 'Turn prepared data into clear decisions and business insight.', tools: ['Power BI', 'DAX measures', 'Interactive dashboards'], example: 'A stakeholder can filter revenue by region, category, or time period and quickly see the performance trend.', code: "Total Revenue = SUM(FactSales[Revenue])\nYoY Growth = DIVIDE([Total Revenue] - [Prior Year], [Prior Year])" },
]

const SKILL_FILTERS = ['All', 'Industry Knowledge', 'Tools & Technology'] as const
type SkillFilter = (typeof SKILL_FILTERS)[number]

const TECHNOLOGY_LABELS: Record<string, string> = {
  'Python (Programming Language)': 'Python',
}

function skillLevel(proficiency: number, language: 'en' | 'ar') {
  if (proficiency >= 80) return language === 'ar' ? 'متوسط' : 'Intermediate'
  if (proficiency >= 65) return language === 'ar' ? 'مألوف' : 'Familiar'
  return language === 'ar' ? 'قيد التعلم' : 'Currently Learning'
}

function SkillsSection({ language }: { language: 'en' | 'ar' }) {
  const copy = language === 'ar' ? translations.arExtras : translations.enExtras
  const [filter, setFilter] = useState<SkillFilter>('All')
  const filterLabels = copy.skillFilters ?? SKILL_FILTERS
  const tools = portfolio.skills.filter((skill) => skill.category === 'Tools & Technology')
  const knowledge = portfolio.skills.filter((skill) => skill.category === 'Industry Knowledge')
  const showTools = filter !== 'Industry Knowledge'
  const showKnowledge = filter !== 'Tools & Technology'
  const showGroupLabels = showTools && showKnowledge
  const toolsLabel = filterLabels[2]
  const knowledgeLabel = filterLabels[1]

  return (
    <section id="skills" className="section-wrap skills-section">
      <div className="skills-mobile-header">
        <button aria-label="Back to About" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>←</button>
        <h2>Skills</h2>
        <div className="skills-actions">
          <button aria-label="Search skills">⌕</button>
          <button aria-label="Add skill">+</button>
        </div>
      </div>
      <div className="section-heading skills-desktop-heading">
        <SectionLabel>{language === 'ar' ? 'المهارات والأدوات' : 'Skills & tools'}</SectionLabel>
        <h2>{copy.skillsTitle}</h2>
        <p>{copy.skillsText}</p>
      </div>
      <div className="skills-tabs" role="tablist" aria-label="Skill categories">
        {SKILL_FILTERS.map((item, index) => (
          <button key={item} role="tab" aria-selected={filter === item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>
            {filterLabels[index]}
          </button>
        ))}
      </div>

      {showTools && (
        <div className="skills-group" role="tabpanel" aria-label={toolsLabel}>
          {showGroupLabels && <p className="skills-group-label">{toolsLabel}</p>}
          <ul className="tech-showcase">
            {tools.map((skill) => (
              <li className="tech-item" key={skill.name} title={`${skillLevel(skill.proficiency, language)} · ${skill.source}`}>
                <span className="tech-icon">
                  <img src={skill.icon} alt="" loading="lazy" />
                </span>
                <span className="tech-name">{TECHNOLOGY_LABELS[skill.name] ?? skill.name}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {showKnowledge && (
        <div className="skills-group" role="tabpanel" aria-label={knowledgeLabel}>
          {showGroupLabels && <p className="skills-group-label">{knowledgeLabel}</p>}
          <ul className="knowledge-grid">
            {knowledge.map((skill) => (
              <li className="knowledge-item" key={skill.name}>
                <span className="knowledge-icon">
                  <img src={skill.icon} alt="" loading="lazy" />
                </span>
                <span className="knowledge-copy">
                  <strong>{skill.name}</strong>
                  <small>{skillLevel(skill.proficiency, language)} · {skill.source} · {skill.group}</small>
                </span>
                <button aria-label={`Edit ${skill.name}`}>
                  <Pencil size={14} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

function WorkflowSection({ language }: { language: 'en' | 'ar' }) {
  const copy = language === 'ar' ? translations.arExtras : translations.enExtras
  const [selected, setSelected] = useState<number | null>(null)
  const detail = selected === null ? null : workflowDetails[selected]
  return <section id="data-workflow" className="section-wrap approach-section"><div className="approach-intro"><SectionLabel>{copy.workflowLabel}</SectionLabel><h2>{copy.workflowTitle}<br /><em>{copy.workflowTitle2}</em></h2><p>{copy.workflowDescription}</p></div><div className="workflow-list">{workflowDetails.map((step, index) => <button className="workflow-card" key={step.title} onClick={() => setSelected(index)} aria-haspopup="dialog"><span className="workflow-index">{String(index + 1).padStart(2, '0')}</span><span className="workflow-card-copy"><strong>{copy.workflowSteps[index]}</strong><span>{copy.workflowSummary[index]}</span></span><ArrowUpRight className="workflow-arrow" size={17} /></button>)}</div>{detail && <div className="workflow-modal" role="dialog" aria-modal="true" aria-labelledby="workflow-modal-title" onClick={() => setSelected(null)}><div className="workflow-modal-inner" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)} aria-label="Close workflow details"><X size={18} /></button><p className="eyebrow">{language === 'ar' ? 'مرحلة المسار · ' : 'Pipeline stage · '}{String((selected ?? 0) + 1).padStart(2, '0')}</p><h3 id="workflow-modal-title">{language === 'ar' ? copy.workflowSteps[selected ?? 0] : detail.title}</h3><p className="workflow-modal-summary">{language === 'ar' ? copy.workflowSummary[selected ?? 0] : detail.summary}</p><div className="workflow-detail-grid"><div><span className="detail-label">{language === 'ar' ? 'الأدوات والتقنيات' : 'Tools & techniques'}</span><ul>{detail.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul></div><div><span className="detail-label">{language === 'ar' ? 'مثال واقعي' : 'Real example'}</span><p>{detail.example}</p></div></div><div><span className="detail-label">{language === 'ar' ? 'مقتطف برمجي' : 'Example snippet'}</span><pre><code>{detail.code}</code></pre></div></div></div>}</section>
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
  const [language, setLanguage] = useState<'en' | 'ar'>('en')
  const [languageOpen, setLanguageOpen] = useState(false)
  const chooseLanguage = (next: 'en' | 'ar') => { setLanguage(next); setLanguageOpen(false) }
  const [active, setActive] = useState('About')
  const copy = { ...translations.enExtras, ...(language === 'ar' ? translations.arExtras : {}), ...translations[language] }
  useEffect(() => { const saved = window.localStorage.getItem('portfolio-language'); if (saved === 'ar') setLanguage('ar') }, [])
  useEffect(() => { window.localStorage.setItem('portfolio-language', language); document.documentElement.lang = language; document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr' }, [language])
  const [copied, setCopied] = useState(false)
  useEffect(() => { const sections = navItems.map((item) => document.getElementById(item.toLowerCase())); const observer = new IntersectionObserver((entries) => { const visible = entries.find((entry) => entry.isIntersecting); if (visible) setActive(visible.target.id.charAt(0).toUpperCase() + visible.target.id.slice(1)) }, { rootMargin: '-30% 0px -55% 0px' }); sections.forEach((section) => section && observer.observe(section)); return () => observer.disconnect() }, [])
  const copyEmail = async () => { await navigator.clipboard?.writeText(portfolio.email); setCopied(true); setTimeout(() => setCopied(false), 1800) }
  return <main>
    <header className="site-header"><a className="wordmark" href="#about" aria-label="Back to top"><span className="wordmark-mark">∕</span>{portfolio.name}</a><nav className="desktop-nav" aria-label="Main navigation">{navItems.map((item, index) => <a key={item} className={active === item ? 'active' : ''} href={`#${navItems[index].toLowerCase()}`}>{copy.nav[index]}</a>)}</nav><div className="header-social"><div className="language-menu"><button className="language-toggle" onClick={() => setLanguageOpen(!languageOpen)} aria-expanded={languageOpen}>Language</button>{languageOpen && <div className="language-options" role="menu"><button role="menuitem" className={language === 'en' ? 'selected' : ''} onClick={() => chooseLanguage('en')}><span aria-hidden="true">🇬🇧</span><span>English</span>{language === 'en' && <span className="language-check" aria-label="Selected">✓</span>}</button><button role="menuitem" className={language === 'ar' ? 'selected' : ''} onClick={() => chooseLanguage('ar')}><span aria-hidden="true">🇪🇬</span><span>العربية</span>{language === 'ar' && <span className="language-check" aria-label="Selected">✓</span>}</button></div>}</div><a href={portfolio.github} target="_blank" rel="noreferrer" aria-label="GitHub">GH</a><a href={portfolio.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">IN</a><a className="header-contact" href="#contact">Let&apos;s connect <ArrowUpRight size={15} /></a></div><button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button></header>
    {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">{navItems.map((item, index) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{copy.nav[index]}<ArrowUpRight size={16} /></a>)}<a href={portfolio.github} target="_blank" rel="noreferrer">GitHub<ArrowUpRight size={16} /></a><button className="language-toggle mobile-language-toggle" onClick={() => setLanguageOpen(!languageOpen)}>Language</button></nav>}

    <section id="about" className="hero section-wrap"><div className="hero-copy"><p className="eyebrow">MIS student <span className="availability"><i /> {copy.open}</span></p><h1>{copy.role}</h1><p className="hero-bio">{copy.intro}</p><div className="hero-actions"><a className="button-primary" href="#projects">{copy.viewProjects} <ArrowUpRight size={16} /></a><a className="text-link" href="/Mohamed-Eid-CV.pdf" download="Mohamed-Eid-CV.pdf">{copy.download} <ArrowUpRight size={15} /></a><a className="text-link" href={portfolio.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a><a className="text-link" href={portfolio.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} /></a></div></div><div className="hero-aside"><DataPipelineVisual language={language} /></div></section>

    <section className="section-wrap content-section"><div className="section-heading"><SectionLabel>{copy.aboutLabel}</SectionLabel><h2>{copy.aboutTitle}<br />{copy.aboutTitle2}</h2><p>{copy.aboutText}</p></div></section><SkillsSection language={language} />
    <section id="projects" className="section-wrap content-section"><div className="section-heading"><SectionLabel>{copy.projectsLabel}</SectionLabel><h2>{copy.projectsTitle}</h2><p>{copy.projectsText}</p></div><div className="projects-grid">{portfolio.projects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} language={language} />)}</div></section>
    <section id="experience" className="section-wrap activity-section"><SectionLabel>{copy.activitiesLabel}</SectionLabel><h2>{copy.activitiesTitle}</h2><div className="activity-row">{copy.activities.map((activity, index) => <div key={activity}><strong>{activity}</strong><p>{copy.activityText[index]}</p><span>{copy.statuses[index]}</span></div>)}</div></section>
    <WorkflowSection language={language} />
    
    <section id="education" className="section-wrap credentials-section"><div><SectionLabel>{copy.educationLabel}</SectionLabel><h2>{copy.educationTitle}</h2></div><div className="education-copy"><h3>{copy.educationDegree}</h3><p>{copy.educationText}</p><span>{copy.currentStudent}</span></div></section>
    <section id="certifications" className="section-wrap credentials-section"><div><SectionLabel>{copy.certificationsLabel}</SectionLabel><h2>{copy.certificatesTitle}</h2></div><CertificateGallery /></section>
    <section id="contact" className="section-wrap contact-section"><SectionLabel>{copy.contactLabel}</SectionLabel><div className="contact-content"><h2>{copy.contactTitle}<br />{copy.contactTitle2}</h2><a className="button-primary" href={`mailto:${portfolio.email}`}>{copy.sendEmail} <Mail size={16} /></a><p>{copy.contactText}</p></div><div className="contact-details"><button onClick={copyEmail} aria-label="Copy email address">{copied ? <Check size={15} /> : <Mail size={15} />}{copied ? 'Copied' : portfolio.email}</button><a href={portfolio.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a><a href={portfolio.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a></div></section>
    <footer className="site-footer"><span>© 2026 {portfolio.name}</span><span>{copy.footer}</span><a href="#about">{copy.backTop}</a></footer>
  </main>
}
