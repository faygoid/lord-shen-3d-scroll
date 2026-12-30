import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { keys } from './anim.js';

// Panggung Lord Shen: latar gelap, lingkaran cahaya seperti bulan di belakang,
// lantai lingkaran gelap, cahaya tiga titik, percik merah-emas.
// Ringan untuk HP: tanpa shadow map (bayangan blob gradien), tanpa aset internet,
// tekstur prosedural canvas kecil, jumlah cahaya tetap.

function radialTexture(stops, size = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  stops.forEach(([offset, color]) => gradient.addColorStop(offset, color));
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function Stage({ progressRef }) {
  const moonRef = useRef(null);
  const ringRef = useRef(null);
  const floorRingRef = useRef(null);
  const glowRef = useRef(null);
  const sparksRedRef = useRef(null);
  const sparksGoldRef = useRef(null);

  const moonTexture = useMemo(
    () =>
      radialTexture([
        [0, 'rgba(246,232,205,0.95)'],
        [0.55, 'rgba(232,196,150,0.55)'],
        [0.82, 'rgba(190,90,60,0.18)'],
        [1, 'rgba(120,40,35,0)'],
      ]),
    [],
  );
  const blobTexture = useMemo(
    () =>
      radialTexture(
        [
          [0, 'rgba(0,0,0,0.62)'],
          [0.6, 'rgba(0,0,0,0.32)'],
          [1, 'rgba(0,0,0,0)'],
        ],
        128,
      ),
    [],
  );

  useEffect(
    () => () => {
      moonTexture.dispose();
      blobTexture.dispose();
    },
    [moonTexture, blobTexture],
  );

  useFrame((state) => {
    const p = progressRef.current;
    const t = state.clock.elapsedTime;
    // Percik dan cahaya menguat menjelang bab akhir.
    const finale = keys(p, [[0, 0.3], [0.4, 0.42], [0.6, 0.55], [0.8, 0.8], [1, 1]]);
    const breathe = 0.96 + Math.sin(t * 0.7) * 0.04;

    if (moonRef.current) {
      moonRef.current.material.opacity = (0.55 + finale * 0.4) * breathe;
      const s = 1 + finale * 0.06;
      moonRef.current.scale.set(s, s, 1);
    }
    if (ringRef.current) {
      ringRef.current.material.emissiveIntensity = 0.55 + finale * 1.1;
    }
    if (floorRingRef.current) {
      floorRingRef.current.material.opacity = 0.28 + finale * 0.5;
    }
    if (glowRef.current) {
      // PointLight memakai candela: jarak sekitar 6 unit, jadi puluhan.
      glowRef.current.intensity = 14 + finale * 42;
    }
    if (sparksRedRef.current) {
      sparksRedRef.current.material.opacity = 0.22 + finale * 0.68;
      sparksRedRef.current.material.size = 2.2 + finale * 2.6;
    }
    if (sparksGoldRef.current) {
      sparksGoldRef.current.material.opacity = 0.18 + finale * 0.72;
      sparksGoldRef.current.material.size = 1.8 + finale * 2.4;
    }
  });

  return (
    <group>
      {/* Cahaya: utama putih lembut dari depan, tepi merah kiri, emas kanan. */}
      <hemisphereLight args={['#4a3a3f', '#120a0c', 0.55]} />
      <directionalLight position={[2.5, 6, 7]} intensity={2.1} color="#fff4e2" />
      <directionalLight position={[-7, 3.5, -3]} intensity={1.5} color="#d63a2e" />
      <directionalLight position={[7, 3, -3]} intensity={1.05} color="#e8a33d" />
      <pointLight ref={glowRef} position={[0, 1.1, 3.4]} intensity={20} distance={13} decay={2} color="#ff9a5c" />

      {/* Lingkaran cahaya besar di belakang karakter, seperti bulan/gerbang. */}
      <mesh ref={moonRef} position={[0, 2.7, -6]}>
        <circleGeometry args={[3.9, 48]} />
        <meshBasicMaterial map={moonTexture} transparent opacity={0.8} depthWrite={false} />
      </mesh>
      <mesh ref={ringRef} position={[0, 2.7, -5.95]}>
        <torusGeometry args={[3.72, 0.028, 10, 96]} />
        <meshStandardMaterial
          color="#8a5a1e"
          emissive="#e8a33d"
          emissiveIntensity={0.8}
          roughness={0.35}
          metalness={0.8}
        />
      </mesh>

      {/* Lantai lingkaran gelap, sedikit memantulkan merah-emas dari cahaya. */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <circleGeometry args={[8, 56]} />
        <meshStandardMaterial color="#160b0e" roughness={0.32} metalness={0.55} />
      </mesh>
      <mesh ref={floorRingRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
        <ringGeometry args={[3.14, 3.2, 72]} />
        <meshBasicMaterial color="#e8a33d" transparent opacity={0.45} depthWrite={false} />
      </mesh>

      {/* Bayangan kontak blob: satu quad gradien, tanpa shadow map. */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0.15]}>
        <planeGeometry args={[3.6, 3.6]} />
        <meshBasicMaterial map={blobTexture} transparent depthWrite={false} />
      </mesh>

      {/* Percik kembang api merah-emas, makin terasa di bab akhir. */}
      <Sparkles
        ref={sparksRedRef}
        count={90}
        scale={[11, 6.5, 6]}
        position={[0, 2.6, -1.5]}
        size={3}
        speed={0.35}
        opacity={0.45}
        color="#ff5a3c"
      />
      <Sparkles
        ref={sparksGoldRef}
        count={70}
        scale={[10, 6, 5]}
        position={[0, 2.4, -0.8]}
        size={2.4}
        speed={0.28}
        opacity={0.4}
        color="#f2b95c"
      />
    </group>
  );
}
