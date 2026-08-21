"use client";

import dynamic from "next/dynamic";
import { useCallback, useState, useEffect } from "react";
import CyberGlobeSkeleton from "./CyberGlobeSkeleton";
import YearOverlay from "./YearOverlay";
import LogoReveal from "./LogoReveal";
import TimeWarpOverlay from "./TimeWarpOverlay";
import LaunchPadScene from "./LaunchPadScene";
import { RocketController } from "./RocketController";
import { useIntroDirector } from "@/hooks/useIntroDirector";
import { TIMELINE_STOPS } from "@/lib/timeline-data";
import type { GlobeApi } from "./CyberGlobe";
import { sound } from "@/lib/SoundEngine";

// Dynamic import with SSR disabled for react-globe.gl
const CyberGlobe = dynamic(() => import("./CyberGlobe"), {
  ssr: false,
  loading: () => <CyberGlobeSkeleton />,
});

const ROCKET_MODEL_URL = "/models/rocket.obj";

// ── Ultra-Tactile 3D Master ISRO Launch Actuator / Hydraulic Punch Plunger ──
function ISROPunchButton({
  label,
  sublabel,
  onPunch,
  autoArmed,
}: {
  label: string;
  sublabel: string;
  onPunch: () => void;
  autoArmed: boolean;
}) {
  const [isArmed, setIsArmed] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [punchShockwave, setPunchShockwave] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Automatically flip open safety cover with mechanical sound when telemetry checks pass
  useEffect(() => {
    if (autoArmed && !isArmed) {
      sound.playMechanicalClick();
      setIsArmed(true);
    }
  }, [autoArmed, isArmed]);

  const handleFlipCover = (e: React.MouseEvent) => {
    e.stopPropagation();
    sound.playMechanicalClick();
    setIsArmed(!isArmed);
  };

  const handlePunch = () => {
    if (!isArmed) {
      sound.playMechanicalClick();
      setIsArmed(true);
      return;
    }
    setIsPressed(true);
    setPunchShockwave(true);
    sound.playPunchButton();

    setTimeout(() => {
      onPunch();
    }, 450);
  };

  return (
    <div className={`relative flex flex-col items-center gap-3 select-none ${isPressed ? "scale-[0.98]" : "scale-100"} transition-transform duration-100`}>
      
      {/* ── Outer Heavy Machined Titanium Housing with Corner Hex Bolts ── */}
      <div className="relative flex flex-col items-center rounded-3xl border-4 border-slate-700/90 bg-gradient-to-b from-slate-900/95 via-slate-950/95 to-black p-6 sm:p-8 md:p-10 shadow-[0_35px_100px_rgba(0,0,0,0.95),inset_0_2px_4px_rgba(255,255,255,0.25)] backdrop-blur-2xl max-w-lg w-full overflow-hidden">
        
        {/* Corner Hex Bolts */}
        <div className="absolute top-3 left-3 h-3.5 w-3.5 rounded-full border border-slate-600 bg-slate-800 shadow-inner flex items-center justify-center">
          <div className="h-1.5 w-0.5 bg-slate-500 rotate-45" />
        </div>
        <div className="absolute top-3 right-3 h-3.5 w-3.5 rounded-full border border-slate-600 bg-slate-800 shadow-inner flex items-center justify-center">
          <div className="h-1.5 w-0.5 bg-slate-500 -rotate-45" />
        </div>
        <div className="absolute bottom-3 left-3 h-3.5 w-3.5 rounded-full border border-slate-600 bg-slate-800 shadow-inner flex items-center justify-center">
          <div className="h-1.5 w-0.5 bg-slate-500 -rotate-45" />
        </div>
        <div className="absolute bottom-3 right-3 h-3.5 w-3.5 rounded-full border border-slate-600 bg-slate-800 shadow-inner flex items-center justify-center">
          <div className="h-1.5 w-0.5 bg-slate-500 rotate-45" />
        </div>

        {/* Top Caution Status Strip */}
        <div className="mb-4 flex items-center justify-between w-full border-b border-slate-700/80 pb-3">
          <div className="flex items-center gap-2.5">
            <span className={`h-3 w-3 rounded-full ${isArmed ? "bg-red-500 animate-ping shadow-[0_0_12px_#ef4444]" : "bg-amber-400"}`} />
            <span className="font-mono text-xs sm:text-sm uppercase font-black tracking-widest text-slate-200">
              ACES ACTUATOR
            </span>
          </div>
          <span className={`font-mono text-[11px] sm:text-xs font-black px-3 py-1 rounded tracking-wider uppercase ${
            isArmed
              ? "bg-red-950 text-red-400 border border-red-500/60 shadow-[0_0_15px_rgba(239,68,68,0.4)] animate-pulse"
              : "bg-amber-950 text-amber-400 border border-amber-500/40"
          }`}>
            {isArmed ? "● ARMED & READY" : "○ TELEMETRY ARMED"}
          </span>
        </div>

        {/* ── Twin Telemetry Pressure & Vector Readout Meters ── */}
        <div className="grid grid-cols-2 gap-3 w-full mb-3">
          {/* Pressure Gauge */}
          <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-1.5">
            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">CRYO PSI</span>
            <span className="font-mono text-xs font-bold text-cyan-400 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-ping" />
              4500 MAX
            </span>
          </div>
          {/* Reactor Vector */}
          <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-1.5">
            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">THRUST VEC</span>
            <span className="font-mono text-xs font-bold text-emerald-400 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              100% LOCKED
            </span>
          </div>
        </div>

        {/* ── 3D Switch / Flip Hazard Guard & Plunger Area ── */}
        <div className="relative my-4 flex h-48 w-56 sm:h-52 sm:w-60 items-center justify-center">
          
          {/* Rotating Laser Reticle Rings (Active when armed) */}
          {isArmed && (
            <>
              <div className="pointer-events-none absolute h-48 w-48 rounded-full border border-dashed border-red-500/40 animate-[spin_10s_linear_infinite]" />
              <div className="pointer-events-none absolute h-44 w-44 rounded-full border border-dotted border-red-400/30 animate-[spin_6s_linear_infinite_reverse]" />
              <div className="pointer-events-none absolute h-40 w-40 rounded-full bg-red-600/10 blur-xl animate-pulse" />
            </>
          )}

          {/* Shockwave Burst Ripple on Punch */}
          {punchShockwave && (
            <div className="pointer-events-none absolute inset-0 rounded-full border-4 border-red-500 animate-ping opacity-80" />
          )}

          {/* Flip-up Hazard Guard Cover (Physical Heavy Industrial Striping) */}
          <div
            onClick={handleFlipCover}
            title={isArmed ? "Safety cover open" : "Click to flip open safety cover"}
            className={`absolute top-0 z-30 flex h-36 w-44 sm:h-40 sm:w-48 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-yellow-400/90 bg-[repeating-linear-gradient(45deg,#f59e0b,#f59e0b_14px,#0f172a_14px,#0f172a_28px)] shadow-2xl transition-all duration-500 origin-top ${
              isArmed
                ? "-rotate-x-120 -translate-y-12 opacity-35 hover:opacity-80 scale-90"
                : "rotate-x-0 translate-y-0 opacity-100 hover:scale-102 shadow-[0_15px_30px_rgba(245,158,11,0.3)]"
            }`}
          >
            <div className="rounded-xl bg-black/95 px-4 py-2 text-center shadow border border-yellow-500/50">
              <span className="font-mono text-xs sm:text-sm font-black uppercase tracking-widest text-yellow-300">
                {isArmed ? "COVER OPEN" : "SAFETY ARMED"}
              </span>
            </div>
          </div>

          {/* ── 3D Heavy Hydraulic Crimson Industrial Master Punch Plunger ── */}
          <button
            type="button"
            onClick={handlePunch}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            disabled={!isArmed}
            className={`group relative flex h-36 w-36 sm:h-42 sm:w-42 items-center justify-center rounded-full border-4 border-red-950 bg-gradient-to-b from-red-500 via-red-700 to-red-950 transition-all duration-150 ${
              isArmed
                ? "cursor-pointer hover:scale-105 shadow-[0_20px_60px_rgba(220,38,38,0.9),inset_0_4px_8px_rgba(255,255,255,0.4)]"
                : "cursor-not-allowed opacity-40 grayscale shadow-none"
            } ${
              isPressed
                ? "translate-y-4 scale-90 shadow-inner bg-gradient-to-b from-red-900 to-black"
                : "translate-y-0"
            }`}
          >

            {/* Outer Cast-Steel Plunger Bevel */}
            <div className="flex h-28 w-28 sm:h-34 sm:w-34 flex-col items-center justify-center rounded-full border-2 border-red-400/50 bg-gradient-to-tr from-red-800 via-red-600 to-red-500 p-3 text-center shadow-inner">
              
              {/* Inner Pulsing Reactor Core */}
              <div className={`flex flex-col items-center justify-center rounded-full h-full w-full ${isArmed ? "animate-pulse" : ""}`}>
                <span className="font-mono text-base sm:text-xl font-black uppercase tracking-[0.25em] text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                  PUNCH
                </span>
                <span className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest text-red-200 mt-0.5">
                  TO LAUNCH
                </span>
              </div>
            </div>
          </button>
        </div>

        {/* Bottom Status & Instruction Label */}
        <div className="mt-2 text-center">
          <p className="font-mono text-sm sm:text-base font-black uppercase tracking-wider text-white">
            {isArmed ? "READY FOR IGNITION" : label}
          </p>
          <p className="font-mono text-xs text-slate-400 mt-0.5">
            {isArmed ? "Punch the master crimson actuator to initiate liftoff!" : sublabel}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function IntroExperience() {
  // Experience Stages:
  // 1. "launchpad" -> Full 3D Animated Launchpad with live rocket in background & console in foreground
  // 2. "orbit"     -> 3D CyberGlobe in space with single big photo (left) & large readable UFO message (right)
  const [stage, setStage] = useState<"launchpad" | "orbit">("launchpad");
  const [isLaunchPunched, setIsLaunchPunched] = useState<boolean>(false);

  const [globeApi, setGlobeApi] = useState<GlobeApi | null>(null);
  const [rocketController, setRocketController] = useState<RocketController | null>(null);

  // Pre-launch checklist items
  const [checkedItems, setCheckedItems] = useState<number>(0);

  useEffect(() => {
    if (stage === "launchpad" && !isLaunchPunched) {
      sound.init();
      const interval = setInterval(() => {
        setCheckedItems((prev) => {
          if (prev < 4) {
            sound.playChecklistTick();
            return prev + 1;
          }
          return prev;
        });
      }, 500);
      return () => clearInterval(interval);
    }
  }, [stage, isLaunchPunched]);

  // Setup globe when in orbit stage
  const handleGlobeReady = useCallback((api: GlobeApi) => {
    setGlobeApi(api);

    const rocket = new RocketController();
    setRocketController(rocket);
    api.addToScene(rocket.group);

    api.onTick((time: number) => {
      rocket.update(time);
    });

    rocket.load(ROCKET_MODEL_URL).catch((err) => console.error("Orbit rocket load error:", err));
  }, []);

  const { state } = useIntroDirector({
    globeApi,
    rocket: rocketController,
    active: stage === "orbit",
  });

  const handleStartLaunch = () => {
    setIsLaunchPunched(true);
  };

  const handleLiftoffComplete = () => {
    setStage("orbit");
  };

  const checklist = [
    "Cryogenic Propellant Loaded & Pressurized",
    "PVGCOET&M Ground Station Telemetry Linked (18.5204° N, 73.8567° E)",
    "Inertial Guidance & 360° Orbital Vector Programmed",
    "Range Safety Clearance Granted for ACES",
  ];

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#06020c] font-sans select-none">
      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* ── 1. STAGE: LIVE 3D ANIMATED LAUNCHPAD & MISSIONS CONSOLE ── */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      {stage === "launchpad" && (
        <div className="relative h-full w-full">
          {/* Live 3D LaunchPad Scene (Runs continuously in background) */}
          <LaunchPadScene
            isLaunchTriggered={isLaunchPunched}
            onLiftoffComplete={handleLiftoffComplete}
          />

          {/* Foreground 3D Console (Visible in Standby, fades out when Punched) */}
          {!isLaunchPunched && (
            <div className="absolute inset-0 z-30 flex items-center justify-center p-6 bg-black/35 backdrop-blur-[2px] transition-all duration-500 overflow-y-auto animate-fadeIn">
              <div className="flex flex-col items-center text-center max-w-2xl w-full space-y-8 my-auto">
                
                {/* Big Pre-Launch Telemetry Checklist */}
                <div className="w-full rounded-3xl border-2 border-purple-500/40 bg-black/85 p-6 sm:p-8 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.95)] space-y-4 text-left">
                  <div className="flex items-center justify-between border-b border-purple-500/30 pb-3">
                    <span className="font-mono text-sm sm:text-base uppercase tracking-widest text-cyan-300 font-black flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 animate-ping" />
                      PRE-LAUNCH TELEMETRY CHECKLIST
                    </span>
                    <span className="font-mono text-xs text-purple-300 font-bold">
                      {checkedItems} / 4 VERIFIED
                    </span>
                  </div>

                  <div className="space-y-3 font-mono text-sm sm:text-base">
                    {checklist.map((item, idx) => {
                      const isDone = checkedItems > idx;
                      return (
                        <div
                          key={idx}
                          className={`flex items-center gap-3 transition-all duration-300 ${
                            isDone ? "text-emerald-300 font-bold" : "text-slate-500"
                          }`}
                        >
                          <span className={`flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full text-xs font-black shrink-0 ${
                            isDone ? "bg-emerald-500/25 text-emerald-300 border-2 border-emerald-400" : "bg-slate-800 text-slate-600"
                          }`}>
                            {isDone ? "✓" : "○"}
                          </span>
                          <span className="leading-snug">{item}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Big Centered 3D ISRO Master Launch Actuator with Live Telemetry Meters */}
                <div className="pt-2 flex justify-center w-full">
                  <ISROPunchButton
                    label="PUNCH TO LAUNCH"
                    sublabel="Telemetry checks in progress…"
                    autoArmed={checkedItems >= 4}
                    onPunch={handleStartLaunch}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      )}


      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* ── 2. STAGE: 3D CYBER GLOBE & 360° ORBITAL TIMELINE ── */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      {stage === "orbit" && (
        <div className="relative h-full w-full animate-fadeIn">
          {/* 3D Cyber Globe in Center */}
          <CyberGlobe onReady={handleGlobeReady} />

          {/* Orbital Entry: Initializing Globe & Orbit Telemetry HUD */}
          {state.stage === "orbit_entry" && (
            <div className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center animate-fadeIn">
              <div className="flex flex-col items-center gap-4 rounded-3xl border-2 border-purple-500/50 bg-black/85 p-8 sm:p-10 shadow-[0_0_80px_rgba(168,85,247,0.45)] backdrop-blur-2xl">
                <div className="relative flex h-16 w-16 items-center justify-center">
                  <div className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-400 animate-spin" />
                  <div className="absolute inset-2 rounded-full border border-purple-400/60 animate-ping" />
                  <div className="h-4 w-4 rounded-full bg-cyan-400 shadow-[0_0_18px_#38bdf8]" />
                </div>
                <div className="text-center space-y-1.5">
                  <p className="font-mono text-sm sm:text-base font-black uppercase tracking-[0.25em] text-cyan-300 animate-pulse">
                    INITIALIZING GLOBE & ORBITAL TELEMETRY...
                  </p>
                  <p className="font-mono text-xs text-purple-300/80 tracking-widest uppercase">
                    ACQUIRING GLOBAL CYBER HUBS & LOCKING PUNE STATION
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Time Travel Warp HUD during 360° revolutions */}
          {state.stage === "year_revolve" && (

            <TimeWarpOverlay
              targetYear={
                state.revolvingTargetIndex !== null && TIMELINE_STOPS[state.revolvingTargetIndex]
                  ? TIMELINE_STOPS[state.revolvingTargetIndex].year
                  : "2018–19"
              }
            />
          )}

          {/* Split Year Milestone Card: 1 Large Photo on LEFT, Large Readable UFO Message on RIGHT */}
          {state.activeStop !== null && state.stage !== "year_revolve" && (
            <YearOverlay
              stop={TIMELINE_STOPS[state.activeStop]}
              currentIndex={state.activeStop}
              totalStops={TIMELINE_STOPS.length}
            />
          )}

          {/* 2026–27 Finale: Big Old Logo to Big New Logo with auto-redirect */}
          {state.isFinale && state.logoPhase && (
            <LogoReveal phase={state.logoPhase} />
          )}
        </div>
      )}
    </div>
  );
}
