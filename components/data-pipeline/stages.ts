export type StageId = 'sources' | 'ingestion' | 'processing' | 'warehouse' | 'analytics'

export type PipelineStage = {
  id: StageId
  en: string
  ar: string
  summaryEn: string
  summaryAr: string
}

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: 'sources',
    en: 'Data sources',
    ar: 'مصادر البيانات',
    summaryEn: 'Raw records arrive from databases, tables, and APIs.',
    summaryAr: 'سجلات خام تصل من قواعد البيانات والجداول والواجهات البرمجية.',
  },
  {
    id: 'ingestion',
    en: 'Ingestion',
    ar: 'استيعاب البيانات',
    summaryEn: 'Glowing pipelines collect and stream raw events toward the engine.',
    summaryAr: 'خطوط بيانات مضيئة تجمع الأحداث الخام وتدفعها نحو المحرك.',
  },
  {
    id: 'processing',
    en: 'Processing',
    ar: 'المعالجة',
    summaryEn: 'The compute core cleans, validates, and transforms every record.',
    summaryAr: 'نواة المعالجة تنظف السجلات وتتحقق منها وتحوّلها.',
  },
  {
    id: 'warehouse',
    en: 'Warehouse',
    ar: 'مستودع البيانات',
    summaryEn: 'Modeled, trusted data lands in layered structured storage.',
    summaryAr: 'بيانات موثوقة ومنمذجة تُخزَّن في طبقات منظمة.',
  },
  {
    id: 'analytics',
    en: 'Analytics',
    ar: 'التحليلات',
    summaryEn: 'Prepared data becomes dashboards, signals, and decisions.',
    summaryAr: 'البيانات المهيأة تتحول إلى لوحات معلومات ومؤشرات وقرارات.',
  },
]

export const PIPELINE_COLORS = {
  electric: '#3b82f6',
  sky: '#38bdf8',
  cyan: '#22d3ee',
  ice: '#a5f3fc',
  turquoise: '#2dd4bf',
} as const
