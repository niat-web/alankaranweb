import { useRef, Suspense, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Torus, Box, Sphere, Float } from "@react-three/drei";
import * as THREE from "three";
import { isWebGLAvailable } from "@/lib/webgl";

function DecorScene({ mouseX, mouseY }: { mouseX: number; mouseY: number }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += 0.004;
    groupRef.current.rotation.x +=
      (mouseY * 0.3 - groupRef.current.rotation.x) * 0.04;
    groupRef.current.rotation.y +=
      (mouseX * 0.3 - groupRef.current.rotation.y) * 0.01;
    void state;
  });

  return (
    <>
      <ambientLight intensity={0.5} color="#f5e6d0" />
      <pointLight position={[4, 4, 4]} intensity={3} color="#fdf0e0" />
      <pointLight position={[-4, -2, 3]} intensity={1.5} color="#c9a96e" />

      <group ref={groupRef}>
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.8}>
          <Torus position={[0, 0, 0]} args={[1.4, 0.12, 16, 80]}>
            <meshStandardMaterial
              color="#c9a96e"
              metalness={0.9}
              roughness={0.1}
            />
          </Torus>
        </Float>

        <Float
          speed={2}
          rotationIntensity={1}
          floatIntensity={1}
          floatingRange={[-0.2, 0.2]}
        >
          <Torus
            position={[0, 0, 0]}
            args={[0.9, 0.07, 16, 80]}
            rotation={[Math.PI / 4, 0, Math.PI / 6]}
          >
            <meshStandardMaterial
              color="#b8936a"
              metalness={0.85}
              roughness={0.15}
            />
          </Torus>
        </Float>

        <Float speed={1.2} floatIntensity={0.6}>
          <Box position={[2.5, -0.5, -0.5]} args={[0.8, 1.1, 0.08]}>
            <meshStandardMaterial
              color="#f5ede0"
              metalness={0.1}
              roughness={0.6}
            />
          </Box>
        </Float>

        <Float speed={1.8} floatIntensity={0.9} floatingRange={[-0.3, 0.3]}>
          <Sphere position={[-2.2, 0.8, -0.5]} args={[0.45, 32, 32]}>
            <meshStandardMaterial
              color="#e8cfc0"
              metalness={0.2}
              roughness={0.5}
              transparent
              opacity={0.85}
            />
          </Sphere>
        </Float>

        <Float speed={0.8} floatIntensity={0.5}>
          <Sphere position={[1.8, 1.2, -1]} args={[0.25, 32, 32]}>
            <meshStandardMaterial
              color="#c9a96e"
              metalness={0.8}
              roughness={0.2}
            />
          </Sphere>
        </Float>

        <Float speed={2.2} floatIntensity={1.2}>
          <Sphere position={[-1.5, -1.2, 0.5]} args={[0.18, 32, 32]}>
            <meshStandardMaterial
              color="#d4b896"
              metalness={0.7}
              roughness={0.3}
            />
          </Sphere>
        </Float>
      </group>
    </>
  );
}

interface DecorCanvasProps {
  mouseX?: number;
  mouseY?: number;
  isMobile?: boolean;
}

export default function DecorCanvas({
  mouseX = 0,
  mouseY = 0,
  isMobile = false,
}: DecorCanvasProps) {
  const [webglOk, setWebglOk] = useState<boolean | null>(null);

  useEffect(() => {
    setWebglOk(isWebGLAvailable());
  }, []);

  if (webglOk === null || !webglOk) return null;

  return (
    <Suspense fallback={null}>
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
        dpr={isMobile ? [0.5, 1] : [1, 1.5]}
        performance={{ min: 0.5 }}
      >
        <DecorScene mouseX={mouseX} mouseY={mouseY} />
      </Canvas>
    </Suspense>
  );
}
