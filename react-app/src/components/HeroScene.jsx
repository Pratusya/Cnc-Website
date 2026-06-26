import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import MetalGear from "./three/MetalGear";
import SparkParticles from "./three/SparkParticles";

export default function HeroScene({ isMobile, mousePos }) {
  return (
    <Canvas
      camera={{
        position: [0, 0, isMobile ? 7.6 : 6.4],
        fov: isMobile ? 52 : 43,
      }}
      dpr={[1, 1.25]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <Suspense fallback={null}>
        <SparkParticles count={1000} />
        <MetalGear mousePos={mousePos} scale={isMobile ? 0.78 : 0.96} />
      </Suspense>
    </Canvas>
  );
}
