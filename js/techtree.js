window.RTS = window.RTS || {};

window.RTS.TECH = (() => {
  const TECH_KEY = 'rts_tech_v1';

  const EPOCHS = [
    { id: 1, code: 'E1', name: 'Epoha I — Improvizacija (1991.)', minUnlocked: 0 },
    { id: 2, code: 'E2', name: 'Epoha II — Otpor i zapljena (1991.)', minUnlocked: 4 },
    { id: 3, code: 'E3', name: 'Epoha III — Profesionalizacija (92.–93.)', minUnlocked: 9 },
    { id: 4, code: 'E4', name: 'Epoha IV — Specijalizacija (1994.)', minUnlocked: 14 },
    { id: 5, code: 'E5', name: 'Epoha V — Manevarska vojska (1995.)', minUnlocked: 19 },
    { id: 6, code: 'E6', name: 'Epoha VI — NATO standard (Bonus)', minUnlocked: 24 }
  ];

  const NODES = [
    // EPOHA I
    { id: 'e1_mup', epoch: 1, branch: 'Jedinice', name: 'Temeljna policija MUP-a', cost: 0, prereqs: [], role: 'Početno lako pješaštvo', bonus: {} },
    { id: 'e1_straze', epoch: 1, branch: 'Jedinice', name: 'Lokalne dragovoljačke straže', cost: 0, prereqs: [], role: 'Nadzor cesta i zaklon', bonus: {} },
    { id: 'e1_atj', epoch: 1, branch: 'Jedinice', name: 'Specijalna policija (ATJ Lučko)', cost: 2, prereqs: ['e1_mup'], role: '+8% štete pješadiji i +6% brzine', bonus: { dmg: 0.08, speed: 0.06 } },
    { id: 'e1_vozila', epoch: 1, branch: 'Oružje i tehnika', name: 'Civilna vozila i kombiji', cost: 1, prereqs: ['e1_mup'], role: '+8% brzine kretanja postrojbi', bonus: { speed: 0.08 } },
    { id: 'e1_barikade', epoch: 1, branch: 'Nadogradnje', name: 'Improvizirane barikade i zakloni', cost: 2, prereqs: ['e1_straze'], role: '+12% HP svih zgrada i bunkera', bonus: { buildHp: 0.12 } },
    { id: 'e1_zasjeda', epoch: 1, branch: 'Doktrine', name: 'Zasjeda i magla rata', cost: 2, prereqs: ['e1_atj'], role: '+4 vidljivosti i +6% štete', bonus: { vision: 4, dmg: 0.06 } },

    // EPOHA II
    { id: 'e2_zng', epoch: 2, branch: 'Jedinice', name: 'Rane gardijske brigade / ZNG', cost: 3, prereqs: ['e1_atj', 'e1_straze'], role: '+12% HP svih postrojbi', bonus: { hp: 0.12 } },
    { id: 'e2_po', epoch: 2, branch: 'Oružje i tehnika', name: 'Ručni bacači (Osa, Zolja, RPG)', cost: 3, prereqs: ['e2_zng'], role: '+10% štete protiv oklopa i zgrada', bonus: { dmg: 0.10 } },
    { id: 'e2_zapljena', epoch: 2, branch: 'Nadogradnje', name: 'Mehanika zapljene (vojarne)', cost: 3, prereqs: ['e1_barikade', 'e2_zng'], role: '+15% prihoda rude i +300 početnih kredita', bonus: { ore: 0.15, startCr: 300 } },
    { id: 'e2_urbana', epoch: 2, branch: 'Nadogradnje', name: 'Urbana utvrđenja i mine', cost: 2, prereqs: ['e1_barikade'], role: '+15% HP obrambenih zgrada', bonus: { buildHp: 0.15 } },
    { id: 'e2_reciklaza', epoch: 2, branch: 'Doktrine', name: 'Ratna improvizacija i reciklaža', cost: 2, prereqs: ['e2_zapljena'], role: '+12% prihoda rude', bonus: { ore: 0.12 } },

    // EPOHA III
    { id: 'e3_gard', epoch: 3, branch: 'Jedinice', name: 'Profesionalne gardijske brigade', cost: 4, prereqs: ['e2_zng'], role: '+10% HP i +8% štete', bonus: { hp: 0.10, dmg: 0.08 } },
    { id: 'e3_inzenj', epoch: 3, branch: 'Jedinice', name: 'Inženjerijske satnije (pontoni)', cost: 3, prereqs: ['e1_vozila'], role: '+10% HP zgrada i +5% brzine', bonus: { buildHp: 0.10, speed: 0.05 } },
    { id: 'e3_bvp', epoch: 3, branch: 'Oružje i tehnika', name: 'Tenkovske satnije i BVP M-80', cost: 4, prereqs: ['e2_zapljena'], role: '+10% HP i +8% brzine vozila', bonus: { hp: 0.10, speed: 0.08 } },
    { id: 'e3_zemunik', epoch: 3, branch: 'Nadogradnje', name: 'Zračna luka Zemunik (MiG-21/Mi-8)', cost: 4, prereqs: ['e3_gard', 'e3_inzenj'], role: '+5 vidljivosti i +400 početnih kredita', bonus: { vision: 5, startCr: 400 } },
    { id: 'e3_komb', epoch: 3, branch: 'Doktrine', name: 'Koordinirani proboj rodova', cost: 4, prereqs: ['e3_bvp'], role: '+10% štete svih postrojbi', bonus: { dmg: 0.10 } },

    // EPOHA IV
    { id: 'e4_planin', epoch: 4, branch: 'Jedinice', name: 'Planinsko-zimske postrojbe', cost: 4, prereqs: ['e3_gard'], role: '+10% brzine i +8% HP', bonus: { speed: 0.10, hp: 0.08 } },
    { id: 'e4_docas', epoch: 4, branch: 'Jedinice', name: 'Dočasnički kadar i zapovjedne grupe', cost: 4, prereqs: ['e3_gard'], role: '+10% štete i +10% HP (aura morala)', bonus: { dmg: 0.10, hp: 0.10 } },
    { id: 'e4_veza', epoch: 4, branch: 'Oružje i tehnika', name: 'Zaštićena radioveza i noćna optika', cost: 3, prereqs: ['e4_docas'], role: '+6 vidljivosti na karti', bonus: { vision: 6 } },
    { id: 'e4_konvoji', epoch: 4, branch: 'Nadogradnje', name: 'Planinski opskrbni konvoji', cost: 4, prereqs: ['e3_inzenj', 'e4_planin'], role: '+18% rude i +500 početnih kredita', bonus: { ore: 0.18, startCr: 500 } },

    // EPOHA V
    { id: 'e5_meh', epoch: 5, branch: 'Jedinice', name: 'Pune mehanizirane brigade (M-84)', cost: 5, prereqs: ['e3_bvp', 'e4_docas'], role: '+15% HP i +12% štete', bonus: { hp: 0.15, dmg: 0.12 } },
    { id: 'e5_ed_bpl', epoch: 5, branch: 'Oružje i tehnika', name: 'Timovi za ED i BPL izviđanje', cost: 4, prereqs: ['e4_veza'], role: '+8 vidljivosti i +8% štete', bonus: { vision: 8, dmg: 0.08 } },
    { id: 'e5_rute', epoch: 5, branch: 'Nadogradnje', name: 'Brze prometne rute i skladišta', cost: 4, prereqs: ['e4_konvoji'], role: '+12% brzine i +15% rude', bonus: { speed: 0.12, ore: 0.15 } },
    { id: 'e5_klijesta', epoch: 5, branch: 'Doktrine', name: 'Doktrina „Kliješta“ i munjeviti proboj', cost: 5, prereqs: ['e5_meh'], role: '+12% brzine i +12% štete', bonus: { speed: 0.12, dmg: 0.12 } },

    // EPOHA VI (BONUS NATO)
    { id: 'e6_patria', epoch: 6, branch: 'Jedinice', name: 'Digitalizirana satnija (Patria / VHS-2)', cost: 6, prereqs: ['e5_meh', 'e5_ed_bpl'], role: '+15% HP, +10% brzine, +5 vidljivosti', bonus: { hp: 0.15, speed: 0.10, vision: 5 } },
    { id: 'e6_pzh', epoch: 6, branch: 'Oružje i tehnika', name: 'PzH 2000 i Rafale zračna nadmoć', cost: 6, prereqs: ['e5_ed_bpl'], role: '+18% štete svih postrojbi', bonus: { dmg: 0.18 } },
    { id: 'e6_c4isr', epoch: 6, branch: 'Nadogradnje', name: 'Umreženo zapovijedanje (C4ISR)', cost: 6, prereqs: ['e5_rute', 'e6_patria'], role: '+12 vidljivosti i +20% rude', bonus: { vision: 12, ore: 0.20 } }
  ];

  const STARTER_IDS = ['e1_mup', 'e1_straze'];

  function _defaultState() {
    return {
      cp: 4,
      earnedTotal: 4,
      unlocked: STARTER_IDS.slice(),
      awardedStars: {}
    };
  }

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(TECH_KEY) || 'null');
      if (!raw || !Array.isArray(raw.unlocked)) return _defaultState();
      STARTER_IDS.forEach(id => { if (!raw.unlocked.includes(id)) raw.unlocked.push(id); });
      if (typeof raw.cp !== 'number') raw.cp = 0;
      if (!raw.awardedStars) raw.awardedStars = {};
      return raw;
    } catch (_) {
      return _defaultState();
    }
  }

  function save(st) {
    localStorage.setItem(TECH_KEY, JSON.stringify(st));
  }

  function isUnlocked(nodeId, st = load()) {
    return st.unlocked.includes(nodeId);
  }

  function canUnlock(nodeId, st = load()) {
    const node = NODES.find(n => n.id === nodeId);
    if (!node || st.unlocked.includes(nodeId)) return false;
    if (st.cp < node.cost) return false;
    return node.prereqs.every(p => st.unlocked.includes(p));
  }

  function unlock(nodeId) {
    const st = load();
    const node = NODES.find(n => n.id === nodeId);
    if (!node || !canUnlock(nodeId, st)) return false;
    st.cp -= node.cost;
    st.unlocked.push(nodeId);
    save(st);
    return true;
  }

  function resetAll() {
    const st = load();
    const refunded = st.unlocked.reduce((sum, id) => {
      const n = NODES.find(x => x.id === id);
      return sum + (n ? n.cost : 0);
    }, 0);
    st.cp += refunded;
    st.unlocked = STARTER_IDS.slice();
    save(st);
    return st;
  }

  function awardMissionCP(missionId, stars) {
    const st = load();
    const prev = st.awardedStars[missionId] || 0;
    const diff = Math.max(0, stars - prev);
    const gained = diff > 0 ? diff * 2 : 1; // +2 CP po novoj zvjezdici, +1 CP za ponovljenu pobjedu
    st.awardedStars[missionId] = Math.max(prev, stars);
    st.cp += gained;
    st.earnedTotal = (st.earnedTotal || 0) + gained;
    save(st);
    return gained;
  }

  function awardSkirmishCP(difficulty = 'easy') {
    const st = load();
    const gained = difficulty === 'hard' ? 4 : difficulty === 'medium' ? 3 : 2;
    st.cp += gained;
    st.earnedTotal = (st.earnedTotal || 0) + gained;
    save(st);
    return gained;
  }

  function getCurrentEpoch(st = load()) {
    let ep = 1;
    st.unlocked.forEach(id => {
      const n = NODES.find(x => x.id === id);
      if (n && n.epoch > ep) ep = n.epoch;
    });
    return ep;
  }

  function getBonuses(st = load()) {
    let hp = 1, buildHp = 1, dmg = 1, speed = 1, ore = 1, vision = 0, startCr = 0;
    st.unlocked.forEach(id => {
      const n = NODES.find(x => x.id === id);
      if (!n || !n.bonus) return;
      if (n.bonus.hp) hp += n.bonus.hp;
      if (n.bonus.buildHp) buildHp += n.bonus.buildHp;
      if (n.bonus.dmg) dmg += n.bonus.dmg;
      if (n.bonus.speed) speed += n.bonus.speed;
      if (n.bonus.ore) ore += n.bonus.ore;
      if (n.bonus.vision) vision += n.bonus.vision;
      if (n.bonus.startCr) startCr += n.bonus.startCr;
    });
    return {
      hpMult: +hp.toFixed(2),
      buildHpMult: +buildHp.toFixed(2),
      dmgMult: +dmg.toFixed(2),
      speedMult: +speed.toFixed(2),
      oreMult: +ore.toFixed(2),
      visionBonus: vision,
      startCrBonus: startCr
    };
  }

  return {
    TECH_KEY,
    EPOCHS,
    NODES,
    load,
    save,
    isUnlocked,
    canUnlock,
    unlock,
    resetAll,
    awardMissionCP,
    awardSkirmishCP,
    getCurrentEpoch,
    getBonuses
  };
})();
