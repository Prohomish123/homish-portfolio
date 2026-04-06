import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

export default function FloatingGeometry() {
  const torusRef = useRef<THREE.Mesh>(null)
  const icoRef = useRef<THREE.Mesh>(null)
  const octaRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (torusRef.current) {
      torusRef.current.rotation.x = t * 0.15
      torusRef.current.rotation.y = t * 0.1
    }
    if (icoRef.current) {
      icoRef.current.rotation.x = t * 0.1
      icoRef.current.rotation.z = t * 0.08
    }
    if (octaRef.current) {
      octaRef.current.rotation.y = t * 0.12
      octaRef.current.rotation.z = t * 0.06
    }
  })

  return (
    <>
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={1.5}>
        <mesh ref={torusRef} position={[-3, 1, -2]}>
          <torusKnotGeometry args={[0.6, 0.2, 128, 32]} />
          <MeshDistortMaterial
            color="#1a1a2e"
            emissive="#0a0a1a"
            roughness={0.3}
            metalness={0.8}
            wireframe
            distort={0.2}
            speed={2}
          />
        </mesh>
      </Float>

      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <mesh ref={icoRef} position={[3.5, -0.5, -3]}>
          <icosahedronGeometry args={[0.8, 1]} />
          <meshStandardMaterial
            color="#111"
            emissive="#1a1a2e"
            roughness={0.2}
            metalness={0.9}
            wireframe
          />
        </mesh>
      </Float>

      <Float speed={1} rotationIntensity={0.2} floatIntensity={2}>
        <mesh ref={octaRef} position={[0, 2.5, -4]}>
          <octahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial
            color="#0d0d0d"
            emissive="#111133"
            roughness={0.1}
            metalness={1}
            wireframe
          />
        </mesh>
      </Float>
    </>
  )
}
