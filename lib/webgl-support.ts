import { useSyncExternalStore } from 'react'

export function isWebGLAvailable(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

const emptySubscribe = () => () => {}

let cachedWebGL: boolean | null = null
function getWebGLSnapshot(): boolean {
  if (cachedWebGL === null) {
    cachedWebGL = isWebGLAvailable()
  }
  return cachedWebGL
}

export function useWebGLSupport(): boolean {
  return useSyncExternalStore(emptySubscribe, getWebGLSnapshot, () => true)
}

function getFinePointerSnapshot(): boolean {
  if (typeof window === 'undefined') return false
  return (
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export function useFinePointerEnabled(): boolean {
  return useSyncExternalStore(emptySubscribe, getFinePointerSnapshot, () => false)
}
