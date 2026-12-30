import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { keys, segment, lerp, smooth } from './anim.js';

// Ekor merak Lord Shen: satu InstancedMesh berisi 80 bulu.
// Pangkal ekor di origin komponen, kipas membuka di bidang xy menghadap +z.

const COUNT = 80;

// Lapisan ekor: belakang paling panjang, depan paling pendek.
const LAYERS = [
  { count: 36, length: 1.08, z: -0.2 },
  { count: 26, length: 0.94, z: -0.08 },
  { count: 18, length: 0.8, z: 0.04 },
];

// Data tetap tiap bulu, dihitung sekali: posisi menyebar -1..1, lapisan, jitter.
const FEATHERS = (() => {
  const list = [];
  LAYERS.forEach((layer, layerIndex) => {
    for (let i = 0; i < layer.count; i += 1) {
      const u = layer.count === 1 ? 0 : (i / (layer.count - 1)) * 2 - 1;
      const seed = Math.sin((list.length + 1) * 12.9898) * 43758.5453;
      const jitter = seed - Math.floor(seed);
      list.push({
        u,
        layer: layerIndex,
        z: layer.z,
        length: layer.length * (0.9 + Math.abs(u) * 0.18) * (0.96 + jitter * 0.08),
        width: 0.85 + jitter * 0.35,
        phase: jitter * Math.PI * 2,
      });
    }
  });
  return list;
})();

// Geometri satu bulu: plane melengkung, pangkal di origin, memanjang +y sekitar 3 unit.
function makeFeatherGeometry() {
  const geo = new THREE.PlaneGeometry(0.44, 3, 1, 10);
  geo.translate(0, 1.5, 0);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i += 1) {
    const y = pos.getY(i);
    const t = y / 3;
    // Meruncing di pangkal dan ujung, melengkung ke belakang.
    const taper = 0.3 + 0.7 * Math.sin(Math.PI * Math.min(1, t * 0.92 + 0.08));
    pos.setX(i, pos.getX(i) * taper);
    pos.setZ(i, -0.38 * t * t);
  }
  geo.computeVertexNormals();
  return geo;
}

// Tekstur prosedural motif mata bulu: putih, abu, merah, hitam.
function makeFeatherTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 256, 512);

  // Bentuk helai bulu: tetes memanjang, pangkal di bawah.
  const vane = new Path2D();
  vane.moveTo(128, 506);
  vane.bezierCurveTo(58, 420, 34, 250, 62, 118);
  vane.bezierCurveTo(78, 44, 104, 14, 128, 10);
  vane.bezierCurveTo(152, 14, 178, 44, 194, 118);
  vane.bezierCurveTo(222, 250, 198, 420, 128, 506);
  const grad = ctx.createLinearGradient(0, 512, 0, 0);
  grad.addColorStop(0, '#cfd2d6');
  grad.addColorStop(0.55, '#f4f1ea');
  grad.addColorStop(1, '#ffffff');
  ctx.fillStyle = grad;
  ctx.fill(vane);

  // Serat bulu diagonal halus.
  ctx.save();
  ctx.clip(vane);
  ctx.lineWidth = 2;
  for (let i = 0; i < 46; i += 1) {
    const y = 500 - i * 11;
    const spread = 26 + Math.sin((i / 46) * Math.PI) * 74;
    ctx.strokeStyle = i % 2 ? 'rgba(150,155,163,0.35)' : 'rgba(255,255,255,0.5)';
    ctx.beginPath();
    ctx.moveTo(128, y);
    ctx.lineTo(128 - spread, y - 34);
    ctx.moveTo(128, y);
    ctx.lineTo(128 + spread, y - 34);
    ctx.stroke();
  }
  ctx.restore();

  // Motif mata di dekat ujung: cincin abu, merah, hitam, inti merah.
  const eye = (rx, ry, color) => {
    ctx.beginPath();
    ctx.ellipse(128, 118, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  };
  eye(56, 84, '#9aa0a8');
  eye(47, 72, '#e8e4da');
  eye(39, 60, '#b3232a');
  eye(29, 46, '#17181c');
  eye(17, 28, '#c1272d');
  eye(7, 13, '#2a0d10');
  ctx.beginPath();
  ctx.ellipse(116, 92, 6, 10, -0.4, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fill();

  // Tangkai tengah.
  ctx.strokeStyle = 'rgba(120,116,108,0.9)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(128, 510);
  ctx.quadraticCurveTo(126, 300, 128, 60);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function Tail({ progressRef }) {
  const meshRef = useRef(null);

  const { geometry, material, texture } = useMemo(() => {
    const tex = makeFeatherTexture();
    return {
      geometry: makeFeatherGeometry(),
      texture: tex,
      material: new THREE.MeshStandardMaterial({
        map: tex,
        emissiveMap: tex,
        emissive: new THREE.Color('#5a2a2a'),
        emissiveIntensity: 0.22,
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        forceSinglePass: true,
        roughness: 0.78,
        metalness: 0,
      }),
    };
  }, []);

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
      texture.dispose();
    },
    [geometry, material, texture],
  );

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    if (mesh.instanceMatrix.usage !== THREE.DynamicDrawUsage) {
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    }
    const p = progressRef.current;
    const time = state.clock.elapsedTime;

    // Besar bukaan kipas mengikuti bab scroll.
    const fan = keys(p, [
      [0, 0],
      [0.2, 0.5],
      [0.32, 0.08],
      [0.58, 1],
      [0.8, 1],
      [1, 0],
    ]);
    // Kemiringan pangkal: tertutup menjuntai ke bawah-belakang, terbuka tegak
    // sedikit condong ke belakang. Nilai naik melewati belakang badan.
    const tilt = keys(p, [
      [0, 3.55],
      [0.2, 5.8],
      [0.32, 3.35],
      [0.58, 6.18],
      [0.8, 6.23],
      [1, 3.55],
    ]);
    // Kilau mata bulu menguat saat kipas terbuka penuh.
    material.emissiveIntensity = lerp(0.14, 0.42, segment(p, 0.45, 0.6) * (1 - segment(p, 0.9, 1)));

    for (let i = 0; i < COUNT; i += 1) {
      const feather = FEATHERS[i];
      const absU = Math.abs(feather.u);
      // Bulu tengah membuka lebih dulu, tepi menyusul.
      const localFan = smooth(Math.min(1, Math.max(0, fan * 1.3 - absU * 0.3)));
      // Gelombang berurutan dari tengah ke tepi.
      const wave = Math.sin(time * 1.7 - absU * 4.5 + feather.phase * 0.35);
      const spread = feather.u * lerp(0.07, 1.42, localFan) + wave * 0.028 * (0.3 + localFan);
      const lean = tilt + Math.sin(time * 1.25 - feather.u * 3 + feather.phase * 0.3) * 0.022;

      dummy.position.set(
        feather.u * 0.14 * localFan,
        absU * 0.05 * localFan,
        feather.z - absU * 0.16 * localFan,
      );
      dummy.rotation.set(lean, feather.u * 0.38 * localFan, spread, 'ZXY');
      dummy.scale.set(
        feather.width,
        feather.length * (1 + wave * 0.012),
        1,
      );
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <instancedMesh
        ref={meshRef}
        args={[geometry, material, COUNT]}
        frustumCulled={false}
        castShadow={false}
        receiveShadow={false}
      />
      {/* Penutup pangkal ekor agar sambungan bulu tidak terlihat kosong. */}
      <mesh position={[0, 0.02, -0.04]} scale={[1, 0.72, 0.62]}>
        <sphereGeometry args={[0.3, 20, 14]} />
        <meshStandardMaterial color="#e9e5db" roughness={0.85} metalness={0} />
      </mesh>
    </group>
  );
}
