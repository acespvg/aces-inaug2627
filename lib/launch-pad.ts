import * as THREE from "three";

/**
 * The launchpad coordinate in the 3D scene space.
 * Calibrated against GLOBE_RADIUS = 100.
 */
export const LAUNCH_PAD = new THREE.Vector3(0, -145, 230);

/**
 * Creates the complete launch complex geometry:
 * - Launch pad platform deck with caution markings
 * - Support pillars & blast deflector base
 * - High-tech gantry launch tower with catwalks & service arm
 * - Warning beacon lights and ground floodlights
 * - Steam vent emitters
 */
export class LaunchPadRig {
  readonly group: THREE.Group;
  private beacons: THREE.PointLight[] = [];
  private floodLight: THREE.SpotLight | null = null;
  private steamParticles: THREE.Points | null = null;
  private smokeBlastMesh: THREE.Group | null = null;

  constructor() {
    this.group = new THREE.Group();
    this.group.position.copy(LAUNCH_PAD);
    this.buildPad();
    this.buildGantryTower();
    this.buildLighting();
    this.buildSteamVents();
  }

  private buildPad() {
    // Main hexagonal launch deck
    const deckGeo = new THREE.CylinderGeometry(14, 16, 3, 8);
    const deckMat = new THREE.MeshStandardMaterial({
      color: 0x1f172e,
      roughness: 0.7,
      metalness: 0.6,
    });
    const deck = new THREE.Mesh(deckGeo, deckMat);
    deck.position.set(0, -2, 0);
    this.group.add(deck);

    // Inner flame trench ring
    const trenchGeo = new THREE.RingGeometry(3.5, 7, 16);
    const trenchMat = new THREE.MeshBasicMaterial({
      color: 0x3b185f,
      side: THREE.DoubleSide,
    });
    const trench = new THREE.Mesh(trenchGeo, trenchMat);
    trench.rotation.x = -Math.PI / 2;
    trench.position.set(0, -0.4, 0);
    this.group.add(trench);

    // Blast deflector ramp
    const rampGeo = new THREE.ConeGeometry(5, 4, 4);
    const rampMat = new THREE.MeshStandardMaterial({
      color: 0x120a1f,
      roughness: 0.9,
    });
    const ramp = new THREE.Mesh(rampGeo, rampMat);
    ramp.position.set(0, -4, 0);
    this.group.add(ramp);

    // Circular ground grid perimeter ring
    const ringGeo = new THREE.RingGeometry(16, 17, 32);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.4,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(0, -0.3, 0);
    this.group.add(ring);
  }

  private buildGantryTower() {
    const towerGroup = new THREE.Group();
    towerGroup.position.set(-9, 0, 0);

    // Vertical structural columns
    const colGeo = new THREE.BoxGeometry(0.8, 32, 0.8);
    const colMat = new THREE.MeshStandardMaterial({
      color: 0x4c1d95,
      metalness: 0.7,
      roughness: 0.4,
    });

    const col1 = new THREE.Mesh(colGeo, colMat);
    col1.position.set(-2, 14, -2);
    const col2 = new THREE.Mesh(colGeo, colMat);
    col2.position.set(2, 14, -2);
    const col3 = new THREE.Mesh(colGeo, colMat);
    col3.position.set(2, 14, 2);
    const col4 = new THREE.Mesh(colGeo, colMat);
    col4.position.set(-2, 14, 2);

    towerGroup.add(col1, col2, col3, col4);

    // Cross-trusses / platforms
    for (let y = 4; y <= 28; y += 6) {
      const platGeo = new THREE.BoxGeometry(5.2, 0.6, 5.2);
      const platMat = new THREE.MeshStandardMaterial({
        color: 0x31135e,
        metalness: 0.8,
      });
      const plat = new THREE.Mesh(platGeo, platMat);
      plat.position.set(0, y, 0);
      towerGroup.add(plat);
    }

    // Retractable Umbilical / Service Swing Arm pointing to rocket
    const armGeo = new THREE.BoxGeometry(6, 1.2, 1.2);
    const armMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      metalness: 0.5,
    });
    const arm = new THREE.Mesh(armGeo, armMat);
    arm.position.set(4.5, 20, 0);
    towerGroup.add(arm);

    this.group.add(towerGroup);
  }

  private buildLighting() {
    // Red / Amber top warning beacon
    const beacon = new THREE.PointLight(0xff2244, 2.5, 45);
    beacon.position.set(-9, 31, 0);
    this.group.add(beacon);
    this.beacons.push(beacon);

    // Ground floodlights pointing up at rocket
    const spot = new THREE.SpotLight(0xc084fc, 8, 80, Math.PI / 4, 0.5);
    spot.position.set(12, 1, 10);
    spot.target.position.set(0, 10, 0);
    this.group.add(spot);
    this.group.add(spot.target);
    this.floodLight = spot;

    const spot2 = new THREE.SpotLight(0x38bdf8, 6, 80, Math.PI / 4, 0.5);
    spot2.position.set(-10, 1, 14);
    spot2.target.position.set(0, 10, 0);
    this.group.add(spot2);
    this.group.add(spot2.target);
  }

  private buildSteamVents() {
    // Steam particle cloud around base
    const count = 75;
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 3 + Math.random() * 6;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.random() * 4;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }

    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xd8b4fe,
      size: 1.6,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
    });

    this.steamParticles = new THREE.Points(geo, mat);
    this.group.add(this.steamParticles);
  }

  public update(time: number) {
    // Beacon blink
    if (this.beacons.length > 0) {
      const blink = Math.sin(time * 6) > 0.2 ? 2.5 : 0.2;
      this.beacons.forEach((b) => (b.intensity = blink));
    }

    // Steam particle drift
    if (this.steamParticles) {
      const posAttr = this.steamParticles.geometry.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < arr.length / 3; i++) {
        arr[i * 3 + 1] += 0.04;
        if (arr[i * 3 + 1] > 6) {
          arr[i * 3 + 1] = 0;
        }
      }
      posAttr.needsUpdate = true;
    }
  }

  public setVisible(visible: boolean) {
    this.group.visible = visible;
  }
}

/**
 * Creates a smooth 3D CatmullRom trajectory from the launchpad on land,
 * accelerating upwards through the atmosphere into deep cosmic space,
 * and descending onto Pune, India (`anchor`).
 */
export function makeApproachCurve(anchor: THREE.Vector3): THREE.CatmullRomCurve3 {
  // P0: On the launchpad
  const p0 = LAUNCH_PAD.clone();

  // P1: Vertical climb (straight up 70 units from pad)
  const p1 = LAUNCH_PAD.clone().add(new THREE.Vector3(0, 75, -20));

  // P2: Upper atmosphere exit / pitch-over into cosmic space
  const p2 = LAUNCH_PAD.clone().add(new THREE.Vector3(30, 190, -110));

  // P3: High orbital approach in outer space
  const p3 = anchor.clone().normalize().multiplyScalar(220).add(new THREE.Vector3(0, 60, 0));

  // P4: Pre-landing orbital descent above Pune
  const p4 = anchor.clone().normalize().multiplyScalar(135);

  // P5: Final landing / hover touchpoint at Pune (anchor)
  const p5 = anchor.clone().normalize().multiplyScalar(103);

  return new THREE.CatmullRomCurve3([p0, p1, p2, p3, p4, p5], false, "catmullrom", 0.5);
}