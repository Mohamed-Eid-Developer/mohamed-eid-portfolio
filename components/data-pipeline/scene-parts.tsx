'use client'

import { type ReactNode, useLayoutEffect, useMemo, useRef } from 'react'
import { type ThreeEvent, useFrame } from '@react-three/fiber'
import { Line, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { getGlowTexture } from './glow-texture'
import {
  CORE_POSITION,
  PANEL_BARS,
  PANEL_POSITION,
  PANEL_TREND,
  type PipeSpec,
  QUALITY_POSITION,
  SOURCE_POSITIONS,
  TRANSFORM_POSITION,
  WAREHOUSE_POSITION,
  WAREHOUSE_TIERS,
  type Vec3,
} from './layout'
import { PIPELINE_COLORS } from './stages'

export type StageBinding = {
  active: boolean
  onEnter: () => void
  onLeave: () => void
}

type TubeArgs = ConstructorParameters<typeof THREE.TubeGeometry>

const noRaycast = () => null

function interactionProps(binding: StageBinding) {
  return {
    onPointerOver: (event: ThreeEvent<PointerEvent>) => {
      event.stopPropagation()
      binding.onEnter()
    },
    onPointerOut: (event: ThreeEvent<PointerEvent>) => {
      event.stopPropagation()
      binding.onLeave()
    },
  }
}

function toVector([x, y, z]: Vec3) {
  return new THREE.Vector3(x, y, z)
}

function useHoverAmount(active: boolean) {
  const amount = useRef(0)
  useFrame((_, delta) => {
    amount.current = THREE.MathUtils.damp(amount.current, active ? 1 : 0, 8, delta)
  })
  return amount
}

type ParticleSeed = {
  offset: number
  size: number
  phase: number
  rate: number
  bright: number
}

/** Deterministic per-particle variation so frames never allocate or re-randomize. */
function buildSeeds(count: number, salt: number): ParticleSeed[] {
  return Array.from({ length: count }, (_, index) => {
    const golden = (index * 0.6180339887 + salt * 0.3819660113) % 1
    const silver = (index * 0.7548776662 + salt * 0.1732050808) % 1
    const bronze = (index * 0.4142135623 + salt * 0.7320508075) % 1
    return {
      offset: golden,
      size: 0.62 + silver * 0.55,
      phase: bronze * Math.PI * 2,
      rate: silver,
      bright: bronze,
    }
  })
}

/* -------------------------------------------------------------------------- */
/* Shared visual pieces                                                       */
/* -------------------------------------------------------------------------- */

type GlowSpriteProps = {
  position?: Vec3
  scale: number | readonly [number, number]
  color: string
  opacity?: number
  pulse?: number
  active?: boolean
  animate?: boolean
  lift?: number
}

export function GlowSprite({ position, scale, color, opacity = 0.5, pulse = 0, active = false, animate = true, lift = 0.24 }: GlowSpriteProps) {
  const texture = useMemo(() => getGlowTexture(), [])
  const material = useRef<THREE.SpriteMaterial>(null)
  const hover = useHoverAmount(active)

  useFrame((state) => {
    if (!material.current) return
    const time = state.clock.elapsedTime
    const breathing = animate ? 1 + Math.sin(time * 1.6 + pulse) * 0.12 : 1
    material.current.opacity = (opacity + hover.current * lift) * breathing
  })

  if (!texture) return null
  const [width, height] = typeof scale === 'number' ? [scale, scale] : scale

  return (
    <sprite position={position ? [position[0], position[1], position[2]] : undefined} scale={[width, height, 1]} raycast={noRaycast}>
      <spriteMaterial
        ref={material}
        map={texture}
        color={color}
        transparent
        opacity={opacity}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        toneMapped={false}
      />
    </sprite>
  )
}

type OrbitRingProps = {
  radius: number
  color: string
  opacity?: number
  tube?: number
  tilt?: Vec3
  arc?: number
  speed?: number
  animate: boolean
}

function OrbitRing({ radius, color, opacity = 0.6, tube = 0.018, tilt = [1.15, 0.2, 0.3], arc = Math.PI * 1.4, speed = 0.2, animate }: OrbitRingProps) {
  const mesh = useRef<THREE.Mesh>(null)
  useFrame((_, delta) => {
    if (animate && mesh.current) mesh.current.rotation.z += delta * speed
  })

  return (
    <group rotation={[tilt[0], tilt[1], tilt[2]]}>
      <mesh ref={mesh} raycast={noRaycast}>
        <torusGeometry args={[radius, tube, 8, 96, arc]} />
        <meshBasicMaterial color={color} transparent opacity={opacity} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  )
}

type PulseRingProps = {
  position?: Vec3
  rotation?: Vec3
  color: string
  radius?: number
  duration?: number
  phase?: number
  animate: boolean
  active?: boolean
}

/** Expanding ring emitted when data reaches a node. Runs entirely in useFrame. */
function PulseRing({ position, rotation, color, radius = 0.8, duration = 3.4, phase = 0, animate, active = false }: PulseRingProps) {
  const mesh = useRef<THREE.Mesh>(null)
  const material = useRef<THREE.MeshBasicMaterial>(null)

  useFrame((state) => {
    const current = mesh.current
    const mat = material.current
    if (!current || !mat) return
    if (!animate) {
      current.scale.setScalar(radius)
      mat.opacity = 0.15 + (active ? 0.12 : 0)
      return
    }
    const cycle = ((state.clock.elapsedTime + phase) % duration) / duration
    if (cycle < 0.36) {
      const local = cycle / 0.36
      const eased = 1 - Math.pow(1 - local, 2.4)
      current.scale.setScalar(radius * (0.5 + eased * 0.85))
      mat.opacity = (1 - local) * (0.28 + (active ? 0.2 : 0))
    } else {
      current.scale.setScalar(radius)
      mat.opacity = 0
    }
  })

  return (
    <mesh
      ref={mesh}
      position={position ? [position[0], position[1], position[2]] : undefined}
      rotation={rotation ? [rotation[0], rotation[1], rotation[2]] : undefined}
      raycast={noRaycast}
    >
      <ringGeometry args={[0.965, 1, 72]} />
      <meshBasicMaterial ref={material} color={color} transparent opacity={0.2} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} toneMapped={false} />
    </mesh>
  )
}

type FloatGroupProps = {
  position: Vec3
  rotation?: Vec3
  phase?: number
  float?: number
  scaleBoost?: number
  active: boolean
  animate: boolean
  children: ReactNode
}

function FloatGroup({ position, rotation, phase = 0, float = 0.06, scaleBoost = 0.06, active, animate, children }: FloatGroupProps) {
  const group = useRef<THREE.Group>(null)
  const hover = useHoverAmount(active)

  useFrame((state) => {
    const current = group.current
    if (!current) return
    current.position.y = position[1] + (animate ? Math.sin(state.clock.elapsedTime * 0.55 + phase) * float : 0)
    current.scale.setScalar(1 + hover.current * scaleBoost)
  })

  return (
    <group
      ref={group}
      position={[position[0], position[1], position[2]]}
      rotation={rotation ? [rotation[0], rotation[1], rotation[2]] : undefined}
    >
      {children}
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/* Data sources                                                               */
/* -------------------------------------------------------------------------- */

function SourceDatabase({ active, animate }: { active: boolean; animate: boolean }) {
  return (
    <FloatGroup position={SOURCE_POSITIONS.database} rotation={[0.14, 0.55, -0.1]} phase={0.4} animate={animate} active={active}>
      <GlowSprite position={[0, 0, -0.2]} scale={1.7} color={PIPELINE_COLORS.electric} opacity={0.34} pulse={0.5} animate={animate} active={active} />
      <mesh position={[0, -0.14, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.18, 40]} />
        <meshStandardMaterial color="#123a7a" metalness={0.85} roughness={0.28} emissive="#1d4ed8" emissiveIntensity={0.34} envMapIntensity={1.2} />
      </mesh>
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.18, 40]} />
        <meshStandardMaterial color="#133f86" metalness={0.85} roughness={0.24} emissive="#1d4ed8" emissiveIntensity={0.4} envMapIntensity={1.3} />
      </mesh>
      <mesh position={[0, -0.02, 0]} rotation={[Math.PI / 2, 0, 0]} raycast={noRaycast}>
        <torusGeometry args={[0.405, 0.02, 8, 56]} />
        <meshBasicMaterial color={PIPELINE_COLORS.cyan} transparent opacity={0.8} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.23, 0]} rotation={[Math.PI / 2, 0, 0]} raycast={noRaycast}>
        <torusGeometry args={[0.4, 0.016, 8, 56]} />
        <meshBasicMaterial color={PIPELINE_COLORS.ice} transparent opacity={0.75} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
      </mesh>
    </FloatGroup>
  )
}

const TABLE_ROWS = [
  { y: 0.22, width: 0.72, color: '#7dd3fc' },
  { y: 0.08, width: 0.58, color: '#38bdf8' },
  { y: -0.07, width: 0.66, color: '#38bdf8' },
  { y: -0.22, width: 0.44, color: '#60a5fa' },
]

function SourceTable({ active, animate }: { active: boolean; animate: boolean }) {
  return (
    <FloatGroup position={SOURCE_POSITIONS.table} rotation={[-0.24, 0.5, 0.05]} phase={2.1} animate={animate} active={active}>
      <GlowSprite position={[0, 0, -0.2]} scale={1.8} color={PIPELINE_COLORS.electric} opacity={0.28} pulse={1.8} animate={animate} active={active} />
      <RoundedBox args={[1.05, 0.78, 0.06]} radius={0.07} smoothness={3}>
        <meshPhysicalMaterial
          color="#071c40"
          metalness={0.45}
          roughness={0.16}
          clearcoat={0.9}
          clearcoatRoughness={0.1}
          emissive="#1d4ed8"
          emissiveIntensity={0.22}
          transparent
          opacity={0.88}
          envMapIntensity={1.5}
        />
      </RoundedBox>
      {TABLE_ROWS.map((row) => (
        <mesh key={row.y} position={[-0.36 + row.width / 2, row.y, 0.052]} raycast={noRaycast}>
          <boxGeometry args={[row.width, 0.05, 0.014]} />
          <meshBasicMaterial color={row.color} transparent opacity={0.88} toneMapped={false} />
        </mesh>
      ))}
    </FloatGroup>
  )
}

function SourceApi({ active, animate }: { active: boolean; animate: boolean }) {
  return (
    <FloatGroup position={SOURCE_POSITIONS.api} rotation={[0.2, -0.35, -0.08]} phase={4.1} animate={animate} active={active}>
      <GlowSprite position={[0, 0, -0.15]} scale={1.5} color={PIPELINE_COLORS.cyan} opacity={0.3} pulse={2.2} animate={animate} active={active} />
      <mesh>
        <icosahedronGeometry args={[0.3, 1]} />
        <meshStandardMaterial color="#123a7a" metalness={0.82} roughness={0.24} emissive="#2563eb" emissiveIntensity={0.7} envMapIntensity={1.3} flatShading />
      </mesh>
      <OrbitRing radius={0.56} tube={0.014} tilt={[1.05, 0.25, 0.2]} arc={Math.PI * 1.35} speed={0.3} animate={animate} color={PIPELINE_COLORS.cyan} opacity={0.6} />
    </FloatGroup>
  )
}

export function DataSourceCluster({ binding, animate }: { binding: StageBinding; animate: boolean }) {
  return (
    <group {...interactionProps(binding)}>
      <SourceDatabase active={binding.active} animate={animate} />
      <SourceTable active={binding.active} animate={animate} />
      <SourceApi active={binding.active} animate={animate} />
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/* Ingestion / transport pipelines                                            */
/* -------------------------------------------------------------------------- */

type DataPipeProps = {
  spec: PipeSpec
  binding: StageBinding
  animate: boolean
  lowPower: boolean
}

export function DataPipe({ spec, binding, animate, lowPower }: DataPipeProps) {
  const { from, c1, c2, to, color, packets, sparks, speed } = spec
  const radius = 0.034
  const curve = useMemo(() => new THREE.CubicBezierCurve3(toVector(from), toVector(c1), toVector(c2), toVector(to)), [from, c1, c2, to])

  const segments = lowPower ? 32 : 60
  const tubeArgs = useMemo(() => [curve, segments, radius, 10, false] as TubeArgs, [curve, segments])
  const glowArgs = useMemo(() => [curve, Math.round(segments * 0.7), radius * 2.7, 8, false] as TubeArgs, [curve, segments])
  const hitArgs = useMemo(() => [curve, 24, 0.24, 6, false] as TubeArgs, [curve])

  const packetCount = lowPower ? Math.max(2, Math.round(packets * 0.65)) : packets
  const sparkCount = lowPower ? Math.max(3, Math.round(sparks * 0.65)) : sparks
  const packetSeeds = useMemo(() => buildSeeds(packetCount, 1.7), [packetCount])
  const sparkSeeds = useMemo(() => buildSeeds(sparkCount, 3.9), [sparkCount])

  const packetMesh = useRef<THREE.InstancedMesh>(null)
  const sparkMesh = useRef<THREE.InstancedMesh>(null)
  const packetMaterial = useRef<THREE.MeshBasicMaterial>(null)
  const sparkMaterial = useRef<THREE.MeshBasicMaterial>(null)
  const tubeMaterial = useRef<THREE.MeshStandardMaterial>(null)
  const glowMaterial = useRef<THREE.MeshBasicMaterial>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const hover = useHoverAmount(binding.active)

  // Per-instance tint is written once; brightness variation rides on the static color buffer.
  useLayoutEffect(() => {
    const tint = new THREE.Color()
    const base = new THREE.Color(color)
    const highlight = new THREE.Color('#e6fbff')
    const paint = (mesh: THREE.InstancedMesh | null, seeds: ParticleSeed[], mix: number) => {
      if (!mesh) return
      seeds.forEach((seed, index) => {
        tint.copy(base).lerp(highlight, mix + seed.bright * 0.45)
        mesh.setColorAt(index, tint)
      })
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    }
    paint(packetMesh.current, packetSeeds, 0.45)
    paint(sparkMesh.current, sparkSeeds, 0.12)
  }, [packetSeeds, sparkSeeds, color])

  useFrame((state) => {
    const time = animate ? state.clock.elapsedTime : 0
    const lift = hover.current

    if (tubeMaterial.current) tubeMaterial.current.emissiveIntensity = 0.95 + lift * 1.6
    if (glowMaterial.current) glowMaterial.current.opacity = 0.11 + lift * 0.16
    if (sparkMaterial.current) sparkMaterial.current.opacity = 0.86 + lift * 0.14
    if (packetMaterial.current) packetMaterial.current.opacity = 0.94 + lift * 0.06

    const boost = 1 + lift * 0.35

    const currentPackets = packetMesh.current
    if (currentPackets) {
      for (let index = 0; index < packetSeeds.length; index += 1) {
        const seed = packetSeeds[index]
        const progress = (seed.offset + time * speed * (0.9 + seed.rate * 0.2)) % 1
        curve.getPointAt(progress, dummy.position)
        dummy.rotation.set(time * 0.5 + seed.phase, time * 0.7 + seed.offset * 6, 0)
        dummy.scale.setScalar(seed.size * (0.9 + Math.sin(time * 2.1 + seed.phase) * 0.1) * boost)
        dummy.updateMatrix()
        currentPackets.setMatrixAt(index, dummy.matrix)
      }
      currentPackets.instanceMatrix.needsUpdate = true
    }

    const currentSparks = sparkMesh.current
    if (currentSparks) {
      for (let index = 0; index < sparkSeeds.length; index += 1) {
        const seed = sparkSeeds[index]
        const progress = (seed.offset + time * speed * (1.02 + seed.rate * 0.3)) % 1
        curve.getPointAt(progress, dummy.position)
        const twinkle = 0.72 + Math.sin(time * 3 + seed.phase) * 0.28
        dummy.rotation.set(0, 0, 0)
        dummy.scale.setScalar(seed.size * twinkle * boost)
        dummy.updateMatrix()
        currentSparks.setMatrixAt(index, dummy.matrix)
      }
      currentSparks.instanceMatrix.needsUpdate = true
    }
  })

  return (
    <group {...interactionProps(binding)}>
      <mesh raycast={noRaycast}>
        <tubeGeometry args={tubeArgs} />
        <meshStandardMaterial
          ref={tubeMaterial}
          color="#1e4ed8"
          emissive={color}
          emissiveIntensity={0.95}
          roughness={0.3}
          metalness={0.2}
          transparent
          opacity={0.9}
          toneMapped={false}
        />
      </mesh>
      <mesh raycast={noRaycast}>
        <tubeGeometry args={glowArgs} />
        <meshBasicMaterial
          ref={glowMaterial}
          color={color}
          transparent
          opacity={0.11}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <mesh>
        <tubeGeometry args={hitArgs} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} colorWrite={false} />
      </mesh>
      <instancedMesh ref={packetMesh} args={[undefined, undefined, packetCount]} frustumCulled={false} raycast={noRaycast}>
        <octahedronGeometry args={[0.085, 0]} />
        <meshBasicMaterial
          ref={packetMaterial}
          color="#ffffff"
          transparent
          opacity={0.94}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </instancedMesh>
      <instancedMesh ref={sparkMesh} args={[undefined, undefined, sparkCount]} frustumCulled={false} raycast={noRaycast}>
        <sphereGeometry args={[0.042, 8, 8]} />
        <meshBasicMaterial
          ref={sparkMaterial}
          color="#ffffff"
          transparent
          opacity={0.86}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </instancedMesh>
      <GlowSprite position={from} scale={0.42} color={color} opacity={0.3} pulse={0.5} animate={animate} active={binding.active} />
      <GlowSprite position={to} scale={0.5} color={color} opacity={0.32} pulse={1.5} animate={animate} active={binding.active} />
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/* Processing core                                                            */
/* -------------------------------------------------------------------------- */

const ORBIT_NODE_ANGLES = [0, 2.1, 4.2]

export function ProcessingCore({ binding, animate }: { binding: StageBinding; animate: boolean }) {
  const group = useRef<THREE.Group>(null)
  const coreMesh = useRef<THREE.Mesh>(null)
  const shellGroup = useRef<THREE.Group>(null)
  const coreMaterial = useRef<THREE.MeshStandardMaterial>(null)
  const shellMaterial = useRef<THREE.MeshBasicMaterial>(null)
  const orbiting = useRef<THREE.Group>(null)
  const hover = useHoverAmount(binding.active)

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime
    const lift = hover.current

    if (coreMaterial.current) coreMaterial.current.emissiveIntensity = 0.72 + Math.sin(time * 1.7) * 0.2 + lift * 0.9
    if (shellMaterial.current) shellMaterial.current.opacity = 0.17 + lift * 0.24
    if (group.current) group.current.scale.setScalar(1 + lift * 0.05)

    if (animate) {
      if (shellGroup.current) shellGroup.current.rotation.y += delta * 0.16
      if (coreMesh.current) {
        coreMesh.current.rotation.y -= delta * 0.32
        coreMesh.current.rotation.x += delta * 0.12
      }
      if (orbiting.current) orbiting.current.rotation.y += delta * 0.34
    }
  })

  return (
    <group position={[CORE_POSITION[0], CORE_POSITION[1], CORE_POSITION[2]]} {...interactionProps(binding)}>
      <GlowSprite position={[0, 0, -1.3]} scale={[6.4, 5]} color="#1d4ed8" opacity={0.16} pulse={0.4} animate={animate} active={binding.active} lift={0.06} />
      <group ref={group}>
        <GlowSprite position={[0, 0, -0.55]} scale={3.3} color={PIPELINE_COLORS.electric} opacity={0.34} pulse={0.6} animate={animate} active={binding.active} />
        <PulseRing radius={1.72} color={PIPELINE_COLORS.cyan} duration={3.8} phase={0.4} animate={animate} active={binding.active} />
        <mesh ref={coreMesh}>
          <icosahedronGeometry args={[0.52, 1]} />
          <meshStandardMaterial
            ref={coreMaterial}
            color="#0c3b8f"
            emissive="#1ea7e6"
            emissiveIntensity={0.72}
            roughness={0.22}
            metalness={0.25}
            envMapIntensity={1.8}
            flatShading
          />
        </mesh>
        <group ref={shellGroup}>
          <mesh>
            <icosahedronGeometry args={[1.14, 1]} />
            <meshPhysicalMaterial
              color="#8fd8ff"
              transparent
              opacity={0.09}
              roughness={0.06}
              metalness={0.1}
              clearcoat={1}
              clearcoatRoughness={0.08}
              envMapIntensity={1.6}
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh raycast={noRaycast}>
            <icosahedronGeometry args={[1.17, 1]} />
            <meshBasicMaterial
              ref={shellMaterial}
              color="#7dd3fc"
              wireframe
              transparent
              opacity={0.17}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              toneMapped={false}
            />
          </mesh>
        </group>
        <OrbitRing radius={1.48} tube={0.022} tilt={[1.15, 0.2, 0.3]} arc={Math.PI * 1.45} speed={0.28} animate={animate} color={PIPELINE_COLORS.sky} opacity={0.72} />
        <OrbitRing radius={1.78} tube={0.016} tilt={[-0.9, 0.6, 0]} arc={Math.PI * 1.15} speed={-0.18} animate={animate} color={PIPELINE_COLORS.electric} opacity={0.55} />
        <group rotation={[0.42, 0, 0.2]}>
          <group ref={orbiting}>
            {ORBIT_NODE_ANGLES.map((angle) => (
              <group key={angle} position={[Math.cos(angle) * 1.48, 0, Math.sin(angle) * 1.48]}>
                <mesh raycast={noRaycast}>
                  <sphereGeometry args={[0.075, 12, 12]} />
                  <meshBasicMaterial color="#bde9ff" toneMapped={false} />
                </mesh>
                <GlowSprite scale={0.65} color={PIPELINE_COLORS.cyan} opacity={0.6} animate={animate} active={binding.active} />
              </group>
            ))}
          </group>
        </group>
      </group>
      <pointLight color="#22d3ee" intensity={16} distance={6.5} decay={2} />
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/* Transformation node                                                        */
/* -------------------------------------------------------------------------- */

const TRANSFORM_BLOCKS = [0, 1, 2, 3]

export function TransformationNode({ binding, animate }: { binding: StageBinding; animate: boolean }) {
  const frame = useRef<THREE.Group>(null)
  const core = useRef<THREE.Mesh>(null)
  const blocks = useRef<THREE.Group>(null)
  const wireMaterial = useRef<THREE.MeshBasicMaterial>(null)
  const coreMaterial = useRef<THREE.MeshStandardMaterial>(null)
  const hover = useHoverAmount(binding.active)

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime
    const lift = hover.current

    if (frame.current) {
      if (animate) frame.current.rotation.y += delta * 0.34
      frame.current.scale.setScalar(1 + lift * 0.07)
    }
    if (animate && core.current) {
      core.current.rotation.y -= delta * 0.6
      core.current.rotation.x += delta * 0.24
    }
    if (animate && blocks.current) blocks.current.rotation.y -= delta * 0.5
    if (coreMaterial.current) coreMaterial.current.emissiveIntensity = 0.8 + Math.sin(time * 1.8 + 0.8) * 0.24 + lift * 0.9
    if (wireMaterial.current) wireMaterial.current.opacity = 0.28 + lift * 0.3
  })

  return (
    <group position={[TRANSFORM_POSITION[0], TRANSFORM_POSITION[1], TRANSFORM_POSITION[2]]} {...interactionProps(binding)}>
      <GlowSprite scale={1.65} color={PIPELINE_COLORS.cyan} opacity={0.3} pulse={0.9} animate={animate} active={binding.active} />
      <group ref={frame}>
        <mesh raycast={noRaycast}>
          <boxGeometry args={[0.42, 0.42, 0.42]} />
          <meshBasicMaterial
            ref={wireMaterial}
            color="#7dd3fc"
            wireframe
            transparent
            opacity={0.3}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
        <mesh raycast={noRaycast}>
          <boxGeometry args={[0.38, 0.38, 0.38]} />
          <meshPhysicalMaterial
            color="#8fd8ff"
            transparent
            opacity={0.07}
            roughness={0.06}
            metalness={0.1}
            clearcoat={1}
            clearcoatRoughness={0.08}
            envMapIntensity={1.5}
            depthWrite={false}
          />
        </mesh>
        <mesh ref={core}>
          <octahedronGeometry args={[0.16, 0]} />
          <meshStandardMaterial
            ref={coreMaterial}
            color="#0b3a82"
            emissive="#22d3ee"
            emissiveIntensity={0.8}
            roughness={0.2}
            metalness={0.35}
            flatShading
            envMapIntensity={1.6}
          />
        </mesh>
        <group ref={blocks}>
          {TRANSFORM_BLOCKS.map((index) => {
            const angle = (index / TRANSFORM_BLOCKS.length) * Math.PI * 2
            return (
              <mesh
                key={index}
                position={[Math.cos(angle) * 0.3, Math.sin(angle * 2) * 0.09, Math.sin(angle) * 0.3]}
                rotation={[angle, angle * 0.5, 0]}
                raycast={noRaycast}
              >
                <boxGeometry args={[0.07, 0.07, 0.07]} />
                <meshBasicMaterial color={index % 2 === 0 ? '#a5f3fc' : '#5eead4'} transparent opacity={0.9} toneMapped={false} />
              </mesh>
            )
          })}
        </group>
        <OrbitRing radius={0.36} tube={0.012} tilt={[1.25, 0.25, 0.4]} arc={Math.PI * 1.3} speed={0.35} animate={animate} color={PIPELINE_COLORS.sky} opacity={0.6} />
      </group>
      <PulseRing radius={0.5} color={PIPELINE_COLORS.cyan} duration={3.4} phase={1.1} animate={animate} active={binding.active} />
      <pointLight color="#22d3ee" intensity={5} distance={3} decay={2} />
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/* Data quality checkpoint                                                    */
/* -------------------------------------------------------------------------- */

export function QualityCheckpoint({ binding, animate }: { binding: StageBinding; animate: boolean }) {
  const group = useRef<THREE.Group>(null)
  const badgeMaterial = useRef<THREE.MeshStandardMaterial>(null)
  const checkMaterials = useRef<(THREE.MeshStandardMaterial | null)[]>([])
  const hover = useHoverAmount(binding.active)

  useFrame((state) => {
    const time = state.clock.elapsedTime
    const lift = hover.current

    if (group.current) {
      group.current.position.y = animate ? Math.sin(time * 0.7 + 2.4) * 0.03 : 0
      group.current.rotation.y = -0.13 + (animate ? Math.sin(time * 0.45) * 0.1 : 0)
      group.current.scale.setScalar(1 + lift * 0.07)
    }
    if (badgeMaterial.current) badgeMaterial.current.emissiveIntensity = 0.55 + Math.sin(time * 1.6 + 1.2) * 0.14 + lift * 0.7
    checkMaterials.current.forEach((material) => {
      if (!material) return
      material.emissiveIntensity = 1.25 + Math.sin(time * 2 + 0.4) * 0.22 + lift * 0.9
    })
  })

  return (
    <group position={[QUALITY_POSITION[0], QUALITY_POSITION[1], QUALITY_POSITION[2]]} {...interactionProps(binding)}>
      <GlowSprite scale={1.35} color={PIPELINE_COLORS.turquoise} opacity={0.3} pulse={1.6} animate={animate} active={binding.active} />
      <group ref={group}>
        <mesh>
          <circleGeometry args={[0.24, 44]} />
          <meshPhysicalMaterial
            color="#06214a"
            metalness={0.4}
            roughness={0.1}
            clearcoat={1}
            clearcoatRoughness={0.08}
            emissive="#0ea5e9"
            emissiveIntensity={0.22}
            transparent
            opacity={0.58}
            envMapIntensity={1.5}
          />
        </mesh>
        <mesh position={[0, 0, 0.02]}>
          <torusGeometry args={[0.245, 0.026, 12, 56]} />
          <meshStandardMaterial
            ref={badgeMaterial}
            color="#0d3a6e"
            metalness={0.85}
            roughness={0.2}
            emissive="#22d3ee"
            emissiveIntensity={0.55}
            envMapIntensity={1.5}
          />
        </mesh>
        <mesh position={[-0.064, -0.048, 0.045]} rotation={[0, 0, -0.876]}>
          <boxGeometry args={[0.145, 0.054, 0.045]} />
          <meshStandardMaterial
            ref={(material) => {
              checkMaterials.current[0] = material
            }}
            color="#0c5a62"
            emissive="#5eead4"
            emissiveIntensity={1.25}
            roughness={0.28}
            metalness={0.25}
          />
        </mesh>
        <mesh position={[0.054, 0.006, 0.045]} rotation={[0, 0, 0.94]}>
          <boxGeometry args={[0.3, 0.054, 0.045]} />
          <meshStandardMaterial
            ref={(material) => {
              checkMaterials.current[1] = material
            }}
            color="#0c5a62"
            emissive="#5eead4"
            emissiveIntensity={1.25}
            roughness={0.28}
            metalness={0.25}
          />
        </mesh>
        <OrbitRing radius={0.37} tube={0.011} tilt={[1.35, 0.15, 0.25]} arc={Math.PI * 1.2} speed={0.3} animate={animate} color={PIPELINE_COLORS.turquoise} opacity={0.55} />
      </group>
      <PulseRing radius={0.42} color={PIPELINE_COLORS.turquoise} duration={3} phase={0.2} animate={animate} active={binding.active} />
      <PulseRing radius={0.64} color={PIPELINE_COLORS.cyan} duration={3} phase={1.7} animate={animate} active={binding.active} />
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/* Data warehouse                                                             */
/* -------------------------------------------------------------------------- */

export function DataWarehouse({ binding, animate }: { binding: StageBinding; animate: boolean }) {
  const group = useRef<THREE.Group>(null)
  const tierRefs = useRef<(THREE.Group | null)[]>([])
  const tierMaterials = useRef<(THREE.MeshStandardMaterial | null)[]>([])
  const hover = useHoverAmount(binding.active)

  useFrame((state, delta) => {
    const lift = hover.current
    const time = state.clock.elapsedTime

    if (group.current) group.current.scale.setScalar(1 + lift * 0.045)
    tierRefs.current.forEach((tier, index) => {
      if (!tier) return
      if (animate) {
        tier.rotation.y += delta * WAREHOUSE_TIERS[index].speed * (1 + lift * 0.8)
        tier.position.y = WAREHOUSE_TIERS[index].y + Math.sin(time * 0.7 + index * 1.05) * 0.022
      }
    })
    tierMaterials.current.forEach((material) => {
      if (!material) return
      material.emissiveIntensity = 0.24 + lift * 0.55 + Math.sin(time * 1.5) * 0.04
    })
  })

  return (
    <group position={[WAREHOUSE_POSITION[0], WAREHOUSE_POSITION[1], WAREHOUSE_POSITION[2]]} {...interactionProps(binding)}>
      <group ref={group}>
        <GlowSprite position={[0, -0.6, -0.1]} scale={[3.4, 1.8]} color={PIPELINE_COLORS.cyan} opacity={0.34} pulse={1.1} animate={animate} active={binding.active} />
        <GlowSprite position={[0, 0.82, 0]} scale={1.5} color={PIPELINE_COLORS.turquoise} opacity={0.32} pulse={0.2} animate={animate} active={binding.active} />
        {WAREHOUSE_TIERS.map((tier, index) => (
          <group
            key={tier.y}
            position={[0, tier.y, 0]}
            ref={(element) => {
              tierRefs.current[index] = element
            }}
          >
            <mesh>
              <cylinderGeometry args={[tier.radius, tier.radius, 0.44, 56, 1]} />
              <meshStandardMaterial
                ref={(material) => {
                  tierMaterials.current[index] = material
                }}
                color="#0d2a63"
                metalness={0.92}
                roughness={0.18}
                emissive="#1d4ed8"
                emissiveIntensity={0.24}
                envMapIntensity={1.5}
              />
            </mesh>
            <mesh position={[0, 0.225, 0]} rotation={[Math.PI / 2, 0, 0]} raycast={noRaycast}>
              <torusGeometry args={[tier.radius + 0.004, 0.014, 8, 72]} />
              <meshBasicMaterial color="#67e8f9" transparent opacity={0.55} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
            </mesh>
            {Array.from({ length: tier.indicators }).map((_, indicatorIndex) => {
              const angle = (indicatorIndex / tier.indicators) * Math.PI * 2 + index * 0.7
              return (
                <mesh
                  key={indicatorIndex}
                  position={[Math.sin(angle) * (tier.radius + 0.004), 0, Math.cos(angle) * (tier.radius + 0.004)]}
                  rotation={[0, angle, 0]}
                  raycast={noRaycast}
                >
                  <boxGeometry args={[0.18, 0.05, 0.02]} />
                  <meshBasicMaterial
                    color={indicatorIndex % 2 === 0 ? '#99f6e4' : '#5eead4'}
                    transparent
                    opacity={indicatorIndex % 2 === 0 ? 0.85 : 0.45}
                    toneMapped={false}
                  />
                </mesh>
              )
            })}
          </group>
        ))}
        <PulseRing position={[0, 0.77, 0]} rotation={[-Math.PI / 2, 0, 0]} radius={0.68} color={PIPELINE_COLORS.cyan} duration={3.8} phase={0.7} animate={animate} active={binding.active} />
        <mesh position={[0, -0.82, 0]} rotation={[Math.PI / 2, 0, 0]} raycast={noRaycast}>
          <torusGeometry args={[1.15, 0.016, 8, 96]} />
          <meshBasicMaterial color={PIPELINE_COLORS.cyan} transparent opacity={0.45} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
        </mesh>
        <pointLight position={[0, 0.1, 0.9]} color="#2dd4bf" intensity={10} distance={5} decay={2} />
      </group>
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/* Analytics output panel                                                     */
/* -------------------------------------------------------------------------- */

const PANEL_GRIDLINES = [0.08, -0.26, -0.6]

export function AnalyticsPanel({ binding, animate }: { binding: StageBinding; animate: boolean }) {
  const group = useRef<THREE.Group>(null)
  const haloMaterial = useRef<THREE.MeshBasicMaterial>(null)
  const barRefs = useRef<(THREE.Mesh | null)[]>([])
  const endDot = useRef<THREE.Mesh>(null)
  const hover = useHoverAmount(binding.active)

  useFrame((state) => {
    const lift = hover.current
    const time = state.clock.elapsedTime

    if (group.current) {
      group.current.position.y = animate ? Math.sin(time * 0.5) * 0.055 : 0
      group.current.rotation.z = -0.02 + (animate ? Math.sin(time * 0.4) * 0.008 : 0)
      group.current.scale.setScalar(1 + lift * 0.03)
    }
    if (haloMaterial.current) haloMaterial.current.opacity = 0.24 + (animate ? Math.sin(time * 1.3) * 0.05 : 0) + lift * 0.28

    PANEL_BARS.forEach((bar, index) => {
      const mesh = barRefs.current[index]
      if (!mesh) return
      const pulse = animate ? 1 + Math.sin(time * 0.9 + index * 1.3) * 0.06 : 1
      const height = bar.height * pulse
      mesh.scale.y = height
      mesh.position.y = -0.6 + height / 2
    })

    if (endDot.current) {
      const pulse = animate ? 1 + Math.sin(time * 2.4) * 0.25 : 1
      endDot.current.scale.setScalar(1.25 * pulse * (1 + lift * 0.4))
    }
  })

  return (
    <group position={[PANEL_POSITION[0], PANEL_POSITION[1], PANEL_POSITION[2]]} {...interactionProps(binding)}>
      <group ref={group} rotation={[0.02, -0.22, -0.02]}>
        <GlowSprite position={[0, 0, -0.4]} scale={[4.2, 2.9]} color={PIPELINE_COLORS.electric} opacity={0.3} pulse={1.2} animate={animate} active={binding.active} />
        <RoundedBox args={[2.74, 1.8, 0.02]} radius={0.11} smoothness={3} position={[0, 0, -0.045]} raycast={noRaycast}>
          <meshBasicMaterial ref={haloMaterial} color={PIPELINE_COLORS.cyan} transparent opacity={0.24} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
        </RoundedBox>
        <RoundedBox args={[2.55, 1.6, 0.08]} radius={0.09} smoothness={4}>
          <meshPhysicalMaterial
            color="#081b45"
            metalness={0.55}
            roughness={0.08}
            clearcoat={1}
            clearcoatRoughness={0.08}
            emissive="#1d4ed8"
            emissiveIntensity={0.14}
            transparent
            opacity={0.9}
            envMapIntensity={1.7}
          />
        </RoundedBox>

        {/* window chrome */}
        {[
          { x: -1.1, color: '#5eead4' },
          { x: -0.97, color: '#38bdf8' },
          { x: -0.84, color: '#3b82f6' },
        ].map((dot) => (
          <mesh key={dot.x} position={[dot.x, 0.64, 0.046]} raycast={noRaycast}>
            <circleGeometry args={[0.038, 16]} />
            <meshBasicMaterial color={dot.color} toneMapped={false} />
          </mesh>
        ))}
        <mesh position={[0.62, 0.64, 0.046]} raycast={noRaycast}>
          <boxGeometry args={[0.86, 0.052, 0.012]} />
          <meshBasicMaterial color="#7dd3fc" transparent opacity={0.55} toneMapped={false} />
        </mesh>
        <mesh position={[0.02, 0.48, 0.046]} raycast={noRaycast}>
          <boxGeometry args={[2.16, 0.012, 0.01]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.3} toneMapped={false} />
        </mesh>

        {/* chart grid */}
        {PANEL_GRIDLINES.map((y) => (
          <mesh key={y} position={[0, y, 0.042]} raycast={noRaycast}>
            <boxGeometry args={[2.16, 0.009, 0.008]} />
            <meshBasicMaterial color="#38bdf8" transparent opacity={y === -0.6 ? 0.24 : 0.1} toneMapped={false} />
          </mesh>
        ))}

        {/* bar chart */}
        {PANEL_BARS.map((bar, index) => (
          <mesh
            key={bar.x}
            ref={(element) => {
              barRefs.current[index] = element
            }}
            position={[bar.x, -0.6 + bar.height / 2, 0.05]}
            scale={[1, bar.height, 1]}
            raycast={noRaycast}
          >
            <boxGeometry args={[0.14, 1, 0.045]} />
            <meshBasicMaterial color={bar.color} transparent opacity={0.92} toneMapped={false} />
          </mesh>
        ))}

        {/* trend line */}
        <Line points={PANEL_TREND} color="#5eead4" lineWidth={2} transparent opacity={0.95} />
        {PANEL_TREND.map((point, index) => (
          <mesh key={index} position={point} raycast={noRaycast}>
            <sphereGeometry args={[index === PANEL_TREND.length - 1 ? 0.05 : 0.032, 12, 12]} />
            <meshBasicMaterial color="#99f6e4" toneMapped={false} />
          </mesh>
        ))}
        <mesh ref={endDot} position={PANEL_TREND[PANEL_TREND.length - 1]} raycast={noRaycast}>
          <sphereGeometry args={[0.042, 12, 12]} />
          <meshBasicMaterial color="#ccfbf1" toneMapped={false} />
        </mesh>
        <GlowSprite position={[1.0, 0.22, 0.08]} scale={0.55} color={PIPELINE_COLORS.turquoise} opacity={0.65} pulse={0.8} animate={animate} active={binding.active} />
      </group>
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/* Ambient depth                                                              */
/* -------------------------------------------------------------------------- */

export function PipelineBackdrop({ animate }: { animate: boolean }) {
  return (
    <group>
      <OrbitRing radius={4.3} tube={0.01} tilt={[0.55, 0.35, 0]} arc={Math.PI * 1.2} speed={0.035} animate={animate} color="#1d4ed8" opacity={0.24} />
      <OrbitRing radius={3.35} tube={0.008} tilt={[-0.6, -0.2, 0.4]} arc={Math.PI * 0.95} speed={-0.045} animate={animate} color="#0ea5e9" opacity={0.18} />
    </group>
  )
}
