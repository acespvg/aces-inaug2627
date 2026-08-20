"use client";

import React from "react";

interface TimeWarpOverlayProps {
  targetYear: string;
}

export default function TimeWarpOverlay({ targetYear }: TimeWarpOverlayProps) {
  return (
    <div className="pointer-events-none fixed inset-0 z-40 flex flex-col items-center justify-center bg-black/35 backdrop-blur-[2px] animate-fadeIn select-none">
      {/* High-speed radial cosmic warp aura */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(168,85,247,0.15)_65%,rgba(6,2,16,0.75)_100%)]" />

      {/* Sleek Compact Time Travel HUD Card */}
      <div className="relative z-10 flex flex-col items-center rounded-2xl border border-cyan-400/60 bg-black/85 px-6 py-4 text-center shadow-[0_0_40px_rgba(6,182,212,0.4)] backdrop-blur-xl max-w-sm mx-4">
        {/* Top Status */}
        <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-950/60 px-3 py-0.5 text-[10px] font-mono tracking-wider text-cyan-300 mb-2">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-ping" />
          CHRONO-WARP ACTIVE
        </div>

        {/* Small, Clean Target Year */}
        <h3 className="text-lg sm:text-xl font-mono font-bold tracking-wider text-white drop-shadow-[0_0_15px_rgba(6,182,212,0.7)]">
          WARPING TO {targetYear}
        </h3>

        {/* Dynamic Progress Line */}
        <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-cyan-950 border border-cyan-500/30">
          <div className="h-full w-full bg-gradient-to-r from-cyan-400 via-purple-500 to-amber-400 animate-[pulseGlow_1s_ease-in-out_infinite]" />
        </div>
      </div>
    </div>
  );
}
