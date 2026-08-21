"use client";

import React, { useRef, useState, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { sound } from "@/lib/SoundEngine";

useGLTF.preload("/models/joystick.glb");

function StableJoystickModel({
  isArmed,
  isPushed,
  onPunch,
}: {
  isArmed: boolean;
  isPushed: boolean;
  onPunch: () => void;
}) {
  const { scene } = useGLTF("/models/joystick.glb");
  const clonedScene = useMemo(() => scene.clone(), [scene]);
  
  const stickMesh = useRef<THREE.Mesh | null>(null);
  const buttonMesh = useRef<THREE.Mesh | null>(null);
  const [hovered, setHovered] = useState(false);

  // Find the stick and button meshes inside the model
  useEffect(() => {
    clonedScene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        // Stick with red ball top
        if (mesh.name === "Cube001_2" || mesh.name.toLowerCase().includes("stick") || mesh.name.toLowerCase().includes("red")) {
          stickMesh.current = mesh;
        }
        // Red buttons
        if (mesh.name === "Cube001_3" || mesh.name.toLowerCase().includes("button") || mesh.name.toLowerCase().includes("metal")) {
          buttonMesh.current = mesh;
        }
      }
    });
  }, [clonedScene]);

  // Frame loop: Base remains 100% STABLE on land, ONLY the stick and buttons move
  useFrame(() => {
    if (stickMesh.current) {
      if (isPushed) {
        // Stick firmly pushed forward and down
        stickMesh.current.rotation.x = THREE.MathUtils.lerp(
          stickMesh.current.rotation.x,
          0.45,
          0.25
        );
        stickMesh.current.position.z = THREE.MathUtils.lerp(
          stickMesh.current.position.z,
          0.2,
          0.25
        );
        stickMesh.current.position.y = THREE.MathUtils.lerp(
          stickMesh.current.position.y,
          -0.12,
          0.25
        );
      } else if (hovered && isArmed) {
        // Slight ready mechanical tension
        stickMesh.current.rotation.x = THREE.MathUtils.lerp(
          stickMesh.current.rotation.x,
          0.12,
          0.15
        );
      } else {
        // Normal upright rest position
        stickMesh.current.rotation.x = THREE.MathUtils.lerp(
          stickMesh.current.rotation.x,
          0,
          0.15
        );
        stickMesh.current.position.z = THREE.MathUtils.lerp(
          stickMesh.current.position.z,
          0,
          0.15
        );
        stickMesh.current.position.y = THREE.MathUtils.lerp(
          stickMesh.current.position.y,
          0,
          0.15
        );
      }
    }

    // Button depression
    if (buttonMesh.current) {
      if (isPushed) {
        buttonMesh.current.position.y = THREE.MathUtils.lerp(
          buttonMesh.current.position.y,
          -0.1,
          0.3
        );
      } else {
        buttonMesh.current.position.y = THREE.MathUtils.lerp(
          buttonMesh.current.position.y,
          0,
          0.15
        );
      }
    }
  });

  return (
    <group
      position={[0, -0.9, 0]}
      rotation={[0.32, -0.42, 0]}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={(e) => {
        e.stopPropagation();
        onPunch();
      }}
    >
      {/* ── Firm Stable Console Tabletop Ground Plane ── */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[14, 14]} />
        <meshStandardMaterial color="#090d16" roughness={0.7} metalness={0.5} />
      </mesh>

      {/* ── Stable Grounded 3D Joystick Console ── */}
      <primitive
        object={clonedScene}
        scale={[0.78, 0.78, 0.78]}
      />

      {/* Subtle Under-Console Luminous Glow */}
      {isArmed && (
        <pointLight
          position={[0, 0.8, 0]}
          color={isPushed ? "#ef4444" : "#f59e0b"}
          intensity={isPushed ? 15 : 5}
          distance={8}
        />
      )}
    </group>
  );
}

export default function JoystickController3D({
  isArmed,
  onLaunch,
}: {
  isArmed: boolean;
  onLaunch: () => void;
}) {
  const [isPushed, setIsPushed] = useState(false);
  const [shockwave, setShockwave] = useState(false);

  const handleClick = () => {
    if (isPushed) return;
    setIsPushed(true);
    setShockwave(true);
    sound.playPunchButton();

    setTimeout(() => {
      onLaunch();
    }, 450);
  };

  return (
    <div className="relative flex flex-col items-center select-none w-full max-w-md">
      
      {/* 3D Joystick Stage Canvas */}
      <div
        onClick={handleClick}
        className={`relative h-60 w-72 sm:h-64 sm:w-80 cursor-pointer rounded-3xl border-2 transition-all duration-300 ${
          isArmed
            ? "border-red-500/60 bg-gradient-to-b from-slate-900/90 via-black/95 to-black shadow-[0_20px_60px_rgba(239,68,68,0.35)] hover:border-red-400 hover:shadow-[0_25px_80px_rgba(239,68,68,0.55)]"
            : "border-slate-800 bg-black/80 opacity-60"
        } overflow-hidden backdrop-blur-xl group`}
      >
        {/* Top Status Header */}
        <div className="absolute top-3 inset-x-4 z-20 flex items-center justify-between pointer-events-none">
          <span className="font-mono text-[11px] font-black tracking-widest text-slate-300 uppercase flex items-center gap-1.5">
            <span className={`h-2 w-2 rounded-full ${isArmed ? "bg-red-500 animate-ping" : "bg-slate-600"}`} />
            MISSION FLIGHT STICK
          </span>
          <span className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded tracking-wider ${
            isArmed ? "bg-red-950 text-red-300 border border-red-500/40 animate-pulse" : "bg-slate-900 text-slate-500"
          }`}>
            {isArmed ? "ARMED · PUSH STICK" : "ARMING…"}
          </span>
        </div>

        {/* 3D WebGL Canvas */}
        <Canvas
          camera={{ position: [0, 2.5, 4.8], fov: 45 }}
          gl={{ powerPreference: "high-performance", antialias: true }}
          className="h-full w-full select-none"
        >
          <ambientLight intensity={1.1} />
          <directionalLight
            position={[5, 12, 6]}
            intensity={2.5}
            color="#ffffff"
            castShadow
          />
          <directionalLight
            position={[-5, 4, -4]}
            intensity={0.7}
            color="#38bdf8"
          />

          <React.Suspense fallback={null}>
            <StableJoystickModel
              isArmed={isArmed}
              isPushed={isPushed}
              onPunch={handleClick}
            />
          </React.Suspense>
        </Canvas>

        {/* Radial Shockwave Ripple on Push */}
        {shockwave && (
          <div className="pointer-events-none absolute inset-0 rounded-full border-4 border-red-500 animate-ping opacity-90" />
        )}

        {/* Bottom Interactive Prompt Overlay */}
        <div className="absolute bottom-2.5 inset-x-0 z-20 flex justify-center pointer-events-none">
          <div className="rounded-full bg-black/85 px-4 py-1 border border-slate-700/80 backdrop-blur shadow-md">
            <span className="font-mono text-xs font-black uppercase tracking-wider text-red-400 group-hover:text-red-300 transition-colors flex items-center gap-1.5">
              ▲ PUSH FLIGHT STICK TO LAUNCH
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
