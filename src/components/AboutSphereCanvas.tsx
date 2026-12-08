import { Environment, Float, Lightformer } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { Component, Suspense, useRef, type ReactNode } from 'react'
import * as THREE from 'three'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

interface ErrorBoundaryProps {
  fallback: ReactNode
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

class RibbonErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

function TwistedPrismSculpture() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    if (!meshRef.current) {
      return
    }
    meshRef.current.rotation.y += delta * 0.28
    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      state.pointer.y * 0.3,
      0.05,
    )
    meshRef.current.rotation.z = THREE.MathUtils.lerp(
      meshRef.current.rotation.z,
      -state.pointer.x * 0.3,
      0.05,
    )
  })

  return (
    <Float speed={1.7} rotationIntensity={0.45} floatIntensity={0.65}>
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[1.02, 0.28, 160, 32, 3, 2]} />
        <meshPhysicalMaterial
          color="#e0e7ff"
          metalness={0.35}
          roughness={0.08}
          iridescence={1}
          iridescenceIOR={1.4}
          iridescenceThicknessRange={[200, 580]}
          clearcoat={1}
          clearcoatRoughness={0.05}
          envMapIntensity={1.8}
        />
      </mesh>
    </Float>
  )
}

function StaticPrismFallback() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center"
    >
      <div className="h-44 w-44 rounded-3xl rotate-12 bg-gradient-to-tr from-sky-500/25 via-violet-500/25 to-rose-500/25 blur-xl" />
    </div>
  )
}

export function AboutSphereCanvas() {
  const prefersReducedMotion = usePrefersReducedMotion()

  if (prefersReducedMotion) {
    return <StaticPrismFallback />
  }

  return (
    <RibbonErrorBoundary fallback={<StaticPrismFallback />}>
      <div className="h-full w-full">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 4.6], fov: 42 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
        >
          <ambientLight intensity={0.45} />
          <pointLight position={[3.5, 3, 4]} intensity={2.8} color="#38bdf8" />
          <pointLight position={[-3.5, -2.5, 3]} intensity={2.8} color="#f43f5e" />

          <Environment resolution={128}>
            <Lightformer
              form="rect"
              intensity={4}
              color="#38bdf8"
              scale={[8, 2, 1]}
              position={[0, 4, -3]}
            />
            <Lightformer
              form="rect"
              intensity={4}
              color="#f43f5e"
              scale={[6, 2, 1]}
              position={[4, -2, 2]}
              rotation={[0, -Math.PI / 2, 0]}
            />
            <Lightformer
              form="rect"
              intensity={3.5}
              color="#a855f7"
              scale={[6, 2, 1]}
              position={[-4, 1, 1]}
              rotation={[0, Math.PI / 2, 0]}
            />
          </Environment>

          <Suspense fallback={null}>
            <TwistedPrismSculpture />
          </Suspense>
        </Canvas>
      </div>
    </RibbonErrorBoundary>
  )
}

export default AboutSphereCanvas
