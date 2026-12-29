import type { StageId } from './stages'

export type Vec3 = readonly [number, number, number]

export type PipeSpec = {
  id: string
  stage: StageId
  from: Vec3
  c1: Vec3
  c2: Vec3
  to: Vec3
  color: string
  particles: number
  speed: number
}

export const CORE_POSITION: Vec3 = [-0.7, 0.15, 0]
export const WAREHOUSE_POSITION: Vec3 = [2.4, -1.55, 0.35]
export const PANEL_POSITION: Vec3 = [2.6, 2.05, 0.6]

export const SOURCE_POSITIONS = {
  database: [-3.4, 2.55, -0.45] as Vec3,
  table: [-3.75, 0.35, 0.3] as Vec3,
  api: [-3.45, -1.8, -0.15] as Vec3,
}

export const PIPE_SPECS: PipeSpec[] = [
  {
    id: 'source-db',
    stage: 'ingestion',
    from: [-3.0, 2.55, -0.4],
    c1: [-2.25, 2.55, -0.2],
    c2: [-2.3, 1.5, 0],
    to: [-1.68, 0.82, -0.08],
    color: '#38bdf8',
    particles: 6,
    speed: 0.13,
  },
  {
    id: 'source-table',
    stage: 'ingestion',
    from: [-3.15, 0.35, 0.32],
    c1: [-2.75, 0.34, 0.36],
    c2: [-2.35, 0.2, 0.3],
    to: [-1.88, 0.15, 0.12],
    color: '#38bdf8',
    particles: 6,
    speed: 0.16,
  },
  {
    id: 'source-api',
    stage: 'ingestion',
    from: [-3.0, -1.82, -0.12],
    c1: [-2.35, -1.85, 0],
    c2: [-1.95, -1.2, 0.08],
    to: [-1.52, -0.62, 0.05],
    color: '#38bdf8',
    particles: 6,
    speed: 0.15,
  },
  {
    id: 'load-warehouse',
    stage: 'warehouse',
    from: [0.32, -0.32, 0.1],
    c1: [0.9, -0.18, 0.2],
    c2: [1.45, -0.32, 0.32],
    to: [2.05, -0.8, 0.35],
    color: '#22d3ee',
    particles: 7,
    speed: 0.14,
  },
  {
    id: 'serve-analytics',
    stage: 'analytics',
    from: [3.26, -1.4, 0.45],
    c1: [3.95, -0.7, 0.5],
    c2: [3.85, 0.6, 0.6],
    to: [3.3, 1.3, 0.7],
    color: '#2dd4bf',
    particles: 7,
    speed: 0.12,
  },
]

export const WAREHOUSE_TIERS = [
  { y: -0.52, radius: 0.95, speed: 0.22, indicators: 5 },
  { y: 0, radius: 0.86, speed: -0.18, indicators: 4 },
  { y: 0.52, radius: 0.77, speed: 0.26, indicators: 3 },
]

export const PANEL_BARS = [
  { x: -1.02, height: 0.46, color: '#38bdf8' },
  { x: -0.81, height: 0.72, color: '#3b82f6' },
  { x: -0.6, height: 0.56, color: '#22d3ee' },
  { x: -0.39, height: 0.9, color: '#3b82f6' },
  { x: -0.18, height: 0.72, color: '#5eead4' },
]

export const PANEL_TREND: [number, number, number][] = [
  [0.16, -0.5, 0.06],
  [0.38, -0.22, 0.06],
  [0.58, -0.34, 0.06],
  [0.8, 0, 0.06],
  [1.0, 0.22, 0.06],
]
