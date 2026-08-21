import * as THREE from "three";

/**
 * Customizes the Ariane 5 rocket model with:
 * 1. Bold Aerodynamic Crimson Red Side Panels / Twin Boosters (#dc2626)
 * 2. Pure Aerospace White Center Fuselage
 * 3. 360-Degree Multi-Angle High-Visibility Black ACES Emblems on Fuselage
 */
export function customizeRocketModel(model: THREE.Object3D): THREE.Object3D {
  const textureLoader = new THREE.TextureLoader();
  const logoTexture = textureLoader.load("/ACES_LOGO.png");
  logoTexture.colorSpace = THREE.SRGBColorSpace;

  model.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      const mesh = child as THREE.Mesh;
      mesh.castShadow = true;
      mesh.receiveShadow = true;

      const geo = mesh.geometry;
      const pos = geo.attributes.position;
      if (pos) {
        const count = pos.count;
        const colors = new Float32Array(count * 3);

        for (let i = 0; i < count; i++) {
          const x = pos.getX(i);
          const y = pos.getY(i);

          if (Math.abs(x) > 1.75) {
            // Dynamic Aerospace Crimson Red Side Panels & Twin Boosters
            colors[i * 3] = 0.88;
            colors[i * 3 + 1] = 0.12;
            colors[i * 3 + 2] = 0.14;
          } else if (y > 32.5) {
            // Aerodynamic Red Nose Cone Apex
            colors[i * 3] = 0.88;
            colors[i * 3 + 1] = 0.12;
            colors[i * 3 + 2] = 0.14;
          } else if (y < 1.0) {
            // Titanium Gunmetal Nozzles
            colors[i * 3] = 0.22;
            colors[i * 3 + 1] = 0.22;
            colors[i * 3 + 2] = 0.25;
          } else {
            // Crisp Aerospace White Main Fuselage
            colors[i * 3] = 0.98;
            colors[i * 3 + 1] = 0.98;
            colors[i * 3 + 2] = 1.00;
          }
        }

        geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
        mesh.material = new THREE.MeshStandardMaterial({
          vertexColors: true,
          roughness: 0.28,
          metalness: 0.32,
        });
      }
    }
  });

  // ── 360° Multi-Angle High-Visibility Black ACES Emblem Decals ──
  // Placed on all 4 quadrants of the rocket fuselage so it is visible from every camera angle
  const decalGeo = new THREE.PlaneGeometry(2.8, 2.8);
  const decalMat = new THREE.MeshBasicMaterial({
    map: logoTexture,
    transparent: true,
    opacity: 0.98,
    side: THREE.DoubleSide,
    depthTest: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -4,
    polygonOffsetUnits: -4,
  });

  // 1. Front Decal (+Z)
  const frontDecal = new THREE.Mesh(decalGeo, decalMat);
  frontDecal.position.set(0, 19.5, 2.05);
  model.add(frontDecal);

  // 2. Back Decal (-Z)
  const backDecal = new THREE.Mesh(decalGeo, decalMat);
  backDecal.position.set(0, 19.5, -2.05);
  backDecal.rotation.y = Math.PI;
  model.add(backDecal);

  // 3. Right Decal (+X)
  const rightDecal = new THREE.Mesh(decalGeo, decalMat);
  rightDecal.position.set(2.05, 19.5, 0);
  rightDecal.rotation.y = Math.PI / 2;
  model.add(rightDecal);

  // 4. Left Decal (-X)
  const leftDecal = new THREE.Mesh(decalGeo, decalMat);
  leftDecal.position.set(-2.05, 19.5, 0);
  leftDecal.rotation.y = -Math.PI / 2;
  model.add(leftDecal);

  return model;
}
