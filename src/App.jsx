import { Component, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Scene } from './scene/Scene.jsx';
import { Sections } from './ui/Sections.jsx';
import { Chrome, Fallback } from './ui/Chrome.jsx';

gsap.registerPlugin(ScrollTrigger);

class CanvasBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return <Fallback />;
    return this.props.children;
  }
}

function webglAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')));
  } catch {
    return false;
  }
}

export default function App() {
  const progressRef = useRef(0);
  const [canRender3d] = useState(webglAvailable);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis = null;
    let ticker = null;

    if (!reduced) {
      lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      ticker = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(ticker);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: '.scroll-root',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.35,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          const bar = document.getElementById('progress-bar');
          if (bar) bar.style.transform = `scaleX(${self.progress})`;
          const active = Math.min(4, Math.floor(self.progress * 5));
          document.querySelectorAll('.chapter-dot').forEach((dot, index) => {
            dot.classList.toggle('is-active', index === active);
          });
        },
      });

      gsap.utils.toArray('.panel-inner').forEach((panel) => {
        gsap.fromTo(
          panel,
          { y: 56, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: { trigger: panel, start: 'top 82%', end: 'top 45%', scrub: reduced ? false : 0.6 },
          },
        );
      });
    });

    return () => {
      ctx.revert();
      if (ticker) gsap.ticker.remove(ticker);
      if (lenis) lenis.destroy();
    };
  }, []);

  return (
    <div className="app">
      <div className="canvas-wrap" aria-hidden="true">
        {canRender3d ? (
          <CanvasBoundary>
            <Canvas
              dpr={[1, 1.5]}
              gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
              camera={{ fov: 42, near: 0.1, far: 80, position: [0, 1.4, 8.6] }}
              onCreated={({ gl }) => gl.setClearColor('#0a0608')}
            >
              <Scene progressRef={progressRef} />
            </Canvas>
          </CanvasBoundary>
        ) : (
          <Fallback />
        )}
      </div>
      <div className="vignette" aria-hidden="true" />
      <Chrome />
      <main className="scroll-root">
        <Sections />
      </main>
    </div>
  );
}
