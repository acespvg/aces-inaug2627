"use client";

import { forwardRef, useMemo } from "react";
import * as THREE from "three";
import { latLngToVector3, ACES_HOME_LAT, ACES_HOME_LNG } from "@/lib/geo";

const RADIUS = 4;

interface GlobeProps {
  markerActive: boolean;
}

/**
 * Wireframe sphere + a single glowing marker at Pune, styled to match the
 * dark-purple network-globe look from the reference video. Swap the two
 * meshBasicMaterial colors below if you want to match your exact palette
 * from globals.css instead of these hardcoded hexes.
 */
const Globe = forwardRef<THREE.Group, GlobeProps>(({ markerActive }, ref) => {
  const marker = useMemo(
    () => latLngToVector3(ACES_HOME_LAT, ACES_HOME_LNG, RADIUS + 0.02),
    []
  );

  return (
    <group ref={ref}>
      {/* Wireframe shell */}
      <mesh>
        <sphereGeometry args={[RADIUS, 48, 48]} />
        <meshBasicMaterial color="#6d28d9" wireframe transparent opacity={0.18} />
      </mesh>

      {/* Solid inner sphere so the wireframe doesn't look hollow */}
      <mesh>
        <sphereGeometry args={[RADIUS - 0.05, 32, 32]} />
        <meshBasicMaterial color="#0a0614" transparent opacity={0.9} />
      </mesh>

      {/* Pune marker — pulses while the rocket is showcasing that year */}
      <mesh position={marker}>
        <sphereGeometry args={[markerActive ? 0.11 : 0.06, 12, 12]} />
        <meshBasicMaterial color={markerActive ? "#e9d5ff" : "#c084fc"} />
      </mesh>
    </group>
  );
});
Globe.displayName = "Globe";
export default Globe;