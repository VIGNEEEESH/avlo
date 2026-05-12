'use client';

import { useState } from 'react';
import { SAMPLE_PRODUCTS, Product } from '@/types/schema';
import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';

function ProductModelPreview({ color, isHovered }: { color: string, isHovered: boolean }) {
  // A simple geometrical representation for gallery preview
  return (
    <Canvas camera={{ position: [0, 0, 4] }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} />
      <Environment preset="city" />
      <mesh rotation={[0, isHovered ? Math.PI : 0, 0]} scale={isHovered ? 1.2 : 1}>
        <boxGeometry args={[1.5, 2, 1.5]} />
        <meshStandardMaterial color={color} roughness={0.1} metalness={0.4} />
      </mesh>
      {/* Auto-rotate orbit controls when hovered to give a 360 view feel */}
      <OrbitControls autoRotate={isHovered} autoRotateSpeed={4} enableZoom={false} enablePan={false} />
    </Canvas>
  );
}

function ProductCard({ product, index }: { product: Product, index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  
  // Create an asymmetrical layout effect based on index
  const alignmentClass = index % 2 === 0 ? "md:mr-auto" : "md:ml-auto md:mt-24";
  
  return (
    <div 
      className={`relative w-full md:w-5/12 mb-24 group ${alignmentClass}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative w-full h-[500px] bg-[var(--avlo-cream)] overflow-hidden glass-panel border-opacity-30 border-[var(--avlo-black)] transition-all duration-700">
        <ProductModelPreview color={product.colors[0]} isHovered={isHovered} />
        
        {/* Technical Specs overlay, visible on hover */}
        <div className={`absolute inset-0 bg-[var(--avlo-navy)] bg-opacity-90 flex flex-col justify-center p-8 text-[var(--avlo-cream)] transition-opacity duration-500 pointer-events-none ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <h4 className="text-sm uppercase tracking-widest mb-4 opacity-70">Technical Specs</h4>
          <ul className="space-y-4">
            <li className="flex justify-between border-b border-[var(--avlo-cream)] border-opacity-20 pb-2">
              <span className="text-xs uppercase tracking-wider">Fabric</span>
              <span className="text-sm">{product.specs.fabric}</span>
            </li>
            <li className="flex justify-between border-b border-[var(--avlo-cream)] border-opacity-20 pb-2">
              <span className="text-xs uppercase tracking-wider">Weight</span>
              <span className="text-sm">{product.specs.weight}</span>
            </li>
            <li className="flex justify-between border-b border-[var(--avlo-cream)] border-opacity-20 pb-2">
              <span className="text-xs uppercase tracking-wider">Origin</span>
              <span className="text-sm">{product.specs.origin}</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="mt-6 flex justify-between items-start">
        <div>
          <h3 className="text-xl font-medium tracking-wide text-[var(--avlo-black)]">{product.name}</h3>
          <p className="text-sm mt-2 text-[var(--avlo-black)] opacity-60 tracking-wider uppercase">{product.description}</p>
        </div>
        <span className="text-lg font-light tracking-widest text-[var(--avlo-black)]">${product.price}</span>
      </div>
    </div>
  );
}

export default function Gallery() {
  return (
    <section className="w-full bg-[#fcfcfc] py-32 px-8 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <header className="mb-24">
          <h2 className="text-4xl md:text-5xl font-light tracking-[0.2em] uppercase text-[var(--avlo-black)]">
            The Collection
          </h2>
          <div className="w-24 h-[1px] bg-[var(--avlo-black)] mt-8"></div>
        </header>
        
        <div className="flex flex-col">
          {SAMPLE_PRODUCTS.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
