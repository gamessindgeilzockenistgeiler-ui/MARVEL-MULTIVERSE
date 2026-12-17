'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import type { Group } from 'three';

function OrbitingArchive() {
  const assembly = useRef<Group>(null);

  useFrame((_, delta) => {
    if (!assembly.current) return;
    assembly.current.rotation.y += delta * 0.11;
    assembly.current.rotation.x = Math.sin(Date.now() * 0.00018) * 0.08;
  });

  return (
    <group ref={assembly}>
      <mesh>
        <icosahedronGeometry args={[0.58, 1]} />
        <meshStandardMaterial
          color="#bfc4ce"
          metalness={0.82}
          roughness={0.3}
          emissive="#390a12"
          emissiveIntensity={0.45}
          wireframe
        />
      </mesh>
      <mesh rotation={[0.6, 0.1, 0.2]}>
        <torusGeometry args={[0.98, 0.018, 8, 72]} />
        <meshStandardMaterial color="#d5d9e2" metalness={0.92} roughness={0.25} />
      </mesh>
      <mesh rotation={[1.3, 0.4, -0.5]}>
        <torusGeometry args={[1.16, 0.012, 6, 72]} />
        <meshStandardMaterial
          color="#e24a55"
          metalness={0.72}
          roughness={0.35}
          emissive="#5a0812"
          emissiveIntensity={0.65}
        />
      </mesh>
      <mesh rotation={[0.15, 0.8, 1.05]}>
        <torusGeometry args={[0.78, 0.012, 6, 64]} />
        <meshStandardMaterial color="#777e8d" metalness={0.9} roughness={0.28} />
      </mesh>
    </group>
  );
}

export function MultiverseScene() {
  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas
        dpr={[1, 1.2]}
        camera={{ position: [0, 0, 4], fov: 44 }}
        gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}
        fallback={<div className="scene-static-fallback" />}
      >
        <ambientLight intensity={1.15} />
        <pointLight position={[2.5, 2, 3]} color="#fff0e8" intensity={15} />
        <pointLight position={[-2, -1.5, 1]} color="#df2637" intensity={8} />
        <OrbitingArchive />
      </Canvas>
    </div>
  );
}
