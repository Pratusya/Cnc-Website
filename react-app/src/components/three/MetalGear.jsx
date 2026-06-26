import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/* Build gear shape — reduced to 12 teeth for performance */
function createGearShape(teethCount, outerR, innerR, holeR) {
  const shape = new THREE.Shape()
  const anglePerTooth = (Math.PI * 2) / teethCount
  const halfTooth = anglePerTooth * 0.3
  const halfGap = anglePerTooth * 0.2

  for (let i = 0; i < teethCount; i++) {
    const a = i * anglePerTooth
    const a0 = a - halfTooth - halfGap
    const a1 = a - halfTooth
    const a2 = a + halfTooth
    const a3 = a + halfTooth + halfGap

    if (i === 0) shape.moveTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR)
    shape.lineTo(Math.cos(a1) * outerR, Math.sin(a1) * outerR)
    shape.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR)
    shape.lineTo(Math.cos(a3) * innerR, Math.sin(a3) * innerR)
  }
  shape.closePath()

  // Center hole — reduced segments
  const hole = new THREE.Path()
  for (let i = 0; i <= 24; i++) {
    const a = (i / 24) * Math.PI * 2
    if (i === 0) hole.moveTo(Math.cos(a) * holeR, Math.sin(a) * holeR)
    else hole.lineTo(Math.cos(a) * holeR, Math.sin(a) * holeR)
  }
  shape.holes.push(hole)
  return shape
}

export default function MetalGear({ mousePos = { x: 0, y: 0 } }) {
  const groupRef = useRef()

  const gearGeo = useMemo(() => {
    const shape = createGearShape(12, 2.2, 1.7, 0.5)
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.45,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.05,
      bevelSegments: 1, // Reduced from 3
    })
  }, [])

  // Throttle rotation to ~30fps
  const lastUpdate = useRef(0)
  useFrame((state) => {
    if (!groupRef.current) return
    const now = state.clock.elapsedTime
    if (now - lastUpdate.current < 0.033) return
    lastUpdate.current = now

    groupRef.current.rotation.z += 0.003
    groupRef.current.position.y = Math.sin(now * 0.5) * 0.12
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, mousePos.y * 1.5, 0.04)
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mousePos.x * 1.5, 0.04)
  })

  return (
    <>
      {/* Simple lighting — NO Environment HDR map */}
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#ffffff" />
      <pointLight position={[3, 2, 3]} color="#FF6B1A" intensity={3} distance={14} />
      <pointLight position={[-3, -1, 2]} color="#00AAFF" intensity={2} distance={12} />
      <ambientLight intensity={0.3} />

      <group ref={groupRef} position={[0, 0, -0.22]}>
        {/* Main gear body */}
        <mesh geometry={gearGeo}>
          <meshStandardMaterial color="#8a8a8a" metalness={0.9} roughness={0.22} />
        </mesh>

        {/* Inner ring — reduced segments */}
        <mesh position={[0, 0, 0.22]}>
          <torusGeometry args={[0.52, 0.07, 8, 24]} />
          <meshStandardMaterial color="#999" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Center hub */}
        <mesh position={[0, 0, 0.22]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.22, 0.22, 0.6, 16]} />
          <meshStandardMaterial color="#999" metalness={0.9} roughness={0.15} />
        </mesh>

        {/* Inner hex keyway */}
        <mesh position={[0, 0, 0.52]} rotation={[0, 0, Math.PI / 6]}>
          <cylinderGeometry args={[0.12, 0.12, 0.1, 6]} />
          <meshStandardMaterial color="#555" metalness={0.9} roughness={0.3} />
        </mesh>
      </group>
    </>
  )
}
