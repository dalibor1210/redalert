window.RTS = window.RTS || {};

window.RTS.MISSIONS = (() => {
  const MAIN_MISSIONS = [
    {
      year: 1991, code: 1,
      title: { hr: 'Krvavi Uskrs na Plitvicama', de: 'Blutige Ostern an den Plitvicer Seen', en: 'Plitvice Lakes Clash' },
      type: { hr: 'Taktika iznenađenja i čišćenje zone (lako pješaštvo, gusta magla)', de: 'Überraschungstaktik & Zonenräumung', en: 'Surprise & Zone Clearance' },
      map: 'plitvice', faction: 'hv', enemyFaction: 'sv', baseCredits: 4200, aiAggro: 0.62,
      subs: [
        { sub: '1.1', map: 'plitvice', name: { hr: 'Uvodna izvidnica', de: 'Aufklärung', en: 'Reconnaissance' }, objType: 'commando', pBuilds: [], pUnits: ['commando','commando','sniper','rifle','rifle','medic','scout'], eBuilds: ['hq','power','bunker'], eUnits: ['rifle','scout'] },
        { sub: '1.2', map: 'slavonia', name: { hr: 'Pokret kolone', de: 'Kolonnenmarsch', en: 'Column Movement' }, objType: 'destroy_hq', pBuilds: ['hq','power','refinery','barracks'], pUnits: ['commando','rifle','rifle','sniper','medic','scout'], eBuilds: ['hq','power','barracks','bunker'], eUnits: ['rifle','rifle','scout'] },
        { sub: '1.3', map: 'dinara', name: { hr: 'Zasjeda na prilazu', de: 'Hinterhalt am Zugang', en: 'Approach Ambush' }, objType: 'survive', surviveSec: 600, pBuilds: ['hq','power','refinery','barracks','bunker'], pUnits: ['rifle','rifle','commando','sniper','medic'], eBuilds: ['hq','power','barracks'], eUnits: ['rifle','rifle','scout'] },
        { sub: '1.4', map: 'night', name: { hr: 'Čišćenje kompleksa', de: 'Komplex räumen', en: 'Clear Complex' }, objType: 'destroy_all', pBuilds: ['hq','power','refinery','barracks'], pUnits: ['commando','commando','rifle','rifle','sniper','medic'], eBuilds: ['hq','power','barracks','bunker','bunker'], eUnits: ['rifle','rifle','scout','scout'] },
        { sub: '1.5', map: 'adriatic', name: { hr: 'Održavanje zone', de: 'Zone halten', en: 'Hold the Zone' }, objType: 'survive', surviveSec: 600, pBuilds: ['hq','power','refinery','barracks','bunker','bunker'], pUnits: ['rifle','rifle','commando','sniper','medic','scout'], eBuilds: ['hq','power','barracks','bunker'], eUnits: ['rifle','rifle','scout','apc'] }
      ]
    },
    {
      year: 1991, code: 2,
      title: { hr: 'Masakr u Borovu Selu', de: 'Vorfall in Borovo Selo', en: 'Borovo Selo Extraction' },
      type: { hr: 'Spašavanje i taktičko izvlačenje pod opsadom', de: 'Rettung & taktischer Rückzug', en: 'Rescue & Tactical Extraction' },
      map: 'slavonia', faction: 'hv', enemyFaction: 'sv', baseCredits: 4800, aiAggro: 0.72,
      subs: [
        { sub: '2.1', map: 'night', name: { hr: 'Noćna ophodnja', de: 'Nachtstreife', en: 'Night Patrol' }, objType: 'commando', pBuilds: [], pUnits: ['scout','rifle','rifle','sniper','commando','medic'], eBuilds: ['hq','power','bunker'], eUnits: ['rifle','scout'] },
        { sub: '2.2', map: 'slavonia', name: { hr: 'Proboj u naselje', de: 'Durchbruch ins Dorf', en: 'Breach the Settlement' }, objType: 'destroy_hq', pBuilds: ['hq','power','refinery','barracks'], pUnits: ['scout','scout','rifle','rifle','commando','medic'], eBuilds: ['hq','power','barracks','bunker'], eUnits: ['rifle','rifle','scout'] },
        { sub: '2.3', map: 'urban', name: { hr: 'Izlazak iz okruženja', de: 'Ausbruch aus Einkreisung', en: 'Break Encirclement' }, objType: 'survive', surviveSec: 780, pBuilds: ['hq','power','refinery','barracks','bunker'], pUnits: ['scout','rifle','rifle','commando','sniper','medic'], eBuilds: ['hq','power','barracks','bunker'], eUnits: ['rifle','rifle','apc'] },
        { sub: '2.4', map: 'slavonia', name: { hr: 'Izvlačenje ranjenika', de: 'Verwundetenbergung', en: 'Casualty Extraction' }, objType: 'destroy_hq', pBuilds: ['hq','power','refinery','barracks','bunker'], pUnits: ['medic','medic','commando','sniper','rifle','scout'], eBuilds: ['hq','power','barracks','bunker'], eUnits: ['rifle','scout','apc'] },
        { sub: '2.5', map: 'vukovar', name: { hr: 'Evakuacija pod pritiskom', de: 'Evakuierung unter Druck', en: 'Evacuation Under Fire' }, objType: 'survive', surviveSec: 780, pBuilds: ['hq','power','refinery','barracks','bunker','bunker'], pUnits: ['commando','rifle','rifle','sniper','medic','scout'], eBuilds: ['hq','power','refinery','barracks'], eUnits: ['rifle','apc','scout'] }
      ]
    },
    {
      year: 1991, code: 3,
      title: { hr: 'Bitka za vojarne i "Rujanski rat"', de: 'Kasernenschlacht (Septemberkrieg)', en: 'Battle of the Barracks' },
      type: { hr: 'Upravljanje resursima i višetaktna obrana', de: 'Ressourcen & Verteidigung', en: 'Resource & Multi-Front Defense' },
      map: 'urban', faction: 'hv', enemyFaction: 'sv', baseCredits: 6500, aiAggro: 0.82,
      subs: [
        { sub: '3.1', map: 'urban', name: { hr: 'Opća blokada', de: 'Allgemeine Blockade', en: 'General Blockade' }, objType: 'capture_oil', pBuilds: ['hq','power','refinery','barracks'], pUnits: ['engineer','engineer','rifle','at','apc'], eBuilds: ['hq','power','refinery','bunker'], eUnits: ['rifle','apc','tank_med'] },
        { sub: '3.2', map: 'slavonia', name: { hr: 'Zauzimanje arsenala', de: 'Einnahme der Arsenale', en: 'Seize Arsenals' }, objType: 'destroy_hq', pBuilds: ['hq','power','refinery','barracks','warfactory'], pUnits: ['engineer','tank_med','apc','flamer'], eBuilds: ['hq','power','barracks','warfactory','bunker'], eUnits: ['tank_med','apc','rifle'] },
        { sub: '3.3', map: 'maslenica', name: { hr: 'Obrana Šibenika', de: 'Verteidigung von Šibenik', en: 'Defend Šibenik' }, objType: 'survive', surviveSec: 780, pBuilds: ['hq','power','refinery','barracks','warfactory','aabattery'], pUnits: ['tank_med','aa_veh','at','rifle'], eBuilds: ['hq','power','warfactory','radar'], eUnits: ['tank_med','tank_heavy','vbr'] },
        { sub: '3.4', map: 'adriatic', name: { hr: 'Obrana Zadra', de: 'Verteidigung von Zadar', en: 'Defend Zadar' }, objType: 'survive', surviveSec: 900, pBuilds: ['hq','power','refinery','barracks','bunker','turret'], pUnits: ['tank_med','apc','aa_inf','sniper','engineer'], eBuilds: ['hq','power','refinery','warfactory','radar'], eUnits: ['tank_med','apc','vbr'] },
        { sub: '3.5', map: 'lika', name: { hr: 'Utvrđivanje bojišnice', de: 'Frontbefestigung', en: 'Fortify the Front' }, objType: 'destroy_all', pBuilds: ['hq','power','refinery','barracks','warfactory','radar','depot'], pUnits: ['tank_med','tank_med','apc','aa_veh','medic'], eBuilds: ['hq','power','refinery','warfactory','radar','turret'], eUnits: ['tank_med','tank_heavy','apc'] }
      ]
    },
    {
      year: 1991, code: 4,
      title: { hr: 'Bitka za Vukovar', de: 'Schlacht um Vukovar', en: 'Battle of Vukovar' },
      type: { hr: 'Dugotrajna urbana obrana i preživljavanje', de: 'Urbane Verteidigung & Überleben', en: 'Urban Defense & Survival' },
      map: 'vukovar', faction: 'hv', enemyFaction: 'sv', baseCredits: 5200, aiAggro: 1.05,
      subs: [
        { sub: '4.1', map: 'slavonia', name: { hr: 'Prilazi gradu', de: 'Stadtzugänge', en: 'City Approaches' }, objType: 'survive', surviveSec: 780, pBuilds: ['hq','power','barracks','bunker','bunker'], pUnits: ['at','at','rifle','rifle','scout'], eBuilds: ['hq','power','warfactory'], eUnits: ['tank_med','tank_med','apc'] },
        { sub: '4.2', map: 'vukovar', name: { hr: 'Četiri sektora', de: 'Vier Sektoren', en: 'Four Sectors' }, objType: 'survive', surviveSec: 900, pBuilds: ['hq','power','refinery','barracks','bunker','turret'], pUnits: ['at','flamer','sniper','medic','tank_med'], eBuilds: ['hq','power','refinery','warfactory','radar'], eUnits: ['tank_med','tank_heavy','apc','vbr'] },
        { sub: '4.3', map: 'night', name: { hr: 'Opsada bez opskrbe', de: 'Belagerung ohne Nachschub', en: 'Siege Without Supply' }, objType: 'survive', surviveSec: 900, pBuilds: ['hq','power','barracks','bunker'], pUnits: ['rifle','at','aa_inf','medic'], eBuilds: ['hq','power','refinery','warfactory','radar','turret'], eUnits: ['tank_heavy','tank_med','vbr','howitzer'] },
        { sub: '4.4', map: 'urban', name: { hr: 'Pokušaj deblokade', de: 'Entsatzversuch', en: 'Relief Attempt' }, objType: 'destroy_air', pBuilds: ['hq','power','refinery','barracks','warfactory','radar'], pUnits: ['tank_med','tank_med','apc','aa_veh','commando'], eBuilds: ['hq','power','radar','airfield','turret','aabattery'], eUnits: ['tank_heavy','vbr','heli_attack'] },
        { sub: '4.5', map: 'vukovar', name: { hr: 'Završni otpor', de: 'Letzter Widerstand', en: 'Final Stand' }, objType: 'survive', surviveSec: 900, pBuilds: ['hq','power','barracks','bunker','aabattery'], pUnits: ['rifle','at','flamer','sniper','medic'], eBuilds: ['hq','power','refinery','warfactory','radar','tech'], eUnits: ['tank_heavy','tank_heavy','howitzer','vbr'] }
      ]
    },
    {
      year: 1991, code: 5,
      title: { hr: 'Opsada Dubrovnika', de: 'Belagerung von Dubrovnik', en: 'Siege of Dubrovnik' },
      type: { hr: 'Obrana opkoljenog grada', de: 'Verteidigung der Küstenstadt', en: 'Besieged City Defense' },
      map: 'dubrovnik', faction: 'hv', enemyFaction: 'sv', baseCredits: 6000, aiAggro: 0.95,
      subs: [
        { sub: '5.1', map: 'adriatic', name: { hr: 'Udar s tri strane', de: 'Angriff von drei Seiten', en: 'Three-Pronged Assault' }, objType: 'survive', surviveSec: 780, pBuilds: ['hq','power','barracks','bunker','aabattery'], pUnits: ['rifle','at','aa_inf','medic'], eBuilds: ['hq','power','warfactory','radar'], eUnits: ['tank_med','apc','heli_scout'] },
        { sub: '5.2', map: 'dubrovnik', name: { hr: 'Povlačenje prema gradu', de: 'Rückzug zur Stadt', en: 'Fallback to the City' }, objType: 'capture_oil', pBuilds: ['hq','power','refinery','barracks'], pUnits: ['engineer','rifle','at','apc'], eBuilds: ['hq','power','barracks','bunker','turret'], eUnits: ['tank_med','apc','rifle'] },
        { sub: '5.3', map: 'night', name: { hr: 'Život pod blokadom', de: 'Leben unter Blockade', en: 'Life Under Blockade' }, objType: 'survive', surviveSec: 900, pBuilds: ['hq','power','refinery','barracks','depot'], pUnits: ['rifle','at','aa_inf','sniper','medic'], eBuilds: ['hq','power','refinery','warfactory','radar'], eUnits: ['tank_med','vbr','howitzer'] },
        { sub: '5.4', map: 'dubrovnik', name: { hr: 'Tvrđava Imperial', de: 'Fort Imperial', en: 'Fort Imperial' }, objType: 'survive', surviveSec: 900, pBuilds: ['hq','power','power','barracks','bunker','turret','aabattery'], pUnits: ['at','flamer','sniper','aa_inf','medic'], eBuilds: ['hq','power','refinery','warfactory','radar','airfield'], eUnits: ['tank_heavy','tank_med','apc','heli_attack'] },
        { sub: '5.5', map: 'adriatic', name: { hr: 'Izdržljivost linije', de: 'Standhaftigkeit der Linie', en: 'Line Endurance' }, objType: 'survive', surviveSec: 900, pBuilds: ['hq','power','refinery','barracks','warfactory','depot','turret'], pUnits: ['tank_med','aa_veh','at','medic'], eBuilds: ['hq','power','warfactory','radar','tech'], eUnits: ['tank_heavy','howitzer','vbr'] }
      ]
    },
    {
      year: 1991, code: 6,
      title: { hr: 'Operacije Otkos 10 i Orkan 91', de: 'Operationen Otkos 10 & Orkan 91', en: 'Operations Otkos 10 & Orkan 91' },
      type: { hr: 'Prva velika ofenziva (šumski i brdski teren)', de: 'Erste Großoffensive', en: 'First Major Offensive' },
      map: 'bosnia', faction: 'hv', enemyFaction: 'sv', baseCredits: 8200, aiAggro: 0.92,
      subs: [
        { sub: '6.1', map: 'bosnia', name: { hr: 'Otkos 10', de: 'Otkos 10', en: 'Otkos 10' }, objType: 'destroy_hq', pBuilds: ['hq','power','refinery','barracks','warfactory'], pUnits: ['tank_med','apc','rifle','sniper'], eBuilds: ['hq','power','barracks','bunker','turret'], eUnits: ['tank_med','apc','rifle'] },
        { sub: '6.2', map: 'slavonia', name: { hr: 'Pokretanje Orkana 91', de: 'Start von Orkan 91', en: 'Launch of Orkan 91' }, objType: 'destroy_air', pBuilds: ['hq','power','refinery','barracks','warfactory','radar'], pUnits: ['tank_med','tank_med','apc','aa_veh'], eBuilds: ['hq','power','radar','bunker','turret'], eUnits: ['tank_med','vbr','at'] },
        { sub: '6.3', map: 'plitvice', name: { hr: 'Papuk 91', de: 'Papuk 91', en: 'Papuk 91' }, objType: 'capture_oil', pBuilds: ['hq','power','refinery','barracks','warfactory'], pUnits: ['engineer','engineer','tank_med','apc','medic'], eBuilds: ['hq','power','refinery','bunker','turret'], eUnits: ['tank_med','apc','rifle'] },
        { sub: '6.4', map: 'urban', name: { hr: 'Borba za Lipik', de: 'Kampf um Lipik', en: 'Battle for Lipik' }, objType: 'destroy_all', pBuilds: ['hq','power','refinery','barracks','warfactory','depot'], pUnits: ['tank_med','tank_med','flamer','medic'], eBuilds: ['hq','power','barracks','warfactory','bunker','turret'], eUnits: ['tank_med','tank_heavy','apc'] },
        { sub: '6.5', map: 'bosnia', name: { hr: 'Linija primirja', de: 'Waffenstillstandslinie', en: 'Truce Line' }, objType: 'survive', surviveSec: 780, pBuilds: ['hq','power','refinery','barracks','warfactory','radar','turret'], pUnits: ['tank_med','tank_med','apc','aa_veh'], eBuilds: ['hq','power','refinery','warfactory','radar'], eUnits: ['tank_heavy','tank_med','vbr'] }
      ]
    },
    {
      year: 1992, code: 7,
      title: { hr: 'Operacija Miljevački plato', de: 'Operation Miljevački Plato', en: 'Operation Miljevci Plateau' },
      type: { hr: 'Munjevita infiltracija i prepad (bez zračne potpore)', de: 'Blitz-Infiltration ohne Luftwaffe', en: 'Stealth Raid Without Air Support' },
      map: 'dinara', faction: 'hv', enemyFaction: 'sv', baseCredits: 7000, aiAggro: 0.96,
      subs: [
        { sub: '7.1', map: 'night', name: { hr: 'Prijelaz kanjona', de: 'Schluchtüberquerung', en: 'Canyon Crossing' }, objType: 'commando', pBuilds: [], pUnits: ['commando','commando','sniper','sniper','scout','medic'], eBuilds: ['hq','power','radar','bunker'], eUnits: ['rifle','apc','scout'] },
        { sub: '7.2', map: 'dinara', name: { hr: 'Sedam sela', de: 'Sieben Dörfer', en: 'Seven Villages' }, objType: 'destroy_hq', pBuilds: ['hq','power','refinery','barracks','warfactory'], pUnits: ['scout','apc','tank_med','rifle','at'], eBuilds: ['hq','power','barracks','bunker','turret'], eUnits: ['tank_med','apc','rifle'] },
        { sub: '7.3', map: 'knin', name: { hr: 'Nadzor kota', de: 'Höhenkontrolle', en: 'Ridge Control' }, objType: 'capture_oil', pBuilds: ['hq','power','refinery','barracks','radar'], pUnits: ['engineer','sniper','at','aa_inf'], eBuilds: ['hq','power','warfactory','turret'], eUnits: ['tank_med','apc'] },
        { sub: '7.4', map: 'dinara', name: { hr: 'Odbijanje protunapada', de: 'Gegenangriff abwehren', en: 'Repel Counterattack' }, objType: 'survive', surviveSec: 780, pBuilds: ['hq','power','refinery','barracks','warfactory','bunker','turret'], pUnits: ['tank_med','at','aa_veh','medic'], eBuilds: ['hq','power','refinery','warfactory','radar'], eUnits: ['tank_heavy','tank_med','vbr'] },
        { sub: '7.5', map: 'maslenica', name: { hr: 'Utvrđivanje platoa', de: 'Plateau befestigen', en: 'Fortify Plateau' }, objType: 'destroy_all', pBuilds: ['hq','power','advpower','refinery','barracks','warfactory','depot','turret'], pUnits: ['tank_heavy','tank_med','vbr','aa_veh'], eBuilds: ['hq','power','warfactory','radar','turret'], eUnits: ['tank_heavy','tank_med','apc'] }
      ]
    },
    {
      year: 1992, code: 8,
      title: { hr: 'Operacija Tigar i deblokada Dubrovnika', de: 'Operation Tiger & Entsatz Dubrovniks', en: 'Operation Tiger & Dubrovnik Relief' },
      type: { hr: 'Kombinirana kopneno-pomorska ofenziva', de: 'Kombinierte Küstenoffensive', en: 'Combined Coastal Offensive' },
      map: 'dubrovnik', faction: 'hv', enemyFaction: 'sv', baseCredits: 9200, aiAggro: 1.02,
      subs: [
        { sub: '8.1', map: 'dinara', name: { hr: 'Golubov kamen', de: 'Golubov Kamen', en: 'Golubov Kamen' }, objType: 'destroy_air', pBuilds: ['hq','power','refinery','barracks','warfactory','radar'], pUnits: ['commando','sniper','tank_med','aa_veh'], eBuilds: ['hq','power','radar','turret','aabattery'], eUnits: ['tank_med','apc','rifle'] },
        { sub: '8.2', map: 'dubrovnik', name: { hr: 'Rijeka dubrovačka', de: 'Rijeka Dubrovačka', en: 'Rijeka Dubrovačka' }, objType: 'destroy_hq', pBuilds: ['hq','power','refinery','barracks','warfactory'], pUnits: ['tank_med','apc','rifle','at'], eBuilds: ['hq','power','barracks','bunker','turret'], eUnits: ['tank_med','apc'] },
        { sub: '8.3', map: 'knin', name: { hr: 'Oslobođena zemlja', de: 'Befreites Land', en: 'Liberated Hinterland' }, objType: 'capture_oil', pBuilds: ['hq','power','refinery','barracks','warfactory','depot'], pUnits: ['engineer','tank_heavy','tank_med','medic'], eBuilds: ['hq','power','refinery','warfactory','turret'], eUnits: ['tank_heavy','tank_med','apc'] },
        { sub: '8.4', map: 'adriatic', name: { hr: 'Desant na Konavle', de: 'Landung in Konavle', en: 'Konavle Landing' }, objType: 'commando', pBuilds: [], pUnits: ['commando','commando','commando','heli_attack','heli_attack','sniper'], eBuilds: ['hq','power','radar','airfield','aabattery'], eUnits: ['tank_med','heli_attack','apc'] },
        { sub: '8.5', map: 'dubrovnik', name: { hr: 'Prevlaka', de: 'Prevlaka', en: 'Prevlaka Peninsula' }, objType: 'destroy_all', pBuilds: ['hq','power','advpower','refinery','barracks','warfactory','radar','depot'], pUnits: ['tank_heavy','tank_heavy','vbr','aa_veh'], eBuilds: ['hq','power','refinery','warfactory','radar','turret','aabattery'], eUnits: ['tank_heavy','tank_med','vbr'] }
      ]
    },
    {
      year: 1993, code: 9,
      title: { hr: 'Operacija Maslenica', de: 'Operation Maslenica', en: 'Operation Maslenica' },
      type: { hr: 'Strateški proboj i zaštita inženjerije', de: 'Strategischer Durchbruch & Pionierschutz', en: 'Strategic Breach & Engineer Escort' },
      map: 'maslenica', faction: 'hv', enemyFaction: 'sv', baseCredits: 10500, aiAggro: 1.12,
      subs: [
        { sub: '9.1', map: 'maslenica', name: { hr: 'Novsko ždrilo', de: 'Novsko Ždrilo', en: 'Novsko Ždrilo' }, objType: 'destroy_hq', pBuilds: ['hq','power','refinery','barracks','warfactory'], pUnits: ['tank_med','tank_heavy','apc','rifle'], eBuilds: ['hq','power','warfactory','bunker','turret'], eUnits: ['tank_med','apc','at'] },
        { sub: '9.2', map: 'adriatic', name: { hr: 'Zračna luka Zemunik', de: 'Flughafen Zemunik', en: 'Zemunik Airfield' }, objType: 'destroy_air', pBuilds: ['hq','power','advpower','refinery','barracks','warfactory','radar','airfield'], pUnits: ['jet_fighter','heli_attack','tank_heavy','aa_veh'], eBuilds: ['hq','power','radar','airfield','aabattery','turret'], eUnits: ['jet_fighter','heli_attack','tank_med'] },
        { sub: '9.3', map: 'dinara', name: { hr: 'Tulove grede', de: 'Tulove Grede', en: 'Tulove Grede' }, objType: 'capture_oil', pBuilds: ['hq','power','refinery','barracks','radar'], pUnits: ['sniper','sniper','at','aa_inf','engineer'], eBuilds: ['hq','power','bunker','turret'], eUnits: ['rifle','apc'] },
        { sub: '9.4', map: 'knin', name: { hr: 'Crta Novigrad – Kašić – Paljuv', de: 'Linie Novigrad – Kašić – Paljuv', en: 'Novigrad–Kašić–Paljuv Line' }, objType: 'survive', surviveSec: 900, pBuilds: ['hq','power','advpower','refinery','barracks','warfactory','radar','depot','turret'], pUnits: ['tank_heavy','tank_med','vbr','aa_veh'], eBuilds: ['hq','power','refinery','warfactory','radar','tech'], eUnits: ['tank_heavy','tank_heavy','vbr','howitzer'] },
        { sub: '9.5', map: 'maslenica', name: { hr: 'Pontonski most', de: 'Pontonbrücke', en: 'Pontoon Bridge' }, objType: 'survive', surviveSec: 900, pBuilds: ['hq','power','advpower','refinery','barracks','warfactory','radar','airfield','aabattery'], pUnits: ['engineer','tank_heavy','jet_fighter','aa_veh'], eBuilds: ['hq','power','refinery','warfactory','radar','airfield'], eUnits: ['tank_heavy','howitzer','jet_bomber'] }
      ]
    },
    {
      year: 1993, code: 10,
      title: { hr: 'Operacija Medački džep', de: 'Operation Medački Džep', en: 'Operation Medak Pocket' },
      type: { hr: 'Brzi taktički prodor i neutralizacija topništva', de: 'Schneller Vorstoß & Artilleriebekämpfung', en: 'Rapid Thrust & Artillery Suppression' },
      map: 'lika', faction: 'hv', enemyFaction: 'sv', baseCredits: 9800, aiAggro: 1.15,
      subs: [
        { sub: '10.1', map: 'lika', name: { hr: 'Početni udar', de: 'Auftaktschlag', en: 'Opening Strike' }, objType: 'destroy_hq', pBuilds: ['hq','power','refinery','barracks','warfactory'], pUnits: ['tank_heavy','tank_med','apc','rifle'], eBuilds: ['hq','power','barracks','bunker','turret'], eUnits: ['tank_med','apc'] },
        { sub: '10.2', map: 'plitvice', name: { hr: 'Džep i raskrižja', de: 'Tasche & Kreuzungen', en: 'Pocket & Crossroads' }, objType: 'capture_oil', pBuilds: ['hq','power','refinery','barracks','warfactory','radar'], pUnits: ['engineer','engineer','tank_heavy','apc'], eBuilds: ['hq','power','warfactory','turret'], eUnits: ['tank_med','vbr'] },
        { sub: '10.3', map: 'night', name: { hr: 'Utišavanje topništva', de: 'Artillerie ausschalten', en: 'Silence Artillery' }, objType: 'destroy_all', pBuilds: ['hq','power','refinery','barracks','warfactory','radar','airfield'], pUnits: ['jet_fighter','heli_attack','tank_heavy','commando'], eBuilds: ['hq','power','radar','tech','turret','aabattery'], eUnits: ['howitzer','vbr','tank_med'] },
        { sub: '10.4', map: 'dinara', name: { hr: 'Zaštita bokova', de: 'Flankenschutz', en: 'Flank Protection' }, objType: 'survive', surviveSec: 780, pBuilds: ['hq','power','advpower','refinery','barracks','warfactory','depot','turret'], pUnits: ['tank_heavy','at','aa_veh','medic'], eBuilds: ['hq','power','refinery','warfactory','radar'], eUnits: ['tank_heavy','tank_med','apc'] },
        { sub: '10.5', map: 'lika', name: { hr: 'Predaja zone', de: 'Übergabe der Zone', en: 'Zone Handover' }, objType: 'survive', surviveSec: 600, pBuilds: ['hq','power','barracks','warfactory','bunker'], pUnits: ['rifle','apc','tank_med','medic'], eBuilds: ['hq','power','barracks','bunker'], eUnits: ['rifle','scout'] }
      ]
    },
    {
      year: 1994, code: 11,
      title: { hr: "Operacija Zima '94", de: "Operation Winter '94", en: "Operation Winter '94" },
      type: { hr: 'Zimsko ratovanje i preživljavanje', de: 'Winterkrieg & Überleben', en: 'Winter Warfare & Survival' },
      map: 'lika', faction: 'hv', enemyFaction: 'sv', baseCredits: 10500, aiAggro: 1.18,
      subs: [
        { sub: '11.1', map: 'plitvice', name: { hr: 'Združeni raspored', de: 'Gemeinsamer Aufmarsch', en: 'Joint Deployment' }, objType: 'capture_oil', pBuilds: ['hq','power','refinery','barracks','warfactory'], pUnits: ['tank_med','apc','engineer','rifle'], eBuilds: ['hq','power','barracks','bunker'], eUnits: ['tank_med','apc'] },
        { sub: '11.2', map: 'lika', name: { hr: 'Ekstremna zima', de: 'Extremer Winter', en: 'Extreme Winter' }, objType: 'survive', surviveSec: 900, pBuilds: ['hq','power','advpower','refinery','barracks','depot'], pUnits: ['medic','medic','rifle','at','tank_med'], eBuilds: ['hq','power','warfactory','radar'], eUnits: ['tank_med','vbr'] },
        { sub: '11.3', map: 'dinara', name: { hr: 'Visovi Dinare', de: 'Höhen der Dinara', en: 'Dinara Peaks' }, objType: 'destroy_air', pBuilds: ['hq','power','refinery','barracks','warfactory','radar'], pUnits: ['sniper','at','aa_inf','tank_heavy'], eBuilds: ['hq','power','radar','turret','aabattery'], eUnits: ['tank_med','apc'] },
        { sub: '11.4', map: 'bosnia', name: { hr: 'Livanjsko polje', de: 'Livno-Ebene', en: 'Livno Valley' }, objType: 'destroy_hq', pBuilds: ['hq','power','advpower','refinery','barracks','warfactory','depot'], pUnits: ['tank_heavy','tank_med','vbr','aa_veh'], eBuilds: ['hq','power','refinery','warfactory','radar','turret'], eUnits: ['tank_heavy','tank_med','vbr'] },
        { sub: '11.5', map: 'lika', name: { hr: 'Zimska baza', de: 'Winterbasis', en: 'Winter Base' }, objType: 'destroy_all', pBuilds: ['hq','power','advpower','refinery','barracks','warfactory','radar','depot','tech'], pUnits: ['tank_heavy','howitzer','vbr','medic'], eBuilds: ['hq','power','refinery','warfactory','radar','tech','turret'], eUnits: ['tank_heavy','howitzer','apc'] }
      ]
    },
    {
      year: 1995, code: 12,
      title: { hr: 'Operacija Bljesak', de: 'Operation Bljesak', en: 'Operation Flash' },
      type: { hr: '"Kliješta" / munjevita mehanizirana ofenziva', de: 'Mechanisierte Blitzoffensive', en: 'Mechanized Pincer Offensive' },
      map: 'slavonia', faction: 'hv', enemyFaction: 'sv', baseCredits: 13000, aiAggro: 1.25,
      subs: [
        { sub: '12.1', map: 'slavonia', name: { hr: 'Dvostruki udar', de: 'Doppelschlag', en: 'Twin Thrust' }, objType: 'destroy_hq', pBuilds: ['hq','power','advpower','refinery','barracks','warfactory','radar','airfield'], pUnits: ['tank_heavy','tank_med','apc','jet_fighter'], eBuilds: ['hq','power','warfactory','radar','turret'], eUnits: ['tank_heavy','tank_med','apc'] },
        { sub: '12.2', map: 'urban', name: { hr: 'Spajanje kod Okučana', de: 'Verbindung bei Okučani', en: 'Linkup at Okučani' }, objType: 'capture_oil', pBuilds: ['hq','power','refinery','barracks','warfactory','depot'], pUnits: ['tank_heavy','tank_heavy','apc','engineer'], eBuilds: ['hq','power','refinery','warfactory','turret'], eUnits: ['tank_heavy','vbr'] },
        { sub: '12.3', map: 'vukovar', name: { hr: 'Autocesta Zagreb – Lipovac', de: 'Autobahn Zagreb–Lipovac', en: 'Highway Corridor' }, objType: 'destroy_air', pBuilds: ['hq','power','advpower','refinery','barracks','warfactory','radar'], pUnits: ['tank_heavy','vbr','aa_veh','commando'], eBuilds: ['hq','power','radar','aabattery','turret'], eUnits: ['tank_med','apc','vbr'] },
        { sub: '12.4', map: 'slavonia', name: { hr: 'Južni bok (Jasenovac)', de: 'Südflanke (Jasenovac)', en: 'Southern Flank (Jasenovac)' }, objType: 'destroy_hq', pBuilds: ['hq','power','refinery','barracks','warfactory','depot','airfield'], pUnits: ['tank_heavy','heli_attack','jet_bomber','apc'], eBuilds: ['hq','power','warfactory','radar','turret'], eUnits: ['tank_heavy','apc'] },
        { sub: '12.5', map: 'urban', name: { hr: 'Okruženje Pakraca', de: 'Einkreisung von Pakrac', en: 'Encircling Pakrac' }, objType: 'destroy_all', pBuilds: ['hq','power','advpower','refinery','barracks','warfactory','radar','depot','airfield','tech'], pUnits: ['tank_heavy','tank_heavy','howitzer','vbr','jet_bomber'], eBuilds: ['hq','power','refinery','warfactory','radar','tech','turret','aabattery'], eUnits: ['tank_heavy','howitzer','vbr','tank_med'] }
      ]
    },
    {
      year: 1995, code: 13,
      title: { hr: "Operacija Ljeto '95", de: "Operation Sommer '95", en: "Operation Summer '95" },
      type: { hr: 'Kombinirana planinsko-dolinska ofenziva', de: 'Gebirgs- & Taloffensive', en: 'Mountain-Valley Offensive' },
      map: 'dinara', faction: 'hv', enemyFaction: 'sv', baseCredits: 13500, aiAggro: 1.28,
      subs: [
        { sub: '13.1', map: 'dinara', name: { hr: 'Silazak s planine', de: 'Abstieg vom Gebirge', en: 'Descent from the Ridge' }, objType: 'destroy_hq', pBuilds: ['hq','power','advpower','refinery','barracks','warfactory','radar'], pUnits: ['tank_heavy','tank_med','vbr','apc'], eBuilds: ['hq','power','warfactory','bunker','turret'], eUnits: ['tank_heavy','tank_med'] },
        { sub: '13.2', map: 'bosnia', name: { hr: 'Bosansko Grahovo', de: 'Bosansko Grahovo', en: 'Bosansko Grahovo' }, objType: 'capture_oil', pBuilds: ['hq','power','refinery','barracks','warfactory','depot'], pUnits: ['engineer','tank_heavy','aa_veh','apc'], eBuilds: ['hq','power','refinery','warfactory','turret'], eUnits: ['tank_med','vbr'] },
        { sub: '13.3', map: 'knin', name: { hr: 'Glamoč i Šator', de: 'Glamoč & Šator', en: 'Glamoč & Šator' }, objType: 'destroy_air', pBuilds: ['hq','power','advpower','refinery','barracks','warfactory','radar','airfield','tech'], pUnits: ['howitzer','jet_bomber','tank_heavy','heli_attack'], eBuilds: ['hq','power','radar','airfield','aabattery','turret'], eUnits: ['tank_heavy','howitzer','heli_attack'] },
        { sub: '13.4', map: 'bosnia', name: { hr: 'Obrana Grahova', de: 'Verteidigung von Grahovo', en: 'Defend Grahovo' }, objType: 'survive', surviveSec: 900, pBuilds: ['hq','power','advpower','refinery','barracks','warfactory','radar','depot','turret','aabattery'], pUnits: ['tank_heavy','tank_heavy','aa_veh','jet_fighter'], eBuilds: ['hq','power','refinery','warfactory','radar','tech'], eUnits: ['tank_heavy','tank_heavy','vbr','jet_bomber'] },
        { sub: '13.5', map: 'knin', name: { hr: 'Obruč oko Knina', de: 'Ring um Knin', en: 'Knin Encirclement' }, objType: 'destroy_all', pBuilds: ['hq','power','advpower','refinery','barracks','warfactory','radar','depot','airfield','tech'], pUnits: ['tank_heavy','tank_heavy','howitzer','vbr','jet_fighter'], eBuilds: ['hq','power','refinery','warfactory','radar','tech','turret','aabattery'], eUnits: ['tank_heavy','howitzer','vbr','heli_attack'] }
      ]
    },
    {
      year: 1995, code: 14,
      title: { hr: 'Operacija Oluja', de: 'Operation Oluja', en: 'Operation Storm' },
      type: { hr: 'Velika završnica na više sektora', de: 'Großoffensive über mehrere Sektoren', en: 'Multi-Sector Grand Offensive' },
      map: 'knin', faction: 'hv', enemyFaction: 'sv', baseCredits: 16000, aiAggro: 1.38,
      subs: [
        { sub: '14.1', map: 'night', name: { hr: 'Vatrena priprema', de: 'Feuervorbereitung', en: 'Fire Preparation' }, objType: 'destroy_air', pBuilds: ['hq','power','advpower','refinery','barracks','warfactory','radar','airfield','tech'], pUnits: ['howitzer','vbr','jet_fighter','jet_bomber'], eBuilds: ['hq','power','radar','airfield','aabattery','turret'], eUnits: ['tank_heavy','howitzer','jet_fighter'] },
        { sub: '14.2', map: 'knin', name: { hr: 'Kninski i lički smjer', de: 'Richtung Knin & Lika', en: 'Knin & Lika Thrust' }, objType: 'destroy_hq', pBuilds: ['hq','power','advpower','refinery','barracks','warfactory','radar','depot','airfield','tech'], pUnits: ['tank_heavy','tank_heavy','tank_heavy','heli_attack','jet_bomber'], eBuilds: ['hq','power','refinery','warfactory','radar','tech','turret','aabattery'], eUnits: ['tank_heavy','tank_heavy','vbr','howitzer'] },
        { sub: '14.3', map: 'urban', name: { hr: 'Sektor Banovina', de: 'Sektor Banovina', en: 'Banovina Sector' }, objType: 'destroy_hq', pBuilds: ['hq','power','advpower','refinery','barracks','warfactory','radar','depot','tech'], pUnits: ['tank_heavy','tank_heavy','apc','commando','howitzer'], eBuilds: ['hq','power','refinery','warfactory','radar','turret','aabattery'], eUnits: ['tank_heavy','tank_med','vbr'] },
        { sub: '14.4', map: 'plitvice', name: { hr: 'Deblokada Bihaća', de: 'Entsatz von Bihać', en: 'Bihać Linkup' }, objType: 'capture_oil', pBuilds: ['hq','power','advpower','refinery','barracks','warfactory','radar','depot','airfield'], pUnits: ['engineer','tank_heavy','tank_heavy','heli_attack','aa_veh'], eBuilds: ['hq','power','refinery','warfactory','radar','turret'], eUnits: ['tank_heavy','vbr','apc'] },
        { sub: '14.5', map: 'bosnia', name: { hr: 'Predaja Korduna', de: 'Kapitulation von Kordun', en: 'Kordun Surrender' }, objType: 'destroy_all', pBuilds: ['hq','power','advpower','refinery','barracks','warfactory','radar','depot','airfield','tech'], pUnits: ['tank_heavy','tank_heavy','tank_heavy','howitzer','vbr','jet_fighter','jet_bomber'], eBuilds: ['hq','power','refinery','warfactory','radar','airfield','tech','turret','aabattery'], eUnits: ['tank_heavy','tank_heavy','howitzer','vbr','jet_bomber','heli_attack'] }
      ]
    },
    {
      year: 1995, code: 15,
      title: { hr: 'Operacije Maestral i Južni potez', de: 'Operationen Maestral & Južni Potez', en: 'Operations Maestral & Southern Move' },
      type: { hr: 'Koalicijski završni pohod', de: 'Koalitions-Finaloffensive', en: 'Coalition Final Campaign' },
      map: 'bosnia', faction: 'hv', enemyFaction: 'sv', baseCredits: 18000, aiAggro: 1.48,
      subs: [
        { sub: '15.1', map: 'bosnia', name: { hr: 'Proboj Maestrala', de: 'Durchbruch Maestral', en: 'Maestral Breakthrough' }, objType: 'destroy_hq', pBuilds: ['hq','power','advpower','refinery','barracks','warfactory','radar','depot','airfield','tech'], pUnits: ['tank_heavy','tank_heavy','vbr','heli_attack','jet_fighter'], eBuilds: ['hq','power','refinery','warfactory','radar','turret'], eUnits: ['tank_heavy','tank_med','vbr'] },
        { sub: '15.2', map: 'maslenica', name: { hr: 'Prometna čvorišta', de: 'Verkehrsknoten', en: 'Transit Hubs' }, objType: 'capture_oil', pBuilds: ['hq','power','advpower','refinery','barracks','warfactory','radar','depot','airfield'], pUnits: ['engineer','engineer','tank_heavy','tank_heavy','howitzer'], eBuilds: ['hq','power','refinery','warfactory','radar','turret','aabattery'], eUnits: ['tank_heavy','howitzer','vbr'] },
        { sub: '15.3', map: 'dinara', name: { hr: 'Pokretanje Južnog poteza', de: 'Start Južni Potez', en: 'Southern Move Launch' }, objType: 'destroy_air', pBuilds: ['hq','power','advpower','refinery','barracks','warfactory','radar','depot','airfield','tech'], pUnits: ['howitzer','vbr','jet_fighter','jet_bomber','tank_heavy'], eBuilds: ['hq','power','radar','airfield','tech','turret','aabattery'], eUnits: ['tank_heavy','howitzer','jet_fighter','heli_attack'] },
        { sub: '15.4', map: 'vukovar', name: { hr: 'Mrkonjić Grad i HE Bočac', de: 'Mrkonjić Grad & HE Bočac', en: 'Mrkonjić Grad & Bočac Dam' }, objType: 'destroy_hq', pBuilds: ['hq','power','advpower','refinery','barracks','warfactory','radar','depot','airfield','tech'], pUnits: ['tank_heavy','tank_heavy','commando','jet_bomber','howitzer'], eBuilds: ['hq','power','refinery','warfactory','radar','tech','turret','aabattery'], eUnits: ['tank_heavy','tank_heavy','howitzer','vbr'] },
        { sub: '15.5', map: 'bosnia', name: { hr: 'Visovi Manjače', de: 'Höhen von Manjača', en: 'Manjača Heights' }, objType: 'destroy_all', pBuilds: ['hq','power','advpower','refinery','barracks','warfactory','radar','depot','airfield','tech'], pUnits: ['tank_heavy','tank_heavy','tank_heavy','howitzer','vbr','jet_fighter','jet_bomber','heli_attack'], eBuilds: ['hq','power','refinery','warfactory','radar','airfield','airfield','tech','turret','aabattery','bunker'], eUnits: ['tank_heavy','tank_heavy','tank_heavy','howitzer','vbr','jet_fighter','jet_bomber','heli_attack'] }
      ]
    }
  ];

  const OBJ_LABELS = {
    destroy_hq:  { hr: 'Uništi neprijateljsko Zapovjedništvo', de: 'Zerstöre den feindlichen Bauhof', en: 'Destroy enemy HQ' },
    destroy_all: { hr: 'Uništi sve neprijateljske baze i snage', de: 'Vernichte alle feindlichen Basen & Kräfte', en: 'Destroy all enemy bases & forces' },
    survive:     { hr: 'Obrani položaj do isteka vremena', de: 'Halte die Stellung bis Zeitablauf', en: 'Hold position until timer expires' },
    capture_oil: { hr: 'Zauzmi strateške točke / izvore inženjercima', de: 'Sichere Schlüsselziele mit Ingenieuren', en: 'Secure key objectives with Engineers' },
    destroy_air: { hr: 'Uništi neprijateljske Aerodrome, Radare i PZO', de: 'Zerstöre Flugplätze, Radar & Flak', en: 'Destroy enemy Airfields, Radars & AA' },
    commando:    { hr: 'Izvedi prepad i uništi zapovjedne ciljeve', de: 'Führe Überfall aus & zerstöre Ziele', en: 'Execute raid & destroy command targets' },
    convoy:          { hr: 'Prati konvoj i sačuvaj vozila', de: 'Konvoi eskortieren & Fahrzeuge retten', en: 'Escort convoy & save vehicles' },
    control_points:  { hr: 'Zauzmi i drži kontrolne točke', de: 'Kontrollpunkte halten', en: 'Capture & hold control zones' },
    sabotage_extract:{ hr: 'Sabotiraj ciljeve i izvuci snage', de: 'Ziele sabotieren & evakuieren', en: 'Sabotage targets & extract forces' },
    counter_battery: { hr: 'Pronađi i uništi neprijateljske baterije', de: 'Feindliche Batterien aufklären & zerstören', en: 'Locate & destroy enemy batteries' },
    siege_surrender: { hr: 'Blokiraj vojarnu do predaje', de: 'Kaserne bis zur Kapitulation belagern', en: 'Siege barracks until surrender' },
    bridgehead:      { hr: 'Osiguraj mostobran i prijelaz', de: 'Brückenkopf & Übergang sichern', en: 'Secure bridgehead & crossing' }
  };

  const ALL = [];
  let seq = 1;

  MAIN_MISSIONS.forEach((mm, mIdx) => {
    mm.subs.forEach((s, sIdx) => {
      const id = seq++;
      const scale = 1 + mIdx * 0.06 + sIdx * 0.03;
      ALL.push({
        id,
        code: s.sub,
        year: mm.year,
        mainIndex: mm.code,
        subIndex: sIdx + 1,
        faction: mm.faction,
        enemyFaction: mm.enemyFaction,
        map: s.map || mm.map,
        objType: s.objType,
        surviveSec: s.surviveSec || 0,
        credits: Math.round(mm.baseCredits * (0.85 + sIdx * 0.1)),
        aiAggro: +(mm.aiAggro * scale).toFixed(2),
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
          hr: `${mm.year}. — ${mm.title.hr} (${mm.type.hr}). ${s.name.hr}.`,
          de: `${mm.year}. — ${mm.title.de} (${mm.type.de}). ${s.name.de}.`,
          en: `${mm.year}. — ${mm.title.en} (${mm.type.en}). ${s.name.en}.`
        }
      });
    });
  });


  const MODE_ROTATION = ['destroy_hq', 'convoy', 'control_points', 'sabotage_extract', 'counter_battery', 'siege_surrender', 'bridgehead', 'survive', 'destroy_all'];
  const MUTATOR_POOL = ['night', 'fog', 'snow', 'supply', 'mines'];
  const AI_DOCTRINES = ['attrition', 'steel_wave', 'ambush', 'opportunist'];

  const OP_MODE_MAP = {
    1: 'commando',          // Plitvice: izvidnica, zasjede, čišćenje
    2: 'sabotage_extract',  // Borovo Selo: izvlačenje i proboj
    3: 'siege_surrender',   // Vojarne: blokada i predaja
    4: 'survive',           // Vukovar: sektorska obrana
    5: 'control_points',    // Dubrovnik: kote i obrana grada
    6: 'bridgehead',        // Otkos/Orkan: ofenziva i prijelaz
    7: 'sabotage_extract',  // Miljevci: prepad i povlačenje
    8: 'convoy',            // Tigar: pratnja i deblokada
    9: 'bridgehead',        // Maslenica: mostobran i pista
    10: 'counter_battery',  // Medački džep: lov na baterije
    11: 'survive',          // Zima '94: zimska izdržljivost
    12: 'convoy',           // Bljesak: brzi koridor
    13: 'control_points',   // Ljeto '95: planinske kote
    14: 'destroy_all',      // Oluja: slom svih sektora
    15: 'destroy_hq'        // Maestral: završni zapovjedni udar
  };

  ALL.forEach((m, idx) => {
    if (m.id > 1 && OP_MODE_MAP[m.mainIndex]) {
      // Keep explicit capture_oil / destroy_air where already set, otherwise align with operation
      if (m.objType === 'destroy_hq' || m.objType === 'survive' || m.objType === 'destroy_all') {
        m.objType = OP_MODE_MAP[m.mainIndex];
      }
    }
    if (m.objType === 'survive' && !m.surviveSec) m.surviveSec = 240;
    if (m.objType === 'convoy') m.surviveSec = 140;
    if (m.objType === 'control_points') m.surviveSec = 135;
    if (m.objType === 'siege_surrender') m.surviveSec = 120;

    const muts = [];
    if (m.map === 'night') muts.push('night');
    if (m.map === 'plitvice') muts.push('fog');
    if (m.map === 'lika') muts.push('snow');
    const m1 = MUTATOR_POOL[(idx + m.mainIndex) % MUTATOR_POOL.length];
    if (!muts.includes(m1)) muts.push(m1);
    m.mutators = muts.slice(0, 2);
    m.aiDoctrine = AI_DOCTRINES[(m.mainIndex + m.subIndex) % AI_DOCTRINES.length];
  });

  function isUnlocked(missionId, progressMap = {}) {
    const id = Number(missionId);
    if (id <= 1) return true;
    return (progressMap[id - 1] || 0) > 0;
  }


  const DIFF_BALANCE = {
    easy:      { pCreditMult: 1.00, eCreditMult: 0.75, eAggroMult: 0.85, eBuildCap: 0.80, eUnitMult: 0.85, waveIntervalMult: 1.25, aiTickMult: 1.30, aiIncome: 85 },
    medium:    { pCreditMult: 0.75, eCreditMult: 1.05, eAggroMult: 1.05, eBuildCap: 1.00, eUnitMult: 1.15, waveIntervalMult: 1.00, aiTickMult: 1.00, aiIncome: 120 },
    hard:      { pCreditMult: 0.58, eCreditMult: 1.35, eAggroMult: 1.25, eBuildCap: 1.00, eUnitMult: 1.45, waveIntervalMult: 0.78, aiTickMult: 0.78, aiIncome: 165 },
    brutal:    { pCreditMult: 0.45, eCreditMult: 1.65, eAggroMult: 1.45, eBuildCap: 1.00, eUnitMult: 1.75, waveIntervalMult: 0.62, aiTickMult: 0.62, aiIncome: 220 },
    hell:      { pCreditMult: 0.35, eCreditMult: 2.00, eAggroMult: 1.68, eBuildCap: 1.00, eUnitMult: 2.05, waveIntervalMult: 0.50, aiTickMult: 0.50, aiIncome: 280 },
    nightmare: { pCreditMult: 0.28, eCreditMult: 2.40, eAggroMult: 1.95, eBuildCap: 1.00, eUnitMult: 2.40, waveIntervalMult: 0.40, aiTickMult: 0.40, aiIncome: 360 }
  };

  function forDifficulty(mission, diff = 'easy') {
    const cfg = DIFF_BALANCE[diff] || DIFF_BALANCE.easy;
    const isStealth = !mission.pBuilds || mission.pBuilds.length === 0;
    const credits = isStealth ? 0 : Math.round(mission.credits * cfg.pCreditMult);
    const aiAggro = +(mission.aiAggro * cfg.eAggroMult).toFixed(2);

    // Keep full enemy base structure; only trim a couple of extra towers on Easy
    let eBuilds = mission.eBuilds.slice();
    if (isStealth) {
      const cap = diff === 'hard' ? 4 : diff === 'medium' ? 3 : 2;
      eBuilds = eBuilds.slice(0, Math.min(eBuilds.length, cap));
    } else if (diff === 'easy' && eBuilds.length > 4) {
      eBuilds = eBuilds.slice(0, Math.max(4, Math.ceil(eBuilds.length * cfg.eBuildCap)));
    }

    // Scale enemy starting units cleanly per difficulty
    let eUnits = mission.eUnits.slice();
    if (isStealth) {
      const uCount = diff === 'hard' ? 4 : diff === 'medium' ? 3 : 2;
      const pool = ['rifle', 'at', 'scout', 'apc'];
      while (eUnits.length < uCount) eUnits.push(pool[eUnits.length % pool.length]);
      eUnits = eUnits.slice(0, uCount);
    } else {
      const targetLen = Math.max(eUnits.length, Math.round(eUnits.length * cfg.eUnitMult));
      const pool = diff === 'hard'
        ? ['tank_heavy', 'tank_med', 'vbr', 'apc', 'at']
        : diff === 'medium'
          ? ['tank_med', 'apc', 'at', 'rifle']
          : ['rifle', 'at', 'scout'];
      while (eUnits.length < targetLen) eUnits.push(pool[eUnits.length % pool.length]);
    }

    return {
      ...mission,
      difficulty: diff,
      credits,
      aiAggro,
      eBuilds,
      eUnits,
      eCreditMult: cfg.eCreditMult,
      waveIntervalMult: cfg.waveIntervalMult,
      aiTickMult: cfg.aiTickMult,
      aiIncome: cfg.aiIncome,
      isStealth
    };
  }

  return {
    DIFF_BALANCE,
    forDifficulty,
    ALL,
    MAIN_MISSIONS,
    isUnlocked,
    getById(id) {
      return ALL.find(m => m.id === Number(id)) || ALL[0];
    },
    getByFaction(faction) {
      if (faction === 'sv') return [];
      return ALL.filter(m => m.faction === 'hv');
    },
    getObjText(mission, lang = 'hr') {
      const o = OBJ_LABELS[mission.objType] || OBJ_LABELS.destroy_hq;
      let txt = o[lang] || o.hr;
      if (mission.objType === 'survive' && mission.surviveSec) {
        const mins = Math.floor(mission.surviveSec / 60);
        const secs = String(mission.surviveSec % 60).padStart(2, '0');
        txt += ` (${mins}:${secs})`;
      }
      return txt;
    }
  };
})();
