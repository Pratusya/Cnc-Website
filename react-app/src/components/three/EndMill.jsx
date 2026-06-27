import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function EndMill({ mousePos = { x: 0, y: 0 } }) {
  const groupRef = useRef()
  const blockGroupRef = useRef()
  const tipGlowRef = useRef()
  const cutLightRef = useRef()
  
  // Materials
  const chromeMat = useMemo(() => new THREE.MeshStandardMaterial({ color: 0xa0b0c0, metalness: 1, roughness: 0.15 }), [])
  const tiAlNMat = useMemo(() => new THREE.MeshStandardMaterial({ color: 0x7060a0, metalness: 0.9, roughness: 0.2 }), [])
  const darkMat = useMemo(() => new THREE.MeshStandardMaterial({ color: 0x181c24, metalness: 0.9, roughness: 0.3 }), [])
  const blockMat = useMemo(() => new THREE.MeshStandardMaterial({ color: 0x2a2e38, metalness: 0.85, roughness: 0.4 }), [])
  const hotMat = useMemo(() => new THREE.MeshStandardMaterial({ 
    color: 0xf59e0b, emissive: 0xf55000, emissiveIntensity: 2, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false 
  }), [])

  // Geometries built once
  const geometries = useMemo(() => {
    const geos = {}
    
    // Shank
    geos.shank = new THREE.CylinderGeometry(0.32, 0.32, 2.5, 16)
    geos.ring = new THREE.TorusGeometry(0.33, 0.025, 8, 24)
    geos.chuck = new THREE.CylinderGeometry(0.38, 0.32, 0.9, 16)
    geos.chuckBot = new THREE.CylinderGeometry(0.3, 0.24, 0.3, 16)
    
    // Fluted body
    geos.millBody = new THREE.CylinderGeometry(0.22, 0.22, 2.8, 16)
    
    // Create twisted flute geometries
    geos.flutes = []
    geos.edges = []
    const FLUTES = 4
    for(let f=0; f<FLUTES; f++) {
      const fluteCurve = new THREE.CatmullRomCurve3(
        Array.from({length: 12}, (_, i) => {
          const h = i / 11
          const angle = f / FLUTES * Math.PI * 2 + h * Math.PI * 3
          return new THREE.Vector3(Math.cos(angle) * 0.22, h * 2.8 - 1.8, Math.sin(angle) * 0.22)
        })
      )
      geos.flutes.push(new THREE.TubeGeometry(fluteCurve, 12, 0.06, 5, false))
      
      const edgeCurve = new THREE.CatmullRomCurve3(
        Array.from({length: 8}, (_, i) => {
          const h = i / 7
          const angle = f / FLUTES * Math.PI * 2 + h * Math.PI * 3 + 0.08
          return new THREE.Vector3(Math.cos(angle) * 0.225, h * 2.8 - 1.8, Math.sin(angle) * 0.225)
        })
      )
      geos.edges.push(new THREE.TubeGeometry(edgeCurve, 8, 0.018, 4, false))
    }
    
    geos.endFace = new THREE.CircleGeometry(0.21, 16)
    geos.point = new THREE.ConeGeometry(0.04, 0.12, 8)
    geos.tipGlow = new THREE.SphereGeometry(0.12, 8, 8)
    
    // Block parts
    geos.block = new THREE.BoxGeometry(6, 2, 4)
    geos.pocket = new THREE.BoxGeometry(0.5, 1.05, 4.1)
    geos.pass = new THREE.BoxGeometry(0.48, 0.04, 0.06)
    geos.jaw = new THREE.BoxGeometry(6, 0.8, 1)
    
    return geos
  }, [])

  const lastUpdate = useRef(0)
  
  useFrame((state) => {
    if (!groupRef.current) return
    const now = state.clock.elapsedTime
    
    // Throttle logic to ~30fps
    if (now - lastUpdate.current < 0.033) return
    lastUpdate.current = now

    // Parallax logic based on mousePos
    const targetX = mousePos.y * 1.5
    const targetY = mousePos.x * 1.5
    
    // Drill rotation + plunge
    groupRef.current.rotation.y += 0.4 // Fast spin
    const plungeY = 2 + Math.sin(now * 1.5) * 0.3
    groupRef.current.position.y = plungeY
    
    // Mouse parallax for the entire assembly
    if (blockGroupRef.current) {
      blockGroupRef.current.rotation.x = THREE.MathUtils.lerp(blockGroupRef.current.rotation.x, targetX, 0.04)
      blockGroupRef.current.rotation.y = THREE.MathUtils.lerp(blockGroupRef.current.rotation.y, targetY, 0.04)
      groupRef.current.rotation.x = blockGroupRef.current.rotation.x
      groupRef.current.rotation.z = -blockGroupRef.current.rotation.y
    }

    // Glow effects
    if (tipGlowRef.current) tipGlowRef.current.material.emissiveIntensity = 2 + Math.sin(now * 20) * 1.5
    if (cutLightRef.current) {
      cutLightRef.current.intensity = 2 + Math.sin(now * 30) * 1
      cutLightRef.current.position.y = plungeY - 3.85
    }
  })

  return (
    <>
      <directionalLight position={[5, 10, 5]} intensity={1.5} color="#ffffff" />
      <pointLight ref={cutLightRef} position={[0, -1, 0]} color="#f59e0b" intensity={3} distance={6} />
      <directionalLight position={[-6, 2, -4]} intensity={0.6} color="#4f6f95" />
      <ambientLight intensity={0.4} />

      {/* Drill Assembly */}
      <group ref={groupRef} position={[0, 2, 0]} scale={0.7}>
        <mesh geometry={geometries.shank} material={chromeMat} position={[0, 2.75, 0]} />
        {[2.2, 2.4, 2.6].map((y, i) => (
          <mesh key={i} geometry={geometries.ring} material={darkMat} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} />
        ))}
        <mesh geometry={geometries.chuck} material={chromeMat} position={[0, 1.45, 0]} />
        <mesh geometry={geometries.chuckBot} material={chromeMat} position={[0, 0.95, 0]} />
        
        <mesh geometry={geometries.millBody} material={tiAlNMat} position={[0, -0.4, 0]} />
        
        {geometries.flutes.map((geo, i) => (
          <group key={i}>
            <mesh geometry={geo} material={darkMat} />
            <mesh geometry={geometries.edges[i]} material={chromeMat} />
          </group>
        ))}
        
        <mesh geometry={geometries.endFace} material={tiAlNMat} position={[0, -1.81, 0]} rotation={[-Math.PI / 2, 0, 0]} />
        <mesh geometry={geometries.point} material={chromeMat} position={[0, -1.87, 0]} rotation={[Math.PI, 0, 0]} />
        
        <mesh ref={tipGlowRef} geometry={geometries.tipGlow} material={hotMat} position={[0, -1.82, 0]} scale={[1, 0.5, 1]} />
      </group>

      {/* Workpiece Assembly */}
      <group ref={blockGroupRef} position={[0, -0.8, -1]} scale={0.7}>
        <mesh geometry={geometries.block} material={blockMat} />
        <mesh geometry={geometries.pocket} material={darkMat} position={[0, 0.47, 0]} />
        
        {/* Machined surface passes */}
        {Array.from({length: 37}).map((_, i) => (
          <mesh key={i} geometry={geometries.pass} material={chromeMat} position={[-1.5, 0.98, -1.8 + (i * 0.1)]} />
        ))}
        
        {/* Vise Jaws */}
        <mesh geometry={geometries.jaw} material={darkMat} position={[0, -1.4, 2.5]} />
        <mesh geometry={geometries.jaw} material={darkMat} position={[0, -1.4, -2.5]} />
      </group>
    </>
  )
}
