import { Component, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Scene } from './scene/Scene.jsx';
import { Sections } from './ui/Sections.jsx';
import { Chrome } from './ui/Chrome.jsx';
import CalmToggle from './components/CalmToggle.jsx';
import WebGLFallback, { useWebGLSupport } from './components/WebGLFallback.jsx';
import { useSmoothScroll } from './hooks/useSmoothScroll.js';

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
    if (this.state.failed) return <WebGLFallback />;
    return this.props.children;
  }
}

export default function App() {
  const progressRef = useRef(0);
  const { supported, lost } = useWebGLSupport();
  const canRender3d = supported && !lost;
  const [calm, setCalm] = useState(false);
  useSmoothScroll(progressRef, calm);

  useEffect(() => {
    const reduced = calm || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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
    };
  }, [calm]);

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
          <WebGLFallback />
        )}
      </div>
      <div className="vignette" aria-hidden="true" />
      <Chrome />
      <CalmToggle calm={calm} onToggle={() => setCalm((v) => !v)} />
      <main className="scroll-root">
        <Sections />
      </main>
    </div>
  );
}
