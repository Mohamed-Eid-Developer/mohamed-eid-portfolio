import { portfolio, translations, type Language, type Project, type Skill } from './portfolio-data'

export function getCopy(language: Language) {
  return {
    ...translations.enExtras,
    ...(language === 'ar' ? translations.arExtras : {}),
    ...translations[language],
  }
}

export type PortfolioCopy = ReturnType<typeof getCopy>

export type NavItem = {
  key: string
  href: string
  labelEn: string
  labelAr: string
}

export const NAV_ITEMS: NavItem[] = [
  { key: 'home', href: '/', labelEn: 'Home', labelAr: 'الرئيسية' },
  { key: 'about', href: '/about', labelEn: translations.en.nav[0], labelAr: translations.ar.nav[0] },
  { key: 'skills', href: '/skills', labelEn: translations.en.nav[1], labelAr: translations.ar.nav[1] },
  { key: 'projects', href: '/projects', labelEn: translations.en.nav[2], labelAr: translations.ar.nav[2] },
  { key: 'experience', href: '/experience', labelEn: translations.en.nav[3], labelAr: translations.ar.nav[3] },
  { key: 'education', href: '/education', labelEn: translations.en.nav[4], labelAr: translations.ar.nav[4] },
  { key: 'certifications', href: '/certifications', labelEn: translations.en.nav[5], labelAr: translations.ar.nav[5] },
  { key: 'contact', href: '/contact', labelEn: translations.en.nav[6], labelAr: translations.ar.nav[6] },
]

/* -------------------------------------------------------------------------- */
/* Projects                                                                   */
/* -------------------------------------------------------------------------- */

export type ProjectCategoryId = 'data-analysis' | 'business-intelligence' | 'ai' | 'creative-coding' | 'software'

export const PROJECT_CATEGORIES: { id: ProjectCategoryId; en: string; ar: string }[] = [
  { id: 'data-analysis', en: 'Data Analysis', ar: 'تحليل البيانات' },
  { id: 'business-intelligence', en: 'Business Intelligence', ar: 'ذكاء الأعمال' },
  { id: 'ai', en: 'AI', ar: 'الذكاء الاصطناعي' },
  { id: 'creative-coding', en: 'Creative Coding', ar: 'البرمجة الإبداعية' },
  { id: 'software', en: 'Software', ar: 'البرمجيات' },
]

type ProjectMeta = {
  slug: string
  category: ProjectCategoryId
  featured?: boolean
}

const PROJECT_META: Record<string, ProjectMeta> = {
  'Titanic Survival Prediction & Data Analysis': { slug: 'titanic-data-analysis', category: 'data-analysis', featured: true },
  'Power BI Analysis & Performance Report': { slug: 'power-bi-analysis', category: 'business-intelligence', featured: true },
  'AI Voice Assistant Project': { slug: 'ai-voice-assistant', category: 'ai', featured: true },
  'Ironman Face': { slug: 'ironman-face', category: 'creative-coding' },
  'University Course Management System': { slug: 'university-course-management', category: 'software' },
}

export type ProjectEntry = Project & {
  slug: string
  category: ProjectCategoryId
  featured: boolean
}

export const PROJECTS: ProjectEntry[] = portfolio.projects.map((project) => {
  const meta = PROJECT_META[project.title]
  return {
    ...project,
    slug: meta?.slug ?? project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    category: meta?.category ?? 'software',
    featured: Boolean(meta?.featured),
  }
})

export const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured)

export function getProjectBySlug(slug: string) {
  return PROJECTS.find((project) => project.slug === slug)
}

export function getAdjacentProjects(slug: string) {
  const index = PROJECTS.findIndex((project) => project.slug === slug)
  if (index === -1) return { previous: null, next: null }
  return {
    previous: index > 0 ? PROJECTS[index - 1] : null,
    next: index < PROJECTS.length - 1 ? PROJECTS[index + 1] : null,
  }
}

/* -------------------------------------------------------------------------- */
/* Skills                                                                     */
/* -------------------------------------------------------------------------- */

export type SkillCategoryId = 'programming' | 'databases' | 'analysis' | 'engineering' | 'tools' | 'business'

export type SkillCategory = {
  id: SkillCategoryId
  en: string
  ar: string
  descriptionEn: string
  descriptionAr: string
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    en: 'Programming Languages',
    ar: 'لغات البرمجة',
    descriptionEn: 'Languages I use to build, analyze, and automate with data.',
    descriptionAr: 'لغات أستخدمها لبناء البيانات وتحليلها وأتمتة العمل عليها.',
  },
  {
    id: 'databases',
    en: 'Databases & SQL',
    ar: 'قواعد البيانات و SQL',
    descriptionEn: 'Querying, modeling, and working with relational data.',
    descriptionAr: 'الاستعلام عن البيانات العلائقية ونمذجتها والعمل عليها.',
  },
  {
    id: 'analysis',
    en: 'Data Analysis & Visualization',
    ar: 'تحليل البيانات وتمثيلها',
    descriptionEn: 'Turning datasets into clear insight, reports, and dashboards.',
    descriptionAr: 'تحويل البيانات إلى رؤى وتقارير ولوحات معلومات واضحة.',
  },
  {
    id: 'engineering',
    en: 'Data Engineering',
    ar: 'هندسة البيانات',
    descriptionEn: 'Pipelines, storage, and the practices behind reliable data.',
    descriptionAr: 'المسارات والتخزين والممارسات التي تجعل البيانات موثوقة.',
  },
  {
    id: 'tools',
    en: 'Development Tools',
    ar: 'أدوات التطوير',
    descriptionEn: 'Supporting tools for running and shipping data work.',
    descriptionAr: 'أدوات مساعدة لتشغيل أعمال البيانات وتسليمها.',
  },
  {
    id: 'business',
    en: 'Business & Domain',
    ar: 'الأعمال والمجال',
    descriptionEn: 'Understanding the business context behind the data.',
    descriptionAr: 'فهم سياق الأعمال الذي تقف خلفه البيانات.',
  },
]

const SKILL_CATEGORY_BY_NAME: Record<string, SkillCategoryId> = {
  Python: 'programming',
  Java: 'programming',
  'C++': 'programming',
  'SQL Server': 'databases',
  PostgreSQL: 'databases',
  'Power BI': 'analysis',
  Tableau: 'analysis',
  Statistics: 'analysis',
  'Microsoft Excel': 'analysis',
  'Business Intelligence (BI)': 'analysis',
  'Apache Hadoop': 'engineering',
  'Microsoft Azure': 'engineering',
  'Data Modeling': 'engineering',
  'Data Preparation': 'engineering',
  'Data Cleaning': 'engineering',
  Docker: 'tools',
  Business: 'business',
}

export function getSkillsByCategory(category: SkillCategoryId): Skill[] {
  return portfolio.skills.filter((skill) => SKILL_CATEGORY_BY_NAME[skill.name] === category)
}

/** Curated selection shown in the compact Home toolkit showcase. */
export const FEATURED_TOOLKIT_NAMES = [
  'Python',
  'SQL Server',
  'Docker',
  'Power BI',
  'Apache Hadoop',
  'Tableau',
  'Microsoft Azure',
]

export const TECHNOLOGY_LABELS: Record<string, string> = {}

export function skillDisplayName(name: string) {
  return TECHNOLOGY_LABELS[name] ?? name
}

export type SkillLevelKey = 'advanced' | 'intermediate' | 'beginner' | 'familiar' | 'learning'

const SKILL_LEVEL_LABELS: Record<SkillLevelKey, { en: string; ar: string }> = {
  advanced: { en: 'Advanced', ar: 'متقدم' },
  intermediate: { en: 'Intermediate', ar: 'متوسط' },
  beginner: { en: 'Beginner', ar: 'مبتدئ' },
  familiar: { en: 'Familiar', ar: 'مألوف' },
  learning: { en: 'Currently Learning', ar: 'قيد التعلم' },
}

const SKILL_LEVEL_OVERRIDES: Record<string, SkillLevelKey> = {
  Python: 'advanced',
  Java: 'intermediate',
  'C++': 'intermediate',
  'SQL Server': 'intermediate',
  PostgreSQL: 'beginner',
  'Microsoft Excel': 'intermediate',
}

export function skillLevelKey(skill: Pick<Skill, 'name' | 'proficiency'>): SkillLevelKey {
  const override = SKILL_LEVEL_OVERRIDES[skill.name]
  if (override) return override
  if (skill.proficiency >= 80) return 'intermediate'
  if (skill.proficiency >= 65) return 'familiar'
  return 'learning'
}

export function skillLevel(skill: Pick<Skill, 'name' | 'proficiency'>, language: Language) {
  return SKILL_LEVEL_LABELS[skillLevelKey(skill)][language]
}

/* -------------------------------------------------------------------------- */
/* Shared UI strings for the multi-page layout                                */
/* -------------------------------------------------------------------------- */

export const UI_COPY = {
  en: {
    homeIntroLabel: 'Introduction',
    homeIntroTitle: 'Data, pipelines, and the story they tell.',
    toolkitLabel: 'Toolkit',
    toolkitTitle: 'Core tools I work with.',
    toolkitText: 'A quick look at the technologies behind my projects.',
    featuredLabel: 'Featured work',
    featuredTitle: 'Selected projects.',
    featuredText: 'Practical work across data analysis, business intelligence, and programming.',
    viewAllSkills: 'Explore all skills',
    viewAllProjects: 'View all projects',
    moreAbout: 'More about me',
    aboutLede: 'A closer look at my background, focus areas, and what I am building toward.',
    atAGlance: 'At a glance',
    degree: 'Degree',
    status: 'Status',
    focus: 'Focus',
    availability: 'Availability',
    focusAreas: 'Focus areas',
    academicBackground: 'Academic background',
    opportunitiesLabel: 'Opportunities',
    opportunitiesTitle: 'Open to learn, contribute, and grow.',
    skillsPageLede: 'Tools, platforms, and foundational knowledge I use to work with data.',
    skillsByCategory: 'Skills by category',
    categories: 'Categories',
    allSkills: 'All skills',
    projectsLede: 'A gallery of my practical work across data analysis, business intelligence, and programming.',
    filterLabel: 'Filter projects by category',
    allProjects: 'All projects',
    viewDetails: 'View details',
    categoryLabel: 'Category',
    closeDialog: 'Close project details',
    codeOnGithub: 'View Code on GitHub',
    repositoryProject: 'Repository project',
    projectOverview: 'Project overview',
    projectDetails: 'Project details',
    backToProjects: 'All projects',
    projectLinks: 'Project links',
    problem: 'Problem',
    solution: 'Solution',
    tools: 'Tools & Technologies',
    process: 'Process',
    outcome: 'Outcome / What I learned',
    previousProject: 'Previous project',
    nextProject: 'Next project',
    experienceLede: 'Training programs, hackathons, and practical experience that shaped how I work with data.',
    educationLede: 'The academic foundation behind my data work.',
    certificationsLede: 'Courses and certificates I completed along the way.',
    contactLede: 'Open to internship, junior, and learning opportunities in data.',
    linkedinLabel: 'LinkedIn',
    githubLabel: 'GitHub',
    emailLabel: 'Email',
    copyEmail: 'Copy email address',
    copied: 'Copied',
    openToWork: 'Open to work',
    downloadCv: 'Download CV',
    viewSkills: 'View skills',
    viewProjects: 'View projects',
    getInTouch: 'Get in touch',
    pageNotFoundLabel: 'Not found',
    pageNotFoundTitle: 'This page could not be found.',
    backHome: 'Back to home',
  },
  ar: {
    homeIntroLabel: 'نبذة',
    homeIntroTitle: 'بيانات ومسارات وقصة ترويها.',
    toolkitLabel: 'مجموعة الأدوات',
    toolkitTitle: 'أبرز الأدوات التي أعمل بها.',
    toolkitText: 'نظرة سريعة على التقنيات التي تقف خلف مشاريعي.',
    featuredLabel: 'أعمال مختارة',
    featuredTitle: 'مشاريع مختارة.',
    featuredText: 'أعمال عملية في تحليل البيانات وذكاء الأعمال والبرمجة.',
    viewAllSkills: 'استكشف جميع المهارات',
    viewAllProjects: 'عرض جميع المشاريع',
    moreAbout: 'المزيد عني',
    aboutLede: 'نظرة أقرب على خلفيتي ومجالات تركيزي وما أتجه إليه.',
    atAGlance: 'نظرة سريعة',
    degree: 'الدرجة العلمية',
    status: 'الحالة',
    focus: 'التركيز',
    availability: 'التوفر',
    focusAreas: 'مجالات التركيز',
    academicBackground: 'الخلفية الأكاديمية',
    opportunitiesLabel: 'الفرص',
    opportunitiesTitle: 'منفتح على التعلم والمساهمة والتطور.',
    skillsPageLede: 'الأدوات والمنصات والمعرفة الأساسية التي أستخدمها للعمل مع البيانات.',
    skillsByCategory: 'المهارات حسب الفئة',
    categories: 'الفئات',
    allSkills: 'جميع المهارات',
    projectsLede: 'معرض لأعمالي العملية في تحليل البيانات وذكاء الأعمال والبرمجة.',
    filterLabel: 'تصفية المشاريع حسب الفئة',
    allProjects: 'جميع المشاريع',
    viewDetails: 'عرض التفاصيل',
    categoryLabel: 'الفئة',
    closeDialog: 'إغلاق تفاصيل المشروع',
    codeOnGithub: 'عرض الكود على GitHub',
    repositoryProject: 'مشروع على GitHub',
    projectOverview: 'نظرة عامة على المشروع',
    projectDetails: 'تفاصيل المشروع',
    backToProjects: 'جميع المشاريع',
    projectLinks: 'روابط المشروع',
    problem: 'المشكلة',
    solution: 'الحل',
    tools: 'الأدوات والتقنيات',
    process: 'العملية',
    outcome: 'النتيجة وما تعلمته',
    previousProject: 'المشروع السابق',
    nextProject: 'المشروع التالي',
    experienceLede: 'برامج تدريبية ومسابقات وخبرات عملية شكّلت طريقة عملي مع البيانات.',
    educationLede: 'الأساس الأكاديمي الذي تقف عليه أعمالي في البيانات.',
    certificationsLede: 'دورات وشهادات أكملتها على طول الطريق.',
    contactLede: 'متاح لفرص التدريب والفرص المبتدئة والتعلم في مجال البيانات.',
    linkedinLabel: 'LinkedIn',
    githubLabel: 'GitHub',
    emailLabel: 'البريد الإلكتروني',
    copyEmail: 'نسخ البريد الإلكتروني',
    copied: 'تم النسخ',
    openToWork: 'متاح للعمل',
    downloadCv: 'تحميل السيرة الذاتية',
    viewSkills: 'عرض المهارات',
    viewProjects: 'عرض المشاريع',
    getInTouch: 'تواصل معي',
    pageNotFoundLabel: 'غير موجود',
    pageNotFoundTitle: 'تعذّر العثور على هذه الصفحة.',
    backHome: 'العودة إلى الرئيسية',
  },
} as const

export function getUiCopy(language: Language) {
  return UI_COPY[language]
}
