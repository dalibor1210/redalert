(function() {
  const I18N = window.RTS && window.RTS.I18N;
  if (!I18N) return;

  const EXTRA = {
    hr: {
      menuSubtitle: '15 operacija • 75 podmisija • 1991.–1995. • <span class="ver-badge">v26</span>',
      activeMissionBadge: 'AKTIVNA MISIJA',
      resumeMission: '▶ Natrag na misiju',
      saveBtn: '💾 Spremi',
      tabCampaign: 'KAMPANJA',
      tabTech: 'TEHNOLOGIJE',
      expandAll: '📂 Otvori sve',
      collapseAll: '📁 Zatvori sve',
      techCpLabel: 'ZAPOVJEDNI BODOVI',
      techReset: '↺ Vrati CP',
      saveTitle: 'Spremanje / Špajhapunkti',
      quickSave: '💾 Brzo spremanje (Slot 1)'
    },
    de: {
      menuSubtitle: '15 Operationen • 75 Missionen • 1991–1995 • <span class="ver-badge">v26</span>',
      activeMissionBadge: 'AKTIVE MISSION',
      resumeMission: '▶ Zurück zur Mission',
      saveBtn: '💾 Speichern',
      tabCampaign: 'KAMPAGNE',
      tabTech: 'TECHNOLOGIE',
      expandAll: '📂 Alle öffnen',
      collapseAll: '📁 Alle schließen',
      techCpLabel: 'BEFEHLSPUNKTE',
      techReset: '↺ CP zurück',
      saveTitle: 'Speichern / Spielstände',
      quickSave: '💾 Schnellspeichern (Slot 1)'
    },
    en: {
      menuSubtitle: '15 operations • 75 missions • 1991–1995 • <span class="ver-badge">v26</span>',
      activeMissionBadge: 'ACTIVE MISSION',
      resumeMission: '▶ Back to mission',
      saveBtn: '💾 Save',
      tabCampaign: 'CAMPAIGN',
      tabTech: 'TECH TREE',
      expandAll: '📂 Expand all',
      collapseAll: '📁 Collapse all',
      techCpLabel: 'COMMAND POINTS',
      techReset: '↺ Refund CP',
      saveTitle: 'Save / Load Slots',
      quickSave: '💾 Quick Save (Slot 1)'
    }
  };

  const origApply = I18N.applyDOM.bind(I18N);
  I18N.applyDOM = function() {
    origApply();
    const dict = EXTRA[I18N.lang] || EXTRA.hr;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (dict[k] !== undefined) {
        el.innerHTML = dict[k];
      }
    });
  };
})();
