import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { NARRATIVE_SECTIONS } from '../../data/sections'

export function WildernessScene({ progress }) {
  const section = NARRATIVE_SECTIONS[3]
  const isActive = progress >= section.start - 0.1 && progress <= section.end + 0.1

  const companionsRef = useRef()

  const trees = useMemo(() => {
    const items = []
    for (let i = 0; i < 30; i++) {
      items.push({
        position: [THREE.MathUtils.randFloat(-15, 15), 0, THREE.MathUtils.randFloat(-8, -25)],
        scale: 0.5 + Math.random() * 1.2,
      })
    }
    return items
  }, [])

  useFrame(({ clock }) => {
    if (companionsRef.current) {
      companionsRef.current.position.x = Math.sin(clock.elapsedTime * 0.5) * 0.15
    }
  })

  if (!isActive) return null

  return (
    <group>
      {/* Ground path */}
      <mesh position={[0, -0.5, -10]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8, 40]} />
        <meshStandardMaterial color="#3d4a28" roughness={1} />
      </mesh>

      {/* Trees */}
      {trees.map((t, i) => (
        <group key={i} position={t.position} scale={t.scale}>
          <mesh position={[0, 0.8, 0]}>
            <coneGeometry args={[0.6, 2.5, 6]} />
            <meshStandardMaterial color="#14532d" roughness={0.9} flatShading />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.15, 0.2, 0.8, 6]} />
            <meshStandardMaterial color="#3e2723" roughness={1} />
          </mesh>
        </group>
      ))}

      {/* Companions */}
      <group ref={companionsRef}>
        {/* Scientist */}
        <group position={[-2, -0.5, -4]}>
          <mesh>
            <capsuleGeometry args={[0.25, 0.8, 4, 8]} />
            <meshStandardMaterial color="#e2e8f0" />
          </mesh>
          <mesh position={[0, 0.6, 0]}>
            <sphereGeometry args={[0.22, 12, 12]} />
            <meshStandardMaterial color="#ffedd5" />
          </mesh>
        </group>

        {/* Graphic Designer */}
        <group position={[2.2, -0.5, -3.5]}>
          <mesh>
            <capsuleGeometry args={[0.25, 0.8, 4, 8]} />
            <meshStandardMaterial color="#c026d3" />
          </mesh>
          <mesh position={[0, 0.6, 0]}>
            <sphereGeometry args={[0.22, 12, 12]} />
            <meshStandardMaterial color="#ffedd5" />
          </mesh>
        </group>
      </group>
    </group>
  )
}
