window.RTS = window.RTS || {};
window.RTS.MODELS3D = {
  AIRFIELD_PADS: [{ x: -3.4, z: -2.4 }, { x: 3.4, z: -2.4 }, { x: -3.4, z: 2.4 }, { x: 3.4, z: 2.4 }],
  FACTION_COLORS: {
    hv: { primary: 0x45633e, trim: 0x2c82c9, light: 0x5dade2, dark: 0x2a3b26 },
    sv: { primary: 0x555b3e, trim: 0xc0392b, light: 0xe74c3c, dark: 0x333827 }
  },
  _mats: {}, _tex: {},
  _mat(key, opts) { if (!this._mats[key]) this._mats[key] = new THREE.MeshStandardMaterial(opts); return this._mats[key]; },
  _flagTex(faction) {
    const key = 'flag_' + faction;
    if (this._tex[key]) return this._tex[key];
    const c = document.createElement('canvas'); c.width = 256; c.height = 160;
    const ctx = c.getContext('2d');
    if (faction === 'sv') {
      ctx.fillStyle = '#1752a6'; ctx.fillRect(0, 0, 256, 53);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 53, 256, 54);
      ctx.fillStyle = '#d62728'; ctx.fillRect(0, 107, 256, 53);
      const cx = 128, cy = 80, rOut = 42, rIn = 17;
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const ang = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 === 0 ? rOut : rIn;
        const x = cx + Math.cos(ang) * r, y = cy + Math.sin(ang) * r;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath(); ctx.fillStyle = '#d62728'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#f1c40f'; ctx.stroke();
    } else {
      ctx.fillStyle = '#d62728'; ctx.fillRect(0, 0, 256, 53);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 53, 256, 54);
      ctx.fillStyle = '#1752a6'; ctx.fillRect(0, 107, 256, 53);
      const cx = 128, cy = 84, sw = 48, sh = 56, cw = sw / 5, ch = sh / 5;
      for (let r = 0; r < 5; r++) for (let col = 0; col < 5; col++) {
        ctx.fillStyle = (r + col) % 2 === 0 ? '#d62728' : '#ffffff';
        ctx.fillRect(cx - sw / 2 + col * cw, cy - sh / 2 + r * ch, cw + 0.6, ch + 0.6);
      }
      ctx.lineWidth = 2.5; ctx.strokeStyle = '#1752a6'; ctx.strokeRect(cx - sw / 2, cy - sh / 2, sw, sh);
      ctx.fillStyle = '#1752a6'; ctx.fillRect(cx - sw / 2 - 4, cy - sh / 2 - 12, sw + 8, 12);
      ctx.strokeStyle = '#f1c40f'; ctx.strokeRect(cx - sw / 2 - 4, cy - sh / 2 - 12, sw + 8, 12);
    }
    const t = new THREE.CanvasTexture(c); this._tex[key] = t; return t;
  },
  createBaseFlag(faction = 'hv') {
    const g = new THREE.Group();
    const poleMat = this._mat('flag_pole', { color: 0xcfd6dc, metalness: 0.75, roughness: 0.3 });
    const baseMat = this._mat('flag_base', { color: 0x454c52, roughness: 0.85 });
    const clothMat = new THREE.MeshStandardMaterial({ map: this._flagTex(faction), side: THREE.DoubleSide, roughness: 0.65 });
    const mount = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.9, 0.55, 10), baseMat); mount.position.y = 0.27; mount.castShadow = true; g.add(mount);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 9.2, 8), poleMat); pole.position.y = 4.6; pole.castShadow = true; g.add(pole);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), this._mat('gold', { color: 0xf1c40f, emissive: 0x7d6608, emissiveIntensity: 0.45 })); tip.position.y = 9.25; g.add(tip);
    const cloth = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.75, 8, 1), clothMat); cloth.position.set(2.25, 7.65, 0); cloth.castShadow = true; g.add(cloth);
    g.userData.cloth = cloth;
    return g;
  },
  _attachOverlays(group, radius, hpHeight, faction) {
    const selRing = new THREE.Mesh(new THREE.RingGeometry(radius * 0.88, radius * 1.05, 28), new THREE.MeshBasicMaterial({ color: faction === 'hv' ? 0x2ecc71 : 0xe74c3c, side: THREE.DoubleSide, transparent: true, opacity: 0.92 }));
    selRing.rotation.x = -Math.PI / 2; selRing.position.y = 0.12; selRing.visible = false; group.add(selRing);
    const vetRing = new THREE.Mesh(new THREE.RingGeometry(radius * 1.08, radius * 1.22, 24), new THREE.MeshBasicMaterial({ color: 0xf1c40f, side: THREE.DoubleSide, transparent: true, opacity: 0.85 }));
    vetRing.rotation.x = -Math.PI / 2; vetRing.position.y = 0.14; vetRing.visible = false; group.add(vetRing);
    const barW = Math.max(1.8, Math.min(6.0, radius * 1.45));
    const hpWrap = new THREE.Group(); hpWrap.position.y = hpHeight; hpWrap.visible = false;
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(barW + 0.14, 0.34), new THREE.MeshBasicMaterial({ color: 0x0b0f14, side: THREE.DoubleSide }));
    const fill = new THREE.Mesh(new THREE.PlaneGeometry(barW, 0.22), new THREE.MeshBasicMaterial({ color: 0x2ecc71, side: THREE.DoubleSide })); fill.position.z = 0.02;
    hpWrap.add(bg, fill); group.add(hpWrap);
    group.userData = { selRing, vetRing, hpWrap, hpFill: fill, hpBarW: barW };
  },
  updateHpBar(mesh, ratio, show, camera) {
    const ud = mesh && mesh.userData; if (!ud || !ud.hpWrap) return;
    const vis = show || ratio < 0.99; ud.hpWrap.visible = vis; if (!vis) return;
    const r = Math.max(0.01, Math.min(1, ratio));
    ud.hpFill.scale.x = r; ud.hpFill.position.x = -(1 - r) * (ud.hpBarW * 0.5);
    ud.hpFill.material.color.setHex(r > 0.55 ? 0x2ecc71 : (r > 0.28 ? 0xf1c40f : 0xe74c3c));
    if (camera) ud.hpWrap.quaternion.copy(camera.quaternion);
  },
  setVeterancyVisual(mesh, rank) {
    const ud = mesh && mesh.userData; if (!ud || !ud.vetRing) return;
    ud.vetRing.visible = rank > 0;
    if (rank >= 2) ud.vetRing.material.color.setHex(0xf1c40f);
    else if (rank === 1) ud.vetRing.material.color.setHex(0xbdc3c7);
  },
  createBuilding(typeId, faction = 'hv') {
    const g = new THREE.Group();
    const fc = this.FACTION_COLORS[faction] || this.FACTION_COLORS.hv;
    const prim = this._mat('p_' + faction, { color: fc.primary, roughness: 0.7 });
    const trim = this._mat('t_' + faction, { color: fc.trim, roughness: 0.5 });
    const def = (window.RTS.DATA && window.RTS.DATA.BUILDINGS[typeId]) || { size: 4 };
    const sz = def.size || 4;
    const base = new THREE.Mesh(new THREE.BoxGeometry(sz * 1.8, 0.6, sz * 1.8), this._mat('conc', { color: 0x8b9094, roughness: 0.9 })); base.position.y = 0.3; g.add(base);
    const body = new THREE.Mesh(new THREE.BoxGeometry(sz * 1.4, sz * 0.95, sz * 1.3), prim); body.position.y = 0.6 + sz * 0.47; body.castShadow = true; g.add(body);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(sz * 1.48, 0.35, sz * 1.38), trim); roof.position.y = 0.6 + sz * 0.98; g.add(roof);
    if (typeId === 'aabattery') {
      const turret = new THREE.Group(); turret.position.y = 0.6 + sz * 1.1;
      for (const x of [-0.45, 0.45]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 3.4, 8), this._mat('steel', { color: 0x67727c, metalness: 0.7 })); b.position.set(x, 0.9, 1.0); b.rotation.x = Math.PI * 0.26; turret.add(b); }
      g.add(turret); g.userData.turret = turret;
    }
    g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    this._attachOverlays(g, sz * 1.02, sz * 1.6 + 1.5, faction);
    return g;
  },
  createUnit(typeId, faction = 'hv') {
    const g = new THREE.Group();
    const fc = this.FACTION_COLORS[faction] || this.FACTION_COLORS.hv;
    const def = (window.RTS.DATA && window.RTS.DATA.UNITS[typeId]) || { cat: 'infantry' };
    const mat = this._mat('u_' + faction + '_' + def.cat, { color: def.cat === 'infantry' ? fc.trim : fc.primary, roughness: 0.65 });
    if (def.cat === 'infantry') {
      const m = new THREE.Mesh(new THREE.CapsuleGeometry ? new THREE.CylinderGeometry(0.32, 0.35, 1.4, 8) : new THREE.BoxGeometry(0.7, 1.4, 0.5), mat);
      m.position.y = 0.7; m.castShadow = true; g.add(m);
      this._attachOverlays(g, 1.05, 2.3, faction);
    } else if (def.isAir) {
      const m = new THREE.Mesh(new THREE.ConeGeometry(1.1, 4.2, 6), mat);
      m.rotation.x = Math.PI / 2; m.position.y = 1.0; m.castShadow = true; g.add(m);
      this._attachOverlays(g, 2.8, 3.3, faction);
    } else {
      const hull = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.1, 4.0), mat); hull.position.y = 0.9; hull.castShadow = true; g.add(hull);
      const turret = new THREE.Group(); turret.position.set(0, 1.55, 0);
      const tMesh = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.7, 1.8), this._mat('t_' + faction, { color: fc.trim })); tMesh.position.y = 0.35; turret.add(tMesh);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 3.0, 8), this._mat('steel', { color: 0x333a40, metalness: 0.7 })); barrel.rotation.x = Math.PI / 2; barrel.position.set(0, 0.35, 1.8); turret.add(barrel);
      g.add(turret); g.userData.turret = turret;
      this._attachOverlays(g, 2.6, 3.6, faction);
    }
    return g;
  },
  createCrater(r = 2.6) { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 14), new THREE.MeshBasicMaterial({ color: 0x1a1714, transparent: true, opacity: 0.75 })); m.rotation.x = -Math.PI / 2; return m; },
  createWreck(s = 1) { const m = new THREE.Mesh(new THREE.BoxGeometry(2 * s, 0.8 * s, 3 * s), new THREE.MeshStandardMaterial({ color: 0x1d1d1d })); m.position.y = 0.4 * s; return m; },
  createCrate() { const m = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.6, 1.6), new THREE.MeshStandardMaterial({ color: 0xf1c40f })); m.position.y = 0.85; return m; },
  createProjectile(projType = 'bullet', isElite = false) {
    const col = isElite ? 0xffa000 : (projType === 'flak' ? 0xffe082 : 0xff9800);
    return new THREE.Mesh(new THREE.SphereGeometry(projType === 'bullet' ? 0.18 : 0.3, 6, 6), new THREE.MeshBasicMaterial({ color: col }));
  }
};
