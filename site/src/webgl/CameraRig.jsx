import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { NARRATIVE_SECTIONS } from '../data/sections'

function getSectionState(progress) {
  const clamped = Math.min(1, Math.max(0, progress))
  const sections = NARRATIVE_SECTIONS

  if (clamped <= sections[0].start) return { current: sections[0], next: null, local: 0 }
  if (clamped >= sections[sections.length - 1].end) {
    const last = sections[sections.length - 1]
    return { current: last, next: null, local: 1 }
  }

  for (let i = 0; i < sections.length - 1; i++) {
    const current = sections[i]
    const next = sections[i + 1]
    if (clamped >= current.start && clamped < next.start) {
      const range = next.start - current.start
      const local = range > 0 ? (clamped - current.start) / range : 0
      return { current, next, local }
    }
  }

  const last = sections[sections.length - 1]
  return { current: last, next: null, local: 1 }
}

export function CameraRig({ progress }) {
  const { camera } = useThree()
  const targetPos = useRef(new THREE.Vector3())
  const targetLook = useRef(new THREE.Vector3())

  const sections = useMemo(() => NARRATIVE_SECTIONS, [])

  useFrame(() => {
    const { current, next, local } = getSectionState(progress)

    const p1 = new THREE.Vector3(current.camera.x, current.camera.y, current.camera.z)
    const l1 = new THREE.Vector3(current.lookAt.x, current.lookAt.y, current.lookAt.z)

    let p2 = p1
    let l2 = l1

    if (next) {
      p2 = new THREE.Vector3(next.camera.x, next.camera.y, next.camera.z)
      l2 = new THREE.Vector3(next.lookAt.x, next.lookAt.y, next.lookAt.z)
    }

    const eased = local * local * (3 - 2 * local)
    targetPos.current.lerpVectors(p1, p2, eased)
    targetLook.current.lerpVectors(l1, l2, eased)

    camera.position.lerp(targetPos.current, 0.08)
    camera.lookAt(targetLook.current)
  })

  return null
}
