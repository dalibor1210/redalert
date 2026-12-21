window.RTS = window.RTS || {};

window.RTS.MISSIONS = (() => {
  const MAIN_MISSIONS = [
    {
        "year": 1,
        "code": 1991,
        "style": "RA1",
        "map": "plitvice",
        "archetype": "stealth_raid",
        "baseCredits": 0,
        "aiAggro": 0.35,
        "supportPower": "Recon Scan",
        "title": {
            "hr": "Krvavi Uskrs na Plitvicama",
            "de": "Blutige Ostern an den Plitvicer Seen",
            "en": "Plitvice Lakes Infiltration"
        },
        "type": {
            "hr": "Infiltracija bez baze, magla rata, mine i relej",
            "de": "Infiltration ohne Basis, Nebel, Minen & Relais",
            "en": "Stealth infiltration, fog, mines & relay"
        },
        "secondaryObj": {
            "hr": "Očisti sve sporedne kolibe bez aktiviranja alarma",
            "de": "Alle Hütten ohne Alarm räumen",
            "en": "Clear cabins without triggering alarm"
        },
        "subs": [
            {
                "sub": "1.1",
                "map": "plitvice",
                "objType": "commando",
                "name": {
                    "hr": "Bijeli koridor",
                    "de": "Weißer Korridor",
                    "en": "White Corridor"
                },
                "pBuilds": [],
                "pUnits": [
                    "commando",
                    "sniper",
                    "medic",
                    "scout"
                ],
                "eBuilds": [
                    "bunker",
                    "power"
                ],
                "eUnits": [
                    "scout",
                    "rifle"
                ],
                "surviveSec": 0
            },
            {
                "sub": "1.2",
                "map": "lika",
                "objType": "convoy",
                "name": {
                    "hr": "Konvoj iz Rakitja",
                    "de": "Konvoi aus Rakitje",
                    "en": "Rakitje Convoy"
                },
                "pBuilds": [],
                "pUnits": [
                    "commando",
                    "scout",
                    "apc",
                    "medic"
                ],
                "eBuilds": [
                    "bunker",
                    "turret"
                ],
                "eUnits": [
                    "rifle",
                    "at",
                    "scout"
                ],
                "surviveSec": 140
            },
            {
                "sub": "1.3",
                "map": "bosnia",
                "objType": "control_points",
                "name": {
                    "hr": "Šumska zasjeda",
                    "de": "Waldhinterhalt",
                    "en": "Forest Ambush"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "bunker"
                ],
                "pUnits": [
                    "rifle",
                    "at",
                    "sniper",
                    "medic"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "barracks",
                    "bunker"
                ],
                "eUnits": [
                    "rifle",
                    "at",
                    "scout"
                ],
                "surviveSec": 135
            },
            {
                "sub": "1.4",
                "map": "night",
                "objType": "sabotage_extract",
                "name": {
                    "hr": "Uprava parka",
                    "de": "Parkverwaltung",
                    "en": "Park HQ Relay"
                },
                "pBuilds": [],
                "pUnits": [
                    "commando",
                    "commando",
                    "sniper",
                    "medic"
                ],
                "eBuilds": [
                    "hq",
                    "radar",
                    "bunker"
                ],
                "eUnits": [
                    "rifle",
                    "scout",
                    "apc"
                ],
                "surviveSec": 0
            },
            {
                "sub": "1.5",
                "map": "plitvice",
                "objType": "survive",
                "name": {
                    "hr": "Tampon-linija",
                    "de": "Pufferlinie",
                    "en": "Buffer Line"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "bunker",
                    "bunker"
                ],
                "pUnits": [
                    "rifle",
                    "at",
                    "commando",
                    "medic"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "barracks"
                ],
                "eUnits": [
                    "rifle",
                    "apc",
                    "scout"
                ],
                "surviveSec": 210
            }
        ]
    },
    {
        "year": 2,
        "code": 1991,
        "style": "RA1",
        "map": "urban",
        "archetype": "rescue_extract",
        "baseCredits": 0,
        "aiAggro": 0.55,
        "supportPower": "Smoke Screen / Medevac",
        "title": {
            "hr": "Masakr u Borovu Selu",
            "de": "Borovo Selo Evakuierung",
            "en": "Borovo Selo Extraction"
        },
        "type": {
            "hr": "Spašavanje u ulicama, zasjede i evakuacija",
            "de": "Straßenrettung, Hinterhalte & Evakuierung",
            "en": "Street rescue, ambushes & extraction"
        },
        "secondaryObj": {
            "hr": "Izvuci oba zarobljena policajca bez gubitka vozila",
            "de": "Beide Polizisten ohne Fahrzeugverlust retten",
            "en": "Extract both officers without losing transports"
        },
        "subs": [
            {
                "sub": "2.1",
                "map": "night",
                "objType": "commando",
                "name": {
                    "hr": "Trag u noći",
                    "de": "Spur in der Nacht",
                    "en": "Night Trail"
                },
                "pBuilds": [],
                "pUnits": [
                    "commando",
                    "scout",
                    "medic",
                    "sniper"
                ],
                "eBuilds": [
                    "hq",
                    "bunker"
                ],
                "eUnits": [
                    "rifle",
                    "scout"
                ],
                "surviveSec": 0
            },
            {
                "sub": "2.2",
                "map": "vukovar",
                "objType": "control_points",
                "name": {
                    "hr": "Ulazak iz Vinkovaca i Osijeka",
                    "de": "Anmarsch & Linkup",
                    "en": "Twin Linkup"
                },
                "pBuilds": [],
                "pUnits": [
                    "scout",
                    "apc",
                    "rifle",
                    "medic"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "bunker"
                ],
                "eUnits": [
                    "rifle",
                    "apc"
                ],
                "surviveSec": 135
            },
            {
                "sub": "2.3",
                "map": "urban",
                "objType": "survive",
                "name": {
                    "hr": "Kućni pakao",
                    "de": "Häuserkampf",
                    "en": "House Gauntlet"
                },
                "pBuilds": [
                    "hq",
                    "bunker"
                ],
                "pUnits": [
                    "rifle",
                    "at",
                    "apc",
                    "medic"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "barracks",
                    "bunker"
                ],
                "eUnits": [
                    "rifle",
                    "at",
                    "apc"
                ],
                "surviveSec": 210
            },
            {
                "sub": "2.4",
                "map": "vukovar",
                "objType": "sabotage_extract",
                "name": {
                    "hr": "Medevac krug",
                    "de": "Medevac-Zone",
                    "en": "Medevac Ring"
                },
                "pBuilds": [],
                "pUnits": [
                    "medic",
                    "medic",
                    "apc",
                    "commando"
                ],
                "eBuilds": [
                    "hq",
                    "radar",
                    "bunker"
                ],
                "eUnits": [
                    "rifle",
                    "scout",
                    "apc"
                ],
                "surviveSec": 0
            },
            {
                "sub": "2.5",
                "map": "slavonia",
                "objType": "convoy",
                "name": {
                    "hr": "Oklopni sat",
                    "de": "Panzer-Countdown",
                    "en": "Armor Clock"
                },
                "pBuilds": [],
                "pUnits": [
                    "apc",
                    "scout",
                    "at",
                    "medic"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "warfactory"
                ],
                "eUnits": [
                    "tank_med",
                    "apc",
                    "rifle"
                ],
                "surviveSec": 140
            }
        ]
    },
    {
        "year": 3,
        "code": 1991,
        "style": "RA1-2",
        "map": "adriatic",
        "archetype": "base_capture",
        "baseCredits": 4500,
        "aiAggro": 0.72,
        "supportPower": "Coastal Battery Volley",
        "title": {
            "hr": "Bitka za vojarne i Rujanski rat",
            "de": "Kasernenschlacht & Septemberkrieg",
            "en": "Barracks Capture & Sept War"
        },
        "type": {
            "hr": "Zauzimanje garnizona, zapljena arsenala i obala",
            "de": "Garnisonen erobern, Arsenale & Küste",
            "en": "Capture garrisons, seize arsenals & coast"
        },
        "secondaryObj": {
            "hr": "Sačuvaj skladišta streljiva netaknutima",
            "de": "Munitionsdepots unversehrt lassen",
            "en": "Keep ammo depots intact during capture"
        },
        "subs": [
            {
                "sub": "3.1",
                "map": "slavonia",
                "objType": "capture_oil",
                "name": {
                    "hr": "Opskrbni čvor",
                    "de": "Versorgungsknoten",
                    "en": "Supply Hub"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "barracks"
                ],
                "pUnits": [
                    "engineer",
                    "rifle",
                    "scout",
                    "apc"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "bunker"
                ],
                "eUnits": [
                    "rifle",
                    "apc"
                ],
                "surviveSec": 0
            },
            {
                "sub": "3.2",
                "map": "urban",
                "objType": "siege_surrender",
                "name": {
                    "hr": "Krađa arsenala",
                    "de": "Arsenal-Raub",
                    "en": "Arsenal Seizure"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "barracks"
                ],
                "pUnits": [
                    "engineer",
                    "engineer",
                    "apc",
                    "at"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "barracks",
                    "warfactory",
                    "bunker"
                ],
                "eUnits": [
                    "tank_med",
                    "apc"
                ],
                "surviveSec": 120
            },
            {
                "sub": "3.3",
                "map": "maslenica",
                "objType": "bridgehead",
                "name": {
                    "hr": "Most i obala",
                    "de": "Brücke & Küste",
                    "en": "Bridge & Coast"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "barracks",
                    "bunker"
                ],
                "pUnits": [
                    "engineer",
                    "at",
                    "aa_inf",
                    "apc"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "warfactory",
                    "turret"
                ],
                "eUnits": [
                    "tank_med",
                    "apc"
                ],
                "surviveSec": 0
            },
            {
                "sub": "3.4",
                "map": "adriatic",
                "objType": "control_points",
                "name": {
                    "hr": "Koridor Dalmacije",
                    "de": "Dalmatien-Korridor",
                    "en": "Dalmatia Corridor"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "barracks",
                    "warfactory"
                ],
                "pUnits": [
                    "tank_med",
                    "apc",
                    "at",
                    "engineer"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "warfactory",
                    "radar"
                ],
                "eUnits": [
                    "tank_med",
                    "vbr"
                ],
                "surviveSec": 135
            },
            {
                "sub": "3.5",
                "map": "lika",
                "objType": "survive",
                "name": {
                    "hr": "Utvrđeni pojas",
                    "de": "Befestigter Gürtel",
                    "en": "Fortified Belt"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "barracks",
                    "bunker",
                    "turret"
                ],
                "pUnits": [
                    "at",
                    "rifle",
                    "aa_inf",
                    "tank_med"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "warfactory",
                    "radar"
                ],
                "eUnits": [
                    "tank_heavy",
                    "apc"
                ],
                "surviveSec": 210
            }
        ]
    },
    {
        "year": 4,
        "code": 1991,
        "style": "RA1",
        "map": "vukovar",
        "archetype": "last_stand",
        "baseCredits": 2800,
        "aiAggro": 1.05,
        "supportPower": "Night Supply Drop / AT Mines",
        "title": {
            "hr": "Bitka za Vukovar",
            "de": "Schlacht um Vukovar",
            "en": "Battle of Vukovar"
        },
        "type": {
            "hr": "Last stand obrana sektora uz manjak resursa",
            "de": "Last-Stand-Verteidigung bei Knappheit",
            "en": "Last-stand sector defense under scarcity"
        },
        "secondaryObj": {
            "hr": "Spasi konvoj ranjenika prije pada prstena",
            "de": "Verwundetenkonvoi vor Durchbruch retten",
            "en": "Save wounded convoy before outer ring falls"
        },
        "subs": [
            {
                "sub": "4.1",
                "map": "vukovar",
                "objType": "survive",
                "name": {
                    "hr": "Prvi val",
                    "de": "Erste Welle",
                    "en": "First Wave"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "barracks",
                    "bunker",
                    "bunker"
                ],
                "pUnits": [
                    "at",
                    "at",
                    "rifle",
                    "medic"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "warfactory"
                ],
                "eUnits": [
                    "tank_med",
                    "apc"
                ],
                "surviveSec": 210
            },
            {
                "sub": "4.2",
                "map": "vukovar",
                "objType": "control_points",
                "name": {
                    "hr": "Četiri džepa",
                    "de": "Vier Taschen",
                    "en": "Four Pockets"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "barracks",
                    "bunker",
                    "turret"
                ],
                "pUnits": [
                    "at",
                    "flamer",
                    "sniper",
                    "medic"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "warfactory"
                ],
                "eUnits": [
                    "tank_med",
                    "apc",
                    "vbr"
                ],
                "surviveSec": 135
            },
            {
                "sub": "4.3",
                "map": "night",
                "objType": "survive",
                "name": {
                    "hr": "Suhi rafinerij",
                    "de": "Trockene Raffinerie",
                    "en": "Dry Refinery"
                },
                "pBuilds": [
                    "hq",
                    "barracks",
                    "bunker",
                    "aabattery"
                ],
                "pUnits": [
                    "rifle",
                    "at",
                    "aa_inf",
                    "medic"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "warfactory",
                    "radar"
                ],
                "eUnits": [
                    "tank_heavy",
                    "vbr"
                ],
                "surviveSec": 210
            },
            {
                "sub": "4.4",
                "map": "slavonia",
                "objType": "sabotage_extract",
                "name": {
                    "hr": "Proboj izvana",
                    "de": "Entsatz von außen",
                    "en": "Outside Relief"
                },
                "pBuilds": [],
                "pUnits": [
                    "tank_med",
                    "apc",
                    "at",
                    "engineer"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "turret",
                    "bunker"
                ],
                "eUnits": [
                    "tank_med",
                    "apc"
                ],
                "surviveSec": 0
            },
            {
                "sub": "4.5",
                "map": "vukovar",
                "objType": "survive",
                "name": {
                    "hr": "Posljednji signal",
                    "de": "Letztes Signal",
                    "en": "Final Signal"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "bunker",
                    "bunker",
                    "turret"
                ],
                "pUnits": [
                    "rifle",
                    "at",
                    "sniper",
                    "medic"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "warfactory",
                    "radar"
                ],
                "eUnits": [
                    "tank_heavy",
                    "howitzer"
                ],
                "surviveSec": 210
            }
        ]
    },
    {
        "year": 5,
        "code": 1991,
        "style": "RA1",
        "map": "dubrovnik",
        "archetype": "siege_hero",
        "baseCredits": 3600,
        "aiAggro": 0.98,
        "supportPower": "Counter-Battery Flare",
        "title": {
            "hr": "Opsada Dubrovnika",
            "de": "Belagerung von Dubrovnik",
            "en": "Siege of Dubrovnik"
        },
        "type": {
            "hr": "Pomorsko-topnička opsada i obrana Srđa",
            "de": "Artilleriebelagerung & Verteidigung des Srđ",
            "en": "Coastal siege & Imperial fortress defense"
        },
        "secondaryObj": {
            "hr": "Sačuvaj crpne i komunikacijske čvorove",
            "de": "Pump- & Funkknoten schützen",
            "en": "Protect water & comms relays"
        },
        "subs": [
            {
                "sub": "5.1",
                "map": "adriatic",
                "objType": "survive",
                "name": {
                    "hr": "Trostruki udar",
                    "de": "Dreifachangriff",
                    "en": "Three-Prong Siege"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "barracks",
                    "bunker",
                    "aabattery"
                ],
                "pUnits": [
                    "rifle",
                    "at",
                    "aa_inf",
                    "medic"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "warfactory",
                    "radar"
                ],
                "eUnits": [
                    "tank_med",
                    "apc"
                ],
                "surviveSec": 210
            },
            {
                "sub": "5.2",
                "map": "dubrovnik",
                "objType": "convoy",
                "name": {
                    "hr": "Jadranska magistrala",
                    "de": "Küstenstraße",
                    "en": "Coastal Highway"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "barracks"
                ],
                "pUnits": [
                    "apc",
                    "at",
                    "engineer",
                    "medic"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "bunker",
                    "turret"
                ],
                "eUnits": [
                    "tank_med",
                    "apc"
                ],
                "surviveSec": 140
            },
            {
                "sub": "5.3",
                "map": "night",
                "objType": "survive",
                "name": {
                    "hr": "Racionalizacija",
                    "de": "Rationierung",
                    "en": "Rationing"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "barracks",
                    "bunker"
                ],
                "pUnits": [
                    "rifle",
                    "at",
                    "aa_inf",
                    "sniper"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "radar"
                ],
                "eUnits": [
                    "vbr",
                    "howitzer"
                ],
                "surviveSec": 210
            },
            {
                "sub": "5.4",
                "map": "dubrovnik",
                "objType": "control_points",
                "name": {
                    "hr": "Srđ ne pada",
                    "de": "Srđ fällt nicht",
                    "en": "Imperial Hold"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "bunker",
                    "turret",
                    "aabattery"
                ],
                "pUnits": [
                    "at",
                    "flamer",
                    "sniper",
                    "medic"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "warfactory",
                    "radar"
                ],
                "eUnits": [
                    "tank_heavy",
                    "tank_med"
                ],
                "surviveSec": 135
            },
            {
                "sub": "5.5",
                "map": "adriatic",
                "objType": "survive",
                "name": {
                    "hr": "Čelični živci",
                    "de": "Stählerne Nerven",
                    "en": "Iron Nerve"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "barracks",
                    "turret"
                ],
                "pUnits": [
                    "tank_med",
                    "aa_veh",
                    "at",
                    "medic"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "warfactory",
                    "radar",
                    "tech"
                ],
                "eUnits": [
                    "tank_heavy",
                    "howitzer"
                ],
                "surviveSec": 210
            }
        ]
    },
    {
        "year": 6,
        "code": 1991,
        "style": "RA1-2",
        "map": "bosnia",
        "archetype": "forest_push",
        "baseCredits": 6500,
        "aiAggro": 0.92,
        "supportPower": "Forest Barrage / Repair Team",
        "title": {
            "hr": "Operacije Otkos 10 i Orkan 91",
            "de": "Operationen Otkos 10 & Orkan 91",
            "en": "Operations Otkos 10 & Orkan 91"
        },
        "type": {
            "hr": "Šumski i brdski prodori te topnička priprema",
            "de": "Wald- & Hügelvorstöße mit Artillerie",
            "en": "Forest & hill pushes with rocket support"
        },
        "secondaryObj": {
            "hr": "Uništi skrivena topnička gnijezda",
            "de": "Versteckte Artillerienester zerstören",
            "en": "Destroy hidden artillery nests"
        },
        "subs": [
            {
                "sub": "6.1",
                "map": "bosnia",
                "objType": "bridgehead",
                "name": {
                    "hr": "Bilogorski klin",
                    "de": "Bilogora-Keil",
                    "en": "Bilogora Wedge"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "barracks",
                    "warfactory"
                ],
                "pUnits": [
                    "tank_med",
                    "apc",
                    "rifle",
                    "engineer"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "bunker",
                    "turret"
                ],
                "eUnits": [
                    "tank_med",
                    "apc"
                ],
                "surviveSec": 0
            },
            {
                "sub": "6.2",
                "map": "slavonia",
                "objType": "counter_battery",
                "name": {
                    "hr": "Paljba po bunkerima",
                    "de": "Bunkerfeuer",
                    "en": "Bunker Barrage"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "radar"
                ],
                "pUnits": [
                    "vbr",
                    "tank_med",
                    "apc"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "radar",
                    "turret"
                ],
                "eUnits": [
                    "vbr",
                    "tank_med"
                ],
                "surviveSec": 0
            },
            {
                "sub": "6.3",
                "map": "plitvice",
                "objType": "convoy",
                "name": {
                    "hr": "Papuk i Psunj",
                    "de": "Papuk & Psunj",
                    "en": "Papuk & Psunj"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "barracks"
                ],
                "pUnits": [
                    "apc",
                    "scout",
                    "at",
                    "medic"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "bunker",
                    "turret"
                ],
                "eUnits": [
                    "apc",
                    "rifle"
                ],
                "surviveSec": 140
            },
            {
                "sub": "6.4",
                "map": "urban",
                "objType": "capture_oil",
                "name": {
                    "hr": "Gradsko čišćenje",
                    "de": "Stadträumung",
                    "en": "Urban Clearance"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "barracks",
                    "warfactory"
                ],
                "pUnits": [
                    "engineer",
                    "flamer",
                    "tank_med",
                    "medic"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "barracks",
                    "turret"
                ],
                "eUnits": [
                    "tank_med",
                    "apc"
                ],
                "surviveSec": 0
            },
            {
                "sub": "6.5",
                "map": "bosnia",
                "objType": "control_points",
                "name": {
                    "hr": "Zamrzavanje linije",
                    "de": "Front einfrieren",
                    "en": "Freeze the Line"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "turret"
                ],
                "pUnits": [
                    "tank_med",
                    "at",
                    "aa_veh",
                    "medic"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "warfactory",
                    "radar"
                ],
                "eUnits": [
                    "tank_heavy",
                    "vbr"
                ],
                "surviveSec": 135
            }
        ]
    },
    {
        "year": 7,
        "code": 1992,
        "style": "RA2",
        "map": "dinara",
        "archetype": "speed_raid",
        "baseCredits": 5500,
        "aiAggro": 0.96,
        "supportPower": "Rapid Demolitions",
        "title": {
            "hr": "Operacija Miljevački plato",
            "de": "Operation Miljevački Plato",
            "en": "Operation Miljevci Plateau"
        },
        "type": {
            "hr": "Munjeviti prepad kroz kanjone i sela",
            "de": "Blitzüberfall durch Schluchten & Dörfer",
            "en": "Rapid canyon raid & village capture"
        },
        "secondaryObj": {
            "hr": "Zauzmi sela prije prvog topničkog udara",
            "de": "Dörfer vor erstem Artillerieschlag sichern",
            "en": "Capture villages before first artillery strike"
        },
        "subs": [
            {
                "sub": "7.1",
                "map": "night",
                "objType": "commando",
                "name": {
                    "hr": "Kanjon bez buke",
                    "de": "Stiller Canyon",
                    "en": "Silent Canyon"
                },
                "pBuilds": [],
                "pUnits": [
                    "commando",
                    "commando",
                    "sniper",
                    "scout"
                ],
                "eBuilds": [
                    "hq",
                    "radar",
                    "bunker"
                ],
                "eUnits": [
                    "rifle",
                    "scout"
                ],
                "surviveSec": 0
            },
            {
                "sub": "7.2",
                "map": "dinara",
                "objType": "control_points",
                "name": {
                    "hr": "Sedam zastava",
                    "de": "Sieben Flaggen",
                    "en": "Seven Flags"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "barracks",
                    "warfactory"
                ],
                "pUnits": [
                    "scout",
                    "apc",
                    "engineer",
                    "tank_med"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "barracks",
                    "turret"
                ],
                "eUnits": [
                    "tank_med",
                    "apc"
                ],
                "surviveSec": 135
            },
            {
                "sub": "7.3",
                "map": "knin",
                "objType": "capture_oil",
                "name": {
                    "hr": "Visinski nadzor",
                    "de": "Höhenkontrolle",
                    "en": "Ridge Overlook"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "barracks",
                    "radar"
                ],
                "pUnits": [
                    "at",
                    "sniper",
                    "aa_inf",
                    "engineer"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "warfactory",
                    "turret"
                ],
                "eUnits": [
                    "tank_med",
                    "apc"
                ],
                "surviveSec": 0
            },
            {
                "sub": "7.4",
                "map": "dinara",
                "objType": "counter_battery",
                "name": {
                    "hr": "Kiša čelika",
                    "de": "Stahlregen",
                    "en": "Steel Rain"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "radar"
                ],
                "pUnits": [
                    "tank_med",
                    "vbr",
                    "aa_veh"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "radar",
                    "turret"
                ],
                "eUnits": [
                    "vbr",
                    "howitzer"
                ],
                "surviveSec": 0
            },
            {
                "sub": "7.5",
                "map": "dinara",
                "objType": "survive",
                "name": {
                    "hr": "Novi bedem",
                    "de": "Neuer Wall",
                    "en": "New Rampart"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "turret"
                ],
                "pUnits": [
                    "tank_med",
                    "at",
                    "aa_veh",
                    "medic"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "warfactory",
                    "radar"
                ],
                "eUnits": [
                    "tank_heavy",
                    "vbr"
                ],
                "surviveSec": 210
            }
        ]
    },
    {
        "year": 8,
        "code": 1992,
        "style": "RA2",
        "map": "adriatic",
        "archetype": "amphib_arms",
        "baseCredits": 7800,
        "aiAggro": 1.02,
        "supportPower": "Amphibious Raid / Ridge Arty",
        "title": {
            "hr": "Operacija Tigar i deblokada Dubrovnika",
            "de": "Operation Tiger & Entsatz",
            "en": "Operation Tiger & Relief"
        },
        "type": {
            "hr": "Amfibijski desant i planinska kombinirana borba",
            "de": "Amphibische Landung & Gebirgskampf",
            "en": "Amphibious landing & mountain combined arms"
        },
        "secondaryObj": {
            "hr": "Oslobodi zaleđe bez gubitka desantnih snaga",
            "de": "Hinterland ohne Landungsverluste sichern",
            "en": "Free hinterland without losing landing troops"
        },
        "subs": [
            {
                "sub": "8.1",
                "map": "dinara",
                "objType": "counter_battery",
                "name": {
                    "hr": "Golubov kamen",
                    "de": "Golubov Kamen",
                    "en": "Golubov Kamen"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "radar"
                ],
                "pUnits": [
                    "commando",
                    "sniper",
                    "tank_med",
                    "aa_veh"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "radar",
                    "turret"
                ],
                "eUnits": [
                    "tank_med",
                    "apc"
                ],
                "surviveSec": 0
            },
            {
                "sub": "8.2",
                "map": "dubrovnik",
                "objType": "convoy",
                "name": {
                    "hr": "Otvorena magistrala",
                    "de": "Offene Küstenstraße",
                    "en": "Open Highway"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "barracks",
                    "warfactory"
                ],
                "pUnits": [
                    "apc",
                    "tank_med",
                    "engineer",
                    "medic"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "bunker",
                    "turret"
                ],
                "eUnits": [
                    "tank_med",
                    "apc"
                ],
                "surviveSec": 140
            },
            {
                "sub": "8.3",
                "map": "knin",
                "objType": "capture_oil",
                "name": {
                    "hr": "Kršni marš",
                    "de": "Karstmarsch",
                    "en": "Karst March"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "depot"
                ],
                "pUnits": [
                    "engineer",
                    "tank_heavy",
                    "tank_med",
                    "medic"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "turret"
                ],
                "eUnits": [
                    "tank_heavy",
                    "apc"
                ],
                "surviveSec": 0
            },
            {
                "sub": "8.4",
                "map": "adriatic",
                "objType": "sabotage_extract",
                "name": {
                    "hr": "Desant na Cavtat",
                    "de": "Landung bei Cavtat",
                    "en": "Cavtat Landing"
                },
                "pBuilds": [],
                "pUnits": [
                    "commando",
                    "commando",
                    "heli_attack",
                    "sniper"
                ],
                "eBuilds": [
                    "hq",
                    "radar",
                    "aabattery",
                    "turret"
                ],
                "eUnits": [
                    "tank_med",
                    "heli_attack"
                ],
                "surviveSec": 0
            },
            {
                "sub": "8.5",
                "map": "dubrovnik",
                "objType": "destroy_all",
                "name": {
                    "hr": "Krajnji jug",
                    "de": "Äußerster Süden",
                    "en": "Far South"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "advpower",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "radar",
                    "depot"
                ],
                "pUnits": [
                    "tank_heavy",
                    "vbr",
                    "aa_veh",
                    "medic"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "warfactory",
                    "radar",
                    "turret",
                    "aabattery"
                ],
                "eUnits": [
                    "tank_heavy",
                    "vbr"
                ],
                "surviveSec": 0
            }
        ]
    },
    {
        "year": 9,
        "code": 1993,
        "style": "RA2-3",
        "map": "maslenica",
        "archetype": "bridgehead_air",
        "baseCredits": 9200,
        "aiAggro": 1.12,
        "supportPower": "Airfield Strike / Spotter",
        "title": {
            "hr": "Operacija Maslenica",
            "de": "Operation Maslenica",
            "en": "Operation Maslenica"
        },
        "type": {
            "hr": "Mostobran, ponton i preuzimanje zračne luke",
            "de": "Brückenkopf, Ponton & Flugplatz",
            "en": "Bridgehead, pontoon & airfield capture"
        },
        "secondaryObj": {
            "hr": "Zauzmi Zemunik bez uništenja hangara",
            "de": "Zemunik ohne Hangarzerstörung sichern",
            "en": "Capture Zemunik without destroying hangars"
        },
        "subs": [
            {
                "sub": "9.1",
                "map": "maslenica",
                "objType": "bridgehead",
                "name": {
                    "hr": "Ždrilo",
                    "de": "Ždrilo",
                    "en": "Ždrilo Crossing"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "barracks",
                    "warfactory"
                ],
                "pUnits": [
                    "engineer",
                    "tank_med",
                    "apc",
                    "rifle"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "warfactory",
                    "turret"
                ],
                "eUnits": [
                    "tank_med",
                    "apc"
                ],
                "surviveSec": 0
            },
            {
                "sub": "9.2",
                "map": "adriatic",
                "objType": "destroy_air",
                "name": {
                    "hr": "Zemunik online",
                    "de": "Zemunik Online",
                    "en": "Zemunik Online"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "advpower",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "radar",
                    "airfield"
                ],
                "pUnits": [
                    "jet_fighter",
                    "heli_attack",
                    "tank_heavy",
                    "aa_veh"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "radar",
                    "airfield",
                    "aabattery"
                ],
                "eUnits": [
                    "jet_fighter",
                    "heli_attack"
                ],
                "surviveSec": 0
            },
            {
                "sub": "9.3",
                "map": "dinara",
                "objType": "capture_oil",
                "name": {
                    "hr": "Velebitski snajper",
                    "de": "Velebit-Scharfschütze",
                    "en": "Velebit Spotter"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "barracks",
                    "radar"
                ],
                "pUnits": [
                    "sniper",
                    "sniper",
                    "at",
                    "engineer"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "bunker",
                    "turret"
                ],
                "eUnits": [
                    "rifle",
                    "apc"
                ],
                "surviveSec": 0
            },
            {
                "sub": "9.4",
                "map": "knin",
                "objType": "control_points",
                "name": {
                    "hr": "Kontraofenziva",
                    "de": "Gegenoffensive",
                    "en": "Counter-Offensive"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "advpower",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "radar",
                    "turret"
                ],
                "pUnits": [
                    "tank_heavy",
                    "tank_med",
                    "vbr",
                    "aa_veh"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "warfactory",
                    "radar"
                ],
                "eUnits": [
                    "tank_heavy",
                    "vbr"
                ],
                "surviveSec": 135
            },
            {
                "sub": "9.5",
                "map": "maslenica",
                "objType": "bridgehead",
                "name": {
                    "hr": "Ponton 100%",
                    "de": "Ponton 100%",
                    "en": "Pontoon 100%"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "advpower",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "radar",
                    "airfield",
                    "aabattery"
                ],
                "pUnits": [
                    "engineer",
                    "engineer",
                    "tank_heavy",
                    "jet_fighter"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "warfactory",
                    "radar",
                    "airfield"
                ],
                "eUnits": [
                    "tank_heavy",
                    "howitzer"
                ],
                "surviveSec": 0
            }
        ]
    },
    {
        "year": 10,
        "code": 1993,
        "style": "RA2-3",
        "map": "lika",
        "archetype": "blitz_ceasefire",
        "baseCredits": 8600,
        "aiAggro": 1.15,
        "supportPower": "Precision SEAD / Extraction",
        "title": {
            "hr": "Operacija Medački džep",
            "de": "Operation Medački Džep",
            "en": "Operation Medak Pocket"
        },
        "type": {
            "hr": "Kirurški prodor, gašenje baterija i povlačenje",
            "de": "Chirurgischer Vorstoß & Rückzug",
            "en": "Surgical thrust, battery SEAD & withdrawal"
        },
        "secondaryObj": {
            "hr": "Izvrši povlačenje bez gubitka zapovjednih vozila",
            "de": "Rückzug ohne Kommandoverluste",
            "en": "Withdraw without losing command vehicles"
        },
        "subs": [
            {
                "sub": "10.1",
                "map": "lika",
                "objType": "bridgehead",
                "name": {
                    "hr": "Bočni udar",
                    "de": "Flankenstoß",
                    "en": "Flank Strike"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "barracks",
                    "warfactory"
                ],
                "pUnits": [
                    "tank_heavy",
                    "tank_med",
                    "apc",
                    "rifle"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "barracks",
                    "turret"
                ],
                "eUnits": [
                    "tank_med",
                    "apc"
                ],
                "surviveSec": 0
            },
            {
                "sub": "10.2",
                "map": "plitvice",
                "objType": "control_points",
                "name": {
                    "hr": "Trokut sela",
                    "de": "Dörferdreieck",
                    "en": "Village Triangle"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "radar"
                ],
                "pUnits": [
                    "engineer",
                    "tank_heavy",
                    "apc",
                    "scout"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "warfactory",
                    "turret"
                ],
                "eUnits": [
                    "tank_med",
                    "vbr"
                ],
                "surviveSec": 135
            },
            {
                "sub": "10.3",
                "map": "night",
                "objType": "counter_battery",
                "name": {
                    "hr": "Ušutkaj topove",
                    "de": "Geschütze schweigen",
                    "en": "Silence Guns"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "radar",
                    "airfield"
                ],
                "pUnits": [
                    "jet_fighter",
                    "heli_attack",
                    "tank_heavy",
                    "commando"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "radar",
                    "tech",
                    "aabattery"
                ],
                "eUnits": [
                    "howitzer",
                    "vbr"
                ],
                "surviveSec": 0
            },
            {
                "sub": "10.4",
                "map": "dinara",
                "objType": "survive",
                "name": {
                    "hr": "Velebitski bok",
                    "de": "Velebit-Flanke",
                    "en": "Velebit Flank"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "advpower",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "turret"
                ],
                "pUnits": [
                    "tank_heavy",
                    "at",
                    "aa_veh",
                    "medic"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "warfactory",
                    "radar"
                ],
                "eUnits": [
                    "tank_heavy",
                    "apc"
                ],
                "surviveSec": 210
            },
            {
                "sub": "10.5",
                "map": "lika",
                "objType": "sabotage_extract",
                "name": {
                    "hr": "Predaja sektora",
                    "de": "Sektorübergabe",
                    "en": "Sector Handover"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "barracks",
                    "warfactory"
                ],
                "pUnits": [
                    "apc",
                    "tank_med",
                    "medic",
                    "engineer"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "bunker",
                    "turret"
                ],
                "eUnits": [
                    "rifle",
                    "scout"
                ],
                "surviveSec": 0
            }
        ]
    },
    {
        "year": 11,
        "code": 1994,
        "style": "RA3",
        "map": "lika",
        "archetype": "winter_ally",
        "baseCredits": 9400,
        "aiAggro": 1.18,
        "supportPower": "Thermal Shelter / Alpine Recon",
        "title": {
            "hr": "Operacija Zima '94",
            "de": "Operation Winter '94",
            "en": "Operation Winter '94"
        },
        "type": {
            "hr": "Mećava, saveznička koordinacija i zimska logistika",
            "de": "Schneesturm, Alliierte & Winterlogistik",
            "en": "Blizzard, allied coordination & winter supply"
        },
        "secondaryObj": {
            "hr": "Sačuvaj prednja skladišta za bonus 1995.",
            "de": "Vorderdepots für 1995 sichern",
            "en": "Preserve forward depots for 1995 bonus"
        },
        "subs": [
            {
                "sub": "11.1",
                "map": "plitvice",
                "objType": "control_points",
                "name": {
                    "hr": "Zajednički raspored",
                    "de": "Gemeinsamer Aufmarsch",
                    "en": "Joint Deployment"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "barracks",
                    "warfactory"
                ],
                "pUnits": [
                    "tank_med",
                    "apc",
                    "engineer",
                    "rifle"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "barracks",
                    "turret"
                ],
                "eUnits": [
                    "tank_med",
                    "apc"
                ],
                "surviveSec": 135
            },
            {
                "sub": "11.2",
                "map": "lika",
                "objType": "survive",
                "name": {
                    "hr": "Mećava",
                    "de": "Schneesturm",
                    "en": "Blizzard"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "advpower",
                    "refinery",
                    "barracks",
                    "depot"
                ],
                "pUnits": [
                    "medic",
                    "medic",
                    "rifle",
                    "at",
                    "tank_med"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "warfactory",
                    "radar"
                ],
                "eUnits": [
                    "tank_med",
                    "vbr"
                ],
                "surviveSec": 210
            },
            {
                "sub": "11.3",
                "map": "dinara",
                "objType": "counter_battery",
                "name": {
                    "hr": "Greben Dinare",
                    "de": "Dinara-Grat",
                    "en": "Dinara Ridge"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "radar"
                ],
                "pUnits": [
                    "sniper",
                    "at",
                    "aa_inf",
                    "tank_heavy"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "radar",
                    "turret"
                ],
                "eUnits": [
                    "tank_med",
                    "vbr"
                ],
                "surviveSec": 0
            },
            {
                "sub": "11.4",
                "map": "bosnia",
                "objType": "convoy",
                "name": {
                    "hr": "Mamac za rezerve",
                    "de": "Reserve-Köder",
                    "en": "Reserve Decoy"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "barracks",
                    "warfactory"
                ],
                "pUnits": [
                    "apc",
                    "tank_med",
                    "engineer",
                    "medic"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "warfactory",
                    "turret"
                ],
                "eUnits": [
                    "tank_heavy",
                    "apc"
                ],
                "surviveSec": 140
            },
            {
                "sub": "11.5",
                "map": "lika",
                "objType": "capture_oil",
                "name": {
                    "hr": "Zimski trezor",
                    "de": "Wintertresor",
                    "en": "Winter Vault"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "advpower",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "radar",
                    "depot",
                    "tech"
                ],
                "pUnits": [
                    "engineer",
                    "tank_heavy",
                    "howitzer",
                    "vbr"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "warfactory",
                    "radar",
                    "turret"
                ],
                "eUnits": [
                    "tank_heavy",
                    "howitzer"
                ],
                "surviveSec": 0
            }
        ]
    },
    {
        "year": 12,
        "code": 1995,
        "style": "RA2-3",
        "map": "slavonia",
        "archetype": "pincer_blitz",
        "baseCredits": 12000,
        "aiAggro": 1.25,
        "supportPower": "Pincer Carpet Bomb / Highway Rush",
        "title": {
            "hr": "Operacija Bljesak",
            "de": "Operation Bljesak",
            "en": "Operation Flash"
        },
        "type": {
            "hr": "Dvostruki oklopni blitz i otvaranje autoceste",
            "de": "Doppelter Panzerblitz & Autobahn",
            "en": "Twin armor blitz & highway corridor"
        },
        "secondaryObj": {
            "hr": "Zauzmi Okučane unutar zlatnog praga",
            "de": "Okučani im Zeitlimit sichern",
            "en": "Capture Okučani within gold threshold"
        },
        "subs": [
            {
                "sub": "12.1",
                "map": "slavonia",
                "objType": "bridgehead",
                "name": {
                    "hr": "Dvostruka oštrica",
                    "de": "Doppelschneide",
                    "en": "Twin Edge"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "advpower",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "radar",
                    "airfield"
                ],
                "pUnits": [
                    "tank_heavy",
                    "tank_med",
                    "apc",
                    "jet_fighter"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "warfactory",
                    "radar",
                    "turret"
                ],
                "eUnits": [
                    "tank_heavy",
                    "apc"
                ],
                "surviveSec": 0
            },
            {
                "sub": "12.2",
                "map": "urban",
                "objType": "control_points",
                "name": {
                    "hr": "Kliješta kod Okučana",
                    "de": "Zange bei Okučani",
                    "en": "Okučani Pincer"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "depot"
                ],
                "pUnits": [
                    "tank_heavy",
                    "tank_heavy",
                    "apc",
                    "engineer"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "warfactory",
                    "turret"
                ],
                "eUnits": [
                    "tank_heavy",
                    "vbr"
                ],
                "surviveSec": 135
            },
            {
                "sub": "12.3",
                "map": "vukovar",
                "objType": "convoy",
                "name": {
                    "hr": "Autocesta otvorena",
                    "de": "Autobahn Frei",
                    "en": "Highway Open"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "advpower",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "radar"
                ],
                "pUnits": [
                    "tank_heavy",
                    "vbr",
                    "aa_veh",
                    "apc"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "radar",
                    "aabattery"
                ],
                "eUnits": [
                    "tank_med",
                    "vbr"
                ],
                "surviveSec": 140
            },
            {
                "sub": "12.4",
                "map": "slavonia",
                "objType": "capture_oil",
                "name": {
                    "hr": "Savski zid",
                    "de": "Save-Wall",
                    "en": "Sava Wall"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "depot",
                    "airfield"
                ],
                "pUnits": [
                    "engineer",
                    "tank_heavy",
                    "heli_attack",
                    "apc"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "warfactory",
                    "radar",
                    "turret"
                ],
                "eUnits": [
                    "tank_heavy",
                    "apc"
                ],
                "surviveSec": 0
            },
            {
                "sub": "12.5",
                "map": "urban",
                "objType": "siege_surrender",
                "name": {
                    "hr": "Slom morala",
                    "de": "Moralbruch",
                    "en": "Morale Break"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "advpower",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "radar",
                    "depot",
                    "airfield",
                    "tech"
                ],
                "pUnits": [
                    "tank_heavy",
                    "howitzer",
                    "vbr",
                    "jet_bomber"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "warfactory",
                    "radar",
                    "tech",
                    "turret"
                ],
                "eUnits": [
                    "tank_heavy",
                    "howitzer",
                    "vbr"
                ],
                "surviveSec": 120
            }
        ]
    },
    {
        "year": 13,
        "code": 1995,
        "style": "RA3",
        "map": "dinara",
        "archetype": "flank_supply",
        "baseCredits": 12600,
        "aiAggro": 1.28,
        "supportPower": "Supply Interdiction / Mountain Arty",
        "title": {
            "hr": "Operacija Ljeto '95",
            "de": "Operation Sommer '95",
            "en": "Operation Summer '95"
        },
        "type": {
            "hr": "Planinski spust i presijecanje opskrbnih ruta",
            "de": "Gebirgsabstieg & Nachschubsperre",
            "en": "Mountain descent & supply interdiction"
        },
        "secondaryObj": {
            "hr": "Uništi neprijateljske konvoje na pravcu Knin–Drvar",
            "de": "Feindliche Konvois stoppen",
            "en": "Destroy enemy convoys on Knin–Drvar route"
        },
        "subs": [
            {
                "sub": "13.1",
                "map": "dinara",
                "objType": "bridgehead",
                "name": {
                    "hr": "Silazak",
                    "de": "Abstieg",
                    "en": "Descent"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "advpower",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "radar"
                ],
                "pUnits": [
                    "tank_heavy",
                    "tank_med",
                    "vbr",
                    "apc"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "warfactory",
                    "turret"
                ],
                "eUnits": [
                    "tank_heavy",
                    "tank_med"
                ],
                "surviveSec": 0
            },
            {
                "sub": "13.2",
                "map": "bosnia",
                "objType": "convoy",
                "name": {
                    "hr": "Presječena cesta",
                    "de": "Gesperrte Straße",
                    "en": "Cut Road"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "depot"
                ],
                "pUnits": [
                    "engineer",
                    "tank_heavy",
                    "aa_veh",
                    "apc"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "warfactory",
                    "turret"
                ],
                "eUnits": [
                    "tank_med",
                    "vbr"
                ],
                "surviveSec": 140
            },
            {
                "sub": "13.3",
                "map": "knin",
                "objType": "counter_battery",
                "name": {
                    "hr": "Šator i Glamoč",
                    "de": "Šator & Glamoč",
                    "en": "Šator & Glamoč"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "advpower",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "radar",
                    "airfield",
                    "tech"
                ],
                "pUnits": [
                    "howitzer",
                    "jet_bomber",
                    "tank_heavy",
                    "heli_attack"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "radar",
                    "airfield",
                    "aabattery"
                ],
                "eUnits": [
                    "tank_heavy",
                    "howitzer"
                ],
                "surviveSec": 0
            },
            {
                "sub": "13.4",
                "map": "bosnia",
                "objType": "survive",
                "name": {
                    "hr": "Grahovo Hold",
                    "de": "Grahovo Halten",
                    "en": "Grahovo Hold"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "advpower",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "radar",
                    "depot",
                    "turret"
                ],
                "pUnits": [
                    "tank_heavy",
                    "tank_heavy",
                    "aa_veh",
                    "jet_fighter"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "warfactory",
                    "radar",
                    "tech"
                ],
                "eUnits": [
                    "tank_heavy",
                    "vbr",
                    "jet_bomber"
                ],
                "surviveSec": 210
            },
            {
                "sub": "13.5",
                "map": "knin",
                "objType": "control_points",
                "name": {
                    "hr": "Poluprsten",
                    "de": "Halbring",
                    "en": "Half-Ring"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "advpower",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "radar",
                    "depot",
                    "airfield",
                    "tech"
                ],
                "pUnits": [
                    "tank_heavy",
                    "howitzer",
                    "vbr",
                    "jet_fighter"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "warfactory",
                    "radar",
                    "tech",
                    "turret"
                ],
                "eUnits": [
                    "tank_heavy",
                    "howitzer",
                    "vbr"
                ],
                "surviveSec": 135
            }
        ]
    },
    {
        "year": 14,
        "code": 1995,
        "style": "RA2-3",
        "map": "knin",
        "archetype": "mega_blitz",
        "baseCredits": 15000,
        "aiAggro": 1.38,
        "supportPower": "SEAD / Storm Barrage / Morale Collapse",
        "title": {
            "hr": "Operacija Oluja",
            "de": "Operation Oluja",
            "en": "Operation Storm"
        },
        "type": {
            "hr": "Višefrontna završnica, SEAD i spajanje s korpusom",
            "de": "Mehrfronten-Finale, SEAD & Linkup",
            "en": "Multi-front finale, SEAD & corps linkup"
        },
        "secondaryObj": {
            "hr": "Osiguraj ključne mostove i zapovjedne centre",
            "de": "Schlüsselbrücken & HQ sichern",
            "en": "Secure key bridges & command centers"
        },
        "subs": [
            {
                "sub": "14.1",
                "map": "night",
                "objType": "counter_battery",
                "name": {
                    "hr": "SEAD i baraž",
                    "de": "SEAD & Sperrfeuer",
                    "en": "SEAD & Barrage"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "advpower",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "radar",
                    "airfield",
                    "tech"
                ],
                "pUnits": [
                    "howitzer",
                    "vbr",
                    "jet_fighter",
                    "jet_bomber"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "radar",
                    "airfield",
                    "aabattery",
                    "turret"
                ],
                "eUnits": [
                    "tank_heavy",
                    "howitzer",
                    "jet_fighter"
                ],
                "surviveSec": 0
            },
            {
                "sub": "14.2",
                "map": "knin",
                "objType": "siege_surrender",
                "name": {
                    "hr": "Tvrđava Knin",
                    "de": "Festung Knin",
                    "en": "Knin Fortress"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "advpower",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "radar",
                    "depot",
                    "airfield",
                    "tech"
                ],
                "pUnits": [
                    "tank_heavy",
                    "tank_heavy",
                    "heli_attack",
                    "jet_bomber"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "warfactory",
                    "radar",
                    "tech",
                    "turret",
                    "aabattery"
                ],
                "eUnits": [
                    "tank_heavy",
                    "vbr",
                    "howitzer"
                ],
                "surviveSec": 120
            },
            {
                "sub": "14.3",
                "map": "urban",
                "objType": "control_points",
                "name": {
                    "hr": "Banovina Bypass",
                    "de": "Banovina-Umgehung",
                    "en": "Banovina Bypass"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "advpower",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "radar",
                    "depot",
                    "tech"
                ],
                "pUnits": [
                    "tank_heavy",
                    "apc",
                    "commando",
                    "howitzer"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "warfactory",
                    "radar",
                    "turret"
                ],
                "eUnits": [
                    "tank_heavy",
                    "tank_med",
                    "vbr"
                ],
                "surviveSec": 135
            },
            {
                "sub": "14.4",
                "map": "plitvice",
                "objType": "convoy",
                "name": {
                    "hr": "Most do Bihaća",
                    "de": "Brücke nach Bihać",
                    "en": "Bridge to Bihać"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "advpower",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "radar",
                    "depot",
                    "airfield"
                ],
                "pUnits": [
                    "engineer",
                    "tank_heavy",
                    "heli_attack",
                    "aa_veh"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "warfactory",
                    "radar",
                    "turret"
                ],
                "eUnits": [
                    "tank_heavy",
                    "vbr",
                    "apc"
                ],
                "surviveSec": 140
            },
            {
                "sub": "14.5",
                "map": "bosnia",
                "objType": "destroy_all",
                "name": {
                    "hr": "Kapitulacija",
                    "de": "Kapitulation",
                    "en": "Capitulation"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "advpower",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "radar",
                    "depot",
                    "airfield",
                    "tech"
                ],
                "pUnits": [
                    "tank_heavy",
                    "tank_heavy",
                    "howitzer",
                    "vbr",
                    "jet_fighter",
                    "jet_bomber"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "warfactory",
                    "radar",
                    "airfield",
                    "tech",
                    "turret",
                    "aabattery"
                ],
                "eUnits": [
                    "tank_heavy",
                    "howitzer",
                    "vbr",
                    "heli_attack"
                ],
                "surviveSec": 0
            }
        ]
    },
    {
        "year": 15,
        "code": 1995,
        "style": "RA3",
        "map": "bosnia",
        "archetype": "coop_epilogue",
        "baseCredits": 17000,
        "aiAggro": 1.45,
        "supportPower": "Grid Blackout / Allied Air Corridor",
        "title": {
            "hr": "Operacije Maestral i Južni potez",
            "de": "Operationen Maestral & Južni Potez",
            "en": "Operations Maestral & Southern Move"
        },
        "type": {
            "hr": "Koalicijski pohod kroz klance i HE Bočac",
            "de": "Koalitionsmarsch & HE Bočac",
            "en": "Coalition push & Bočac hydro blackout"
        },
        "secondaryObj": {
            "hr": "Oslobodi čvorišta bez rušenja glavnih mostova",
            "de": "Knoten ohne Brückenzerstörung sichern",
            "en": "Liberate hubs without destroying main bridges"
        },
        "subs": [
            {
                "sub": "15.1",
                "map": "bosnia",
                "objType": "bridgehead",
                "name": {
                    "hr": "Saveznički klin",
                    "de": "Alliierter Keil",
                    "en": "Allied Wedge"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "advpower",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "radar",
                    "depot",
                    "airfield",
                    "tech"
                ],
                "pUnits": [
                    "tank_heavy",
                    "tank_heavy",
                    "vbr",
                    "heli_attack",
                    "jet_fighter"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "warfactory",
                    "radar",
                    "turret"
                ],
                "eUnits": [
                    "tank_heavy",
                    "tank_med",
                    "vbr"
                ],
                "surviveSec": 0
            },
            {
                "sub": "15.2",
                "map": "maslenica",
                "objType": "control_points",
                "name": {
                    "hr": "Čelični mostovi",
                    "de": "Stahlbrücken",
                    "en": "Steel Bridges"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "advpower",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "radar",
                    "depot",
                    "airfield"
                ],
                "pUnits": [
                    "engineer",
                    "engineer",
                    "tank_heavy",
                    "howitzer"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "warfactory",
                    "radar",
                    "turret",
                    "aabattery"
                ],
                "eUnits": [
                    "tank_heavy",
                    "howitzer",
                    "vbr"
                ],
                "surviveSec": 135
            },
            {
                "sub": "15.3",
                "map": "dinara",
                "objType": "counter_battery",
                "name": {
                    "hr": "Skretanje na sjever",
                    "de": "Schwenk nach Norden",
                    "en": "Northward Shift"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "advpower",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "radar",
                    "depot",
                    "airfield",
                    "tech"
                ],
                "pUnits": [
                    "howitzer",
                    "vbr",
                    "jet_fighter",
                    "jet_bomber",
                    "tank_heavy"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "radar",
                    "airfield",
                    "tech",
                    "turret",
                    "aabattery"
                ],
                "eUnits": [
                    "tank_heavy",
                    "howitzer",
                    "jet_fighter"
                ],
                "surviveSec": 0
            },
            {
                "sub": "15.4",
                "map": "vukovar",
                "objType": "capture_oil",
                "name": {
                    "hr": "Mrkonjić i Bočac",
                    "de": "Mrkonjić & Bočac",
                    "en": "Mrkonjić & Bočac"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "advpower",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "radar",
                    "depot",
                    "airfield",
                    "tech"
                ],
                "pUnits": [
                    "tank_heavy",
                    "commando",
                    "jet_bomber",
                    "howitzer"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "warfactory",
                    "radar",
                    "tech",
                    "turret",
                    "aabattery"
                ],
                "eUnits": [
                    "tank_heavy",
                    "howitzer",
                    "vbr"
                ],
                "surviveSec": 0
            },
            {
                "sub": "15.5",
                "map": "bosnia",
                "objType": "destroy_hq",
                "name": {
                    "hr": "Pogled na Manjaču",
                    "de": "Blick auf Manjača",
                    "en": "Overlooking Manjača"
                },
                "pBuilds": [
                    "hq",
                    "power",
                    "advpower",
                    "refinery",
                    "barracks",
                    "warfactory",
                    "radar",
                    "depot",
                    "airfield",
                    "tech"
                ],
                "pUnits": [
                    "tank_heavy",
                    "tank_heavy",
                    "tank_heavy",
                    "howitzer",
                    "vbr",
                    "jet_fighter",
                    "jet_bomber",
                    "heli_attack"
                ],
                "eBuilds": [
                    "hq",
                    "power",
                    "refinery",
                    "warfactory",
                    "radar",
                    "airfield",
                    "tech",
                    "turret",
                    "aabattery"
                ],
                "eUnits": [
                    "tank_heavy",
                    "howitzer",
                    "vbr",
                    "jet_bomber",
                    "heli_attack"
                ],
                "surviveSec": 0
            }
        ]
    }
];

  const OBJ_LABELS = {
    destroy_hq:       { hr: 'Uništi neprijateljsko Zapovjedništvo', de: 'Zerstöre das feindliche HQ', en: 'Destroy enemy HQ' },
    destroy_all:      { hr: 'Slomi sve neprijateljske sektore', de: 'Zerschlage alle feindlichen Sektoren', en: 'Crush all enemy sectors' },
    survive:          { hr: 'Obrani položaj do isteka vremena', de: 'Halte die Stellung bis Ablauf', en: 'Hold position until timer expires' },
    capture_oil:      { hr: 'Zauzmi čvorišta / izvore inženjercima', de: 'Sichere Knoten mit Ingenieuren', en: 'Capture hubs with Engineers' },
    destroy_air:      { hr: 'Zauzmi/uništi zračnu luku i PZO', de: 'Flugplatz & Flak ausschalten', en: 'Neutralize airfield & AA' },
    commando:         { hr: 'Izvedi prepad i preuzmi relej', de: 'Überfall & Relais sichern', en: 'Stealth raid & secure relay' },
    convoy:           { hr: 'Prati konvoj do sigurne zone', de: 'Konvoi zur Zielzone eskortieren', en: 'Escort convoy to extraction zone' },
    control_points:   { hr: 'Zauzmi i drži kontrolne točke', de: 'Kontrollpunkte halten', en: 'Capture & hold control zones' },
    sabotage_extract: { hr: 'Sabotiraj ciljeve i izvuci snage', de: 'Ziele sabotieren & evakuieren', en: 'Sabotage targets & extract forces' },
    counter_battery:  { hr: 'Pronađi i uništi baterije', de: 'Batterien aufklären & zerstören', en: 'Locate & destroy batteries' },
    siege_surrender:  { hr: 'Blokiraj vojarnu do predaje', de: 'Kaserne bis zur Kapitulation belagern', en: 'Siege barracks until surrender' },
    bridgehead:       { hr: 'Osiguraj mostobran i prijelaz', de: 'Brückenkopf & Übergang sichern', en: 'Secure bridgehead & crossing' }
  };

  const ALL = [];
  let seq = 1;
  MAIN_MISSIONS.forEach((mm, mIdx) => {
    mm.subs.forEach((s, sIdx) => {
      const id = seq++;
      const noWaves = ['commando', 'sabotage_extract', 'convoy', 'counter_battery'].includes(s.objType) && s.sub !== '4.4';
      const mutators = [];
      if (s.map === 'night') mutators.push('night');
      if (s.map === 'plitvice') mutators.push('fog');
      if (s.map === 'lika') mutators.push('snow');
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
        credits: Math.round(mm.baseCredits * (0.85 + sIdx * 0.1)),
        aiAggro: +(mm.aiAggro * (1 + mIdx * 0.04 + sIdx * 0.02)).toFixed(2),
        noWaves,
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
          hr: `${mm.year}. (${mm.style}) — ${mm.title.hr}. ${mm.type.hr}. Sekundarni cilj: ${mm.secondaryObj.hr}. Support: ${mm.supportPower}.`,
          de: `${mm.year} (${mm.style}) — ${mm.title.de}. ${mm.type.de}. Sekundärziel: ${mm.secondaryObj.de}. Support: ${mm.supportPower}.`,
          en: `${mm.year} (${mm.style}) — ${mm.title.en}. ${mm.type.en}. Secondary: ${mm.secondaryObj.en}. Support: ${mm.supportPower}.`
        }
      });
    });
  });

  const DIFF_BALANCE = {
    easy:      { pCreditMult: 1.00, eCreditMult: 0.75, eAggroMult: 0.85, eBuildCap: 0.80, eUnitMult: 0.85, waveIntervalMult: 1.25, aiTickMult: 1.30, aiIncome: 85 },
    medium:    { pCreditMult: 0.75, eCreditMult: 1.05, eAggroMult: 1.05, eBuildCap: 1.00, eUnitMult: 1.15, waveIntervalMult: 1.00, aiTickMult: 1.00, aiIncome: 120 },
    hard:      { pCreditMult: 0.58, eCreditMult: 1.35, eAggroMult: 1.25, eBuildCap: 1.00, eUnitMult: 1.45, waveIntervalMult: 0.78, aiTickMult: 0.78, aiIncome: 165 },
    brutal:    { pCreditMult: 0.45, eCreditMult: 1.65, eAggroMult: 1.45, eBuildCap: 1.00, eUnitMult: 1.75, waveIntervalMult: 0.62, aiTickMult: 0.62, aiIncome: 220 },
    hell:      { pCreditMult: 0.35, eCreditMult: 2.00, eAggroMult: 1.68, eBuildCap: 1.00, eUnitMult: 2.05, waveIntervalMult: 0.50, aiTickMult: 0.50, aiIncome: 280 },
    nightmare: { pCreditMult: 0.28, eCreditMult: 2.40, eAggroMult: 1.95, eBuildCap: 1.00, eUnitMult: 2.40, waveIntervalMult: 0.40, aiTickMult: 0.40, aiIncome: 360 }
  };

  function isUnlocked(missionId, progressMap = {}) {
    const id = Number(missionId);
    if (id <= 1) return true;
    return (progressMap[id - 1] || 0) > 0;
  }

  function forDifficulty(mission, diff = 'easy') {
    const cfg = DIFF_BALANCE[diff] || DIFF_BALANCE.easy;
    const isStealth = !mission.pBuilds || mission.pBuilds.length === 0;
    return {
      ...mission,
      difficulty: diff,
      credits: isStealth ? 0 : Math.round(mission.credits * cfg.pCreditMult),
      aiAggro: +(mission.aiAggro * cfg.eAggroMult).toFixed(2),
      eCreditMult: cfg.eCreditMult,
      waveIntervalMult: cfg.waveIntervalMult,
      aiTickMult: cfg.aiTickMult,
      aiIncome: cfg.aiIncome,
      isStealth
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
      const o = OBJ_LABELS[mission.objType] || OBJ_LABELS.destroy_hq;
      let txt = o[lang] || o.hr;
      if (mission.surviveSec && ['survive', 'convoy', 'control_points', 'siege_surrender'].includes(mission.objType)) {
        const mins = Math.floor(mission.surviveSec / 60);
        const secs = String(mission.surviveSec % 60).padStart(2, '0');
        txt += ` (${mins}:${secs})`;
      }
      return txt;
    }
  };
})();