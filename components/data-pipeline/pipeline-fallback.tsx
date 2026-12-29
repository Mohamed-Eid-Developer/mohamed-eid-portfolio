import { Fragment } from 'react'
import { ChartNoAxesColumn, Cpu, Database, ShieldCheck, Shuffle, Warehouse as WarehouseIcon, Waypoints } from 'lucide-react'
import { PIPELINE_STAGES, type StageId } from './stages'

const STAGE_ICONS: Record<StageId, typeof Database> = {
  sources: Database,
  ingestion: Waypoints,
  processing: Cpu,
  transformation: Shuffle,
  quality: ShieldCheck,
  warehouse: WarehouseIcon,
  analytics: ChartNoAxesColumn,
}

const COPY = {
  en: {
    label: 'Static diagram of a data engineering pipeline: data sources feed ingestion, transformation, data quality, a data warehouse, and analytics.',
    note: 'Static pipeline view — interactive 3D is currently unavailable.',
  },
  ar: {
    label: 'مخطط ثابت لمسار هندسة البيانات: مصادر البيانات تغذي الاستيعاب ثم التحويل ثم جودة البيانات ثم مستودع البيانات ثم التحليلات.',
    note: 'عرض ثابت لمسار البيانات — العرض ثلاثي الأبعاد التفاعلي غير متاح حاليًا.',
  },
} as const

export function PipelineFallback({ language }: { language: 'en' | 'ar' }) {
  const copy = COPY[language]
  return (
    <div className="pipeline-fallback">
      <div className="pipeline-fallback-flow" role="img" aria-label={copy.label}>
        {PIPELINE_STAGES.map((stage, index) => {
          const Icon = STAGE_ICONS[stage.id]
          return (
            <Fragment key={stage.id}>
              {index > 0 && <span className="pipeline-fallback-link" aria-hidden="true" />}
              <span className="pipeline-fallback-node">
                <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
              </span>
            </Fragment>
          )
        })}
      </div>
      <p className="pipeline-fallback-note">{copy.note}</p>
    </div>
  )
}
