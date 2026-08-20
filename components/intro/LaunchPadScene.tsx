"use client";

import React, { useRef, useState, useEffect, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import { sound } from "@/lib/SoundEngine";

interface LaunchPadSceneProps {
  onLiftoffComplete: () => void;
}

// ── 1. High-Detail 3D Rocket Component (Zero React Re-render GSAP) ──
function BeautifulRocket({
  isIgnited,
  onExitedSky,
  altitudeRef,
}: {
  isIgnited: boolean;
  onExitedSky: () => void;
  altitudeRef: React.MutableRefObject<number>;
}) {
  const rocketGroup = useRef<THREE.Group>(null);
  const flameGroup = useRef<THREE.Group>(null);
  const smokeParticles = useRef<THREE.Points>(null);
  const groundBlastMesh = useRef<THREE.Mesh>(null);

  // Liftoff Animation: 5.5 seconds sustained climb into deep dark space
  useEffect(() => {
    if (!isIgnited || !rocketGroup.current) return;

    const group = rocketGroup.current;
    const tl = gsap.timeline();

    // 1. Pre-launch vibration rumble
    tl.to(group.position, {
      x: "+=0.05",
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

  // Per-frame animation for flame, smoke, and idle sway
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (!isIgnited && rocketGroup.current) {
      rocketGroup.current.position.y = 0.03 * Math.sin(t * 1.8);
    }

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

    // Billowing smoke trail particles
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
  });

  return (
    <group ref={rocketGroup} position={[0, 0.4, 0]}>
      {/* ── Main Rocket Fuselage ── */}
      <mesh position={[0, 2.2, 0]}>
        <cylinderGeometry args={[0.5, 0.58, 3.4, 24]} />
        <meshStandardMaterial
          color="#f8fafc"
          roughness={0.2}
          metalness={0.4}
        />
      </mesh>

      {/* ── Aerodynamic Nose Cone ── */}
      <mesh position={[0, 4.4, 0]}>
        <coneGeometry args={[0.5, 1.2, 24]} />
        <meshStandardMaterial color="#f59e0b" roughness={0.25} metalness={0.7} />
      </mesh>

      {/* Nose Cone Tip */}
      <mesh position={[0, 5.05, 0]}>
        <coneGeometry args={[0.1, 0.3, 16]} />
        <meshStandardMaterial color="#ef4444" metalness={0.8} />
      </mesh>

      {/* ── ACES Branding Strip & Cockpit Window ── */}
      <mesh position={[0, 3.2, 0]}>
        <cylinderGeometry args={[0.51, 0.51, 0.5, 24]} />
        <meshStandardMaterial color="#7c3aed" roughness={0.3} metalness={0.5} />
      </mesh>

      {/* Cockpit Visor Glass */}
      <mesh position={[0, 3.2, 0.48]}>
        <boxGeometry args={[0.4, 0.22, 0.1]} />
        <meshStandardMaterial
          color="#38bdf8"
          roughness={0.1}
          metalness={0.9}
          emissive="#0284c7"
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* ── 4 Aerodynamic Stabilizer Fins ── */}
      {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, i) => (
        <group key={i} rotation={[0, angle, 0]}>
          <mesh position={[0.7, 1.0, 0]} rotation={[0, 0, -0.2]}>
            <boxGeometry args={[0.5, 1.2, 0.08]} />
            <meshStandardMaterial color="#8b5cf6" roughness={0.3} metalness={0.6} />
          </mesh>
        </group>
      ))}

      {/* ── Engine Nozzle ── */}
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.35, 0.48, 0.6, 20]} />
        <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.9} />
      </mesh>

      {/* ── Dual-Layer Fiery Plasma Engine Flame ── */}
      <group ref={flameGroup} position={[0, -0.1, 0]} visible={isIgnited}>
        {/* Core white-hot flame */}
        <mesh position={[0, -1.2, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.28, 2.4, 16]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.95} />
        </mesh>

        {/* Outer roaring orange flame */}
        <mesh position={[0, -1.8, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.65, 3.8, 16]} />
          <meshBasicMaterial color="#ff6600" transparent opacity={0.85} />
        </mesh>

        {/* Fire point light */}
        <pointLight color="#ff8800" intensity={20} distance={30} />
      </group>

      {/* ── Smoke Exhaust Particles ── */}
      <points ref={smokeParticles} visible={isIgnited}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[
              new Float32Array(
                Array.from({ length: 60 * 3 }, () => (Math.random() - 0.5) * 1.8)
              ),
              3,
            ]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#fed7aa"
          size={1.3}
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* ── Ground Blast Smoke Ring ── */}
      <mesh ref={groundBlastMesh} position={[0, -0.2, 0]} visible={isIgnited}>
        <cylinderGeometry args={[2.5, 4.2, 1.2, 16]} />
        <meshBasicMaterial color="#fde047" transparent opacity={0.7} />
      </mesh>
    </group>
  );
}

// ── 2. Lush Green Grass Land Terrain & Launch Base ──
function GrassLandAndPad() {
  const beaconLight = useRef<THREE.PointLight>(null);

  useFrame(({ clock }) => {
    if (beaconLight.current) {
      const t = clock.getElapsedTime();
      beaconLight.current.intensity = Math.sin(t * 6) > 0 ? 3 : 0.2;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* ── Main Lush Green Grass Terrain ── */}
      <mesh position={[0, -0.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[140, 140, 16, 16]} />
        <meshStandardMaterial
          color="#2e7d32"
          roughness={0.85}
          metalness={0.1}
        />
      </mesh>

      {/* Decorative grass hill horizon */}
      <mesh position={[0, 2, -50]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[160, 30, 8, 4]} />
        <meshStandardMaterial color="#1b5e20" roughness={0.9} />
      </mesh>

      {/* ── Concrete Launchpad Platform on the Grass ── */}
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[4.8, 5.4, 0.4, 24]} />
        <meshStandardMaterial color="#475569" roughness={0.7} metalness={0.3} />
      </mesh>

      {/* Safety Caution Perimeter Ring */}
      <mesh position={[0, 0.26, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[4.2, 4.6, 24]} />
        <meshBasicMaterial color="#f59e0b" />
      </mesh>

      {/* Inner Blast Trench */}
      <mesh position={[0, 0.27, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.2, 2.2, 16]} />
        <meshBasicMaterial color="#1e293b" />
      </mesh>

      {/* ── Gantry Launch Tower ── */}
      <group position={[-3.2, 0, 0]}>
        {/* Vertical Columns */}
        <mesh position={[-0.6, 4.5, -0.6]}>
          <boxGeometry args={[0.25, 9.2, 0.25]} />
          <meshStandardMaterial color="#7c3aed" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0.6, 4.5, -0.6]}>
          <boxGeometry args={[0.25, 9.2, 0.25]} />
          <meshStandardMaterial color="#7c3aed" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0.6, 4.5, 0.6]}>
          <boxGeometry args={[0.25, 9.2, 0.25]} />
          <meshStandardMaterial color="#7c3aed" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[-0.6, 4.5, 0.6]}>
          <boxGeometry args={[0.25, 9.2, 0.25]} />
          <meshStandardMaterial color="#7c3aed" metalness={0.7} roughness={0.3} />
        </mesh>

        {/* Platforms */}
        {[1.8, 3.8, 5.8, 7.8].map((y, idx) => (
          <mesh key={idx} position={[0, y, 0]}>
            <boxGeometry args={[1.6, 0.15, 1.6]} />
            <meshStandardMaterial color="#581c87" metalness={0.8} />
          </mesh>
        ))}

        {/* Retractable Swing Arm */}
        <mesh position={[1.6, 6.0, 0]}>
          <boxGeometry args={[2.0, 0.3, 0.3]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.5} />
        </mesh>

        {/* Top Warning Beacon */}
        <pointLight ref={beaconLight} position={[0, 9.5, 0]} color="#ef4444" distance={20} />
      </group>

      {/* ── Ground Floodlights ── */}
      <spotLight
        position={[6, 0.5, 6]}
        target-position={[0, 3, 0]}
        color="#ffffff"
        intensity={18}
        angle={Math.PI / 4}
        distance={25}
      />
      <spotLight
        position={[-6, 0.5, 6]}
        target-position={[0, 3, 0]}
        color="#c084fc"
        intensity={12}
        angle={Math.PI / 4}
        distance={25}
      />
    </group>
  );
}

// ── 3. Procedural Clouds in the Sky ──
function SkyClouds({ altitudeRef }: { altitudeRef: React.MutableRefObject<number> }) {
  const cloudGroup = useRef<THREE.Group>(null);

  const clouds = useMemo(() => {
    return [
      { pos: [-15, 18, -20], scale: [8, 2.5, 5] },
      { pos: [18, 24, -25], scale: [10, 3, 6] },
      { pos: [-8, 32, -15], scale: [7, 2, 4] },
      { pos: [22, 14, -18], scale: [9, 2.8, 5] },
      { pos: [0, 42, -30], scale: [14, 4, 8] },
    ];
  }, []);

  useFrame(({ clock }) => {
    if (cloudGroup.current) {
      cloudGroup.current.position.x = Math.sin(clock.getElapsedTime() * 0.05) * 2;
      const alt = altitudeRef.current;
      if (alt > 10) {
        cloudGroup.current.position.y = -alt * 0.3;
      }
    }
  });

  return (
    <group ref={cloudGroup}>
      {clouds.map((c, i) => (
        <mesh key={i} position={c.pos as [number, number, number]}>
          <dodecahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#ffffff"
            transparent
            opacity={0.8}
            roughness={0.9}
          />
        </mesh>
      ))}
    </group>
  );
}

// ── 4. Dynamic Sky & Camera (Native 60 FPS GPU Execution) ──
function DynamicSkyAndCamera({
  altitudeRef,
  isIgnited,
}: {
  altitudeRef: React.MutableRefObject<number>;
  isIgnited: boolean;
}) {
  const dayColor = useMemo(() => new THREE.Color("#38bdf8"), []);
  const twilightColor = useMemo(() => new THREE.Color("#1e1b4b"), []);
  const spaceColor = useMemo(() => new THREE.Color("#06020c"), []);
  const currentColor = useMemo(() => new THREE.Color(), []);

  useFrame(({ camera, scene }) => {
    const alt = altitudeRef.current;

    if (!isIgnited) {
      camera.lookAt(0, 2.8, 0);
    } else {
      const camY = Math.min(alt * 0.75 + 3.2, 95);
      camera.position.y = camY;
      camera.lookAt(0, alt + 3, 0);
    }

    // Daylight Blue -> Stratosphere Twilight -> Deep Space
    const t = Math.min(Math.max(alt / 85, 0), 1);
    if (t < 0.5) {
      currentColor.lerpColors(dayColor, twilightColor, t * 2);
    } else {
      currentColor.lerpColors(twilightColor, spaceColor, (t - 0.5) * 2);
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

// ── 5. Main Exported LaunchPadScene ──
export default function LaunchPadScene({ onLiftoffComplete }: LaunchPadSceneProps) {
  const altitudeRef = useRef(0);
  const [countdown, setCountdown] = useState<number | null>(3);
  const [isIgnited, setIsIgnited] = useState(false);

  // Automated 3.. 2.. 1.. Countdown immediately upon entering launchpad
  useEffect(() => {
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
  }, []);

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* 3D WebGL Canvas (Optimized 60 FPS) */}
      <Canvas
        camera={{ position: [0, 3.2, 11], fov: 45 }}
        gl={{ powerPreference: "high-performance", antialias: true }}
        className="h-full w-full select-none"
      >
        <ambientLight intensity={0.7} />
        <directionalLight
          position={[15, 25, 15]}
          intensity={1.5}
          color="#fffbeb"
        />
        <hemisphereLight
          args={["#bae6fd", "#15803d", 0.6]}
        />

        <DynamicSkyAndCamera
          altitudeRef={altitudeRef}
          isIgnited={isIgnited}
        />

        <SkyClouds altitudeRef={altitudeRef} />
        <GrassLandAndPad />

        <BeautifulRocket
          isIgnited={isIgnited}
          onExitedSky={onLiftoffComplete}
          altitudeRef={altitudeRef}
        />
      </Canvas>

      {/* ── Clean High-Contrast Black Countdown HUD (Top-Center) ── */}
      {countdown !== null && (
        <div className="pointer-events-none absolute top-12 inset-x-0 z-40 flex flex-col items-center justify-center">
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
        <div className="pointer-events-none absolute top-8 inset-x-0 z-40 flex justify-center px-4">
          <div className="rounded-full border-2 border-amber-400/80 bg-black/85 px-8 py-3 shadow-[0_0_40px_rgba(251,191,36,0.6)] backdrop-blur-xl animate-pulse">
            <span className="font-mono text-xs sm:text-sm uppercase tracking-widest text-amber-300 font-black flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400 animate-ping" />
              ACES · LET&apos;S GO TO TIME TRAVEL OF THE PAST 9 YEARS 🚀
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
