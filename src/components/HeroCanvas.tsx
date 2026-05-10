import { useRef, useMemo, Suspense, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, Torus } from "@react-three/drei";
import * as THREE from "three";
import { isWebGLAvailable } from "@/lib/webgl";

function FloatingRing({
  position,
  scale,
  speed,
}: {
  position: [number, number, number];
  scale: number;
  speed: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x =
      Math.sin(state.clock.elapsedTime * speed * 0.3) * 0.3;
    ref.current.rotation.y = state.clock.elapsedTime * speed * 0.15;
    ref.current.position.y =
      position[1] + Math.sin(state.clock.elapsedTime * speed * 0.5) * 0.3;
  });
  return (
    <Torus ref={ref} position={position} args={[1, 0.07, 16, 80]} scale={scale}>
      <meshStandardMaterial color="#c9a96e" metalness={0.85} roughness={0.15} />
    </Torus>
  );
}

function FloatingSphere({
  position,
  scale,
}: {
  position: [number, number, number];
  scale: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.position.y =
      position[1] + Math.sin(state.clock.elapsedTime * 0.4) * 0.2;
    ref.current.rotation.y = state.clock.elapsedTime * 0.1;
  });
  return (
    <Sphere ref={ref} position={position} args={[1, 32, 32]} scale={scale}>
      <meshStandardMaterial
        color="#f5e6d0"
        roughness={0.5}
        metalness={0.05}
        transparent
        opacity={0.85}
      />
    </Sphere>
  );
}

function Particles({ isMobile }: { isMobile: boolean }) {
  const count = isMobile ? 30 : 100;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return arr;
  }, [count]);

  const ref = useRef<THREE.Points>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.018;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#c9a96e" size={0.05} transparent opacity={0.5} />
    </points>
  );
}

function MouseLight({ mouseX, mouseY }: { mouseX: number; mouseY: number }) {
  const lightRef = useRef<THREE.PointLight>(null);
  useFrame(() => {
    if (!lightRef.current) return;
    lightRef.current.position.x +=
      (mouseX * 6 - lightRef.current.position.x) * 0.05;
    lightRef.current.position.y +=
      (-mouseY * 4 - lightRef.current.position.y) * 0.05;
  });
  return (
    <pointLight ref={lightRef} color="#f5e0c0" intensity={4} distance={14} />
  );
}

function Scene({ mouseX, mouseY, isMobile }: { mouseX: number; mouseY: number; isMobile: boolean }) {
  return (
    <>
      <ambientLight intensity={0.4} color="#f5e6d8" />
      <directionalLight position={[5, 5, 5]} intensity={0.6} color="#fdf0e0" />
      <MouseLight mouseX={mouseX} mouseY={mouseY} />
      <FloatingRing position={[-3.5, 0.5, -2]} scale={1.2} speed={0.6} />
      <FloatingRing position={[3, -0.5, -3]} scale={0.9} speed={0.8} />
      <FloatingRing position={[0.5, 1.5, -4]} scale={1.5} speed={0.4} />
      <FloatingSphere position={[-1.5, -1, -1]} scale={0.5} />
      <FloatingSphere position={[2.5, 1, -2.5]} scale={0.35} />
      <Particles isMobile={isMobile} />
    </>
  );
}

interface HeroCanvasProps {
  mouseX: number;
  mouseY: number;
  isMobile?: boolean;
}

export default function HeroCanvas({ mouseX, mouseY, isMobile = false }: HeroCanvasProps) {
  const [webglOk, setWebglOk] = useState<boolean | null>(null);

  useEffect(() => {
    setWebglOk(isWebGLAvailable());
  }, []);

  if (webglOk === null || !webglOk) return null;

  return (
    <Suspense fallback={null}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
        dpr={isMobile ? [0.5, 1] : [1, 1.5]}
        performance={{ min: 0.5 }}
      >
        <Scene mouseX={mouseX} mouseY={mouseY} isMobile={isMobile} />
      </Canvas>
    </Suspense>
  );
}
