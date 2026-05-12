'use client';

import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, OrbitControls, Float } from '@react-three/drei';
import * as THREE from 'three';

// A placeholder for the actual 3D garment model.
function GarmentPlaceholder() {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHover] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      // Subtle constant rotation
      meshRef.current.rotation.y += 0.005;
      
      // React to cursor movement (parallax effect)
      const targetX = (state.pointer.x * Math.PI) / 4;
      const targetY = (state.pointer.y * Math.PI) / 4;
      
      meshRef.current.rotation.x += 0.05 * (targetY - meshRef.current.rotation.x);
      meshRef.current.rotation.y += 0.05 * (targetX - meshRef.current.rotation.y);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh
        ref={meshRef}
        onPointerOver={() => setHover(true)}
        onPointerOut={() => setHover(false)}
        scale={hovered ? 1.1 : 1}
      >
        <torusKnotGeometry args={[1, 0.3, 128, 32]} />
        <meshStandardMaterial 
          color={hovered ? '#F5F5DC' : '#002366'} 
          roughness={0.2}
          metalness={0.8}
          wireframe={hovered}
        />
      </mesh>
    </Float>
  );
}

export default function Hero3D() {
  return (
    <section className="relative w-full h-screen bg-[var(--avlo-black)] overflow-hidden flex items-center justify-center">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1.5} />
          <Environment preset="city" />
          <GarmentPlaceholder />
          {/* We keep OrbitControls disabled by default to emphasize cursor-reaction, 
              but they can be enabled for manual inspection. */}
          <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
        </Canvas>
      </div>

      {/* Hero Text Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center pointer-events-none text-center px-4">
        <h1 className="text-6xl md:text-8xl font-bold tracking-widest text-[var(--avlo-cream)] uppercase">
          AVLO
        </h1>
        <p className="mt-6 text-xl md:text-2xl font-light text-[var(--avlo-cream)] opacity-80 tracking-[0.2em] uppercase">
          Nothing excessive. Nothing overlooked.
        </p>
        
        {/* Subtle glassmorphism indicator */}
        <div className="mt-12 glass-panel px-8 py-3 rounded-full text-[var(--avlo-cream)] text-sm tracking-widest uppercase animate-pulse">
          Scroll to explore
        </div>
      </div>
    </section>
  );
}
