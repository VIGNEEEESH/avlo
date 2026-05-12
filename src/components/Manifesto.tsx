'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Manifesto() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRefs = useRef<(HTMLHeadingElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Kinetic typography scroll effect
      textRefs.current.forEach((text, i) => {
        if (!text) return;
        
        gsap.fromTo(
          text,
          { 
            opacity: 0,
            y: 50,
            rotateX: 45,
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: text,
              start: "top 85%",
              end: "top 50%",
              scrub: 1,
            }
          }
        );
      });

      // Background color parallax transition
      gsap.to(containerRef.current, {
        backgroundColor: '#1A1A1A', // Transition to Rich Matte Black
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 50%",
          end: "bottom bottom",
          scrub: true,
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const lines = [
    "Everyday vs. Premium.",
    "A false dichotomy.",
    "We reject the luxury markup.",
    "We embrace technical precision.",
    "Heritage aesthetics.",
    "Futuristic execution.",
    "This is AVLO."
  ];

  return (
    <section 
      ref={containerRef}
      className="relative w-full min-h-screen py-32 px-8 flex items-center justify-center overflow-hidden bg-[var(--avlo-navy)] transition-colors duration-1000"
    >
      <div className="max-w-5xl mx-auto text-center flex flex-col items-center justify-center space-y-8 md:space-y-12">
        {lines.map((line, index) => (
          <h2 
            key={index}
            ref={(el) => { textRefs.current[index] = el; }}
            className={`text-3xl md:text-5xl lg:text-7xl font-bold uppercase tracking-tighter ${index === lines.length - 1 ? 'text-[var(--avlo-cream)] mt-16' : 'text-[var(--avlo-cream)] opacity-80'}`}
            style={{ perspective: "1000px" }}
          >
            {line}
          </h2>
        ))}
        
        <div className="w-px h-32 bg-[var(--avlo-cream)] opacity-30 mt-24"></div>
      </div>
    </section>
  );
}
