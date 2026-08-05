import * as THREE from 'three'
import { NARRATIVE_SECTIONS } from '../../data/sections'

export function BridgeScene({ progress }) {
  const section = NARRATIVE_SECTIONS[6]
  const isActive = progress >= section.start - 0.1 && progress <= section.end + 0.1

  if (!isActive) return null

  return (
    <group>
      {/* River */}
      <mesh position={[0, -2, -5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 30]} />
        <meshStandardMaterial color="#1e3a8a" roughness={0.3} metalness={0.2} />
      </mesh>

      {/* Cliff sides */}
      <mesh position={[-4, 0, -5]}>
        <boxGeometry args={[3, 6, 20]} />
        <meshStandardMaterial color="#57534e" roughness={0.9} />
      </mesh>
      <mesh position={[4, 0, -5]}>
        <boxGeometry args={[3, 6, 20]} />
        <meshStandardMaterial color="#57534e" roughness={0.9} />
      </mesh>

      {/* Rope bridge */}
      <mesh position={[0, 0.2, -5]} rotation={[0, 0, 0]}>
        <boxGeometry args={[4.5, 0.05, 1.2]} />
        <meshStandardMaterial color="#78350f" roughness={1} />
      </mesh>
      {[-0.55, 0.55].map((x, i) => (
        <mesh key={i} position={[x, 0.6, -5]}>
          <cylinderGeometry args={[0.02, 0.02, 5, 8]} rotation={[0, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#92400e" />
        </mesh>
      ))}

      {/* Team prodding bridge */}
      {[-1.5, -0.5, 0.5].map((x, i) => (
        <group key={i} position={[x, -0.3, -2.5]}>
          <mesh>
            <capsuleGeometry args={[0.2, 0.7, 4, 8]} />
            <meshStandardMaterial color={['#0ea5e9', '#a855f7', '#22c55e'][i]} />
          </mesh>
          <mesh position={[0, 0.55, 0]}>
            <sphereGeometry args={[0.16, 12, 12]} />
            <meshStandardMaterial color="#ffedd5" />
          </mesh>
        </group>
      ))}
    </group>
  )
}
