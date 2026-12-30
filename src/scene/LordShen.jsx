import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Tail } from './Tail.jsx';
import { keys, segment, lerp } from './anim.js';

const WHITE = '#f4efe4';
const BLACK = '#17151c';
const RED = '#b3232a';
const GOLD = '#c9973f';
const GREY = '#8d8a94';

function Mat({ color, roughness = 0.72, metalness = 0.02, emissive, emissiveIntensity = 0 }) {
  return (
    <meshStandardMaterial
      color={color}
      roughness={roughness}
      metalness={metalness}
      emissive={emissive || '#000000'}
      emissiveIntensity={emissiveIntensity}
    />
  );
}

// Sayap-lengan: bahu -> siku -> bulu jari. side = -1 kiri, 1 kanan.
function Wing({ side, shoulderRef, elbowRef }) {
  const fingers = [-0.32, -0.11, 0.11, 0.32];
  return (
    <group ref={shoulderRef} position={[side * 0.36, 1.84, 0]}>
      {/* Lengan jubah lebar */}
      <mesh position={[side * 0.16, -0.2, 0]} rotation={[0, 0, side * 0.5]}>
        <coneGeometry args={[0.42, 0.92, 12, 1, true]} />
        <meshStandardMaterial color={BLACK} roughness={0.82} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[side * 0.13, -0.16, 0.02]} rotation={[0, 0, side * 0.5]}>
        <coneGeometry args={[0.34, 0.78, 12, 1, true]} />
        <meshStandardMaterial color={WHITE} roughness={0.8} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[side * 0.28, -0.52, 0.03]} rotation={[0, 0, side * 0.5]}>
        <torusGeometry args={[0.34, 0.025, 8, 24]} />
        <Mat color={RED} roughness={0.55} />
      </mesh>
      {/* Lengan atas putih */}
      <mesh position={[side * 0.2, -0.26, 0]} rotation={[0, 0, side * 0.42]}>
        <capsuleGeometry args={[0.085, 0.42, 4, 10]} />
        <Mat color={WHITE} />
      </mesh>
      <group ref={elbowRef} position={[side * 0.34, -0.52, 0]}>
        <mesh position={[side * 0.08, -0.2, 0]} rotation={[0, 0, side * 0.3]}>
          <capsuleGeometry args={[0.065, 0.36, 4, 10]} />
          <Mat color={WHITE} />
        </mesh>
        {/* Bulu jari panjang */}
        {fingers.map((spread, i) => (
          <mesh
            key={i}
            position={[side * (0.16 + Math.abs(spread) * 0.35), -0.55, spread * 0.55]}
            rotation={[spread * 0.9, 0, side * (0.22 + spread * 0.55)]}
            scale={[0.55, 1, 1]}
          >
            <coneGeometry args={[0.055, 0.52 - Math.abs(spread) * 0.35, 7]} />
            <Mat color={i % 2 ? '#e7dfcf' : WHITE} roughness={0.62} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Leg({ side, hipRef, kneeRef }) {
  return (
    <group ref={hipRef} position={[side * 0.17, 0.98, 0]}>
      <mesh position={[0, -0.24, 0]}>
        <capsuleGeometry args={[0.075, 0.36, 4, 9]} />
        <Mat color={GREY} roughness={0.6} />
      </mesh>
      <group ref={kneeRef} position={[0, -0.48, 0]}>
        <mesh position={[0, -0.22, 0]}>
          <capsuleGeometry args={[0.05, 0.34, 4, 9]} />
          <Mat color="#6f6c78" roughness={0.55} metalness={0.25} />
        </mesh>
        {/* Cakar logam */}
        {[-0.35, 0, 0.35].map((spread, i) => (
          <mesh
            key={i}
            position={[spread * 0.22, -0.48, 0.13]}
            rotation={[Math.PI / 2.25, spread, 0]}
          >
            <coneGeometry args={[0.035, 0.3, 7]} />
            <Mat color="#b9bcc4" roughness={0.32} metalness={0.75} />
          </mesh>
        ))}
        <mesh position={[0, -0.48, -0.1]} rotation={[-Math.PI / 2.4, 0, 0]}>
          <coneGeometry args={[0.03, 0.2, 7]} />
          <Mat color="#b9bcc4" roughness={0.32} metalness={0.75} />
        </mesh>
      </group>
    </group>
  );
}

export function LordShen({ progressRef }) {
  const root = useRef();
  const torso = useRef();
  const neck = useRef();
  const head = useRef();
  const crest = useRef();
  const robe = useRef();
  const shoulderL = useRef();
  const shoulderR = useRef();
  const elbowL = useRef();
  const elbowR = useRef();
  const hipL = useRef();
  const hipR = useRef();
  const kneeL = useRef();
  const kneeR = useRef();
  const eyeL = useRef();
  const eyeR = useRef();
  const chest = useRef();

  const neckGeometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 1.86, 0.02),
      new THREE.Vector3(0, 2.18, -0.1),
      new THREE.Vector3(0, 2.48, -0.02),
      new THREE.Vector3(0, 2.72, 0.16),
    ]);
    return new THREE.TubeGeometry(curve, 20, 0.105, 10, false);
  }, []);

  useFrame((state) => {
    const p = progressRef.current;
    const t = state.clock.elapsedTime;
    if (!root.current) return;

    // --- Root: posisi dan arah hadap per bab ---
    root.current.rotation.y = keys(p, [
      [0, Math.PI],
      [0.2, Math.PI - 0.35],
      [0.27, Math.PI / 2],
      [0.4, Math.PI / 2],
      [0.46, 0],
      [0.6, Math.PI * 2],
      [0.66, Math.PI * 2],
      [0.78, Math.PI * 4],
      [0.8, Math.PI * 4],
      [0.88, Math.PI * 5],
      [1, Math.PI * 5],
    ]);
    root.current.position.x = keys(p, [
      [0, 0], [0.2, -0.8], [0.4, 0.8], [0.47, 0], [1, 0],
    ]);
    root.current.position.z = keys(p, [
      [0, 0], [0.8, 0], [1, -2.2],
    ]);
    // Lompat bab 4: parabola naik-turun.
    const jump = segment(p, 0.66, 0.78);
    const jumpY = p > 0.66 && p < 0.78 ? Math.sin(jump * Math.PI) * 1.15 : 0;
    // Langkah menyamping bab 2 dan menjauh bab 5: bob kecil.
    const walkAmp = segment(p, 0.2, 0.26) * (1 - segment(p, 0.36, 0.42))
      + segment(p, 0.86, 0.92);
    const bob = Math.abs(Math.sin(p * 90)) * 0.045 * Math.min(1, walkAmp);
    root.current.position.y = jumpY + bob;
    const shrink = lerp(1, 0.84, segment(p, 0.86, 1));
    root.current.scale.setScalar(shrink);

    // --- Torso: merendah, kuda-kuda, napas idle ---
    const crouch = keys(p, [
      [0, 0], [0.4, 0], [0.46, 0.34], [0.54, 0.1], [0.6, 0],
      [0.66, 0.42], [0.72, -0.08], [0.8, 0.16], [0.86, 0], [1, 0.08],
    ]);
    torso.current.position.y = -crouch * 0.42;
    torso.current.rotation.x = crouch * 0.55;
    const breath = 1 + Math.sin(t * 1.55) * 0.016;
    if (chest.current) chest.current.scale.set(breath, breath, 1);

    // --- Leher dan kepala ---
    neck.current.rotation.x = keys(p, [
      [0, 0.22], [0.2, 0.02], [0.4, -0.08], [0.6, -0.05],
      [0.66, 0.3], [0.8, 0.12], [1, 0.26],
    ]);
    head.current.rotation.y = keys(p, [
      [0, 0], [0.12, 0.4], [0.2, 2.35], [0.27, 0.15], [0.4, 0],
      [0.8, 0], [0.88, 0.5], [1, 0],
    ]);
    head.current.rotation.x = keys(p, [
      [0, 0.48], [0.2, 0.08], [0.4, -0.14], [0.6, -0.1],
      [0.66, 0.42], [0.8, 0.05], [1, 0.34],
    ]);
    head.current.rotation.z = Math.sin(t * 0.7) * 0.055;
    crest.current.rotation.z = Math.sin(t * 1.9) * 0.09;
    crest.current.rotation.x = Math.sin(t * 1.35 + 1) * 0.05;

    // Kedip idle.
    const blinkPhase = t % 3.7;
    const blink = blinkPhase < 0.14 ? Math.sin((blinkPhase / 0.14) * Math.PI) : 0;
    const eyeScaleY = 1 - blink * 0.88;
    if (eyeL.current) eyeL.current.scale.y = eyeScaleY;
    if (eyeR.current) eyeR.current.scale.y = eyeScaleY;

    // --- Sayap-lengan ---
    // rotation.z: negatif mengangkat sayap kiri keluar, positif kanan (dicerminkan di bawah).
    const raiseL = keys(p, [
      [0, 0.15], [0.2, 0.35], [0.4, 0.55], [0.46, -0.5], [0.6, 1.85],
      [0.66, -0.35], [0.78, 1.5], [0.8, 0.5], [1, 0.12],
    ]);
    const raiseR = keys(p, [
      [0, 0.15], [0.2, 0.3], [0.32, 1.55], [0.4, 1.65], [0.46, -0.5],
      [0.6, 1.85], [0.66, -0.35], [0.78, 1.7], [0.8, 2.15], [0.88, 0.4], [1, 0.12],
    ]);
    shoulderL.current.rotation.z = raiseL;
    shoulderR.current.rotation.z = -raiseR;
    // rotation.x negatif = sayap ke depan (menghunus ke kamera di akhir bab 4).
    shoulderL.current.rotation.x = keys(p, [
      [0, 0], [0.46, -0.7], [0.6, -0.15], [0.8, 0.35], [1, 0],
    ]);
    shoulderR.current.rotation.x = keys(p, [
      [0, 0], [0.4, -0.85], [0.46, -0.7], [0.6, -0.15],
      [0.66, 0.55], [0.8, -1.45], [0.88, -0.2], [1, 0],
    ]);
    elbowL.current.rotation.z = keys(p, [
      [0, 0.18], [0.46, 0.9], [0.6, 0.25], [0.8, 0.55], [1, 0.18],
    ]);
    elbowR.current.rotation.z = -keys(p, [
      [0, 0.18], [0.4, 0.1], [0.46, 0.9], [0.6, 0.25], [0.8, 0.05], [1, 0.18],
    ]);

    // --- Kaki: melangkah, mendarat satu kaki depan ---
    const stepSwing = Math.sin(p * 90) * 0.5 * Math.min(1, walkAmp);
    const landL = segment(p, 0.76, 0.8) * (1 - segment(p, 0.84, 0.9));
    const landR = landL;
    hipL.current.rotation.x = stepSwing - landL * 0.72;
    hipR.current.rotation.x = -stepSwing + landR * 0.48;
    kneeL.current.rotation.x = Math.max(0, -stepSwing) * 0.7 + landL * 0.55
      + crouch * 0.5;
    kneeR.current.rotation.x = Math.max(0, stepSwing) * 0.7 + landR * 0.3
      + crouch * 0.5;

    // --- Jubah tertinggal gerakan ---
    robe.current.rotation.x = Math.sin(p * 55) * 0.05 * Math.min(1, walkAmp)
      + jumpY * 0.16 + crouch * 0.12;
    robe.current.rotation.z = Math.sin(t * 1.1) * 0.02;
  });

  return (
    <group ref={root}>
      <Leg side={-1} hipRef={hipL} kneeRef={kneeL} />
      <Leg side={1} hipRef={hipR} kneeRef={kneeR} />

      {/* Ekor di pangkal belakang badan */}
      <group position={[0, 0.92, -0.62]} rotation={[-0.3, 0, 0]} scale={0.56}>
        <Tail progressRef={progressRef} />
      </group>

      <group ref={torso}>
        {/* Rok jubah menjuntai */}
        <group ref={robe} position={[0, 1.18, 0]}>
          <mesh position={[0, -0.42, -0.04]} scale={[1, 1, 0.78]}>
            <cylinderGeometry args={[0.38, 0.74, 1.02, 16, 1, true]} />
            <meshStandardMaterial color={BLACK} roughness={0.85} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, -0.4, 0.3]} rotation={[0.1, 0, 0]} scale={[0.62, 1, 0.24]}>
            <cylinderGeometry args={[0.3, 0.5, 0.92, 12, 1, true]} />
            <meshStandardMaterial color={WHITE} roughness={0.82} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, -0.86, 0.34]} rotation={[0.1, 0, 0]}>
            <boxGeometry args={[0.42, 0.07, 0.03]} />
            <Mat color={RED} roughness={0.6} />
          </mesh>
        </group>

        {[-1, 1].map((side) => (
          <mesh key={side} position={[side * 0.24, 0.72, 0.28]} rotation={[0.08, side * 0.18, side * 0.08]} scale={[0.48, 1, 0.2]}>
            <cylinderGeometry args={[0.28, 0.46, 0.98, 12, 1, true]} />
            <meshStandardMaterial color={side < 0 ? WHITE : RED} roughness={0.8} side={THREE.DoubleSide} />
          </mesh>
        ))}
        {/* Badan berjubah hitam */}
        <mesh position={[0, 1.52, 0]} scale={[0.8, 1.28, 0.64]}>
          <sphereGeometry args={[0.44, 24, 18]} />
          <Mat color={BLACK} roughness={0.8} />
        </mesh>
        {/* Panel dada putih */}
        <group ref={chest} position={[0, 1.58, 0.2]}>
          <mesh scale={[0.58, 1.05, 0.42]}>
            <sphereGeometry args={[0.4, 22, 16]} />
            <Mat color={WHITE} roughness={0.68} />
          </mesh>
          {/* Aksen merah menyilang */}
          <mesh position={[0, 0.16, 0.15]} rotation={[0, 0, 0.62]}>
            <boxGeometry args={[0.07, 0.62, 0.025]} />
            <Mat color={RED} roughness={0.55} />
          </mesh>
          <mesh position={[0, 0.16, 0.16]} rotation={[0, 0, -0.62]}>
            <boxGeometry args={[0.07, 0.62, 0.025]} />
            <Mat color={RED} roughness={0.55} />
          </mesh>
        </group>
        {/* Sabuk */}
        <mesh position={[0, 1.2, 0]} scale={[1, 1, 0.8]}>
          <cylinderGeometry args={[0.4, 0.42, 0.14, 18]} />
          <Mat color={RED} roughness={0.55} />
        </mesh>
        <mesh position={[0, 1.2, 0.33]}>
          <boxGeometry args={[0.16, 0.11, 0.04]} />
          <Mat color={GOLD} roughness={0.35} metalness={0.7} />
        </mesh>
        {/* Kerah tinggi */}
        <mesh position={[0, 2.02, -0.04]} rotation={[0.14, 0, 0]}>
          <cylinderGeometry args={[0.36, 0.2, 0.58, 16, 1, true]} />
          <meshStandardMaterial color={BLACK} roughness={0.82} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 2.08, -0.03]} rotation={[0.14, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.17, 0.5, 16, 1, true]} />
          <meshStandardMaterial color={WHITE} roughness={0.78} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 2.32, -0.1]} rotation={[Math.PI / 2 + 0.14, 0, 0]}>
          <torusGeometry args={[0.35, 0.032, 8, 28]} />
          <Mat color={RED} roughness={0.5} />
        </mesh>

        <Wing side={-1} shoulderRef={shoulderL} elbowRef={elbowL} />
        <Wing side={1} shoulderRef={shoulderR} elbowRef={elbowR} />

        {/* Leher panjang melengkung */}
        <group ref={neck} position={[0, 0, 0]}>
          <mesh geometry={neckGeometry}>
            <Mat color={WHITE} roughness={0.62} />
          </mesh>
          {/* Kepala */}
          <group ref={head} position={[0, 2.76, 0.2]}>
            <mesh scale={[0.82, 0.95, 1.18]}>
              <sphereGeometry args={[0.19, 22, 16]} />
              <Mat color={WHITE} roughness={0.6} />
            </mesh>
            {/* Corak merah di sekitar mata */}
            {[-1, 1].map((side) => (
              <mesh key={side} position={[side * 0.12, 0.045, 0.1]} scale={[0.42, 0.72, 0.35]}>
                <sphereGeometry args={[0.052, 14, 10]} />
                <Mat color={RED} roughness={0.55} />
              </mesh>
            ))}
            {/* Mata merah menyala */}
            <mesh ref={eyeL} position={[-0.125, 0.05, 0.14]}>
              <sphereGeometry args={[0.027, 12, 10]} />
              <Mat color="#ff2a22" roughness={0.25} emissive="#c40f08" emissiveIntensity={1.6} />
            </mesh>
            <mesh ref={eyeR} position={[0.125, 0.05, 0.14]}>
              <sphereGeometry args={[0.027, 12, 10]} />
              <Mat color="#ff2a22" roughness={0.25} emissive="#c40f08" emissiveIntensity={1.6} />
            </mesh>
            {/* Paruh runcing */}
            <mesh position={[0, -0.035, 0.3]} rotation={[Math.PI / 2 + 0.16, 0, 0]} scale={[0.72, 1, 1]}>
              <coneGeometry args={[0.085, 0.34, 10]} />
              <Mat color="#3a3642" roughness={0.42} metalness={0.2} />
            </mesh>
            {/* Jambul */}
            <group ref={crest} position={[0, 0.16, -0.03]}>
              {[-0.5, -0.25, 0, 0.25, 0.5].map((spread, i) => (
                <group key={i} rotation={[spread * 0.35, 0, spread * 0.85]}>
                  <mesh position={[0, 0.13, 0]}>
                    <cylinderGeometry args={[0.008, 0.012, 0.27, 6]} />
                    <Mat color={WHITE} roughness={0.6} />
                  </mesh>
                  <mesh position={[0, 0.29, 0]} scale={[1, 1.35, 0.55]}>
                    <sphereGeometry args={[0.04, 10, 8]} />
                    <Mat color={i === 2 ? RED : WHITE} roughness={0.55} />
                  </mesh>
                </group>
              ))}
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}
