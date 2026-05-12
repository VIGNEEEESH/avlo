import Hero3D from '@/components/Hero3D';
import Gallery from '@/components/Gallery';
import Manifesto from '@/components/Manifesto';

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-[var(--avlo-cream)] text-[var(--avlo-black)] font-sans antialiased selection:bg-[var(--avlo-navy)] selection:text-[var(--avlo-cream)]">
      {/* 3D Interactive Hero */}
      <Hero3D />

      {/* Manifesto Section with Kinetic Typography */}
      <Manifesto />

      {/* Product Gallery with Asymmetrical Grid & 3D Previews */}
      <Gallery />
      
      {/* Minimal Footer */}
      <footer className="w-full bg-[var(--avlo-black)] text-[var(--avlo-cream)] py-12 px-8 text-center border-t border-[var(--avlo-cream)] border-opacity-10">
        <p className="text-sm tracking-[0.2em] uppercase opacity-70">© {new Date().getFullYear()} AVLO. All rights reserved.</p>
      </footer>
    </main>
  );
}
