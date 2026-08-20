"use client";

import React, { useState, useEffect } from "react";
import { TIMELINE_STOPS } from "@/lib/timeline-data";
import { sound } from "@/lib/SoundEngine";

interface PlaybackControlsProps {
  currentStopIndex: number | null;
  isFinale: boolean;
  isPlaying: boolean;
  onPlayPause: () => void;
  onNextYear: () => void;
  onPrevYear: () => void;
  onJumpToYear: (index: number) => void;
  onSkipToFinale: () => void;
}

export default function PlaybackControls({
  currentStopIndex,
  isFinale,
  isPlaying,
  onPlayPause,
  onNextYear,
  onPrevYear,
  onJumpToYear,
  onSkipToFinale,
}: PlaybackControlsProps) {
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    setIsMuted(sound.getMuted());
  }, []);

  const handleToggleMute = () => {
    const muted = sound.toggleMute();
    setIsMuted(muted);
  };

  const activeIdx = isFinale ? TIMELINE_STOPS.length : currentStopIndex ?? 0;

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-4 z-40 flex flex-col items-center gap-3 px-4">
      {/* Year Pill Bar */}
      <div className="pointer-events-auto flex max-w-full items-center gap-1.5 overflow-x-auto rounded-full border border-purple-500/30 bg-black/75 px-3 py-1.5 backdrop-blur-xl shadow-xl">
        {TIMELINE_STOPS.map((stop, idx) => {
          const isActive = currentStopIndex === idx && !isFinale;
          const isPast = (currentStopIndex !== null && idx < currentStopIndex) || isFinale;

          return (
            <button
              key={idx}
              onClick={() => onJumpToYear(idx)}
              className={`group flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-mono transition-all duration-300 ${
                isActive
                  ? "bg-purple-600 font-bold text-white shadow-md shadow-purple-900/50 scale-105"
                  : isPast
                  ? "bg-purple-950/60 text-purple-300 hover:bg-purple-900/70"
                  : "text-purple-400/60 hover:text-purple-200"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isActive
                    ? "bg-white animate-pulse"
                    : isPast
                    ? "bg-purple-400"
                    : "bg-purple-600/40"
                }`}
              />
              <span className="hidden sm:inline">{stop.year}</span>
              <span className="sm:hidden">{stop.year.split("–")[0].slice(2)}</span>
            </button>
          );
        })}

        {/* 2026–27 Finale Pill */}
        <button
          onClick={onSkipToFinale}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-mono transition-all duration-300 ${
            isFinale
              ? "bg-gradient-to-r from-amber-500 to-purple-600 font-bold text-white shadow-lg shadow-amber-900/50 scale-105"
              : "border border-amber-400/40 bg-amber-950/40 text-amber-300 hover:bg-amber-900/60"
          }`}
        >
          <span className="h-2 w-2 rounded-full bg-amber-400 animate-ping" />
          <span>2026–27 ✨</span>
        </button>
      </div>

      {/* Control Action Buttons Bar */}
      <div className="pointer-events-auto flex items-center gap-3 rounded-full border border-purple-500/30 bg-black/80 px-4 py-2 backdrop-blur-xl shadow-2xl">
        {/* Previous Year */}
        <button
          onClick={onPrevYear}
          disabled={activeIdx === 0}
          title="Previous Year Orbit"
          className="flex h-8 w-8 items-center justify-center rounded-full text-purple-300 transition-colors hover:bg-purple-900/50 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent"
        >
          ⏮
        </button>

        {/* Play / Pause */}
        <button
          onClick={onPlayPause}
          title={isPlaying ? "Pause Orbit" : "Play Orbit"}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-purple-600 text-white shadow-lg shadow-purple-900/50 transition-transform hover:scale-110 active:scale-95"
        >
          {isPlaying ? "⏸" : "▶"}
        </button>

        {/* Next Year */}
        <button
          onClick={onNextYear}
          disabled={isFinale}
          title="Next Year 360° Orbit"
          className="flex h-8 w-8 items-center justify-center rounded-full text-purple-300 transition-colors hover:bg-purple-900/50 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent"
        >
          ⏭
        </button>

        <div className="h-4 w-px bg-purple-500/30 mx-1" />

        {/* Sound Toggle */}
        <button
          onClick={handleToggleMute}
          title={isMuted ? "Unmute Audio" : "Mute Audio"}
          className="flex h-8 w-8 items-center justify-center rounded-full text-purple-300 transition-colors hover:bg-purple-900/50 hover:text-white"
        >
          {isMuted ? "🔇" : "🔊"}
        </button>

        {/* Skip to Finale */}
        {!isFinale && (
          <button
            onClick={onSkipToFinale}
            className="flex items-center gap-1 rounded-full bg-purple-900/50 border border-purple-500/40 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-purple-200 hover:bg-purple-800 transition-colors"
          >
            <span>Skip to 2026–27</span>
            <span>⏩</span>
          </button>
        )}
      </div>
    </div>
  );
}
