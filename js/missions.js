window.RTS = window.RTS || {};

window.RTS.MISSIONS = (() => {
  const MAIN_MISSIONS = [
    {
      year: 1991,
      code: 1,
      style: 'RA1',
      map: 'plitvice',
      archetype: 'stealth_raid',
      baseCredits: 0,
      aiAggro: 0.35,
      supportPower: 'Recon Scan (after relay)',
      title: {
        hr: 'Krvavi Uskrs na Plitvicama',
        de: 'Blutige Ostern an den Plitvicer Seen',
        en: 'Plitvice Lakes Infiltration'
      },
      type: {
        hr: 'Infiltracija, niska vidljivost, bez baze',
        de: 'Infiltration, geringe Sicht, ohne Basis',
        en: 'Infiltration, low visibility, no base'
      },
      secondaryObj: {
        hr: 'Očisti sve sporedne kolibe bez aktiviranja alarma',
        de: 'Alle Hütten ohne Alarm räumen',
        en: 'Clear cabins without triggering alarm'
      },
      subs: [
        {
          sub: '1.1',
          map: 'plitvice',
          objType: 'commando',
          name: { hr: 'Bijeli koridor', de: 'Weißer Korridor', en: 'White Corridor' },
          pBuilds: [],
          pUnits: ['scout', 'commando', 'sniper', 'medic'],
          eBuilds: ['bunker'],
          eUnits: ['rifle', 'scout'],
          surviveSec: 0,
          stealthRadius: 20,
          mines: [
            { x: -32, z: 32, r: 6.5 },
            { x: -12, z: 12, r: 6.5 },
            { x: 14, z: -14, r: 6.5 }
          ],
          targetZone: { x: 48, z: -48, r: 14 }
        },
        {
          sub: '1.2',
          map: 'lika',
          objType: 'convoy',
          name: { hr: 'Konvoj iz Rakitja', de: 'Konvoi aus Rakitje', en: 'Rakitje Convoy' },
          pBuilds: [],
          pUnits: ['commando', 'sniper', 'medic'],
          eBuilds: ['bunker', 'turret'],
          eUnits: ['rifle', 'at', 'scout'],
          surviveSec: 150,
          convoyWaypoints: [
            { x: -45, z: 45 },
            { x: -10, z: 15 },
            { x: 25, z: -15 },
            { x: 55, z: -55 }
          ],
          mines: [
            { x: -24, z: 24, r: 7 },
            { x: 8, z: -4, r: 7 }
          ]
        },
        {
          sub: '1.3',
          map: 'bosnia',
          objType: 'survive',
          name: { hr: 'Šumska zasjeda', de: 'Waldhinterhalt', en: 'Forest Ambush' },
          pBuilds: ['bunker', 'bunker'],
          pUnits: ['at', 'at', 'rifle', 'sniper', 'medic'],
          eBuilds: ['hq', 'power', 'barracks'],
          eUnits: ['rifle', 'at', 'scout'],
          surviveSec: 110
        },
        {
          sub: '1.4',
          map: 'night',
          objType: 'sabotage_extract',
          name: { hr: 'Uprava parka', de: 'Parkverwaltung', en: 'Park HQ Relay' },
          pBuilds: [],
          pUnits: ['commando', 'commando', 'sniper', 'medic'],
          eBuilds: ['hq', 'radar', 'bunker'],
          eUnits: ['rifle', 'scout', 'apc'],
          surviveSec: 0,
          relayZone: { x: 22, z: -22, r: 12 },
          extractZone: { x: -55, z: 55, r: 15 }
        },
        {
          sub: '1.5',
          map: 'plitvice',
          objType: 'survive',
          name: { hr: 'Tampon-linija', de: 'Pufferlinie', en: 'Buffer Line' },
          pBuilds: ['hq', 'power', 'bunker', 'bunker'],
          pUnits: ['rifle', 'at', 'commando', 'medic'],
          eBuilds: ['hq', 'power', 'barracks'],
          eUnits: ['rifle', 'apc', 'scout'],
          surviveSec: 120,
          scriptedLossAt: 35,
          bufferReinforceAt: 75
        }
      ]
    }
  ];

  const OBJ_LABELS = {
    commando:         { hr: 'Probij se kroz snijeg i maglu do ulaza u park', de: 'Durch Schnee & Nebel zum Parkeingang', en: 'Breach snow & fog to park entrance' },
    convoy:           { hr: 'Prati konvoj iz Rakitja i izbjegni mine', de: 'Konvoi aus Rakitje eskortieren & Minen meiden', en: 'Escort Rakitje convoy & avoid mines' },
    survive:          { hr: 'Zadrži položaj do dolaska potpore', de: 'Stellung bis zur Verstärkung halten', en: 'Hold position until relief arrives' },
    sabotage_extract: { hr: 'Očisti upravu, preuzmi relej i izvuci snage', de: 'Verwaltung räumen, Relais sichern & evakuieren', en: 'Clear HQ, capture relay & extract' }
  };

  const ALL = [];
  let seq = 1;
  MAIN_MISSIONS.forEach(mm => {
    mm.subs.forEach((s, sIdx) => {
      const id = seq++;
      const mutators = [];
      if (s.map === 'night') mutators.push('night');
      if (s.map === 'plitvice' || s.map === 'bosnia') mutators.push('fog');
      if (s.map === 'lika' || s.map === 'plitvice') mutators.push('snow');
      ALL.push({
        id,
        code: s.sub,
        year: mm.year,
        mainIndex: mm.code,
        subIndex: sIdx + 1,
        style: mm.style,
        archetype: mm.archetype,
        supportPower: mm.supportPower,
        secondaryObj: mm.secondaryObj,
        faction: 'hv',
        enemyFaction: 'sv',
        map: s.map || mm.map,
        objType: s.objType,
        surviveSec: s.surviveSec || 0,
        credits: 0,
        aiAggro: mm.aiAggro,
        noWaves: s.objType !== 'survive',
        mutators,
        aiDoctrine: mm.archetype,
        pBuilds: s.pBuilds.slice(),
        pUnits: s.pUnits.slice(),
        eBuilds: s.eBuilds.slice(),
        eUnits: s.eUnits.slice(),
        stealthRadius: s.stealthRadius || 0,
        mines: s.mines || [],
        targetZone: s.targetZone || null,
        convoyWaypoints: s.convoyWaypoints || null,
        relayZone: s.relayZone || null,
        extractZone: s.extractZone || null,
        scriptedLossAt: s.scriptedLossAt || 0,
        bufferReinforceAt: s.bufferReinforceAt || 0,
        title: {
          hr: `${s.sub} ${s.name.hr}`,
          de: `${s.sub} ${s.name.de}`,
          en: `${s.sub} ${s.name.en}`
        },
        groupTitle: mm.title,
        groupType: mm.type,
        desc: {
          hr: `${mm.year}. — ${mm.title.hr} (${s.sub}). ${mm.type.hr}. Sekundarni cilj: ${mm.secondaryObj.hr}.`,
          de: `${mm.year} — ${mm.title.de} (${s.sub}). ${mm.type.de}. Sekundärziel: ${mm.secondaryObj.de}.`,
          en: `${mm.year} — ${mm.title.en} (${s.sub}). ${mm.type.en}. Secondary: ${mm.secondaryObj.en}.`
        }
      });
    });
  });

  const DIFF_BALANCE = {
    easy:      { pCreditMult: 1.00, eCreditMult: 0.70, eAggroMult: 0.80, eBuildCap: 0.80, eUnitMult: 0.80, waveIntervalMult: 1.30, aiTickMult: 1.35, aiIncome: 70 },
    medium:    { pCreditMult: 0.75, eCreditMult: 1.00, eAggroMult: 1.00, eBuildCap: 1.00, eUnitMult: 1.05, waveIntervalMult: 1.00, aiTickMult: 1.00, aiIncome: 100 },
    hard:      { pCreditMult: 0.58, eCreditMult: 1.30, eAggroMult: 1.20, eBuildCap: 1.00, eUnitMult: 1.30, waveIntervalMult: 0.80, aiTickMult: 0.80, aiIncome: 140 },
    brutal:    { pCreditMult: 0.45, eCreditMult: 1.60, eAggroMult: 1.40, eBuildCap: 1.00, eUnitMult: 1.55, waveIntervalMult: 0.65, aiTickMult: 0.65, aiIncome: 185 },
    hell:      { pCreditMult: 0.35, eCreditMult: 1.90, eAggroMult: 1.60, eBuildCap: 1.00, eUnitMult: 1.80, waveIntervalMult: 0.52, aiTickMult: 0.52, aiIncome: 230 },
    nightmare: { pCreditMult: 0.28, eCreditMult: 2.20, eAggroMult: 1.80, eBuildCap: 1.00, eUnitMult: 2.05, waveIntervalMult: 0.42, aiTickMult: 0.42, aiIncome: 290 }
  };

  function isUnlocked(missionId, progressMap = {}) {
    const id = Number(missionId);
    if (id <= 1) return true;
    return (progressMap[id - 1] || 0) > 0;
  }

  function forDifficulty(mission, diff = 'easy') {
    const cfg = DIFF_BALANCE[diff] || DIFF_BALANCE.easy;
    return {
      ...mission,
      difficulty: diff,
      credits: 0,
      aiAggro: +(mission.aiAggro * cfg.eAggroMult).toFixed(2),
      eCreditMult: cfg.eCreditMult,
      waveIntervalMult: cfg.waveIntervalMult,
      aiTickMult: cfg.aiTickMult,
      aiIncome: cfg.aiIncome,
      isStealth: mission.pBuilds.length === 0
    };
  }

  return {
    MAIN_MISSIONS,
    ALL,
    DIFF_BALANCE,
    isUnlocked,
    forDifficulty,
    getById(id) { return ALL.find(m => m.id === Number(id)) || ALL[0]; },
    getByFaction(faction) { return faction === 'sv' ? [] : ALL.slice(); },
    getObjText(mission, lang = 'hr') {
      const o = OBJ_LABELS[mission.objType] || OBJ_LABELS.commando;
      let txt = o[lang] || o.hr;
      if (mission.surviveSec && ['survive', 'convoy'].includes(mission.objType)) {
        const mins = Math.floor(mission.surviveSec / 60);
        const secs = String(mission.surviveSec % 60).padStart(2, '0');
        txt += ` (${mins}:${secs})`;
      }
      return txt;
    }
  };
})();
