'use client'

import { Component, type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { ArrowRight } from 'lucide-react'
import { PipelineFallback } from './pipeline-fallback'
import { ALL_STAGES, PIPELINE_STAGES, type StageId } from './stages'

const PipelineScene = dynamic(() => import('./pipeline-scene'), {
  ssr: false,
  loading: () => <div className="pipeline-loading" aria-hidden="true" />,
})

type Language = 'en' | 'ar'

const COPY = {
  en: {
    region: 'Interactive 3D data engineering pipeline',
    description:
      'Interactive 3D illustration of a data engineering pipeline: data sources feed ingestion, a processing core routes records through transformation and data quality checks, a warehouse stores the trusted data, and analytics turns it into insight.',
    legend: 'Data pipeline stages',
    hint: 'Follow data from source to insight — hover the pipeline or choose a stage.',
    stages: 'Data pipeline stages',
  },
  ar: {
    region: 'مسار هندسة بيانات ثلاثي الأبعاد تفاعلي',
    description:
      'تمثيل ثلاثي الأبعاد تفاعلي لمسار هندسة البيانات: مصادر البيانات تغذي الاستيعاب، ونواة المعالجة تمرر السجلات عبر التحويل وفحوص جودة البيانات، ثم يخزنها مستودع البيانات، وأخيرًا تحولها التحليلات إلى رؤى.',
    legend: 'مراحل مسار البيانات',
    hint: 'تابع البيانات من المصدر إلى الرؤية — مرّر على المسار أو اختر مرحلة.',
    stages: 'مراحل مسار البيانات',
  },
} as const

function detectWebGL() {
  try {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
    if (!context) return false
    const loseContext = (context as WebGLRenderingContext).getExtension('WEBGL_lose_context')
    loseContext?.loseContext()
    return true
  } catch {
    return false
  }
}

class SceneErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

export function DataPipelineVisual({ language }: { language: Language }) {
  const [hovered, setHovered] = useState<StageId | null>(null)
  const [pinned, setPinned] = useState<StageId | null>(null)
  const [webgl, setWebgl] = useState<boolean | null>(null)
  const [failed, setFailed] = useState(false)
  const [ready, setReady] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [lowPower, setLowPower] = useState(false)
  const clearTimer = useRef<number | null>(null)

  useEffect(() => {
    setWebgl(detectWebGL())

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const smallQuery = window.matchMedia('(max-width: 760px), (pointer: coarse)')
    const updateMotion = () => setReducedMotion(motionQuery.matches)
    const updatePower = () => setLowPower(smallQuery.matches)
    updateMotion()
    updatePower()

    motionQuery.addEventListener('change', updateMotion)
    smallQuery.addEventListener('change', updatePower)
    return () => {
      motionQuery.removeEventListener('change', updateMotion)
      smallQuery.removeEventListener('change', updatePower)
    }
  }, [])

  useEffect(
    () => () => {
      if (clearTimer.current) cancelAnimationFrame(clearTimer.current)
    },
    [],
  )

  const handleSceneEnter = useCallback((stage: StageId) => {
    if (clearTimer.current) {
      cancelAnimationFrame(clearTimer.current)
      clearTimer.current = null
    }
    setHovered(stage)
  }, [])

  const handleSceneLeave = useCallback(() => {
    if (clearTimer.current) cancelAnimationFrame(clearTimer.current)
    clearTimer.current = requestAnimationFrame(() => {
      clearTimer.current = null
      setHovered(null)
    })
  }, [])

  const copy = COPY[language]
  const active = hovered ?? pinned
  const activeStage = useMemo(() => ALL_STAGES.find((stage) => stage.id === active) ?? null, [active])

  const fallback = <PipelineFallback language={language} />

  let sceneLayer: ReactNode = null
  if (webgl === null) {
    sceneLayer = <div className="pipeline-loading" aria-hidden="true" />
  } else if (!webgl || failed) {
    sceneLayer = fallback
  } else {
    sceneLayer = (
      <SceneErrorBoundary fallback={fallback}>
        <div className={`pipeline-canvas${ready ? ' is-ready' : ''}`}>
          <PipelineScene
            activeStage={active}
            animate={!reducedMotion}
            lowPower={lowPower}
            onStageEnter={handleSceneEnter}
            onStageLeave={handleSceneLeave}
            onReady={() => setReady(true)}
            onContextLost={() => setFailed(true)}
          />
        </div>
      </SceneErrorBoundary>
    )
  }

  return (
    <div className="pipeline-visual" role="group" aria-label={copy.region} data-active={active ?? 'none'}>
      <p className="sr-only">{copy.description}</p>

      <div className="pipeline-viewport" onPointerLeave={() => setHovered(null)}>
        {sceneLayer}
      </div>

      <div className="pipeline-legend">
        <ol aria-label={copy.legend}>
          {PIPELINE_STAGES.map((stage, index) => (
            <li key={stage.id}>
              {index > 0 && <ArrowRight className="pipeline-legend-arrow" size={11} strokeWidth={1.5} aria-hidden="true" />}
              <button
                type="button"
                className="pipeline-chip"
                data-active={active === stage.id ? 'true' : 'false'}
                aria-pressed={pinned === stage.id}
                onPointerEnter={() => setHovered(stage.id)}
                onPointerLeave={() => setHovered(null)}
                onFocus={() => setHovered(stage.id)}
                onBlur={() => setHovered(null)}
                onClick={() => setPinned((current) => (current === stage.id ? null : stage.id))}
              >
                {language === 'ar' ? stage.ar : stage.en}
              </button>
            </li>
          ))}
        </ol>
      </div>

      <p className="pipeline-caption" aria-live="polite">
        {activeStage ? (
          <>
            <strong>{language === 'ar' ? activeStage.ar : activeStage.en}</strong>
            {' — '}
            {language === 'ar' ? activeStage.summaryAr : activeStage.summaryEn}
          </>
        ) : (
          copy.hint
        )}
      </p>
    </div>
  )
}
