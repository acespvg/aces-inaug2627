import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import gsap from "gsap";
import { customizeRocketModel } from "@/lib/rocket-customizer";

/**
 * Advanced Rocket Controller for the 3D Space/Orbit stage.
 * Calibrated precisely for GLOBE_RADIUS = 100.
 */
export class RocketController {
  readonly group: THREE.Group;
  private modelGroup: THREE.Group;
  private flameGroup: THREE.Group;
  private innerFlame: THREE.Mesh;
  private outerFlame: THREE.Mesh;
  private flameLight: THREE.PointLight;
  private flameTween: gsap.core.Tween | null = null;
  private exhaustParticles: THREE.Points | null = null;
  private loaded = false;
  private isFiring = false;

  constructor() {
    this.group = new THREE.Group();
    this.group.visible = false;

    this.modelGroup = new THREE.Group();
    this.group.add(this.modelGroup);

    // ── Flame & Particles ──
    this.flameGroup = new THREE.Group();
    this.flameGroup.position.set(0, -2.5, 0);

    // Inner white-hot core
    const innerGeo = new THREE.ConeGeometry(0.2, 1.5, 16);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
    });
    this.innerFlame = new THREE.Mesh(innerGeo, innerMat);
    this.innerFlame.rotation.x = Math.PI;
    this.flameGroup.add(this.innerFlame);

    // Outer plasma flame
    const outerGeo = new THREE.ConeGeometry(0.45, 2.4, 16);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0xff7700,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
    });
    this.outerFlame = new THREE.Mesh(outerGeo, outerMat);
    this.outerFlame.rotation.x = Math.PI;
    this.flameGroup.add(this.outerFlame);

    // Dynamic fire point light
    this.flameLight = new THREE.PointLight(0xffaa00, 0, 25);
    this.flameLight.position.set(0, -1.0, 0);
    this.flameGroup.add(this.flameLight);

    this.group.add(this.flameGroup);

    this.initExhaustParticles();
  }

  private initExhaustParticles() {
    const count = 35;
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 0.5;
      positions[i * 3 + 1] = -2.5 - Math.random() * 3.0;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 0.5;
    }

    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xffbb44,
      size: 0.8,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
    });

    this.exhaustParticles = new THREE.Points(geo, mat);
    this.group.add(this.exhaustParticles);
  }

  async load(url: string) {
    let model: THREE.Object3D;
    if (url.endsWith(".obj")) {
      const { OBJLoader } = await import("three/examples/jsm/loaders/OBJLoader.js");
      const loader = new OBJLoader();
      model = await loader.loadAsync(url);
      customizeRocketModel(model);
    } else {
      const loader = new GLTFLoader();
      const gltf = await loader.loadAsync(url);
      model = gltf.scene;
    }

    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z);

    // Target height: 4.2 units (proportional to globe radius 100)
    const scaleFactor = 4.2 / maxDim;
    model.scale.setScalar(scaleFactor);
    model.position.set(-center.x * scaleFactor, -center.y * scaleFactor, -center.z * scaleFactor);

    this.modelGroup.add(model);
    this.loaded = true;
  }


  isLoaded() {
    return this.loaded;
  }

  setPosition(v: THREE.Vector3) {
    this.group.position.copy(v);
  }

  lookAlong(targetPos: THREE.Vector3) {
    const dir = targetPos.clone().sub(this.group.position).normalize();
    if (dir.lengthSq() < 0.0001) return;
    this.group.lookAt(targetPos);
  }

  setVisible(v: boolean) {
    this.group.visible = v;
  }

  setFlame(active: boolean, intensity = 1.0) {
    this.isFiring = active;
    const innerMat = this.innerFlame.material as THREE.MeshBasicMaterial;
    const outerMat = this.outerFlame.material as THREE.MeshBasicMaterial;
    const particleMat = this.exhaustParticles?.material as THREE.PointsMaterial;

    this.flameTween?.kill();

    if (active) {
      innerMat.opacity = 0.95 * intensity;
      outerMat.opacity = 0.85 * intensity;
      if (particleMat) particleMat.opacity = 0.7 * intensity;
      this.flameLight.intensity = 6 * intensity;

      this.flameTween = gsap.to(
        [this.innerFlame.scale, this.outerFlame.scale],
        {
          y: 1.35 * intensity,
          x: 0.9,
          z: 0.9,
          duration: 0.06,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        }
      );
    } else {
      innerMat.opacity = 0;
      outerMat.opacity = 0;
      if (particleMat) particleMat.opacity = 0;
      this.flameLight.intensity = 0;
      this.innerFlame.scale.set(1, 1, 1);
      this.outerFlame.scale.set(1, 1, 1);
    }
  }

  update(time: number) {
    if (!this.isFiring || !this.exhaustParticles) return;

    const posAttr = this.exhaustParticles.geometry.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    for (let i = 0; i < arr.length / 3; i++) {
      arr[i * 3 + 1] -= 0.12;
      if (arr[i * 3 + 1] < -5.0) {
        arr[i * 3] = (Math.random() - 0.5) * 0.5;
        arr[i * 3 + 1] = -2.5;
        arr[i * 3 + 2] = (Math.random() - 0.5) * 0.5;
      }
    }
    posAttr.needsUpdate = true;
  }

  dispose() {
    this.flameTween?.kill();
    this.group.clear();
  }
}
