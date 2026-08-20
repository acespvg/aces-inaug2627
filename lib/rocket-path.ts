import * as THREE from "three";

/**
 * Builds a closed-ish loop the rocket flies for one "year": it lifts off
 * from `anchor` (a point on the globe surface), arcs out into space, circles
 * the globe once, and comes back down to the same anchor point.
 *
 * `loopIndex` tilts the loop plane a bit each time so consecutive years
 * don't retrace an identical path — purely cosmetic variety.
 */
export function makeYearLoopCurve(
  anchor: THREE.Vector3,
  globeRadius: number,
  loopIndex: number
): THREE.CatmullRomCurve3 {
  const liftoffDir = anchor.clone().normalize();
  const loopRadius = globeRadius * 1.55; // react-globe.gl's radius is 100, so this loop sits well clear of the surface

  const tiltAxis = new THREE.Vector3(1, 0.3, 0).normalize();
  const tiltAngle = (loopIndex * 33 * Math.PI) / 180;
  const planeNormal = liftoffDir.clone().applyAxisAngle(tiltAxis, Math.PI / 2 + tiltAngle);

  const basisA = liftoffDir.clone();
  const basisB = new THREE.Vector3().crossVectors(planeNormal, basisA).normalize();

  const points: THREE.Vector3[] = [];

  points.push(anchor.clone());
  points.push(liftoffDir.clone().multiplyScalar(globeRadius * 1.2));

  const orbitSteps = 8;
  for (let i = 1; i <= orbitSteps; i++) {
    const angle = (i / orbitSteps) * Math.PI * 2; // full 360° revolve
    const p = basisA
      .clone()
      .multiplyScalar(Math.cos(angle))
      .add(basisB.clone().multiplyScalar(Math.sin(angle)))
      .multiplyScalar(loopRadius);
    points.push(p);
  }

  points.push(liftoffDir.clone().multiplyScalar(globeRadius * 1.2));
  points.push(anchor.clone());

  return new THREE.CatmullRomCurve3(points, false, "catmullrom", 0.5);
}