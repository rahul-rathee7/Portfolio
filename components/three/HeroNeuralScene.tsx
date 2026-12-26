'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { prefersReducedMotion, useWebGLSupport } from '@/lib/webgl-support'

interface SculptureNode {
  id: string
  title: string
  caption: string
  materialType: 'glass' | 'chrome' | 'iridescent'
  position: [number, number, number]
  scale: number
}

const SCULPTURE_NODES: SculptureNode[] = [
  {
    id: 'core-agent',
    title: 'Agentic Orchestration',
    caption: 'Groq LLM reasoning & tool-use pipelines',
    materialType: 'iridescent',
    position: [2.05, 1.15, 0.55],
    scale: 1,
  },
  {
    id: 'hybrid-rag',
    title: 'Hybrid RAG Retrieval',
    caption: 'BM25 + pgvector embeddings & re-ranking',
    materialType: 'glass',
    position: [-2.05, 0.95, 0.75],
    scale: 1.08,
  },
  {
    id: 'event-mesh',
    title: 'Event-Driven Sync',
    caption: 'Kafka outbox, SQLite queues & worker pools',
    materialType: 'chrome',
    position: [1.85, -1.25, 0.65],
    scale: 0.95,
  },
  {
    id: 'cloud-infra',
    title: 'Cloud Infrastructure',
    caption: 'FastAPI, AWS S3 pipelines, Docker & Nginx',
    materialType: 'glass',
    position: [-1.85, -1.15, -0.45],
    scale: 1.05,
  },
]

export function HeroSculptureScene() {
  const mountRef = useRef<HTMLDivElement>(null)
  const webglSupported = useWebGLSupport()
  const [activeNode, setActiveNode] = useState<SculptureNode>(SCULPTURE_NODES[0])
  const [isHoveringNode, setIsHoveringNode] = useState(false)

  useEffect(() => {
    if (!webglSupported) return
    const container = mountRef.current
    if (!container) return

    const reducedMotion = prefersReducedMotion()
    const width = container.clientWidth || 560
    const height = container.clientHeight || 560

    const scene = new THREE.Scene()

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100)
    camera.position.set(0, 0.35, 7.6)

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.18
    container.appendChild(renderer.domElement)

    // Studio environment map for genuine chrome, iridescent, and glass reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer)
    const roomEnv = new RoomEnvironment()
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04)
    scene.environment = envTarget.texture
    roomEnv.dispose()

    // Soft Lavender & Ivory Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0xe8e5ff, 0xf4f0e8, 1.1)
    scene.add(hemiLight)

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.1)
    keyLight.position.set(4.5, 6.5, 5.0)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.set(1024, 1024)
    keyLight.shadow.camera.near = 1
    keyLight.shadow.camera.far = 20
    keyLight.shadow.camera.left = -4
    keyLight.shadow.camera.right = 4
    keyLight.shadow.camera.top = 4
    keyLight.shadow.camera.bottom = -4
    keyLight.shadow.bias = -0.0005
    scene.add(keyLight)

    const lavenderFill = new THREE.PointLight(0xc4b5fd, 5.0, 14)
    lavenderFill.position.set(-4.2, 2.0, 3.2)
    scene.add(lavenderFill)

    const cobaltRim = new THREE.PointLight(0x526ef5, 6.5, 14)
    cobaltRim.position.set(3.5, -2.2, -2.5)
    scene.add(cobaltRim)

    const limeAccent = new THREE.PointLight(0xc9f36a, 2.4, 10)
    limeAccent.position.set(-2.2, -2.5, 3.0)
    scene.add(limeAccent)

    // Soft shadow-receiving gallery floor plane
    const shadowPlaneGeo = new THREE.PlaneGeometry(14, 14)
    shadowPlaneGeo.rotateX(-Math.PI / 2)
    const shadowPlaneMat = new THREE.ShadowMaterial({ opacity: 0.14 })
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat)
    shadowPlane.position.y = -2.35
    shadowPlane.receiveShadow = true
    scene.add(shadowPlane)

    // Root interactive sculpture group
    const sculptureRoot = new THREE.Group()
    scene.add(sculptureRoot)

    // 1. Centerpiece Glossy Cobalt-Blue Abstract Geometry (sculpted TorusKnot + inner crystal)
    const knotGeo = new THREE.TorusKnotGeometry(1.12, 0.34, 220, 36, 2, 3)
    const cobaltMat = new THREE.MeshPhysicalMaterial({
      color: 0x3654e8,
      metalness: 0.28,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      iridescence: 0.9,
      iridescenceIOR: 1.4,
      iridescenceThicknessMinimum: 120,
      iridescenceThicknessMaximum: 460,
      envMapIntensity: 1.55,
    })
    const cobaltSculpture = new THREE.Mesh(knotGeo, cobaltMat)
    cobaltSculpture.castShadow = true
    cobaltSculpture.receiveShadow = true
    sculptureRoot.add(cobaltSculpture)

    // Inner faceted chrome-iridescent core
    const coreGeo = new THREE.IcosahedronGeometry(0.56, 0)
    const chromeMat = new THREE.MeshPhysicalMaterial({
      color: 0xeff2ff,
      metalness: 1.0,
      roughness: 0.05,
      clearcoat: 1.0,
      iridescence: 0.55,
      envMapIntensity: 1.9,
    })
    const innerCore = new THREE.Mesh(coreGeo, chromeMat)
    innerCore.castShadow = true
    sculptureRoot.add(innerCore)

    // 2. Elegant Chrome Orbital Rings
    const orbit1Geo = new THREE.TorusGeometry(2.15, 0.022, 16, 128)
    const orbit1 = new THREE.Mesh(orbit1Geo, chromeMat)
    orbit1.rotation.x = Math.PI * 0.38
    orbit1.rotation.y = Math.PI * 0.16
    orbit1.castShadow = true
    sculptureRoot.add(orbit1)

    const orbit2Geo = new THREE.TorusGeometry(2.52, 0.015, 16, 140)
    const orbit2Mat = new THREE.MeshPhysicalMaterial({
      color: 0x526ef5,
      metalness: 0.85,
      roughness: 0.12,
      iridescence: 0.8,
      envMapIntensity: 1.6,
    })
    const orbit2 = new THREE.Mesh(orbit2Geo, orbit2Mat)
    orbit2.rotation.x = -Math.PI * 0.3
    orbit2.rotation.z = Math.PI * 0.25
    sculptureRoot.add(orbit2)

    // 3. Floating Glass, Chrome & Iridescent Art Objects
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8f7ff,
      transmission: 0.92,
      opacity: 1,
      transparent: true,
      roughness: 0.04,
      ior: 1.52,
      thickness: 0.75,
      iridescence: 0.7,
      iridescenceIOR: 1.32,
      envMapIntensity: 1.8,
    })

    const iridescentMat = new THREE.MeshPhysicalMaterial({
      color: 0xc9f36a,
      metalness: 0.45,
      roughness: 0.12,
      clearcoat: 1.0,
      iridescence: 1.0,
      iridescenceIOR: 1.5,
      envMapIntensity: 1.65,
    })

    const sphereGeo = new THREE.SphereGeometry(0.32, 36, 36)
    const octaGeo = new THREE.OctahedronGeometry(0.34, 0)
    const capsuleGeo = new THREE.CapsuleGeometry(0.2, 0.32, 12, 24)

    const nodeMeshes: THREE.Mesh[] = []
    const nodeBasePos: THREE.Vector3[] = []

    SCULPTURE_NODES.forEach((node, idx) => {
      const geo =
        idx % 3 === 0 ? octaGeo : idx % 3 === 1 ? sphereGeo : capsuleGeo
      const mat =
        node.materialType === 'glass'
          ? glassMat
          : node.materialType === 'chrome'
            ? chromeMat
            : iridescentMat

      const mesh = new THREE.Mesh(geo, mat)
      const pos = new THREE.Vector3(...node.position)
      mesh.position.copy(pos)
      mesh.scale.setScalar(node.scale)
      mesh.castShadow = true
      mesh.userData = { node }
      sculptureRoot.add(mesh)
      nodeMeshes.push(mesh)
      nodeBasePos.push(pos)
    })

    // 4. Instanced Animated Data Particles
    const particleCount = 88
    const pGeo = new THREE.SphereGeometry(0.032, 10, 10)
    const pMat = new THREE.MeshStandardMaterial({
      color: 0x526ef5,
      emissive: 0x526ef5,
      emissiveIntensity: 0.45,
      roughness: 0.2,
      metalness: 0.6,
    })
    const particlesMesh = new THREE.InstancedMesh(pGeo, pMat, particleCount)
    sculptureRoot.add(particlesMesh)

    const dummy = new THREE.Object3D()
    const particleMeta = Array.from({ length: particleCount }, (_, i) => ({
      radius: 1.85 + (i % 7) * 0.24,
      speed: 0.16 + (i % 5) * 0.055,
      angleOffset: (i / particleCount) * Math.PI * 2,
      yAmp: 0.6 + (i % 4) * 0.35,
      tilt: (i % 3) * 0.55 - 0.5,
      scale: 0.55 + (i % 4) * 0.22,
    }))

    // Pointer & Scroll State
    const pointer = new THREE.Vector2(0, 0)
    const raycaster = new THREE.Raycaster()
    let targetRotY = 0
    let targetRotX = 0
    let scrollProgress = 0
    let hoveredNodeId: string | null = null

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect()
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1
      pointer.set(nx, ny)
      targetRotY = nx * 0.36
      targetRotX = -ny * 0.24

      raycaster.setFromCamera(pointer, camera)
      const hits = raycaster.intersectObjects(nodeMeshes, false)
      const hitNode = hits[0]?.object?.userData?.node as SculptureNode | undefined
      const nextId = hitNode?.id ?? null
      if (nextId !== hoveredNodeId) {
        hoveredNodeId = nextId
        setIsHoveringNode(Boolean(nextId))
        renderer.domElement.style.cursor = nextId ? 'pointer' : 'grab'
      }
    }

    const onClick = () => {
      raycaster.setFromCamera(pointer, camera)
      const hits = raycaster.intersectObjects(nodeMeshes, false)
      const hitNode = hits[0]?.object?.userData?.node as SculptureNode | undefined
      if (hitNode) {
        setActiveNode(hitNode)
      }
    }

    const onScroll = () => {
      scrollProgress = Math.min(1, window.scrollY / (window.innerHeight * 0.9))
    }

    renderer.domElement.addEventListener('pointermove', onPointerMove)
    renderer.domElement.addEventListener('click', onClick)
    window.addEventListener('scroll', onScroll, { passive: true })

    const handleResize = () => {
      if (!container) return
      const w = container.clientWidth || 1
      const h = container.clientHeight || 1
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      const scale = w < 420 ? 0.78 : w < 560 ? 0.9 : 1
      sculptureRoot.scale.setScalar(scale)
    }
    handleResize()
    const resizeObs = new ResizeObserver(handleResize)
    resizeObs.observe(container)

    let isVisible = true
    const visObs = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.05 }
    )
    visObs.observe(container)

    const timer = new THREE.Timer()
    timer.connect(document)
    let rafId = 0

    const animate = (timestamp?: number) => {
      if (isVisible) {
        timer.update(timestamp)
        const t = timer.getElapsed()

        if (!reducedMotion) {
          cobaltSculpture.rotation.y = t * 0.24 + scrollProgress * 1.1
          cobaltSculpture.rotation.x = Math.sin(t * 0.35) * 0.18 + scrollProgress * 0.35
          innerCore.rotation.y = -t * 0.45
          innerCore.rotation.z = t * 0.3

          orbit1.rotation.z = t * 0.22
          orbit2.rotation.y = -t * 0.18

          nodeMeshes.forEach((mesh, idx) => {
            const base = nodeBasePos[idx]
            mesh.position.x = base.x + Math.sin(t * 0.8 + idx * 1.4) * 0.1
            mesh.position.y = base.y + Math.cos(t * 0.95 + idx * 1.1) * 0.14
            mesh.rotation.y = t * 0.5 + idx
            mesh.rotation.x = t * 0.32

            const isHovered = SCULPTURE_NODES[idx].id === hoveredNodeId
            const targetScale = SCULPTURE_NODES[idx].scale * (isHovered ? 1.24 : 1)
            mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12)
          })

          particleMeta.forEach((p, i) => {
            const a = t * p.speed + p.angleOffset
            dummy.position.set(
              Math.cos(a) * p.radius,
              Math.sin(a * 1.5 + p.tilt) * p.yAmp,
              Math.sin(a) * p.radius
            )
            dummy.scale.setScalar(p.scale)
            dummy.updateMatrix()
            particlesMesh.setMatrixAt(i, dummy.matrix)
          })
          particlesMesh.instanceMatrix.needsUpdate = true
        }

        sculptureRoot.rotation.y += (targetRotY - sculptureRoot.rotation.y) * 0.055
        sculptureRoot.rotation.x += (targetRotX - sculptureRoot.rotation.x) * 0.055
        camera.position.y += (0.35 + scrollProgress * 0.45 - camera.position.y) * 0.06
        camera.lookAt(0, -0.1, 0)

        renderer.render(scene, camera)
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(animate)
      }
    }

    animate()

    return () => {
      window.cancelAnimationFrame(rafId)
      timer.dispose()
      resizeObs.disconnect()
      visObs.disconnect()
      window.removeEventListener('scroll', onScroll)
      renderer.domElement.removeEventListener('pointermove', onPointerMove)
      renderer.domElement.removeEventListener('click', onClick)
      renderer.dispose()
      envTarget.dispose()
      pmremGenerator.dispose()
      shadowPlaneGeo.dispose()
      shadowPlaneMat.dispose()
      knotGeo.dispose()
      cobaltMat.dispose()
      coreGeo.dispose()
      chromeMat.dispose()
      orbit1Geo.dispose()
      orbit2Geo.dispose()
      orbit2Mat.dispose()
      glassMat.dispose()
      iridescentMat.dispose()
      sphereGeo.dispose()
      octaGeo.dispose()
      capsuleGeo.dispose()
      pGeo.dispose()
      pMat.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [webglSupported])

  if (!webglSupported) {
    return (
      <div className="flex h-full min-h-[400px] w-full items-center justify-center rounded-[2rem] bg-[#E8E5FF] p-8">
        <div className="text-center">
          <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-gradient-to-br from-[#526EF5] to-[#172C48] shadow-xl" />
          <p className="font-grotesk text-sm font-semibold text-[#172C48]">
            Interactive 3D Intelligence Sculpture
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-full min-h-[420px] w-full select-none sm:min-h-[500px] lg:min-h-[580px]">
      <div
        ref={mountRef}
        aria-label="Interactive 3D Cobalt, Glass, and Chrome AI Sculpture"
        role="img"
        className="h-full w-full"
      />

      {/* Gallery Art-Plaque Overlay */}
      <div className="pointer-events-none absolute right-4 bottom-4 left-4 flex flex-wrap items-end justify-between gap-3 sm:right-6 sm:bottom-6 sm:left-6">
        <div className="pointer-events-auto rounded-2xl border border-[#172C48]/12 bg-white/88 px-4 py-3 shadow-[0_18px_40px_-18px_rgba(23,44,72,0.22)] backdrop-blur-md">
          <div className="flex items-center gap-2">
            <span
              className={`h-2 w-2 rounded-full ${
                isHoveringNode ? 'bg-[#C9F36A]' : 'bg-[#526EF5]'
              }`}
            />
            <span className="font-grotesk text-[11px] font-semibold tracking-[0.16em] text-[#172C48]/60 uppercase">
              {isHoveringNode ? 'Inspecting Object' : 'Click Floating Nodes'}
            </span>
          </div>
          <div className="mt-1 font-grotesk text-sm font-bold text-[#172C48]">
            {activeNode.title}
          </div>
          <div className="text-xs text-[#172C48]/75">{activeNode.caption}</div>
        </div>

        <div className="hidden rounded-full border border-[#172C48]/12 bg-white/85 px-3.5 py-1.5 font-grotesk text-[11px] font-semibold tracking-wider text-[#172C48]/75 uppercase backdrop-blur-md sm:block">
          WebGL · Interactive Sculpture
        </div>
      </div>
    </div>
  )
}
