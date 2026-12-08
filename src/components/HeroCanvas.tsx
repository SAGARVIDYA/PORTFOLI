import { Environment, Float, Lightformer, RoundedBox } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { Bloom, EffectComposer } from '@react-three/postprocessing'
import {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  type MutableRefObject,
  type ReactNode,
} from 'react'
import * as THREE from 'three'
import { useIsMobile } from '../hooks/useIsMobile'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export type ActionPhase = 'analyzing' | 'building' | 'achieved'

interface CanvasErrorBoundaryProps {
  fallback: ReactNode
  children: ReactNode
}

interface CanvasErrorBoundaryState {
  hasError: boolean
}

class CanvasErrorBoundary extends Component<
  CanvasErrorBoundaryProps,
  CanvasErrorBoundaryState
> {
  state: CanvasErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): CanvasErrorBoundaryState {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

interface PointerTarget {
  x: number
  y: number
}

function createEmberPositions(count: number): Float32Array {
  const arr = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const h1 = Math.sin((i + 1) * 19.31) * 43758.5453
    const h2 = Math.sin((i + 1) * 73.17) * 43758.5453
    const h3 = Math.sin((i + 1) * 41.89) * 43758.5453
    const r1 = h1 - Math.floor(h1)
    const r2 = h2 - Math.floor(h2)
    const r3 = h3 - Math.floor(h3)
    arr[i * 3] = (r1 - 0.5) * 6.5
    arr[i * 3 + 1] = (r2 - 0.5) * 5.2
    arr[i * 3 + 2] = (r3 - 0.5) * 3.5
  }
  return arr
}

function GoldEmbers({ isMobile }: { isMobile: boolean }) {
  const pointsRef = useRef<THREE.Points>(null)
  const count = isMobile ? 32 : 95
  const positions = useMemo(() => createEmberPositions(count), [count])

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.04
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#f3d57a"
        size={isMobile ? 0.05 : 0.038}
        sizeAttenuation
        transparent
        opacity={0.7}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function Floating3DIcons({ isMobile }: { isMobile: boolean }) {
  return (
    <group>
      {/* 3D Gold Code Brackets < /> */}
      <Float
        speed={1.8}
        rotationIntensity={0.5}
        floatIntensity={0.6}
        position={[-1.75, 1.35, 0.5]}
      >
        <group rotation={[0.15, 0.35, -0.1]} scale={0.55}>
          <mesh position={[-0.48, 0, 0]} rotation={[0, 0, 0.45]}>
            <boxGeometry args={[0.12, 0.58, 0.12]} />
            <meshStandardMaterial
              color="#f3d57a"
              metalness={0.85}
              roughness={0.2}
            />
          </mesh>
          <mesh position={[-0.48, -0.34, 0]} rotation={[0, 0, -0.45]}>
            <boxGeometry args={[0.12, 0.58, 0.12]} />
            <meshStandardMaterial
              color="#f3d57a"
              metalness={0.85}
              roughness={0.2}
            />
          </mesh>
          <mesh position={[0, -0.17, 0]} rotation={[0, 0, -0.25]}>
            <boxGeometry args={[0.1, 0.88, 0.12]} />
            <meshStandardMaterial
              color="#e11d48"
              emissive="#e11d48"
              emissiveIntensity={0.5}
              metalness={0.5}
              roughness={0.25}
            />
          </mesh>
          <mesh position={[0.48, 0, 0]} rotation={[0, 0, -0.45]}>
            <boxGeometry args={[0.12, 0.58, 0.12]} />
            <meshStandardMaterial
              color="#f3d57a"
              metalness={0.85}
              roughness={0.2}
            />
          </mesh>
          <mesh position={[0.48, -0.34, 0]} rotation={[0, 0, 0.45]}>
            <boxGeometry args={[0.12, 0.58, 0.12]} />
            <meshStandardMaterial
              color="#f3d57a"
              metalness={0.85}
              roughness={0.2}
            />
          </mesh>
        </group>
      </Float>

      {/* 3D Database / API Stack Icon */}
      <Float
        speed={1.5}
        rotationIntensity={0.45}
        floatIntensity={0.7}
        position={[1.95, 1.05, 0.35]}
      >
        <group rotation={[0.25, -0.4, 0.1]} scale={0.52}>
          {[-0.36, 0, 0.36].map((y, idx) => (
            <mesh key={y} position={[0, y, 0]}>
              <cylinderGeometry args={[0.62, 0.62, 0.22, isMobile ? 16 : 28]} />
              <meshStandardMaterial
                color={idx === 1 ? '#e11d48' : '#f3d57a'}
                emissive={idx === 1 ? '#be123c' : '#854d0e'}
                emissiveIntensity={0.35}
                metalness={0.75}
                roughness={0.22}
              />
            </mesh>
          ))}
        </group>
      </Float>

      {/* 3D AI Prism Node */}
      {!isMobile && (
        <Float
          speed={2.1}
          rotationIntensity={0.8}
          floatIntensity={0.7}
          position={[1.85, -1.25, 0.55]}
        >
          <group scale={0.48}>
            <mesh>
              <octahedronGeometry args={[0.7, 0]} />
              <meshStandardMaterial
                color="#f3d57a"
                emissive="#d97706"
                emissiveIntensity={0.45}
                metalness={0.85}
                roughness={0.18}
              />
            </mesh>
            <mesh rotation={[Math.PI / 3, 0.4, 0]}>
              <torusGeometry args={[1.05, 0.045, 10, 48]} />
              <meshStandardMaterial
                color="#e11d48"
                emissive="#e11d48"
                emissiveIntensity={0.7}
              />
            </mesh>
          </group>
        </Float>
      )}
    </group>
  )
}

function DeveloperActionStage({
  pointerRef,
  isMobile,
  onPhaseChange,
}: {
  pointerRef: MutableRefObject<PointerTarget>
  isMobile: boolean
  onPhaseChange?: (phase: ActionPhase) => void
}) {
  const stageRef = useRef<THREE.Group>(null)
  const torsoRef = useRef<THREE.Group>(null)
  const headRef = useRef<THREE.Group>(null)
  const leftArmRef = useRef<THREE.Group>(null)
  const rightArmRef = useRef<THREE.Group>(null)

  const problemGroupRef = useRef<THREE.Group>(null)
  const problemMatRef = useRef<THREE.MeshStandardMaterial>(null)
  const ringShockRef = useRef<THREE.Mesh>(null)
  const ringMatRef = useRef<THREE.MeshBasicMaterial>(null)
  const packetARef = useRef<THREE.Mesh>(null)
  const packetBRef = useRef<THREE.Mesh>(null)
  const screenMatRef = useRef<THREE.MeshStandardMaterial>(null)

  const lastPhaseRef = useRef<ActionPhase>('analyzing')

  const crimsonColor = useMemo(() => new THREE.Color('#e11d48'), [])
  const amberColor = useMemo(() => new THREE.Color('#f59e0b'), [])
  const goldColor = useMemo(() => new THREE.Color('#f3d57a'), [])

  useFrame((state, delta) => {
    const cycle = state.clock.elapsedTime % 9.0
    const nextPhase: ActionPhase =
      cycle < 3.0 ? 'analyzing' : cycle < 6.2 ? 'building' : 'achieved'

    if (nextPhase !== lastPhaseRef.current) {
      lastPhaseRef.current = nextPhase
      onPhaseChange?.(nextPhase)
    }

    // Subtle cursor parallax on the stage
    if (stageRef.current) {
      const targetRotY = isMobile ? -0.18 : -0.18 + pointerRef.current.x * 0.22
      const targetRotX = isMobile ? 0.08 : 0.08 - pointerRef.current.y * 0.14
      stageRef.current.rotation.y = THREE.MathUtils.lerp(
        stageRef.current.rotation.y,
        targetRotY,
        0.05,
      )
      stageRef.current.rotation.x = THREE.MathUtils.lerp(
        stageRef.current.rotation.x,
        targetRotX,
        0.05,
      )
    }

    // Character animation choreography across the 3 acts
    if (
      torsoRef.current &&
      headRef.current &&
      leftArmRef.current &&
      rightArmRef.current
    ) {
      if (cycle < 3.0) {
        // Act 1: Inspecting / debugging the problem
        const t = cycle / 3.0
        torsoRef.current.rotation.x = THREE.MathUtils.lerp(
          torsoRef.current.rotation.x,
          0.16,
          0.08,
        )
        headRef.current.rotation.y = Math.sin(t * Math.PI * 2) * 0.28
        headRef.current.rotation.x = 0.14

        // Left arm on desk, right arm thinking / adjusting
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(
          leftArmRef.current.rotation.x,
          -0.85,
          0.1,
        )
        leftArmRef.current.rotation.z = 0.12
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(
          rightArmRef.current.rotation.x,
          -1.45 + Math.sin(t * 8) * 0.12,
          0.1,
        )
        rightArmRef.current.rotation.z = -0.25
      } else if (cycle < 6.2) {
        // Act 2: Rapidly building & solving the problem
        const t = cycle - 3.0
        torsoRef.current.rotation.x = THREE.MathUtils.lerp(
          torsoRef.current.rotation.x,
          0.22,
          0.1,
        )
        headRef.current.rotation.y = THREE.MathUtils.lerp(
          headRef.current.rotation.y,
          0,
          0.1,
        )
        headRef.current.rotation.x = 0.2 + Math.sin(t * 10) * 0.04

        // Fast rhythmic typing arms
        leftArmRef.current.rotation.x = -0.95 + Math.sin(t * 18) * 0.18
        leftArmRef.current.rotation.z = 0.1
        rightArmRef.current.rotation.x = -0.95 + Math.cos(t * 18) * 0.18
        rightArmRef.current.rotation.z = -0.1
      } else {
        // Act 3: Problem solved! Triumphant victory raise
        const t = (cycle - 6.2) / 2.8
        const bounce = Math.sin(t * Math.PI)
        torsoRef.current.rotation.x = THREE.MathUtils.lerp(
          torsoRef.current.rotation.x,
          -0.1 * bounce,
          0.1,
        )
        headRef.current.rotation.y = Math.sin(t * 4) * 0.15
        headRef.current.rotation.x = -0.16 * bounce

        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(
          leftArmRef.current.rotation.x,
          -2.45 * bounce - 0.65 * (1 - bounce),
          0.14,
        )
        leftArmRef.current.rotation.z = 0.45 * bounce
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(
          rightArmRef.current.rotation.x,
          -2.55 * bounce - 0.65 * (1 - bounce),
          0.14,
        )
        rightArmRef.current.rotation.z = -0.45 * bounce
      }
    }

    // Problem -> Solution artifact animation
    if (problemGroupRef.current && problemMatRef.current) {
      if (cycle < 3.0) {
        // Chaotic red bug cube jittering
        problemGroupRef.current.position.y =
          1.05 + Math.sin(cycle * 6) * 0.06
        problemGroupRef.current.rotation.x += delta * 1.4
        problemGroupRef.current.rotation.z += delta * 1.1
        problemGroupRef.current.scale.setScalar(
          THREE.MathUtils.lerp(problemGroupRef.current.scale.x, 0.9, 0.1),
        )
        problemMatRef.current.color.lerp(crimsonColor, 0.12)
        problemMatRef.current.emissive.lerp(crimsonColor, 0.12)
        problemMatRef.current.emissiveIntensity = 1.2 + Math.sin(cycle * 10) * 0.4
      } else if (cycle < 6.2) {
        // Spinning faster and shifting crimson -> amber -> gold as code fixes it
        const p = (cycle - 3.0) / 3.2
        problemGroupRef.current.position.y = 1.05 + p * 0.25
        problemGroupRef.current.rotation.y += delta * (3.0 + p * 4.0)
        problemGroupRef.current.rotation.x = THREE.MathUtils.lerp(
          problemGroupRef.current.rotation.x,
          0.6,
          0.08,
        )
        problemGroupRef.current.rotation.z = THREE.MathUtils.lerp(
          problemGroupRef.current.rotation.z,
          0.6,
          0.08,
        )
        problemMatRef.current.color.lerp(amberColor, 0.08)
        problemMatRef.current.emissive.lerp(amberColor, 0.08)
        problemMatRef.current.emissiveIntensity = 1.3
      } else {
        // Radiant Gold Achievement Core floating serenely
        const p = (cycle - 6.2) / 2.8
        problemGroupRef.current.position.y = 1.32 + Math.sin(p * Math.PI) * 0.16
        problemGroupRef.current.rotation.y += delta * 1.6
        problemGroupRef.current.rotation.x = THREE.MathUtils.lerp(
          problemGroupRef.current.rotation.x,
          0,
          0.12,
        )
        problemGroupRef.current.rotation.z = THREE.MathUtils.lerp(
          problemGroupRef.current.rotation.z,
          Math.PI / 4,
          0.12,
        )
        problemGroupRef.current.scale.setScalar(
          THREE.MathUtils.lerp(problemGroupRef.current.scale.x, 1.15, 0.12),
        )
        problemMatRef.current.color.lerp(goldColor, 0.18)
        problemMatRef.current.emissive.lerp(goldColor, 0.18)
        problemMatRef.current.emissiveIntensity = 1.7
      }
    }

    // Code packets streaming from laptop to artifact during Act 2
    if (packetARef.current && packetBRef.current) {
      const building = cycle >= 3.0 && cycle < 6.2
      packetARef.current.visible = building
      packetBRef.current.visible = building
      if (building) {
        const u1 = ((cycle - 3.0) * 1.4) % 1
        const u2 = ((cycle - 3.0) * 1.4 + 0.5) % 1
        packetARef.current.position.set(
          -0.25 + u1 * 0.25,
          0.2 + u1 * 1.0,
          0.35 - u1 * 0.35,
        )
        packetBRef.current.position.set(
          0.25 - u2 * 0.25,
          0.2 + u2 * 1.0,
          0.35 - u2 * 0.35,
        )
      }
    }

    // Victory shockwave ring in Act 3
    if (ringShockRef.current && ringMatRef.current) {
      if (cycle >= 6.2) {
        const p = (cycle - 6.2) / 2.8
        ringShockRef.current.visible = true
        const scale = 0.5 + p * 2.2
        ringShockRef.current.scale.set(scale, scale, 1)
        ringMatRef.current.opacity = Math.max(0, 0.85 * (1 - p))
      } else {
        ringShockRef.current.visible = false
      }
    }

    // Monitor glow sync
    if (screenMatRef.current) {
      const targetColor =
        cycle < 3.0 ? crimsonColor : cycle < 6.2 ? amberColor : goldColor
      screenMatRef.current.emissive.lerp(targetColor, 0.08)
    }
  })

  return (
    <group
      ref={stageRef}
      position={isMobile ? [0, -0.15, -0.3] : [1.65, -0.25, 0]}
      scale={isMobile ? 0.78 : 0.96}
    >
      {/* Framed Oxblood & Gold Backdrop Card behind the 3D scene (matches Image 1!) */}
      <group position={[0.1, 0.25, -1.15]} rotation={[0.04, -0.12, 0.02]}>
        <RoundedBox args={[3.5, 4.3, 0.1]} radius={0.18} smoothness={4}>
          <meshStandardMaterial
            color="#20070e"
            metalness={0.35}
            roughness={0.55}
          />
        </RoundedBox>
        <mesh position={[0, 0, -0.02]}>
          <boxGeometry args={[3.56, 4.36, 0.04]} />
          <meshStandardMaterial
            color="#d4a23f"
            metalness={0.9}
            roughness={0.25}
          />
        </mesh>
      </group>

      {/* Floating Workstation Desk */}
      <group position={[0, -0.45, 0.15]}>
        <RoundedBox args={[2.35, 0.1, 1.15]} radius={0.04} smoothness={4}>
          <meshStandardMaterial
            color="#1b070d"
            metalness={0.5}
            roughness={0.35}
          />
        </RoundedBox>
        {/* Gold desk trim */}
        <mesh position={[0, -0.055, 0]}>
          <boxGeometry args={[2.38, 0.02, 1.18]} />
          <meshStandardMaterial
            color="#d4a23f"
            metalness={0.88}
            roughness={0.2}
          />
        </mesh>

        {/* Sleek Glowing Laptop / Holo-Display */}
        <group position={[0, 0.12, 0.18]}>
          {/* Keyboard base */}
          <RoundedBox args={[0.92, 0.04, 0.56]} radius={0.015} smoothness={2}>
            <meshStandardMaterial
              color="#271219"
              metalness={0.75}
              roughness={0.25}
            />
          </RoundedBox>
          {/* Screen angled toward developer */}
          <group position={[0, 0.3, -0.24]} rotation={[-0.25, 0, 0]}>
            <RoundedBox args={[0.94, 0.58, 0.035]} radius={0.02} smoothness={2}>
              <meshStandardMaterial
                color="#14070b"
                metalness={0.8}
                roughness={0.2}
              />
            </RoundedBox>
            <mesh position={[0, 0, 0.022]}>
              <planeGeometry args={[0.84, 0.48]} />
              <meshStandardMaterial
                ref={screenMatRef}
                color="#14050a"
                emissive="#f3d57a"
                emissiveIntensity={1.2}
              />
            </mesh>
          </group>
        </group>
      </group>

      {/* Articulated Stylized 3D Developer Character */}
      <group position={[0, -0.42, -0.42]}>
        {/* Torso */}
        <group ref={torsoRef} position={[0, 0.45, 0]}>
          {/* Crimson / Ivory Hoodie Torso */}
          <RoundedBox args={[0.72, 0.82, 0.44]} radius={0.16} smoothness={4}>
            <meshStandardMaterial
              color="#9f1239"
              metalness={0.25}
              roughness={0.45}
            />
          </RoundedBox>

          {/* Champagne Gold Collar Accent */}
          <mesh position={[0, 0.38, 0.04]}>
            <torusGeometry args={[0.2, 0.04, 10, 24]} />
            <meshStandardMaterial
              color="#f3d57a"
              metalness={0.85}
              roughness={0.2}
            />
          </mesh>

          {/* Head & Gold Visor */}
          <group ref={headRef} position={[0, 0.72, 0.04]}>
            <mesh>
              <sphereGeometry args={[0.29, isMobile ? 16 : 28, isMobile ? 16 : 28]} />
              <meshStandardMaterial
                color="#f5e6d3"
                roughness={0.4}
                metalness={0.1}
              />
            </mesh>
            {/* Stylized hair / cap */}
            <mesh position={[0, 0.14, -0.03]} rotation={[-0.18, 0, 0]}>
              <sphereGeometry
                args={[0.3, isMobile ? 16 : 24, isMobile ? 12 : 16, 0, Math.PI * 2, 0, Math.PI * 0.55]}
              />
              <meshStandardMaterial
                color="#19080e"
                roughness={0.6}
                metalness={0.2}
              />
            </mesh>
            {/* Gold Smart Glasses / Visor */}
            <RoundedBox
              position={[0, 0.02, 0.25]}
              args={[0.42, 0.12, 0.09]}
              radius={0.03}
              smoothness={2}
            >
              <meshStandardMaterial
                color="#f3d57a"
                emissive="#d97706"
                emissiveIntensity={0.65}
                metalness={0.9}
                roughness={0.15}
              />
            </RoundedBox>
          </group>

          {/* Left Articulated Arm */}
          <group ref={leftArmRef} position={[-0.46, 0.26, 0.02]}>
            <mesh position={[0, -0.24, 0]}>
              <capsuleGeometry args={[0.1, 0.38, 6, 12]} />
              <meshStandardMaterial
                color="#be123c"
                metalness={0.2}
                roughness={0.45}
              />
            </mesh>
            <mesh position={[0, -0.5, 0.04]}>
              <sphereGeometry args={[0.1, 12, 12]} />
              <meshStandardMaterial color="#f5e6d3" roughness={0.4} />
            </mesh>
          </group>

          {/* Right Articulated Arm */}
          <group ref={rightArmRef} position={[0.46, 0.26, 0.02]}>
            <mesh position={[0, -0.24, 0]}>
              <capsuleGeometry args={[0.1, 0.38, 6, 12]} />
              <meshStandardMaterial
                color="#be123c"
                metalness={0.2}
                roughness={0.45}
              />
            </mesh>
            <mesh position={[0, -0.5, 0.04]}>
              <sphereGeometry args={[0.1, 12, 12]} />
              <meshStandardMaterial color="#f5e6d3" roughness={0.4} />
            </mesh>
          </group>
        </group>
      </group>

      {/* Problem -> Solution Morphing Core above the Desk */}
      <group ref={problemGroupRef} position={[0, 1.08, 0.18]}>
        <mesh>
          <octahedronGeometry args={[0.36, 0]} />
          <meshStandardMaterial
            ref={problemMatRef}
            color="#e11d48"
            emissive="#e11d48"
            emissiveIntensity={1.2}
            metalness={0.75}
            roughness={0.2}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.5, 0.3, 0]}>
          <torusGeometry args={[0.56, 0.02, 8, 36]} />
          <meshStandardMaterial
            color="#f3d57a"
            emissive="#f3d57a"
            emissiveIntensity={0.8}
          />
        </mesh>
      </group>

      {/* Code Packet Orbs streaming during build act */}
      <mesh ref={packetARef} visible={false}>
        <sphereGeometry args={[0.06, 10, 10]} />
        <meshBasicMaterial color="#f3d57a" />
      </mesh>
      <mesh ref={packetBRef} visible={false}>
        <sphereGeometry args={[0.06, 10, 10]} />
        <meshBasicMaterial color="#fb7185" />
      </mesh>

      {/* Victory Gold Shockwave Ring */}
      <mesh
        ref={ringShockRef}
        position={[0, 1.32, 0.18]}
        rotation={[Math.PI / 2, 0, 0]}
        visible={false}
      >
        <ringGeometry args={[0.45, 0.54, 40]} />
        <meshBasicMaterial
          ref={ringMatRef}
          color="#f3d57a"
          transparent
          opacity={0.85}
          side={THREE.DoubleSide}
        />
      </mesh>

      <Floating3DIcons isMobile={isMobile} />
      <GoldEmbers isMobile={isMobile} />
    </group>
  )
}

export function HeroCanvasFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute top-1/2 right-[8%] h-80 w-72 -translate-y-1/2 rounded-3xl border border-[#d4a23f]/30 bg-gradient-to-b from-[#2b0812] to-[#110408]" />
    </div>
  )
}

export function HeroCanvas({
  onPhaseChange,
}: {
  onPhaseChange?: (phase: ActionPhase) => void
}) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const isMobile = useIsMobile()
  const pointerRef = useRef<PointerTarget>({ x: 0, y: 0 })

  useEffect(() => {
    if (prefersReducedMotion || isMobile) {
      return
    }

    const handlePointerMove = (event: PointerEvent) => {
      pointerRef.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointerRef.current.y = -((event.clientY / window.innerHeight) * 2 - 1)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [isMobile, prefersReducedMotion])

  if (prefersReducedMotion) {
    return <HeroCanvasFallback />
  }

  return (
    <CanvasErrorBoundary fallback={<HeroCanvasFallback />}>
      <div className="h-full w-full">
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.5]}
          camera={{ position: [0, 0.35, 6.2], fov: 44 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
        >
          <ambientLight intensity={0.6} />
          <pointLight position={[4, 4, 5]} intensity={2.6} color="#f3d57a" />
          <pointLight position={[-3, 1, 4]} intensity={2.2} color="#e11d48" />

          <Environment resolution={128}>
            <Lightformer
              form="rect"
              intensity={3.5}
              color="#f3d57a"
              scale={[8, 2.5, 1]}
              position={[2, 4, 3]}
            />
            <Lightformer
              form="rect"
              intensity={3.5}
              color="#e11d48"
              scale={[8, 2.5, 1]}
              position={[-4, 1, 2]}
              rotation={[0, Math.PI / 2, 0]}
            />
            <Lightformer
              form="rect"
              intensity={2.2}
              color="#fff7ed"
              scale={[6, 2, 1]}
              position={[0, 5, -3]}
            />
          </Environment>

          <Suspense fallback={null}>
            <DeveloperActionStage
              pointerRef={pointerRef}
              isMobile={isMobile}
              onPhaseChange={onPhaseChange}
            />
            {!isMobile && (
              <EffectComposer multisampling={0}>
                <Bloom
                  intensity={0.36}
                  luminanceThreshold={0.82}
                  luminanceSmoothing={0.35}
                  mipmapBlur
                />
              </EffectComposer>
            )}
          </Suspense>
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  )
}

export default HeroCanvas
