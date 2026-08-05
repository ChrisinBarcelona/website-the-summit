import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { NARRATIVE_SECTIONS } from '../../data/sections'

export function SummitScene({ progress }) {
  const section = NARRATIVE_SECTIONS[NARRATIVE_SECTIONS.length - 1]
  const isActive = progress >= section.start - 0.1

  const sweepRef = useRef()

  const terrain = useMemo(() => {
    const geo = new THREE.PlaneGeometry(80, 80, 24, 24)
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const y = pos.getY(i)
      const dist = Math.sqrt(x * x + y * y)
      const height = Math.max(0, 6 - dist * 0.15) + Math.sin(x * 0.1) * 0.5 + Math.cos(y * 0.1) * 0.5
      pos.setZ(i, height)
    }
    geo.computeVertexNormals()
    return geo
  }, [])

  useFrame(({ clock }) => {
    if (sweepRef.current && progress > section.start + 0.05) {
      sweepRef.current.rotation.y = clock.elapsedTime * 0.05
    }
  })

  if (!isActive) return null

  return (
    <group>
      {/* Summit terrain */}
      <mesh geometry={terrain} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, -10]}>
        <meshStandardMaterial color="#4a6741" roughness={0.9} flatShading />
      </mesh>

      {/* Distant peaks */}
      {Array.from({ length: 6 }, (_, i) => {
        const angle = (i / 6) * Math.PI * 2
        const radius = 25 + Math.random() * 10
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * radius, 2, Math.sin(angle) * radius - 10]}
          >
            <coneGeometry args={[4 + Math.random() * 3, 8 + Math.random() * 4, 5]} />
            <meshStandardMaterial color="#94a3b8" roughness={0.8} flatShading />
          </mesh>
        )
      })}

      {/* Summit marker / flag */}
      <group ref={sweepRef} position={[0, 1.5, -8]}>
        <mesh>
          <cylinderGeometry args={[0.04, 0.04, 2.5, 8]} />
          <meshStandardMaterial color="#3e2723" />
        </mesh>
        <mesh position={[0.4, 0.8, 0]}>
          <planeGeometry args={[0.8, 0.5]} />
          <meshBasicMaterial color="#38bdf8" side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* Sun */}
      <mesh position={[0, 12, -15]}>
        <sphereGeometry args={[2, 16, 16]} />
        <meshBasicMaterial color="#fff7ed" />
      </mesh>
      <directionalLight position={[0, 12, -5]} intensity={1.4} color="#fff7ed" />
    </group>
  )
}
