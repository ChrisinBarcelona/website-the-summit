import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { NARRATIVE_SECTIONS } from '../../data/sections'

function hexToRgb(hex) {
  const c = new THREE.Color(hex)
  return [c.r, c.g, c.b]
}

function getAtmosphere(progress) {
  const clamped = Math.min(1, Math.max(0, progress))
  const sections = NARRATIVE_SECTIONS

  if (clamped <= sections[0].start) return sections[0].fog
  if (clamped >= sections[sections.length - 1].end) return sections[sections.length - 1].fog

  for (let i = 0; i < sections.length - 1; i++) {
    const current = sections[i]
    const next = sections[i + 1]
    if (clamped >= current.start && clamped < next.start) {
      const range = next.start - current.start
      const local = range > 0 ? (clamped - current.start) / range : 0
      const eased = local * local * (3 - 2 * local)
      const c1 = new THREE.Color(current.fog.color)
      const c2 = new THREE.Color(next.fog.color)
      return {
        color: c1.lerp(c2, eased).getHexString(),
        near: THREE.MathUtils.lerp(current.fog.near, next.fog.near, eased),
        far: THREE.MathUtils.lerp(current.fog.far, next.fog.far, eased),
      }
    }
  }

  return sections[sections.length - 1].fog
}

export function Atmosphere({ progress }) {
  const { scene } = useThree()
  const ambientRef = useRef()
  const dirRef = useRef()
  const targetColor = useRef(new THREE.Color())

  const initialFog = useMemo(() => getAtmosphere(0), [])

  useFrame(() => {
    const fog = getAtmosphere(progress)
    targetColor.current.set(`#${fog.color}`)

    if (!scene.fog) {
      scene.fog = new THREE.Fog(`#${initialFog.color}`, initialFog.near, initialFog.far)
    }

    scene.fog.color.lerp(targetColor.current, 0.05)
    scene.fog.near = THREE.MathUtils.lerp(scene.fog.near, fog.near, 0.05)
    scene.fog.far = THREE.MathUtils.lerp(scene.fog.far, fog.far, 0.05)
    scene.background = scene.fog.color

    if (ambientRef.current) {
      ambientRef.current.intensity = THREE.MathUtils.lerp(ambientRef.current.intensity, 0.4 + progress * 0.4, 0.05)
    }
    if (dirRef.current) {
      dirRef.current.intensity = THREE.MathUtils.lerp(dirRef.current.intensity, 0.5 + progress * 0.8, 0.05)
      dirRef.current.position.set(5 + progress * 5, 10 - progress * 2, 5)
    }
  })

  return (
    <>
      <ambientLight ref={ambientRef} intensity={0.3} />
      <directionalLight ref={dirRef} position={[5, 10, 5]} intensity={0.5} color="#fff7ed" />
    </>
  )
}
