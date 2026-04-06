import { Canvas } from '@react-three/fiber'
import ParticleField from './ParticleField'
import FloatingGeometry from './FloatingGeometry'

export default function Scene3D() {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.15} />
        <directionalLight position={[5, 5, 5]} intensity={0.3} color="#ffffff" />
        <pointLight position={[-5, 3, 2]} intensity={0.2} color="#4444ff" />
        <ParticleField />
        <FloatingGeometry />
      </Canvas>
    </div>
  )
}
