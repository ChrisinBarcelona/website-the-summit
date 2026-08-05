import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { NARRATIVE_SECTIONS } from '../../data/sections'

export function ValleyScene({ progress }) {
  const section = NARRATIVE_SECTIONS[2]
  const isActive = progress >= section.start - 0.1 && progress <= section.end + 0.1

  const cloudsRef = useRef()

  const terrainPoints = useMemo(() => {
    const geo = new THREE.PlaneGeometry(60, 60, 32, 32)
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const y = pos.getY(i)
      pos.setZ(i, Math.sin(x * 0.15) * 1.5 + Math.cos(y * 0.12) * 1.2 + Math.random() * 0.2)
    }
    geo.computeVertexNormals()
    return geo
  }, [])

  useFrame(({ clock }) => {
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y = clock.elapsedTime * 0.02
    }
  })

  if (!isActive) return null

  return (
    <group>
      {/* Valley terrain */}
      <mesh geometry={terrainPoints} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, -10]}>
        <meshStandardMaterial color="#3f6212" roughness={1} flatShading />
      </mesh>

      {/* Distant mountain */}
      <mesh position={[0, 4, -35]}>
        <coneGeometry args={[8, 16, 6]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.8} flatShading />
      </mesh>
      <mesh position={[0, 10, -35]}>
        <coneGeometry args={[3, 5, 6]} />
        <meshStandardMaterial color="#fff" roughness={0.5} flatShading />
      </mesh>

      {/* AI robot companion */}
      <group position={[1.2, -0.3, -2]}>
        <mesh>
          <boxGeometry args={[0.25, 0.35, 0.25]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={0.4} />
        </mesh>
        <mesh position={[0, 0.25, 0]}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={0.6} />
        </mesh>
      </group>

      {/* Clouds */}
      <group ref={cloudsRef}>
        {Array.from({ length: 8 }, (_, i) => (
          <mesh
            key={i}
            position={[Math.random() * 30 - 15, 8 + Math.random() * 4, -15 - Math.random() * 20]}
          >
            <sphereGeometry args={[1.5 + Math.random() * 2, 8, 8]} />
            <meshBasicMaterial color="#fff" transparent opacity={0.25} />
          </mesh>
        ))}
      </group>

      {/* Sun */}
      <mesh position={[10, 12, -20]}>
        <sphereGeometry args={[1.5, 16, 16]} />
        <meshBasicMaterial color="#fbbf24" />
      </mesh>
      <directionalLight position={[10, 12, -10]} intensity={1.2} color="#fff7ed" />
    </group>
  )
}
