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
      supportPower: 'Recon Scan',
      title: {
        hr: 'Krvavi Uskrs na Plitvicama',
        de: 'Blutige Ostern an den Plitvicer Seen',
        en: 'Plitvice Lakes Clash'
      },
      type: {
        hr: 'Infiltracija, niska vidljivost, bez baze',
        de: 'Infiltration, geringe Sicht, ohne Basis',
        en: 'Infiltration, low visibility, no base'
      },
      secondaryObj: {
        hr: 'Očisti sve sporedne kolibe bez aktiviranja alarma',
        de: 'Alle Hütten ohne Alarm räumen',
        en: 'Clear side cabins without triggering alarm'
      },
      subs: [
        {
          sub: '1.1',
          scriptId: 'op1_1',
          map: 'plitvice',
          objType: 'scripted_op1_1',
          name: { hr: 'Bijeli koridor', de: 'Weißer Korridor', en: 'White Corridor' },
          objText: {
            hr: 'Probij se kroz snijeg i maglu do ulaza u park bez otkrivanja',
            de: 'Durch Schnee & Nebel unentdeckt zum Parkeingang',
            en: 'Reach the park entrance through snow & fog undetected'
          },
          pBuilds: [],
          pUnits: ['scout', 'commando', 'sniper', 'medic'],
          eBuilds: [],
          eUnits: ['rifle', 'scout'],
          surviveSec: 0
        },
        {
          sub: '1.2',
          scriptId: 'op1_2',
          map: 'lika',
          objType: 'scripted_op1_2',
          name: { hr: 'Konvoj iz Rakitja', de: 'Konvoi aus Rakitje', en: 'Rakitje Convoy' },
          objText: {
            hr: 'Prati policijski konvoj i ATJ Lučko do ulaza; očisti mine',
            de: 'Polizeikonvoi & Kommando zum Eingang eskortieren; Minen räumen',
            en: 'Escort police convoy & commandos to gate; clear mines'
          },
          pBuilds: [],
          pUnits: ['apc', 'scout', 'commando', 'commando', 'sniper', 'medic'],
          eBuilds: [],
          eUnits: ['rifle', 'at'],
          surviveSec: 0
        },
        {
          sub: '1.3',
          scriptId: 'op1_3',
          map: 'bosnia',
          objType: 'scripted_op1_3',
          name: { hr: 'Šumska zasjeda', de: 'Waldhinterhalt', en: 'Forest Ambush' },
          objText: {
            hr: 'Odbij 3 vala napada iz borove šume koristeći zaklone i bacače',
            de: '3 Angriffswellen aus dem Kiefernwald abwehren',
            en: 'Repel 3 ambush waves from the pine woods using cover & AT'
          },
          pBuilds: ['bunker', 'bunker'],
          pUnits: ['at', 'at', 'rifle', 'rifle', 'sniper', 'medic'],
          eBuilds: [],
          eUnits: ['rifle', 'at', 'apc'],
          surviveSec: 0
        },
        {
          sub: '1.4',
          scriptId: 'op1_4',
          map: 'night',
          objType: 'scripted_op1_4',
          name: { hr: 'Uprava parka', de: 'Parkverwaltung', en: 'Park Headquarters' },
          objText: {
            hr: 'Očisti zgrade uprave i preuzmi radijski relej (otključava Recon Scan)',
            de: 'Verwaltungsgebäude räumen & Funkrelais sichern (Recon Scan)',
            en: 'Clear Park HQ buildings & capture radio relay (unlocks Recon Scan)'
          },
          pBuilds: [],
          pUnits: ['commando', 'commando', 'rifle', 'rifle', 'sniper', 'medic'],
          eBuilds: ['hq', 'bunker', 'bunker'],
          eUnits: ['rifle', 'scout', 'apc'],
          surviveSec: 0
        },
        {
          sub: '1.5',
          scriptId: 'op1_5',
          map: 'plitvice',
          objType: 'scripted_op1_5',
          name: { hr: 'Tampon-linija', de: 'Pufferlinie', en: 'Buffer Line' },
          objText: {
            hr: 'Zadrži kompleks do dolaska tampon-snaga (100s)',
            de: 'Komplex bis zum Eintreffen der Pufferkräfte halten (100s)',
            en: 'Hold the complex until buffer forces arrive (100s)'
          },
          pBuilds: ['bunker', 'bunker'],
          pUnits: ['commando', 'rifle', 'rifle', 'at', 'at', 'sniper', 'medic'],
          eBuilds: [],
          eUnits: ['rifle', 'at', 'apc'],
          surviveSec: 100
        }
      ]
    }
  ];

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
        scriptId: s.scriptId,
        scripted: true,
        noBase: true,
        noWaves: true,
        limitedAmmo: true,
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
        objText: s.objText,
        surviveSec: s.surviveSec || 0,
        credits: 0,
        aiAggro: mm.aiAggro,
        mutators,
        aiDoctrine: mm.archetype,
        pBuilds: s.pBuilds.slice(),
        pUnits: s.pUnits.slice(),
        eBuilds: s.eBuilds.slice(),
        eUnits: s.eUnits.slice(),
        title: {
          hr: `${s.sub} ${s.name.hr}`,
          de: `${s.sub} ${s.name.de}`,
          en: `${s.sub} ${s.name.en}`
        },
        groupTitle: mm.title,
        groupType: mm.type,
        desc: {
          hr: `${mm.year}. — ${mm.title.hr} (${s.sub}). ${s.objText.hr}. Sekundarni cilj: ${mm.secondaryObj.hr}.`,
          de: `${mm.year} — ${mm.title.de} (${s.sub}). ${s.objText.de}. Sekundärziel: ${mm.secondaryObj.de}.`,
          en: `${mm.year} — ${mm.title.en} (${s.sub}). ${s.objText.en}. Secondary: ${mm.secondaryObj.en}.`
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
    // All 5 sub-missions of Operation 1 unlocked for direct testing
    if (id <= 5) return true;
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
      isStealth: mission.noBase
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
      if (mission && mission.objText) return mission.objText[lang] || mission.objText.hr;
      return '';
    }
  };
})();
