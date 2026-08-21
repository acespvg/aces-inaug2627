"use client";

import React, { useEffect, useState } from "react";
import { OFFICIAL_WEBSITE_URL } from "@/lib/timeline-data";

export type LogoPhase = "old" | "crossfade" | "new" | "launch_ready";

interface LogoRevealProps {
  phase: LogoPhase;
}

export default function LogoReveal({ phase }: LogoRevealProps) {
  const [oldLogoError, setOldLogoError] = useState(false);
  const [newLogoError, setNewLogoError] = useState(false);

  // Automatically navigate directly to official website after new logo is unveiled
  useEffect(() => {
    if (phase === "new" || phase === "launch_ready") {
      const timer = setTimeout(() => {
        window.location.href = OFFICIAL_WEBSITE_URL;
      }, 3200);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black select-none overflow-hidden animate-fadeIn">
      
      {/* ── Pure Deep Pitch-Black Cosmic Space Void Background with CyberGlobe Colors ── */}
      <div className="absolute inset-0 bg-black" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,7,100,0.35)_0%,rgba(6,2,16,0.85)_50%,#000000_100%)]" />

      {/* Cybernetic Starfield Ambient Nebula Glow */}
      <div
        className={`pointer-events-none absolute rounded-full blur-[140px] transition-all duration-1000 ${
          phase === "old"
            ? "h-[600px] w-[600px] bg-gradient-to-tr from-purple-900/40 via-indigo-950/30 to-cyan-950/20"
            : "h-[750px] w-[750px] bg-gradient-to-tr from-purple-900/50 via-amber-950/40 to-cyan-900/30 animate-pulse-glow"
        }`}
      />

      {/* ── BIG LOGO SHOWCASE CONTAINER (CENTERED ON PURE BLACK) ── */}
      <div className="relative flex h-80 w-80 sm:h-96 sm:w-96 md:h-[500px] md:w-[500px] items-center justify-center">
        
        {/* Holographic Glowing Orbit Rings (CyberGlobe styling) */}
        <div
          className={`absolute inset-2 sm:inset-4 rounded-full border-2 border-dashed transition-all duration-1000 pointer-events-none ${
            phase === "new" || phase === "launch_ready" || phase === "crossfade"
              ? "border-amber-400/60 shadow-[0_0_60px_rgba(251,191,36,0.5)] rotate-180 scale-105"
              : "border-purple-500/50 shadow-[0_0_50px_rgba(168,85,247,0.4)] rotate-0 scale-100"
          }`}
          style={{ animation: "orbitSpin 25s linear infinite" }}
        />
        <div
          className={`absolute inset-8 sm:inset-10 rounded-full border border-dotted transition-all duration-1000 pointer-events-none ${
            phase === "new" || phase === "launch_ready" || phase === "crossfade"
              ? "border-cyan-400/40"
              : "border-purple-400/30"
          }`}
          style={{ animation: "orbitSpin 15s linear infinite reverse" }}
        />

        {/* ═══════════════════════════════════════════════════════════════ */}
        {/* 1. BIG OLD / CLASSIC LOGO (2017–2026) ── */}
        {/* ═══════════════════════════════════════════════════════════════ */}
        <div
          className={`absolute inset-0 z-10 flex flex-col items-center justify-center p-4 transition-all duration-1000 transform ${
            phase === "old"
              ? "opacity-100 scale-100 filter-none"
              : "opacity-0 scale-75 blur-md pointer-events-none"
          }`}
        >
          {!oldLogoError ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src="/logos/aces-white.jpeg?v=10"
              alt="Classic ACES Logo"
              onError={() => setOldLogoError(true)}
              className="h-72 w-72 sm:h-84 sm:w-84 md:h-[440px] md:w-[440px] object-contain drop-shadow-[0_0_50px_rgba(168,85,247,0.95)]"
            />
          ) : (
            /* Fallback Classic Emblem */
            <div className="flex h-72 w-72 sm:h-80 sm:w-80 md:h-96 md:w-96 flex-col items-center justify-center rounded-3xl border-2 border-purple-500/60 bg-black/90 p-8 shadow-[0_0_70px_rgba(168,85,247,0.6)]">
              <span className="text-6xl sm:text-7xl md:text-8xl">🚀</span>
              <span className="mt-4 text-3xl sm:text-4xl md:text-5xl font-black tracking-widest text-white drop-shadow">
                ACES
              </span>
              <span className="mt-2 text-xs sm:text-sm font-mono text-purple-300 tracking-wider">
                PVG COET · EST. 2017
              </span>
            </div>
          )}
        </div>

        {/* ═══════════════════════════════════════════════════════════════ */}
        {/* 2. BIG NEW WHITE LOGO (2026–2027+) ── */}
        {/* ═══════════════════════════════════════════════════════════════ */}
        <div
          className={`absolute inset-0 z-10 flex flex-col items-center justify-center p-4 transition-all duration-1000 transform ${
            phase === "new" || phase === "launch_ready" || phase === "crossfade"
              ? "opacity-100 scale-100 filter-none"
              : "opacity-0 scale-125 blur-lg pointer-events-none"
          }`}
        >
          {!newLogoError ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src="/logos/aces-new-white.png?v=10"
              alt="New ACES 2026–27 Logo"
              onError={() => setNewLogoError(true)}
              className="h-72 w-72 sm:h-84 sm:w-84 md:h-[440px] md:w-[440px] object-contain drop-shadow-[0_0_60px_rgba(255,255,255,1)]"
            />
          ) : (

            /* Fallback New Emblem */
            <div className="relative flex h-72 w-72 sm:h-80 sm:w-80 md:h-96 md:w-96 flex-col items-center justify-center rounded-3xl border-2 border-amber-400/80 bg-black/90 p-8 shadow-[0_0_80px_rgba(251,191,36,0.8)]">
              <div className="text-6xl sm:text-7xl md:text-8xl">⚡</div>
              <span className="mt-3 text-4xl sm:text-5xl md:text-6xl font-black tracking-widest text-white drop-shadow">
                ACES
              </span>
              <span className="mt-2 text-sm sm:text-base font-mono font-bold text-amber-300 tracking-widest">
                2026 · 2027
              </span>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
