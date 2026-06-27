import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { useTheme } from '../../hooks/ThemeContext'

/* Build gear shape — 12 teeth for performance, but perfectly proportioned */
function createGearShape(teethCount, outerR, innerR, holeR) {
  const shape = new THREE.Shape()
  const anglePerTooth = (Math.PI * 2) / teethCount
  const halfTooth = anglePerTooth * 0.28
  const halfGap = anglePerTooth * 0.22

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

  // Center hole
  const hole = new THREE.Path()
  for (let i = 0; i <= 24; i++) {
    const a = (i / 24) * Math.PI * 2
    if (i === 0) hole.moveTo(Math.cos(a) * holeR, Math.sin(a) * holeR)
    else hole.lineTo(Math.cos(a) * holeR, Math.sin(a) * holeR)
  }
  shape.holes.push(hole)
  
  // Cut out 6 circular weight-saving holes (spokes) for a premium look
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2
    const spoke = new THREE.Path()
    const sr = 0.38
    const d = 1.15
    for (let j = 0; j <= 16; j++) {
      const sa = (j / 16) * Math.PI * 2
      const sx = Math.cos(a) * d + Math.cos(sa) * sr
      const sy = Math.sin(a) * d + Math.sin(sa) * sr
      if (j === 0) spoke.moveTo(sx, sy)
      else spoke.lineTo(sx, sy)
    }
    shape.holes.push(spoke)
  }
  
  return shape
}

export default function MetalGear() {
  const groupRef = useRef()
  const { theme } = useTheme()

  const gearGeo = useMemo(() => {
    const shape = createGearShape(12, 2.2, 1.8, 0.45)
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.5,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.06,
      bevelSegments: 2,
    })
  }, [])
  
  const innerGearGeo = useMemo(() => {
    const shape = createGearShape(8, 1.0, 0.8, 0.45)
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.25,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.03,
      bevelSegments: 1,
    })
  }, [])

  // Floating animation
  const lastUpdate = useRef(0)
  useFrame((state) => {
    if (!groupRef.current) return
    const now = state.clock.elapsedTime
    if (now - lastUpdate.current < 0.033) return
    lastUpdate.current = now

    // Only apply a gentle bobbing motion, OrbitControls handles the rotation
    groupRef.current.position.y = Math.sin(now * 0.5) * 0.15
  })

  // Premium materials that work well WITHOUT an HDRI environment map
  const metalBody = <meshStandardMaterial color="#667080" metalness={0.6} roughness={0.35} />
  const chromeAccents = <meshStandardMaterial color="#c0c8d0" metalness={0.7} roughness={0.2} />

  return (
    <>
      <OrbitControls 
        enableZoom={false} 
        enablePan={false} 
        enableDamping={true}
        dampingFactor={0.05}
        autoRotate={true}
        autoRotateSpeed={1.5}
        cursor="grab"
      />

      {/* Studio Lighting - Stronger to illuminate the dark metal */}
      <ambientLight intensity={0.8} />
      
      {/* Main key light */}
      <directionalLight position={[5, 8, 5]} intensity={2.5} color="#ffffff" />
      {/* Fill light */}
      <directionalLight position={[-5, -2, -4]} intensity={1.5} color="#99aadd" />
      {/* Strong backlight/rim light to give it a 3D pop */}
      <directionalLight position={[0, 0, -5]} intensity={2} color="#ffffff" />
      
      {/* Primary Theme Glow */}
      <pointLight position={[3, 3, 2]} color={theme.accent} intensity={12} distance={15} />
      {/* Secondary Theme Glow */}
      <pointLight position={[-3, -3, 1]} color={theme.accentAlt} intensity={10} distance={15} />

      <group ref={groupRef} position={[0, 0, -0.25]} scale={1.1}>
        {/* Main outer gear */}
        <mesh geometry={gearGeo}>
          {metalBody}
        </mesh>

        {/* Secondary inner gear (stacked for depth) */}
        <mesh geometry={innerGearGeo} position={[0, 0, 0.55]} rotation={[0, 0, 0.2]}>
          {chromeAccents}
        </mesh>

        {/* Inner Hub Ring */}
        <mesh position={[0, 0, 0.25]}>
          <torusGeometry args={[0.48, 0.06, 12, 32]} />
          {chromeAccents}
        </mesh>

        {/* Central Hub Cylinder */}
        <mesh position={[0, 0, 0.25]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.2, 0.2, 0.65, 24]} />
          {metalBody}
        </mesh>

        {/* Inner hex keyway */}
        <mesh position={[0, 0, 0.6]} rotation={[Math.PI / 2, 0, Math.PI / 6]}>
          <cylinderGeometry args={[0.12, 0.12, 0.15, 6]} />
          <meshStandardMaterial color="#222530" metalness={0.5} roughness={0.6} />
        </mesh>
      </group>
    </>
  )
}
