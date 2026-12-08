import { Float } from '@react-three/drei'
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

function createOrbitPositions(
  count: number,
  minRadius: number,
  maxRadius: number,
  spreadY: number,
  seedOffset: number,
): Float32Array {
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const h1 = Math.sin((i + 1 + seedOffset) * 12.9898) * 43758.5453
    const h2 = Math.sin((i + 1 + seedOffset) * 78.233) * 43758.5453
    const h3 = Math.sin((i + 1 + seedOffset) * 39.425) * 43758.5453
    const r1 = h1 - Math.floor(h1)
    const r2 = h2 - Math.floor(h2)
    const r3 = h3 - Math.floor(h3)

    const angle = r1 * Math.PI * 2
    const radius = minRadius + r2 * (maxRadius - minRadius)
    const y = (r3 - 0.5) * spreadY

    positions[i * 3] = Math.cos(angle) * radius
    positions[i * 3 + 1] = y
    positions[i * 3 + 2] = Math.sin(angle) * radius
  }
  return positions
}

function OrbitingParticles({
  pointerRef,
  isMobile,
}: {
  pointerRef: MutableRefObject<PointerTarget>
  isMobile: boolean
}) {
  const primaryCloudRef = useRef<THREE.Points>(null)
  const secondaryCloudRef = useRef<THREE.Points>(null)

  const primaryCount = isMobile ? 42 : 160
  const secondaryCount = isMobile ? 28 : 110

  const primaryPositions = useMemo(
    () => createOrbitPositions(primaryCount, 2.35, 4.4, 1.8, 17),
    [primaryCount],
  )
  const secondaryPositions = useMemo(
    () => createOrbitPositions(secondaryCount, 2.6, 4.9, 2.4, 93),
    [secondaryCount],
  )

  useFrame((_, delta) => {
    if (primaryCloudRef.current) {
      primaryCloudRef.current.rotation.y += delta * 0.12
      if (!isMobile) {
        primaryCloudRef.current.rotation.x = THREE.MathUtils.lerp(
          primaryCloudRef.current.rotation.x,
          0.25 + pointerRef.current.y * 0.14,
          0.04,
        )
      }
    }

    if (secondaryCloudRef.current) {
      secondaryCloudRef.current.rotation.y -= delta * 0.08
      if (!isMobile) {
        secondaryCloudRef.current.rotation.z = THREE.MathUtils.lerp(
          secondaryCloudRef.current.rotation.z,
          -0.25 + pointerRef.current.x * 0.14,
          0.04,
        )
      }
    }
  })

  return (
    <group>
      <points ref={primaryCloudRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[primaryPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#d4d4d8"
          size={isMobile ? 0.045 : 0.036}
          sizeAttenuation
          transparent
          opacity={0.6}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <points ref={secondaryCloudRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[secondaryPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#818cf8"
          size={isMobile ? 0.05 : 0.042}
          sizeAttenuation
          transparent
          opacity={0.55}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  )
}

function InteractiveCore({
  pointerRef,
  isMobile,
}: {
  pointerRef: MutableRefObject<PointerTarget>
  isMobile: boolean
}) {
  const coreGroupRef = useRef<THREE.Group>(null)
  const wireframeRef = useRef<THREE.Mesh>(null)
  const ringOneRef = useRef<THREE.Mesh>(null)
  const ringTwoRef = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    if (!isMobile) {
      const targetCamX = pointerRef.current.x * 0.6
      const targetCamY = pointerRef.current.y * 0.4
      state.camera.position.x = THREE.MathUtils.lerp(
        state.camera.position.x,
        targetCamX,
        0.045,
      )
      state.camera.position.y = THREE.MathUtils.lerp(
        state.camera.position.y,
        targetCamY,
        0.045,
      )
      state.camera.lookAt(0, 0, 0)
    }

    if (coreGroupRef.current) {
      coreGroupRef.current.rotation.y += delta * 0.1
      if (!isMobile) {
        coreGroupRef.current.rotation.x = THREE.MathUtils.lerp(
          coreGroupRef.current.rotation.x,
          pointerRef.current.y * 0.22,
          0.05,
        )
        coreGroupRef.current.rotation.z = THREE.MathUtils.lerp(
          coreGroupRef.current.rotation.z,
          -pointerRef.current.x * 0.18,
          0.05,
        )
      }
    }

    if (wireframeRef.current) {
      wireframeRef.current.rotation.y -= delta * 0.14
      wireframeRef.current.rotation.x += delta * 0.06
    }

    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += delta * 0.22
    }

    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z -= delta * 0.16
    }
  })

  const icosahedronDetail = isMobile ? 0 : 1
  const ringSegments = isMobile ? 48 : 96

  return (
    <group
      position={isMobile ? [0, 0.35, -0.4] : [1.45, 0.05, 0]}
      scale={isMobile ? 0.78 : 1}
    >
      <Float
        speed={isMobile ? 1.0 : 1.4}
        rotationIntensity={isMobile ? 0.18 : 0.3}
        floatIntensity={isMobile ? 0.3 : 0.55}
      >
        <group ref={coreGroupRef}>
          <mesh>
            <icosahedronGeometry args={[1.22, icosahedronDetail]} />
            <meshStandardMaterial
              color="#141418"
              emissive="#1e1b4b"
              emissiveIntensity={0.35}
              roughness={0.3}
              metalness={0.88}
              flatShading
            />
          </mesh>

          <mesh ref={wireframeRef} scale={1.22}>
            <icosahedronGeometry args={[1.22, icosahedronDetail]} />
            <meshStandardMaterial
              color="#a1a1aa"
              emissive="#818cf8"
              emissiveIntensity={0.65}
              wireframe
              transparent
              opacity={0.42}
            />
          </mesh>

          <mesh ref={ringOneRef} rotation={[Math.PI / 2.6, 0.28, 0]}>
            <torusGeometry args={[2.15, 0.012, 10, ringSegments]} />
            <meshStandardMaterial
              color="#e4e4e7"
              emissive="#818cf8"
              emissiveIntensity={0.95}
            />
          </mesh>

          {!isMobile && (
            <mesh ref={ringTwoRef} rotation={[-Math.PI / 3.2, -0.4, 0]}>
              <torusGeometry args={[2.55, 0.01, 12, ringSegments]} />
              <meshStandardMaterial
                color="#71717a"
                emissive="#6366f1"
                emissiveIntensity={0.75}
              />
            </mesh>
          )}
        </group>

        <OrbitingParticles pointerRef={pointerRef} isMobile={isMobile} />
      </Float>
    </group>
  )
}

export function HeroCanvasFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute top-1/2 right-[8%] h-72 w-72 -translate-y-1/2 rounded-full border border-white/10 bg-gradient-to-br from-indigo-500/12 via-zinc-900/60 to-zinc-800/20 blur-[1px] sm:h-80 sm:w-80" />
      <div className="absolute top-1/2 right-[5%] hidden h-[25rem] w-[25rem] -translate-y-1/2 rounded-full border border-white/[0.06] sm:block" />
    </div>
  )
}

export function HeroCanvas() {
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
          camera={{ position: [0, 0, 6.8], fov: 44 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
        >
          <ambientLight intensity={0.55} />
          <pointLight position={[5, 4, 5]} intensity={2.6} color="#e4e4e7" />
          <pointLight position={[-4, -3, 3]} intensity={2.0} color="#818cf8" />

          <Suspense fallback={null}>
            <InteractiveCore pointerRef={pointerRef} isMobile={isMobile} />
            {!isMobile && (
              <EffectComposer multisampling={0}>
                <Bloom
                  intensity={0.28}
                  luminanceThreshold={0.85}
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
