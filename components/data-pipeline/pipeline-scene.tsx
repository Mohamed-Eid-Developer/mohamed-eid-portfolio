'use client'

import { useCallback, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import { PIPE_SPECS } from './layout'
import {
  AnalyticsPanel,
  DataPipe,
  DataSourceCluster,
  DataWarehouse,
  GlowSprite,
  PipelineBackdrop,
  ProcessingCore,
  QualityCheckpoint,
  TransformationNode,
  type StageBinding,
} from './scene-parts'
import type { StageId } from './stages'

export type PipelineSceneProps = {
  activeStage: StageId | null
  animate: boolean
  lowPower: boolean
  onStageEnter: (stage: StageId) => void
  onStageLeave: () => void
  onReady?: () => void
  onContextLost?: () => void
}

const CAMERA_FOV = 34
const FIT_HEIGHT = 7.7
const FIT_WIDTH = 10
const LOOK_TARGET = new THREE.Vector3(-0.1, 0.26, 0)

function CameraRig({ animate }: { animate: boolean }) {
  const { camera, size } = useThree()
  const sway = useMemo(() => ({ x: 0, y: 0 }), [])
  const desired = useMemo(() => new THREE.Vector3(), [])

  useFrame((state, delta) => {
    const halfFov = THREE.MathUtils.degToRad(CAMERA_FOV) / 2
    const aspect = Math.max(0.4, size.width / Math.max(1, size.height))
    const distance = Math.max(FIT_HEIGHT / 2 / Math.tan(halfFov), FIT_WIDTH / 2 / (Math.tan(halfFov) * aspect))

    const pointerX = animate ? state.pointer.x : 0
    const pointerY = animate ? state.pointer.y : 0
    const damping = 1 - Math.exp(-delta * 2.6)
    sway.x += (pointerX - sway.x) * damping
    sway.y += (pointerY - sway.y) * damping

    desired.set(sway.x * 0.85, 0.88 + sway.y * 0.5, distance - Math.abs(sway.x) * 0.3)
    if (animate) {
      camera.position.lerp(desired, 1 - Math.exp(-delta * 3.2))
    } else {
      camera.position.copy(desired)
    }
    camera.lookAt(LOOK_TARGET)
  })

  return null
}

function SceneLights({ lowPower }: { lowPower: boolean }) {
  return (
    <>
      <ambientLight intensity={0.4} color="#93b4ff" />
      <directionalLight position={[5, 7, 8]} intensity={1.35} color="#dbeafe" />
      <directionalLight position={[-6, 3, -6]} intensity={0.9} color="#3b82f6" />
      <pointLight position={[-4.5, 3.5, 4.5]} intensity={lowPower ? 44 : 68} color="#3b82f6" distance={22} decay={2} />
      <pointLight position={[4.8, 1.5, 4]} intensity={lowPower ? 36 : 56} color="#22d3ee" distance={22} decay={2} />
      <pointLight position={[2.4, -1.6, 3.4]} intensity={lowPower ? 22 : 34} color="#2dd4bf" distance={14} decay={2} />
      <Environment resolution={lowPower ? 32 : 64} frames={1} environmentIntensity={0.62}>
        <Lightformer form="rect" intensity={3} color="#3b82f6" position={[-6, 4, 5]} scale={[8, 10, 1]} />
        <Lightformer form="rect" intensity={2.2} color="#22d3ee" position={[6, 2, 4]} scale={[6, 8, 1]} />
        <Lightformer form="circle" intensity={1.6} color="#2dd4bf" position={[2, -5, 3]} scale={[5, 5, 1]} />
        <Lightformer form="rect" intensity={0.6} color="#93c5fd" position={[0, 6, -6]} scale={[12, 6, 1]} />
        <Lightformer form="rect" intensity={5} color="#e0f2fe" position={[-3, 6, 3]} scale={[1.2, 8, 1]} />
        <Lightformer form="rect" intensity={4} color="#bae6fd" position={[5.5, -1, 2]} scale={[1, 6, 1]} />
      </Environment>
    </>
  )
}

/** Soft volumetric haze layers that sit behind the geometry. */
function Atmosphere({ animate }: { animate: boolean }) {
  return (
    <group>
      <GlowSprite position={[0.1, 0.3, -2.5]} scale={[7.4, 5.4]} color="#1d4ed8" opacity={0.16} pulse={0.3} animate={animate} />
      <GlowSprite position={[-2.4, 1.7, -2.9]} scale={[5.6, 4.2]} color="#2563eb" opacity={0.11} pulse={1.4} animate={animate} />
      <GlowSprite position={[2.7, -1.2, -2.3]} scale={[4.4, 3.3]} color="#0e7490" opacity={0.12} pulse={2.4} animate={animate} />
    </group>
  )
}

export default function PipelineScene({
  activeStage,
  animate,
  lowPower,
  onStageEnter,
  onStageLeave,
  onReady,
  onContextLost,
}: PipelineSceneProps) {
  const bind = useCallback(
    (stage: StageId): StageBinding => ({
      active: activeStage === stage,
      onEnter: () => onStageEnter(stage),
      onLeave: onStageLeave,
    }),
    [activeStage, onStageEnter, onStageLeave],
  )

  return (
    <Canvas
      dpr={lowPower ? [1, 1.25] : [1, 1.6]}
      camera={{ fov: CAMERA_FOV, near: 0.1, far: 80, position: [0, 0.9, 19] }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      frameloop={animate ? 'always' : 'demand'}
      aria-hidden="true"
      style={{ touchAction: 'pan-y' }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.05
        gl.domElement.style.touchAction = 'pan-y'
        gl.domElement.addEventListener('webglcontextlost', (event) => {
          event.preventDefault()
          onContextLost?.()
        })
        onReady?.()
      }}
    >
      <fog attach="fog" args={['#071026', 15.5, 32]} />
      <CameraRig animate={animate} />
      <SceneLights lowPower={lowPower} />
      <Atmosphere animate={animate} />
      <PipelineBackdrop animate={animate} />

      <group position={[0, 0.15, -0.6]}>
        <Sparkles
          count={lowPower ? 26 : 58}
          scale={[9.5, 7.5, 5]}
          position={[0.1, 0.2, 0]}
          size={lowPower ? 2 : 2.6}
          speed={animate ? 0.22 : 0}
          opacity={0.32}
          color="#7dd3fc"
        />
      </group>

      <DataSourceCluster binding={bind('sources')} animate={animate} />
      {PIPE_SPECS.map((spec) => (
        <DataPipe key={spec.id} spec={spec} binding={bind(spec.stage)} animate={animate} lowPower={lowPower} />
      ))}
      <ProcessingCore binding={bind('processing')} animate={animate} />
      <TransformationNode binding={bind('transformation')} animate={animate} />
      <QualityCheckpoint binding={bind('quality')} animate={animate} />
      <DataWarehouse binding={bind('warehouse')} animate={animate} />
      <AnalyticsPanel binding={bind('analytics')} animate={animate} />
    </Canvas>
  )
}
