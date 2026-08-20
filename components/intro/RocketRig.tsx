"use client";

import { forwardRef } from "react";
import { Group } from "three";
import Rocket from "@/components/Rocket";
import EngineFlame from "@/components/EngineFlame";

interface RocketRigProps {
  flameActive: boolean;
}

/**
 * NOTE: I don't have the source of your existing Rocket.tsx / EngineFlame.tsx,
 * so this assumes:
 *   - <Rocket /> renders the rocket.glb scene with no required props
 *   - <EngineFlame active={boolean} /> toggles the flame/particle effect
 *
 * If your actual prop names differ (e.g. EngineFlame takes `isFiring` instead
 * of `active`), just update the prop below to match. Also check your rocket
 * model's default orientation - if it points sideways or upside-down at
 * rest, adjust the inner group's rotation so "forward" lines up with the
 * direction of travel (the rig calls .lookAt() on this outer group each
 * frame, so the model's nose needs to point down its own local -Z or +Z,
 * whichever your GLB was exported with).
 */
const RocketRig = forwardRef<Group, RocketRigProps>(({ flameActive }, ref) => {
  return (
    <group ref={ref}>
      <group rotation={[0, Math.PI, 0]} scale={0.4}>
        <Rocket />
        <EngineFlame active={flameActive} />
      </group>
    </group>
  );
});
RocketRig.displayName = "RocketRig";
export default RocketRig;