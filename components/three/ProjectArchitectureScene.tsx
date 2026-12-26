'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { prefersReducedMotion, useWebGLSupport } from '@/lib/webgl-support'

interface ProjectArchitectureSceneProps {
  sceneType: 'claimsathi' | 'agrolysis'
}

export function ProjectArchitectureScene({ sceneType }: ProjectArchitectureSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const supported = useWebGLSupport()

  useEffect(() => {
    if (!supported) return
    const container = containerRef.current
    if (!container) return

    const reducedMotion = prefersReducedMotion()
    const w = container.clientWidth || 480
    const h = container.clientHeight || 320

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 50)
    camera.position.set(0, 1.55, 5.6)
    camera.lookAt(0, 0, 0)

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setSize(w, h)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    container.appendChild(renderer.domElement)

    const pmrem = new THREE.PMREMGenerator(renderer)
    const env = new RoomEnvironment()
    const envTarget = pmrem.fromScene(env, 0.04)
    scene.environment = envTarget.texture
    env.dispose()

    const hemi = new THREE.HemisphereLight(0xe8e5ff, 0xf4f0e8, 1.1)
    scene.add(hemi)
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.9)
    dirLight.position.set(4, 6, 4)
    scene.add(dirLight)

    const root = new THREE.Group()
    scene.add(root)

    const disposables: Array<{ dispose: () => void }> = [envTarget, pmrem]
    let updateFn: (t: number) => void = () => {}

    if (sceneType === 'claimsathi') {
      // Sculptural Glass & Cobalt Microservice Slabs + Lime/Cobalt Event Stream
      const stagePositions = [-2.05, -0.68, 0.68, 2.05]
      const slabs: THREE.Mesh[] = []

      const slabGeo = new THREE.BoxGeometry(0.76, 1.15, 0.52)
      const edgeGeo = new THREE.EdgesGeometry(slabGeo)
      disposables.push(slabGeo, edgeGeo)

      stagePositions.forEach((x, idx) => {
        const isCore = idx === 1 || idx === 2
        const mat = isCore
          ? new THREE.MeshPhysicalMaterial({
              color: idx === 1 ? 0x526ef5 : 0x172c48,
              metalness: 0.25,
              roughness: 0.09,
              clearcoat: 1.0,
              iridescence: 0.75,
              envMapIntensity: 1.5,
            })
          : new THREE.MeshPhysicalMaterial({
              color: 0xffffff,
              transmission: 0.88,
              transparent: true,
              roughness: 0.05,
              ior: 1.5,
              thickness: 0.6,
              envMapIntensity: 1.6,
            })

        const mesh = new THREE.Mesh(slabGeo, mat)
        mesh.position.set(x, 0, 0)
        root.add(mesh)

        const lineMat = new THREE.LineBasicMaterial({
          color: idx === 2 ? 0xc9f36a : 0x526ef5,
          transparent: true,
          opacity: 0.45,
        })
        mesh.add(new THREE.LineSegments(edgeGeo, lineMat))

        slabs.push(mesh)
        disposables.push(mat, lineMat)
      })

      const railGeo = new THREE.CylinderGeometry(0.025, 0.025, 4.9, 16)
      railGeo.rotateZ(Math.PI / 2)
      const railMat = new THREE.MeshPhysicalMaterial({
        color: 0xdbeafe,
        metalness: 0.95,
        roughness: 0.08,
      })
      root.add(new THREE.Mesh(railGeo, railMat))
      disposables.push(railGeo, railMat)

      const packetGeo = new THREE.SphereGeometry(0.075, 14, 14)
      const packetMat = new THREE.MeshPhysicalMaterial({
        color: 0xc9f36a,
        emissive: 0x99cc2a,
        emissiveIntensity: 0.35,
        roughness: 0.15,
        metalness: 0.4,
      })
      const packets = new THREE.InstancedMesh(packetGeo, packetMat, 10)
      root.add(packets)
      disposables.push(packetGeo, packetMat)

      const dummy = new THREE.Object3D()

      updateFn = (t: number) => {
        slabs.forEach((slab, idx) => {
          slab.position.y = Math.sin(t * 1.3 + idx * 0.9) * 0.12
          slab.rotation.y = Math.sin(t * 0.6 + idx) * 0.22
        })
        for (let i = 0; i < 10; i += 1) {
          const progress = ((t * 0.3 + i / 10) % 1) * 4.6 - 2.3
          dummy.position.set(progress, Math.sin(t * 2.5 + i) * 0.14, 0.48)
          dummy.updateMatrix()
          packets.setMatrixAt(i, dummy.matrix)
        }
        packets.instanceMatrix.needsUpdate = true
        root.rotation.y = Math.sin(t * 0.25) * 0.18
      }
    } else {
      // Agrolysis: Sculptural Multispectral Satellite Terrain Mesh + Glass Scan Plane
      const planeGeo = new THREE.PlaneGeometry(4.6, 3.1, 34, 24)
      planeGeo.rotateX(-Math.PI / 2)

      const posAttr = planeGeo.attributes.position as THREE.BufferAttribute
      const colors: number[] = []
      const cHealthy = new THREE.Color(0x526ef5)
      const cLime = new THREE.Color(0xa3dc2c)
      const cNavy = new THREE.Color(0x172c48)
      const cLavender = new THREE.Color(0x8b7ff5)

      for (let i = 0; i < posAttr.count; i += 1) {
        const x = posAttr.getX(i)
        const z = posAttr.getZ(i)
        const hVal =
          Math.sin(x * 1.35) * 0.26 +
          Math.cos(z * 1.55) * 0.22 +
          Math.sin((x + z) * 2.0) * 0.1
        posAttr.setY(i, hVal)

        const normalized = (hVal + 0.58) / 1.16
        const col =
          normalized > 0.68
            ? cLime
            : normalized > 0.48
              ? cHealthy
              : normalized > 0.3
                ? cLavender
                : cNavy
        colors.push(col.r, col.g, col.b)
      }
      planeGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
      planeGeo.computeVertexNormals()

      const terrainMat = new THREE.MeshStandardMaterial({
        vertexColors: true,
        wireframe: true,
        roughness: 0.35,
        metalness: 0.35,
      })
      const terrain = new THREE.Mesh(planeGeo, terrainMat)
      terrain.position.y = -0.15
      root.add(terrain)

      const scanGeo = new THREE.BoxGeometry(0.08, 0.26, 3.2)
      const scanMat = new THREE.MeshPhysicalMaterial({
        color: 0x526ef5,
        transmission: 0.72,
        transparent: true,
        roughness: 0.08,
        iridescence: 0.8,
      })
      const scanBeam = new THREE.Mesh(scanGeo, scanMat)
      scanBeam.position.y = 0.48
      root.add(scanBeam)

      disposables.push(planeGeo, terrainMat, scanGeo, scanMat)

      updateFn = (t: number) => {
        root.rotation.y = Math.sin(t * 0.25) * 0.2 - 0.15
        scanBeam.position.x = Math.sin(t * 0.85) * 2.1
      }
    }

    let pointerX = 0
    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect()
      pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1
    }
    renderer.domElement.addEventListener('pointermove', onPointerMove)

    let isVisible = true
    const obs = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.05 }
    )
    obs.observe(container)

    const onResize = () => {
      if (!container) return
      const nw = container.clientWidth || 1
      const nh = container.clientHeight || 1
      camera.aspect = nw / nh
      camera.updateProjectionMatrix()
      renderer.setSize(nw, nh)
    }
    const resizeObs = new ResizeObserver(onResize)
    resizeObs.observe(container)

    const timer = new THREE.Timer()
    timer.connect(document)
    let rafId = 0

    const renderLoop = (timestamp?: number) => {
      if (isVisible) {
        timer.update(timestamp)
        const elapsed = timer.getElapsed()
        if (!reducedMotion) {
          updateFn(elapsed)
          camera.position.x += (pointerX * 0.5 - camera.position.x) * 0.06
          camera.lookAt(0, 0, 0)
        }
        renderer.render(scene, camera)
      }
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderLoop)
      }
    }

    renderLoop()

    return () => {
      window.cancelAnimationFrame(rafId)
      timer.dispose()
      obs.disconnect()
      resizeObs.disconnect()
      renderer.domElement.removeEventListener('pointermove', onPointerMove)
      renderer.dispose()
      disposables.forEach((d) => d.dispose())
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [sceneType, supported])

  if (!supported) {
    return (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl bg-[#E8E5FF] font-grotesk text-xs font-semibold text-[#172C48]">
        {sceneType === 'claimsathi'
          ? 'Hybrid RAG + Kafka Pipeline Topology'
          : 'Sentinel-2B Multispectral Crop-Health Grid'}
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      aria-label={
        sceneType === 'claimsathi'
          ? 'Interactive 3D visualization of ClaimSathi microservice architecture'
          : 'Interactive 3D visualization of Agrolysis multispectral satellite terrain'
      }
      role="img"
      className="h-64 w-full sm:h-80"
    />
  )
}
