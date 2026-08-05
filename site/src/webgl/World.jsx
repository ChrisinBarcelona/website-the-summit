import { Canvas } from '@react-three/fiber'
import { CameraRig } from './CameraRig'
import { Atmosphere } from './effects/Atmosphere'
import { CaveScene } from './scenes/CaveScene'
import { StairwayScene } from './scenes/StairwayScene'
import { ValleyScene } from './scenes/ValleyScene'
import { WildernessScene } from './scenes/WildernessScene'
import { CampfireScene } from './scenes/CampfireScene'
import { BridgeScene } from './scenes/BridgeScene'
import { SummitScene } from './scenes/SummitScene'

export function World({ progress, reducedMotion = false }) {
  if (reducedMotion) {
    return (
      <div
        className="fixed inset-0 z-0"
        style={{
          background: 'radial-gradient(circle at 50% 30%, #1a1815 0%, #0a0a0c 70%)',
        }}
        aria-hidden="true"
      />
    )
  }

  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        camera={{ fov: 60, near: 0.1, far: 200, position: [0, 1.6, 5] }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: false }}
        style={{ background: '#0a0a0c' }}
        frameloop="always"
      >
        <CameraRig progress={progress} />
        <Atmosphere progress={progress} />
        <CaveScene progress={progress} />
        <StairwayScene progress={progress} />
        <ValleyScene progress={progress} />
        <WildernessScene progress={progress} />
        <CampfireScene progress={progress} />
        <BridgeScene progress={progress} />
        <SummitScene progress={progress} />
      </Canvas>
    </div>
  )
}

export default World
