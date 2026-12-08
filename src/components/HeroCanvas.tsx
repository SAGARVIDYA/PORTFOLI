import { Environment, Lightformer, RoundedBox, Sparkles } from '@react-three/drei'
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
import { type ActionPhase } from '../data/content'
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

function createRoomDust(count: number): Float32Array {
  const arr = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const h1 = Math.sin((i + 1) * 17.13) * 43758.5453
    const h2 = Math.sin((i + 1) * 63.71) * 43758.5453
    const h3 = Math.sin((i + 1) * 31.47) * 43758.5453
    arr[i * 3] = (h1 - Math.floor(h1) - 0.5) * 6.0
    arr[i * 3 + 1] = (h2 - Math.floor(h2)) * 3.4
    arr[i * 3 + 2] = (h3 - Math.floor(h3) - 0.5) * 5.0
  }
  return arr
}

function createScreenTexture(): {
  canvas: HTMLCanvasElement
  ctx: CanvasRenderingContext2D | null
  texture: THREE.CanvasTexture
} {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 160
  const ctx = canvas.getContext('2d')
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return { canvas, ctx, texture }
}

function drawCodeScreen(
  ctx: CanvasRenderingContext2D | null,
  phase: ActionPhase,
  elapsed: number,
) {
  if (!ctx) {
    return
  }
  const w = 256
  const h = 160

  ctx.fillStyle = '#0e0408'
  ctx.fillRect(0, 0, w, h)

  // Editor top bar
  ctx.fillStyle = '#1f0810'
  ctx.fillRect(0, 0, w, 20)
  ctx.fillStyle = '#e11d48'
  ctx.beginPath()
  ctx.arc(12, 10, 3.5, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#f3d57a'
  ctx.beginPath()
  ctx.arc(24, 10, 3.5, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#4ade80'
  ctx.beginPath()
  ctx.arc(36, 10, 3.5, 0, Math.PI * 2)
  ctx.fill()

  const scrollSpeed = phase === 'coding' ? 42 : 12
  const offset = (elapsed * scrollSpeed) % 18

  // Scrolling syntax-highlighted lines
  const widths = [110, 150, 85, 175, 130, 95, 160, 120]
  for (let i = 0; i < 8; i++) {
    const y = 30 + i * 14 - offset * 0.4
    if (y < 24 || y > h - 34) {
      continue
    }
    ctx.fillStyle =
      i % 3 === 0 ? '#f3d57a' : i % 3 === 1 ? '#fb7185' : '#94a3b8'
    ctx.fillRect(14 + (i % 2) * 14, y, widths[i % widths.length], 5)
  }

  // Bottom status bar showing problem -> coding -> solved!
  if (phase === 'walking' || phase === 'sitting') {
    ctx.fillStyle = '#9f1239'
    ctx.fillRect(12, h - 28, w - 24, 20)
    ctx.fillStyle = '#ffe4e6'
    ctx.font = 'bold 11px monospace'
    ctx.fillText('ERR 500 · DEBUG NEEDED', 20, h - 14)
  } else if (phase === 'coding') {
    ctx.fillStyle = '#451a03'
    ctx.fillRect(12, h - 28, w - 24, 20)
    const barW = ((elapsed % 4.2) / 4.2) * (w - 28)
    ctx.fillStyle = '#d4a23f'
    ctx.fillRect(14, h - 26, Math.min(w - 28, barW), 16)
    ctx.fillStyle = '#fffbeb'
    ctx.font = 'bold 11px monospace'
    ctx.fillText('SOLVING & COMPILING...', 20, h - 14)
  } else {
    ctx.fillStyle = '#f3d57a'
    ctx.fillRect(12, h - 28, w - 24, 20)
    ctx.fillStyle = '#16080b'
    ctx.font = 'bold 11px monospace'
    ctx.fillText('200 OK · SOLUTION SHIPPED!', 20, h - 14)
  }
}

function AnimeRoomAndCharacter({
  pointerRef,
  isMobile,
  onPhaseChange,
}: {
  pointerRef: MutableRefObject<PointerTarget>
  isMobile: boolean
  onPhaseChange?: (phase: ActionPhase) => void
}) {
  const dioramaRef = useRef<THREE.Group>(null)

  // Character body joints
  const charRootRef = useRef<THREE.Group>(null)
  const torsoRef = useRef<THREE.Group>(null)
  const headRef = useRef<THREE.Group>(null)
  const leftArmRef = useRef<THREE.Group>(null)
  const rightArmRef = useRef<THREE.Group>(null)
  const leftLegRef = useRef<THREE.Group>(null)
  const rightLegRef = useRef<THREE.Group>(null)
  const leftShinRef = useRef<THREE.Group>(null)
  const rightShinRef = useRef<THREE.Group>(null)

  // Props & effects
  const chairRef = useRef<THREE.Group>(null)
  const ideaBulbRef = useRef<THREE.Group>(null)
  const questionMarkRef = useRef<THREE.Group>(null)
  const victoryRingRef = useRef<THREE.Mesh>(null)
  const victoryRingMatRef = useRef<THREE.MeshBasicMaterial>(null)
  const dustRef = useRef<THREE.Points>(null)
  const floatingCodeRef = useRef<THREE.Group>(null)
  const sparkARef = useRef<THREE.Mesh>(null)
  const sparkBRef = useRef<THREE.Mesh>(null)
  const lampLightRef = useRef<THREE.PointLight>(null)
  const lampConeMatRef = useRef<THREE.MeshBasicMaterial>(null)
  const holoPanelLeftRef = useRef<THREE.Group>(null)
  const holoPanelRightRef = useRef<THREE.Group>(null)
  const pcStripMatRef = useRef<THREE.MeshStandardMaterial>(null)

  const lastPhaseRef = useRef<ActionPhase>('walking')
  const frameCounterRef = useRef(0)

  const monitorMatARef = useRef<THREE.MeshBasicMaterial>(null)
  const monitorMatBRef = useRef<THREE.MeshBasicMaterial>(null)
  const screenAssetRef = useRef<ReturnType<typeof createScreenTexture> | null>(
    null,
  )

  const dustPositions = useMemo(
    () => createRoomDust(isMobile ? 28 : 75),
    [isMobile],
  )

  useEffect(() => {
    const asset = createScreenTexture()
    drawCodeScreen(asset.ctx, 'walking', 0)
    asset.texture.needsUpdate = true
    screenAssetRef.current = asset

    if (monitorMatARef.current) {
      monitorMatARef.current.map = asset.texture
      monitorMatARef.current.needsUpdate = true
    }
    if (monitorMatBRef.current) {
      monitorMatBRef.current.map = asset.texture
      monitorMatBRef.current.needsUpdate = true
    }

    return () => {
      asset.texture.dispose()
      screenAssetRef.current = null
    }
  }, [])

  useFrame((state, delta) => {
    const elapsed = state.clock.elapsedTime
    const cycle = elapsed % 12.0

    // 4-Act Anime Story Cycle:
    // 0.0 - 3.0s: Walking in & thinking over the bug
    // 3.0 - 4.3s: Turning & sitting into the chair
    // 4.3 - 8.5s: Rapid coding & debugging
    // 8.5 - 12.0s: Eureka! Solution achieved & victory celebration
    const phase: ActionPhase =
      cycle < 3.0
        ? 'walking'
        : cycle < 4.3
          ? 'sitting'
          : cycle < 8.5
            ? 'coding'
            : 'achieved'

    if (phase !== lastPhaseRef.current) {
      lastPhaseRef.current = phase
      onPhaseChange?.(phase)
    }

    // Update live code screen texture every 4 frames for crisp 60fps
    frameCounterRef.current += 1
    if (frameCounterRef.current % 4 === 0 && screenAssetRef.current) {
      drawCodeScreen(screenAssetRef.current.ctx, phase, elapsed)
      screenAssetRef.current.texture.needsUpdate = true
    }

    // Smooth camera / diorama mouse parallax
    if (dioramaRef.current) {
      const targetRotY = isMobile ? -0.42 : -0.42 + pointerRef.current.x * 0.16
      const targetRotX = isMobile ? 0.1 : 0.1 - pointerRef.current.y * 0.08
      dioramaRef.current.rotation.y = THREE.MathUtils.lerp(
        dioramaRef.current.rotation.y,
        targetRotY,
        0.05,
      )
      dioramaRef.current.rotation.x = THREE.MathUtils.lerp(
        dioramaRef.current.rotation.x,
        targetRotX,
        0.05,
      )
    }

    if (dustRef.current) {
      dustRef.current.rotation.y += delta * 0.03
    }

    if (floatingCodeRef.current) {
      floatingCodeRef.current.rotation.y = Math.sin(elapsed * 0.7) * 0.25
      floatingCodeRef.current.position.y = 2.05 + Math.sin(elapsed * 1.6) * 0.08
    }

    // Character Root + Joint Animation
    if (
      charRootRef.current &&
      torsoRef.current &&
      headRef.current &&
      leftArmRef.current &&
      rightArmRef.current &&
      leftLegRef.current &&
      rightLegRef.current &&
      leftShinRef.current &&
      rightShinRef.current
    ) {
      if (cycle < 3.0) {
        // ACT 1: Walking across the room & pausing to think
        const walkMove = Math.min(1, cycle / 2.0)
        const stride = cycle < 2.0 ? Math.sin(cycle * 9.5) : 0
        const bob = cycle < 2.0 ? Math.abs(Math.sin(cycle * 9.5)) * 0.05 : 0

        charRootRef.current.position.x = THREE.MathUtils.lerp(1.55, 0.28, walkMove)
        charRootRef.current.position.z = THREE.MathUtils.lerp(0.85, 0.36, walkMove)
        charRootRef.current.position.y = bob
        charRootRef.current.rotation.y = THREE.MathUtils.lerp(
          charRootRef.current.rotation.y,
          cycle < 2.0 ? -2.1 : -2.65,
          0.1,
        )

        torsoRef.current.rotation.x = cycle < 2.0 ? 0.06 : 0.12
        headRef.current.rotation.y =
          cycle < 2.0 ? 0 : Math.sin((cycle - 2.0) * 4) * 0.25
        headRef.current.rotation.x = cycle < 2.0 ? 0 : 0.12

        // Stride legs
        leftLegRef.current.rotation.x = stride * 0.55
        rightLegRef.current.rotation.x = -stride * 0.55
        leftShinRef.current.rotation.x = Math.max(0, -stride * 0.45)
        rightShinRef.current.rotation.x = Math.max(0, stride * 0.45)

        // Arms swing while walking, then hand-on-chin thinking
        if (cycle < 2.0) {
          leftArmRef.current.rotation.x = -stride * 0.45
          rightArmRef.current.rotation.x = stride * 0.45
          leftArmRef.current.rotation.z = 0.08
          rightArmRef.current.rotation.z = -0.08
        } else {
          leftArmRef.current.rotation.x = THREE.MathUtils.lerp(
            leftArmRef.current.rotation.x,
            -0.25,
            0.12,
          )
          rightArmRef.current.rotation.x = THREE.MathUtils.lerp(
            rightArmRef.current.rotation.x,
            -1.45,
            0.12,
          )
          rightArmRef.current.rotation.z = -0.22
        }
      } else if (cycle < 4.3) {
        // ACT 2: Turning and sitting down into the ergonomic chair
        const s = (cycle - 3.0) / 1.3
        const ease = s * s * (3 - 2 * s)

        charRootRef.current.position.x = THREE.MathUtils.lerp(0.28, 0.05, ease)
        charRootRef.current.position.z = THREE.MathUtils.lerp(0.36, 0.26, ease)
        charRootRef.current.position.y = THREE.MathUtils.lerp(0, -0.32, ease)
        charRootRef.current.rotation.y = THREE.MathUtils.lerp(
          charRootRef.current.rotation.y,
          -2.88,
          0.14,
        )

        // Bend hips & knees to sit
        leftLegRef.current.rotation.x = THREE.MathUtils.lerp(0, -1.42, ease)
        rightLegRef.current.rotation.x = THREE.MathUtils.lerp(0, -1.42, ease)
        leftShinRef.current.rotation.x = THREE.MathUtils.lerp(0, 1.42, ease)
        rightShinRef.current.rotation.x = THREE.MathUtils.lerp(0, 1.42, ease)

        torsoRef.current.rotation.x = THREE.MathUtils.lerp(0.12, 0.18, ease)
        headRef.current.rotation.y = THREE.MathUtils.lerp(
          headRef.current.rotation.y,
          0,
          0.14,
        )
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(
          leftArmRef.current.rotation.x,
          -0.9,
          0.14,
        )
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(
          rightArmRef.current.rotation.x,
          -0.9,
          0.14,
        )
        leftArmRef.current.rotation.z = 0.08
        rightArmRef.current.rotation.z = -0.08
      } else if (cycle < 8.5) {
        // ACT 3: Rapid Anime Coding Montage!
        const c = cycle - 4.3
        charRootRef.current.position.set(0.05, -0.32, 0.26)
        charRootRef.current.rotation.y = -2.88

        leftLegRef.current.rotation.x = -1.42
        rightLegRef.current.rotation.x = -1.42
        leftShinRef.current.rotation.x = 1.42
        rightShinRef.current.rotation.x = 1.42

        torsoRef.current.rotation.x = 0.24 + Math.sin(c * 8) * 0.03
        headRef.current.rotation.x = 0.16 + Math.sin(c * 12) * 0.04
        headRef.current.rotation.y = Math.sin(c * 2.5) * 0.12

        // Fast typing alternating arms
        leftArmRef.current.rotation.x = -1.05 + Math.sin(c * 22) * 0.18
        rightArmRef.current.rotation.x = -1.05 + Math.cos(c * 22) * 0.18
        leftArmRef.current.rotation.z = 0.1
        rightArmRef.current.rotation.z = -0.1
      } else {
        // ACT 4: EUREKA! Solution achieved — lean back & celebrate, then prep loop
        const v = (cycle - 8.5) / 3.5
        const celebrate = v < 0.72 ? Math.sin((v / 0.72) * Math.PI) : 0
        const standReset = v >= 0.72 ? (v - 0.72) / 0.28 : 0

        charRootRef.current.position.x = THREE.MathUtils.lerp(
          0.05,
          1.55,
          standReset * standReset,
        )
        charRootRef.current.position.z = THREE.MathUtils.lerp(
          0.26,
          0.85,
          standReset * standReset,
        )
        charRootRef.current.position.y = THREE.MathUtils.lerp(
          -0.32,
          0,
          standReset,
        )
        charRootRef.current.rotation.y = THREE.MathUtils.lerp(
          -2.88,
          -2.1,
          standReset,
        )

        leftLegRef.current.rotation.x = THREE.MathUtils.lerp(
          -1.42,
          0,
          standReset,
        )
        rightLegRef.current.rotation.x = THREE.MathUtils.lerp(
          -1.42,
          0,
          standReset,
        )
        leftShinRef.current.rotation.x = THREE.MathUtils.lerp(
          1.42,
          0,
          standReset,
        )
        rightShinRef.current.rotation.x = THREE.MathUtils.lerp(
          1.42,
          0,
          standReset,
        )

        torsoRef.current.rotation.x = THREE.MathUtils.lerp(
          0.18,
          -0.16,
          celebrate,
        )
        headRef.current.rotation.x = -0.18 * celebrate
        headRef.current.rotation.y = Math.sin(v * 6) * 0.15 * celebrate

        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(
          -0.9,
          -2.55,
          celebrate,
        )
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(
          -0.9,
          -2.55,
          celebrate,
        )
        leftArmRef.current.rotation.z = 0.42 * celebrate
        rightArmRef.current.rotation.z = -0.42 * celebrate
      }
    }

    // Thinking indicator during Act 1 & 2
    if (questionMarkRef.current) {
      const showThink = cycle >= 1.8 && cycle < 4.2
      questionMarkRef.current.visible = showThink
      if (showThink) {
        questionMarkRef.current.position.y = 2.05 + Math.sin(elapsed * 5) * 0.08
        questionMarkRef.current.rotation.y += delta * 2.2
      }
    }

    // Eureka Golden Idea Star during Act 4
    if (ideaBulbRef.current) {
      const showIdea = cycle >= 8.5 && cycle < 11.2
      ideaBulbRef.current.visible = showIdea
      if (showIdea) {
        const p = (cycle - 8.5) / 2.7
        const pop = Math.sin(Math.min(1, p * 2.5) * (Math.PI / 2))
        ideaBulbRef.current.scale.setScalar(0.5 + pop * 0.65)
        ideaBulbRef.current.rotation.y += delta * 3.5
      }
    }

    // Typing keystroke sparks in Act 3
    if (sparkARef.current && sparkBRef.current) {
      const coding = cycle >= 4.3 && cycle < 8.5
      sparkARef.current.visible = coding
      sparkBRef.current.visible = coding
      if (coding) {
        const u1 = ((cycle - 4.3) * 2.2) % 1
        const u2 = ((cycle - 4.3) * 2.2 + 0.5) % 1
        sparkARef.current.position.set(-0.2 + u1 * 0.15, 0.85 + u1 * 0.55, -0.35)
        sparkBRef.current.position.set(0.15 - u2 * 0.15, 0.85 + u2 * 0.55, -0.45)
      }
    }

    // Victory Shockwave Ring across the desk
    if (victoryRingRef.current && victoryRingMatRef.current) {
      const showRing = cycle >= 8.5 && cycle < 11.0
      victoryRingRef.current.visible = showRing
      if (showRing) {
        const p = (cycle - 8.5) / 2.5
        const sc = 0.4 + p * 2.6
        victoryRingRef.current.scale.set(sc, sc, 1)
        victoryRingMatRef.current.opacity = Math.max(0, 0.85 * (1 - p))
      }
    }

    if (lampLightRef.current) {
      lampLightRef.current.intensity = phase === 'achieved' ? 4.8 : 3.1
    }

    if (lampConeMatRef.current) {
      lampConeMatRef.current.opacity =
        phase === 'achieved' ? 0.14 : phase === 'coding' ? 0.1 : 0.06
    }

    if (holoPanelLeftRef.current) {
      holoPanelLeftRef.current.position.y = 1.48 + Math.sin(elapsed * 1.4) * 0.06
      holoPanelLeftRef.current.visible = phase === 'coding' || phase === 'achieved'
    }

    if (holoPanelRightRef.current) {
      holoPanelRightRef.current.position.y =
        1.52 + Math.cos(elapsed * 1.4) * 0.06
      holoPanelRightRef.current.visible = phase === 'coding' || phase === 'achieved'
    }

    if (pcStripMatRef.current) {
      pcStripMatRef.current.emissiveIntensity =
        phase === 'achieved' ? 2.0 : 1.1 + Math.sin(elapsed * 5) * 0.3
    }

    // Subtle anime cinematic camera push-in during coding & pull-back on victory
    if (!isMobile) {
      const targetZ =
        phase === 'coding' ? 5.35 : phase === 'achieved' ? 5.95 : 5.75
      state.camera.position.z = THREE.MathUtils.lerp(
        state.camera.position.z,
        targetZ,
        0.025,
      )
    }
  })

  return (
    <group
      ref={dioramaRef}
      position={isMobile ? [0, -0.65, -0.4] : [1.35, -0.78, 0.15]}
      scale={isMobile ? 0.74 : 0.92}
    >
      {/* Room Floor */}
      <mesh position={[0, -0.05, 0]}>
        <RoundedBox args={[4.4, 0.1, 3.8]} radius={0.04} smoothness={2}>
          <meshStandardMaterial
            color="#19060c"
            roughness={0.55}
            metalness={0.3}
          />
        </RoundedBox>
      </mesh>
      {/* Gold Floor Trim */}
      <mesh position={[0, -0.08, 0]}>
        <boxGeometry args={[4.44, 0.03, 3.84]} />
        <meshStandardMaterial color="#d4a23f" metalness={0.85} roughness={0.25} />
      </mesh>
      {/* Subtle Floor Grid */}
      <gridHelper
        args={[3.6, 10, '#d4a23f', '#3b0c1a']}
        position={[0, 0.006, 0]}
      />

      {/* Back Wall */}
      <RoundedBox
        position={[0, 1.35, -1.85]}
        args={[4.4, 2.8, 0.1]}
        radius={0.04}
        smoothness={2}
      >
        <meshStandardMaterial color="#140409" roughness={0.75} metalness={0.2} />
      </RoundedBox>

      {/* Left Side Wall */}
      <RoundedBox
        position={[-2.15, 1.35, 0]}
        args={[0.1, 2.8, 3.8]}
        radius={0.04}
        smoothness={2}
      >
        <meshStandardMaterial color="#18050b" roughness={0.75} metalness={0.2} />
      </RoundedBox>

      {/* Wall Framed Neon Code Plaque on Back Wall */}
      <group position={[0.85, 1.85, -1.77]}>
        <RoundedBox args={[1.25, 0.72, 0.04]} radius={0.03} smoothness={2}>
          <meshStandardMaterial color="#2a0914" metalness={0.4} roughness={0.4} />
        </RoundedBox>
        <mesh position={[-0.2, 0, 0.03]} rotation={[0, 0, 0.4]}>
          <boxGeometry args={[0.05, 0.28, 0.02]} />
          <meshStandardMaterial
            color="#f3d57a"
            emissive="#f3d57a"
            emissiveIntensity={0.8}
          />
        </mesh>
        <mesh position={[0.2, 0, 0.03]} rotation={[0, 0, -0.4]}>
          <boxGeometry args={[0.05, 0.28, 0.02]} />
          <meshStandardMaterial
            color="#e11d48"
            emissive="#e11d48"
            emissiveIntensity={0.9}
          />
        </mesh>
      </group>

      {/* Coding Desk Setup along Back-Left */}
      <group position={[-0.55, 0, -0.95]}>
        {/* Tabletop */}
        <RoundedBox
          position={[0, 0.74, 0]}
          args={[2.15, 0.08, 0.96]}
          radius={0.03}
          smoothness={3}
        >
          <meshStandardMaterial color="#250912" metalness={0.45} roughness={0.35} />
        </RoundedBox>
        {/* Gold Desk Trim */}
        <mesh position={[0, 0.74, 0.485]}>
          <boxGeometry args={[2.15, 0.025, 0.015]} />
          <meshStandardMaterial color="#f3d57a" metalness={0.88} roughness={0.2} />
        </mesh>
        {/* Desk Legs */}
        {[-0.95, 0.95].map((x) =>
          [-0.38, 0.38].map((z) => (
            <mesh key={`${x}-${z}`} position={[x, 0.36, z]}>
              <cylinderGeometry args={[0.035, 0.035, 0.72, 10]} />
              <meshStandardMaterial color="#d4a23f" metalness={0.85} roughness={0.25} />
            </mesh>
          )),
        )}

        {/* Dual Coding Monitors with Live Code CanvasTexture */}
        <group position={[-0.22, 1.18, -0.22]} rotation={[0, 0.14, 0]}>
          <RoundedBox args={[1.05, 0.68, 0.04]} radius={0.02} smoothness={2}>
            <meshStandardMaterial color="#0d0306" metalness={0.75} roughness={0.2} />
          </RoundedBox>
          <mesh position={[0, 0, 0.024]}>
            <planeGeometry args={[0.96, 0.58]} />
            <meshBasicMaterial ref={monitorMatARef} color="#ffffff" />
          </mesh>
          <mesh position={[0, -0.39, -0.02]}>
            <boxGeometry args={[0.1, 0.14, 0.06]} />
            <meshStandardMaterial color="#d4a23f" metalness={0.85} roughness={0.2} />
          </mesh>
        </group>

        <group position={[0.72, 1.14, -0.14]} rotation={[0, -0.28, 0]}>
          <RoundedBox args={[0.78, 0.58, 0.04]} radius={0.02} smoothness={2}>
            <meshStandardMaterial color="#0d0306" metalness={0.75} roughness={0.2} />
          </RoundedBox>
          <mesh position={[0, 0, 0.024]}>
            <planeGeometry args={[0.7, 0.48]} />
            <meshBasicMaterial ref={monitorMatBRef} color="#ffffff" />
          </mesh>
        </group>

        {/* Glowing Keyboard */}
        <RoundedBox
          position={[0.05, 0.795, 0.2]}
          args={[0.72, 0.025, 0.24]}
          radius={0.01}
          smoothness={2}
        >
          <meshStandardMaterial
            color="#19080e"
            emissive="#d4a23f"
            emissiveIntensity={0.35}
          />
        </RoundedBox>

        {/* Coffee Mug */}
        <mesh position={[-0.82, 0.85, 0.18]}>
          <cylinderGeometry args={[0.065, 0.055, 0.14, 14]} />
          <meshStandardMaterial color="#f3d57a" metalness={0.6} roughness={0.25} />
        </mesh>

        {/* Warm Gold Desk Lamp */}
        <group position={[-0.92, 0.78, -0.28]}>
          <mesh position={[0, 0.25, 0]} rotation={[0, 0, -0.25]}>
            <cylinderGeometry args={[0.018, 0.018, 0.52, 8]} />
            <meshStandardMaterial color="#d4a23f" metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh position={[0.14, 0.48, 0.06]} rotation={[0.2, 0, 0.65]}>
            <coneGeometry args={[0.12, 0.16, 14]} />
            <meshStandardMaterial
              color="#f3d57a"
              emissive="#f59e0b"
              emissiveIntensity={0.85}
            />
          </mesh>
          <pointLight
            ref={lampLightRef}
            position={[0.16, 0.35, 0.1]}
            intensity={3.1}
            distance={3.8}
            color="#f3d57a"
          />
          {/* Volumetric-style Golden Lamp Beam Cone */}
          <mesh
            position={[0.36, 0.14, 0.18]}
            rotation={[0.08, 0, -0.35]}
          >
            <coneGeometry args={[0.58, 0.88, 20, 1, true]} />
            <meshBasicMaterial
              ref={lampConeMatRef}
              color="#f3d57a"
              transparent
              opacity={0.08}
              side={THREE.DoubleSide}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>

        {/* Glowing PC Tower under the desk */}
        <group position={[0.78, 0.28, -0.05]}>
          <RoundedBox args={[0.32, 0.56, 0.58]} radius={0.03} smoothness={2}>
            <meshStandardMaterial color="#120408" metalness={0.7} roughness={0.25} />
          </RoundedBox>
          <mesh position={[-0.165, 0, 0.18]}>
            <boxGeometry args={[0.015, 0.44, 0.04]} />
            <meshStandardMaterial
              ref={pcStripMatRef}
              color="#f3d57a"
              emissive="#e11d48"
              emissiveIntensity={1.2}
            />
          </mesh>
        </group>
      </group>

      {/* Holographic Floating Code Panes during Coding & Victory */}
      <group
        ref={holoPanelLeftRef}
        position={[-1.45, 1.48, -0.45]}
        rotation={[0, 0.45, 0]}
        visible={false}
      >
        <RoundedBox args={[0.56, 0.38, 0.015]} radius={0.02} smoothness={2}>
          <meshBasicMaterial
            color="#f3d57a"
            transparent
            opacity={0.22}
            blending={THREE.AdditiveBlending}
          />
        </RoundedBox>
      </group>
      <group
        ref={holoPanelRightRef}
        position={[0.55, 1.52, -0.82]}
        rotation={[0, -0.35, 0]}
        visible={false}
      >
        <RoundedBox args={[0.52, 0.34, 0.015]} radius={0.02} smoothness={2}>
          <meshBasicMaterial
            color="#e11d48"
            transparent
            opacity={0.26}
            blending={THREE.AdditiveBlending}
          />
        </RoundedBox>
      </group>

      {/* Swivel Developer Chair */}
      <group ref={chairRef} position={[0.04, 0, 0.28]} rotation={[0, -2.88, 0]}>
        {/* Base & stem */}
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.26, 0.28, 0.05, 14]} />
          <meshStandardMaterial color="#2a0a14" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.24, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.36, 10]} />
          <meshStandardMaterial color="#d4a23f" metalness={0.85} roughness={0.2} />
        </mesh>
        {/* Seat cushion */}
        <RoundedBox
          position={[0, 0.45, 0]}
          args={[0.56, 0.08, 0.54]}
          radius={0.03}
          smoothness={2}
        >
          <meshStandardMaterial color="#be123c" roughness={0.45} metalness={0.2} />
        </RoundedBox>
        {/* Backrest */}
        <RoundedBox
          position={[0, 0.82, -0.24]}
          args={[0.52, 0.68, 0.08]}
          radius={0.03}
          smoothness={2}
        >
          <meshStandardMaterial color="#9f1239" roughness={0.45} metalness={0.2} />
        </RoundedBox>
      </group>

      {/* Full-Body Articulated Anime Developer Character */}
      <group ref={charRootRef} position={[1.55, 0, 0.85]} rotation={[0, -2.1, 0]}>
        {/* Hip / Pelvis Anchor at y=0.78 */}
        <group position={[0, 0.78, 0]}>
          {/* Left Leg + Knee/Shin + Sneaker */}
          <group ref={leftLegRef} position={[-0.13, 0, 0]}>
            <mesh position={[0, -0.19, 0]}>
              <capsuleGeometry args={[0.075, 0.26, 6, 12]} />
              <meshStandardMaterial color="#18121a" roughness={0.65} />
            </mesh>
            <group ref={leftShinRef} position={[0, -0.36, 0]}>
              <mesh position={[0, -0.18, 0]}>
                <capsuleGeometry args={[0.068, 0.25, 6, 12]} />
                <meshStandardMaterial color="#18121a" roughness={0.65} />
              </mesh>
              <RoundedBox
                position={[0, -0.36, 0.05]}
                args={[0.13, 0.09, 0.22]}
                radius={0.03}
                smoothness={2}
              >
                <meshStandardMaterial color="#f3d57a" roughness={0.35} />
              </RoundedBox>
            </group>
          </group>

          {/* Right Leg + Knee/Shin + Sneaker */}
          <group ref={rightLegRef} position={[0.13, 0, 0]}>
            <mesh position={[0, -0.19, 0]}>
              <capsuleGeometry args={[0.075, 0.26, 6, 12]} />
              <meshStandardMaterial color="#18121a" roughness={0.65} />
            </mesh>
            <group ref={rightShinRef} position={[0, -0.36, 0]}>
              <mesh position={[0, -0.18, 0]}>
                <capsuleGeometry args={[0.068, 0.25, 6, 12]} />
                <meshStandardMaterial color="#18121a" roughness={0.65} />
              </mesh>
              <RoundedBox
                position={[0, -0.36, 0.05]}
                args={[0.13, 0.09, 0.22]}
                radius={0.03}
                smoothness={2}
              >
                <meshStandardMaterial color="#f3d57a" roughness={0.35} />
              </RoundedBox>
            </group>
          </group>

          {/* Torso */}
          <group ref={torsoRef} position={[0, 0.04, 0]}>
            <RoundedBox
              position={[0, 0.28, 0]}
              args={[0.46, 0.56, 0.28]}
              radius={0.1}
              smoothness={3}
            >
              <meshStandardMaterial color="#be123c" roughness={0.45} metalness={0.18} />
            </RoundedBox>

            {/* Gold Hoodie Collar / Accent Stripe */}
            <mesh position={[0, 0.52, 0.03]}>
              <torusGeometry args={[0.14, 0.028, 8, 20]} />
              <meshStandardMaterial color="#f3d57a" metalness={0.8} roughness={0.2} />
            </mesh>

            {/* Anime Head + Spiky Hair + Glasses */}
            <group ref={headRef} position={[0, 0.74, 0.02]}>
              <mesh>
                <sphereGeometry
                  args={[0.23, isMobile ? 16 : 26, isMobile ? 16 : 26]}
                />
                <meshStandardMaterial color="#fde8d7" roughness={0.45} />
              </mesh>

              {/* Anime Hair Crown + Spikes */}
              <mesh position={[0, 0.08, -0.02]}>
                <sphereGeometry
                  args={[
                    0.24,
                    isMobile ? 14 : 22,
                    isMobile ? 12 : 16,
                    0,
                    Math.PI * 2,
                    0,
                    Math.PI * 0.58,
                  ]}
                />
                <meshStandardMaterial color="#14070d" roughness={0.6} />
              </mesh>
              {/* Stylized Anime Front Spikes */}
              {[-0.1, 0, 0.1].map((sx, idx) => (
                <mesh
                  key={sx}
                  position={[sx, 0.22, 0.12]}
                  rotation={[0.55, 0, sx * -1.4]}
                >
                  <coneGeometry args={[0.065, 0.18 + (idx === 1 ? 0.04 : 0), 6]} />
                  <meshStandardMaterial color="#14070d" roughness={0.55} />
                </mesh>
              ))}

              {/* Expressive Glowing Gold Glasses */}
              <RoundedBox
                position={[0, 0.01, 0.2]}
                args={[0.32, 0.085, 0.06]}
                radius={0.02}
                smoothness={2}
              >
                <meshStandardMaterial
                  color="#f3d57a"
                  emissive="#f59e0b"
                  emissiveIntensity={0.55}
                  metalness={0.88}
                  roughness={0.18}
                />
              </RoundedBox>
            </group>

            {/* Left Arm */}
            <group ref={leftArmRef} position={[-0.3, 0.48, 0]}>
              <mesh position={[0, -0.18, 0]}>
                <capsuleGeometry args={[0.068, 0.28, 6, 10]} />
                <meshStandardMaterial color="#e11d48" roughness={0.45} />
              </mesh>
              <mesh position={[0, -0.38, 0.02]}>
                <sphereGeometry args={[0.072, 10, 10]} />
                <meshStandardMaterial color="#fde8d7" roughness={0.45} />
              </mesh>
            </group>

            {/* Right Arm */}
            <group ref={rightArmRef} position={[0.3, 0.48, 0]}>
              <mesh position={[0, -0.18, 0]}>
                <capsuleGeometry args={[0.068, 0.28, 6, 10]} />
                <meshStandardMaterial color="#e11d48" roughness={0.45} />
              </mesh>
              <mesh position={[0, -0.38, 0.02]}>
                <sphereGeometry args={[0.072, 10, 10]} />
                <meshStandardMaterial color="#fde8d7" roughness={0.45} />
              </mesh>
            </group>
          </group>
        </group>
      </group>

      {/* Anime Thinking "?" Indicator (clear above character!) */}
      <group ref={questionMarkRef} position={[0.55, 2.05, 0.35]} visible={false}>
        <mesh>
          <octahedronGeometry args={[0.14, 0]} />
          <meshStandardMaterial
            color="#e11d48"
            emissive="#e11d48"
            emissiveIntensity={1.4}
          />
        </mesh>
      </group>

      {/* Anime Eureka Golden Idea Star (Act 4) */}
      <group ref={ideaBulbRef} position={[0.05, 2.15, 0.26]} visible={false}>
        <mesh>
          <octahedronGeometry args={[0.18, 0]} />
          <meshStandardMaterial
            color="#f3d57a"
            emissive="#f3d57a"
            emissiveIntensity={1.8}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.3, 0.02, 8, 24]} />
          <meshStandardMaterial
            color="#f3d57a"
            emissive="#f3d57a"
            emissiveIntensity={1.4}
          />
        </mesh>
      </group>

      {/* Coding Keystroke Sparks */}
      <mesh ref={sparkARef} visible={false}>
        <sphereGeometry args={[0.045, 8, 8]} />
        <meshBasicMaterial color="#f3d57a" />
      </mesh>
      <mesh ref={sparkBRef} visible={false}>
        <sphereGeometry args={[0.045, 8, 8]} />
        <meshBasicMaterial color="#fb7185" />
      </mesh>

      {/* Victory Gold Shockwave Ring */}
      <mesh
        ref={victoryRingRef}
        position={[-0.3, 1.05, -0.35]}
        rotation={[Math.PI / 2, 0, 0]}
        visible={false}
      >
        <ringGeometry args={[0.42, 0.5, 36]} />
        <meshBasicMaterial
          ref={victoryRingMatRef}
          color="#f3d57a"
          transparent
          opacity={0.85}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Subtle Floating 3D Coding Symbols High Above Back-Right Corner */}
      <group ref={floatingCodeRef} position={[1.5, 2.05, -1.1]} scale={0.48}>
        <mesh position={[-0.45, 0, 0]} rotation={[0, 0, 0.45]}>
          <boxGeometry args={[0.12, 0.55, 0.12]} />
          <meshStandardMaterial color="#f3d57a" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[-0.45, -0.32, 0]} rotation={[0, 0, -0.45]}>
          <boxGeometry args={[0.12, 0.55, 0.12]} />
          <meshStandardMaterial color="#f3d57a" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.16, 0]} rotation={[0, 0, -0.25]}>
          <boxGeometry args={[0.1, 0.85, 0.12]} />
          <meshStandardMaterial
            color="#e11d48"
            emissive="#e11d48"
            emissiveIntensity={0.6}
          />
        </mesh>
        <mesh position={[0.45, 0, 0]} rotation={[0, 0, -0.45]}>
          <boxGeometry args={[0.12, 0.55, 0.12]} />
          <meshStandardMaterial color="#f3d57a" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[0.45, -0.32, 0]} rotation={[0, 0, 0.45]}>
          <boxGeometry args={[0.12, 0.55, 0.12]} />
          <meshStandardMaterial color="#f3d57a" metalness={0.85} roughness={0.2} />
        </mesh>
      </group>

      {/* Ambient Room Embers & Warm Bokeh Sparkles */}
      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dustPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#f3d57a"
          size={isMobile ? 0.045 : 0.032}
          sizeAttenuation
          transparent
          opacity={0.65}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <Sparkles
        count={isMobile ? 16 : 38}
        scale={[4.2, 2.6, 3.6]}
        position={[0, 1.2, 0]}
        size={1.8}
        speed={0.4}
        opacity={0.75}
        color="#f3d57a"
      />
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
          camera={{ position: [1.65, 2.05, 5.8], fov: 42 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
        >
          <ambientLight intensity={0.65} />
          <pointLight position={[4, 4.5, 4]} intensity={2.4} color="#f3d57a" />
          <pointLight position={[-3, 2, 3]} intensity={2.0} color="#e11d48" />

          <Environment resolution={128}>
            <Lightformer
              form="rect"
              intensity={3.0}
              color="#f3d57a"
              scale={[8, 2.5, 1]}
              position={[2, 4, 3]}
            />
            <Lightformer
              form="rect"
              intensity={3.0}
              color="#e11d48"
              scale={[8, 2.5, 1]}
              position={[-4, 1, 2]}
              rotation={[0, Math.PI / 2, 0]}
            />
          </Environment>

          <Suspense fallback={null}>
            <AnimeRoomAndCharacter
              pointerRef={pointerRef}
              isMobile={isMobile}
              onPhaseChange={onPhaseChange}
            />
            {!isMobile && (
              <EffectComposer multisampling={0}>
                <Bloom
                  intensity={0.34}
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
