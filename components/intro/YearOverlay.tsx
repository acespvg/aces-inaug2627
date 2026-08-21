"use client";

import React, { useState } from "react";
import { TimelineStop } from "@/lib/timeline-data";

interface YearOverlayProps {
  stop: TimelineStop;
  currentIndex: number;
  totalStops: number;
}

export default function YearOverlay({
  stop,
  currentIndex,
  totalStops,
}: YearOverlayProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  const accentColor = stop.accentColor || "#06b6d4";
  const mainPhoto = stop.photos[0];

  return (
    <>
      {/* ── Top Status Banner ── */}
      <div className="pointer-events-none fixed top-4 inset-x-0 z-30 flex items-center justify-between px-6 md:px-12">
        <div className="pointer-events-auto flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-xl border-2 bg-black/85 font-mono text-base font-black text-cyan-300 backdrop-blur-md shadow-lg"
            style={{ borderColor: `${accentColor}90`, boxShadow: `0 0 20px ${accentColor}50` }}
          >
            {String(currentIndex + 1).padStart(2, "0")}
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.25em] text-cyan-400 font-mono flex items-center gap-1.5 font-bold">
              <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
              ORBITAL TRANSMISSION · PVG COET
            </p>
            <h3 className="text-sm font-mono uppercase tracking-wider text-purple-200 font-bold">
              ACES ARCHIVE // YEAR {stop.year}
            </h3>
          </div>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <span className="rounded-lg border border-cyan-500/40 bg-black/75 px-3.5 py-1.5 text-xs font-mono text-cyan-300 backdrop-blur-md font-bold">
            LOC: 18.5204° N, 73.8567° E
          </span>
        </div>
      </div>

      {/* ═════════════════════════════════════════════════════════════════ */}
      {/* ── LEFT BOX: Big Clear Photo Showcase (Left of Globe) ── */}
      {/* ═════════════════════════════════════════════════════════════════ */}
      <div className="pointer-events-none fixed left-4 sm:left-6 md:left-10 top-1/2 -translate-y-1/2 z-20 w-full max-w-[360px] sm:max-w-[440px] md:max-w-[520px] lg:max-w-[580px]">
        <div
          className="pointer-events-auto relative overflow-hidden rounded-3xl border-2 bg-black/90 p-4 sm:p-5 backdrop-blur-2xl shadow-2xl transition-all duration-500"
          style={{
            borderColor: `${accentColor}80`,
            boxShadow: `0 25px 60px -10px rgba(0,0,0,0.95), 0 0 45px ${accentColor}45`,
          }}
        >
          {/* Header of Photo Box */}
          <div className="mb-3 flex items-center justify-between border-b border-cyan-500/30 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm font-mono text-cyan-300 font-black uppercase tracking-wider">
                VISUAL ARCHIVE
              </span>
              <span className="rounded bg-cyan-950/90 border border-cyan-500/40 px-2.5 py-0.5 text-[10px] font-mono text-cyan-200 font-black">
                FULL DIMENSION LOG
              </span>
            </div>
            <span className="text-sm font-mono text-purple-300 font-black">
              {stop.year}
            </span>
          </div>

          {/* Big Photo Container with Full Visibility (No cropping) */}
          <div
            onClick={() => setSelectedPhoto(mainPhoto)}
            className="group relative h-72 sm:h-96 md:h-[440px] lg:h-[480px] w-full overflow-hidden rounded-2xl border-2 border-cyan-500/40 bg-black shadow-2xl cursor-pointer transition-all duration-300 hover:scale-[1.01] hover:border-cyan-300 hover:shadow-[0_0_40px_rgba(6,182,212,0.85)]"
          >
            {/* Subtle Blurred Background glow matching the photo */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={mainPhoto}
              alt=""
              loading="eager"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover blur-xl opacity-35 scale-110 pointer-events-none"
            />

            {/* Clear, Uncropped, Full-Dimension Foreground Photo */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={mainPhoto}
              alt={`${stop.year} milestone photo`}
              loading="eager"
              decoding="async"
              className="relative z-10 h-full w-full object-contain transition-transform duration-500 group-hover:scale-102"
            />

            {/* Hover Expand Overlay */}
            <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4">
              <span className="text-xs sm:text-sm font-mono text-cyan-200 flex items-center gap-1.5 font-black bg-black/60 px-3 py-1.5 rounded-lg border border-cyan-400/50 backdrop-blur-md">
                🔍 CLICK FOR FULLSCREEN 4K VIEW
              </span>
              <span className="text-xs font-mono text-purple-300 font-bold bg-black/60 px-2.5 py-1.5 rounded-lg border border-purple-400/40">
                PVG COET
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ═════════════════════════════════════════════════════════════════ */}
      {/* ── RIGHT BOX: Large Readable UFO Terminal Message (Right of Globe) ── */}
      {/* ═════════════════════════════════════════════════════════════════ */}
      <div className="pointer-events-none fixed right-4 sm:right-6 md:right-10 top-1/2 -translate-y-1/2 z-20 w-full max-w-[360px] sm:max-w-[440px] md:max-w-[500px] lg:max-w-[540px]">
        <div
          className="pointer-events-auto relative overflow-hidden rounded-3xl border-2 bg-black/90 p-5 sm:p-7 backdrop-blur-2xl shadow-2xl transition-all duration-500"
          style={{
            borderColor: `${accentColor}70`,
            boxShadow: `0 25px 60px -10px rgba(0,0,0,0.95), 0 0 45px ${accentColor}40`,
          }}
        >
          {/* Top Glowing Transmission Header */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-cyan-500/30 pb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-xs sm:text-sm font-mono font-black uppercase tracking-widest text-emerald-300">
                [DECRYPTED TRANSMISSION]
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span
                className="rounded-lg px-3 py-1 text-xs sm:text-sm font-mono font-black tracking-wider text-black shadow-md"
                style={{ backgroundColor: accentColor }}
              >
                YEAR: {stop.year}
              </span>
            </div>
          </div>

          {/* Main Terminal Message with Large Readable Typography */}
          <div className="space-y-4 font-mono">
            {/* Large Bold Headline */}
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-white flex items-start gap-2 leading-snug">
              <span className="text-cyan-400 font-black">&gt;&gt;</span>
              <span className="bg-gradient-to-r from-white via-cyan-100 to-purple-200 bg-clip-text text-transparent">
                {stop.headline}
              </span>
            </h2>

            {/* Description in Large, Clear Text */}
            <div className="relative rounded-2xl border border-cyan-500/30 bg-cyan-950/35 p-4 text-sm sm:text-base leading-relaxed text-cyan-50 font-medium shadow-inner">
              <p>{stop.description}</p>
            </div>

            {/* Key Achievements Bullet points */}
            {stop.achievements && stop.achievements.length > 0 && (
              <div className="pt-2.5 space-y-2 border-t border-cyan-500/25">
                <p className="text-xs sm:text-sm uppercase tracking-wider text-cyan-400 font-black">
                  MISSION LOG HIGHLIGHTS:
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {stop.achievements.map((ach, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-purple-100 font-medium"
                    >
                      <span
                        className="h-2 w-2 rounded-full shrink-0"
                        style={{ backgroundColor: accentColor }}
                      />
                      <span>{ach}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tags */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              {stop.tags?.map((tag, idx) => (
                <span
                  key={idx}
                  className="rounded-md border border-cyan-500/40 bg-black/60 px-2.5 py-1 text-xs text-cyan-300 font-mono font-bold"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom Timeline Counter */}
          <div className="mt-5 pt-3 border-t border-cyan-500/25 flex items-center justify-between text-xs font-mono text-cyan-400/80 font-bold">
            <span>SECTOR {currentIndex + 1} OF {totalStops}</span>
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              360° TIME TRAVEL ACTIVE
            </span>
          </div>
        </div>
      </div>

      {/* Fullscreen Photo Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 sm:p-8 backdrop-blur-lg"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-w-6xl max-h-[90vh] overflow-hidden rounded-3xl border-2 border-cyan-400/70 bg-[#060210] shadow-[0_0_80px_rgba(6,182,212,0.6)] p-3 flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/80 text-cyan-300 hover:bg-cyan-900 transition-colors font-mono font-black text-lg border border-cyan-400/40"
            >
              ✕
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={selectedPhoto}
              alt="Expanded view"
              className="h-full w-full max-h-[82vh] object-contain rounded-2xl"
            />
            <div className="p-3 text-center text-xs sm:text-sm font-mono text-cyan-300 font-bold">
              [DECRYPTED PHOTO ARCHIVE // PVG COET {stop.year}]
            </div>
          </div>
        </div>
      )}
    </>
  );
}
