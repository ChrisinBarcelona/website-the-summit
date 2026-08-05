import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { NARRATIVE_SECTIONS } from '../../data/sections'

export function CaveScene({ progress }) {
  const section = NARRATIVE_SECTIONS[0]
  const isActive = progress >= section.start - 0.1 && progress <= section.end + 0.1

  const glyphsRef = useRef()
  const matchRef = useRef()

  const glyphs = useMemo(() => {
    const items = []
    for (let i = 0; i < 24; i++) {
      items.push({
        position: [THREE.MathUtils.randFloat(-3, 3), THREE.MathUtils.randFloat(0.5, 3), -4.8],
        scale: [0.05 + Math.random() * 0.1, 0.1 + Math.random() * 0.25, 0.02],
        rotation: [0, 0, Math.random() * Math.PI],
      })
    }
    return items
  }, [])

  useFrame(({ clock }) => {
    if (matchRef.current) {
      matchRef.current.intensity = 1.2 + Math.sin(clock.elapsedTime * 8) * 0.3
    }
  })

  if (!isActive) return null

  return (
    <group>
      {/* Cave walls */}
      <mesh position={[0, 2, -5]}>
        <planeGeometry args={[14, 7]} />
        <meshStandardMaterial color="#1a1815" roughness={0.9} />
      </mesh>
      <mesh position={[-7, 2, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[12, 7]} />
        <meshStandardMaterial color="#141210" roughness={1} />
      </mesh>
      <mesh position={[7, 2, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[12, 7]} />
        <meshStandardMaterial color="#141210" roughness={1} />
      </mesh>
      <mesh position={[0, -0.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[14, 12]} />
        <meshStandardMaterial color="#0f0e0c" roughness={1} />
      </mesh>

      {/* Glowing glyphs */}
      <group ref={glyphsRef}>
        {glyphs.map((g, i) => (
          <mesh key={i} position={g.position} rotation={g.rotation}>
            <boxGeometry args={g.scale} />
            <meshBasicMaterial color="#38bdf8" transparent opacity={0.6} />
          </mesh>
        ))}
      </group>

      {/* Match light */}
      <pointLight ref={matchRef} position={[0.5, 1.5, -3]} intensity={1.5} distance={8} color="#f59e0b" />
    </group>
  )
}
