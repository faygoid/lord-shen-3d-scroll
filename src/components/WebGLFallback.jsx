import { useEffect, useState } from "react";

export function useWebGLSupport() {
  const [supported, setSupported] = useState(true);
  const [lost, setLost] = useState(false);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
      setSupported(Boolean(gl));
    } catch {
      setSupported(false);
    }
    const onLost = (event) => { event.preventDefault(); setLost(true); };
    const onRestored = () => setLost(false);
    document.addEventListener("webglcontextlost", onLost, true);
    document.addEventListener("webglcontextrestored", onRestored, true);
    return () => {
      document.removeEventListener("webglcontextlost", onLost, true);
      document.removeEventListener("webglcontextrestored", onRestored, true);
    };
  }, []);

  return { supported, lost };
}

export default function WebGLFallback() {
  return (
    <div className="fallback" role="status">
      <svg viewBox="0 0 240 140" role="img" aria-label="Ilustrasi pulau Lord Shen dan merak putih">
        <circle cx="188" cy="34" r="18" fill="#f2c879" />
        <path d="M20 112 L92 42 L132 82 L160 58 L224 112 Z" fill="#2f6f5e" />
        <path d="M0 118 Q40 104 80 118 T160 118 T240 118 V140 H0 Z" fill="#1d4e6b" />
        <path d="M82 54 q10-12 20 0" fill="none" stroke="#f4f6ff" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <p>Mode gambar diam aktif karena WebGL tidak tersedia. Isi Lord Shen tetap bisa dibaca dan digulir.</p>
    </div>
  );
}
