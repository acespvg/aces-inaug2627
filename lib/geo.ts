import * as THREE from "three";

/**
 * Converts latitude/longitude (degrees) to a point on a sphere of the given
 * radius, centered at the origin. Standard equirectangular -> 3D mapping.
 */
export function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

// Pune, India — every year's launch/landing point.
export const ACES_HOME_LAT = 18.5204;
export const ACES_HOME_LNG = 73.8567;