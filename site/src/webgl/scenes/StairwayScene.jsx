import * as THREE from 'three'
import { NARRATIVE_SECTIONS } from '../../data/sections'

export function StairwayScene({ progress }) {
  const section = NARRATIVE_SECTIONS[1]
  const isActive = progress >= section.start - 0.1 && progress <= section.end + 0.1

  if (!isActive) return null

  const steps = Array.from({ length: 18 }, (_, i) => (
    <mesh key={i} position={[i * 0.5 - 2, i * 0.18, -i * 0.35 - 1]}>
      <boxGeometry args={[1.6, 0.15, 0.5]} />
      <meshStandardMaterial color="#6b655a" roughness={0.9} />
    </mesh>
  ))

  return (
    <group>
      {steps}
      {/* Exit light */}
      <mesh position={[7, 4, -8]}>
        <planeGeometry args={[6, 6]} />
        <meshBasicMaterial color="#fff7ed" transparent opacity={0.15} />
      </mesh>
      <pointLight position={[7, 4, -7]} intensity={2} distance={20} color="#fff7ed" />

      {/* Dust particles */}
      {Array.from({ length: 20 }, (_, i) => (
        <mesh key={`d-${i}`} position={[Math.random() * 6 - 1, 1 + Math.random() * 3, -Math.random() * 6]}>
          <sphereGeometry args={[0.02, 4, 4]} />
          <meshBasicMaterial color="#fff7ed" transparent opacity={0.4} />
        </mesh>
      ))}
    </group>
  )
}
