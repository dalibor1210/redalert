window.RTS = window.RTS || {};

window.RTS.MAPS = {
  SIZE: 220,
  HALF: 110,

  LIST: {
    slavonia: {
      id: 'slavonia',
      name: { hr: 'Slavonija (Rijeka i mostovi)', de: 'Slawonien (Fluss & Brücken)', en: 'Slavonia (River & Bridges)' },
      biome: 'grass',
      sky: 0x7cb3de, fog: 0x8eb8d6, fogDist: [125, 320],
      sunColor: 0xfff3d6, sunInt: 1.25, ambInt: 0.62,
      hasRiver: true, hasSea: false,
      bridges: [
        { u: -44, halfW: 11, halfL: 16 },
        { u:  44, halfW: 11, halfL: 16 }
      ],
      hills: [
        { x: -18, z: 72, r: 24, h: 6.5 },
        { x:  18, z: -72, r: 24, h: 6.5 },
        { x: -82, z: -20, r: 22, h: 8.5 },
        { x:  82, z:  20, r: 22, h: 8.5 }
      ],
      treeCount: 85, rockCount: 42
    },
    dinara: {
      id: 'dinara',
      name: { hr: 'Dinara (Krš i klanac)', de: 'Dinara (Karst & Pass)', en: 'Dinara (Mountain Pass)' },
      biome: 'karst',
      sky: 0x89b4d8, fog: 0xa4bdd1, fogDist: [120, 310],
      sunColor: 0xfff0d0, sunInt: 1.32, ambInt: 0.58,
      hasRiver: false, hasSea: false, bridges: [],
      hills: [
        { x: -24, z: -24, r: 22, h: 12.0 },
        { x:  24, z:  24, r: 22, h: 12.0 },
        { x: -72, z: -66, r: 30, h: 15.0 },
        { x:  72, z:  66, r: 30, h: 15.0 },
        { x:   0, z:   0, r: 16, h: 5.0 }
      ],
      treeCount: 38, rockCount: 88
    },
    urban: {
      id: 'urban',
      name: { hr: "Grad '91 (Ulične borbe)", de: "Stadt '91 (Häuserkampf)", en: "City '91 (Urban Warfare)" },
      biome: 'urban',
      sky: 0x7b8b99, fog: 0x828e98, fogDist: [110, 290],
      sunColor: 0xf7e7cf, sunInt: 1.12, ambInt: 0.62,
      hasRiver: false, hasSea: false, bridges: [],
      hasRoads: true,
      hills: [
        { x: -85, z: -75, r: 20, h: 5.5 },
        { x:  85, z:  75, r: 20, h: 5.5 }
      ],
      treeCount: 32, rockCount: 42
    },
    lika: {
      id: 'lika',
      name: { hr: 'Lika (Zima i šume)', de: 'Lika (Winter & Wälder)', en: 'Lika (Winter Forest)' },
      biome: 'snow',
      sky: 0xa4bcd1, fog: 0xc0d2e2, fogDist: [105, 285],
      sunColor: 0xebf4ff, sunInt: 1.12, ambInt: 0.72,
      hasRiver: true, hasSea: false,
      bridges: [
        { u: -38, halfW: 10, halfL: 16 },
        { u:  38, halfW: 10, halfL: 16 }
      ],
      hills: [
        { x: -75, z: -48, r: 26, h: 10.0 },
        { x:  75, z:  48, r: 26, h: 10.0 },
        { x: -12, z:  65, r: 20, h: 6.0 },
        { x:  12, z: -65, r: 20, h: 6.0 }
      ],
      treeCount: 100, rockCount: 46
    },
    adriatic: {
      id: 'adriatic',
      name: { hr: 'Jadran (Obala i poluotok)', de: 'Adria (Küste & Halbinsel)', en: 'Adriatic (Coast & Peninsula)' },
      biome: 'coast',
      sky: 0x5ca7e6, fog: 0x7cb9e8, fogDist: [130, 330],
      sunColor: 0xfff6dc, sunInt: 1.35, ambInt: 0.64,
      hasRiver: false, hasSea: true, bridges: [],
      hills: [
        { x: -78, z: -60, r: 28, h: 12.0 },
        { x: -20, z: -55, r: 24, h: 9.0 },
        { x:  18, z: -18, r: 18, h: 5.0 }
      ],
      treeCount: 54, rockCount: 58
    },
    night: {
      id: 'night',
      name: { hr: 'Noćna operacija', de: 'Nachtoperation', en: 'Night Operation' },
      biome: 'night',
      sky: 0x091322, fog: 0x0b1628, fogDist: [95, 260],
      sunColor: 0x7ba4d9, sunInt: 0.75, ambInt: 0.45,
      hasRiver: true, hasSea: false,
      bridges: [
        { u: -40, halfW: 11, halfL: 16 },
        { u:  40, halfW: 11, halfL: 16 }
      ],
      hills: [
        { x: -70, z: -50, r: 25, h: 9.0 },
        { x:  70, z:  50, r: 25, h: 9.0 }
      ],
      treeCount: 60, rockCount: 40
    },
    plitvice: {
      id: 'plitvice',
      name: { hr: 'Plitvice (Jezera i gusta magla)', de: 'Plitvice (Seen & Nebel)', en: 'Plitvice (Lakes & Fog)' },
      biome: 'snow',
      sky: 0x8ea4b5, fog: 0x9fb3c2, fogDist: [65, 195],
      sunColor: 0xdce8f2, sunInt: 0.95, ambInt: 0.68,
      hasRiver: true, hasSea: false,
      bridges: [
        { u: -28, halfW: 9, halfL: 16 },
        { u:  32, halfW: 9, halfL: 16 }
      ],
      hills: [
        { x: -65, z: -30, r: 28, h: 11.0 },
        { x:  65, z:  30, r: 28, h: 11.0 },
        { x:   0, z:  55, r: 22, h: 7.5 }
      ],
      pSpawn: { x: -72, z: 68 }, eSpawn: { x: 72, z: -68 },
      treeCount: 135, rockCount: 55
    },
    vukovar: {
      id: 'vukovar',
      name: { hr: 'Vukovar (Razrušeni grad)', de: 'Vukovar (Stadtkampf)', en: 'Vukovar (Ruined City)' },
      biome: 'urban',
      sky: 0x5c534d, fog: 0x695e56, fogDist: [85, 240],
      sunColor: 0xffcfa3, sunInt: 1.05, ambInt: 0.55,
      hasRiver: false, hasSea: false, bridges: [],
      hasRoads: true, extraHouses: true,
      hills: [
        { x: -82, z: -72, r: 18, h: 4.5 },
        { x:  82, z:  72, r: 18, h: 4.5 }
      ],
      pSpawn: { x: -74, z: 0 }, eSpawn: { x: 74, z: 0 },
      treeCount: 24, rockCount: 60
    },
    dubrovnik: {
      id: 'dubrovnik',
      name: { hr: 'Dubrovnik (Srđ i obala)', de: 'Dubrovnik (Srđ & Küste)', en: 'Dubrovnik (Srđ & Coast)' },
      biome: 'coast',
      sky: 0xd98a5b, fog: 0xc99375, fogDist: [110, 290],
      sunColor: 0xffb878, sunInt: 1.3, ambInt: 0.56,
      hasRiver: false, hasSea: true, bridges: [],
      hills: [
        { x: -28, z: -28, r: 30, h: 14.5 },
        { x: -78, z: -58, r: 28, h: 12.0 },
        { x:  22, z: -55, r: 24, h: 9.5 }
      ],
      pSpawn: { x: -68, z: 68 }, eSpawn: { x: 65, z: -72 },
      treeCount: 48, rockCount: 75
    },
    maslenica: {
      id: 'maslenica',
      name: { hr: 'Maslenica (Ždrilo i most)', de: 'Maslenica (Meerenge & Brücke)', en: 'Maslenica (Strait & Bridge)' },
      biome: 'karst',
      sky: 0x6fa8d6, fog: 0x8bb6d9, fogDist: [115, 300],
      sunColor: 0xfff2d6, sunInt: 1.28, ambInt: 0.6,
      hasRiver: true, hasSea: false,
      bridges: [
        { u: 0, halfW: 12, halfL: 17 }
      ],
      hills: [
        { x: -58, z: -58, r: 26, h: 11.5 },
        { x:  58, z:  58, r: 26, h: 11.5 },
        { x: -68, z:  12, r: 20, h: 7.0 },
        { x:  68, z: -12, r: 20, h: 7.0 }
      ],
      pSpawn: { x: -70, z: 70 }, eSpawn: { x: 70, z: -70 },
      treeCount: 34, rockCount: 95
    },
    knin: {
      id: 'knin',
      name: { hr: 'Knin (Tvrđava i krš)', de: 'Knin (Festung & Karst)', en: 'Knin (Fortress & Karst)' },
      biome: 'karst',
      sky: 0x62a4e0, fog: 0x99bddb, fogDist: [125, 320],
      sunColor: 0xfff7dc, sunInt: 1.38, ambInt: 0.62,
      hasRiver: false, hasSea: false, bridges: [],
      hasRoads: true,
      hills: [
        { x:   0, z:   0, r: 24, h: 11.5 },
        { x: -70, z: -65, r: 28, h: 13.0 },
        { x:  70, z:  65, r: 28, h: 13.0 }
      ],
      pSpawn: { x: 0, z: 74 }, eSpawn: { x: 0, z: -74 },
      treeCount: 30, rockCount: 90
    },
    bosnia: {
      id: 'bosnia',
      name: { hr: 'Zapadna Bosna (Planine i doline)', de: 'Westbosnien (Berge & Täler)', en: 'Western Bosnia (Mountains & Valleys)' },
      biome: 'grass',
      sky: 0x76a3c7, fog: 0x8fb0c9, fogDist: [110, 290],
      sunColor: 0xfff0d4, sunInt: 1.2, ambInt: 0.6,
      hasRiver: true, hasSea: false,
      bridges: [
        { u: -52, halfW: 10, halfL: 16 },
        { u:   0, halfW: 10, halfL: 16 },
        { u:  52, halfW: 10, halfL: 16 }
      ],
      hills: [
        { x: -45, z: -65, r: 30, h: 14.0 },
        { x:  45, z:  65, r: 30, h: 14.0 },
        { x: -78, z:   5, r: 24, h: 10.0 },
        { x:  78, z:  -5, r: 24, h: 10.0 }
      ],
      pSpawn: { x: -72, z: 68 }, eSpawn: { x: 72, z: -68 },
      treeCount: 110, rockCount: 65
    }
  },

  _rng(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  },

  _makeGroundTextures(biome) {
    const size = 512;
    const c = document.createElement('canvas');
    c.width = size; c.height = size;
    const ctx = c.getContext('2d');

    const bCanvas = document.createElement('canvas');
    bCanvas.width = size; bCanvas.height = size;
    const bctx = bCanvas.getContext('2d');
    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, size, size);

    const palettes = {
      grass: ['#4c6e32', '#3f6028', '#5c7e3b', '#6d6342', '#3a5425'],
      karst: ['#8d8571', '#7c7461', '#a09884', '#66734b', '#6e6859'],
      urban: ['#5a5e5c', '#4f5351', '#676b68', '#525f46', '#464a48'],
      snow:  ['#dae6f0', '#c7d7e6', '#e8f1f8', '#9eb3c4', '#cfdce8'],
      coast: ['#8c8464', '#56783d', '#bda97e', '#6d884b', '#7d7356'],
      night: ['#1a2a21', '#14221a', '#213327', '#18242c', '#111d16']
    };
    const pal = palettes[biome] || palettes.grass;
    ctx.fillStyle = pal[0];
    ctx.fillRect(0, 0, size, size);

    const rand = this._rng(biome.charCodeAt(0) * 1013 + 7);

    // Velike organske mrlje (zemlja, trava, suho lišće)
    for (let i = 0; i < 420; i++) {
      const col = pal[Math.floor(rand() * pal.length)];
      const x = rand() * size;
      const y = rand() * size;
      const r = 12 + rand() * 34;
      const grad = ctx.createRadialGradient(x, y, 1, x, y, r);
      grad.addColorStop(0, col);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = 0.22 + rand() * 0.28;
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();

      // Bump reljef
      const bVal = Math.floor(105 + rand() * 50);
      bctx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
      bctx.globalAlpha = 0.22;
      bctx.beginPath();
      bctx.arc(x, y, r * 0.7, 0, Math.PI * 2);
      bctx.fill();
    }

    // Sitni detalji (vlati trave, kamenčići, zrnata tekstura)
    for (let i = 0; i < 6500; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const w = 1 + rand() * 3.5;
      const h = 1 + rand() * 4.5;
      ctx.fillStyle = pal[Math.floor(rand() * pal.length)];
      ctx.globalAlpha = 0.25 + rand() * 0.45;
      ctx.fillRect(x, y, w, h);

      const bv = rand() > 0.5 ? 175 : 85;
      bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bctx.globalAlpha = 0.28;
      bctx.fillRect(x, y, w, h);
    }

    // Suptilno poljsko cvijeće za travnate biome
    if (biome === 'grass' || biome === 'coast') {
      for (let i = 0; i < 160; i++) {
        ctx.fillStyle = rand() > 0.4 ? '#e8e4c9' : '#f2d06b';
        ctx.globalAlpha = 0.55;
        ctx.fillRect(rand() * size, rand() * size, 1.6, 1.6);
      }
    }

    ctx.globalAlpha = 1;
    bctx.globalAlpha = 1;

    const map = new THREE.CanvasTexture(c);
    map.wrapS = THREE.RepeatWrapping;
    map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(11, 11);

    const bumpMap = new THREE.CanvasTexture(bCanvas);
    bumpMap.wrapS = THREE.RepeatWrapping;
    bumpMap.wrapT = THREE.RepeatWrapping;
    bumpMap.repeat.set(11, 11);

    return { map, bumpMap };
  },

  _makeWaterTexture(isSea, isNight) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');

    ctx.fillStyle = isNight ? '#0a223b' : (isSea ? '#14749e' : '#1b6d96');
    ctx.fillRect(0, 0, 256, 256);

    const rand = this._rng(isSea ? 512 : 256);
    for (let i = 0; i < 240; i++) {
      const x = rand() * 256;
      const y = rand() * 256;
      const len = 14 + rand() * 38;
      ctx.strokeStyle = isNight ? 'rgba(90, 150, 210, 0.16)' : 'rgba(180, 235, 255, 0.22)';
      ctx.lineWidth = 1 + rand() * 2.2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + len * 0.5, y + (rand() - 0.5) * 6, x + len, y);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(10, 10);
    return tex;
  },

  build(scene, mapId = 'slavonia') {
    const def = this.LIST[mapId] || this.LIST.slavonia;
    const group = new THREE.Group();
    scene.add(group);

    scene.background = new THREE.Color(def.sky);
    scene.fog = new THREE.Fog(def.fog, def.fogDist[0], def.fogDist[1]);

    const riverHalfWidth = 9.5;
    const toUV = (x, z) => ({
      u: (x + z) * Math.SQRT1_2,
      v: (z - x) * Math.SQRT1_2
    });
    const riverCenterV = (u) => Math.sin(u * 0.032) * 9.5;

    const isOnBridge = (x, z) => {
      if (!def.bridges || !def.bridges.length) return false;
      const { u, v } = toUV(x, z);
      for (const b of def.bridges) {
        const cv = riverCenterV(b.u);
        if (Math.abs(u - b.u) <= b.halfW && Math.abs(v - cv) <= b.halfL) {
          return true;
        }
      }
      return false;
    };

    const isInRiverRaw = (x, z) => {
      if (!def.hasRiver) return false;
      const { u, v } = toUV(x, z);
      return Math.abs(v - riverCenterV(u)) < riverHalfWidth;
    };

    const isInSeaRaw = (x, z) => {
      if (!def.hasSea) return false;
      const coastline = 72 + Math.sin((z - x) * 0.035) * 14;
      return (x + z) > coastline;
    };

    const isWater = (x, z) => {
      if (isOnBridge(x, z)) return false;
      return isInRiverRaw(x, z) || isInSeaRaw(x, z);
    };

    const pSpawn = def.pSpawn || { x: -70, z: 70 };
    const eSpawn = def.eSpawn || { x: 70, z: -70 };
    const baseFlatFactor = (x, z) => {
      const d1 = Math.hypot(x - pSpawn.x, z - pSpawn.z);
      const d2 = Math.hypot(x - eSpawn.x, z - eSpawn.z);
      const d = Math.min(d1, d2);
      if (d < 26) return 0;
      if (d < 38) return (d - 26) / 12;
      return 1;
    };

    const getHeight = (x, z) => {
      if (isOnBridge(x, z)) return 0.75;

      if (def.hasRiver) {
        const { u, v } = toUV(x, z);
        const dist = Math.abs(v - riverCenterV(u));
        if (dist < riverHalfWidth + 7) {
          const t = Math.max(0, Math.min(1, (dist - riverHalfWidth) / 7));
          if (dist < riverHalfWidth) return -2.2;
          return -2.2 * (1 - t * t);
        }
      }

      if (def.hasSea) {
        const coast = 72 + Math.sin((z - x) * 0.035) * 14;
        const over = (x + z) - coast;
        if (over > 0) return -Math.min(3.5, 0.8 + over * 0.12);
        if (over > -14) return (over / -14) * 0.6;
      }

      const flat = baseFlatFactor(x, z);
      if (flat === 0) return 0;

      let h = (Math.sin(x * 0.045) * Math.cos(z * 0.045) * 0.9 + Math.sin((x + z) * 0.03) * 0.5) * flat;

      for (const hill of def.hills) {
        const d = Math.hypot(x - hill.x, z - hill.z);
        if (d < hill.r) {
          const k = Math.cos((d / hill.r) * (Math.PI / 2));
          h += hill.h * k * k * flat;
        }
      }

      const edge = Math.max(Math.abs(x), Math.abs(z));
      if (edge > 96) {
        h += ((edge - 96) / 14) * 7.5;
      }

      return Math.max(0, h);
    };

    const oreCoords = [
      { x: -46, z:  82, amount: 9000 },
      { x:  46, z: -82, amount: 9000 },
      { x: -34, z:  16, amount: 12000 },
      { x:  34, z: -16, amount: 12000 }
    ];

    const segs = 104;
    const geo = new THREE.PlaneGeometry(this.SIZE, this.SIZE, segs, segs);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const tmpCol = new THREE.Color();
    const sandCol = new THREE.Color(def.biome === 'snow' ? 0x9bb1c2 : 0xd4c295);
    const dirtCol = new THREE.Color(def.biome === 'snow' ? 0xb4c4d0 : 0x9c8867);
    const rockCol = new THREE.Color(def.biome === 'snow' ? 0xf2f8ff : 0x8f8a80);
    const baseCol = new THREE.Color(0xffffff);

    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vz = pos.getZ(i);
      const vy = getHeight(vx, vz);
      pos.setY(i, vy);

      tmpCol.copy(baseCol);

      // Pijesak / šljunak uz obalu
      if (vy < 0.45 && (def.hasRiver || def.hasSea)) {
        const t = Math.max(0, Math.min(1, (0.45 - vy) / 0.85));
        tmpCol.lerp(sandCol, t * 0.92);
      } else if (vy > 4.2) {
        // Kameniti vrhovi brda
        const t = Math.max(0, Math.min(1, (vy - 4.2) / 5.5));
        tmpCol.lerp(rockCol, t * 0.85);
      }

      // Utabana zemlja oko baza i polja rude
      const dBase = Math.min(Math.hypot(vx + 70, vz - 70), Math.hypot(vx - 70, vz + 70));
      if (dBase < 24) {
        tmpCol.lerp(dirtCol, (1 - dBase / 24) * 0.32);
      }
      for (const oc of oreCoords) {
        const dOre = Math.hypot(vx - oc.x, vz - oc.z);
        if (dOre < 11) {
          tmpCol.lerp(dirtCol, (1 - dOre / 11) * 0.62);
        }
      }

      colors[i * 3] = tmpCol.r;
      colors[i * 3 + 1] = tmpCol.g;
      colors[i * 3 + 2] = tmpCol.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    const gTex = this._makeGroundTextures(def.biome);
    const groundMat = new THREE.MeshStandardMaterial({
      map: gTex.map,
      bumpMap: gTex.bumpMap,
      bumpScale: 0.35,
      vertexColors: true,
      roughness: 0.92,
      metalness: 0.03
    });
    const groundMesh = new THREE.Mesh(geo, groundMat);
    groundMesh.receiveShadow = true;
    groundMesh.name = 'ground';
    group.add(groundMesh);

    let waterMesh = null;
    let waterTex = null;
    if (def.hasRiver || def.hasSea) {
      const wGeo = new THREE.PlaneGeometry(this.SIZE, this.SIZE, 1, 1);
      wGeo.rotateX(-Math.PI / 2);
      waterTex = this._makeWaterTexture(def.hasSea, def.biome === 'night');
      const wMat = new THREE.MeshStandardMaterial({
        map: waterTex,
        color: def.biome === 'night' ? 0x1e4d7a : (def.hasSea ? 0x45b3e0 : 0x3b9ec7),
        roughness: 0.14,
        metalness: 0.52,
        transparent: true,
        opacity: 0.84
      });
      waterMesh = new THREE.Mesh(wGeo, wMat);
      waterMesh.position.y = -0.52;
      group.add(waterMesh);
    }

    const bridges = [];
    if (def.bridges && def.bridges.length) {
      const deckMat = new THREE.MeshStandardMaterial({ color: 0x575c61, roughness: 0.88 });
      const stripeMat = new THREE.MeshStandardMaterial({ color: 0xe6d89c, roughness: 0.7 });
      const railMat = new THREE.MeshStandardMaterial({ color: 0x33383d, roughness: 0.55, metalness: 0.5 });
      const pillarMat = new THREE.MeshStandardMaterial({ color: 0x6f7478, roughness: 0.9 });

      for (const b of def.bridges) {
        const cv = riverCenterV(b.u);
        const bx = (b.u - cv) * Math.SQRT1_2;
        const bz = (b.u + cv) * Math.SQRT1_2;
        const bg = new THREE.Group();
        bg.position.set(bx, 0.65, bz);
        bg.rotation.y = -Math.PI / 4;

        const deck = new THREE.Mesh(new THREE.BoxGeometry(b.halfW * 2.1, 0.65, b.halfL * 2.4), deckMat);
        deck.receiveShadow = true;
        deck.castShadow = true;
        bg.add(deck);

        // Pristupne ceste na obje obale poravnate s osi mosta
        const approachMat = new THREE.MeshStandardMaterial({ color: 0x3b4046, roughness: 0.94 });
        const appRoad = new THREE.Mesh(new THREE.PlaneGeometry(b.halfW * 1.4, 24), approachMat);
        appRoad.rotation.x = -Math.PI / 2;
        appRoad.position.set(0, -0.52, 0);
        appRoad.receiveShadow = true;
        bg.add(appRoad);

        // Središnja isprekidana crta duž mosta
        for (let z = -b.halfL - 4; z < b.halfL + 4; z += 4.5) {
          const st = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.06, 2.2), stripeMat);
          st.position.set(0, 0.35, z);
          bg.add(st);
        }

        // Ograde i stupovi u vodi
        for (const side of [-1, 1]) {
          const rail = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.1, b.halfL * 2), railMat);
          rail.position.set(side * (b.halfW - 0.35), 0.72, 0);
          rail.castShadow = true;
          bg.add(rail);

          for (const pz of [-b.halfL * 0.55, 0, b.halfL * 0.55]) {
            const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.95, 3.2, 8), pillarMat);
            pil.position.set(side * (b.halfW - 1.5), -1.7, pz);
            bg.add(pil);
          }
        }
        group.add(bg);
        bridges.push({ ...b, x: bx, z: bz });
      }
    }

    if (def.hasRoads) {
      const roadMat = new THREE.MeshStandardMaterial({ color: 0x34383d, roughness: 0.92 });
      const r1 = new THREE.Mesh(new THREE.PlaneGeometry(14, 175), roadMat);
      r1.rotation.x = -Math.PI / 2;
      r1.position.y = 0.08;
      r1.receiveShadow = true;
      group.add(r1);
      const r2 = new THREE.Mesh(new THREE.PlaneGeometry(175, 14), roadMat);
      r2.rotation.x = -Math.PI / 2;
      r2.position.y = 0.09;
      r2.receiveShadow = true;
      group.add(r2);
    }

    // Polja rude (sa zemljanom jamom ispod i sjajnim kristalima)
    const oreFields = [];
    const oreMat = new THREE.MeshStandardMaterial({
      color: 0xf4c430,
      emissive: 0x7d5400,
      emissiveIntensity: 0.42,
      roughness: 0.25,
      metalness: 0.78
    });
    const oreGeo = new THREE.OctahedronGeometry(1.15, 0);
    const pitMat = new THREE.MeshStandardMaterial({
      color: 0x4a3d2a,
      roughness: 0.98,
      transparent: true,
      opacity: 0.75
    });

    for (const oc of oreCoords) {
      if (isWater(oc.x, oc.z)) continue;
      const og = new THREE.Group();
      const pit = new THREE.Mesh(new THREE.CircleGeometry(8.5, 16), pitMat);
      pit.rotation.x = -Math.PI / 2;
      pit.position.set(oc.x, getHeight(oc.x, oc.z) + 0.05, oc.z);
      pit.receiveShadow = true;
      group.add(pit);

      const crystals = [];
      for (let i = 0; i < 18; i++) {
        const ang = (i / 18) * Math.PI * 2 + (i % 3) * 0.4;
        const rad = (i === 0) ? 0 : 1.8 + (i % 4) * 2.0;
        const cx = oc.x + Math.cos(ang) * rad;
        const cz = oc.z + Math.sin(ang) * rad;
        const cy = getHeight(cx, cz);
        const m = new THREE.Mesh(oreGeo, oreMat);
        m.position.set(cx, cy + 0.65, cz);
        m.scale.set(0.75 + (i % 3) * 0.35, 1.05 + (i % 2) * 0.55, 0.75 + (i % 3) * 0.3);
        m.rotation.set(0.25, ang, 0.18);
        m.castShadow = true;
        og.add(m);
        crystals.push(m);
      }
      group.add(og);
      oreFields.push({ x: oc.x, z: oc.z, amount: oc.amount, maxAmount: oc.amount, mesh: og, crystals });
    }

    const neutrals = [];
    const addNeutral = (type, x, z) => {
      if (isWater(x, z)) return;
      const y = getHeight(x, z);
      const ng = new THREE.Group();
      ng.position.set(x, y, z);

      if (type === 'oil') {
        const base = new THREE.Mesh(
          new THREE.BoxGeometry(4.6, 1.1, 4.6),
          new THREE.MeshStandardMaterial({ color: 0x454b52, roughness: 0.85 })
        );
        base.position.y = 0.55;
        const tower = new THREE.Mesh(
          new THREE.ConeGeometry(1.6, 6.4, 4),
          new THREE.MeshStandardMaterial({ color: 0x262b30, metalness: 0.65, roughness: 0.4 })
        );
        tower.position.y = 4.2;
        const tank = new THREE.Mesh(
          new THREE.CylinderGeometry(0.9, 0.9, 2.2, 10),
          new THREE.MeshStandardMaterial({ color: 0x7f8c8d, metalness: 0.5, roughness: 0.5 })
        );
        tank.position.set(1.6, 1.6, 1.3);
        const flag = new THREE.Mesh(
          new THREE.BoxGeometry(1.8, 0.9, 0.15),
          new THREE.MeshStandardMaterial({ color: 0xf1c40f, emissive: 0x554400 })
        );
        flag.position.set(1.1, 7.4, 0);
        flag.name = 'flag';
        ng.add(base, tower, tank, flag);
      } else if (type === 'hospital') {
        const body = new THREE.Mesh(
          new THREE.BoxGeometry(6.6, 3.6, 5.4),
          new THREE.MeshStandardMaterial({ color: 0xecf0f1, roughness: 0.72 })
        );
        body.position.y = 1.8;
        const crossMat = new THREE.MeshStandardMaterial({ color: 0xe74c3c, emissive: 0x550000 });
        const c1 = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.2, 0.7), crossMat);
        const c2 = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.2, 2.2), crossMat);
        c1.position.y = 3.7; c2.position.y = 3.7;
        const flag = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.8, 0.15), crossMat.clone());
        flag.position.set(2.5, 4.5, 0);
        flag.name = 'flag';
        ng.add(body, c1, c2, flag);
      } else {
        const walls = new THREE.Mesh(
          new THREE.BoxGeometry(5.2, 3.4, 4.4),
          new THREE.MeshStandardMaterial({ color: 0xd8cec4, roughness: 0.88 })
        );
        walls.position.y = 1.7;
        const roof = new THREE.Mesh(
          new THREE.ConeGeometry(4.15, 2.3, 4),
          new THREE.MeshStandardMaterial({ color: 0xa23c2d, roughness: 0.82 })
        );
        roof.position.y = 4.55;
        roof.rotation.y = Math.PI / 4;
        const door = new THREE.Mesh(
          new THREE.BoxGeometry(0.95, 1.7, 0.15),
          new THREE.MeshStandardMaterial({ color: 0x4a3525, roughness: 0.9 })
        );
        door.position.set(0, 0.85, 2.22);
        const flag = new THREE.Mesh(
          new THREE.BoxGeometry(1.4, 0.7, 0.15),
          new THREE.MeshStandardMaterial({ color: 0xbdc3c7 })
        );
        flag.position.set(0, 6.2, 0);
        flag.name = 'flag';
        ng.add(walls, roof, door, flag);
      }

      ng.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      group.add(ng);

      neutrals.push({
        id: 'n_' + neutrals.length,
        type, x, z,
        hp: type === 'house' ? 750 : 900,
        maxHp: type === 'house' ? 750 : 900,
        owner: 'neutral',
        garrison: [],
        capacity: 4,
        radius: 3.8,
        mesh: ng
      });
    };

    addNeutral('oil', -52, -16);
    addNeutral('oil',  52,  16);
    addNeutral('hospital', -12, -32);
    const housePts = def.extraHouses
      ? [[-16, 16], [16, -16], [-16, -16], [16, 16], [-34, 24], [34, -24], [-34, -24], [34, 24], [0, 28], [0, -28]]
      : def.hasRoads
        ? [[-16, 16], [16, -16], [-16, -16], [16, 16], [-32, 34], [32, -34]]
        : [[-22, 30], [22, -30], [-48, 22], [48, -22]];
    housePts.forEach(([hx, hz]) => addNeutral('house', hx, hz));

    // Priroda: višeslojni borovi, hrastovi, grmlje i grupe stijena
    const obstacles = [];
    const rand = this._rng(mapId.split('').reduce((a, b) => a + b.charCodeAt(0), 17));
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x523728, roughness: 0.95 });
    const leafHex1 = def.biome === 'snow' ? 0x2a543c : (def.biome === 'night' ? 0x152e1c : 0x2c6429);
    const leafHex2 = def.biome === 'snow' ? 0x356649 : (def.biome === 'night' ? 0x1d3b25 : 0x3d7a33);
    const leafMat1 = new THREE.MeshStandardMaterial({ color: leafHex1, roughness: 0.88 });
    const leafMat2 = new THREE.MeshStandardMaterial({ color: leafHex2, roughness: 0.85 });
    const snowCapMat = new THREE.MeshStandardMaterial({ color: 0xeef6fc, roughness: 0.72 });
    const rockMat = new THREE.MeshStandardMaterial({
      color: def.biome === 'karst' ? 0xa39f95 : (def.biome === 'night' ? 0x3b444e : 0x767c82),
      roughness: 0.92
    });

    const isClearForProp = (x, z) => {
      if (Math.abs(x) > 96 || Math.abs(z) > 96) return false;
      if (isWater(x, z) || isOnBridge(x, z)) return false;
      if (Math.hypot(x + 70, z - 70) < 30 || Math.hypot(x - 70, z + 70) < 30) return false;
      if (def.hasRoads && (Math.abs(x) < 11 || Math.abs(z) < 11)) return false;
      for (const o of oreFields) if (Math.hypot(x - o.x, z - o.z) < 12) return false;
      for (const n of neutrals) if (Math.hypot(x - n.x, z - n.z) < 10) return false;
      for (const b of bridges) if (Math.hypot(x - b.x, z - b.z) < 18) return false;
      return true;
    };

    const trunkGeo = new THREE.CylinderGeometry(0.24, 0.42, 2.4, 6);
    const pineBot = new THREE.ConeGeometry(2.15, 2.7, 7);
    const pineMid = new THREE.ConeGeometry(1.65, 2.4, 7);
    const pineTop = new THREE.ConeGeometry(1.1, 2.0, 7);
    const oakBlob = new THREE.DodecahedronGeometry(1.45, 1);

    for (let i = 0; i < def.treeCount; i++) {
      const tx = (rand() - 0.5) * 190;
      const tz = (rand() - 0.5) * 190;
      if (!isClearForProp(tx, tz)) continue;
      const ty = getHeight(tx, tz);
      const tg = new THREE.Group();
      tg.position.set(tx, ty, tz);

      const sc = 0.72 + rand() * 0.72;
      const lMat = rand() > 0.5 ? leafMat1 : leafMat2;
      const trunk = new THREE.Mesh(trunkGeo, trunkMat);
      trunk.position.y = 1.15 * sc;
      trunk.scale.setScalar(sc);
      trunk.castShadow = true;
      tg.add(trunk);

      const isPine = def.biome === 'snow' || rand() > 0.42;
      if (isPine) {
        const c1 = new THREE.Mesh(pineBot, lMat);
        c1.position.y = 2.6 * sc; c1.scale.setScalar(sc); c1.castShadow = true;
        const c2 = new THREE.Mesh(pineMid, leafMat2);
        c2.position.y = 4.1 * sc; c2.scale.setScalar(sc); c2.rotation.y = 0.6; c2.castShadow = true;
        const c3 = new THREE.Mesh(pineTop, lMat);
        c3.position.y = 5.4 * sc; c3.scale.setScalar(sc); c3.rotation.y = 1.2; c3.castShadow = true;
        tg.add(c1, c2, c3);

        if (def.biome === 'snow') {
          const cap = new THREE.Mesh(new THREE.ConeGeometry(1.0, 1.5, 7), snowCapMat);
          cap.position.y = 5.9 * sc; cap.scale.setScalar(sc);
          tg.add(cap);
        }
      } else {
        const b1 = new THREE.Mesh(oakBlob, lMat);
        b1.position.set(0, 3.3 * sc, 0); b1.scale.setScalar(sc * 1.1); b1.castShadow = true;
        const b2 = new THREE.Mesh(oakBlob, leafMat2);
        b2.position.set(0.8 * sc, 2.9 * sc, 0.5 * sc); b2.scale.setScalar(sc * 0.8); b2.castShadow = true;
        const b3 = new THREE.Mesh(oakBlob, leafMat1);
        b3.position.set(-0.7 * sc, 3.0 * sc, -0.4 * sc); b3.scale.setScalar(sc * 0.78); b3.castShadow = true;
        tg.add(b1, b2, b3);
      }

      group.add(tg);
    }

    // Grupe stijena
    const rockGeo = new THREE.DodecahedronGeometry(1.5, 0);
    for (let i = 0; i < def.rockCount; i++) {
      const rx = (rand() - 0.5) * 190;
      const rz = (rand() - 0.5) * 190;
      if (!isClearForProp(rx, rz)) continue;
      const ry = getHeight(rx, rz);
      const rScale = 0.65 + rand() * 1.45;
      const rg = new THREE.Group();
      rg.position.set(rx, ry, rz);

      const mainR = new THREE.Mesh(rockGeo, rockMat);
      mainR.position.y = rScale * 0.42;
      mainR.scale.set(rScale * 1.25, rScale * 0.72, rScale);
      mainR.rotation.set(rand() * 3, rand() * 3, rand() * 3);
      mainR.castShadow = true;
      mainR.receiveShadow = true;
      rg.add(mainR);

      if (rScale > 1.0) {
        const subR = new THREE.Mesh(rockGeo, rockMat);
        subR.position.set(rScale * 0.9, rScale * 0.25, rScale * 0.4);
        subR.scale.set(rScale * 0.55, rScale * 0.45, rScale * 0.5);
        subR.rotation.set(rand() * 3, rand() * 3, rand() * 3);
        subR.castShadow = true;
        rg.add(subR);
      }

      group.add(rg);
      if (rScale > 1.35) obstacles.push({ x: rx, z: rz, r: rScale * 1.45 });
    }

    const mmCache = document.createElement('canvas');
    mmCache.width = 140; mmCache.height = 140;
    const mctx = mmCache.getContext('2d');
    const bgMap = {
      grass: '#3b5c2b', karst: '#7b7462', urban: '#505452',
      snow: '#c0d2e0', coast: '#787e54', night: '#122019'
    };
    mctx.fillStyle = bgMap[def.biome] || '#3b5c2b';
    mctx.fillRect(0, 0, 140, 140);

    for (let py = 0; py < 140; py += 2) {
      for (let px = 0; px < 140; px += 2) {
        const wx = (px / 140 - 0.5) * this.SIZE;
        const wz = (py / 140 - 0.5) * this.SIZE;
        if (isOnBridge(wx, wz)) {
          mctx.fillStyle = '#9aa0a6';
          mctx.fillRect(px, py, 2, 2);
        } else if (isWater(wx, wz)) {
          mctx.fillStyle = def.hasSea ? '#146a99' : '#1b5f8a';
          mctx.fillRect(px, py, 2, 2);
        } else {
          const h = getHeight(wx, wz);
          if (h > 5.5) {
            mctx.fillStyle = 'rgba(255,255,255,0.18)';
            mctx.fillRect(px, py, 2, 2);
          }
        }
      }
    }

    const isPassable = (x, z, isAir = false) => {
      if (Math.abs(x) > 103 || Math.abs(z) > 103) return false;
      if (isAir) return true;
      if (isWater(x, z)) return false;
      if (getHeight(x, z) > 10.5) return false;
      for (const ob of obstacles) {
        if (Math.hypot(x - ob.x, z - ob.z) < ob.r) return false;
      }
      return true;
    };

    return {
      id: def.id,
      def,
      size: this.SIZE,
      half: this.HALF,
      group,
      groundMesh,
      waterMesh,
      bridges,
      oreFields,
      neutrals,
      obstacles,
      playerSpawn: pSpawn,
      enemySpawn:  eSpawn,
      getHeight,
      isWater,
      isOnBridge,
      isPassable,
      update(dt, time) {
        if (waterMesh) {
          waterMesh.position.y = -0.52 + Math.sin(time * 1.8) * 0.08;
          if (waterTex) {
            waterTex.offset.x = (time * 0.045) % 1;
            waterTex.offset.y = (time * 0.032) % 1;
          }
          if (waterMesh.material && waterMesh.material.emissiveIntensity !== undefined) {
            waterMesh.material.emissiveIntensity = 0.14 + Math.sin(time * 2.4) * 0.06;
          }
        }
      },
      drawMinimapBg(ctx, w, h) {
        ctx.drawImage(mmCache, 0, 0, w, h);
      }
    };
  }
};


  // v33: Okolica po misiji (ruševine, zapaljena zgarišta, šume, brda/doline)
  window.RTS.MAPS.buildMissionProps = function(scene, map, mission) {
    if (!scene || !map || !mission) return [];
    const props = [];
    const isUrban = ['urban', 'vukovar', 'dubrovnik'].includes(map.id);
    const isMountain = ['dinara', 'knin', 'bosnia', 'lika'].includes(map.id);
    const hasRuins = isUrban || ['sabotage_extract', 'siege_surrender', 'counter_battery', 'destroy_all'].includes(mission.objType);

    // Zapaljena zgarišta i dim koji se diže
    const fireCount = isUrban ? 5 : 3;
    for (let i = 0; i < fireCount; i++) {
      const ang = (i / fireCount) * Math.PI * 2 + 0.5;
      const rad = 22 + (i % 3) * 18;
      const fx = Math.max(-88, Math.min(88, (map.enemySpawn.x * 0.45) + Math.cos(ang) * rad));
      const fz = Math.max(-88, Math.min(88, (map.enemySpawn.z * 0.45) + Math.sin(ang) * rad));
      if (map.isWater(fx, fz)) continue;
      const fy = map.getHeight(fx, fz);

      const g = new THREE.Group();
      const scorch = new THREE.Mesh(
        new THREE.CircleGeometry(4.2 + (i % 2) * 1.5, 16),
        new THREE.MeshBasicMaterial({ color: 0x18191c, transparent: true, opacity: 0.78 })
      );
      scorch.rotation.x = -Math.PI / 2;
      scorch.position.y = 0.06;
      g.add(scorch);

      if (hasRuins) {
        const wall = new THREE.Mesh(
          new THREE.BoxGeometry(3.4, 2.2 + (i % 2) * 1.4, 0.9),
          new THREE.MeshStandardMaterial({ color: 0x4a4e54, roughness: 0.95 })
        );
        wall.position.set(0, 1.1, 0);
        wall.rotation.y = i * 0.9;
        g.add(wall);
      }

      const flame = new THREE.Mesh(
        new THREE.ConeGeometry(1.1, 2.6, 7),
        new THREE.MeshBasicMaterial({ color: 0xff6d00, transparent: true, opacity: 0.85 })
      );
      flame.position.set(0, 1.5, 0);
      flame.name = 'flame';
      g.add(flame);

      g.position.set(fx, fy, fz);
      scene.add(g);
      props.push({ group: g, x: fx, z: fz, phase: i * 1.3 });
    }

    // Dodatne šumske/brdsko-dolske skupine uz bokove
    if (isMountain) {
      for (let i = 0; i < 6; i++) {
        const rx = -70 + i * 28;
        const rz = (i % 2 === 0 ? -1 : 1) * 52;
        if (map.isWater(rx, rz)) continue;
        const ridge = new THREE.Mesh(
          new THREE.ConeGeometry(9.5, 6.5, 6),
          new THREE.MeshStandardMaterial({ color: 0x5c6670, roughness: 0.92 })
        );
        ridge.position.set(rx, map.getHeight(rx, rz) + 2.2, rz);
        scene.add(ridge);
        props.push({ group: ridge, x: rx, z: rz, phase: i });
      }
    }

    return props;
  };


  // v34: Potpuna obnova krajolika i taktičkih zona po misiji
  window.RTS.MAPS.buildFullLandscape = function(scene, map, mission) {
    if (!scene || !map) return [];
    const props = [];
    const mid = map.id;
    const isNight = mid === 'night' || (mission && (mission.mutators || []).includes('night'));
    const isSnow = mid === 'lika' || (mission && (mission.mutators || []).includes('snow'));
    const isUrban = ['urban', 'vukovar', 'dubrovnik'].includes(mid);
    const isKarst = ['dinara', 'knin', 'bosnia', 'maslenica'].includes(mid);

    // 1. Guste šumske enklave (tamniji krošnji + zaklon)
    if (!isUrban) {
      const treeMat = new THREE.MeshStandardMaterial({
        color: isSnow ? 0xd9e8f2 : (isNight ? 0x1b3326 : 0x264d2b),
        roughness: 0.9
      });
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        const r = 34 + (i % 3) * 20;
        const tx = Math.max(-92, Math.min(92, Math.cos(a) * r));
        const tz = Math.max(-92, Math.min(92, Math.sin(a) * r));
        if (map.isWater(tx, tz)) continue;
        const g = new THREE.Group();
        for (let k = 0; k < 3; k++) {
          const cone = new THREE.Mesh(new THREE.ConeGeometry(2.4 + k * 0.4, 5.2 + k, 6), treeMat);
          cone.position.set((k - 1) * 2.3, 2.5, (k % 2) * 1.6);
          g.add(cone);
        }
        g.position.set(tx, map.getHeight(tx, tz), tz);
        scene.add(g);
        props.push({ group: g, x: tx, z: tz, phase: i * 0.7 });
      }
    }

    // 2. Gradski blokovi, barikade i srušene zgrade
    if (isUrban) {
      const ruinMat = new THREE.MeshStandardMaterial({ color: 0x3b4048, roughness: 0.95 });
      const rubbleMat = new THREE.MeshStandardMaterial({ color: 0x5c5852, roughness: 1.0 });
      for (let i = 0; i < 10; i++) {
        const rx = -75 + (i % 5) * 37;
        const rz = (i < 5 ? -1 : 1) * 42;
        if (map.isWater(rx, rz)) continue;
        const g = new THREE.Group();
        const wallA = new THREE.Mesh(new THREE.BoxGeometry(7.5, 4.8 - (i % 3) * 1.1, 1.4), ruinMat);
        wallA.position.set(0, 2.0, 0);
        g.add(wallA);
        const pile = new THREE.Mesh(new THREE.DodecahedronGeometry(2.8, 0), rubbleMat);
        pile.position.set(2.8, 1.1, 1.2);
        g.add(pile);
        g.position.set(rx, map.getHeight(rx, rz), rz);
        scene.add(g);
        props.push({ group: g, x: rx, z: rz, phase: i * 1.1 });
      }
    }

    // 3. Planinski grebeni i doline
    if (isKarst) {
      const rockMat = new THREE.MeshStandardMaterial({ color: isSnow ? 0xcfdbe6 : 0x676f78, roughness: 0.94 });
      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + 0.3;
        const kx = Math.cos(ang) * 68;
        const kz = Math.sin(ang) * 68;
        if (map.isWater(kx, kz)) continue;
        const crag = new THREE.Mesh(new THREE.ConeGeometry(10.5, 9.5 + (i % 3) * 3, 5), rockMat);
        crag.position.set(kx, map.getHeight(kx, kz) + 3.5, kz);
        scene.add(crag);
        props.push({ group: crag, x: kx, z: kz, phase: i * 0.9 });
      }
    }

    // 4. Kontrolne točke (3 taktičke zone na mapi za control_points / bridgehead / siege_surrender)
    if (mission && ['control_points', 'bridgehead', 'siege_surrender'].includes(mission.objType)) {
      const coords = [
        { x: 0, z: 0 },
        { x: -36, z: -18 },
        { x: 36, z: 18 }
      ];
      coords.forEach((c, idx) => {
        if (map.isWater(c.x, c.z)) return;
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(8.5, 10.2, 32),
          new THREE.MeshBasicMaterial({ color: 0xf1c40f, side: THREE.DoubleSide, transparent: true, opacity: 0.72 })
        );
        ring.rotation.x = -Math.PI / 2;
        ring.position.set(c.x, map.getHeight(c.x, c.z) + 0.25, c.z);
        scene.add(ring);
        props.push({ group: ring, x: c.x, z: c.z, phase: idx * 2.0, isZone: true });
      });
    }

    // 5. Noćni reflektori / signalne vatre
    if (isNight) {
      for (let i = 0; i < 4; i++) {
        const lx = -50 + i * 33;
        const lz = (i % 2 === 0 ? -1 : 1) * 26;
        const beacon = new THREE.Mesh(
          new THREE.CylinderGeometry(0.35, 0.7, 7.5, 6),
          new THREE.MeshBasicMaterial({ color: 0xffb703 })
        );
        beacon.position.set(lx, map.getHeight(lx, lz) + 3.5, lz);
        scene.add(beacon);
        props.push({ group: beacon, x: lx, z: lz, phase: i * 1.5 });
      }
    }

    return props;
  };
