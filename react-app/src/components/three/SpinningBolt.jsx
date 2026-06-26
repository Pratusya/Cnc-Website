import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function SpinningBolt() {
  const groupRef = useRef()
  const lastUpdate = useRef(0)

  useFrame((state) => {
    if (!groupRef.current) return
    const now = state.clock.elapsedTime
    if (now - lastUpdate.current < 0.033) return // ~30fps
    lastUpdate.current = now
    groupRef.current.rotation.y += 0.01
    groupRef.current.position.y = Math.sin(now * 0.8) * 0.1
  })

  const hexShape = useMemo(() => {
    const shape = new THREE.Shape()
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2 - Math.PI / 6
      const x = Math.cos(angle) * 0.6
      const y = Math.sin(angle) * 0.6
      if (i === 0) shape.moveTo(x, y)
      else shape.lineTo(x, y)
    }
    shape.closePath()
    return shape
  }, [])

  return (
    <>
      {/* Simple lighting — NO Environment HDR */}
      <directionalLight position={[3, 3, 3]} intensity={1.5} />
      <pointLight position={[2, 1, 2]} color="#1d62d6" intensity={2} />
      <ambientLight intensity={0.3} />

      <group ref={groupRef} scale={1.2}>
        {/* Bolt head */}
        <mesh position={[0, 0.5, 0]}>
          <extrudeGeometry args={[hexShape, { depth: 0.35, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 1 }]} />
          <meshStandardMaterial color="#90a8c7" metalness={0.85} roughness={0.25} />
        </mesh>

        {/* Bolt shaft — reduced segments */}
        <mesh position={[0, -0.15, 0.175]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.22, 0.22, 1.2, 16]} />
          <meshStandardMaterial color="#8ea6c6" metalness={0.85} roughness={0.3} />
        </mesh>

        {/* Thread grooves — reduced from 8 to 3 */}
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[0, -0.15 + i * 0.25, 0.175]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.23, 0.015, 4, 16]} />
            <meshStandardMaterial color="#7d92ac" metalness={0.85} roughness={0.3} />
          </mesh>
        ))}
      </group>
    </>
  )
}
