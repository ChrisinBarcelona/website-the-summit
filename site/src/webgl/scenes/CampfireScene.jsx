import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { NARRATIVE_SECTIONS } from '../../data/sections'

export function CampfireScene({ progress }) {
  const sections = [NARRATIVE_SECTIONS[4], NARRATIVE_SECTIONS[5]]
  const isActive = sections.some((s) => progress >= s.start - 0.1 && progress <= s.end + 0.1)

  const fireRef = useRef()
  const lightRef = useRef()
  const sparksRef = useRef()

  const particles = useMemo(() => {
    return Array.from({ length: 16 }, (_, i) => ({
      idx: i,
      x: Math.random() * 0.4 - 0.2,
      z: Math.random() * 0.4 - 0.2,
      speed: 0.3 + Math.random() * 0.5,
      offset: Math.random() * 100,
    }))
  }, [])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (lightRef.current) {
      lightRef.current.intensity = 1.5 + Math.sin(t * 10) * 0.4 + Math.cos(t * 7) * 0.2
    }
    if (fireRef.current) {
      fireRef.current.scale.y = 1 + Math.sin(t * 12) * 0.15
    }
    if (sparksRef.current) {
      sparksRef.current.children.forEach((child, i) => {
        const p = particles[i]
        const y = ((t * p.speed + p.offset) % 1.5)
        child.position.y = y
        child.position.x = p.x + Math.sin(t * 2 + p.offset) * 0.05
        child.position.z = p.z - 2 + Math.cos(t * 2 + p.offset) * 0.05
        child.material.opacity = 0.7 * (1 - y / 1.5)
      })
    }
  })

  if (!isActive) return null

  return (
    <group>
      {/* Ground */}
      <mesh position={[0, -0.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[12, 32]} />
        <meshStandardMaterial color="#1c1917" roughness={1} />
      </mesh>

      {/* Fire pit logs */}
      <group position={[0, -0.35, -2]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.08, 0.08, 0.8, 8]} />
          <meshStandardMaterial color="#3e2723" />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 3]}>
          <cylinderGeometry args={[0.08, 0.08, 0.8, 8]} />
          <meshStandardMaterial color="#3e2723" />
        </mesh>
      </group>

      {/* Fire */}
      <group ref={fireRef} position={[0, -0.1, -2]}>
        <mesh>
          <coneGeometry args={[0.25, 0.7, 8]} />
          <meshBasicMaterial color="#f97316" transparent opacity={0.85} />
        </mesh>
        <mesh position={[0, 0.15, 0]}>
          <coneGeometry args={[0.15, 0.5, 8]} />
          <meshBasicMaterial color="#facc15" transparent opacity={0.8} />
        </mesh>
        <pointLight ref={lightRef} position={[0, 0.5, 0]} intensity={2} distance={10} color="#f97316" />
      </group>

      {/* Fire sparks */}
      <group ref={sparksRef}>
        {particles.map((p) => (
          <mesh key={p.idx} position={[p.x, 0, p.z - 2]}>
            <sphereGeometry args={[0.02, 4, 4]} />
            <meshBasicMaterial color="#fbbf24" transparent opacity={0.7} />
          </mesh>
        ))}
      </group>

      {/* Sitting figures */}
      {[-1.8, 1.8, 0].map((x, i) => (
        <group key={i} position={[x, -0.3, -3.2 + Math.abs(x) * 0.2]}>
          <mesh>
            <capsuleGeometry args={[0.22, 0.6, 4, 8]} />
            <meshStandardMaterial color={['#475569', '#7c3aed', '#0ea5e9'][i]} />
          </mesh>
          <mesh position={[0, 0.5, 0]}>
            <sphereGeometry args={[0.18, 12, 12]} />
            <meshStandardMaterial color="#ffedd5" />
          </mesh>
        </group>
      ))}
    </group>
  )
}
