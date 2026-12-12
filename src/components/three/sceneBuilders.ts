import * as THREE from 'three';
import {
  createContactShadowTexture,
  createDarkMarbleTextures,
  createPerfumeLabelTexture,
  createSerumLabelTexture,
  createTravertineTextures,
} from './textures';
import {
  causticFragmentShader,
  causticVertexShader,
  particleFragmentShader,
  particleVertexShader,
} from './shaders';

/**
 * Builds a procedural luxury studio softbox scene for crisp PMREM reflections
 * on crystal glass, champagne gold, and brushed rose gold (zero external HDRs).
 */
export function createStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#130E10');

  const addPanel = (
    w: number,
    h: number,
    color: string,
    intensity: number,
    pos: [number, number, number],
    lookAt: [number, number, number] = [0, 0, 0]
  ) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.position.set(...pos);
    mesh.lookAt(...lookAt);
    envScene.add(mesh);
  };

  // Tall warm champagne key softbox strip (creates classic luxury bottle highlight)
  addPanel(3.4, 10.0, '#FFF2DE', 4.6, [6.4, 3.4, 4.6]);
  // Crisp cool-ivory opposite fill strip
  addPanel(2.6, 8.8, '#F2F6FF', 3.0, [-6.8, 2.9, 3.6]);
  // Overhead diffused beauty dish
  addPanel(8.5, 8.5, '#FFECD4', 2.8, [0, 8.6, 0.5]);
  // Back-left rose-gold rim strip
  addPanel(2.1, 7.8, '#F2B8A0', 4.2, [-4.3, 2.5, -5.8]);
  // Back-right champagne rim strip
  addPanel(2.3, 7.8, '#F7D19C', 3.8, [4.6, 2.2, -5.2]);
  // Subtle warm horizon band for continuous metallic wrap
  addPanel(14.5, 2.4, '#8F6642', 1.5, [0, -2.0, -7.0]);

  const rt = pmrem.fromScene(envScene, 0.032);

  envScene.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose();
      (obj.material as THREE.Material).dispose();
    }
  });
  pmrem.dispose();

  return rt.texture;
}

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const s = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  const r = Math.min(radius, width / 2, height / 2);
  s.moveTo(x + r, y);
  s.lineTo(x + width - r, y);
  s.quadraticCurveTo(x + width, y, x + width, y + r);
  s.lineTo(x + width, y + height - r);
  s.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  s.lineTo(x + r, y + height);
  s.quadraticCurveTo(x, y + height, x, y + height - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

export interface SharedMaterials {
  champagneGold: THREE.MeshStandardMaterial;
  brightGoldFlake: THREE.MeshStandardMaterial;
  roseGold: THREE.MeshStandardMaterial;
  obsidianMetal: THREE.MeshStandardMaterial;
  darkMarble: THREE.MeshStandardMaterial;
  travertine: THREE.MeshStandardMaterial;
  contactShadowTex: THREE.CanvasTexture;
}

export function createSharedMaterials(): SharedMaterials {
  const darkTex = createDarkMarbleTextures(512);
  const travTex = createTravertineTextures(512);

  const champagneGold = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#E8C08E'),
    metalness: 0.95,
    roughness: 0.17,
    envMapIntensity: 1.55,
  });

  const brightGoldFlake = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#FFE0A3'),
    emissive: new THREE.Color('#B87B28'),
    emissiveIntensity: 0.45,
    metalness: 0.98,
    roughness: 0.12,
    side: THREE.DoubleSide,
    envMapIntensity: 1.8,
  });

  const roseGold = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#D59E86'),
    metalness: 0.93,
    roughness: 0.2,
    envMapIntensity: 1.4,
  });

  const obsidianMetal = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#181214'),
    metalness: 0.68,
    roughness: 0.25,
    envMapIntensity: 1.15,
  });

  const darkMarble = new THREE.MeshStandardMaterial({
    map: darkTex.map,
    bumpMap: darkTex.bumpMap,
    bumpScale: 0.008,
    roughnessMap: darkTex.roughnessMap,
    roughness: 0.48,
    metalness: 0.08,
    envMapIntensity: 1.05,
  });

  const travertine = new THREE.MeshStandardMaterial({
    map: travTex.map,
    bumpMap: travTex.bumpMap,
    bumpScale: 0.012,
    roughnessMap: travTex.roughnessMap,
    roughness: 0.68,
    metalness: 0.04,
    envMapIntensity: 0.7,
  });

  return {
    champagneGold,
    brightGoldFlake,
    roseGold,
    obsidianMetal,
    darkMarble,
    travertine,
    contactShadowTex: createContactShadowTexture(),
  };
}

/**
 * Builds a chamfered cylindrical stone pedestal with recessed brass inlay rings.
 * Bottom sits strictly at local y = 0, top surface strictly at local y = height.
 */
export function buildPedestal(
  radius: number,
  height: number,
  stoneMat: THREE.Material,
  trimMat: THREE.Material,
  shadowTex: THREE.Texture
): THREE.Group {
  const group = new THREE.Group();
  const bevel = 0.028;

  const pts = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(radius, 0),
    new THREE.Vector2(radius, height - bevel),
    new THREE.Vector2(radius - bevel, height),
    new THREE.Vector2(0, height),
  ];
  const bodyGeo = new THREE.LatheGeometry(pts, 64);
  const body = new THREE.Mesh(bodyGeo, stoneMat);
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Upper & lower champagne-gold inlay collars
  const topRing = new THREE.Mesh(
    new THREE.TorusGeometry(radius - bevel * 0.45, 0.011, 16, 72),
    trimMat
  );
  topRing.rotation.x = Math.PI / 2;
  topRing.position.y = height - bevel * 0.55;
  group.add(topRing);

  const midRing = new THREE.Mesh(
    new THREE.CylinderGeometry(radius + 0.004, radius + 0.004, 0.018, 64, 1, true),
    trimMat
  );
  midRing.position.y = Math.min(0.11, height * 0.22);
  group.add(midRing);

  // Soft contact shadow directly on the stage floor
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(radius * 2.55, radius * 2.55),
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.74,
    })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.002;
  group.add(shadow);

  return group;
}

/**
 * Hero Centerpiece: MAHORA L'OR faceted crystal perfume flacon with 24K gold flakes
 * and levitating couture cap when inspected.
 * Bottom of the heavy glass base rests strictly at local y = 0.
 */
export function buildPerfumeFlacon(mats: SharedMaterials): {
  group: THREE.Group;
  capAssembly: THREE.Group;
  causticMat: THREE.ShaderMaterial;
  liquidMat: THREE.MeshPhysicalMaterial;
  goldFlakes: THREE.InstancedMesh;
} {
  const group = new THREE.Group();
  group.name = 'product_perfume';
  group.userData.productKey = 'perfume';

  const bodyW = 0.96;
  const bodyH = 1.06;
  const bodyD = 0.46;
  const bevelSize = 0.058;
  const bevelThickness = 0.058;

  // Outer heavy crystal glass shell (transmission > 0 with transparent: false for real refraction!)
  const outerShape = createRoundedRectShape(bodyW, bodyH, 0.14);
  const outerGeo = new THREE.ExtrudeGeometry(outerShape, {
    depth: bodyD,
    bevelEnabled: true,
    bevelSegments: 8,
    steps: 1,
    bevelSize,
    bevelThickness,
    curveSegments: 22,
  });
  outerGeo.center();
  const totalOuterH = bodyH + bevelSize * 2;
  const totalOuterD = bodyD + bevelThickness * 2;

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#FFFBF4'),
    transmission: 0.94,
    transparent: false,
    roughness: 0.035,
    metalness: 0.0,
    ior: 1.54,
    thickness: 0.95,
    attenuationColor: new THREE.Color('#F5DCBA'),
    attenuationDistance: 2.2,
    envMapIntensity: 1.75,
    clearcoat: 1.0,
    clearcoatRoughness: 0.025,
  });

  const outerMesh = new THREE.Mesh(outerGeo, glassMat);
  outerMesh.position.y = totalOuterH / 2;
  outerMesh.castShadow = true;
  outerMesh.receiveShadow = true;
  group.add(outerMesh);

  // Inner luminous amber-gold elixir (opaque so Three.js transmission pass refracts it!)
  const liqW = bodyW - 0.15;
  const liqH = bodyH - 0.25;
  const liqD = bodyD - 0.11;
  const liqShape = createRoundedRectShape(liqW, liqH, 0.085);
  const liqGeo = new THREE.ExtrudeGeometry(liqShape, {
    depth: liqD,
    bevelEnabled: true,
    bevelSegments: 5,
    steps: 1,
    bevelSize: 0.024,
    bevelThickness: 0.024,
    curveSegments: 16,
  });
  liqGeo.center();

  const liquidMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#D88B2E'),
    emissive: new THREE.Color('#7B3E0B'),
    emissiveIntensity: 0.42,
    roughness: 0.09,
    metalness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    envMapIntensity: 1.45,
  });

  const liqCenterY = 0.19 + (liqH + 0.048) / 2;
  const liqMesh = new THREE.Mesh(liqGeo, liquidMat);
  liqMesh.position.y = liqCenterY;
  group.add(liqMesh);

  // 24K suspended gold leaf micro-flakes visible around the liquid meniscus & front crystal wall
  const flakeCount = 34;
  const flakeGeo = new THREE.CircleGeometry(0.014, 6);
  const goldFlakes = new THREE.InstancedMesh(flakeGeo, mats.brightGoldFlake, flakeCount);
  const fDummy = new THREE.Object3D();
  for (let i = 0; i < flakeCount; i++) {
    const fx = (Math.random() - 0.5) * (liqW * 0.88);
    const fy = liqCenterY + (Math.random() - 0.5) * (liqH * 0.82);
    const sideSign = i % 2 === 0 ? 1 : -1;
    const fz = sideSign * (liqD * 0.5 + 0.03 + Math.random() * 0.015);
    fDummy.position.set(fx, fy, fz);
    fDummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
    const s = 0.65 + Math.random() * 0.9;
    fDummy.scale.set(s, s * 0.7, s);
    fDummy.updateMatrix();
    goldFlakes.setMatrixAt(i, fDummy.matrix);
  }
  goldFlakes.instanceMatrix.needsUpdate = true;
  group.add(goldFlakes);

  // Delicate internal metallic-pearl dip tube (opaque so it refracts cleanly)
  const tubeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, totalOuterH - 0.02, 0),
    new THREE.Vector3(0.02, totalOuterH * 0.62, 0.19),
    new THREE.Vector3(0.12, 0.22, 0.19),
  ]);
  const tubeMesh = new THREE.Mesh(
    new THREE.TubeGeometry(tubeCurve, 18, 0.011, 8, false),
    mats.champagneGold
  );
  group.add(tubeMesh);

  // Thin beveled champagne-gold plaque backing + crisp engraved label on front face
  const plaqueZ = totalOuterD / 2 + 0.004;
  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.68, 0.014), mats.champagneGold);
  frame.position.set(0, totalOuterH * 0.5, plaqueZ);
  group.add(frame);

  const labelTex = createPerfumeLabelTexture();
  const label = new THREE.Mesh(
    new THREE.PlaneGeometry(0.515, 0.635),
    new THREE.MeshStandardMaterial({
      map: labelTex,
      roughness: 0.36,
      metalness: 0.14,
      envMapIntensity: 0.7,
    })
  );
  label.position.set(0, totalOuterH * 0.5, plaqueZ + 0.008);
  group.add(label);

  // Stepped brushed-gold atomizer neck & spray nozzle (revealed when cap levitates!)
  const neckY = totalOuterH - 0.01;
  const collarPts = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.24, 0),
    new THREE.Vector2(0.24, 0.055),
    new THREE.Vector2(0.19, 0.07),
    new THREE.Vector2(0.19, 0.15),
    new THREE.Vector2(0.115, 0.16),
    new THREE.Vector2(0.115, 0.27),
    new THREE.Vector2(0, 0.27),
  ];
  const collar = new THREE.Mesh(new THREE.LatheGeometry(collarPts, 48), mats.champagneGold);
  collar.position.y = neckY;
  collar.castShadow = true;
  group.add(collar);

  // Tiny obsidian nozzle orifice on front of sprayer
  const orifice = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.018, 0.015, 16),
    mats.obsidianMetal
  );
  orifice.rotation.x = Math.PI / 2;
  orifice.position.set(0, neckY + 0.22, 0.114);
  group.add(orifice);

  // Sculpted fluted champagne-gold couture cap assembly (lifts smoothly on focus!)
  const capAssembly = new THREE.Group();
  const capBaseY = neckY + 0.18;
  capAssembly.position.y = capBaseY;
  capAssembly.userData.restY = capBaseY;

  const capH = 0.4;
  const capR = 0.27;
  const capCore = new THREE.Mesh(
    new THREE.CylinderGeometry(capR * 0.96, capR, capH, 36),
    mats.champagneGold
  );
  capCore.position.y = capH / 2;
  capCore.castShadow = true;
  capAssembly.add(capCore);

  // 22 vertical architectural flutes around the cap
  const fluteCount = 22;
  const fluteGeo = new THREE.CylinderGeometry(0.021, 0.021, capH - 0.04, 10);
  const flutes = new THREE.InstancedMesh(fluteGeo, mats.champagneGold, fluteCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < fluteCount; i++) {
    const a = (i / fluteCount) * Math.PI * 2;
    dummy.position.set(Math.cos(a) * (capR * 0.96), capH / 2, Math.sin(a) * (capR * 0.96));
    dummy.rotation.set(0, -a, 0);
    dummy.updateMatrix();
    flutes.setMatrixAt(i, dummy.matrix);
  }
  flutes.instanceMatrix.needsUpdate = true;
  capAssembly.add(flutes);

  const capRimBot = new THREE.Mesh(
    new THREE.TorusGeometry(capR + 0.008, 0.016, 12, 48),
    mats.champagneGold
  );
  capRimBot.rotation.x = Math.PI / 2;
  capRimBot.position.y = 0.016;
  capAssembly.add(capRimBot);

  const capRimTop = new THREE.Mesh(
    new THREE.TorusGeometry(capR * 0.95, 0.016, 12, 48),
    mats.champagneGold
  );
  capRimTop.rotation.x = Math.PI / 2;
  capRimTop.position.y = capH - 0.01;
  capAssembly.add(capRimTop);

  // Obsidian inlaid top medallion with tiny gold diamond stud
  const medallion = new THREE.Mesh(
    new THREE.CylinderGeometry(capR * 0.78, capR * 0.82, 0.028, 36),
    mats.obsidianMetal
  );
  medallion.position.y = capH + 0.006;
  capAssembly.add(medallion);

  const stud = new THREE.Mesh(new THREE.OctahedronGeometry(0.05, 0), mats.champagneGold);
  stud.scale.set(1, 0.45, 1);
  stud.position.y = capH + 0.028;
  capAssembly.add(stud);

  group.add(capAssembly);

  // Animated refractive golden caustic light disc resting on the pedestal
  const causticMat = new THREE.ShaderMaterial({
    vertexShader: causticVertexShader,
    fragmentShader: causticFragmentShader,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color('#F5C882') },
      uOpacity: { value: 0.46 },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const causticDisc = new THREE.Mesh(new THREE.PlaneGeometry(1.52, 1.52), causticMat);
  causticDisc.rotation.x = -Math.PI / 2;
  causticDisc.position.set(-0.08, 0.004, 0.06);
  group.add(causticDisc);

  // Contact shadow under flacon base
  const contact = new THREE.Mesh(
    new THREE.PlaneGeometry(1.3, 0.85),
    new THREE.MeshBasicMaterial({
      map: mats.contactShadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.58,
    })
  );
  contact.rotation.x = -Math.PI / 2;
  contact.position.y = 0.002;
  group.add(contact);

  group.traverse((child) => {
    child.userData.productKey = 'perfume';
  });

  return { group, capAssembly, causticMat, liquidMat, goldFlakes };
}

/**
 * Right-front Hero: NOIR GOLD smoked-amber dropper serum bottle with lifting pipette.
 * Bottom rests strictly at local y = 0.
 */
export function buildSerumBottle(mats: SharedMaterials): {
  group: THREE.Group;
  dropperAssembly: THREE.Group;
  droplet: THREE.Mesh;
} {
  const group = new THREE.Group();
  group.name = 'product_serum';
  group.userData.productKey = 'serum';

  // Graceful rounded-shoulder bottle profile (open neck at top)
  const bottlePts = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.285, 0),
    new THREE.Vector2(0.31, 0.03),
    new THREE.Vector2(0.31, 0.72),
    new THREE.Vector2(0.295, 0.81),
    new THREE.Vector2(0.24, 0.89),
    new THREE.Vector2(0.165, 0.94),
    new THREE.Vector2(0.155, 1.03),
    new THREE.Vector2(0.125, 1.03),
  ];

  const bottleMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#7C4722'),
    transmission: 0.76,
    transparent: false,
    roughness: 0.12,
    metalness: 0.0,
    ior: 1.5,
    thickness: 0.55,
    attenuationColor: new THREE.Color('#8C4A1D'),
    attenuationDistance: 1.05,
    envMapIntensity: 1.5,
    clearcoat: 0.9,
    clearcoatRoughness: 0.06,
  });

  const bottle = new THREE.Mesh(new THREE.LatheGeometry(bottlePts, 56), bottleMat);
  bottle.castShadow = true;
  bottle.receiveShadow = true;
  group.add(bottle);

  // Inner glowing golden serum (opaque so refractive amber glass magnifies it!)
  const serum = new THREE.Mesh(
    new THREE.CylinderGeometry(0.252, 0.252, 0.58, 40),
    new THREE.MeshPhysicalMaterial({
      color: '#DF9B3E',
      emissive: '#8E4F0E',
      emissiveIntensity: 0.46,
      roughness: 0.1,
      metalness: 0.15,
      clearcoat: 0.9,
      envMapIntensity: 1.3,
    })
  );
  serum.position.y = 0.07 + 0.29;
  group.add(serum);

  // 24K gold flakes visible along the serum cylinder surface
  const sFlakes = new THREE.InstancedMesh(
    new THREE.CircleGeometry(0.011, 6),
    mats.brightGoldFlake,
    24
  );
  const sDummy = new THREE.Object3D();
  for (let i = 0; i < 24; i++) {
    const ang = (i / 24) * Math.PI * 2 + Math.random() * 0.2;
    const rad = 0.256 + (i % 2) * 0.006;
    sDummy.position.set(
      Math.cos(ang) * rad,
      0.14 + Math.random() * 0.48,
      Math.sin(ang) * rad
    );
    sDummy.rotation.set(Math.random() * Math.PI, -ang, Math.random() * Math.PI);
    sDummy.updateMatrix();
    sFlakes.setMatrixAt(i, sDummy.matrix);
  }
  sFlakes.instanceMatrix.needsUpdate = true;
  group.add(sFlakes);

  // Curved wrap-around obsidian & gold label
  const labelTex = createSerumLabelTexture();
  const labelArc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.314, 0.314, 0.42, 48, 1, true, -Math.PI * 0.4, Math.PI * 0.8),
    new THREE.MeshStandardMaterial({
      map: labelTex,
      roughness: 0.35,
      metalness: 0.24,
      envMapIntensity: 0.8,
    })
  );
  labelArc.position.y = 0.38;
  group.add(labelArc);

  // Dropper assembly (collar + bulb + internal pipette + glowing golden drop) — lifts on focus!
  const dropperAssembly = new THREE.Group();
  dropperAssembly.position.y = 0;
  dropperAssembly.userData.restY = 0;

  const pipette = new THREE.Mesh(
    new THREE.CylinderGeometry(0.028, 0.016, 0.68, 16),
    new THREE.MeshStandardMaterial({
      color: '#FFF4E2',
      metalness: 0.25,
      roughness: 0.14,
    })
  );
  pipette.position.y = 0.66;
  dropperAssembly.add(pipette);

  // Suspended luminous golden droplet at the pipette tip
  const droplet = new THREE.Mesh(
    new THREE.SphereGeometry(0.034, 18, 18),
    new THREE.MeshStandardMaterial({
      color: '#FFD480',
      emissive: '#E59B2E',
      emissiveIntensity: 0.95,
      roughness: 0.06,
      metalness: 0.25,
    })
  );
  droplet.scale.set(0.85, 1.38, 0.85);
  droplet.position.y = 0.29;
  dropperAssembly.add(droplet);

  // Knurled champagne-gold dropper collar
  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.185, 0.19, 0.16, 48),
    mats.champagneGold
  );
  collar.position.y = 1.04;
  collar.castShadow = true;
  dropperAssembly.add(collar);

  const ridgeCount = 28;
  const ridgeGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.14, 6);
  const ridges = new THREE.InstancedMesh(ridgeGeo, mats.champagneGold, ridgeCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < ridgeCount; i++) {
    const a = (i / ridgeCount) * Math.PI * 2;
    dummy.position.set(Math.cos(a) * 0.188, 1.04, Math.sin(a) * 0.188);
    dummy.updateMatrix();
    ridges.setMatrixAt(i, dummy.matrix);
  }
  ridges.instanceMatrix.needsUpdate = true;
  dropperAssembly.add(ridges);

  // Smooth matte-obsidian silicone dropper bulb
  const bulbPts = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.135, 0),
    new THREE.Vector2(0.14, 0.1),
    new THREE.Vector2(0.125, 0.22),
    new THREE.Vector2(0.088, 0.3),
    new THREE.Vector2(0.035, 0.335),
    new THREE.Vector2(0, 0.34),
  ];
  const bulb = new THREE.Mesh(
    new THREE.LatheGeometry(bulbPts, 36),
    new THREE.MeshStandardMaterial({
      color: '#191214',
      roughness: 0.58,
      metalness: 0.08,
      envMapIntensity: 0.6,
    })
  );
  bulb.position.y = 1.12;
  bulb.castShadow = true;
  dropperAssembly.add(bulb);

  group.add(dropperAssembly);

  const contact = new THREE.Mesh(
    new THREE.PlaneGeometry(0.84, 0.84),
    new THREE.MeshBasicMaterial({
      map: mats.contactShadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.55,
    })
  );
  contact.rotation.x = -Math.PI / 2;
  contact.position.y = 0.002;
  group.add(contact);

  group.traverse((child) => {
    child.userData.productKey = 'serum';
  });

  return { group, dropperAssembly, droplet };
}

/**
 * Left-front Hero: VELVET RUBY couture lipstick with angled velvet bullet & resting cap.
 * All parts rest strictly flush on local y = 0.
 */
export function buildLipstick(mats: SharedMaterials): {
  group: THREE.Group;
  bullet: THREE.Mesh;
} {
  const group = new THREE.Group();
  group.name = 'product_lipstick';
  group.userData.productKey = 'lipstick';

  // ── Open lipstick tube ──
  const tube = new THREE.Group();
  tube.position.set(-0.14, 0, 0.06);

  // Lower fluted champagne-gold barrel
  const baseH = 0.44;
  const baseR = 0.165;
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(baseR, baseR * 1.02, baseH, 36),
    mats.champagneGold
  );
  base.position.y = baseH / 2;
  base.castShadow = true;
  tube.add(base);

  // Fine vertical ribs on lower barrel
  const ribCount = 16;
  const ribGeo = new THREE.CylinderGeometry(0.014, 0.014, baseH - 0.05, 8);
  const ribs = new THREE.InstancedMesh(ribGeo, mats.champagneGold, ribCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < ribCount; i++) {
    const a = (i / ribCount) * Math.PI * 2;
    dummy.position.set(Math.cos(a) * (baseR - 0.002), baseH / 2, Math.sin(a) * (baseR - 0.002));
    dummy.updateMatrix();
    ribs.setMatrixAt(i, dummy.matrix);
  }
  ribs.instanceMatrix.needsUpdate = true;
  tube.add(ribs);

  // Obsidian engraved waist ring
  const waist = new THREE.Mesh(
    new THREE.CylinderGeometry(0.172, 0.172, 0.075, 40),
    mats.obsidianMetal
  );
  waist.position.y = baseH + 0.0375;
  tube.add(waist);

  // Inner rose-gold sleeve
  const sleeve = new THREE.Mesh(
    new THREE.CylinderGeometry(0.132, 0.138, 0.28, 36),
    mats.roseGold
  );
  sleeve.position.y = baseH + 0.075 + 0.14;
  sleeve.castShadow = true;
  tube.add(sleeve);

  // Sculpted diagonally-sliced velvet ruby lipstick bullet
  const bulletGeo = new THREE.CylinderGeometry(0.112, 0.118, 0.44, 40, 22);
  const pos = bulletGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    let y = pos.getY(i);
    const z = pos.getZ(i);
    // Diagonal slant plane tilted toward +Z (camera) so the velvet cut faces the viewer
    const slantY = 0.095 - z * 0.92;
    if (y > slantY) {
      y = slantY;
    }
    if (Math.abs(y - slantY) < 0.002) {
      const r2 = (x * x + z * z) / (0.115 * 0.115);
      y += Math.max(0, 1 - r2) * 0.012;
    }
    pos.setY(i, y);
  }
  bulletGeo.computeVertexNormals();

  const bulletMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#860E29'),
    roughness: 0.4,
    metalness: 0.02,
    sheen: 0.95,
    sheenRoughness: 0.34,
    sheenColor: new THREE.Color('#FF96A8'),
    clearcoat: 0.2,
    clearcoatRoughness: 0.42,
    envMapIntensity: 0.9,
  });

  const restBulletY = baseH + 0.075 + 0.28 + 0.16;
  const bullet = new THREE.Mesh(bulletGeo, bulletMat);
  bullet.position.y = restBulletY;
  bullet.userData.restY = restBulletY;
  bullet.rotation.y = 0.32;
  bullet.castShadow = true;
  tube.add(bullet);

  group.add(tube);

  // ── Matching fluted gold cap standing beside the tube ──
  const capGroup = new THREE.Group();
  capGroup.position.set(0.24, 0, -0.06);
  capGroup.rotation.y = -0.4;

  const capH = 0.58;
  const capBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.172, 0.172, capH, 36),
    mats.champagneGold
  );
  capBody.position.y = capH / 2;
  capBody.castShadow = true;
  capGroup.add(capBody);

  const capRibs = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(0.014, 0.014, capH - 0.06, 8),
    mats.champagneGold,
    ribCount
  );
  for (let i = 0; i < ribCount; i++) {
    const a = (i / ribCount) * Math.PI * 2;
    dummy.position.set(Math.cos(a) * 0.17, capH / 2, Math.sin(a) * 0.17);
    dummy.updateMatrix();
    capRibs.setMatrixAt(i, dummy.matrix);
  }
  capRibs.instanceMatrix.needsUpdate = true;
  capGroup.add(capRibs);

  const capCrown = new THREE.Mesh(
    new THREE.CylinderGeometry(0.145, 0.155, 0.024, 32),
    mats.obsidianMetal
  );
  capCrown.position.y = capH + 0.008;
  capGroup.add(capCrown);

  group.add(capGroup);

  // Two delicate luminous pearls resting flush on the pedestal beside the lipstick
  const pearlMat = new THREE.MeshPhysicalMaterial({
    color: '#F6ECE0',
    roughness: 0.15,
    metalness: 0.08,
    iridescence: 0.7,
    iridescenceIOR: 1.33,
    clearcoat: 0.92,
    clearcoatRoughness: 0.09,
    envMapIntensity: 1.3,
  });
  const pearl1 = new THREE.Mesh(new THREE.SphereGeometry(0.068, 24, 24), pearlMat);
  pearl1.position.set(0.09, 0.068, 0.28);
  pearl1.castShadow = true;
  group.add(pearl1);

  const pearl2 = new THREE.Mesh(new THREE.SphereGeometry(0.048, 20, 20), pearlMat);
  pearl2.position.set(0.22, 0.048, 0.23);
  pearl2.castShadow = true;
  group.add(pearl2);

  // Contact shadows
  const s1 = new THREE.Mesh(
    new THREE.PlaneGeometry(0.56, 0.56),
    new THREE.MeshBasicMaterial({
      map: mats.contactShadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.55,
    })
  );
  s1.rotation.x = -Math.PI / 2;
  s1.position.set(-0.14, 0.002, 0.06);
  group.add(s1);

  const s2 = s1.clone();
  s2.position.set(0.24, 0.002, -0.06);
  group.add(s2);

  group.traverse((child) => {
    child.userData.productKey = 'lipstick';
  });

  return { group, bullet };
}

/**
 * Architectural smoked-bronze ribbed colonnade, inlaid stage floor rings,
 * and twin orbiting champagne-gold halo rings framing the boutique vitrine.
 */
export function buildAtelierBackdrop(mats: SharedMaterials): {
  group: THREE.Group;
  haloOuter: THREE.Mesh;
  haloInner: THREE.Mesh;
} {
  const group = new THREE.Group();

  // Curved arc of slender smoked-bronze architectural columns (opaque so crystal glass refracts them!)
  const count = 29;
  const arcRadius = 2.95;
  const colH = 3.75;
  const colGeo = new THREE.CylinderGeometry(0.052, 0.052, colH, 14);
  const colMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#23191B'),
    roughness: 0.24,
    metalness: 0.52,
    clearcoat: 0.85,
    clearcoatRoughness: 0.16,
    envMapIntensity: 1.15,
  });

  const screen = new THREE.InstancedMesh(colGeo, colMat, count);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const angle = Math.PI * 0.22 + t * Math.PI * 0.56;
    const x = Math.cos(angle) * arcRadius;
    const z = -Math.sin(angle) * arcRadius + 0.05;
    const archScale = 0.78 + 0.22 * Math.sin(t * Math.PI);
    dummy.position.set(x, (colH * archScale) / 2, z);
    dummy.scale.set(1, archScale, 1);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    screen.setMatrixAt(i, dummy.matrix);
  }
  screen.instanceMatrix.needsUpdate = true;
  group.add(screen);

  // Inlaid concentric champagne-gold brass rings flush on the obsidian stage floor
  const floorRingInner = new THREE.Mesh(
    new THREE.RingGeometry(1.18, 1.205, 96),
    mats.champagneGold
  );
  floorRingInner.rotation.x = -Math.PI / 2;
  floorRingInner.position.y = 0.0015;
  group.add(floorRingInner);

  const floorRingOuter = new THREE.Mesh(
    new THREE.RingGeometry(2.42, 2.45, 112),
    mats.roseGold
  );
  floorRingOuter.rotation.x = -Math.PI / 2;
  floorRingOuter.position.set(0, 0.0015, 0.22);
  group.add(floorRingOuter);

  // Twin slender champagne-gold celestial halo rings
  const haloOuter = new THREE.Mesh(
    new THREE.TorusGeometry(2.08, 0.014, 16, 128),
    mats.champagneGold
  );
  haloOuter.position.set(0, 1.58, -1.35);
  haloOuter.rotation.set(0.08, 0.12, 0);
  group.add(haloOuter);

  const haloInner = new THREE.Mesh(
    new THREE.TorusGeometry(1.58, 0.01, 16, 108),
    mats.roseGold
  );
  haloInner.position.set(0.08, 1.52, -1.12);
  haloInner.rotation.set(-0.1, -0.18, 0.25);
  group.add(haloInner);

  return { group, haloOuter, haloInner };
}

/**
 * 3D floating golden bokeh dust particles using custom GLSL shader.
 */
export function buildGoldenParticles(count = 240): {
  points: THREE.Points;
  material: THREE.ShaderMaterial;
} {
  const geo = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const scales = new Float32Array(count);
  const phases = new Float32Array(count);
  const speeds = new Float32Array(count);
  const tints = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const r = 1.0 + Math.random() * 4.4;
    const theta = Math.random() * Math.PI * 2;
    positions[i * 3] = Math.cos(theta) * r;
    positions[i * 3 + 1] = Math.random() * 4.2;
    positions[i * 3 + 2] = Math.sin(theta) * r - 0.3;

    scales[i] = 0.65 + Math.random() * 2.1;
    phases[i] = Math.random();
    speeds[i] = 0.45 + Math.random() * 0.95;
    tints[i] = Math.random();
  }

  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
  geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
  geo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
  geo.setAttribute('aTint', new THREE.BufferAttribute(tints, 1));

  const material = new THREE.ShaderMaterial({
    vertexShader: particleVertexShader,
    fragmentShader: particleFragmentShader,
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uColorA: { value: new THREE.Color('#E5B887') },
      uColorB: { value: new THREE.Color('#F2C1AF') },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geo, material);
  points.frustumCulled = false;
  return { points, material };
}
