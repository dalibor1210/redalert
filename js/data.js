window.RTS = window.RTS || {};
window.RTS.DATA = {
  DIFFICULTY: {
    easy:   { bonusCr: 2000, playerHpMult: 1.15, oreMult: 1.2, aiDmg: 0.75, aiBuildMult: 1.35, aiGraceSec: 45 },
    medium: { bonusCr: 500,  playerHpMult: 1.0,  oreMult: 1.0, aiDmg: 1.0,  aiBuildMult: 1.0,  aiGraceSec: 28 },
    hard:   { bonusCr: 0,    playerHpMult: 0.92, oreMult: 0.95,aiDmg: 1.25, aiBuildMult: 0.75, aiGraceSec: 18 }
  },
  BUILDINGS: {
    hq:         { id: 'hq', cat: 'building', name: { hr: 'Zapovjedništvo', de: 'HQ', en: 'HQ' }, icon: '🏛️', cost: 2000, hp: 2600, size: 4.6, power: 20, req: [] },
    power:      { id: 'power', cat: 'building', name: { hr: 'Elektrana', de: 'Kraftwerk', en: 'Power Plant' }, icon: '⚡', cost: 400, hp: 900, size: 3.3, power: 140, req: [] },
    advpower:   { id: 'advpower', cat: 'building', name: { hr: 'Termoelektrana', de: 'Großkraftwerk', en: 'Adv. Power' }, icon: '🔋', cost: 950, hp: 1350, size: 4.0, power: 280, req: ['hq'] },
    refinery:   { id: 'refinery', cat: 'building', name: { hr: 'Rafinerija', de: 'Raffinerie', en: 'Refinery' }, icon: '🏭', cost: 1200, hp: 1600, size: 4.6, power: -40, req: [], spawnsHarvester: true },
    barracks:   { id: 'barracks', cat: 'building', name: { hr: 'Vojarna', de: 'Kaserne', en: 'Barracks' }, icon: '⛺', cost: 600, hp: 1100, size: 3.6, power: -25, req: [] },
    warfactory: { id: 'warfactory', cat: 'building', name: { hr: 'Tvornica oklopa', de: 'Fahrzeugfabrik', en: 'War Factory' }, icon: '🛠️', cost: 1600, hp: 1800, size: 4.9, power: -55, req: ['refinery'] },
    radar:      { id: 'radar', cat: 'building', name: { hr: 'Radar', de: 'Radar', en: 'Radar' }, icon: '📡', cost: 900, hp: 1050, size: 3.3, power: -35, req: ['hq'] },
    depot:      { id: 'depot', cat: 'building', name: { hr: 'Servisni centar', de: 'Service-Depot', en: 'Service Depot' }, icon: '🔧', cost: 1100, hp: 1300, size: 4.0, power: -25, req: ['warfactory'], repairRadius: 22, repairRate: 35 },
    airfield:   { id: 'airfield', cat: 'building', name: { hr: 'Aerodrom', de: 'Flugplatz', en: 'Airfield' }, icon: '🛫', cost: 1800, hp: 1500, size: 5.4, power: -50, req: ['radar'] },
    tech:       { id: 'tech', cat: 'building', name: { hr: 'Stožer / Tech', de: 'Tech-Zentrum', en: 'Tech Center' }, icon: '🎓', cost: 2200, hp: 1700, size: 4.1, power: -70, req: ['radar', 'warfactory'] },
    bunker:     { id: 'bunker', cat: 'defense', name: { hr: 'Bunker', de: 'Bunker', en: 'Bunker' }, icon: '🛡️', cost: 500, hp: 1100, size: 2.5, power: -10, req: [], needsPower: true, weapon: { range: 30, rof: 0.45, dmg: 22, proj: 'bullet', target: 'ground', antiInf: 1.4, antiArmor: 0.4, antiBuild: 0.5 } },
    aabattery:  { id: 'aabattery', cat: 'defense', name: { hr: 'PZO Bitnica', de: 'Flak-Batterie', en: 'AA Battery' }, icon: '🎯', cost: 750, hp: 1150, size: 2.7, power: -20, req: [], needsPower: true, weapon: { range: 48, rof: 0.35, dmg: 34, proj: 'flak', target: 'air', antiAir: 2.2, splash: 3.5 } },
    turret:     { id: 'turret', cat: 'defense', name: { hr: 'Topovska kula', de: 'Geschützturm', en: 'Cannon Turret' }, icon: '🗼', cost: 1050, hp: 1500, size: 2.8, power: -30, req: ['barracks'], needsPower: true, weapon: { range: 38, rof: 1.35, dmg: 95, proj: 'shell', target: 'both', antiArmor: 1.5, antiBuild: 1.4, antiAir: 0.9, splash: 4.2 } }
  },
  UNITS: {
    rifle:      { id: 'rifle', cat: 'infantry', name: { hr: 'Pješak', de: 'Schütze', en: 'Rifleman' }, icon: '🪖', cost: 120, hp: 140, speed: 7.2, sight: 24, garrisonable: true, req: ['barracks'], weapon: { range: 24, rof: 0.9, dmg: 18, proj: 'bullet', target: 'ground', antiInf: 1.35, antiArmor: 0.3 } },
    at:         { id: 'at', cat: 'infantry', name: { hr: 'Protutenkovac', de: 'Panzerabwehr', en: 'AT Trooper' }, icon: '🚀', cost: 280, hp: 170, speed: 6.4, sight: 25, garrisonable: true, req: ['barracks'], weapon: { range: 28, rof: 1.7, dmg: 72, proj: 'rocket', target: 'both', antiArmor: 1.8, antiBuild: 1.2, antiAir: 1.1 } },
    aa_inf:     { id: 'aa_inf', cat: 'infantry', name: { hr: 'PZO Tim', de: 'Flak-Trupp', en: 'AA Squad' }, icon: '📡', cost: 300, hp: 165, speed: 6.6, sight: 28, garrisonable: true, req: ['barracks'], weapon: { range: 44, rof: 1.2, dmg: 52, proj: 'sam', target: 'air', antiAir: 2.0 } },
    sniper:     { id: 'sniper', cat: 'infantry', name: { hr: 'Snajperist', de: 'Scharfschütze', en: 'Sniper' }, icon: '🎯', cost: 420, hp: 130, speed: 6.8, sight: 34, garrisonable: true, req: ['radar'], weapon: { range: 42, rof: 2.2, dmg: 120, proj: 'sniper', target: 'ground', antiInf: 2.2, antiArmor: 0.2 } },
    flamer:     { id: 'flamer', cat: 'infantry', name: { hr: 'Bacač plamena', de: 'Flammenwerfer', en: 'Flamer' }, icon: '🔥', cost: 340, hp: 200, speed: 6.5, sight: 22, garrisonable: true, req: ['barracks'], weapon: { range: 17, rof: 0.5, dmg: 35, proj: 'flame', target: 'ground', antiInf: 2.0, antiBuild: 1.7, splash: 3.2 } },
    medic:      { id: 'medic', cat: 'infantry', name: { hr: 'Sanitet', de: 'Sanitäter', en: 'Medic' }, icon: '➕', cost: 260, hp: 180, speed: 7.5, sight: 24, healer: true, healRadius: 14, healRate: 22, req: ['barracks'] },
    engineer:   { id: 'engineer', cat: 'infantry', name: { hr: 'Inženjerac', de: 'Pionier', en: 'Engineer' }, icon: '🧰', cost: 450, hp: 150, speed: 7.0, sight: 24, captures: true, req: ['barracks'] },
    commando:   { id: 'commando', cat: 'infantry', name: { hr: 'Komandos', de: 'Kommando', en: 'Commando' }, icon: '🗡️', cost: 950, hp: 360, speed: 9.2, sight: 32, req: ['tech'], weapon: { range: 29, rof: 0.55, dmg: 68, proj: 'bullet', target: 'both', antiInf: 2.0, antiBuild: 1.8 } },
    harvester:  { id: 'harvester', cat: 'vehicle', name: { hr: 'Kamion za rudu', de: 'Sammler', en: 'Harvester' }, icon: '🚚', cost: 1100, hp: 900, speed: 9.5, sight: 22, isHarvester: true, capacity: 750, req: ['refinery'] },
    scout:      { id: 'scout', cat: 'vehicle', name: { hr: 'Izvidničko vozilo', de: 'Aufklärer', en: 'Scout' }, icon: '🚙', cost: 550, hp: 360, speed: 15.5, sight: 34, req: ['warfactory'], weapon: { range: 26, rof: 0.5, dmg: 22, proj: 'autocannon', target: 'ground', antiInf: 1.4, antiArmor: 0.5 } },
    apc:        { id: 'apc', cat: 'vehicle', name: { hr: 'Oklopni transporter', de: 'SPz', en: 'APC' }, icon: '🚐', cost: 850, hp: 620, speed: 12.2, sight: 28, req: ['warfactory'], weapon: { range: 30, rof: 0.4, dmg: 28, proj: 'autocannon', target: 'both', antiInf: 1.5, antiArmor: 0.7, antiAir: 1.1 } },
    aa_veh:     { id: 'aa_veh', cat: 'vehicle', name: { hr: 'Mobilni PZO', de: 'Flak-Panzer', en: 'AA Vehicle' }, icon: '🚜', cost: 950, hp: 580, speed: 12.0, sight: 34, req: ['warfactory'], weapon: { range: 48, rof: 0.35, dmg: 38, proj: 'flak', target: 'air', antiAir: 2.2, splash: 3.5 } },
    tank_med:   { id: 'tank_med', cat: 'vehicle', name: { hr: 'Srednji tenk', de: 'Kampfpanzer', en: 'Medium Tank' }, icon: ' tank', cost: 1250, hp: 920, speed: 10.2, sight: 30, req: ['warfactory'], weapon: { range: 34, rof: 1.45, dmg: 115, proj: 'shell', target: 'ground', antiArmor: 1.5, antiBuild: 1.35, splash: 4.0 } },
    tank_heavy: { id: 'tank_heavy', cat: 'vehicle', name: { hr: 'Teški tenk', de: 'Schwerer Panzer', en: 'Heavy Tank' }, icon: '🛡️', cost: 2100, hp: 1650, speed: 7.8, sight: 32, req: ['depot'], weapon: { range: 37, rof: 1.65, dmg: 185, proj: 'shell', target: 'both', antiArmor: 1.85, antiBuild: 1.6, splash: 5.5 } },
    vbr:        { id: 'vbr', cat: 'vehicle', name: { hr: 'VBR Raketni sustav', de: 'Raketenwerfer', en: 'MLRS' }, icon: '🎆', cost: 1650, hp: 540, speed: 9.0, sight: 32, req: ['radar'], weapon: { range: 58, rof: 3.2, dmg: 85, proj: 'rocket', target: 'ground', burst: 4, splash: 5.5, antiBuild: 1.6 } },
    howitzer:   { id: 'howitzer', cat: 'vehicle', name: { hr: 'Samohodna haubica', de: 'Haubitze', en: 'Howitzer' }, icon: '💣', cost: 2400, hp: 780, speed: 6.5, sight: 36, req: ['tech'], weapon: { range: 68, rof: 3.8, dmg: 240, proj: 'arty', target: 'ground', splash: 8.5, antiBuild: 2.0 } },
    heli_scout: { id: 'heli_scout', cat: 'air', name: { hr: 'Izvidnički helikopter', de: 'Aufklärungs-Heli', en: 'Scout Heli' }, icon: '🚁', cost: 950, hp: 420, speed: 18.0, sight: 40, isAir: true, airType: 'heli', req: ['airfield'], weapon: { range: 30, rof: 0.55, dmg: 26, proj: 'autocannon', target: 'both' } },
    heli_attack:{ id: 'heli_attack', cat: 'air', name: { hr: 'Jurišni helikopter', de: 'Kampfhubschrauber', en: 'Attack Heli' }, icon: '🛸', cost: 1750, hp: 720, speed: 16.0, sight: 38, isAir: true, airType: 'heli', req: ['airfield'], weapon: { range: 36, rof: 1.1, dmg: 92, proj: 'missile', target: 'both', antiArmor: 1.6, splash: 4.0 } },
    jet_fighter:{ id: 'jet_fighter', cat: 'air', name: { hr: 'Lovac presretač', de: 'Abfangjäger', en: 'Fighter Jet' }, icon: '✈️', cost: 1600, hp: 520, speed: 34.0, sight: 44, isAir: true, airType: 'jet', maxAmmo: 4, req: ['airfield'], weapon: { range: 52, rof: 0.8, dmg: 125, proj: 'missile', target: 'air', antiAir: 2.2 } },
    jet_bomber: { id: 'jet_bomber', cat: 'air', name: { hr: 'Taktički bombarder', de: 'Taktischer Bomber', en: 'Bomber Jet' }, icon: '🛩️', cost: 2300, hp: 680, speed: 29.0, sight: 40, isAir: true, airType: 'jet', maxAmmo: 2, req: ['airfield', 'tech'], weapon: { range: 44, rof: 1.4, dmg: 260, proj: 'bomb', target: 'ground', splash: 9.0, antiBuild: 2.1 } }
  },
  SUPPORTS: {
    artillery: { id: 'artillery', name: { hr: 'Topnički udar', de: 'Artillerieschlag', en: 'Artillery Strike' }, icon: '💥', cooldown: 65, req: ['radar'] },
    airstrike: { id: 'airstrike', name: { hr: 'Zračni udar', de: 'Luftangriff', en: 'Air Strike' }, icon: '✈️', cooldown: 80, req: ['airfield'] },
    paratroopers: { id: 'paratroopers', name: { hr: 'Padobranci', de: 'Fallschirmjäger', en: 'Paratroopers' }, icon: '🪂', cooldown: 95, req: ['airfield'] }
  },
  getUnitName(def, faction, lang) {
    const n = def.name || {};
    return n[lang] || n.hr || def.id;
  }
};
