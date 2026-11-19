import { Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Canvas, extend, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  interactionGroups,
  useRopeJoint,
  useSphericalJoint,
  type RapierRigidBody,
} from '@react-three/rapier'
import { MeshLineGeometry, MeshLineMaterial } from 'meshline'
import * as THREE from 'three'
import { team } from '../team-data'

type Member = typeof team[number]

extend({ MeshLineGeometry, MeshLineMaterial })

declare module '@react-three/fiber' {
  interface ThreeElements {
    meshLineGeometry: any
    meshLineMaterial: any
  }
}

/* ---------- Tuning ---------- */
const CARD_W = 2.1                       // badge width  (bigger = larger badges)
const CARD_H = CARD_W / (640 / 900)      // keeps the badge ratio equal to the texture
const SPACING = 2.45                     // distance between badges (CARD_W + gap)
const ANCHOR_Y = 4                       // where the straps are pinned (above the view)
const CLIP_H = 0.36                      // clip height above the card
const ANCHOR_OFFSET = CARD_H / 2 + CLIP_H
const STRAP_WIDTH = 1.2                  // strap thickness (pixels-ish: 1.2 ≈ 24px)
const MAX_SPEED = 50
const MIN_SPEED = 0
const VIEW_H = 5.5                       // world height that must stay visible
const VIEW_CENTER_Y = 0.05

/* ---------- Canvas helpers ---------- */
function makeCanvas(w: number, h: number) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  return canvas
}

function roundRectPath(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function setSpacing(ctx: CanvasRenderingContext2D, value: string) {
  ;(ctx as any).letterSpacing = value
}

/* Front of the badge */
function drawFront(canvas: HTMLCanvasElement, member: Member, photo: HTMLImageElement | null) {
  const ctx = canvas.getContext('2d')!
  const { width: W, height: H } = canvas
  ctx.clearRect(0, 0, W, H)
  ctx.fillStyle = '#f7f5fa'
  ctx.fillRect(0, 0, W, H)

  // brand label
  ctx.fillStyle = '#7b6a9b'
  ctx.font = '600 22px "Courier New", monospace'
  ctx.textBaseline = 'alphabetic'
  ctx.textAlign = 'left'
  setSpacing(ctx, '3px')
  ctx.fillText('RABIO / ENGINEERING', 34, 50)
  setSpacing(ctx, '0px')

  // photo (object-fit: cover)
  const px = 28, py = 68, pw = 584, ph = 690
  ctx.save()
  roundRectPath(ctx, px, py, pw, ph, 14)
  ctx.clip()
  ctx.fillStyle = '#1d2333'
  ctx.fillRect(px, py, pw, ph)
  if (photo && photo.naturalWidth) {
    const scale = Math.max(pw / photo.naturalWidth, ph / photo.naturalHeight)
    const dw = photo.naturalWidth * scale
    const dh = photo.naturalHeight * scale
    ctx.drawImage(photo, px + (pw - dw) / 2, py + (ph - dh) / 2, dw, dh)
  }
  ctx.restore()

  // name + role
  ctx.fillStyle = '#17171c'
  ctx.font = '500 48px Inter, system-ui, sans-serif'
  ctx.fillText(member.name, 34, 820)
  ctx.fillStyle = '#7b6a9b'
  ctx.font = '400 30px Inter, system-ui, sans-serif'
  ctx.fillText(member.role, 34, 866)

  // border
  ctx.strokeStyle = '#cfc6dc'
  ctx.lineWidth = 4
  roundRectPath(ctx, 2, 2, W - 4, H - 4, 26)
  ctx.stroke()
}

/* Back of the badge */
function drawBack(canvas: HTMLCanvasElement, member: Member, logo: HTMLImageElement | null) {
  const ctx = canvas.getContext('2d')!
  const { width: W, height: H } = canvas
  const gradient = ctx.createLinearGradient(0, 0, W, H)
  gradient.addColorStop(0, '#3b2d55')
  gradient.addColorStop(1, '#5d4a82')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, W, H)

  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  if (logo && logo.naturalWidth) ctx.drawImage(logo, W / 2 - 100, 130, 200, 200)

  ctx.fillStyle = '#d9cff0'
  ctx.font = '600 24px "Courier New", monospace'
  setSpacing(ctx, '3px')
  ctx.fillText('RABIO SOFTWARE SOLUTIONS', W / 2, 400)
  setSpacing(ctx, '0px')

  ctx.fillStyle = '#ffffff'
  ctx.font = '600 52px Inter, system-ui, sans-serif'
  ctx.fillText(member.name, W / 2, 500)
  ctx.fillStyle = '#cbbfe6'
  ctx.font = '400 32px Inter, system-ui, sans-serif'
  ctx.fillText(member.role, W / 2, 552)

  ctx.fillStyle = '#e9e2f7'
  ctx.font = 'italic 400 30px Inter, system-ui, sans-serif'
  ctx.fillText('Thoughtful design.', W / 2, 700)
  ctx.fillText('Purposeful engineering.', W / 2, 744)
}

function useCardTextures(member: Member) {
  const textures = useMemo(() => {
    const frontCanvas = makeCanvas(640, 900)
    const backCanvas = makeCanvas(640, 900)
    drawFront(frontCanvas, member, null)
    drawBack(backCanvas, member, null)
    const make = (canvas: HTMLCanvasElement) => {
      const texture = new THREE.CanvasTexture(canvas)
      texture.colorSpace = THREE.SRGBColorSpace
      texture.anisotropy = 8
      return texture
    }
    return { frontCanvas, backCanvas, front: make(frontCanvas), back: make(backCanvas) }
  }, [member])

  useEffect(() => {
    let cancelled = false
    let photo: HTMLImageElement | null = null
    let logo: HTMLImageElement | null = null
    const redraw = () => {
      if (cancelled) return
      drawFront(textures.frontCanvas, member, photo)
      drawBack(textures.backCanvas, member, logo)
      textures.front.needsUpdate = true
      textures.back.needsUpdate = true
    }
    const photoImage = new Image()
    photoImage.onload = () => { photo = photoImage; redraw() }
    photoImage.src = member.photo
    const logoImage = new Image()
    logoImage.onload = () => { logo = logoImage; redraw() }
    logoImage.src = '/brand/rabio-logo.png'
    return () => {
      cancelled = true
      textures.front.dispose()
      textures.back.dispose()
    }
  }, [textures, member])

  return textures
}

/* Strap texture: purple woven band with pinstripes and the RABIO word */
function makeStrapTexture() {
  const canvas = makeCanvas(512, 64)
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#4b3a66'
  ctx.fillRect(0, 0, 512, 64)
  ctx.fillStyle = 'rgba(255,255,255,0.07)'
  for (let y = 0; y < 64; y += 4) ctx.fillRect(0, y, 512, 1.5)
  ctx.fillStyle = '#e6def5'
  ctx.font = '600 26px "Courier New", monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  setSpacing(ctx, '6px')
  ctx.fillText('RABIO', 128, 33)
  ctx.fillText('RABIO', 384, 33)
  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

/* Rounded-rectangle geometry with 0..1 UVs so the canvas texture maps cleanly */
function roundedShape(w: number, h: number, r: number) {
  const shape = new THREE.Shape()
  const x = -w / 2, y = -h / 2
  shape.moveTo(x + r, y)
  shape.lineTo(x + w - r, y)
  shape.quadraticCurveTo(x + w, y, x + w, y + r)
  shape.lineTo(x + w, y + h - r)
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  shape.lineTo(x + r, y + h)
  shape.quadraticCurveTo(x, y + h, x, y + h - r)
  shape.lineTo(x, y + r)
  shape.quadraticCurveTo(x, y, x + r, y)
  return shape
}

function useCardGeometry() {
  return useMemo(() => {
    const shape = roundedShape(CARD_W, CARD_H, 0.13)
    const face = new THREE.ShapeGeometry(shape)
    const uv = face.attributes.uv as THREE.BufferAttribute
    const pos = face.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, (pos.getX(i) + CARD_W / 2) / CARD_W, (pos.getY(i) + CARD_H / 2) / CARD_H)
    }
    const body = new THREE.ExtrudeGeometry(shape, { depth: 0.03, bevelEnabled: false })
    body.translate(0, 0, -0.015)
    return { face, body }
  }, [])
}

/* ---------- One lanyard: strap + physics + badge ---------- */
function Band({ member, x, group, strapTexture }: { member: Member; x: number; group: number; strapTexture: THREE.Texture }) {
  const band = useRef<THREE.Mesh>(null!)
  const fixed = useRef<RapierRigidBody>(null!)
  const j1 = useRef<RapierRigidBody>(null!)
  const j2 = useRef<RapierRigidBody>(null!)
  const j3 = useRef<RapierRigidBody>(null!)
  const card = useRef<RapierRigidBody>(null!)
  const flipGroup = useRef<THREE.Group>(null!)
  const downPos = useRef({ x: 0, y: 0 })

  const vec = useMemo(() => new THREE.Vector3(), [])
  const dir = useMemo(() => new THREE.Vector3(), [])
  const ang = useMemo(() => new THREE.Vector3(), [])
  const rot = useMemo(() => new THREE.Vector3(), [])

  const { size } = useThree()
  const textures = useCardTextures(member)
  const geometry = useCardGeometry()

  const [curve] = useState(
    () => new THREE.CatmullRomCurve3([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()])
  )
  const [dragged, setDragged] = useState<THREE.Vector3 | false>(false)
  const [hovered, setHovered] = useState(false)
  const [flipped, setFlipped] = useState(false)

  const segmentProps = {
    type: 'dynamic' as const,
    canSleep: true,
    colliders: false as const,
    angularDamping: 2,
    linearDamping: 2,
  }
  // each lanyard only collides with itself, so neighbours never jam into each other
  const groups = interactionGroups(group, group)

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 1])
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 1])
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 1])
  useSphericalJoint(j3, card, [[0, 0, 0], [0, ANCHOR_OFFSET, 0]])

  useEffect(() => {
    if (hovered || dragged) {
      document.body.style.cursor = dragged ? 'grabbing' : 'grab'
      return () => { document.body.style.cursor = 'auto' }
    }
  }, [hovered, dragged])

  useFrame((state, delta) => {
    if (dragged) {
      // project the pointer onto the z = 0 plane
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera)
      dir.copy(vec).sub(state.camera.position).normalize()
      const t = -state.camera.position.z / dir.z
      vec.copy(state.camera.position).add(dir.multiplyScalar(t))
      ;[card, j1, j2, j3, fixed].forEach(ref => ref.current?.wakeUp())
      card.current?.setNextKinematicTranslation({
        x: vec.x - dragged.x,
        y: vec.y - dragged.y,
        z: vec.z - dragged.z,
      })
    }

    if (fixed.current) {
      // smooth the rope joints so the strap bends nicely
      ;[j1, j2].forEach(ref => {
        const body = ref.current as any
        if (!body.lerped) body.lerped = new THREE.Vector3().copy(body.translation())
        const clamped = Math.max(0.1, Math.min(1, body.lerped.distanceTo(body.translation())))
        body.lerped.lerp(body.translation(), delta * (MIN_SPEED + clamped * (MAX_SPEED - MIN_SPEED)))
      })
      curve.points[0].copy(j3.current.translation() as THREE.Vector3)
      curve.points[1].copy((j2.current as any).lerped)
      curve.points[2].copy((j1.current as any).lerped)
      curve.points[3].copy(fixed.current.translation() as THREE.Vector3)
      ;(band.current.geometry as any).setPoints(curve.getPoints(32))

      // stop the badge from spinning forever
      ang.copy(card.current.angvel() as THREE.Vector3)
      rot.copy(card.current.rotation() as unknown as THREE.Vector3)
      card.current.setAngvel({ x: ang.x, y: ang.y - rot.y * 0.25, z: ang.z }, true)
    }

    // click-to-flip animation
    if (flipGroup.current) {
      flipGroup.current.rotation.y = THREE.MathUtils.damp(
        flipGroup.current.rotation.y,
        flipped ? Math.PI : 0,
        6,
        delta
      )
    }
  })

  const z = group * 0.04 // tiny depth offset so overlapping badges never flicker

  return (
    <>
      <group position={[x, ANCHOR_Y, z]}>
        <RigidBody ref={fixed} {...segmentProps} type="fixed" />
        <RigidBody ref={j1} position={[0.5, 0, 0]} {...segmentProps}>
          <BallCollider args={[0.1]} collisionGroups={groups} />
        </RigidBody>
        <RigidBody ref={j2} position={[1, 0, 0]} {...segmentProps}>
          <BallCollider args={[0.1]} collisionGroups={groups} />
        </RigidBody>
        <RigidBody ref={j3} position={[1.5, 0, 0]} {...segmentProps}>
          <BallCollider args={[0.1]} collisionGroups={groups} />
        </RigidBody>
        <RigidBody
          ref={card}
          position={[2, 0, 0]}
          {...segmentProps}
          type={dragged ? 'kinematicPosition' : 'dynamic'}
        >
          <CuboidCollider args={[CARD_W / 2, CARD_H / 2, 0.02]} collisionGroups={groups} />
          <group
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            onPointerDown={(e: any) => {
              e.target.setPointerCapture(e.pointerId)
              downPos.current = { x: e.nativeEvent.clientX, y: e.nativeEvent.clientY }
              setDragged(new THREE.Vector3().copy(e.point).sub(vec.copy(card.current.translation() as THREE.Vector3)))
            }}
            onPointerUp={(e: any) => {
              e.target.releasePointerCapture(e.pointerId)
              setDragged(false)
              const moved = Math.hypot(
                e.nativeEvent.clientX - downPos.current.x,
                e.nativeEvent.clientY - downPos.current.y
              )
              if (moved < 6) setFlipped(value => !value) // a click, not a drag
            }}
          >
            <group ref={flipGroup}>
              {/* card body (edge) */}
              <mesh geometry={geometry.body}>
                <meshStandardMaterial color="#d9d2e6" roughness={0.7} />
              </mesh>
              {/* front face: basic material = exact colours, no washed-out lighting */}
              <mesh geometry={geometry.face} position={[0, 0, 0.0165]}>
                <meshBasicMaterial map={textures.front} />
              </mesh>
              {/* back face */}
              <mesh geometry={geometry.face} position={[0, 0, -0.0165]} rotation={[0, Math.PI, 0]}>
                <meshBasicMaterial map={textures.back} />
              </mesh>
              {/* metal clip */}
              <mesh position={[0, CARD_H / 2 + 0.14, 0]}>
                <boxGeometry args={[0.46, 0.3, 0.08]} />
                <meshStandardMaterial color="#b9b3c6" metalness={0.8} roughness={0.35} />
              </mesh>
              <mesh position={[0, CARD_H / 2 + 0.33, 0]}>
                <boxGeometry args={[0.22, 0.14, 0.07]} />
                <meshStandardMaterial color="#9d97ab" metalness={0.85} roughness={0.4} />
              </mesh>
            </group>
          </group>
        </RigidBody>
      </group>

      {/* strap */}
      <mesh ref={band} frustumCulled={false}>
        <meshLineGeometry />
        <meshLineMaterial
          color="white"
          depthTest={false}
          resolution={[size.width, size.height]}
          useMap
          map={strapTexture}
          repeat={[-3, 1]}
          lineWidth={STRAP_WIDTH}
        />
      </mesh>
    </>
  )
}

/* Fits all badges exactly into the canvas, centred */
function Rig({ count }: { count: number }) {
  const camera = useThree(state => state.camera) as THREE.PerspectiveCamera
  const size = useThree(state => state.size)
  useEffect(() => {
    const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
    const aspect = size.width / size.height
    const needW = count * SPACING + 0.2
    const z = Math.max(8, needW / (2 * tan * aspect), VIEW_H / (2 * tan))
    const y = Math.min(VIEW_CENTER_Y, ANCHOR_Y - 0.1 - tan * z) // strap anchor always stays above the top edge
    camera.position.set(0, y, z)
    camera.updateProjectionMatrix()
  }, [camera, size, count])
  return null
}

/* Drops each lanyard in one after another */
function Delayed({ delay, children }: { delay: number; children: ReactNode }) {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setReady(true), delay)
    return () => clearTimeout(timer)
  }, [delay])
  return ready ? <>{children}</> : null
}

function Scene() {
  const strapTexture = useMemo(() => makeStrapTexture(), [])
  useEffect(() => () => strapTexture.dispose(), [strapTexture])

  return (
    <>
      <Rig count={team.length} />
      <ambientLight intensity={0.6} />
      <Suspense fallback={null}>
        <Physics interpolate gravity={[0, -40, 0]} timeStep={1 / 60}>
          {team.map((member, index) => (
            <Delayed key={member.id} delay={index * 180}>
              <Band
                member={member}
                group={index}
                x={(index - (team.length - 1) / 2) * SPACING}
                strapTexture={strapTexture}
              />
            </Delayed>
          ))}
        </Physics>
        <Environment blur={0.75}>
          <Lightformer intensity={1} color="white" position={[0, -1, 5]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
          <Lightformer intensity={1.5} color="white" position={[-1, -1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
          <Lightformer intensity={1.5} color="white" position={[1, 1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
          <Lightformer intensity={4} color="white" position={[-10, 0, 14]} rotation={[0, Math.PI / 2, Math.PI / 3]} scale={[100, 10, 1]} />
        </Environment>
      </Suspense>
    </>
  )
}

export default function TeamLanyards({ reduced }: { reduced: boolean }) {
  const container = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  /* Start the 3D scene once, when the row scrolls into view */
  useEffect(() => {
    const element = container.current
    if (!element) return
    if (typeof IntersectionObserver === 'undefined') { setVisible(true); return }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect() }
    }, { threshold: 0.25 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  /* Reduced motion: plain static cards, no physics */
  if (reduced) {
    return (
      <ul className="team-static">
        {team.map(member => (
          <li key={member.id}>
            <img src={member.photo} width="280" height="350" loading="lazy" alt={`Portrait of ${member.name}`} />
            <strong>{member.name}</strong>
            <span>{member.role}</span>
          </li>
        ))}
      </ul>
    )
  }

  return (
    <div className="team-lanyards" ref={container}>
      <ul className="sr-only">
        {team.map(member => <li key={member.id}>{member.name}, {member.role}</li>)}
      </ul>
      {visible && (
        <Canvas
          flat
          camera={{ position: [0, 0, 13], fov: 25 }}
          dpr={[1, 2]}
          gl={{ alpha: true, antialias: true }}
          onCreated={({ gl }) => gl.setClearColor(new THREE.Color(0x000000), 0)}
        >
          <Scene />
        </Canvas>
      )}
    </div>
  )
}