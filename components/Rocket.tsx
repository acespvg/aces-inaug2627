"use client";

import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import EngineFlame from "./EngineFlame";

export default function Rocket() {
  const { scene } = useGLTF("/models/rocket.glb");

  const rocketRef = useRef<THREE.Group>(null);

  const launchTime = useRef(0);

  useFrame((state, delta) => {
    if (!rocketRef.current) return;

    launchTime.current += delta;

    const t = launchTime.current;

    /*
     * --------------------------------
     * 1. Pre-launch shaking
     * --------------------------------
     */

    if (t < 2) {
      const shake = 1 - t / 2;

      rocketRef.current.position.x =
        Math.sin(t * 35) * 0.08 * shake;

      rocketRef.current.rotation.z =
        Math.sin(t * 30) * 0.025 * shake;
    }

    /*
     * --------------------------------
     * 2. Launch
     * --------------------------------
     */

    if (t >= 2) {
      const launchT = t - 2;

      // Accelerating upward movement
      const y = launchT * launchT * 0.8;

      rocketRef.current.position.y = y;

      // Slight side movement
      rocketRef.current.position.x =
        Math.sin(launchT * 1.5) * 0.25;

      // Slight rotation while launching
      rocketRef.current.rotation.z =
        Math.sin(launchT * 1.5) * 0.08;
    }
  });

 return (
  <group ref={rocketRef}>

    <primitive
      object={scene}
      scale={[0.02, 0.02, 0.02]}
      rotation={[Math.PI / 2, 0, 0]}
    />

    <EngineFlame />

  </group>
);
}

useGLTF.preload("/models/rocket.glb");