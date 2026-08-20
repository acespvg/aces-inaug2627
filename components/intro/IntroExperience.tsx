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

const ROCKET_MODEL_URL = "/models/rocket.glb";

// ── Big 3D ISRO-Style Safety Flip Cover & Big Red Punch Button (Centered & Auto-Armed) ──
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

  // Automatically flip open safety cover when telemetry checks pass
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
    sound.playPunchButton();
    setTimeout(() => {
      onPunch();
    }, 350);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      {/* Big Console Housing */}
      <div className="relative flex flex-col items-center rounded-3xl border-4 border-slate-700 bg-gradient-to-b from-slate-800 to-slate-950 p-6 sm:p-8 md:p-10 shadow-[0_30px_70px_rgba(0,0,0,0.95),inset_0_2px_4px_rgba(255,255,255,0.2)]">
        
        {/* Top Caution Header */}
        <div className="mb-4 flex items-center justify-between w-full border-b border-slate-700 pb-3">
          <div className="flex items-center gap-2">
            <span className={`h-3 w-3 rounded-full ${isArmed ? "bg-red-500 animate-ping" : "bg-amber-400"}`} />
            <span className="font-mono text-xs sm:text-sm uppercase font-bold tracking-widest text-slate-300">
              ISRO / ACES LAUNCH CONSOLE
            </span>
          </div>
          <span className={`font-mono text-xs sm:text-sm font-bold px-3 py-1 rounded ${isArmed ? "bg-red-950 text-red-400 border border-red-500/50 animate-pulse" : "bg-amber-950 text-amber-400 border border-amber-500/40"}`}>
            {isArmed ? "● ARMED & READY" : "○ PRE-LAUNCH CHECK"}
          </span>
        </div>

        {/* The Big 3D Switch / Flip Cover Area */}
        <div className="relative my-4 flex h-44 w-52 sm:h-48 sm:w-56 items-center justify-center">
          
          {/* Flip-up Hazard Guard Cover */}
          <div
            onClick={handleFlipCover}
            title={isArmed ? "Safety cover open" : "Click to flip open safety cover"}
            className={`absolute top-0 z-20 flex h-36 w-44 sm:h-40 sm:w-48 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-yellow-400/80 bg-[repeating-linear-gradient(45deg,#f59e0b,#f59e0b_14px,#1e293b_14px,#1e293b_28px)] shadow-2xl transition-all duration-500 origin-top ${
              isArmed
                ? "-rotate-x-120 -translate-y-10 opacity-40 hover:opacity-80 scale-90"
                : "rotate-x-0 translate-y-0 opacity-100 hover:scale-102"
            }`}
          >
            <div className="rounded-xl bg-black/90 px-4 py-2 text-center shadow">
              <span className="font-mono text-xs sm:text-sm font-black uppercase tracking-wider text-yellow-300">
                {isArmed ? "COVER OPEN" : "SAFETY ARMED"}
              </span>
            </div>
          </div>

          {/* Big 3D Red Punch Button */}
          <button
            onClick={handlePunch}
            disabled={!isArmed}
            className={`group relative flex h-36 w-36 sm:h-40 sm:w-40 items-center justify-center rounded-full border-4 border-red-800 bg-gradient-to-b from-red-500 via-red-600 to-red-900 shadow-[0_20px_40px_rgba(220,38,38,0.8),inset_0_4px_8px_rgba(255,255,255,0.4)] transition-all duration-150 active:scale-95 ${
              isArmed
                ? "cursor-pointer hover:scale-105 hover:shadow-[0_0_60px_rgba(239,68,68,0.95)]"
                : "cursor-not-allowed opacity-40 grayscale"
            } ${isPressed ? "translate-y-2 scale-90 shadow-inner" : ""}`}
          >
            <div className="flex h-28 w-28 sm:h-32 sm:w-32 flex-col items-center justify-center rounded-full bg-gradient-to-tr from-red-700 to-red-500 p-2 text-center shadow-inner">
              <span className="text-3xl sm:text-4xl">🔥</span>
              <span className="font-mono text-xs sm:text-sm font-black uppercase tracking-wider text-white drop-shadow">
                PUNCH
              </span>
            </div>
          </button>
        </div>

        {/* Bottom Status Label */}
        <div className="mt-3 text-center">
          <p className="font-mono text-base sm:text-lg font-black uppercase tracking-wider text-white">
            {label}
          </p>
          <p className="font-mono text-xs sm:text-sm text-slate-400 mt-1">
            {isArmed ? "Cover open · Punch the red button to launch!" : sublabel}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function IntroExperience() {
  // Experience Stages:
  // 1. "intro"  -> Ultra-Clean Start Screen with Big Checklist & Centered Big 3D Punch Button
  // 2. "land"   -> 3D Launchpad on grass land with automated 3.. 2.. 1.. liftoff into space
  // 3. "orbit"  -> 3D CyberGlobe in space with single big photo (left) & large readable UFO message (right)
  const [stage, setStage] = useState<"intro" | "land" | "orbit">("intro");

  const [globeApi, setGlobeApi] = useState<GlobeApi | null>(null);
  const [rocketController, setRocketController] = useState<RocketController | null>(null);

  // Pre-launch checklist items
  const [checkedItems, setCheckedItems] = useState<number>(0);

  useEffect(() => {
    if (stage === "intro") {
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
  }, [stage]);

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
    setStage("land");
  };

  const handleLiftoffComplete = () => {
    setStage("orbit");
  };

  const checklist = [
    "Cryogenic Propellant Loaded & Pressurized",
    "Pune Ground Station Telemetry Linked (18.5204° N, 73.8567° E)",
    "Inertial Guidance & 360° Orbital Vector Programmed",
    "Range Safety Clearance Granted for ACES",
  ];

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#06020c] font-sans select-none">
      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* ── 1. STAGE: ULTRA-CLEAN START SCREEN (BIG CHECKLIST & BUTTON) ── */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      {stage === "intro" && (
        <div className="relative h-full w-full flex items-center justify-center p-6 bg-[#06020c] overflow-y-auto">
          {/* Cosmic energy background aura */}
          <div className="pointer-events-none absolute h-[750px] w-[750px] rounded-full bg-gradient-to-tr from-purple-800/30 via-indigo-600/25 to-amber-500/20 blur-[160px] animate-pulse-glow" />

          {/* Centered Column: Big Checklist + Big 3D Punch Button */}
          <div className="flex flex-col items-center text-center max-w-2xl w-full z-10 space-y-8 my-auto">
            
            {/* Big Pre-Launch Telemetry Checklist */}
            <div className="w-full rounded-3xl border-2 border-purple-500/40 bg-black/85 p-6 sm:p-8 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.9)] space-y-4 text-left">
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

            {/* Big Centered 3D ISRO Safety Flip-Cover Master Punch Button */}
            <div className="pt-2">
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

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* ── 2. STAGE: 3D LAUNCHPAD WITH IMMEDIATE 3.. 2.. 1.. LIFTOFF ── */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      {stage === "land" && (
        <div className="relative h-full w-full animate-fadeIn">
          <LaunchPadScene
            onLiftoffComplete={handleLiftoffComplete}
          />
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* ── 3. STAGE: 3D CYBER GLOBE & 360° ORBITAL TIMELINE ── */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      {stage === "orbit" && (
        <div className="relative h-full w-full animate-fadeIn">
          {/* 3D Cyber Globe in Center */}
          <CyberGlobe onReady={handleGlobeReady} />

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
