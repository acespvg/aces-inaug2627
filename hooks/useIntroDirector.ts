"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { TIMELINE_STOPS } from "@/lib/timeline-data";
import { makeYearLoopCurve } from "@/lib/rocket-path";
import type { RocketController } from "@/components/intro/RocketController";
import type { GlobeApi } from "@/components/intro/CyberGlobe";
import { ACES_HOME } from "@/components/intro/CyberGlobe";
import { sound } from "@/lib/SoundEngine";
import type { LogoPhase } from "@/components/intro/LogoReveal";

const GLOBE_RADIUS = 100;
const LOOP_DURATION = 2.8; // Duration for full 360° globe revolution
const SHOWCASE_HOLD = 3.5; // Time spent on each year's milestone card

export interface IntroDirectorState {
  stage: "orbit_entry" | "year_showcase" | "year_revolve" | "finale";
  activeStop: number | null;
  revolvingTargetIndex: number | null;
  logoPhase: LogoPhase | null;
  isPlaying: boolean;
  isFinale: boolean;
}

interface DirectorArgs {
  globeApi: GlobeApi | null;
  rocket: RocketController | null;
  active: boolean;
}

export function useIntroDirector({
  globeApi,
  rocket,
  active,
}: DirectorArgs) {
  const [state, setState] = useState<IntroDirectorState>({
    stage: "orbit_entry",
    activeStop: null,
    revolvingTargetIndex: null,
    logoPhase: null,
    isPlaying: false,
    isFinale: false,
  });


  const masterTimeline = useRef<gsap.core.Timeline | null>(null);
  const currentLngRef = useRef(ACES_HOME.lng);
  const anchorRef = useRef<any>(null);
  const startedRef = useRef(false);

  /**
   * Final 2026–27 Inauguration sequence with Logo Reveal & Website Launch
   */
  const playFinale = useCallback(() => {
    if (!globeApi || !rocket) return;

    masterTimeline.current?.kill();
    const tl = gsap.timeline();
    masterTimeline.current = tl;

    setState((prev) => ({
      ...prev,
      stage: "finale",
      activeStop: null,
      logoPhase: "old",
      isFinale: true,
      isPlaying: true,
    }));

    sound.stopRocketRumble();
    rocket.setVisible(false);

    globeApi.pointOfView({ lat: ACES_HOME.lat, lng: ACES_HOME.lng, altitude: 2.5 }, 1000);

    // Phase 1: Classic Logo
    tl.to({}, { duration: 2.2 });

    // Phase 2: Crossfade / Energy Transition
    tl.call(() => {
      sound.playOrbitWhoosh();
      setState((prev) => ({ ...prev, logoPhase: "crossfade" }));
    });
    tl.to({}, { duration: 1.2 });

    // Phase 3: New 2026-27 Logo Unveiled
    tl.call(() => {
      sound.playFinaleFanfare();
      setState((prev) => ({ ...prev, logoPhase: "new" }));
    });
    tl.to({}, { duration: 1.5 });

    // Phase 4: Ready for Website Launch
    tl.call(() => {
      setState((prev) => ({ ...prev, logoPhase: "launch_ready" }));
    });
  }, [globeApi, rocket]);

  /**
   * Runs the 360° orbital revolution and showcase for a given year index
   */
  const playYearStop = useCallback(
    (index: number, animateOrbit = true) => {
      if (!globeApi || !rocket) return;

      masterTimeline.current?.kill();
      const tl = gsap.timeline();
      masterTimeline.current = tl;

      if (!anchorRef.current) {
        anchorRef.current = globeApi.getCoords(ACES_HOME.lat, ACES_HOME.lng, 0.02);
      }
      const anchor = anchorRef.current;

      setState((prev) => ({
        ...prev,
        stage: animateOrbit ? "year_revolve" : "year_showcase",
        activeStop: animateOrbit ? null : index,
        revolvingTargetIndex: animateOrbit ? index : null,
        logoPhase: null,
        isFinale: false,
        isPlaying: true,
      }));

      if (animateOrbit) {
        sound.playTimeTravelWarp();
        sound.startRocketRumble(0.65);

        const curve = makeYearLoopCurve(anchor, GLOBE_RADIUS, index);
        const progress = { t: 0 };
        const startLng = currentLngRef.current;
        const targetLng = startLng + 360; // Exact 360-degree revolution!
        const camObj = { lng: startLng };

        rocket.setVisible(true);
        rocket.setFlame(true, 1.0);

        tl.to(
          progress,
          {
            t: 1,
            duration: LOOP_DURATION,
            ease: "power1.inOut",
            onUpdate: () => {
              const p = curve.getPointAt(progress.t);
              rocket.setPosition(p);
              const lookTarget = curve.getPointAt(Math.min(progress.t + 0.02, 1));
              rocket.lookAlong(lookTarget);
            },
            onComplete: () => {
              rocket.setFlame(false);
              sound.stopRocketRumble();
            },
          },
          0
        );

        // 360° Camera Sweep around the globe
        tl.to(
          camObj,
          {
            lng: targetLng,
            duration: LOOP_DURATION,
            ease: "power1.inOut",
            onUpdate: () => {
              globeApi.pointOfView(
                { lat: ACES_HOME.lat - 6, lng: camObj.lng, altitude: 2.2 },
                0
              );
            },
            onComplete: () => {
              currentLngRef.current = targetLng;
            },
          },
          0
        );
      }

      // Settle camera onto Pune & display milestone card
      tl.call(() => {
        sound.playYearArrivalChime();
        globeApi.pointOfView(
          { lat: ACES_HOME.lat - 3, lng: ACES_HOME.lng, altitude: 1.65 },
          600
        );
        setState((prev) => ({
          ...prev,
          stage: "year_showcase",
          activeStop: index,
          revolvingTargetIndex: null,
        }));
      });


      // Showcase hold duration then auto-advance to next stop or finale
      tl.to({}, { duration: SHOWCASE_HOLD });

      tl.call(() => {
        if (index + 1 < TIMELINE_STOPS.length) {
          playYearStop(index + 1, true);
        } else {
          playFinale();
        }
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [globeApi, rocket, playFinale]
  );

  // Initialize and start the orbital timeline once active
  useEffect(() => {
    if (!active || !globeApi || !rocket || startedRef.current) return;
    startedRef.current = true;

    globeApi.setAutoRotate(false);
    const anchor = globeApi.getCoords(ACES_HOME.lat, ACES_HOME.lng, 0.02);
    anchorRef.current = anchor;

    rocket.setVisible(true);
    rocket.setPosition(anchor);
    rocket.setFlame(false);

    setState((prev) => ({
      ...prev,
      stage: "orbit_entry",
      activeStop: null,
      revolvingTargetIndex: null,
      isPlaying: true,
    }));

    // Start in wide high orbit showing the glowing globe initializing
    globeApi.pointOfView({ lat: 25, lng: 40, altitude: 2.8 }, 0);

    // Smoothly zoom in to Pune over 1.8 seconds
    const povTimer = setTimeout(() => {
      globeApi.pointOfView({ lat: ACES_HOME.lat - 3, lng: ACES_HOME.lng, altitude: 1.65 }, 1600);
    }, 500);

    // After globe initialization and Pune lock: play chime and display 2017-18
    const stopTimer = setTimeout(() => {
      sound.playYearArrivalChime();
      playYearStop(0, false);
    }, 2200);

    return () => {
      clearTimeout(povTimer);
      clearTimeout(stopTimer);
    };
  }, [active, globeApi, rocket, playYearStop]);



  // Controls
  const togglePlayPause = () => {
    if (!masterTimeline.current) return;
    if (state.isPlaying) {
      masterTimeline.current.pause();
      sound.stopRocketRumble();
      setState((prev) => ({ ...prev, isPlaying: false }));
    } else {
      masterTimeline.current.resume();
      setState((prev) => ({ ...prev, isPlaying: true }));
    }
  };

  const nextYear = () => {
    const nextIdx = (state.activeStop ?? -1) + 1;
    if (nextIdx < TIMELINE_STOPS.length) {
      playYearStop(nextIdx, true);
    } else {
      playFinale();
    }
  };

  const prevYear = () => {
    const prevIdx = (state.activeStop ?? 1) - 1;
    if (prevIdx >= 0) {
      playYearStop(prevIdx, false);
    }
  };

  const jumpToYear = (index: number) => {
    playYearStop(index, false);
  };

  const skipToFinale = () => {
    playFinale();
  };

  return {
    state,
    togglePlayPause,
    nextYear,
    prevYear,
    jumpToYear,
    skipToFinale,
  };
}