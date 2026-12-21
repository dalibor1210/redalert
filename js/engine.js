window.RTS = window.RTS || {};
window.RTS.ENGINE = (() => {
  const DATA = window.RTS.DATA, I18N = window.RTS.I18N, AUDIO = window.RTS.AUDIO, MAPS = window.RTS.MAPS, MODELS = window.RTS.MODELS3D, AIR = window.RTS.AIRFORCE, MISSIONS = window.RTS.MISSIONS;
  const SAVE_KEY = 'rts_saves_v1', PROG_KEY = 'rts_progress_v1', FOG_N = 56;
  const E = {
    scene: null, camera: null, renderer: null, sunLight: null, ambLight: null, raycaster: new THREE.Raycaster(), map: null,
    running: false, paused: false, time: 0, lastFrame: 0, autosaveTimer: 60, nextId: 1,
    mode: 'skirmish', mission: null, mapId: 'slavonia', difficulty: 'easy', diffCfg: DATA.DIFFICULTY.easy,
    playerFaction: 'hv', enemyFaction: 'sv', fogEnabled: true,
    credits: { hv: 6000, sv: 6000 }, power: { hv: { gen: 0, use: 0 }, sv: { gen: 0, use: 0 } }, supportCd: { hv: {}, sv: {} },
    buildings: [], units: [], projectiles: [], effects: [], crates: [], baseFlags: [], selected: [], selectedHouse: null,
    activeCat: 'building', placingType: null, placeGhost: null, supportAim: null, toolMode: null, boxMode: false,
    camTarget: new THREE.Vector3(-60, 0, 60), camDist: 72, camAngle: Math.PI * 0.25, camPitch: 0.78, keys: {},
    pointerDown: false, dragKind: null, pStart: { x: 0, y: 0 }, pLast: { x: 0, y: 0 }, pinchDist: 0,
    fogGrid: new Uint8Array(FOG_N * FOG_N), fogTimer: 0, aiTimer: 6, aiWaveTimer: 30, crateTimer: 28, oilTimer: 0,
    stats: { kills: 0, lost: 0, built: 0 }, surviveLeft: 0, endShown: false,
    menuCampFaction: 'hv', menuCampDiff: 'easy', menuSkFaction: 'hv', menuSkDiff: 'easy', menuSkRes: 6000, briefingMission: null,
    init() {
      this._initThree(); this._initMenuUI(); this._initHudUI(); this._initInput(); I18N.applyDOM();
      this.renderMissionList(); this.renderSaveSlots('save-slots-menu', false);
      this.lastFrame = performance.now(); requestAnimationFrame(t => this._loop(t));
    },
    _initThree() {
      const canvas = document.getElementById('game-canvas');
      this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.setSize(window.innerWidth, window.innerHeight);
      this.renderer.shadowMap.enabled = true; this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      this.scene = new THREE.Scene(); this.scene.background = new THREE.Color(0x0b1015);
      this.camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 1, 520);
      this.ambLight = new THREE.HemisphereLight(0xdbeeff, 0x3b4d32, 0.62); this.scene.add(this.ambLight);
      this.sunLight = new THREE.DirectionalLight(0xfff5e0, 1.2); this.sunLight.position.set(75, 110, 55); this.sunLight.castShadow = true; this.scene.add(this.sunLight);
      window.addEventListener('resize', () => { this.camera.aspect = window.innerWidth / window.innerHeight; this.camera.updateProjectionMatrix(); this.renderer.setSize(window.innerWidth, window.innerHeight); });
    },
    getHeight(x, z) { return this.map ? this.map.getHeight(x, z) : 0; },
    _initMenuUI() {
      document.querySelectorAll('.lang-btn').forEach(btn => btn.addEventListener('click', () => { AUDIO.playSfx('click'); I18N.setLang(btn.dataset.lang); this.renderMissionList(); this._updateMapSelectNames(); if (this.running) this.renderBuildGrid(); }));
      document.querySelectorAll('.tab-btn').forEach(btn => btn.addEventListener('click', () => { AUDIO.playSfx('click'); document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active')); document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active')); btn.classList.add('active'); const p = document.getElementById('tab-' + btn.dataset.tab); if (p) p.classList.add('active'); if (btn.dataset.tab === 'saves') this.renderSaveSlots('save-slots-menu', false); }));
      this._bindSegGroup('#camp-faction-group', 'faction', v => { this.menuCampFaction = v; this.renderMissionList(); });
      this._bindSegGroup('#camp-diff-group', 'diff', v => { this.menuCampDiff = v; });
      this._bindSegGroup('#sk-faction', 'val', v => { this.menuSkFaction = v; });
      this._bindSegGroup('#sk-diff', 'val', v => { this.menuSkDiff = v; });
      this._bindSegGroup('#sk-res', 'val', v => { this.menuSkRes = Number(v); });
      document.getElementById('btn-start-skirmish').addEventListener('click', () => { AUDIO.init(); AUDIO.playSfx('click'); this.startSkirmish({ faction: this.menuSkFaction, difficulty: this.menuSkDiff, credits: this.menuSkRes, mapId: document.getElementById('sk-map').value, fog: document.getElementById('sk-fog').checked }); });
      this._bindSegGroup('#br-diff', 'val', v => { this.menuCampDiff = v; });
      document.getElementById('btn-br-cancel').addEventListener('click', () => document.getElementById('briefing-modal').classList.add('hidden'));
      document.getElementById('btn-br-launch').addEventListener('click', () => { AUDIO.init(); AUDIO.playSfx('click'); document.getElementById('briefing-modal').classList.add('hidden'); if (this.briefingMission) this.startMission(this.briefingMission.id, this.menuCampDiff); });
      document.getElementById('btn-export-json').addEventListener('click', () => this.exportJSON());
      document.getElementById('btn-import-json').addEventListener('click', () => this.importJSON());
      this._updateMapSelectNames();
    },
    _bindSegGroup(sel, attr, cb) { const w = document.querySelector(sel); if (!w) return; w.querySelectorAll('.seg-btn').forEach(btn => btn.addEventListener('click', () => { AUDIO.playSfx('click'); w.querySelectorAll('.seg-btn').forEach(b => b.classList.remove('active')); btn.classList.add('active'); cb(btn.dataset[attr]); })); },
    _updateMapSelectNames() { const sel = document.getElementById('sk-map'); if (!sel) return; Array.from(sel.options).forEach(opt => { const m = MAPS.LIST[opt.value]; if (m) opt.textContent = m.name[I18N.lang] || m.name.hr; }); },
    getProgress() { try { return JSON.parse(localStorage.getItem(PROG_KEY) || '{}'); } catch (_) { return {}; } },
    saveMissionStar(id, stars) { const p = this.getProgress(); p[id] = Math.max(p[id] || 0, stars); localStorage.setItem(PROG_KEY, JSON.stringify(p)); this.renderMissionList(); },
    renderMissionList() {
      const el = document.getElementById('mission-list'); if (!el) return;
      const lang = I18N.lang, prog = this.getProgress(), list = MISSIONS.getByFaction(this.menuCampFaction);
      el.innerHTML = '';
      list.forEach(m => {
        const st = prog[m.id] || 0, md = MAPS.LIST[m.map] || MAPS.LIST.slavonia;
        const tile = document.createElement('button'); tile.className = 'mission-tile';
        tile.innerHTML = `<div class="m-top"><span>#${String(m.id).padStart(2, '0')}</span><span>${st ? '⭐'.repeat(st) : '☆☆☆'}</span></div><div class="m-name">${m.title[lang] || m.title.hr}</div><div class="m-map">${(md.name[lang] || md.name.hr).split('(')[0].trim()}</div>`;
        tile.addEventListener('click', () => { AUDIO.playSfx('click'); this.openBriefing(m); });
        el.appendChild(tile);
      });
    },
    openBriefing(m) {
      this.briefingMission = m; const lang = I18N.lang, md = MAPS.LIST[m.map] || MAPS.LIST.slavonia;
      document.getElementById('br-num').textContent = `MISIJA ${String(m.id).padStart(2, '0')} • ${m.faction.toUpperCase()}`;
      document.getElementById('br-title').textContent = m.title[lang] || m.title.hr;
      document.getElementById('br-desc').textContent = m.desc[lang] || m.desc.hr;
      document.getElementById('br-map').textContent = md.name[lang] || md.name.hr;
      document.getElementById('br-obj').textContent = MISSIONS.getObjText(m, lang);
      document.getElementById('br-units').textContent = [...new Set(m.pUnits)].map(uid => DATA.UNITS[uid] ? DATA.getUnitName(DATA.UNITS[uid], m.faction, lang) : uid).join(', ');
      document.getElementById('briefing-modal').classList.remove('hidden');
    },
    _initHudUI() {
      document.getElementById('btn-music').addEventListener('click', () => AUDIO.toggleMusic());
      document.getElementById('btn-save-open').addEventListener('click', () => { this.paused = true; this.renderSaveSlots('save-slots-ingame', true); document.getElementById('save-modal').classList.remove('hidden'); });
      document.getElementById('btn-save-close').addEventListener('click', () => { document.getElementById('save-modal').classList.add('hidden'); this.paused = false; });
      document.getElementById('btn-menu-open').addEventListener('click', () => this.returnToMenu());
      document.getElementById('btn-end-menu').addEventListener('click', () => this.returnToMenu());
      document.getElementById('btn-end-next').addEventListener('click', () => { document.getElementById('end-modal').classList.add('hidden'); if (this.mode === 'campaign' && this.mission) this.startMission(this.mission.id < 50 ? this.mission.id + 1 : 1, this.difficulty); else this.startSkirmish({ faction: this.playerFaction, difficulty: this.difficulty, credits: this.menuSkRes, mapId: this.mapId, fog: this.fogEnabled }); });
      document.querySelectorAll('.cmd-tab').forEach(tab => tab.addEventListener('click', () => { AUDIO.playSfx('click'); document.querySelectorAll('.cmd-tab').forEach(t => t.classList.remove('active')); tab.classList.add('active'); this.activeCat = tab.dataset.cat; this.cancelPlaceAndTools(); this.renderBuildGrid(); }));
      document.getElementById('btn-repair').addEventListener('click', () => { AUDIO.playSfx('click'); this.toggleTool('repair'); });
      document.getElementById('btn-sell').addEventListener('click', () => { AUDIO.playSfx('click'); this.toggleTool('sell'); });
      document.getElementById('qc-all').addEventListener('click', () => { this.clearSelection(); this.units.forEach(u => { if (!u.dead && u.faction === this.playerFaction && !u.def.isHarvester) this.selectEntity(u, true); }); });
      document.getElementById('qc-box').addEventListener('click', () => { this.boxMode = !this.boxMode; document.getElementById('qc-box').classList.toggle('active', this.boxMode); });
      document.getElementById('qc-base').addEventListener('click', () => { const hq = this.buildings.find(b => !b.dead && b.faction === this.playerFaction && b.typeId === 'hq'); if (hq) this.camTarget.set(hq.x, 0, hq.z); });
      document.getElementById('qc-eject').addEventListener('click', () => { if (this.selectedHouse) this.ejectHouse(this.selectedHouse); });
      document.getElementById('qc-rot').addEventListener('click', () => { this.camAngle += Math.PI / 4; });
      document.getElementById('qc-zin').addEventListener('click', () => { this.camDist = Math.max(28, this.camDist - 12); });
      document.getElementById('qc-zout').addEventListener('click', () => { this.camDist = Math.min(130, this.camDist + 12); });
      document.getElementById('qc-stop').addEventListener('click', () => { this.cancelPlaceAndTools(); this.selected.forEach(e => { if (e.kind === 'unit') { e.moveTarget = null; e.attackTarget = null; } }); });
      const mm = document.getElementById('minimap');
      mm.addEventListener('pointerdown', ev => { if (!this.map) return; const r = mm.getBoundingClientRect(); this.camTarget.set(((ev.clientX - r.left) / r.width - 0.5) * this.map.size, 0, ((ev.clientY - r.top) / r.height - 0.5) * this.map.size); });
    },
    returnToMenu() { this.running = false; this.paused = false; this.cancelPlaceAndTools(); document.getElementById('hud').classList.add('hidden'); document.getElementById('save-modal').classList.add('hidden'); document.getElementById('end-modal').classList.add('hidden'); document.getElementById('main-menu').classList.remove('hidden'); },
    _clearBattle() {
      this.cancelPlaceAndTools(); this.clearSelection(); AIR.reset(this.scene);
      if (this.map && this.map.group) this.scene.remove(this.map.group);
      [...this.buildings, ...this.units, ...this.projectiles, ...this.effects, ...this.crates].forEach(o => { if (o.mesh) this.scene.remove(o.mesh); });
      this.baseFlags.forEach(fl => { if (fl.mesh) this.scene.remove(fl.mesh); });
      this.baseFlags = [];
      this.buildings = []; this.units = []; this.projectiles = []; this.effects = []; this.crates = []; this.selected = []; this.selectedHouse = null;
      this.time = 0; this.nextId = 1; this.endShown = false; this.paused = false; this.stats = { kills: 0, lost: 0, built: 0 }; this.fogGrid.fill(0); this.supportCd = { hv: {}, sv: {} };
    },
    startSkirmish(opts) {
      this._clearBattle(); this.mode = 'skirmish'; this.mission = null;
      this.playerFaction = opts.faction || 'hv'; this.enemyFaction = this.playerFaction === 'hv' ? 'sv' : 'hv';
      this.difficulty = opts.difficulty || 'easy'; this.diffCfg = DATA.DIFFICULTY[this.difficulty] || DATA.DIFFICULTY.easy;
      this.mapId = opts.mapId || 'slavonia'; this.fogEnabled = opts.fog !== false; this.surviveLeft = 0;
      this.credits[this.playerFaction] = Math.max(1500, (opts.credits || 6000) + this.diffCfg.bonusCr);
      this.credits[this.enemyFaction] = Math.max(4000, opts.credits || 6000);
      this._setupWorld();
      this._spawnPresetBase(this.playerFaction, this.map.playerSpawn, ['hq', 'power', 'refinery', 'barracks', 'aabattery'], ['rifle', 'rifle', 'scout']);
      this._spawnPresetBase(this.enemyFaction, this.map.enemySpawn, ['hq', 'power', 'refinery', 'barracks', 'bunker', 'aabattery'], ['rifle', 'rifle', 'scout']);
      this._finalizeStart('Uništi neprijateljsku bazu');
    },
    startMission(id, diff = 'easy') {
      const m = MISSIONS.getById(id); if (!m) return;
      this._clearBattle(); this.mode = 'campaign'; this.mission = m;
      this.playerFaction = m.faction; this.enemyFaction = m.enemyFaction; this.difficulty = diff; this.diffCfg = DATA.DIFFICULTY[diff] || DATA.DIFFICULTY.easy;
      this.mapId = m.map; this.fogEnabled = true; this.surviveLeft = m.objType === 'survive' ? m.surviveSec : 0;
      this.credits[this.playerFaction] = m.credits + this.diffCfg.bonusCr; this.credits[this.enemyFaction] = m.credits;
      this._setupWorld();
      this._spawnPresetBase(this.playerFaction, this.map.playerSpawn, m.pBuilds, m.pUnits);
      this._spawnPresetBase(this.enemyFaction, this.map.enemySpawn, m.eBuilds, m.eUnits);
      this._finalizeStart(MISSIONS.getObjText(m, I18N.lang));
    },
    _setupWorld() {
      this.map = MAPS.build(this.scene, this.mapId);
      this.sunLight.color.setHex(this.map.def.sunColor || 0xfff5e0); this.sunLight.intensity = this.map.def.sunInt || 1.2; this.ambLight.intensity = this.map.def.ambInt || 0.6;
    },
    _finalizeStart(objText) {
      this.recalcPower();
      this._spawnBaseFlags();
      this.updateFog();
      this.camTarget.set(this.map.playerSpawn.x + 8, 0, this.map.playerSpawn.z - 8);
      document.getElementById('main-menu').classList.add('hidden'); document.getElementById('end-modal').classList.add('hidden'); document.getElementById('hud').classList.remove('hidden');
      document.getElementById('hud-objective').textContent = objText;
      this.running = true; this.renderBuildGrid(); this.updateHud(); AUDIO.eva(objText, true);
    },
    _spawnBaseFlags() {
      if (!this.map || !MODELS.createBaseFlag) return;
      this.baseFlags.forEach(fl => { if (fl.mesh) this.scene.remove(fl.mesh); });
      this.baseFlags = [];
      const place = (faction, origin, dx, dz) => {
        const fx = Math.max(-96, Math.min(96, origin.x + dx)), fz = Math.max(-96, Math.min(96, origin.z + dz));
        if (this.map.isWater(fx, fz)) return;
        const mesh = MODELS.createBaseFlag(faction);
        mesh.position.set(fx, this.getHeight(fx, fz), fz);
        this.scene.add(mesh); this.baseFlags.push({ faction, mesh });
      };
      const pDir = this.map.playerSpawn.x < 0 ? 1 : -1, eDir = this.map.enemySpawn.x < 0 ? 1 : -1;
      place(this.playerFaction, this.map.playerSpawn, -6 * pDir, 6 * pDir);
      place(this.enemyFaction, this.map.enemySpawn, -6 * eDir, 6 * eDir);
    },
    _spawnPresetBase(faction, origin, builds, units) {
      const dir = origin.x < 0 ? 1 : -1;
      const slots = [[0,0],[-13,2],[13,4],[12,-11],[-12,-12],[0,-14],[-22,-6],[22,-2]];
      builds.forEach((t, i) => { const s = slots[i % slots.length]; this.spawnBuilding(t, faction, origin.x + s[0] * dir, origin.z + s[1] * dir, true); });
      units.forEach((t, i) => this.spawnUnit(t, faction, origin.x + dir * (10 + i * 3), origin.z - dir * 8));
    },
    spawnBuilding(typeId, faction, x, z, isInitial = false) {
      const def = DATA.BUILDINGS[typeId]; if (!def) return null;
      const mesh = MODELS.createBuilding(typeId, faction); const y = this.getHeight(x, z); mesh.position.set(x, y, z);
      const constructing = !isInitial; const buildTime = Math.max(3, Math.min(8, +(2.5 + (def.cost || 600) / 500).toFixed(1)));
      if (constructing) mesh.scale.y = 0.05;
      this.scene.add(mesh);
      const maxHp = Math.round(def.hp * (faction === this.playerFaction ? this.diffCfg.playerHpMult : 1));
      const b = { id: this.nextId++, kind: 'building', typeId, def, faction, x, y, z, hp: constructing ? maxHp * 0.1 : maxHp, maxHp, radius: def.size * 0.95, fireCd: 0, constructing, buildTime, buildProgress: constructing ? 0 : buildTime, dead: false, mesh };
      this.buildings.push(b);
      if (!constructing) {
        if (typeId === 'airfield') AIR.initAirfield(b);
        this.recalcPower();
        if (def.spawnsHarvester && !this.units.some(u => u.faction === faction && u.typeId === 'harvester')) this.spawnUnit('harvester', faction, x + 7, z - 5);
      }
      return b;
    },
    spawnUnit(typeId, faction, x, z) {
      const def = DATA.UNITS[typeId]; if (!def) return null;
      const mesh = MODELS.createUnit(typeId, faction); const y = this.getHeight(x, z); mesh.position.set(x, y, z); this.scene.add(mesh);
      const maxHp = Math.round(def.hp * (faction === this.playerFaction ? this.diffCfg.playerHpMult : 1));
      const u = { id: this.nextId++, kind: 'unit', typeId, def, faction, x, y, z, rotY: 0, hp: maxHp, maxHp, radius: def.cat === 'infantry' ? 0.9 : 2.2, moveTarget: null, attackTarget: null, fireCd: 0, kills: 0, rank: 0, cargo: 0, harvestState: def.isHarvester ? 'to_ore' : null, garrisonedIn: null, dead: false, mesh };
      if (def.isAir) AIR.initAircraft(u, this);
      this.units.push(u); return u;
    },
    hasReqs(f, req) { return !req || !req.length || req.every(r => this.buildings.some(b => !b.dead && !b.constructing && b.faction === f && b.typeId === r)); },
    recalcPower() { ['hv', 'sv'].forEach(f => { let gen = 0, use = 0; this.buildings.forEach(b => { if (b.dead || b.constructing || b.faction !== f) return; const p = b.def.power || 0; if (p >= 0) gen += p; else use += Math.abs(p); }); this.power[f] = { gen, use }; }); },
    isLowPower(f) { const p = this.power[f]; return p && p.use > p.gen; },
    renderBuildGrid() {
      const grid = document.getElementById('build-grid'); if (!grid) return; grid.innerHTML = '';
      const lang = I18N.lang, f = this.playerFaction;
      const items = this.activeCat === 'support' ? Object.values(DATA.SUPPORTS) : (this.activeCat === 'building' || this.activeCat === 'defense') ? Object.values(DATA.BUILDINGS).filter(b => b.cat === this.activeCat) : Object.values(DATA.UNITS).filter(u => u.cat === this.activeCat);
      items.forEach(it => {
        const ok = this.hasReqs(f, it.req);
        const card = document.createElement('div'); card.className = 'build-card' + (!ok ? ' locked' : '');
        const label = it.name ? (it.name[lang] || it.name.hr) : it.id;
        card.innerHTML = `<div class="bc-icon">${it.icon}</div><div class="bc-name">${label}</div><div class="bc-cost">${it.cost ? it.cost + '$' : 'READY'}</div>`;
        card.addEventListener('click', () => {
          if (!ok) return;
          if (this.activeCat === 'building' || this.activeCat === 'defense') { if (this.credits[f] < it.cost) { AUDIO.eva('noCredits'); return; } this.startPlacing(it.id); }
          else if (this.activeCat === 'support') { this.supportAim = it.id; AUDIO.eva('Odaberi metu.', true); }
          else this.trainUnit(it.id, f);
        });
        grid.appendChild(card);
      });
    },
    trainUnit(typeId, faction) {
      const def = DATA.UNITS[typeId]; if (!def || this.credits[faction] < def.cost) { AUDIO.eva('noCredits'); return; }
      const prodType = def.cat === 'infantry' ? 'barracks' : def.cat === 'air' ? 'airfield' : 'warfactory';
      const prod = this.buildings.find(b => !b.dead && !b.constructing && b.faction === faction && b.typeId === prodType);
      if (!prod) return;
      this.credits[faction] -= def.cost; this.spawnUnit(typeId, faction, prod.x + 4, prod.z - 4); this.stats.built++; AUDIO.playSfx('build'); this.updateHud();
    },
    startPlacing(typeId) {
      this.cancelPlaceAndTools(); this.placingType = typeId;
      const def = DATA.BUILDINGS[typeId];
      this.placeGhost = new THREE.Mesh(new THREE.BoxGeometry(def.size * 1.8, 2.5, def.size * 1.8), new THREE.MeshBasicMaterial({ color: 0x2ecc71, transparent: true, opacity: 0.45 }));
      this.scene.add(this.placeGhost);
    },
    canPlaceBuilding(typeId, faction, x, z) { return !this.map.isWater(x, z) && Math.abs(x) <= 96 && Math.abs(z) <= 96; },
    toggleTool(m) { this.toolMode = this.toolMode === m ? null : m; },
    cancelPlaceAndTools() { this.placingType = null; this.supportAim = null; this.toolMode = null; if (this.placeGhost) { this.scene.remove(this.placeGhost); this.placeGhost = null; } },
    _initInput() {
      const canvas = document.getElementById('game-canvas');
      window.addEventListener('keydown', e => { this.keys[e.code] = true; });
      window.addEventListener('keyup', e => { this.keys[e.code] = false; });
      canvas.addEventListener('wheel', e => { if (this.running) this.camDist = Math.max(28, Math.min(130, this.camDist + e.deltaY * 0.05)); }, { passive: true });
      canvas.addEventListener('pointerdown', e => { if (!this.running || this.paused) return; this.pointerDown = true; this.pStart = this.pLast = { x: e.clientX, y: e.clientY }; });
      canvas.addEventListener('pointermove', e => {
        if (!this.running) return;
        if (this.placingType && this.placeGhost) { const pt = this._screenToGround(e.clientX, e.clientY); if (pt) this.placeGhost.position.set(pt.x, this.getHeight(pt.x, pt.z) + 1.25, pt.z); }
        if (!this.pointerDown) return;
        const dx = e.clientX - this.pLast.x, dy = e.clientY - this.pLast.y;
        this.camTarget.x -= dx * this.camDist * 0.002; this.camTarget.z -= dy * this.camDist * 0.002;
        this.pLast = { x: e.clientX, y: e.clientY };
      });
      window.addEventListener('pointerup', e => {
        if (!this.pointerDown) return; this.pointerDown = false;
        if (Math.hypot(e.clientX - this.pStart.x, e.clientY - this.pStart.y) <= 10) this._handleClick(e.clientX, e.clientY);
      });
    },
    _screenToGround(cx, cy) {
      if (!this.map || !this.map.groundMesh) return null;
      const ndc = new THREE.Vector2((cx / window.innerWidth) * 2 - 1, -(cy / window.innerHeight) * 2 + 1);
      this.raycaster.setFromCamera(ndc, this.camera);
      const hits = this.raycaster.intersectObject(this.map.groundMesh, false);
      return hits.length ? hits[0].point : null;
    },
    _handleClick(cx, cy) {
      const pt = this._screenToGround(cx, cy); if (!pt) return;
      if (this.placingType) {
        const def = DATA.BUILDINGS[this.placingType];
        if (this.canPlaceBuilding(this.placingType, this.playerFaction, pt.x, pt.z) && this.credits[this.playerFaction] >= def.cost) {
          this.credits[this.playerFaction] -= def.cost; this.spawnBuilding(this.placingType, this.playerFaction, pt.x, pt.z, false); this.stats.built++; AUDIO.playSfx('build'); this.cancelPlaceAndTools(); this.updateHud();
        }
        return;
      }
      if (this.supportAim) { AIR.launchSupport(this.supportAim, this.playerFaction, pt.x, pt.z, this); this.cancelPlaceAndTools(); return; }
      const selUnits = this.selected.filter(e => e.kind === 'unit' && !e.dead);
      const enemy = this.units.find(u => !u.dead && u.faction !== this.playerFaction && Math.hypot(u.x - pt.x, u.z - pt.z) < 4) || this.buildings.find(b => !b.dead && b.faction !== this.playerFaction && Math.hypot(b.x - pt.x, b.z - pt.z) < b.radius + 2);
      if (enemy && selUnits.length) { selUnits.forEach(u => { u.attackTarget = enemy; u.moveTarget = { x: enemy.x, z: enemy.z }; }); AUDIO.unitVoice('attack'); return; }
      const own = this.units.find(u => !u.dead && u.faction === this.playerFaction && Math.hypot(u.x - pt.x, u.z - pt.z) < 4);
      if (own) { this.clearSelection(); this.selectEntity(own, true); AUDIO.unitVoice('select'); return; }
      if (selUnits.length) { selUnits.forEach(u => { u.attackTarget = null; u.moveTarget = { x: pt.x, z: pt.z }; }); AUDIO.unitVoice('move'); }
    },
    selectEntity(ent, add = false) { if (!add) this.clearSelection(); if (!this.selected.includes(ent)) { this.selected.push(ent); if (ent.mesh && ent.mesh.userData.selRing) ent.mesh.userData.selRing.visible = true; } },
    clearSelection() { this.selected.forEach(e => { if (e.mesh && e.mesh.userData.selRing) e.mesh.userData.selRing.visible = false; }); this.selected = []; },
    ejectHouse() {},
    _loop(now) {
      requestAnimationFrame(t => this._loop(t));
      const dt = Math.min(0.05, (now - this.lastFrame) / 1000); this.lastFrame = now;
      if (this.running && !this.paused) {
        this.time += dt;
        if (this.map) this.map.update(dt, this.time);
        this.baseFlags.forEach((fl, idx) => { if (fl.mesh && fl.mesh.userData.cloth) fl.mesh.userData.cloth.rotation.y = Math.sin(this.time * 3.2 + idx) * 0.14; });
        this._updateBuildings(dt); this._updateUnits(dt); AIR.updateAll(dt, this); this._updateCombat(dt); this._updateProjectiles(dt); this._updateEffects(dt); this._drawMinimap();
      }
      const cx = this.camTarget.x + Math.sin(this.camAngle) * Math.cos(this.camPitch) * this.camDist;
      const cy = Math.sin(this.camPitch) * this.camDist;
      const cz = this.camTarget.z + Math.cos(this.camAngle) * Math.cos(this.camPitch) * this.camDist;
      this.camera.position.set(cx, cy, cz); this.camera.lookAt(this.camTarget);
      this.renderer.render(this.scene, this.camera);
    },
    _updateBuildings(dt) {
      for (const b of this.buildings) {
        if (b.dead) continue;
        if (b.constructing) { b.buildProgress = Math.min(b.buildTime, b.buildProgress + dt); b.mesh.scale.y = 0.05 + (b.buildProgress / b.buildTime) * 0.95; if (b.buildProgress >= b.buildTime) { b.constructing = false; b.mesh.scale.y = 1; this.recalcPower(); AUDIO.eva('buildReady'); this.renderBuildGrid(); this.updateHud(); } }
        MODELS.updateHpBar(b.mesh, b.hp / b.maxHp, this.selected.includes(b), this.camera);
      }
    },
    _updateUnits(dt) {
      for (const u of this.units) {
        if (u.dead || u.def.isAir) continue;
        if (u.def.isHarvester) {
          const ore = this.map.oreFields[0], ref = this.buildings.find(b => !b.dead && b.faction === u.faction && b.typeId === 'refinery');
          const dest = u.harvestState === 'to_ore' ? ore : ref;
          if (dest) { const dx = dest.x - u.x, dz = dest.z - u.z, d = Math.hypot(dx, dz); if (d > 8) { u.x += (dx / d) * u.def.speed * dt; u.z += (dz / d) * u.def.speed * dt; } else { if (u.harvestState === 'to_ore') { u.cargo += 120 * dt; if (u.cargo >= 600) u.harvestState = 'to_ref'; } else { this.credits[u.faction] += Math.round(u.cargo); u.cargo = 0; u.harvestState = 'to_ore'; this.updateHud(); } } }
        } else if (u.moveTarget) {
          const dx = u.moveTarget.x - u.x, dz = u.moveTarget.z - u.z, d = Math.hypot(dx, dz);
          if (d > 2.2) { u.x += (dx / d) * u.def.speed * dt; u.z += (dz / d) * u.def.speed * dt; u.rotY = Math.atan2(dx, dz); } else u.moveTarget = null;
        }
        u.y = this.getHeight(u.x, u.z); u.mesh.position.set(u.x, u.y, u.z); u.mesh.rotation.y = u.rotY;
        MODELS.updateHpBar(u.mesh, u.hp / u.maxHp, this.selected.includes(u), this.camera);
      }
    },
    _updateCombat(dt) {
      const shooters = [...this.buildings.filter(b => !b.dead && !b.constructing && b.def.weapon), ...this.units.filter(u => !u.dead && !u.def.isAir && u.def.weapon)];
      for (const s of shooters) {
        s.fireCd = Math.max(0, s.fireCd - dt);
        const w = s.def.weapon;
        let tgt = null;
        if (w.target === 'air') tgt = this.units.find(u => !u.dead && u.def.isAir && u.faction !== s.faction && Math.hypot(u.x - s.x, u.z - s.z) <= w.range);
        else tgt = this.units.find(u => !u.dead && !u.def.isAir && u.faction !== s.faction && Math.hypot(u.x - s.x, u.z - s.z) <= w.range) || this.buildings.find(b => !b.dead && b.faction !== s.faction && Math.hypot(b.x - s.x, b.z - s.z) <= w.range + b.radius);
        if (tgt && s.fireCd <= 0) { this.spawnProjectile(s, tgt); s.fireCd = w.rof; }
      }
    },
    spawnProjectile(att, tgt) {
      const m = MODELS.createProjectile(att.def.weapon.proj, att.rank >= 2);
      m.position.set(att.x, att.y + 1.8, att.z); this.scene.add(m);
      this.projectiles.push({ att, tgt, x: att.x, y: att.y + 1.8, z: att.z, dmg: att.def.weapon.dmg, mesh: m });
      AUDIO.playSfx(att.def.weapon.proj === 'shell' ? 'shell' : 'bullet', 0.35);
    },
    _updateProjectiles(dt) {
      for (let i = this.projectiles.length - 1; i >= 0; i--) {
        const p = this.projectiles[i];
        if (!p.tgt || p.tgt.dead) { this.scene.remove(p.mesh); this.projectiles.splice(i, 1); continue; }
        const dx = p.tgt.x - p.x, dy = (p.tgt.y + 1) - p.y, dz = p.tgt.z - p.z, d = Math.hypot(dx, dy, dz);
        if (d < 3) {
          p.tgt.hp -= p.dmg;
          if (p.tgt.hp <= 0) { p.tgt.dead = true; this.scene.remove(p.tgt.mesh); this.spawnExplosion(p.tgt.x, p.tgt.y + 1, p.tgt.z, 4); if (p.tgt.faction !== this.playerFaction) this.stats.kills++; else this.stats.lost++; }
          this.scene.remove(p.mesh); this.projectiles.splice(i, 1);
        } else { p.x += (dx / d) * 60 * dt; p.y += (dy / d) * 60 * dt; p.z += (dz / d) * 60 * dt; p.mesh.position.set(p.x, p.y, p.z); }
      }
    },
    spawnExplosion(x, y, z, r = 3.5) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(r * 0.45, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff7b00, transparent: true, opacity: 0.9 }));
      m.position.set(x, y, z); this.scene.add(m); this.effects.push({ mesh: m, life: 0.4, maxLife: 0.4 });
      AUDIO.playSfx('explosion', 0.5);
    },
    _updateEffects(dt) { for (let i = this.effects.length - 1; i >= 0; i--) { const e = this.effects[i]; e.life -= dt; e.mesh.scale.setScalar(1 + (1 - e.life / e.maxLife) * 2); if (e.life <= 0) { this.scene.remove(e.mesh); this.effects.splice(i, 1); } } },
    updateFog() { this.fogGrid.fill(2); },
    _drawMinimap() {
      const mm = document.getElementById('minimap'); if (!mm || !this.map) return;
      const ctx = mm.getContext('2d'); this.map.drawMinimapBg(ctx, mm.width, mm.height);
      const toMM = (x, z) => [((x + MAPS.HALF) / MAPS.SIZE) * mm.width, ((z + MAPS.HALF) / MAPS.SIZE) * mm.height];
      this.buildings.forEach(b => { if (b.dead) return; const [x, y] = toMM(b.x, b.z); ctx.fillStyle = b.faction === this.playerFaction ? '#2ecc71' : '#e74c3c'; ctx.fillRect(x - 3, y - 3, 6, 6); });
      this.units.forEach(u => { if (u.dead) return; const [x, y] = toMM(u.x, u.z); ctx.fillStyle = u.faction === this.playerFaction ? '#7bed9f' : '#ff6b6b'; ctx.fillRect(x - 1.5, y - 1.5, 3, 3); });
    },
    updateHud() {
      const f = this.playerFaction;
      document.getElementById('hud-credits').textContent = Math.floor(this.credits[f]);
      const p = this.power[f]; document.getElementById('hud-power').textContent = `${p.gen}/${p.use}`;
    },
    _getSaves() { try { return JSON.parse(localStorage.getItem(SAVE_KEY) || '{}'); } catch (_) { return {}; } },
    saveToSlot(id, silent = false) { const s = this._getSaves(); s[id] = { ts: new Date().toLocaleString(), credits: this.credits, stats: this.stats }; localStorage.setItem(SAVE_KEY, JSON.stringify(s)); if (!silent) AUDIO.eva('savedOk'); },
    loadFromSlot(id) { const s = this._getSaves()[id]; if (!s) return; this.credits = s.credits || this.credits; this.stats = s.stats || this.stats; this.updateHud(); document.getElementById('save-modal').classList.add('hidden'); AUDIO.eva('loadedOk'); },
    renderSaveSlots(cid, inGame) {
      const w = document.getElementById(cid); if (!w) return; const s = this._getSaves(); w.innerHTML = '';
      ['slot1', 'slot2', 'slot3', 'auto'].forEach(id => {
        const d = s[id], row = document.createElement('div'); row.className = 'save-slot';
        row.innerHTML = `<div class="save-meta"><strong>${id}</strong><small>${d ? d.ts : 'Prazno'}</small></div><div class="btn-group">${inGame && id !== 'auto' ? '<button class="seg-btn act-s">Spremi</button>' : ''}${d ? '<button class="seg-btn active act-l">Učitaj</button>' : ''}</div>`;
        if (row.querySelector('.act-s')) row.querySelector('.act-s').addEventListener('click', () => this.saveToSlot(id, false));
        if (row.querySelector('.act-l')) row.querySelector('.act-l').addEventListener('click', () => this.loadFromSlot(id));
        w.appendChild(row);
      });
    },
    exportJSON() {
      const payload = JSON.stringify({ progress: this.getProgress(), saves: this._getSaves() });
      const blob = new Blob([payload], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = 'crvena-uzbuna-backup.json'; a.click(); URL.revokeObjectURL(url);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(payload).catch(() => {});
    },
    importJSON() {
      const raw = prompt('Zalijepi JSON backup:'); if (!raw) return;
      try { const o = JSON.parse(raw); if (o.progress) localStorage.setItem(PROG_KEY, JSON.stringify(o.progress)); if (o.saves) localStorage.setItem(SAVE_KEY, JSON.stringify(o.saves)); this.renderMissionList(); this.renderSaveSlots('save-slots-menu', false); alert('Uvezeno!'); } catch (_) { alert('Neispravan JSON.'); }
    }
  };
  window.addEventListener('DOMContentLoaded', () => E.init());
  return E;
})();
