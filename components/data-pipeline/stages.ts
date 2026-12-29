export type StageId = 'sources' | 'ingestion' | 'processing' | 'transformation' | 'quality' | 'warehouse' | 'analytics'

export type PipelineStage = {
  id: StageId
  en: string
  ar: string
  summaryEn: string
  summaryAr: string
}

/** Legend order follows the visible workflow from raw sources to insight. */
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
    id: 'transformation',
    en: 'Transformation',
    ar: 'التحويل',
    summaryEn: 'The conversion node reshapes and normalizes records into a clean, structured format.',
    summaryAr: 'عقدة التحويل تعيد هيكلة السجلات وتوحيدها إلى تنسيق منظم ونظيف.',
  },
  {
    id: 'quality',
    en: 'Data quality',
    ar: 'جودة البيانات',
    summaryEn: 'Validation rules check completeness, accuracy, and consistency before loading.',
    summaryAr: 'قواعد التحقق تفحص الاكتمال والدقة والاتساق قبل التحميل.',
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

/** The compute core is hoverable in 3D but sits between ingestion and transformation, so it has no legend chip. */
export const CORE_STAGE: PipelineStage = {
  id: 'processing',
  en: 'Processing',
  ar: 'المعالجة',
  summaryEn: 'The glowing compute core anchors the pipeline and routes each record to the next stage.',
  summaryAr: 'نواة المعالجة المضيئة ترتكز عليها المنظومة وتوجّه كل سجل إلى المرحلة التالية.',
}

export const ALL_STAGES: PipelineStage[] = [...PIPELINE_STAGES, CORE_STAGE]

export const PIPELINE_COLORS = {
  electric: '#3b82f6',
  sky: '#38bdf8',
  cyan: '#22d3ee',
  ice: '#a5f3fc',
  turquoise: '#2dd4bf',
} as const
