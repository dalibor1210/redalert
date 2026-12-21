window.RTS = window.RTS || {};
window.RTS.I18N = {
  lang: 'hr',
  DICT: {
    hr: {
      gameTitle: "CRVENA UZBUNA '91 — 3D RTS", gameSubtitle: "Gardijske brigade • Zrakoplovstvo • 50 misija",
      tabCampaign: "KAMPANJA (50)", tabSkirmish: "BRZA BITKA", tabSaves: "SPREMLJENO",
      factionHV: "Hrvatska vojska (1–25)", factionSV: "SV / JNA (26–50)",
      diffEasy: "Lako", diffMedium: "Srednje", diffHard: "Teško",
      lblFaction: "Strana:", lblDifficulty: "Težina AI:", lblResources: "Početni resursi:",
      lblMap: "Karta / Pejsaž:", lblFog: "Magla rata:", fogEnabled: "Uključeno",
      btnStartBattle: "POKRENI BITKU", btnExport: "📋 Kopiraj JSON", btnImport: "📥 Uvezi JSON",
      lblObjective: "Cilj:", lblUnits: "Jedinice:", btnBack: "Natrag", btnLaunch: "KRENI U MISIJU",
      catBuild: "ZGRADE", catDef: "OBRANA", catInf: "PJEŠADIJA", catVeh: "OKLOP", catAir: "ZRAK", catSup: "POTPORA",
      needReq: "Treba:", saveTitle: "Špajhapunkti (Spremi / Učitaj)", btnClose: "Zatvori",
      btnMenu: "Izbornik", btnNextMission: "Sljedeća misija", victory: "POBJEDA!", defeat: "PORAZ!"
    },
    de: {
      gameTitle: "ROTER ALARM '91 — 3D RTS", gameSubtitle: "Gardebrigaden • Luftwaffe • 50 Missionen",
      tabCampaign: "KAMPAGNE (50)", tabSkirmish: "GEFECHT", tabSaves: "GESPEICHERT",
      factionHV: "Kroatische Armee (1–25)", factionSV: "SV / JNA (26–50)",
      diffEasy: "Leicht", diffMedium: "Mittel", diffHard: "Schwer",
      lblFaction: "Fraktion:", lblDifficulty: "KI-Stärke:", lblResources: "Startressourcen:",
      lblMap: "Karte:", lblFog: "Kriegsnebel:", fogEnabled: "Aktiv",
      btnStartBattle: "SCHLACHT STARTEN", btnExport: "📋 JSON kopieren", btnImport: "📥 JSON importieren",
      lblObjective: "Ziel:", lblUnits: "Einheiten:", btnBack: "Zurück", btnLaunch: "MISSION STARTEN",
      catBuild: "GEBÄUDE", catDef: "ABWEHR", catInf: "INFANTERIE", catVeh: "PANZER", catAir: "LUFT", catSup: "SUPPORT",
      needReq: "Benötigt:", saveTitle: "Spielstände", btnClose: "Schließen",
      btnMenu: "Menü", btnNextMission: "Nächste Mission", victory: "SIEG!", defeat: "NIEDERLAGE!"
    },
    en: {
      gameTitle: "RED ALERT '91 — 3D RTS", gameSubtitle: "Guard Brigades • Air Force • 50 Missions",
      tabCampaign: "CAMPAIGN (50)", tabSkirmish: "SKIRMISH", tabSaves: "SAVES",
      factionHV: "Croatian Army (1–25)", factionSV: "SV / JNA (26–50)",
      diffEasy: "Easy", diffMedium: "Medium", diffHard: "Hard",
      lblFaction: "Faction:", lblDifficulty: "AI Difficulty:", lblResources: "Starting Credits:",
      lblMap: "Map:", lblFog: "Fog of War:", fogEnabled: "Enabled",
      btnStartBattle: "START BATTLE", btnExport: "📋 Copy JSON", btnImport: "📥 Import JSON",
      lblObjective: "Objective:", lblUnits: "Units:", btnBack: "Back", btnLaunch: "LAUNCH MISSION",
      catBuild: "BUILDINGS", catDef: "DEFENSE", catInf: "INFANTRY", catVeh: "ARMOR", catAir: "AIR", catSup: "SUPPORT",
      needReq: "Requires:", saveTitle: "Save Slots", btnClose: "Close",
      btnMenu: "Menu", btnNextMission: "Next Mission", victory: "VICTORY!", defeat: "DEFEAT!"
    }
  },
  setLang(l) { this.lang = this.DICT[l] ? l : 'hr'; this.applyDOM(); },
  t(k) { const d = this.DICT[this.lang] || this.DICT.hr; return d[k] || k; },
  applyDOM() {
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = this.t(el.dataset.i18n); });
  }
};
