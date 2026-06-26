import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function SparkParticles({ count = 350 }) {
  const pointsRef = useRef()
  const velocities = useRef()

  const { positions, colors, sizes } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    const vels = new Float32Array(count * 3)

    const c1 = new THREE.Color('#1d62d6')
    const c2 = new THREE.Color('#ffffff')
    const c3 = new THREE.Color('#5b8def')

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      positions[i3] = (Math.random() - 0.5) * 30
      positions[i3 + 1] = (Math.random() - 0.5) * 20
      positions[i3 + 2] = (Math.random() - 0.5) * 10 - 5

      vels[i3] = (Math.random() - 0.5) * 0.004
      vels[i3 + 1] = Math.random() * 0.006 + 0.001
      vels[i3 + 2] = (Math.random() - 0.5) * 0.002

      const r = Math.random()
      const color = r < 0.6 ? c1 : r < 0.85 ? c2 : c3
      colors[i3] = color.r
      colors[i3 + 1] = color.g
      colors[i3 + 2] = color.b

      sizes[i] = Math.random() * 2.5 + 0.5
    }

    velocities.current = vels
    return { positions, colors, sizes }
  }, [count])

  // Throttle to ~30fps instead of 60fps
  const lastUpdate = useRef(0)
  useFrame((state) => {
    if (!pointsRef.current) return
    const now = state.clock.elapsedTime
    if (now - lastUpdate.current < 0.033) return // ~30fps
    lastUpdate.current = now

    const posArr = pointsRef.current.geometry.attributes.position.array
    const vels = velocities.current

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      posArr[i3] += vels[i3]
      posArr[i3 + 1] += vels[i3 + 1]
      posArr[i3 + 2] += vels[i3 + 2]

      if (posArr[i3 + 1] > 12) {
        posArr[i3 + 1] = -12
        posArr[i3] = (Math.random() - 0.5) * 30
      }
      if (Math.abs(posArr[i3]) > 16) {
        posArr[i3] = -Math.sign(posArr[i3]) * 15
      }
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} count={count} itemSize={3} />
        <bufferAttribute attach="attributes-color" array={colors} count={count} itemSize={3} />
        <bufferAttribute attach="attributes-size" array={sizes} count={count} itemSize={1} />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={`
          attribute float size;
          varying vec3 vColor;
          void main() {
            vColor = color;
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = size * (200.0 / -mvPosition.z);
            gl_Position = projectionMatrix * mvPosition;
          }
        `}
        fragmentShader={`
          varying vec3 vColor;
          void main() {
            float dist = length(gl_PointCoord - vec2(0.5));
            if (dist > 0.5) discard;
            float alpha = 1.0 - smoothstep(0.15, 0.5, dist);
            gl_FragColor = vec4(vColor, alpha * 0.45);
          }
        `}
        transparent
        depthWrite={false}
        vertexColors
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
