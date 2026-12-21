window.RTS = window.RTS || {};
window.RTS.AIRFORCE = {
  pads: [],
  activeStrikes: [],
  reset(scene) {
    this.pads = [];
    this.activeStrikes.forEach(s => { if (s.mesh && scene) scene.remove(s.mesh); });
    this.activeStrikes = [];
  },
  initAirfield(b) {
    const offsets = (b.mesh && b.mesh.userData && b.mesh.userData.padOffsets) || [];
    offsets.forEach((off, idx) => {
      this.pads.push({ id: b.id + '_' + idx, airfieldId: b.id, faction: b.faction, x: b.x + off.x, z: b.z + off.z, occupiedBy: null });
    });
  },
  onAirfieldDestroyed(b) { this.pads = this.pads.filter(p => p.airfieldId !== b.id); },
  findFreePad(engine, faction) { return this.pads.find(p => p.faction === faction && !p.occupiedBy) || null; },
  releasePad(u) { this.pads.forEach(p => { if (p.occupiedBy === u.id) p.occupiedBy = null; }); },
  initAircraft(u, engine) {
    u.ammo = u.def.maxAmmo || 4;
    u.maxAmmo = u.def.maxAmmo || 4;
    u.alt = u.def.airType === 'jet' ? 16 : 9.5;
    if (u.def.airType === 'jet') {
      const pad = this.findFreePad(engine, u.faction);
      if (pad) { pad.occupiedBy = u.id; u.pad = pad; u.x = pad.x; u.z = pad.z; u.airState = 'landed'; }
      else u.airState = 'patrol';
    } else u.airState = 'patrol';
  },
  orderMove(u, x, z) { u.airState = 'patrol'; u.moveTarget = { x, z }; u.attackTarget = null; },
  orderAttack(u, target) { u.airState = 'attack'; u.attackTarget = target; u.moveTarget = { x: target.x, z: target.z }; },
  orderReturn(u) { u.airState = 'return'; u.attackTarget = null; },
  getInterceptableStrikes(faction) { return this.activeStrikes.filter(s => !s.dead && s.faction !== faction); },
  launchSupport(kind, faction, x, z, engine) {
    if (kind === 'artillery') {
      for (let i = 0; i < 6; i++) {
        const ox = (Math.random() - 0.5) * 18, oz = (Math.random() - 0.5) * 18;
        setTimeout(() => {
          if (!engine.running) return;
          engine.spawnExplosion(x + ox, engine.getHeight(x + ox, z + oz) + 0.5, z + oz, 7, true);
          engine.damageRadius(x + ox, z + oz, 10, 170, faction, true);
          engine.updateHud();
        }, i * 320);
      }
      return;
    }
    const mesh = window.RTS.MODELS3D.createUnit(kind === 'airstrike' ? 'jet_bomber' : 'heli_scout', faction);
    mesh.position.set(x - 65, 16, z - 65);
    engine.scene.add(mesh);
    const strike = { id: 's_' + Math.random(), faction, isAir: true, x: x - 65, y: 16, z: z - 65, tx: x, tz: z, hp: 260, dead: false, mesh, kind, dropped: false };
    this.activeStrikes.push(strike);
  },
  updateAll(dt, engine) {
    for (let i = this.activeStrikes.length - 1; i >= 0; i--) {
      const s = this.activeStrikes[i];
      if (s.dead) { if (s.mesh) engine.scene.remove(s.mesh); this.activeStrikes.splice(i, 1); continue; }
      const dx = s.tx - s.x, dz = s.tz - s.z, d = Math.hypot(dx, dz);
      if (d > 2) { s.x += (dx / d) * 34 * dt; s.z += (dz / d) * 34 * dt; s.mesh.position.set(s.x, s.y, s.z); s.mesh.rotation.y = Math.atan2(dx, dz); }
      else {
        if (!s.dropped) {
          s.dropped = true;
          if (s.kind === 'airstrike') {
            engine.spawnExplosion(s.tx, engine.getHeight(s.tx, s.tz), s.tz, 11, true);
            engine.damageRadius(s.tx, s.tz, 14, 260, s.faction, true);
          } else {
            for (let k = 0; k < 4; k++) engine.spawnUnit('rifle', s.faction, s.tx + (k - 1.5) * 2.5, s.tz);
          }
        }
        s.tx += 65; s.tz += 65;
        if (Math.hypot(s.tx - s.x, s.tz - s.z) < 6) { s.dead = true; }
      }
    }
    for (const u of engine.units) {
      if (u.dead || !u.def.isAir) continue;
      const ud = u.mesh ? u.mesh.userData : {};
      if (ud.rotorMain) ud.rotorMain.rotation.y += dt * 24;
      if (ud.rotorTail) ud.rotorTail.rotation.x += dt * 28;
      if (u.def.airType === 'jet' && u.airState === 'landed' && !u.attackTarget && !u.moveTarget) {
        u.y = engine.getHeight(u.x, u.z) + 0.38;
        if (u.mesh) u.mesh.position.set(u.x, u.y, u.z);
        continue;
      }
      const targetY = engine.getHeight(u.x, u.z) + (u.alt || 10);
      u.y += (targetY - u.y) * Math.min(1, dt * 4);
      let dest = u.moveTarget;
      if (u.attackTarget && !u.attackTarget.dead) dest = { x: u.attackTarget.x, z: u.attackTarget.z };
      else if (u.airState === 'return' && u.pad) dest = { x: u.pad.x, z: u.pad.z };
      if (dest) {
        const dx = dest.x - u.x, dz = dest.z - u.z, dist = Math.hypot(dx, dz);
        const stop = u.attackTarget ? (u.def.weapon ? u.def.weapon.range * 0.7 : 12) : 2.5;
        if (dist > stop) {
          const step = Math.min(dist, u.def.speed * dt);
          u.x += (dx / dist) * step; u.z += (dz / dist) * step;
          u.rotY = Math.atan2(dx, dz);
        } else if (u.airState === 'return' && u.pad) {
          u.airState = 'landed'; u.ammo = u.maxAmmo; u.moveTarget = null;
        }
      }
      if (u.attackTarget && !u.attackTarget.dead && u.def.weapon && (u.ammo || 1) > 0) {
        u.fireCd = Math.max(0, (u.fireCd || 0) - dt);
        const d = Math.hypot(u.attackTarget.x - u.x, u.attackTarget.z - u.z);
        if (d <= u.def.weapon.range && u.fireCd <= 0) {
          engine.spawnProjectile(u, u.attackTarget);
          u.fireCd = u.def.weapon.rof;
          if (u.def.airType === 'jet') { u.ammo = Math.max(0, u.ammo - 1); if (u.ammo === 0) u.airState = 'return'; }
        }
      }
      if (u.mesh) { u.mesh.position.set(u.x, u.y, u.z); u.mesh.rotation.y = u.rotY; }
    }
  }
};
