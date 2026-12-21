window.RTS = window.RTS || {};
window.RTS.MISSIONS = {
  LIST: Array.from({ length: 50 }, (_, i) => {
    const id = i + 1;
    const faction = id <= 25 ? 'hv' : 'sv';
    const enemyFaction = faction === 'hv' ? 'sv' : 'hv';
    const maps = ['slavonia', 'dinara', 'urban', 'lika', 'adriatic', 'night'];
    const map = maps[i % maps.length];
    const objTypes = ['destroy_hq', 'destroy_all', 'survive', 'capture_oil', 'destroy_air'];
    const objType = objTypes[i % objTypes.length];
    return {
      id, faction, enemyFaction, map, objType,
      surviveSec: objType === 'survive' ? 150 + (id % 5) * 20 : 0,
      credits: 5000 + (id % 5) * 1500,
      aiAggro: 0.8 + (id % 5) * 0.15,
      title: { hr: `Operacija #${String(id).padStart(2, '0')}`, de: `Operation #${String(id).padStart(2, '0')}`, en: `Operation #${String(id).padStart(2, '0')}` },
      desc: { hr: 'Osiguraj sektor i slomi neprijateljski otpor.', de: 'Sichere den Sektor.', en: 'Secure the sector.' },
      pBuilds: ['hq', 'power', 'refinery', 'barracks', 'bunker'],
      pUnits: ['rifle', 'rifle', 'at', 'scout'],
      eBuilds: ['hq', 'power', 'refinery', 'barracks', 'bunker', 'aabattery'],
      eUnits: ['rifle', 'at', 'scout', 'tank_med']
    };
  }),
  getByFaction(f) { return this.LIST.filter(m => m.faction === f); },
  getById(id) { return this.LIST.find(m => m.id === Number(id)); },
  getObjText(m, lang = 'hr') {
    const map = {
      destroy_hq: { hr: 'Uništi neprijateljsko zapovjedništvo', de: 'Zerstöre das HQ', en: 'Destroy enemy HQ' },
      destroy_all: { hr: 'Eliminiraj sve neprijateljske snage', de: 'Vernichte alle Feinde', en: 'Destroy all enemy forces' },
      survive: { hr: 'Izdrži do isteka vremena', de: 'Überlebe bis Zeitablauf', en: 'Survive until timer ends' },
      capture_oil: { hr: 'Zauzmi sva naftna polja', de: 'Erobere alle Ölfelder', en: 'Capture all oil derricks' },
      destroy_air: { hr: 'Uništi zračnu i radarsku potporu', de: 'Zerstöre Flugfeld/Radar', en: 'Destroy airfield & radar' }
    };
    const o = map[m.objType] || map.destroy_hq;
    return o[lang] || o.hr;
  }
};
