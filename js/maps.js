window.RTS = window.RTS || {};
window.RTS.MAPS = {
  SIZE: 220, HALF: 110,
  LIST: {
    slavonia: { id: 'slavonia', name: { hr: 'Slavonija (Rijeka i mostovi)', de: 'Slawonien', en: 'Slavonia' }, biome: 'grass', sky: 0x7cb3de, fog: 0x8eb8d6, fogDist: [125, 320], sunColor: 0xfff3d6, sunInt: 1.25, ambInt: 0.62, hasRiver: true, hasSea: false, bridges: [{ u: -44, halfW: 11, halfL: 16 }, { u: 44, halfW: 11, halfL: 16 }], hills: [{ x: -18, z: 72, r: 24, h: 6.5 }, { x: 18, z: -72, r: 24, h: 6.5 }], treeCount: 75, rockCount: 38 },
    dinara: { id: 'dinara', name: { hr: 'Dinara (Krš i klanac)', de: 'Dinara', en: 'Dinara' }, biome: 'karst', sky: 0x89b4d8, fog: 0xa4bdd1, fogDist: [120, 310], sunColor: 0xfff0d0, sunInt: 1.32, ambInt: 0.58, hasRiver: false, hasSea: false, bridges: [], hills: [{ x: -24, z: -24, r: 22, h: 12 }, { x: 24, z: 24, r: 22, h: 12 }], treeCount: 35, rockCount: 75 },
    urban: { id: 'urban', name: { hr: "Grad '91 (Ulične borbe)", de: "Stadt '91", en: "City '91" }, biome: 'urban', sky: 0x7b8b99, fog: 0x828e98, fogDist: [110, 290], sunColor: 0xf7e7cf, sunInt: 1.12, ambInt: 0.62, hasRiver: false, hasSea: false, bridges: [], hasRoads: true, hills: [], treeCount: 25, rockCount: 30 },
    lika: { id: 'lika', name: { hr: 'Lika (Zima i šume)', de: 'Lika', en: 'Lika' }, biome: 'snow', sky: 0xa4bcd1, fog: 0xc0d2e2, fogDist: [105, 285], sunColor: 0xebf4ff, sunInt: 1.12, ambInt: 0.72, hasRiver: true, hasSea: false, bridges: [{ u: -38, halfW: 10, halfL: 16 }, { u: 38, halfW: 10, halfL: 16 }], hills: [{ x: -75, z: -48, r: 26, h: 10 }], treeCount: 90, rockCount: 40 },
    adriatic: { id: 'adriatic', name: { hr: 'Jadran (Obala i poluotok)', de: 'Adria', en: 'Adriatic' }, biome: 'coast', sky: 0x5ca7e6, fog: 0x7cb9e8, fogDist: [130, 330], sunColor: 0xfff6dc, sunInt: 1.35, ambInt: 0.64, hasRiver: false, hasSea: true, bridges: [], hills: [{ x: -78, z: -60, r: 28, h: 12 }], treeCount: 50, rockCount: 52 },
    night: { id: 'night', name: { hr: 'Noćna operacija', de: 'Nacht', en: 'Night Ops' }, biome: 'night', sky: 0x091322, fog: 0x0b1628, fogDist: [95, 260], sunColor: 0x7ba4d9, sunInt: 0.75, ambInt: 0.45, hasRiver: true, hasSea: false, bridges: [{ u: -40, halfW: 11, halfL: 16 }, { u: 40, halfW: 11, halfL: 16 }], hills: [], treeCount: 55, rockCount: 36 }
  },
  _rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; },
  _makeGroundTex(biome) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    const pal = { grass: ['#4c6e32', '#3f6028', '#5c7e3b'], karst: ['#8d8571', '#7c7461', '#a09884'], urban: ['#5a5e5c', '#4f5351', '#676b68'], snow: ['#dae6f0', '#c7d7e6', '#e8f1f8'], coast: ['#8c8464', '#56783d', '#bda97e'], night: ['#1a2a21', '#14221a', '#213327'] }[biome] || ['#4c6e32', '#3f6028', '#5c7e3b'];
    ctx.fillStyle = pal[0]; ctx.fillRect(0, 0, 256, 256);
    const rnd = this._rng(biome.charCodeAt(0) * 997);
    for (let i = 0; i < 1800; i++) { ctx.fillStyle = pal[Math.floor(rnd() * pal.length)]; ctx.globalAlpha = 0.25 + rnd() * 0.4; ctx.fillRect(rnd() * 256, rnd() * 256, 3, 3); }
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(11, 11);
    return t;
  },
  build(scene, mapId = 'slavonia') {
    const def = this.LIST[mapId] || this.LIST.slavonia;
    const group = new THREE.Group(); scene.add(group);
    scene.background = new THREE.Color(def.sky);
    scene.fog = new THREE.Fog(def.fog, def.fogDist[0], def.fogDist[1]);
    const riverHalfWidth = 9.5;
    const toUV = (x, z) => ({ u: (x + z) * Math.SQRT1_2, v: (z - x) * Math.SQRT1_2 });
    const riverCenterV = (u) => Math.sin(u * 0.032) * 9.5;
    const isOnBridge = (x, z) => {
      if (!def.bridges || !def.bridges.length) return false;
      const { u, v } = toUV(x, z);
      return def.bridges.some(b => Math.abs(u - b.u) <= b.halfW && Math.abs(v - riverCenterV(b.u)) <= b.halfL);
    };
    const isWater = (x, z) => {
      if (isOnBridge(x, z)) return false;
      if (def.hasRiver && Math.abs(toUV(x, z).v - riverCenterV(toUV(x, z).u)) < riverHalfWidth) return true;
      if (def.hasSea && (x + z) > (72 + Math.sin((z - x) * 0.035) * 14)) return true;
      return false;
    };
    const getHeight = (x, z) => {
      if (isOnBridge(x, z)) return 0.75;
      if (isWater(x, z)) return -1.6;
      let h = Math.sin(x * 0.045) * Math.cos(z * 0.045) * 0.7;
      for (const hill of def.hills || []) { const d = Math.hypot(x - hill.x, z - hill.z); if (d < hill.r) h += hill.h * Math.pow(Math.cos((d / hill.r) * Math.PI / 2), 2); }
      return Math.max(0, h);
    };
    const geo = new THREE.PlaneGeometry(this.SIZE, this.SIZE, 72, 72); geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) pos.setY(i, getHeight(pos.getX(i), pos.getZ(i)));
    geo.computeVertexNormals();
    const groundMesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: this._makeGroundTex(def.biome), roughness: 0.9 }));
    groundMesh.receiveShadow = true; group.add(groundMesh);

    let waterMesh = null;
    if (def.hasRiver || def.hasSea) {
      waterMesh = new THREE.Mesh(new THREE.PlaneGeometry(this.SIZE, this.SIZE), new THREE.MeshStandardMaterial({ color: def.hasSea ? 0x2693c2 : 0x2980b9, roughness: 0.2, metalness: 0.4, transparent: true, opacity: 0.82 }));
      waterMesh.rotation.x = -Math.PI / 2; waterMesh.position.y = -0.5; group.add(waterMesh);
    }

    const bridges = [];
    for (const b of def.bridges || []) {
      const cv = riverCenterV(b.u), bx = (b.u - cv) * Math.SQRT1_2, bz = (b.u + cv) * Math.SQRT1_2;
      const bg = new THREE.Group(); bg.position.set(bx, 0.55, bz); bg.rotation.y = Math.PI / 4;
      bg.add(new THREE.Mesh(new THREE.BoxGeometry(b.halfW * 2, 0.5, b.halfL * 2), new THREE.MeshStandardMaterial({ color: 0x62686e })));
      group.add(bg); bridges.push({ ...b, x: bx, z: bz });
    }

    const oreCoords = [{ x: -46, z: 82, amount: 9000 }, { x: 46, z: -82, amount: 9000 }, { x: -34, z: 16, amount: 12000 }, { x: 34, z: -16, amount: 12000 }];
    const oreFields = [];
    const oreMat = new THREE.MeshStandardMaterial({ color: 0xf4c430, emissive: 0x7d5400, emissiveIntensity: 0.4, metalness: 0.7, roughness: 0.28 });
    for (const oc of oreCoords) {
      if (isWater(oc.x, oc.z)) continue;
      const og = new THREE.Group();
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2, r = i === 0 ? 0 : 2 + (i % 3) * 2.2;
        const m = new THREE.Mesh(new THREE.OctahedronGeometry(1.1, 0), oreMat);
        m.position.set(oc.x + Math.cos(a) * r, getHeight(oc.x + Math.cos(a) * r, oc.z + Math.sin(a) * r) + 0.7, oc.z + Math.sin(a) * r);
        og.add(m);
      }
      group.add(og); oreFields.push({ x: oc.x, z: oc.z, amount: oc.amount, maxAmount: oc.amount, mesh: og });
    }

    const neutrals = [];
    const addNeutral = (type, x, z) => {
      if (isWater(x, z)) return;
      const ng = new THREE.Group(); ng.position.set(x, getHeight(x, z), z);
      const body = new THREE.Mesh(new THREE.BoxGeometry(4.8, 3.2, 4.4), new THREE.MeshStandardMaterial({ color: type === 'oil' ? 0x3b4248 : 0xd8cec4 }));
      body.position.y = 1.6; ng.add(body);
      const flag = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.8, 0.15), new THREE.MeshStandardMaterial({ color: type === 'oil' ? 0xf1c40f : 0xbdc3c7 }));
      flag.position.set(0, 4.1, 0); flag.name = 'flag'; ng.add(flag);
      group.add(ng);
      neutrals.push({ id: 'n_' + neutrals.length, type, x, z, hp: 800, maxHp: 800, owner: 'neutral', garrison: [], capacity: 4, radius: 3.6, mesh: ng });
    };
    addNeutral('oil', -52, -16); addNeutral('oil', 52, 16); addNeutral('hospital', -12, -32);
    addNeutral('house', -22, 30); addNeutral('house', 22, -30);

    const rnd = this._rng(mapId.charCodeAt(0) * 131);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x523728 });
    const leafMat = new THREE.MeshStandardMaterial({ color: def.biome === 'snow' ? 0x2d5a40 : 0x2e6b2b });
    for (let i = 0; i < def.treeCount; i++) {
      const tx = (rnd() - 0.5) * 180, tz = (rnd() - 0.5) * 180;
      if (isWater(tx, tz) || Math.hypot(tx + 70, tz - 70) < 28 || Math.hypot(tx - 70, tz + 70) < 28) continue;
      const tg = new THREE.Group(); tg.position.set(tx, getHeight(tx, tz), tz);
      const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.4, 2.2, 6), trunkMat); tr.position.y = 1.1; tg.add(tr);
      const cr = new THREE.Mesh(new THREE.ConeGeometry(1.9, 4.5, 7), leafMat); cr.position.y = 3.6; tg.add(cr);
      group.add(tg);
    }

    const mmCache = document.createElement('canvas'); mmCache.width = 140; mmCache.height = 140;
    const mctx = mmCache.getContext('2d');
    mctx.fillStyle = def.biome === 'snow' ? '#c0d2e0' : '#3b5c2b'; mctx.fillRect(0, 0, 140, 140);
    for (let py = 0; py < 140; py += 2) for (let px = 0; px < 140; px += 2) {
      const wx = (px / 140 - 0.5) * this.SIZE, wz = (py / 140 - 0.5) * this.SIZE;
      if (isOnBridge(wx, wz)) { mctx.fillStyle = '#9aa0a6'; mctx.fillRect(px, py, 2, 2); }
      else if (isWater(wx, wz)) { mctx.fillStyle = '#1f6e9c'; mctx.fillRect(px, py, 2, 2); }
    }

    return {
      id: def.id, def, size: this.SIZE, half: this.HALF, group, groundMesh, waterMesh, bridges, oreFields, neutrals, obstacles: [],
      playerSpawn: { x: -70, z: 70 }, enemySpawn: { x: 70, z: -70 },
      getHeight, isWater, isOnBridge,
      isPassable(x, z, isAir = false) { return Math.abs(x) <= 103 && Math.abs(z) <= 103 && (isAir || !isWater(x, z)); },
      update(dt, time) { if (waterMesh) waterMesh.position.y = -0.5 + Math.sin(time * 1.8) * 0.06; },
      drawMinimapBg(ctx, w, h) { ctx.drawImage(mmCache, 0, 0, w, h); }
    };
  }
};
