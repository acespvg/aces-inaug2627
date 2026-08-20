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
      }, 2600);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#070312] select-none overflow-hidden animate-fadeIn">
      {/* ── Deep Cosmic Starlight Grid & Gradient Background ── */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(67,24,143,0.35)_0%,rgba(10,4,28,0.9)_60%,#040108_100%)]" />

      {/* Dynamic Luminous Energy Aura */}
      <div
        className={`pointer-events-none absolute rounded-full blur-[120px] transition-all duration-1000 ${
          phase === "old"
            ? "h-[650px] w-[650px] bg-gradient-to-tr from-purple-600/50 via-indigo-500/40 to-cyan-400/30"
            : "h-[800px] w-[800px] bg-gradient-to-tr from-amber-500/50 via-fuchsia-600/40 to-yellow-300/35 animate-pulse-glow"
        }`}
      />

      {/* ── BIG LOGO SHOWCASE CONTAINER (CENTERED) ── */}
      <div className="relative flex h-80 w-80 sm:h-96 sm:w-96 md:h-[480px] md:w-[480px] items-center justify-center">
        
        {/* Luminous High-Contrast Frosted Glass Halo / Pedestal (Prevents black-on-black blending) */}
        <div
          className={`absolute inset-4 sm:inset-6 rounded-full transition-all duration-1000 backdrop-blur-2xl ${
            phase === "new" || phase === "launch_ready" || phase === "crossfade"
              ? "bg-gradient-to-b from-white/20 via-amber-950/40 to-black/80 border-2 border-amber-400/60 shadow-[0_0_90px_rgba(251,191,36,0.6),inset_0_0_40px_rgba(255,255,255,0.25)] scale-105"
              : "bg-gradient-to-b from-white/15 via-purple-950/40 to-black/80 border-2 border-purple-400/50 shadow-[0_0_80px_rgba(168,85,247,0.5),inset_0_0_35px_rgba(255,255,255,0.2)] scale-100"
          }`}
        />

        {/* Holographic Glowing Orbit Ring */}
        <div
          className={`absolute inset-0 rounded-full border-4 border-dashed transition-all duration-1000 ${
            phase === "new" || phase === "launch_ready" || phase === "crossfade"
              ? "border-amber-400/80 shadow-[0_0_80px_rgba(251,191,36,0.7)] rotate-180 scale-110"
              : "border-purple-400/60 shadow-[0_0_60px_rgba(168,85,247,0.5)] rotate-0 scale-100"
          }`}
          style={{ animation: "orbitSpin 25s linear infinite" }}
        />

        {/* ═══════════════════════════════════════════════════════════════ */}
        {/* 1. BIG OLD / CLASSIC LOGO (2017–2026) ── */}
        {/* ═══════════════════════════════════════════════════════════════ */}
        <div
          className={`absolute inset-0 z-10 flex flex-col items-center justify-center p-6 transition-all duration-1000 transform ${
            phase === "old"
              ? "opacity-100 scale-100 filter-none"
              : "opacity-0 scale-75 blur-md pointer-events-none"
          }`}
        >
          {!oldLogoError ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src="/logos/aces-old.png"
              alt="Classic ACES Logo"
              onError={() => setOldLogoError(true)}
              className="h-72 w-72 sm:h-80 sm:w-80 md:h-[400px] md:w-[400px] object-contain drop-shadow-[0_0_45px_rgba(168,85,247,0.85)]"
            />
          ) : (
            /* Fallback Classic Emblem */
            <div className="flex h-72 w-72 sm:h-80 sm:w-80 md:h-96 md:w-96 flex-col items-center justify-center rounded-3xl border-4 border-purple-500/50 bg-gradient-to-b from-purple-950/80 to-[#060210] p-8 shadow-[0_0_70px_rgba(168,85,247,0.6)]">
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
        {/* 2. BIG NEW LOGO (2026–2027+) ── */}
        {/* ═══════════════════════════════════════════════════════════════ */}
        <div
          className={`absolute inset-0 z-10 flex flex-col items-center justify-center p-6 transition-all duration-1000 transform ${
            phase === "new" || phase === "launch_ready" || phase === "crossfade"
              ? "opacity-100 scale-100 filter-none"
              : "opacity-0 scale-125 blur-lg pointer-events-none"
          }`}
        >
          {!newLogoError ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src="/logos/aces-new.png"
              alt="New ACES 2026–27 Logo"
              onError={() => setNewLogoError(true)}
              className="h-72 w-72 sm:h-80 sm:w-80 md:h-[400px] md:w-[400px] object-contain drop-shadow-[0_0_60px_rgba(251,191,36,0.95)]"
            />
          ) : (
            /* Fallback New Emblem */
            <div className="relative flex h-72 w-72 sm:h-80 sm:w-80 md:h-96 md:w-96 flex-col items-center justify-center rounded-3xl border-4 border-amber-400/80 bg-gradient-to-b from-amber-950/90 via-purple-950/90 to-[#060210] p-8 shadow-[0_0_80px_rgba(251,191,36,0.8)]">
              <div className="text-6xl sm:text-7xl md:text-8xl">⚡</div>
              <span className="mt-3 text-4xl sm:text-5xl md:text-6xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-white to-amber-300 drop-shadow">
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
