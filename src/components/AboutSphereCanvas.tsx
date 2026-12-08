import { Float, MeshDistortMaterial } from '@react-three/drei'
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

class SphereErrorBoundary extends Component<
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

function DistortedOrb() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    if (!meshRef.current) {
      return
    }
    meshRef.current.rotation.y += delta * 0.22
    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      state.pointer.y * 0.25,
      0.05,
    )
    meshRef.current.rotation.z = THREE.MathUtils.lerp(
      meshRef.current.rotation.z,
      -state.pointer.x * 0.25,
      0.05,
    )
  })

  return (
    <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.65}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[1.55, 48, 48]} />
        <MeshDistortMaterial
          color="#0e172e"
          emissive="#3b1d6e"
          emissiveIntensity={0.55}
          roughness={0.22}
          metalness={0.85}
          distort={0.42}
          speed={2.1}
        />
      </mesh>
    </Float>
  )
}

function StaticSphereFallback() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center"
    >
      <div className="h-56 w-56 rounded-full border border-cyan-400/25 bg-gradient-to-br from-cyan-500/20 via-slate-900/70 to-violet-600/25 blur-[1px] shadow-[0_0_80px_-15px_rgba(168,85,247,0.45)]" />
    </div>
  )
}

export function AboutSphereCanvas() {
  const prefersReducedMotion = usePrefersReducedMotion()

  if (prefersReducedMotion) {
    return <StaticSphereFallback />
  }

  return (
    <SphereErrorBoundary fallback={<StaticSphereFallback />}>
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
          <ambientLight intensity={0.55} />
          <pointLight position={[3.5, 3, 4]} intensity={3.2} color="#22d3ee" />
          <pointLight position={[-3.5, -2.5, 3]} intensity={2.8} color="#a855f7" />

          <Suspense fallback={null}>
            <DistortedOrb />
          </Suspense>
        </Canvas>
      </div>
    </SphereErrorBoundary>
  )
}

export default AboutSphereCanvas
