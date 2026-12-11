"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const BASE_W = 760;
const BASE_H = 540;

const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/** Creates the CAUTION warning decal with yellow triangle & prohibition icons */
function createCautionDecalTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 192;
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#F5F2EB";
    ctx.fillRect(0, 0, 256, 192);
    ctx.strokeStyle = "#333333";
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 248, 184);

    // Yellow CAUTION header bar
    ctx.fillStyle = "#EAB308";
    ctx.fillRect(8, 8, 240, 44);
    ctx.fillStyle = "#111111";
    ctx.font = "900 28px system-ui, sans-serif";
    ctx.fillText("▲ CAUTION", 42, 40);

    // 3 safety icon rows (Red prohibition circles + crisp instruction lines)
    const rows = ["Generator", "Room", "Diesel Fuel"];
    rows.forEach((label, idx) => {
      const y = 78 + idx * 38;
      ctx.strokeStyle = "#DC2626";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(36, y, 12, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(28, y - 8);
      ctx.lineTo(44, y + 8);
      ctx.stroke();

      ctx.fillStyle = "#1F2937";
      ctx.font = "700 20px system-ui, sans-serif";
      ctx.fillText(label, 62, y + 7);
    });
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Creates the DANGER HIGH VOLTAGE electrical warning decal */
function createDangerDecalTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 160;
  c.height = 220;
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#F8F8F6";
    ctx.fillRect(0, 0, 160, 220);
    ctx.strokeStyle = "#222";
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 152, 212);

    ctx.fillStyle = "#DC2626";
    ctx.fillRect(10, 10, 140, 44);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "900 26px system-ui, sans-serif";
    ctx.fillText("DANGER", 22, 42);

    ctx.fillStyle = "#111111";
    ctx.font = "800 18px system-ui, sans-serif";
    ctx.fillText("HIGH", 54, 78);
    ctx.fillText("VOLTAGE", 36, 100);

    // Yellow warning triangle
    ctx.fillStyle = "#FACC15";
    ctx.beginPath();
    ctx.moveTo(80, 118);
    ctx.lineTo(132, 198);
    ctx.lineTo(28, 198);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#111";
    ctx.lineWidth = 4;
    ctx.stroke();

    // Lightning bolt inside triangle
    ctx.fillStyle = "#111";
    ctx.beginPath();
    ctx.moveTo(83, 138);
    ctx.lineTo(68, 166);
    ctx.lineTo(80, 166);
    ctx.lineTo(74, 190);
    ctx.lineTo(94, 160);
    ctx.lineTo(82, 160);
    ctx.closePath();
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Creates the small yellow high-voltage lightning bolt decal near lower grille */
function createSmallBoltDecalTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 96;
  c.height = 120;
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#FACC15";
    ctx.fillRect(0, 0, 96, 120);
    ctx.strokeStyle = "#111";
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 88, 112);

    ctx.fillStyle = "#111111";
    ctx.beginPath();
    ctx.moveTo(52, 20);
    ctx.lineTo(32, 62);
    ctx.lineTo(48, 62);
    ctx.lineTo(40, 98);
    ctx.lineTo(68, 52);
    ctx.lineTo(52, 52);
    ctx.closePath();
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Creates subtle textured powder-coat matte steel bump/screen look for the dark control window */
function createControlGlassTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#1B1E22";
    ctx.fillRect(0, 0, 256, 256);

    // Fine protective mesh pattern
    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    ctx.lineWidth = 2;
    for (let i = -256; i < 512; i += 10) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + 256, 256);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(i + 256, 0);
      ctx.lineTo(i, 256);
      ctx.stroke();
    }

    // Subtle interior digital gauge readout glow
    ctx.fillStyle = "rgba(16, 185, 129, 0.22)";
    ctx.fillRect(46, 56, 164, 62);
    ctx.fillStyle = "#34D399";
    ctx.font = "bold 20px ui-monospace, monospace";
    ctx.fillText("415V  OK", 76, 94);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Helper to construct a cross-bar recessed ventilation grille matching the reference photo */
function createCrossBarGrille(
  width: number,
  height: number,
  cols: number,
  rows: number,
  barMat: THREE.Material,
  cavityMat: THREE.Material,
  hasFanInside = false,
  fanMat?: THREE.Material
): { group: THREE.Group; fanRotor?: THREE.Group } {
  const group = new THREE.Group();

  // Dark deep cavity box recessed inside canopy
  const cavity = new THREE.Mesh(new THREE.BoxGeometry(width, height, 0.14), cavityMat);
  cavity.position.z = -0.065;
  group.add(cavity);

  // Outer perimeter bevel trim frame
  const borderT = 0.014;
  const topTrim = new THREE.Mesh(new THREE.BoxGeometry(width + borderT * 2, borderT, 0.025), barMat);
  topTrim.position.y = height / 2 + borderT / 2;
  const botTrim = topTrim.clone();
  botTrim.position.y = -height / 2 - borderT / 2;
  const leftTrim = new THREE.Mesh(new THREE.BoxGeometry(borderT, height, 0.025), barMat);
  leftTrim.position.x = -width / 2 - borderT / 2;
  const rightTrim = leftTrim.clone();
  rightTrim.position.x = width / 2 + borderT / 2;
  group.add(topTrim, botTrim, leftTrim, rightTrim);

  // Vertical & horizontal bars
  for (let c = 1; c < cols; c++) {
    const x = -width / 2 + (c / cols) * width;
    const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.015, height, 0.022), barMat);
    vBar.position.set(x, 0, 0.004);
    group.add(vBar);
  }
  for (let r = 1; r < rows; r++) {
    const y = -height / 2 + (r / rows) * height;
    const hBar = new THREE.Mesh(new THREE.BoxGeometry(width, 0.015, 0.022), barMat);
    hBar.position.set(0, y, 0.004);
    group.add(hBar);
  }

  let fanRotor: THREE.Group | undefined;
  if (hasFanInside && fanMat) {
    fanRotor = new THREE.Group();
    fanRotor.position.set(0, 0, -0.045);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.03, 14), fanMat);
    hub.rotation.x = Math.PI / 2;
    fanRotor.add(hub);

    for (let b = 0; b < 7; b++) {
      const wrap = new THREE.Group();
      wrap.rotation.z = (b / 7) * Math.PI * 2;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.16, 0.01), fanMat);
      blade.position.y = 0.11;
      blade.rotation.y = 0.35;
      wrap.add(blade);
      fanRotor.add(wrap);
    }
    group.add(fanRotor);
  }

  return { group, fanRotor };
}

/**
 * Helper to construct realistic 2-knuckle grey steel barrel hinges
 */
function createBarrelHinge(hingeMat: THREE.Material, darkPinMat: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  const plate = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.088, 0.016), hingeMat);
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.092, 12), hingeMat);
  barrel.position.set(0, 0, 0.01);
  const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.098, 8), darkPinMat);
  pin.position.set(0, 0, 0.01);
  g.add(plate, barrel, pin);
  return g;
}

/**
 * Builds the hyper-realistic Golden-Yellow & Matte-Black Canopy Silent Generator
 * capturing every structural seam, cross-bar grille, barrel hinge, paddle latch with
 * brass lock cylinder, recessed side alcove, warning stickers, control cabinet door,
 * beveled skid rails with forklift slots & towing cutouts, and black top cap with fasteners.
 */
function buildHyperRealisticGenerator(): {
  root: THREE.Group;
  rotors: THREE.Group[];
  textures: THREE.Texture[];
} {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const rotors: THREE.Group[] = [];

  const cautionTex = createCautionDecalTexture();
  const dangerTex = createDangerDecalTexture();
  const boltTex = createSmallBoltDecalTexture();
  const glassTex = createControlGlassTexture();
  textures.push(cautionTex, dangerTex, boltTex, glassTex);

  // Accurate Golden Yellow-Ochre Satin Powder-Coated Steel
  const yellowCanopy = new THREE.MeshPhysicalMaterial({
    color: 0xe6a632,
    roughness: 0.34,
    metalness: 0.14,
    clearcoat: 0.24,
    clearcoatRoughness: 0.36,
  });
  const seamGrooveMat = new THREE.MeshStandardMaterial({
    color: 0xb07616,
    roughness: 0.65,
    metalness: 0.2,
  });
  // Recessed dark interior yellow-shadow for the concave pocket
  const recessedYellow = new THREE.MeshStandardMaterial({
    color: 0xcf8e22,
    roughness: 0.45,
    metalness: 0.14,
  });
  // Textured Matte Black Gunmetal (Roof Skirt & Skid Rails)
  const matteBlack = new THREE.MeshStandardMaterial({
    color: 0x1e2023,
    roughness: 0.54,
    metalness: 0.58,
  });
  const deepCavityBlack = new THREE.MeshStandardMaterial({
    color: 0x090a0c,
    roughness: 0.88,
    metalness: 0.2,
  });
  const hingeGrey = new THREE.MeshStandardMaterial({
    color: 0x8b9098,
    roughness: 0.32,
    metalness: 0.82,
  });
  const chromeSilver = new THREE.MeshStandardMaterial({
    color: 0xd4d9e2,
    roughness: 0.22,
    metalness: 0.92,
  });
  const brassGold = new THREE.MeshStandardMaterial({
    color: 0xd9a83e,
    roughness: 0.28,
    metalness: 0.88,
  });
  const cautionMat = new THREE.MeshStandardMaterial({
    map: cautionTex,
    roughness: 0.4,
    metalness: 0.05,
  });
  const dangerMat = new THREE.MeshStandardMaterial({
    map: dangerTex,
    roughness: 0.4,
    metalness: 0.05,
  });
  const boltStickerMat = new THREE.MeshStandardMaterial({
    map: boltTex,
    roughness: 0.4,
    metalness: 0.05,
  });
  const controlGlassMat = new THREE.MeshPhysicalMaterial({
    map: glassTex,
    roughness: 0.22,
    metalness: 0.25,
    clearcoat: 0.55,
    clearcoatRoughness: 0.15,
  });

  // =========================================================================
  // 1. HEAVY MATTE-BLACK STRUCTURAL SKID BASE (With Forklift & Towing Slots)
  // =========================================================================
  const skidW = 3.16;
  const skidH = 0.34;
  const skidD = 1.38;

  const skidMain = new THREE.Mesh(new THREE.BoxGeometry(skidW, skidH, skidD), matteBlack);
  skidMain.position.y = -0.68;
  skidMain.castShadow = true;
  skidMain.receiveShadow = true;
  root.add(skidMain);

  // Subtle horizontal step lip running along top & bottom edge of skid rail
  const skidTopLip = new THREE.Mesh(new THREE.BoxGeometry(skidW + 0.02, 0.03, skidD + 0.025), matteBlack);
  skidTopLip.position.y = -0.525;
  skidTopLip.castShadow = true;
  root.add(skidTopLip);

  const skidBotLip = new THREE.Mesh(new THREE.BoxGeometry(skidW + 0.015, 0.03, skidD + 0.02), matteBlack);
  skidBotLip.position.y = -0.835;
  root.add(skidBotLip);

  // Recessed Forklift Slots on front & back skid beams + front towing pin cutout
  [skidD / 2 + 0.002, -(skidD / 2 + 0.002)].forEach((sz) => {
    [-0.78, 0.78].forEach((fx) => {
      const slot = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.1, 0.03), deepCavityBlack);
      slot.position.set(fx, -0.78, sz);
      root.add(slot);
    });
    // Towing / anchor eye hole near bottom-left end of skid rail
    const towHole = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.03, 6), deepCavityBlack);
    towHole.rotation.x = Math.PI / 2;
    towHole.position.set(-1.42, -0.68, sz);
    root.add(towHole);

    // Silver rivet studs along top skid rail flange
    [-1.25, -0.65, -0.05, 0.55, 1.15].forEach((bx) => {
      const stud = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.02, 8), chromeSilver);
      stud.rotation.x = Math.PI / 2;
      stud.position.set(bx, -0.525, sz + (sz > 0 ? 0.012 : -0.012));
      root.add(stud);
    });
  });

  // =========================================================================
  // 2. MAIN GOLDEN-YELLOW ACOUSTIC CANOPY BODY
  // =========================================================================
  const bodyW = 3.04;
  const bodyH = 1.46;
  const bodyD = 1.32;

  const body = new THREE.Mesh(new THREE.BoxGeometry(bodyW, bodyH, bodyD), yellowCanopy);
  body.position.y = 0.22;
  body.castShadow = true;
  body.receiveShadow = true;
  root.add(body);

  // =========================================================================
  // 3. MATTE-BLACK ROOF CAP WITH OVERHANGING SKIRT, RIVETS & LIFT HANDLE
  // =========================================================================
  const roofCap = new THREE.Mesh(new THREE.BoxGeometry(bodyW + 0.04, 0.1, bodyD + 0.04), matteBlack);
  roofCap.position.y = 0.96;
  roofCap.castShadow = true;
  root.add(roofCap);

  // Small top center exhaust/lifting service hatch
  const topHatch = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.045, 0.24), matteBlack);
  topHatch.position.set(-0.22, 1.02, 0);
  root.add(topHatch);

  // Recessed black grab handle near upper-right edge of roof (both sides)
  [bodyD / 2 + 0.018, -(bodyD / 2 + 0.018)].forEach((rz, idx) => {
    const dir = idx === 0 ? 1 : -1;
    const handleBar = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.032, 0.024), chromeSilver);
    handleBar.position.set(0.32, 0.96, rz + dir * 0.008);
    root.add(handleBar);

    const handleBacking = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.055, 0.014), deepCavityBlack);
    handleBacking.position.set(0.32, 0.96, rz);
    root.add(handleBacking);

    // Silver fasteners along the matte-black roof fascia skirt
    [-1.25, -0.5, 0.18, 1.25].forEach((fx) => {
      const rivet = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.02, 8), chromeSilver);
      rivet.rotation.x = Math.PI / 2;
      rivet.position.set(fx, 0.955, rz + dir * 0.006);
      root.add(rivet);
    });
  });

  // Roof corner rivets on left & right ends
  [-bodyW / 2 - 0.018, bodyW / 2 + 0.018].forEach((rx, idx) => {
    const dir = idx === 0 ? -1 : 1;
    [-0.45, 0.45].forEach((fz) => {
      const rivet = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.02, 8), chromeSilver);
      rivet.rotation.z = Math.PI / 2;
      rivet.position.set(rx + dir * 0.006, 0.955, fz);
      root.add(rivet);
    });
  });

  // =========================================================================
  // 4. FRONT & BACK LONG SIDES (Exact Door Seams, Grilles, Latches, Pocket, Caution)
  // =========================================================================
  const buildLongSide = (zSign: 1 | -1) => {
    const sideGroup = new THREE.Group();
    sideGroup.position.z = zSign * (bodyD / 2);
    if (zSign === -1) sideGroup.rotation.y = Math.PI;

    // Door seam outline grooves (vertical seams separating bays + middle door + right door)
    const addSeamRect = (cx: number, cy: number, w: number, h: number) => {
      const t = 0.009;
      const top = new THREE.Mesh(new THREE.BoxGeometry(w, t, 0.008), seamGrooveMat);
      top.position.set(cx, cy + h / 2, 0.003);
      const bot = top.clone();
      bot.position.y = cy - h / 2;
      const left = new THREE.Mesh(new THREE.BoxGeometry(t, h, 0.008), seamGrooveMat);
      left.position.set(cx - w / 2, cy, 0.003);
      const right = left.clone();
      right.position.x = cx + w / 2;
      sideGroup.add(top, bot, left, right);
    };

    // --- LEFT BAY (Air Intake Grille + Lower Bolted Access Plate with Horizontal Slot) ---
    const { group: upperGrille, fanRotor } = createCrossBarGrille(
      0.52,
      0.38,
      7,
      6,
      matteBlack,
      deepCavityBlack,
      true,
      chromeSilver
    );
    upperGrille.position.set(-0.78, 0.44, 0.006);
    sideGroup.add(upperGrille);
    if (fanRotor) rotors.push(fanRotor);

    // Lower left square plate + 4 corner bolts + bottom horizontal recessed slot
    addSeamRect(-0.84, -0.22, 0.42, 0.34);
    [
      [-1.02, -0.07],
      [-0.66, -0.07],
      [-1.02, -0.37],
      [-0.66, -0.37],
    ].forEach(([bx, by]) => {
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.012, 6), hingeGrey);
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(bx, by, 0.006);
      sideGroup.add(bolt);
    });
    const drainSlot = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.025, 0.02), deepCavityBlack);
    drainSlot.position.set(-0.84, -0.34, 0.002);
    sideGroup.add(drainSlot);

    // --- MIDDLE ACCESS DOOR (Top Vent Grille + 2 Grey Hinges + Paddle Latch w/ Brass Cylinder) ---
    addSeamRect(-0.02, 0.2, 0.72, 1.32);

    const { group: doorGrille } = createCrossBarGrille(
      0.42,
      0.24,
      6,
      4,
      matteBlack,
      deepCavityBlack,
      false
    );
    doorGrille.position.set(-0.01, 0.56, 0.006);
    sideGroup.add(doorGrille);

    // 2 Left Barrel Hinges
    [0.52, -0.18].forEach((hy) => {
      const h = createBarrelHinge(hingeGrey, deepCavityBlack);
      h.position.set(-0.37, hy, 0.008);
      sideGroup.add(h);
    });

    // Recessed Black Paddle Latch Housing + Brass Lock Keyhole Cylinder
    const latchHousing = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.11, 0.022), matteBlack);
    latchHousing.position.set(-0.22, 0.05, 0.01);
    sideGroup.add(latchHousing);

    const latchPaddle = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.07, 0.016), deepCavityBlack);
    latchPaddle.position.set(-0.24, 0.05, 0.02);
    sideGroup.add(latchPaddle);

    const keyhole = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.014, 12), brassGold);
    keyhole.rotation.x = Math.PI / 2;
    keyhole.position.set(-0.175, 0.05, 0.021);
    sideGroup.add(keyhole);

    // --- RIGHT ACCESS DOOR (2 Right Grey Hinges + Deep Recessed Pocket Alcove + CAUTION Sticker) ---
    addSeamRect(0.72, 0.2, 0.72, 1.32);

    // Deep Recessed Square Pocket (True 3D beveled alcove shaded darker inside)
    const alcoveW = 0.44;
    const alcoveH = 0.34;
    const alcoveD = 0.1;
    const alcoveBack = new THREE.Mesh(new THREE.BoxGeometry(alcoveW, alcoveH, 0.015), seamGrooveMat);
    alcoveBack.position.set(0.68, -0.14, -alcoveD + 0.01);
    const alcoveTop = new THREE.Mesh(new THREE.BoxGeometry(alcoveW, 0.02, alcoveD), recessedYellow);
    alcoveTop.position.set(0.68, -0.14 + alcoveH / 2, -alcoveD / 2 + 0.005);
    const alcoveBot = new THREE.Mesh(new THREE.BoxGeometry(alcoveW, 0.02, alcoveD), yellowCanopy);
    alcoveBot.position.set(0.68, -0.14 - alcoveH / 2, -alcoveD / 2 + 0.005);
    const alcoveLeft = new THREE.Mesh(new THREE.BoxGeometry(0.02, alcoveH, alcoveD), recessedYellow);
    alcoveLeft.position.set(0.68 - alcoveW / 2, -0.14, -alcoveD / 2 + 0.005);
    const alcoveRight = alcoveLeft.clone();
    alcoveRight.position.x = 0.68 + alcoveW / 2;
    sideGroup.add(alcoveBack, alcoveTop, alcoveBot, alcoveLeft, alcoveRight);

    // 2 Right Barrel Hinges
    [0.52, -0.18].forEach((hy) => {
      const h = createBarrelHinge(hingeGrey, deepCavityBlack);
      h.position.set(1.07, hy, 0.008);
      sideGroup.add(h);
    });

    // Upper-Right CAUTION Sticker
    const cautionPlane = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.18), cautionMat);
    cautionPlane.position.set(1.28, 0.64, 0.008);
    sideGroup.add(cautionPlane);

    root.add(sideGroup);
  };

  buildLongSide(1);
  buildLongSide(-1);

  // =========================================================================
  // 5. LEFT END PANEL (-X: Control Door Cabinet, Latch, Socket, DANGER & Lower Grille)
  // =========================================================================
  const leftEnd = new THREE.Group();
  leftEnd.position.x = -bodyW / 2;
  leftEnd.rotation.y = -Math.PI / 2;

  // Upper Protruding Matte-Black AMF Control Door Bezel
  const ctrlFrame = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.5, 0.045), matteBlack);
  ctrlFrame.position.set(-0.08, 0.42, 0.02);
  ctrlFrame.castShadow = true;
  leftEnd.add(ctrlFrame);

  // Textured Dark Glass Screen Window inside Control Door
  const ctrlGlass = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.38, 0.02), controlGlassMat);
  ctrlGlass.position.set(-0.08, 0.42, 0.04);
  leftEnd.add(ctrlGlass);

  // Small Hinges on Left of Control Door + Handle on Right
  [0.54, 0.3].forEach((cy) => {
    const ch = createBarrelHinge(matteBlack, hingeGrey);
    ch.scale.setScalar(0.65);
    ch.position.set(-0.365, cy, 0.024);
    leftEnd.add(ch);
  });

  const ctrlLatch = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.14, 0.03), matteBlack);
  ctrlLatch.position.set(0.2, 0.42, 0.042);
  leftEnd.add(ctrlLatch);

  // Round Emergency Stop / Power Outlet Knob beside Control Box
  const sideKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.045, 16), matteBlack);
  sideKnob.rotation.x = Math.PI / 2;
  sideKnob.position.set(0.32, 0.29, 0.02);
  leftEnd.add(sideKnob);

  const sideKnobInner = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.052, 16), deepCavityBlack);
  sideKnobInner.rotation.x = Math.PI / 2;
  sideKnobInner.position.set(0.32, 0.29, 0.022);
  leftEnd.add(sideKnobInner);

  // DANGER High Voltage Decal (top right of end panel)
  const dangerSticker = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.19), dangerMat);
  dangerSticker.position.set(0.34, 0.56, 0.008);
  leftEnd.add(dangerSticker);

  // Lower Flush Bolted Plate + Square Exhaust/Radiator Grille + Small Bolt Sticker
  const lowerPlateBorder = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.46, 0.008), seamGrooveMat);
  lowerPlateBorder.position.set(0.02, -0.18, 0.002);
  leftEnd.add(lowerPlateBorder);
  const lowerPlateFace = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.44, 0.01), yellowCanopy);
  lowerPlateFace.position.set(0.02, -0.18, 0.004);
  leftEnd.add(lowerPlateFace);

  const { group: endLowerGrille } = createCrossBarGrille(
    0.34,
    0.28,
    5,
    5,
    matteBlack,
    deepCavityBlack,
    false
  );
  endLowerGrille.position.set(0.08, -0.19, 0.011);
  leftEnd.add(endLowerGrille);

  const smallBoltSticker = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.09), boltStickerMat);
  smallBoltSticker.position.set(-0.22, -0.15, 0.012);
  leftEnd.add(smallBoltSticker);

  root.add(leftEnd);

  // =========================================================================
  // 6. RIGHT END PANEL (+X: Rear Exhaust Louver & Service Door for 360 Spin)
  // =========================================================================
  const rightEnd = new THREE.Group();
  rightEnd.position.x = bodyW / 2;
  rightEnd.rotation.y = Math.PI / 2;

  const { group: rearExhaustGrille, fanRotor: rearRotor } = createCrossBarGrille(
    0.76,
    0.72,
    8,
    8,
    matteBlack,
    deepCavityBlack,
    true,
    chromeSilver
  );
  rearExhaustGrille.position.set(0, 0.24, 0.006);
  rightEnd.add(rearExhaustGrille);
  if (rearRotor) rotors.push(rearRotor);

  root.add(rightEnd);

  return { root, rotors, textures };
}

/**
 * Services3DGeneratorBridge Component
 *
 * Bridges clean white ServicesHero -> ServiceVerticals with a hyper-realistic
 * Three.js Golden-Yellow & Matte-Black Silent Diesel Generator:
 * - True PCFSoftShadowMap studio shadow plane on white floor
 * - Matches exact 3/4 view of reference generator in Hero at monumental scale
 * - Physically shrinks, rotates 360 deg on scroll, and docks squarely into ServiceVerticals[0]
 */
export function Services3DGeneratorBridge() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(BASE_W, BASE_H, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";

    wrapper.innerHTML = "";
    wrapper.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, BASE_W / BASE_H, 0.1, 50);
    camera.position.set(0, 0.72, 6.45);
    camera.lookAt(0, 0.08, 0);

    // Clean Bright White Softbox Studio Environment Reflections
    let envMap: THREE.Texture | null = null;
    try {
      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      pmremGenerator.compileEquirectangularShader();
      const envCanvas = document.createElement("canvas");
      envCanvas.width = 512;
      envCanvas.height = 256;
      const ectx = envCanvas.getContext("2d");
      if (ectx) {
        const g = ectx.createLinearGradient(0, 0, 0, 256);
        g.addColorStop(0, "#ffffff");
        g.addColorStop(0.45, "#f3f4f6");
        g.addColorStop(0.55, "#e5e7eb");
        g.addColorStop(1, "#cfd3da");
        ectx.fillStyle = g;
        ectx.fillRect(0, 0, 512, 256);
        const envTex = new THREE.CanvasTexture(envCanvas);
        envTex.mapping = THREE.EquirectangularReflectionMapping;
        envMap = pmremGenerator.fromEquirectangular(envTex).texture;
        scene.environment = envMap;
        envTex.dispose();
      }
      pmremGenerator.dispose();
    } catch {
      // Fallback to direct studio lights
    }

    // Photorealistic White-Studio Softbox Lighting + Diagonal Floor Shadow
    const hemi = new THREE.HemisphereLight(0xffffff, 0xd9d6ce, 1.5);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfffcf5, 2.15);
    keyLight.position.set(-4.2, 6.8, 5.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -3.2;
    keyLight.shadow.camera.right = 3.2;
    keyLight.shadow.camera.top = 2.6;
    keyLight.shadow.camera.bottom = -2.6;
    keyLight.shadow.bias = -0.0006;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xf1f5f9, 1.1);
    fillLight.position.set(5.0, 3.2, 4.0);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 0.95);
    rimLight.position.set(2.0, 4.0, -5.2);
    scene.add(rimLight);

    // Real soft ground shadow catcher plane beneath the skid rails
    const shadowFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(10, 8),
      new THREE.ShadowMaterial({ opacity: 0.22 })
    );
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.position.y = -0.855;
    shadowFloor.receiveShadow = true;
    scene.add(shadowFloor);

    const { root, rotors, textures } = buildHyperRealisticGenerator();
    scene.add(root);

    let smoothedT = 0;
    let smoothedVisible = 1;
    let pointerX = 0;
    let pointerY = 0;
    let rafId = 0;
    let time = 0;
    let lastTime = performance.now();

    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const updateFrame = (now: number, isFirstFrame = false) => {
      const dt = isFirstFrame ? 0.016 : Math.min(now - lastTime, 50) / 1000;
      lastTime = now;
      time += dt;

      const heroEl = document.querySelector<HTMLElement>('[data-services-3d="hero-slot"]');
      const verticalEl = document.querySelector<HTMLElement>('[data-services-3d="vertical-slot"]');
      const verticalSection = document.querySelector<HTMLElement>('[data-services-3d="vertical-section"]');

      if (heroEl && heroEl.getBoundingClientRect().width > 0) {
        const heroRect = heroEl.getBoundingClientRect();
        const hCenterX = heroRect.left + heroRect.width / 2;
        const hCenterY = heroRect.top + heroRect.height / 2;
        const hScale = Math.max(0.32, heroRect.width / BASE_W);

        if (verticalEl && verticalSection) {
          const targetRect = verticalEl.getBoundingClientRect();
          const vSecRect = verticalSection.getBoundingClientRect();
          const vSecTopDoc = vSecRect.top + window.scrollY;
          const travelEnd = Math.max(200, vSecTopDoc);
          const rawT = clamp(window.scrollY / travelEnd, 0, 1);

          smoothedT = isFirstFrame
            ? rawT
            : smoothedT + (rawT - smoothedT) * Math.min(1, dt * 8.5);
          const eased = easeInOutCubic(smoothedT);

          const hasTargetBox = targetRect.width > 0;
          const tCenterX = hasTargetBox ? targetRect.left + targetRect.width / 2 : hCenterX;
          const tCenterY = hasTargetBox ? targetRect.top + targetRect.height / 2 : hCenterY;
          const tScale = hasTargetBox ? Math.max(0.32, targetRect.width / BASE_W) : hScale;

          const arcOffsetX = Math.sin(eased * Math.PI) * (window.innerWidth >= 1024 ? -28 : 0);
          const curX = hCenterX + (tCenterX - hCenterX) * eased + arcOffsetX;
          const curY = hCenterY + (tCenterY - hCenterY) * eased;
          const curScale = hScale + (tScale - hScale) * eased;

          const isFirstVerticalActive = verticalEl.dataset.verticalActive !== "false";
          const verticalStillInView = vSecRect.bottom > window.innerHeight * 0.45;
          const targetVisible =
            smoothedT < 0.88 || (hasTargetBox && isFirstVerticalActive && verticalStillInView)
              ? 1
              : 0;

          smoothedVisible = isFirstFrame
            ? targetVisible
            : smoothedVisible + (targetVisible - smoothedVisible) * Math.min(1, dt * 11);

          wrapper.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${curScale.toFixed(3)})`;
          wrapper.style.opacity = smoothedVisible.toFixed(3);

          // Exact 3/4 view matching reference photo (left control end + long front side facing camera)
          const baseYaw = 0.56;
          const scrollSpin = eased * Math.PI * 2;
          const idleFloatY = Math.sin(time * 1.4) * 0.02;
          const subtleSwayYaw = Math.sin(time * 0.65) * 0.08;

          root.position.y = idleFloatY;
          root.rotation.y = baseYaw + scrollSpin + subtleSwayYaw + pointerX * 0.1;
          root.rotation.x = 0.04 + Math.sin(eased * Math.PI) * 0.14 + pointerY * 0.04;
          root.rotation.z = Math.sin(eased * Math.PI) * -0.03;
        } else {
          wrapper.style.transform = `translate3d(${hCenterX.toFixed(1)}px, ${hCenterY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${hScale.toFixed(3)})`;
          wrapper.style.opacity = "1";
          root.rotation.y = 0.56 + Math.sin(time * 0.65) * 0.08;
          root.rotation.x = 0.04;
        }
      }

      // Spin internal cooling turbines visibly behind the cross-bar intake/exhaust grilles
      rotors.forEach((r) => {
        r.rotation.z += dt * 7.2;
      });

      renderer.render(scene, camera);
    };

    updateFrame(performance.now(), true);

    const animate = (now: number) => {
      updateFrame(now, false);
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      textures.forEach((t) => t.dispose());
      if (envMap) envMap.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      if (renderer.domElement.parentNode === wrapper) {
        wrapper.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  if (!webglReady) return null;

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-30 pointer-events-none will-change-transform origin-center"
      style={{ width: BASE_W, height: BASE_H }}
    />
  );
}
