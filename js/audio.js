window.RTS = window.RTS || {};
window.RTS.AUDIO = {
  ctx: null, musicOn: false, musicTimer: null,
  init() { if (!this.ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) this.ctx = new AC(); } },
  playSfx(kind = 'click', vol = 0.5) {
    if (!this.ctx) return;
    try {
      const o = this.ctx.createOscillator(), g = this.ctx.createGain();
      const map = { click: 520, select: 640, build: 320, capture: 780, promote: 880, bullet: 240, shell: 120, explosion: 75, big_explosion: 55, alert: 410 };
      o.frequency.value = map[kind] || 300;
      o.type = (kind.includes('explosion') || kind === 'shell') ? 'sawtooth' : 'triangle';
      g.gain.setValueAtTime(Math.min(0.25, vol * 0.14), this.ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.16);
      o.connect(g); g.connect(this.ctx.destination);
      o.start(); o.stop(this.ctx.currentTime + 0.17);
    } catch (_) {}
  },
  unitVoice(t) { this.playSfx(t === 'attack' ? 'alert' : 'select', 0.35); },
  toggleMusic() { this.musicOn = !this.musicOn; this.playSfx('click', 0.4); },
  eva(msgOrKey, direct = false) {
    const bar = document.getElementById('eva-bar'), txt = document.getElementById('eva-text');
    if (!bar || !txt) return;
    const dict = {
      buildReady: 'Gradnja završena.', unitReady: 'Postrojba spremna.', airReady: 'Zrakoplov spreman.',
      noCredits: 'Nedovoljno kredita.', noAirPad: 'Nema slobodne piste.', underAttack: 'Uzbuna: baza pod napadom!',
      savedOk: 'Stanje spremljeno.', loadedOk: 'Stanje učitano.'
    };
    txt.textContent = direct ? msgOrKey : (dict[msgOrKey] || msgOrKey);
    bar.classList.remove('hidden');
    clearTimeout(this._t);
    this._t = setTimeout(() => bar.classList.add('hidden'), 2600);
  }
};
