"use client";

import React, { useRef, useState, useEffect, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";
import gsap from "gsap";
import { sound } from "@/lib/SoundEngine";
import { customizeRocketModel } from "@/lib/rocket-customizer";

interface LaunchPadSceneProps {
  isLaunchTriggered: boolean;
  onLiftoffComplete: () => void;
}

// ── 1. Clean Ariane 5 3D Rocket Model (Centered at x=0, z=0, base at y=0) ──
function ArianeRocket({
  isIgnited,
  isStandby,
  onExitedSky,
  altitudeRef,
}: {
  isIgnited: boolean;
  isStandby: boolean;
  onExitedSky: () => void;
  altitudeRef: React.MutableRefObject<number>;
}) {
  const [model, setModel] = useState<THREE.Group | null>(null);

  const rocketGroup = useRef<THREE.Group>(null);
  const flameGroup = useRef<THREE.Group>(null);
  const smokeParticles = useRef<THREE.Points>(null);
  const cryoSteamParticles = useRef<THREE.Points>(null);
  const groundBlastMesh = useRef<THREE.Mesh>(null);

  // Load and texture the clean Ariane 5 model with red side panels and black ACES logo
  useEffect(() => {
    const loader = new OBJLoader();
    loader.load("/models/rocket.obj", (obj) => {
      customizeRocketModel(obj);
      setModel(obj);
    });
  }, []);

  // Liftoff Animation: 5.5 seconds sustained climb into deep dark space
  useEffect(() => {
    if (!isIgnited || !rocketGroup.current) return;

    const group = rocketGroup.current;
    const tl = gsap.timeline();

    // 1. Pre-launch vibration rumble
    tl.to(group.position, {
      x: "+=0.03",
      yoyo: true,
      repeat: 8,
      duration: 0.04,
      ease: "sine.inOut",
    });

    // 2. Accelerating vertical climb through atmosphere into dark space (5.5s)
    tl.to(group.position, {
      y: 135,
      duration: 5.5,
      ease: "power2.in",
      onUpdate: () => {
        altitudeRef.current = group.position.y;
      },
      onComplete: () => {
        onExitedSky();
      },
    });

    return () => {
      tl.kill();
    };
  }, [isIgnited, onExitedSky, altitudeRef]);

  // Per-frame animation for flame, smoke, steam, and idle sway
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (!isIgnited && rocketGroup.current) {
      rocketGroup.current.position.y = 0.02 * Math.sin(t * 1.5);
    }

    // Flame flicker
    if (flameGroup.current && isIgnited) {
      const flicker = 0.9 + 0.3 * Math.sin(t * 45);
      flameGroup.current.scale.set(flicker, 1 + 0.4 * Math.sin(t * 35), flicker);
    }

    // Ground blast smoke expansion
    if (groundBlastMesh.current && isIgnited) {
      groundBlastMesh.current.scale.x += 0.09;
      groundBlastMesh.current.scale.z += 0.09;
      groundBlastMesh.current.scale.y += 0.04;
      const mat = groundBlastMesh.current.material as THREE.MeshBasicMaterial;
      if (mat.opacity > 0) mat.opacity -= 0.007;
    }

    // Billowing smoke trail particles during launch
    if (smokeParticles.current && isIgnited) {
      const posAttr = smokeParticles.current.geometry.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < arr.length / 3; i++) {
        arr[i * 3 + 1] -= 0.25;
        arr[i * 3] += (Math.random() - 0.5) * 0.1;
        arr[i * 3 + 2] += (Math.random() - 0.5) * 0.1;
        if (arr[i * 3 + 1] < -10.0) {
          arr[i * 3] = (Math.random() - 0.5) * 1.5;
          arr[i * 3 + 1] = -1.8;
          arr[i * 3 + 2] = (Math.random() - 0.5) * 1.5;
        }
      }
      posAttr.needsUpdate = true;
    }

    // Cryogenic cold vapor steam venting while on launchpad
    if (cryoSteamParticles.current && !isIgnited) {
      const posAttr = cryoSteamParticles.current.geometry.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < arr.length / 3; i++) {
        arr[i * 3 + 1] -= 0.025;
        arr[i * 3] += Math.sin(t * 2 + i) * 0.012;
        if (arr[i * 3 + 1] < 0) {
          arr[i * 3] = (Math.random() - 0.5) * 0.8;
          arr[i * 3 + 1] = 2.5 + Math.random() * 0.5;
          arr[i * 3 + 2] = (Math.random() - 0.5) * 0.8;
        }
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <group ref={rocketGroup} position={[0, 0, 0]}>
      {/* ── Ariane 5 Clean Model (Centered at x=0, z=0, Base placed at y=0.35) ── */}
      {model && (
        <primitive
          object={model}
          scale={[0.22, 0.22, 0.22]}
          position={[0, 0.35, 0]}
        />
      )}

      {/* ── Dual-Layer Fiery Plasma Engine Flame (Positioned at nozzle base) ── */}
      <group ref={flameGroup} position={[0, 0.35, 0]} visible={isIgnited}>
        {/* Core white-hot flame */}
        <mesh position={[0, -1.0, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.24, 2.2, 16]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.95} />
        </mesh>

        {/* Outer roaring orange plasma flame */}
        <mesh position={[0, -1.5, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.55, 3.2, 16]} />
          <meshBasicMaterial color="#ff6600" transparent opacity={0.85} />
        </mesh>

        {/* Fire point light */}
        <pointLight color="#ff8800" intensity={25} distance={30} />
      </group>

      {/* ── Cryogenic Cold Steam Venting (Pre-launch Standby) ── */}
      <points ref={cryoSteamParticles} position={[0, 1.2, 0]} visible={!isIgnited}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[
              new Float32Array(
                Array.from({ length: 30 * 3 }, () => (Math.random() - 0.5) * 0.8)
              ),
              3,
            ]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#e0f2fe"
          size={0.5}
          transparent
          opacity={0.4}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* ── Smoke Exhaust Particles during flight ── */}
      <points ref={smokeParticles} visible={isIgnited}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[
              new Float32Array(
                Array.from({ length: 50 * 3 }, () => (Math.random() - 0.5) * 1.5)
              ),
              3,
            ]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#fed7aa"
          size={1.1}
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* ── Ground Blast Smoke Ring ── */}
      <mesh ref={groundBlastMesh} position={[0, 0.35, 0]} visible={isIgnited}>
        <cylinderGeometry args={[2.0, 3.5, 1.0, 16]} />
        <meshBasicMaterial color="#fde047" transparent opacity={0.7} />
      </mesh>
    </group>
  );
}

// ── 2. Lush Green Grass Land Terrain & Launch Base with Searchlights ──
function GrassLandAndPad({ isIgnited }: { isIgnited: boolean }) {
  const beaconLight = useRef<THREE.PointLight>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (beaconLight.current) {
      beaconLight.current.intensity = Math.sin(t * 6) > 0 ? 3.5 : 0.2;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* ── Main Lush Green Grass Terrain ── */}
      <mesh position={[0, -0.2, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[160, 160, 16, 16]} />
        <meshStandardMaterial
          color="#15803d"
          roughness={0.8}
          metalness={0.05}
        />
      </mesh>

      {/* Natural Rolling Horizon Grass Hills */}
      <mesh position={[0, 2.5, -55]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[180, 40, 8, 4]} />
        <meshStandardMaterial color="#166534" roughness={0.85} />
      </mesh>

      {/* ── Concrete Launchpad Platform ── */}
      <mesh position={[0, 0.05, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[5.2, 5.8, 0.45, 28]} />
        <meshStandardMaterial color="#475569" roughness={0.5} metalness={0.3} />
      </mesh>

      {/* Safety Perimeter Runway Warning Rings */}
      <mesh position={[0, 0.29, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[4.4, 4.9, 28]} />
        <meshBasicMaterial color="#f59e0b" />
      </mesh>

      {/* Inner Blast Trench */}
      <mesh position={[0, 0.3, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.2, 2.2, 20]} />
        <meshBasicMaterial color="#0f172a" />
      </mesh>

      {/* ── Runway Ground Guideway Beacons ── */}
      {[-4, 4].map((x, i) =>
        [-4, 0, 4].map((z, j) => (
          <mesh key={`${i}-${j}`} position={[x, 0.35, z]}>
            <cylinderGeometry args={[0.08, 0.08, 0.15, 8]} />
            <meshBasicMaterial color="#0284c7" />
          </mesh>
        ))
      )}

      {/* ── Gantry Launch Tower (Positioned on Left Side with clearance) ── */}
      <group position={[-3.4, 0, 0]}>
        {/* Vertical Truss Columns */}
        {[-0.6, 0.6].map((x, idx) =>
          [-0.6, 0.6].map((z, jdx) => (
            <mesh key={`${idx}-${jdx}`} position={[x, 4.5, z]} castShadow>
              <boxGeometry args={[0.25, 9.2, 0.25]} />
              <meshStandardMaterial color="#6366f1" metalness={0.7} roughness={0.3} />
            </mesh>
          ))
        )}

        {/* Platforms */}
        {[1.8, 3.8, 5.8, 7.8].map((y, idx) => (
          <mesh key={idx} position={[0, y, 0]} castShadow>
            <boxGeometry args={[1.6, 0.15, 1.6]} />
            <meshStandardMaterial color="#4338ca" metalness={0.75} />
          </mesh>
        ))}

        {/* Retractable Swing Arm (Extends cleanly to touch side of centered rocket) */}
        <mesh
          position={[1.8, 5.8, 0]}
          rotation={[0, isIgnited ? -0.8 : 0, 0]}
          castShadow
        >
          <boxGeometry args={[2.4, 0.25, 0.25]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.6} />
        </mesh>

        {/* Top Warning Beacon */}
        <pointLight ref={beaconLight} position={[0, 9.5, 0]} color="#ef4444" distance={25} />
      </group>

    </group>
  );
}

// ── 3. Realistic 3:00 PM Afternoon Daylight Sky & Camera ──
function DynamicSkyAndCamera({
  altitudeRef,
  isIgnited,
  isLaunchTriggered,
}: {
  altitudeRef: React.MutableRefObject<number>;
  isIgnited: boolean;
  isLaunchTriggered: boolean;
}) {
  // 3:00 PM Clear Blue Sky -> Stratosphere Azure -> Mesosphere Dark -> Deep Space Black
  const daySky3PM = useMemo(() => new THREE.Color("#2596be"), []);
  const stratosphereBlue = useMemo(() => new THREE.Color("#0c2f60"), []);
  const spaceBlack = useMemo(() => new THREE.Color("#010006"), []);
  const currentColor = useMemo(() => new THREE.Color(), []);

  useFrame(({ camera, scene, clock }) => {
    const alt = altitudeRef.current;
    const tSec = clock.getElapsedTime();

    if (!isLaunchTriggered) {
      // Standby: Cinematic camera framing the rocket dead center
      camera.position.x = Math.sin(tSec * 0.2) * 1.2;
      camera.position.y = 4.8 + Math.cos(tSec * 0.25) * 0.3;
      camera.position.z = 13.0 + Math.sin(tSec * 0.15) * 0.4;
      camera.lookAt(0, 4.2, 0);
    } else if (!isIgnited) {
      // Countdown: Zoom in on centered rocket
      camera.position.x = 0;
      camera.position.y = 4.5;
      camera.position.z = 11.5;
      camera.lookAt(0, 4.2, 0);
    } else {
      // Active Flight: Perfectly centered vertical climb into deep space
      const camY = Math.min(alt * 0.75 + 4.5, 95);
      camera.position.x = 0;
      camera.position.y = camY;
      camera.lookAt(0, alt + 4.2, 0);
    }

    // 3 PM Daylight Sky -> High Altitude Stratosphere -> Deep Space
    const t = Math.min(Math.max(alt / 85, 0), 1);
    if (t < 0.45) {
      currentColor.lerpColors(daySky3PM, stratosphereBlue, t / 0.45);
    } else {
      currentColor.lerpColors(stratosphereBlue, spaceBlack, (t - 0.45) / 0.55);
    }

    scene.background = currentColor;
  });

  return (
    <Stars
      radius={120}
      depth={50}
      count={2500}
      factor={3}
      fade
      speed={0.6}
    />
  );
}

// ── 4. Main Exported LaunchPadScene ──
export default function LaunchPadScene({
  isLaunchTriggered,
  onLiftoffComplete,
}: LaunchPadSceneProps) {
  const altitudeRef = useRef(0);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [isIgnited, setIsIgnited] = useState(false);

  // When launch is punched: start turbine spool-up and 3.. 2.. 1.. sequence
  useEffect(() => {
    if (!isLaunchTriggered) return;

    sound.playTurbineWindup();
    setCountdown(3);

    const tl = gsap.timeline();

    sound.playCountdownBeep(false);

    // 3 -> 2
    tl.to({}, { duration: 1.05 });
    tl.call(() => {
      sound.playCountdownBeep(false);
      setCountdown(2);
    });

    // 2 -> 1
    tl.to({}, { duration: 1.05 });
    tl.call(() => {
      sound.playCountdownBeep(false);
      setCountdown(1);
    });

    // 1 -> IGNITION!
    tl.to({}, { duration: 1.05 });
    tl.call(() => {
      sound.playCountdownBeep(true);
      sound.playIgnitionBlast();
      setCountdown(null);
      setIsIgnited(true);
    });

    return () => {
      tl.kill();
    };
  }, [isLaunchTriggered]);

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* 3D WebGL Canvas (Optimized 60 FPS) */}
      <Canvas
        camera={{ position: [0, 4.8, 13.0], fov: 45 }}
        gl={{ powerPreference: "high-performance", antialias: true }}
        className="h-full w-full select-none"
      >
        {/* Warm 3:00 PM Natural Sun Lighting */}
        <ambientLight intensity={1.1} color="#e0f2fe" />
        <directionalLight
          position={[30, 45, 20]}
          intensity={2.6}
          color="#fffdf2"
          castShadow
        />
        <hemisphereLight
          args={["#93c5fd", "#15803d", 0.85]}
        />

        <DynamicSkyAndCamera
          altitudeRef={altitudeRef}
          isIgnited={isIgnited}
          isLaunchTriggered={isLaunchTriggered}
        />

        <GrassLandAndPad isIgnited={isIgnited} />

        <Suspense fallback={null}>
          <ArianeRocket
            isIgnited={isIgnited}
            isStandby={!isLaunchTriggered}
            onExitedSky={onLiftoffComplete}
            altitudeRef={altitudeRef}
          />
        </Suspense>
      </Canvas>

      {/* ── Clean High-Contrast Black Countdown HUD (Top-Center) ── */}
      {countdown !== null && (
        <div className="pointer-events-none absolute top-12 inset-x-0 z-40 flex flex-col items-center justify-center animate-fadeIn">
          <div className="flex flex-col items-center rounded-3xl border border-black/40 bg-black/80 px-10 py-5 shadow-2xl backdrop-blur-md">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-300 mb-1 font-bold">
              IGNITION SEQUENCE
            </p>
            <div
              key={countdown}
              className="text-8xl md:text-9xl font-black text-black font-mono drop-shadow-[0_0_25px_rgba(255,255,255,0.95)]"
              style={{
                WebkitTextStroke: "3px #38bdf8",
              }}
            >
              {countdown}
            </div>
            <p className="font-mono text-xs uppercase tracking-widest text-slate-200 mt-2 font-bold">
              ALL SYSTEMS ARMED
            </p>
          </div>
        </div>
      )}

      {/* ACES Time-Travel Liftoff Status Banner */}
      {isIgnited && (
        <div className="pointer-events-none absolute top-8 inset-x-0 z-40 flex justify-center px-4 animate-fadeIn">
          <div className="rounded-full border-2 border-amber-400/80 bg-black/85 px-8 py-3 shadow-[0_0_40px_rgba(251,191,36,0.6)] backdrop-blur-xl animate-pulse">
            <span className="font-mono text-xs sm:text-sm uppercase tracking-widest text-amber-300 font-black flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400 animate-ping" />
              ACES · LET&apos;S GO TO TIME TRAVEL OF THE PAST 9 YEARS
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
