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
    meshRef.current.rotation.y += delta * 0.2
    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      state.pointer.y * 0.22,
      0.05,
    )
    meshRef.current.rotation.z = THREE.MathUtils.lerp(
      meshRef.current.rotation.z,
      -state.pointer.x * 0.22,
      0.05,
    )
  })

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.6}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[1.55, 48, 48]} />
        <MeshDistortMaterial
          color="#18181b"
          emissive="#1e1b4b"
          emissiveIntensity={0.45}
          roughness={0.22}
          metalness={0.88}
          distort={0.38}
          speed={1.9}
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
      <div className="h-52 w-52 rounded-full border border-white/10 bg-gradient-to-br from-zinc-800/60 via-zinc-900/80 to-indigo-950/50" />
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
          <ambientLight intensity={0.6} />
          <pointLight position={[3.5, 3, 4]} intensity={3.0} color="#e4e4e7" />
          <pointLight position={[-3.5, -2.5, 3]} intensity={2.4} color="#818cf8" />

          <Suspense fallback={null}>
            <DistortedOrb />
          </Suspense>
        </Canvas>
      </div>
    </SphereErrorBoundary>
  )
}

export default AboutSphereCanvas
