import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { AdaptiveDpr } from '@react-three/drei';
import * as THREE from 'three';
import { LordShen } from './LordShen.jsx';
import { Stage } from './Stage.jsx';
import { keys } from './anim.js';

function CameraRig({ progressRef }) {
  const { camera, size } = useThree();
  const currentLook = useRef(new THREE.Vector3(0, 1.9, 0));

  useFrame((state, delta) => {
    const p = progressRef.current;
    const mobile = size.width < 640;
    const dist = mobile ? 1.68 : 1.08;

    const x = keys(p, [[0, 0], [0.2, -2.6], [0.4, 2.8], [0.6, 0], [0.8, -2.2], [1, 0]]) * dist;
    const y = keys(p, [[0, 1.4], [0.2, 2.0], [0.4, 2.6], [0.6, 2.2], [0.8, 3.0], [1, 1.8]]);
    const z = keys(p, [[0, 8.6], [0.2, 7.6], [0.4, 8.2], [0.6, 9.2], [0.8, 7.4], [1, 10.5]]) * dist;
    const lookY = keys(p, [[0, 1.9], [0.4, 2.1], [0.6, 2.0], [1, 1.8]]) - (mobile ? 0.85 : 0);

    const sway = Math.sin(state.clock.elapsedTime * 0.3) * 0.08;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, x + sway, 2.6, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, y, 2.6, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, z, 2.6, delta);

    currentLook.current.y = THREE.MathUtils.damp(currentLook.current.y, lookY, 3, delta);
    camera.lookAt(0, currentLook.current.y, 0);
  });

  return null;
}

export function Scene({ progressRef }) {
  return (
    <>
      <color attach="background" args={['#0a0608']} />
      <fog attach="fog" args={['#0a0608', 12, 30]} />
      <CameraRig progressRef={progressRef} />
      <Stage progressRef={progressRef} />
      <LordShen progressRef={progressRef} />
      <AdaptiveDpr pixelated />
    </>
  );
}
