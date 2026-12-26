'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { prefersReducedMotion, useWebGLSupport } from '@/lib/webgl-support'

interface ToolkitPolyhedronSceneProps {
  activeAccent: 'blue' | 'violet' | 'cyan'
  activeIndex: number
}

const ACCENT_HEX: Record<'blue' | 'violet' | 'cyan', number> = {
  blue: 0x526ef5,
  violet: 0x7c6bf2,
  cyan: 0x172c48,
}

export function ToolkitPolyhedronScene({
  activeAccent,
  activeIndex,
}: ToolkitPolyhedronSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const targetColorRef = useRef(new THREE.Color(ACCENT_HEX[activeAccent]))
  const targetSpinBoostRef = useRef(0)
  const supported = useWebGLSupport()

  useEffect(() => {
    targetColorRef.current.setHex(ACCENT_HEX[activeAccent])
    targetSpinBoostRef.current = 0.09
  }, [activeAccent, activeIndex])

  useEffect(() => {
    if (!supported) return
    const container = containerRef.current
    if (!container) return

    const reducedMotion = prefersReducedMotion()
    const w = container.clientWidth || 280
    const h = container.clientHeight || 260

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 50)
    camera.position.set(0, 0.15, 5.2)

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

    const hemi = new THREE.HemisphereLight(0xe8e5ff, 0xf4f0e8, 1.0)
    scene.add(hemi)
    const dir = new THREE.DirectionalLight(0xffffff, 1.8)
    dir.position.set(4, 5, 4)
    scene.add(dir)

    const group = new THREE.Group()
    scene.add(group)

    const innerGeo = new THREE.IcosahedronGeometry(0.96, 0)
    const innerMat = new THREE.MeshPhysicalMaterial({
      color: 0x526ef5,
      metalness: 0.3,
      roughness: 0.1,
      clearcoat: 1.0,
      iridescence: 0.85,
      envMapIntensity: 1.5,
    })
    const innerMesh = new THREE.Mesh(innerGeo, innerMat)
    group.add(innerMesh)

    const cageGeo = new THREE.DodecahedronGeometry(1.42, 0)
    const cageEdges = new THREE.EdgesGeometry(cageGeo)
    const cageMat = new THREE.LineBasicMaterial({
      color: 0x172c48,
      transparent: true,
      opacity: 0.32,
    })
    const cageMesh = new THREE.LineSegments(cageEdges, cageMat)
    group.add(cageMesh)

    const satGeo = new THREE.SphereGeometry(0.14, 20, 20)
    const satMat = new THREE.MeshPhysicalMaterial({
      color: 0xc9f36a,
      metalness: 0.45,
      roughness: 0.1,
      clearcoat: 1.0,
      iridescence: 0.7,
    })
    const glassSatMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 0.88,
      transparent: true,
      roughness: 0.05,
      ior: 1.5,
      thickness: 0.5,
    })

    const sats: THREE.Mesh[] = []
    for (let i = 0; i < 5; i += 1) {
      const sat = new THREE.Mesh(satGeo, i % 2 === 0 ? satMat : glassSatMat)
      group.add(sat)
      sats.push(sat)
    }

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

    const animate = (timestamp?: number) => {
      if (isVisible) {
        timer.update(timestamp)
        const t = timer.getElapsed()
        innerMat.color.lerp(targetColorRef.current, 0.08)

        if (!reducedMotion) {
          targetSpinBoostRef.current *= 0.93
          innerMesh.rotation.y += 0.008 + targetSpinBoostRef.current
          innerMesh.rotation.x = Math.sin(t * 0.5) * 0.25
          cageMesh.rotation.y -= 0.005 + targetSpinBoostRef.current * 0.5
          cageMesh.rotation.z = Math.cos(t * 0.4) * 0.18

          sats.forEach((sat, idx) => {
            const angle = t * 0.85 + (idx * Math.PI * 2) / sats.length
            sat.position.set(
              Math.cos(angle) * 1.78,
              Math.sin(angle * 1.4) * 0.52,
              Math.sin(angle) * 1.78
            )
          })
        }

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
      obs.disconnect()
      resizeObs.disconnect()
      renderer.dispose()
      envTarget.dispose()
      pmrem.dispose()
      innerGeo.dispose()
      innerMat.dispose()
      cageGeo.dispose()
      cageEdges.dispose()
      cageMat.dispose()
      satGeo.dispose()
      satMat.dispose()
      glassSatMat.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [supported])

  if (!supported) {
    return (
      <div className="flex h-56 w-full items-center justify-center rounded-2xl bg-[#E8E5FF] font-grotesk text-xs font-semibold text-[#172C48]">
        3D Engineering Matrix
      </div>
    )
  }

  return <div ref={containerRef} aria-hidden="true" className="h-56 w-full sm:h-64" />
}
