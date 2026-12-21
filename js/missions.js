window.RTS = window.RTS || {};

window.RTS.MISSIONS = (() => {
  // 25 jedinstvenih taktičkih scenarija (koriste se za HV 1–25 i zrcalno s prilagođenim nazivima za SV 26–50)
  const TEMPLATES = [
    {
      map: 'slavonia', objType: 'destroy_hq', credits: 6500, aiAggro: 0.7,
      pBuilds: ['hq', 'power', 'barracks'],
      pUnits: ['rifle', 'rifle', 'rifle', 'at', 'scout'],
      eBuilds: ['hq', 'power', 'barracks', 'bunker'],
      eUnits: ['rifle', 'rifle', 'scout'],
      hv: { hr: 'Mostobran na rijeci', de: 'Brückenkopf am Fluss', en: 'River Bridgehead' },
      sv: { hr: 'Prodor preko mosta', de: 'Vorstoß über die Brücke', en: 'Bridge Breakthrough' },
      desc: {
        hr: 'Uspostavi bazu na južnoj obali, osiguraj prijelaze i neutraliziraj suparničko zapovjedništvo.',
        de: 'Errichte die Basis am Südufer, sichere die Brücken und schalte den gegnerischen Bauhof aus.',
        en: 'Establish your forward base, secure the river crossings, and neutralize the enemy HQ.'
      }
    },
    {
      map: 'dinara', objType: 'capture_oil', credits: 7000, aiAggro: 0.75,
      pBuilds: ['hq', 'power', 'refinery', 'barracks'],
      pUnits: ['rifle', 'rifle', 'engineer', 'engineer', 'apc'],
      eBuilds: ['hq', 'power', 'barracks', 'bunker', 'bunker'],
      eUnits: ['rifle', 'rifle', 'at', 'apc'],
      hv: { hr: 'Izvori u kršu', de: 'Quellen im Karst', en: 'Karst Oil Fields' },
      sv: { hr: 'Kontrola goriva', de: 'Treibstoffkontrolle', en: 'Fuel Control' },
      desc: {
        hr: 'Pošalji inženjerce i zauzmi obje strateške naftne bušotine na krškom platou.',
        de: 'Schicke Ingenieure los und erobere beide strategischen Ölquellen im Karst.',
        en: 'Escort your Combat Engineers to capture both strategic oil derricks in the pass.'
      }
    },
    {
      map: 'urban', objType: 'survive', surviveSec: 210, credits: 7500, aiAggro: 0.85,
      pBuilds: ['hq', 'power', 'barracks', 'bunker', 'bunker'],
      pUnits: ['rifle', 'rifle', 'rifle', 'at', 'medic', 'sniper'],
      eBuilds: ['hq', 'power', 'barracks', 'warfactory'],
      eUnits: ['rifle', 'rifle', 'apc', 'tank_med'],
      hv: { hr: 'Obrana gradske jezgre', de: 'Verteidigung des Zentrums', en: 'Hold the City Center' },
      sv: { hr: 'Čvrsta točka', de: 'Fester Stützpunkt', en: 'Hold the Perimeter' },
      desc: {
        hr: 'Zaposjedni civilne zgrade pješadijom i izdrži valove napada dok ne stigne pojačanje.',
        de: 'Besetze Gebäude mit Infanterie und halte den Angriffswellen bis zur Verstärkung stand.',
        en: 'Garrison city buildings with infantry and hold your HQ until reinforcements arrive.'
      }
    },
    {
      map: 'lika', objType: 'destroy_hq', credits: 8000, aiAggro: 0.85,
      pBuilds: ['hq', 'power', 'refinery', 'barracks', 'warfactory'],
      pUnits: ['rifle', 'rifle', 'tank_med', 'tank_med', 'scout'],
      eBuilds: ['hq', 'power', 'refinery', 'barracks', 'warfactory', 'bunker'],
      eUnits: ['rifle', 'at', 'tank_med', 'apc'],
      hv: { hr: 'Zimski oklopni prodor', de: 'Winter-Panzervorstoß', en: 'Winter Armor Push' },
      sv: { hr: 'Snježna ofenziva', de: 'Schnee-Offensive', en: 'Snow Offensive' },
      desc: {
        hr: 'Probij se kroz zaleđenu šumu i potisni neprijateljsku oklopnu kolonu.',
        de: 'Brich durch den verschneiten Wald und schlage die feindliche Panzerkolonne zurück.',
        en: 'Push through the winter forest and break the enemy armored column.'
      }
    },
    {
      map: 'adriatic', objType: 'destroy_air', credits: 9000, aiAggro: 0.9,
      pBuilds: ['hq', 'power', 'refinery', 'barracks', 'warfactory', 'radar'],
      pUnits: ['rifle', 'aa_inf', 'aa_inf', 'aa_veh', 'tank_med', 'tank_med'],
      eBuilds: ['hq', 'power', 'advpower', 'radar', 'airfield', 'aabattery'],
      eUnits: ['heli_scout', 'heli_attack', 'apc', 'rifle'],
      hv: { hr: 'Jadranski zračni štit', de: 'Adria-Luftschutz', en: 'Adriatic Air Shield' },
      sv: { hr: 'Obalna uzletna staza', de: 'Küsten-Flugfeld', en: 'Coastal Runway' },
      desc: {
        hr: 'Postavi PZO obranu duž obale i uništi neprijateljski Aerodrom i Radarski centar.',
        de: 'Errichte eine Flak-Abwehr an der Küste und zerstöre Flugplatz und Radarzentrum.',
        en: 'Deploy AA defenses along the coast and destroy the enemy Airfield and Radar Dome.'
      }
    },
    {
      map: 'night', objType: 'commando', credits: 6000, aiAggro: 0.85,
      pBuilds: ['hq', 'power', 'barracks', 'radar'],
      pUnits: ['commando', 'commando', 'sniper', 'sniper', 'medic', 'scout'],
      eBuilds: ['hq', 'power', 'barracks', 'radar', 'bunker', 'turret'],
      eUnits: ['rifle', 'rifle', 'rifle', 'apc', 'tank_med'],
      hv: { hr: 'Noćna sabotaža', de: 'Nacht-Sabotage', en: 'Midnight Sabotage' },
      sv: { hr: 'Tihi upad', de: 'Stiller Vorstoß', en: 'Silent Incursion' },
      desc: {
        hr: 'Pod okriljem noći vodi specijalce i snajperiste u uništenje protivničkog radara i stožera.',
        de: 'Führe Kommandos und Scharfschützen im Schutz der Nacht gegen Radar und Hauptquartier.',
        en: 'Lead your Spec-Ops Commandos and Snipers under cover of darkness to dismantle enemy command.'
      }
    },
    {
      map: 'slavonia', objType: 'destroy_all', credits: 9500, aiAggro: 0.95,
      pBuilds: ['hq', 'power', 'refinery', 'barracks', 'warfactory', 'radar', 'depot'],
      pUnits: ['tank_med', 'tank_med', 'tank_heavy', 'apc', 'aa_veh'],
      eBuilds: ['hq', 'power', 'refinery', 'barracks', 'warfactory', 'radar', 'turret'],
      eUnits: ['tank_med', 'tank_med', 'vbr', 'rifle', 'at'],
      hv: { hr: 'Topnička ravnica', de: 'Artillerie-Ebene', en: 'Artillery Plains' },
      sv: { hr: 'Vatreni val', de: 'Feuerwalze', en: 'Firestorm Valley' },
      desc: {
        hr: 'Upotrijebi Servisnu radionicu za popravak teških tenkova i očisti cijeli sektor.',
        de: 'Nutze die Reparaturwerkstatt für schwere Panzer und räume den gesamten Sektor.',
        en: 'Use your Service Depot to sustain heavy armor and clear all hostile presence from the valley.'
      }
    },
    {
      map: 'dinara', objType: 'survive', surviveSec: 240, credits: 8500, aiAggro: 1.0,
      pBuilds: ['hq', 'power', 'advpower', 'barracks', 'warfactory', 'radar', 'bunker', 'turret'],
      pUnits: ['tank_med', 'at', 'at', 'aa_inf', 'sniper', 'medic'],
      eBuilds: ['hq', 'power', 'refinery', 'barracks', 'warfactory', 'radar'],
      eUnits: ['tank_med', 'tank_heavy', 'apc', 'vbr', 'rifle'],
      hv: { hr: 'Bedem na Dinari', de: 'Bollwerk am Dinara', en: 'Bastion on Dinara' },
      sv: { hr: 'Planinska utvrda', de: 'Bergfestung', en: 'Mountain Fortress' },
      desc: {
        hr: 'Zadrži planinski prijevoj pune 4 minute pred nadolazećim oklopnim valovima.',
        de: 'Halte den Bergpass volle 4 Minuten gegen anrückende Panzerwellen.',
        en: 'Hold the mountain pass for 4 full minutes against relentless armored assaults.'
      }
    },
    {
      map: 'urban', objType: 'destroy_hq', credits: 9500, aiAggro: 1.0,
      pBuilds: ['hq', 'power', 'refinery', 'barracks', 'warfactory'],
      pUnits: ['flamer', 'flamer', 'rifle', 'rifle', 'apc', 'tank_med', 'medic'],
      eBuilds: ['hq', 'power', 'barracks', 'warfactory', 'bunker', 'bunker', 'turret'],
      eUnits: ['rifle', 'rifle', 'sniper', 'flamer', 'tank_med'],
      hv: { hr: 'Čišćenje blokova', de: 'Häuserkampf-Sektor', en: 'Block by Block' },
      sv: { hr: 'Ulični juriš', de: 'Straßensturm', en: 'Urban Assault' },
      desc: {
        hr: 'Plamenobacači i oklopnjaci su ključni za probijanje utvrđenih gradskih položaja.',
        de: 'Flammenwerfer und Schützenpanzer sind der Schlüssel gegen befestigte Stadtstellungen.',
        en: 'Flamethrowers and IFVs are vital to clear fortified urban strongpoints and reach the HQ.'
      }
    },
    {
      map: 'adriatic', objType: 'destroy_hq', credits: 11000, aiAggro: 1.05,
      pBuilds: ['hq', 'power', 'advpower', 'refinery', 'barracks', 'warfactory', 'radar', 'airfield'],
      pUnits: ['heli_attack', 'heli_attack', 'jet_fighter', 'tank_med', 'aa_veh'],
      eBuilds: ['hq', 'power', 'advpower', 'refinery', 'warfactory', 'radar', 'airfield', 'aabattery', 'turret'],
      eUnits: ['heli_attack', 'jet_fighter', 'tank_med', 'aa_veh'],
      hv: { hr: 'Nebeski juriš', de: 'Luftangriff Adria', en: 'Skies of the Adriatic' },
      sv: { hr: 'Zračna bitka za obalu', de: 'Luftschlacht an der Küste', en: 'Coastal Dogfight' },
      desc: {
        hr: 'Prva velika zračna operacija: iskoristi piste Aerodroma, lovce MiG-21 i borbene helikoptere.',
        de: 'Erste große Luftoperation: Nutze Flugplatz, MiG-21 Jäger und Kampfhubschrauber.',
        en: 'First major air operation: scramble MiG-21 fighters and Mi-24 gunships from your Airfield.'
      }
    },
    {
      map: 'lika', objType: 'capture_oil', credits: 9000, aiAggro: 1.05,
      pBuilds: ['hq', 'power', 'refinery', 'barracks', 'warfactory', 'radar'],
      pUnits: ['engineer', 'engineer', 'apc', 'tank_med', 'vbr', 'aa_inf'],
      eBuilds: ['hq', 'power', 'refinery', 'barracks', 'warfactory', 'bunker', 'turret'],
      eUnits: ['tank_med', 'tank_med', 'apc', 'rifle', 'at'],
      hv: { hr: 'Zaleđene bušotine', de: 'Gefrorene Ölfelder', en: 'Frozen Derricks' },
      sv: { hr: 'Zimska opskrba', de: 'Winterversorgung', en: 'Winter Supply Line' },
      desc: {
        hr: 'Osiguraj energetske resurse u snježnoj Lici zauzimanjem obje bušotine.',
        de: 'Sichere die Energieressourcen im verschneiten Lika durch Einnahme beider Ölquellen.',
        en: 'Secure vital winter supply lines by capturing both oil derricks across the frozen river.'
      }
    },
    {
      map: 'night', objType: 'destroy_air', credits: 10500, aiAggro: 1.1,
      pBuilds: ['hq', 'power', 'advpower', 'refinery', 'barracks', 'warfactory', 'radar', 'airfield'],
      pUnits: ['jet_fighter', 'jet_fighter', 'heli_scout', 'aa_veh', 'tank_heavy'],
      eBuilds: ['hq', 'power', 'advpower', 'radar', 'airfield', 'airfield', 'aabattery', 'aabattery'],
      eUnits: ['jet_fighter', 'heli_attack', 'aa_veh', 'tank_med'],
      hv: { hr: 'Noćni lovci', de: 'Nachtjäger', en: 'Night Interceptors' },
      sv: { hr: 'Ponoćna eskadrila', de: 'Mitternachts-Geschwader', en: 'Midnight Squadron' },
      desc: {
        hr: 'Presretni neprijateljske letjelice u noćnom zračnom prostoru i razori njihove uzletne piste.',
        de: 'Fange feindliche Flugzeuge bei Nacht ab und zerstöre ihre Startbahnen.',
        en: 'Intercept enemy aircraft under night skies and knock out every hostile Airfield and Radar.'
      }
    },
    {
      map: 'slavonia', objType: 'survive', surviveSec: 270, credits: 10000, aiAggro: 1.12,
      pBuilds: ['hq', 'power', 'advpower', 'refinery', 'barracks', 'warfactory', 'radar', 'depot', 'aabattery'],
      pUnits: ['tank_heavy', 'tank_med', 'vbr', 'aa_veh', 'medic', 'at'],
      eBuilds: ['hq', 'power', 'advpower', 'refinery', 'warfactory', 'radar', 'airfield'],
      eUnits: ['tank_heavy', 'tank_med', 'heli_attack', 'vbr', 'apc'],
      hv: { hr: 'Crta bez povlačenja', de: 'Linie ohne Rückzug', en: 'No Step Back' },
      sv: { hr: 'Željezni štit', de: 'Eiserner Schild', en: 'Iron Shield' },
      desc: {
        hr: 'Kombinirani kopneni i zračni napadi kreću preko oba mosta — izdrži do dolaska divizije.',
        de: 'Kombinierte Boden- und Luftangriffe rollen über beide Brücken — halte stand!',
        en: 'Combined armor and air assaults are crossing both bridges — hold out until relief arrives.'
      }
    },
    {
      map: 'dinara', objType: 'destroy_hq', credits: 12000, aiAggro: 1.15,
      pBuilds: ['hq', 'power', 'advpower', 'refinery', 'barracks', 'warfactory', 'radar', 'depot', 'tech'],
      pUnits: ['tank_heavy', 'tank_heavy', 'howitzer', 'aa_veh', 'commando'],
      eBuilds: ['hq', 'power', 'advpower', 'refinery', 'warfactory', 'radar', 'tech', 'turret', 'turret'],
      eUnits: ['tank_heavy', 'howitzer', 'vbr', 'tank_med', 'aa_veh'],
      hv: { hr: 'Grmljavina haubica', de: 'Donner der Haubitzen', en: 'Thunder of Howitzers' },
      sv: { hr: 'Teška vatra s brda', de: 'Schweres Bergfeuer', en: 'Ridge Artillery Duel' },
      desc: {
        hr: 'Tier 3 arsenal je otključan: 155mm haubice i M-84A probijaju planinske utvrde.',
        de: 'Tier-3-Arsenal freigeschaltet: Panzerhaubitzen und M-84A brechen die Bergstellungen.',
        en: 'Tier 3 unlocked: deploy 155mm self-propelled artillery and M-84A tanks to smash enemy bunkers.'
      }
    },
    {
      map: 'urban', objType: 'destroy_all', credits: 12000, aiAggro: 1.18,
      pBuilds: ['hq', 'power', 'advpower', 'refinery', 'barracks', 'warfactory', 'radar', 'depot'],
      pUnits: ['tank_heavy', 'flamer', 'flamer', 'sniper', 'commando', 'apc', 'medic'],
      eBuilds: ['hq', 'power', 'advpower', 'barracks', 'warfactory', 'radar', 'bunker', 'bunker', 'turret', 'aabattery'],
      eUnits: ['tank_heavy', 'tank_med', 'flamer', 'sniper', 'at', 'apc'],
      hv: { hr: 'Čelični grad', de: 'Stadt aus Stahl', en: 'City of Steel' },
      sv: { hr: 'Opsada betona', de: 'Beton-Belagerung', en: 'Concrete Siege' },
      desc: {
        hr: 'Eliminiraj sva protivnička uporišta u gusto izgrađenom urbanom sektoru.',
        de: 'Beseitige alle feindlichen Stützpunkte im dicht bebauten Stadtsektor.',
        en: 'Clear every hostile bastion and combat unit across the fortified urban grid.'
      }
    },
    {
      map: 'adriatic', objType: 'capture_oil', credits: 11500, aiAggro: 1.18,
      pBuilds: ['hq', 'power', 'advpower', 'refinery', 'barracks', 'warfactory', 'radar', 'airfield'],
      pUnits: ['engineer', 'engineer', 'heli_attack', 'jet_fighter', 'tank_heavy', 'aa_veh'],
      eBuilds: ['hq', 'power', 'advpower', 'refinery', 'warfactory', 'radar', 'airfield', 'aabattery', 'turret'],
      eUnits: ['jet_fighter', 'heli_attack', 'tank_heavy', 'apc', 'aa_inf'],
      hv: { hr: 'Naftni terminal', de: 'Ölterminal an der Küste', en: 'Coastal Oil Terminal' },
      sv: { hr: 'Energetski koridor', de: 'Energiekorridor', en: 'Energy Corridor' },
      desc: {
        hr: 'Uz zračnu potporu probij obalnu obranu i inženjercima preuzmi oba naftna postrojenja.',
        de: 'Durchbrich mit Luftunterstützung die Küstenabwehr und übernimm beide Ölquellen.',
        en: 'Use air cover to escort your Engineers and capture both strategic oil derricks.'
      }
    },
    {
      map: 'lika', objType: 'destroy_air', credits: 13000, aiAggro: 1.22,
      pBuilds: ['hq', 'power', 'advpower', 'refinery', 'barracks', 'warfactory', 'radar', 'depot', 'airfield', 'tech'],
      pUnits: ['jet_fighter', 'jet_bomber', 'heli_attack', 'aa_veh', 'tank_heavy'],
      eBuilds: ['hq', 'power', 'advpower', 'refinery', 'radar', 'airfield', 'airfield', 'aabattery', 'aabattery', 'turret'],
      eUnits: ['jet_fighter', 'jet_bomber', 'heli_attack', 'aa_veh', 'tank_med'],
      hv: { hr: 'Operacija Orao', de: 'Operation Adler', en: 'Operation Eagle' },
      sv: { hr: 'Zimska eskadrila', de: 'Winter-Geschwader', en: 'Winter Air Wing' },
      desc: {
        hr: 'Bombarderi i lovci odlučuju bitku iznad zaleđenih šuma — uništi neprijateljske aerodrome i radare.',
        de: 'Bomber und Jäger entscheiden über den vereisten Wäldern — zerstöre alle Flugplätze.',
        en: 'Bombers and interceptors rule the winter sky — neutralize all enemy Airfields and Radars.'
      }
    },
    {
      map: 'night', objType: 'survive', surviveSec: 300, credits: 12500, aiAggro: 1.25,
      pBuilds: ['hq', 'power', 'advpower', 'refinery', 'barracks', 'warfactory', 'radar', 'depot', 'turret', 'aabattery'],
      pUnits: ['tank_heavy', 'tank_heavy', 'aa_veh', 'vbr', 'sniper', 'medic'],
      eBuilds: ['hq', 'power', 'advpower', 'refinery', 'warfactory', 'radar', 'airfield', 'tech'],
      eUnits: ['tank_heavy', 'howitzer', 'jet_bomber', 'heli_attack', 'commando'],
      hv: { hr: 'Najduža noć', de: 'Die längste Nacht', en: 'The Longest Night' },
      sv: { hr: 'Noćna straža', de: 'Nachtwache', en: 'Night Watch' },
      desc: {
        hr: 'Izdrži 5 minuta masivnih noćnih napada tenkova, topništva i zračnih udara.',
        de: 'Überstehe 5 Minuten massiver Nachtangriffe aus Panzern, Artillerie und Luftschlägen.',
        en: 'Survive 5 minutes of intense nighttime armored, artillery, and aerial waves.'
      }
    },
    {
      map: 'slavonia', objType: 'destroy_hq', credits: 14000, aiAggro: 1.28,
      pBuilds: ['hq', 'power', 'advpower', 'refinery', 'barracks', 'warfactory', 'radar', 'depot', 'airfield', 'tech'],
      pUnits: ['tank_heavy', 'tank_heavy', 'vbr', 'howitzer', 'jet_fighter', 'jet_bomber'],
      eBuilds: ['hq', 'power', 'advpower', 'refinery', 'barracks', 'warfactory', 'radar', 'depot', 'airfield', 'tech', 'turret', 'aabattery'],
      eUnits: ['tank_heavy', 'tank_heavy', 'howitzer', 'jet_fighter', 'heli_attack', 'aa_veh'],
      hv: { hr: 'Velika tenkovska bitka', de: 'Große Panzerschlacht', en: 'Grand Armor Clash' },
      sv: { hr: 'Oklopni klin', de: 'Panzerkeil', en: 'Armored Wedge' },
      desc: {
        hr: 'Obje strane imaju punu Tier 3 tehnologiju — uskladi tenkove, haubice i avijaciju za proboj.',
        de: 'Beide Seiten verfügen über volle Tier-3-Technik — koordiniere Panzer, Haubitzen und Luftwaffe.',
        en: 'Full Tier 3 warfare on both sides — combine M-84As, artillery, and airstrikes to shatter their HQ.'
      }
    },
    {
      map: 'dinara', objType: 'commando', credits: 10000, aiAggro: 1.25,
      pBuilds: ['hq', 'power', 'advpower', 'barracks', 'radar', 'airfield', 'tech'],
      pUnits: ['commando', 'commando', 'commando', 'sniper', 'sniper', 'heli_attack', 'jet_bomber'],
      eBuilds: ['hq', 'power', 'advpower', 'refinery', 'warfactory', 'radar', 'tech', 'turret', 'aabattery', 'bunker'],
      eUnits: ['tank_heavy', 'tank_med', 'apc', 'aa_veh', 'rifle', 'at'],
      hv: { hr: 'Munjeviti udar', de: 'Blitzschlag im Gebirge', en: 'Lightning Strike' },
      sv: { hr: 'Specijalni desant', de: 'Spezial-Luftlandung', en: 'Special Airborne Strike' },
      desc: {
        hr: 'Kombiniraj padobranski desant, zračne udare i specijalce za kirurško uništenje stožera.',
        de: 'Kombiniere Fallschirmjäger, Luftschläge und Kommandos für einen Präzisionsschlag.',
        en: 'Combine paratroopers, bombers, and Spec-Ops teams for a precision strike on enemy command.'
      }
    },
    {
      map: 'urban', objType: 'destroy_hq', credits: 14500, aiAggro: 1.32,
      pBuilds: ['hq', 'power', 'advpower', 'refinery', 'barracks', 'warfactory', 'radar', 'depot', 'airfield', 'tech'],
      pUnits: ['tank_heavy', 'tank_heavy', 'flamer', 'commando', 'howitzer', 'heli_attack', 'aa_veh'],
      eBuilds: ['hq', 'power', 'advpower', 'refinery', 'barracks', 'warfactory', 'radar', 'airfield', 'tech', 'turret', 'turret', 'aabattery', 'bunker'],
      eUnits: ['tank_heavy', 'tank_heavy', 'vbr', 'howitzer', 'heli_attack', 'flamer', 'sniper'],
      hv: { hr: 'Oslobođenje metropole', de: 'Befreiung der Metropole', en: 'Liberation of the Hub' },
      sv: { hr: 'Bitka za raskrižje', de: 'Schlacht am Knotenpunkt', en: 'Battle for the Hub' },
      desc: {
        hr: 'Teške ulične borbe uz potporu bombardera i topništva — zauzmi grad i sruši zapovjedništvo.',
        de: 'Schwere Straßenkämpfe mit Bomber- und Artillerieunterstützung — erobere die Stadt.',
        en: 'Heavy urban warfare supported by gunships and artillery — push through the avenues to the HQ.'
      }
    },
    {
      map: 'lika', objType: 'destroy_all', credits: 15000, aiAggro: 1.35,
      pBuilds: ['hq', 'power', 'advpower', 'refinery', 'barracks', 'warfactory', 'radar', 'depot', 'airfield', 'tech'],
      pUnits: ['tank_heavy', 'tank_heavy', 'tank_heavy', 'vbr', 'howitzer', 'jet_fighter', 'jet_bomber'],
      eBuilds: ['hq', 'power', 'advpower', 'refinery', 'barracks', 'warfactory', 'radar', 'depot', 'airfield', 'tech', 'turret', 'turret', 'aabattery', 'aabattery'],
      eUnits: ['tank_heavy', 'tank_heavy', 'howitzer', 'vbr', 'jet_fighter', 'jet_bomber', 'heli_attack'],
      hv: { hr: 'Zimska oluja', de: 'Wintersturm', en: 'Winter Storm' },
      sv: { hr: 'Ledeni obruč', de: 'Eisiger Ring', en: 'Frozen Encirclement' },
      desc: {
        hr: 'Potpuni obračun po snijegu i ledu — uništi sve neprijateljske zgrade i oklopne snage.',
        de: 'Totaler Schlagabtausch in Eis und Schnee — vernichte alle feindlichen Kräfte.',
        en: 'All-out clash in snow and ice — eliminate every hostile structure and armored formation.'
      }
    },
    {
      map: 'adriatic', objType: 'destroy_all', credits: 15500, aiAggro: 1.38,
      pBuilds: ['hq', 'power', 'advpower', 'refinery', 'barracks', 'warfactory', 'radar', 'depot', 'airfield', 'tech'],
      pUnits: ['jet_fighter', 'jet_fighter', 'jet_bomber', 'jet_bomber', 'heli_attack', 'tank_heavy', 'howitzer'],
      eBuilds: ['hq', 'power', 'advpower', 'refinery', 'warfactory', 'radar', 'airfield', 'airfield', 'tech', 'aabattery', 'aabattery', 'turret', 'turret'],
      eUnits: ['jet_fighter', 'jet_fighter', 'jet_bomber', 'heli_attack', 'tank_heavy', 'tank_heavy', 'aa_veh'],
      hv: { hr: 'Gospodari Jadrana', de: 'Herren der Adria', en: 'Masters of the Adriatic' },
      sv: { hr: 'Obalna prevlast', de: 'Küsten-Vorherrschaft', en: 'Coastal Supremacy' },
      desc: {
        hr: 'Masovna zračno-kopnena bitka duž jadranske obale za potpunu kontrolu sektora.',
        de: 'Massive Luft-Boden-Schlacht entlang der Adriaküste um die vollständige Kontrolle.',
        en: 'Massive air-land battle along the Adriatic coast for complete theater supremacy.'
      }
    },
    {
      map: 'night', objType: 'destroy_hq', credits: 16000, aiAggro: 1.42,
      pBuilds: ['hq', 'power', 'advpower', 'refinery', 'barracks', 'warfactory', 'radar', 'depot', 'airfield', 'tech'],
      pUnits: ['tank_heavy', 'tank_heavy', 'howitzer', 'commando', 'commando', 'jet_fighter', 'jet_bomber', 'aa_veh'],
      eBuilds: ['hq', 'power', 'advpower', 'refinery', 'barracks', 'warfactory', 'radar', 'depot', 'airfield', 'tech', 'turret', 'turret', 'aabattery', 'aabattery'],
      eUnits: ['tank_heavy', 'tank_heavy', 'tank_heavy', 'howitzer', 'vbr', 'jet_fighter', 'jet_bomber', 'heli_attack'],
      hv: { hr: 'Pred zoru', de: 'Vor der Morgendämmerung', en: 'Before Dawn' },
      sv: { hr: 'Ponoćni proboj', de: 'Mitternachts-Durchbruch', en: 'Midnight Breakthrough' },
      desc: {
        hr: 'Predzadnji veliki ispit pod noćnim nebom — probij najjaču PZO i oklopnu obranu.',
        de: 'Die vorletzte große Prüfung bei Nacht — durchbrich stärkste Flak- und Panzerlinien.',
        en: 'Penultimate clash under night skies — breach heavy AA and armored lines to reach enemy HQ.'
      }
    },
    {
      map: 'slavonia', objType: 'destroy_all', credits: 18000, aiAggro: 1.5,
      pBuilds: ['hq', 'power', 'advpower', 'refinery', 'barracks', 'warfactory', 'radar', 'depot', 'airfield', 'tech'],
      pUnits: ['tank_heavy', 'tank_heavy', 'tank_heavy', 'howitzer', 'vbr', 'commando', 'jet_fighter', 'jet_fighter', 'jet_bomber', 'heli_attack'],
      eBuilds: ['hq', 'power', 'advpower', 'refinery', 'barracks', 'warfactory', 'radar', 'depot', 'airfield', 'airfield', 'tech', 'turret', 'turret', 'aabattery', 'aabattery', 'bunker'],
      eUnits: ['tank_heavy', 'tank_heavy', 'tank_heavy', 'howitzer', 'howitzer', 'vbr', 'jet_fighter', 'jet_fighter', 'jet_bomber', 'heli_attack', 'aa_veh'],
      hv: { hr: 'Završna operacija: Oluja', de: 'Finale Operation: Sturm', en: 'Final Operation: Storm' },
      sv: { hr: 'Završna bitka: Crvena Zora', de: 'Endschlacht: Rote Dämmerung', en: 'Final Battle: Red Dawn' },
      desc: {
        hr: 'Veliko finale kampanje! Sve gardijske brigade, teški oklop, topništvo i puna eskadrila u završnom obračunu.',
        de: 'Das große Finale der Kampagne! Alle Brigaden, schwere Panzer, Artillerie und die volle Luftwaffe im Endkampf.',
        en: 'The grand finale! Full armor divisions, heavy artillery, and air wings collide in the decisive battle.'
      }
    }
  ];

  const OBJ_LABELS = {
    destroy_hq:  { hr: 'Uništi neprijateljsko Zapovjedništvo', de: 'Zerstöre den feindlichen Bauhof', en: 'Destroy enemy Construction Yard' },
    destroy_all: { hr: 'Uništi sve neprijateljske baze i snage', de: 'Vernichte alle feindlichen Basen & Truppen', en: 'Destroy all enemy bases & forces' },
    survive:     { hr: 'Obrani svoje Zapovjedništvo do isteka vremena', de: 'Verteidige deinen Bauhof bis die Zeit abläuft', en: 'Defend your HQ until timer expires' },
    capture_oil: { hr: 'Zauzmi obje naftne bušotine inženjercima', de: 'Erobere beide Ölquellen mit Ingenieuren', en: 'Capture both Oil Derricks with Engineers' },
    destroy_air: { hr: 'Uništi sve neprijateljske Aerodrome i Radare', de: 'Zerstöre alle feindlichen Flugplätze & Radare', en: 'Destroy all enemy Airfields & Radars' },
    commando:    { hr: 'Uništi neprijateljski Radar i Zapovjedništvo', de: 'Zerstöre feindliches Radar & Bauhof', en: 'Destroy enemy Radar & HQ' }
  };

  const ALL = [];

  // 1–25: Hrvatska vojska (HV)
  TEMPLATES.forEach((tpl, i) => {
    ALL.push({
      id: i + 1,
      faction: 'hv',
      enemyFaction: 'sv',
      map: tpl.map,
      objType: tpl.objType,
      surviveSec: tpl.surviveSec || 0,
      credits: tpl.credits,
      aiAggro: tpl.aiAggro,
      pBuilds: tpl.pBuilds.slice(),
      pUnits: tpl.pUnits.slice(),
      eBuilds: tpl.eBuilds.slice(),
      eUnits: tpl.eUnits.slice(),
      title: tpl.hv,
      desc: tpl.desc
    });
  });

  // 26–50: SV / JNA (zrcalna kampanja sa svih 25 različitih misija)
  TEMPLATES.forEach((tpl, i) => {
    ALL.push({
      id: i + 26,
      faction: 'sv',
      enemyFaction: 'hv',
      map: tpl.map,
      objType: tpl.objType,
      surviveSec: tpl.surviveSec || 0,
      credits: tpl.credits,
      aiAggro: tpl.aiAggro,
      pBuilds: tpl.pBuilds.slice(),
      pUnits: tpl.pUnits.slice(),
      eBuilds: tpl.eBuilds.slice(),
      eUnits: tpl.eUnits.slice(),
      title: tpl.sv,
      desc: tpl.desc
    });
  });

  return {
    ALL,
    getById(id) {
      return ALL.find(m => m.id === Number(id)) || ALL[0];
    },
    getByFaction(faction) {
      return ALL.filter(m => m.faction === faction);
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
