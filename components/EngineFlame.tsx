"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function EngineFlame({ active = true }: { active?: boolean }) {
  const flame = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!flame.current) return;
    if (!active) {
      flame.current.visible = false;
      return;
    }
    flame.current.visible = true;

    const t = clock.elapsedTime;

    flame.current.scale.x =
      0.8 + Math.sin(t * 18) * 0.15;

    flame.current.scale.z =
      0.8 + Math.sin(t * 15) * 0.15;

    flame.current.scale.y =
      1 + Math.sin(t * 20) * 0.2;
  });

  return (
    <mesh
      ref={flame}
      position={[0, -0.8, 0]}
      visible={active}
    >
      <coneGeometry args={[0.25, 1.5, 16]} />

      <meshBasicMaterial
        color="#ff7b00"
        transparent
        opacity={0.8}
      />
    </mesh>
  );
}