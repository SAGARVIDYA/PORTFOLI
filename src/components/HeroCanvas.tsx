import { Environment, Float, Lightformer } from '@react-three/drei'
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

const waveVertexShader = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying float vElevation;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float wave1 = sin(pos.x * 0.55 + uTime * 0.85) * cos(pos.y * 0.45 + uTime * 0.55) * 0.55;
    float wave2 = sin(pos.x * 1.15 - uTime * 0.6) * 0.2;
    pos.z += wave1 + wave2;
    vElevation = wave1 + wave2;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

const waveFragmentShader = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying float vElevation;

  void main() {
    vec3 cCyan = vec3(0.08, 0.72, 0.96);
    vec3 cViolet = vec3(0.58, 0.25, 0.96);
    vec3 cRose = vec3(0.95, 0.28, 0.55);

    float mixA = clamp(vUv.x + sin(uTime * 0.35) * 0.2, 0.0, 1.0);
    float mixB = clamp((vElevation + 0.65) * 0.75, 0.0, 1.0);

    vec3 color = mix(cCyan, cViolet, mixA);
    color = mix(color, cRose, mixB * 0.65);

    // Soft radial vignette fade
    float dist = distance(vUv, vec2(0.5, 0.5));
    float alpha = smoothstep(0.52, 0.14, dist) * 0.32;

    gl_FragColor = vec4(color, alpha);
  }
`

function AuroraShaderWave({ isMobile }: { isMobile: boolean }) {
  const materialRef = useRef<THREE.ShaderMaterial>(null)

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    [],
  )

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime
    }
  })

  return (
    <mesh
      position={[0.6, -2.35, -1.6]}
      rotation={[-Math.PI / 2.35, 0, -0.15]}
    >
      <planeGeometry
        args={[18, 10, isMobile ? 28 : 64, isMobile ? 16 : 32]}
      />
      <shaderMaterial
        ref={materialRef}
        vertexShader={waveVertexShader}
        fragmentShader={waveFragmentShader}
        uniforms={uniforms}
        transparent
        wireframe
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  )
}

interface ShardSpec {
  position: [number, number, number]
  scale: number
  color: string
  emissive: string
  kind: 'capsule' | 'octahedron' | 'box'
  speed: number
}

const DESKTOP_SHARDS: ShardSpec[] = [
  {
    position: [-2.1, 1.45, -0.8],
    scale: 0.26,
    color: '#38bdf8',
    emissive: '#0284c7',
    kind: 'capsule',
    speed: 1.5,
  },
  {
    position: [2.35, 1.55, -0.4],
    scale: 0.28,
    color: '#f43f5e',
    emissive: '#e11d48',
    kind: 'octahedron',
    speed: 1.8,
  },
  {
    position: [2.5, -1.2, 0.35],
    scale: 0.22,
    color: '#c084fc',
    emissive: '#9333ea',
    kind: 'box',
    speed: 1.3,
  },
  {
    position: [-1.55, -1.45, 0.4],
    scale: 0.2,
    color: '#fbbf24',
    emissive: '#d97706',
    kind: 'octahedron',
    speed: 2.0,
  },
  {
    position: [0.35, 2.1, -1.2],
    scale: 0.18,
    color: '#22d3ee',
    emissive: '#0891b2',
    kind: 'capsule',
    speed: 1.4,
  },
  {
    position: [-0.2, -1.85, -0.6],
    scale: 0.22,
    color: '#fb7185',
    emissive: '#e11d48',
    kind: 'box',
    speed: 1.6,
  },
]

const MOBILE_SHARDS: ShardSpec[] = DESKTOP_SHARDS.slice(0, 3)

function FloatingShards({ isMobile }: { isMobile: boolean }) {
  const shards = isMobile ? MOBILE_SHARDS : DESKTOP_SHARDS

  return (
    <group>
      {shards.map((shard, index) => (
        <Float
          key={index}
          speed={shard.speed}
          rotationIntensity={1.4}
          floatIntensity={1.1}
          position={shard.position}
        >
          <mesh scale={shard.scale} rotation={[index * 0.7, index * 0.5, 0]}>
            {shard.kind === 'capsule' && (
              <capsuleGeometry args={[0.55, 1.15, 8, 16]} />
            )}
            {shard.kind === 'octahedron' && (
              <octahedronGeometry args={[0.95, 0]} />
            )}
            {shard.kind === 'box' && <boxGeometry args={[1, 1, 1]} />}
            <meshPhysicalMaterial
              color={shard.color}
              emissive={shard.emissive}
              emissiveIntensity={0.45}
              metalness={0.55}
              roughness={0.12}
              iridescence={1}
              clearcoat={1}
            />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

function PrismaticSculpture({
  pointerRef,
  isMobile,
}: {
  pointerRef: MutableRefObject<PointerTarget>
  isMobile: boolean
}) {
  const sculptureRef = useRef<THREE.Group>(null)
  const knotRef = useRef<THREE.Mesh>(null)
  const cursorLightRef = useRef<THREE.PointLight>(null)

  useFrame((state, delta) => {
    if (!isMobile) {
      const targetCamX = pointerRef.current.x * 0.7
      const targetCamY = pointerRef.current.y * 0.45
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

      if (cursorLightRef.current) {
        cursorLightRef.current.position.x = THREE.MathUtils.lerp(
          cursorLightRef.current.position.x,
          1.4 + pointerRef.current.x * 3.5,
          0.08,
        )
        cursorLightRef.current.position.y = THREE.MathUtils.lerp(
          cursorLightRef.current.position.y,
          pointerRef.current.y * 2.8,
          0.08,
        )
      }
    }

    if (sculptureRef.current && !isMobile) {
      sculptureRef.current.rotation.x = THREE.MathUtils.lerp(
        sculptureRef.current.rotation.x,
        pointerRef.current.y * 0.35,
        0.05,
      )
      sculptureRef.current.rotation.y = THREE.MathUtils.lerp(
        sculptureRef.current.rotation.y,
        pointerRef.current.x * 0.4,
        0.05,
      )
    }

    if (knotRef.current) {
      knotRef.current.rotation.y += delta * 0.24
      knotRef.current.rotation.x += delta * 0.1
    }
  })

  return (
    <>
      <pointLight
        ref={cursorLightRef}
        position={[1.5, 1.2, 3.2]}
        intensity={4.5}
        distance={10}
        color="#38bdf8"
      />

      <group
        position={isMobile ? [0, 0.45, -0.35] : [1.6, 0.1, 0]}
        scale={isMobile ? 0.72 : 1}
      >
        <group ref={sculptureRef}>
          <Float
            speed={isMobile ? 1.2 : 1.6}
            rotationIntensity={0.35}
            floatIntensity={0.65}
          >
            {/* Sculpted Iridescent Liquid-Chrome TorusKnot */}
            <mesh ref={knotRef}>
              <torusKnotGeometry
                args={[
                  1.1,
                  0.34,
                  isMobile ? 100 : 220,
                  isMobile ? 20 : 44,
                  2,
                  3,
                ]}
              />
              <meshPhysicalMaterial
                color="#e0e7ff"
                metalness={0.28}
                roughness={0.07}
                iridescence={1}
                iridescenceIOR={1.45}
                iridescenceThicknessRange={[180, 620]}
                clearcoat={1}
                clearcoatRoughness={0.04}
                envMapIntensity={1.9}
              />
            </mesh>
          </Float>

          <FloatingShards isMobile={isMobile} />
        </group>
      </group>

      <AuroraShaderWave isMobile={isMobile} />
    </>
  )
}

export function HeroCanvasFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute top-1/2 right-[8%] h-80 w-80 -translate-y-1/2 rounded-full bg-gradient-to-tr from-sky-500/25 via-violet-500/25 to-rose-500/25 blur-3xl sm:h-[26rem] sm:w-[26rem]" />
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
          camera={{ position: [0, 0, 6.6], fov: 44 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
        >
          <ambientLight intensity={0.4} />
          <pointLight position={[5, 4, 4]} intensity={2.4} color="#38bdf8" />
          <pointLight position={[-4, -2, 3]} intensity={2.4} color="#f43f5e" />

          {/* Procedural studio light bars for glossy liquid-chrome reflections */}
          <Environment resolution={isMobile ? 128 : 256}>
            <group rotation={[-Math.PI / 4, 0, 0]}>
              <Lightformer
                form="rect"
                intensity={4.5}
                color="#38bdf8"
                scale={[10, 2.5, 1]}
                position={[0, 4, -4]}
              />
              <Lightformer
                form="rect"
                intensity={4.2}
                color="#f43f5e"
                scale={[8, 2.2, 1]}
                position={[5, -2, 2]}
                rotation={[0, -Math.PI / 2, 0]}
              />
              <Lightformer
                form="rect"
                intensity={3.6}
                color="#a855f7"
                scale={[8, 2.5, 1]}
                position={[-5, 1, 1]}
                rotation={[0, Math.PI / 2, 0]}
              />
              <Lightformer
                form="ring"
                intensity={2.2}
                color="#fef08a"
                scale={4}
                position={[2, 5, 3]}
              />
            </group>
          </Environment>

          <Suspense fallback={null}>
            <PrismaticSculpture pointerRef={pointerRef} isMobile={isMobile} />
            {!isMobile && (
              <EffectComposer multisampling={0}>
                <Bloom
                  intensity={0.4}
                  luminanceThreshold={0.78}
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
