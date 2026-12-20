// ---------- Raju vs Golu: the 1% rule ----------
const RAJU = { cols: PAL.green, hat: 'none', belt: false };
const GOLU = { cols: PAL.red, hat: 'none', belt: false };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const GY = 1180;                       // ground line
const wp = (o, tx, ty) => [o.x + o.s * (o.flip || 1) * tx, o.y + o.s * ty];   // rig units -> world

function field(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .08); drawSky(ctx, o.top || '#49b3f0', o.bot || '#d4f0fb', -400, 1150);
  applyCam(ctx, cam, .1); drawSun(ctx, 880, 250, 75, t, .8);
  applyCam(ctx, cam, .15); drawCloud(ctx, 170 + t * 8, 330, 110, 1); drawCloud(ctx, 760 + t * 5, 190, 85, 2); drawCloud(ctx, 1040 + t * 6, 520, 70, 3, .9);
  applyCam(ctx, cam, .4);
  ctx.beginPath(); ctx.moveTo(-800, 1060); ctx.quadraticCurveTo(300, 930, 1000, 1040); ctx.quadraticCurveTo(1500, 1100, 1900, 1000); ctx.lineTo(1900, 2600); ctx.lineTo(-800, 2600); fillStroke(ctx, '#8fd36a', 6);
  applyCam(ctx, cam, 1);
  ctx.beginPath(); ctx.moveTo(-900, GY - 10); ctx.quadraticCurveTo(540, GY - 40, 2000, GY - 10); ctx.lineTo(2000, 3000); ctx.lineTo(-900, 3000); fillStroke(ctx, '#5fbf4f', 7);
  const R = rng(9); ctx.fillStyle = '#4aa63e';
  for (let i = 0; i < 26; i++) { const x = -300 + R() * 1700, y = GY + 40 + R() * 600; ellipse(ctx, x, y, 22 + R() * 18, 6); ctx.fill(); }
}
function sign(ctx, x, y, str, s = 1, col = '#fff8e6', tcol = INK) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  line(ctx, 0, 40, 0, 150, 12, '#7a4a2a');
  rrect(ctx, -130, -60, 260, 120, 22); fillStroke(ctx, col, 8);
  text(ctx, str, 0, 2, 76, tcol, INK, 0, 'Poppins', 700);
  ctx.restore();
}
function bigText(ctx, str, x, y, size, fill = '#fff', k = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6;
  text(ctx, str, 0, 0, size, fill, INK, size * .16, 'Poppins', 700);
  ctx.shadowColor = 'transparent'; text(ctx, str, 0, 0, size, fill, INK, 0, 'Poppins', 700);
  ctx.restore();
}
function book(ctx, x, y, s, flip) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -90, -60, 180, 120, 10); fillStroke(ctx, '#2f63c9', 7);
  ctx.beginPath(); ctx.moveTo(0, -52); ctx.quadraticCurveTo(-40, -64, -82, -52); ctx.lineTo(-82, 50); ctx.quadraticCurveTo(-40, 40, 0, 52); ctx.closePath(); fillStroke(ctx, '#fffdf4', 5);
  ctx.beginPath(); ctx.moveTo(0, -52); ctx.quadraticCurveTo(40, -64, 82, -52); ctx.lineTo(82, 50); ctx.quadraticCurveTo(40, 40, 0, 52); ctx.closePath(); fillStroke(ctx, '#fffdf4', 5);
  for (let i = 0; i < 4; i++) { line(ctx, -70, -28 + i * 20, -14, -28 + i * 20, 4, '#b9b2a2'); line(ctx, 14, -28 + i * 20, 70, -28 + i * 20, 4, '#b9b2a2'); }
  if (flip > 0 && flip < 1) { const w = 82 * Math.cos(flip * Math.PI); ctx.beginPath(); ctx.moveTo(0, -52); ctx.lineTo(w, -58); ctx.lineTo(w, 46); ctx.lineTo(0, 52); ctx.closePath(); fillStroke(ctx, '#ffffff', 5); }
  ctx.restore();
}
function phone(ctx, x, y, s, t, glow = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glow) { const g = ctx.createRadialGradient(0, 0, 10, 0, 0, 230); g.addColorStop(0, `rgba(120,200,255,${.45 * glow})`); g.addColorStop(1, 'rgba(120,200,255,0)'); ctx.fillStyle = g; ctx.fillRect(-240, -240, 480, 480); }
  rrect(ctx, -48, -86, 96, 172, 18); fillStroke(ctx, '#232030', 7);
  rrect(ctx, -38, -72, 76, 144, 8); ctx.fillStyle = '#7fd3ff'; ctx.fill();
  ctx.save(); rrect(ctx, -38, -72, 76, 144, 8); ctx.clip();
  const off = (t * 260) % 60;
  for (let i = -1; i < 4; i++) { rrect(ctx, -30, -66 + i * 60 - off + 60, 60, 44, 6); ctx.fillStyle = ['#ff7aa8', '#ffd84a', '#9b7bff', '#5be0a0'][(i + 4) % 4]; ctx.fill(); }
  ctx.restore(); ctx.restore();
}
function calendar(ctx, x, y, s, day, sub = 'din') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -170, -150, 340, 300, 26); fillStroke(ctx, '#fffdf6', 9);
  ctx.save(); rrect(ctx, -170, -150, 340, 300, 26); ctx.clip(); ctx.fillStyle = '#e0392f'; ctx.fillRect(-170, -150, 340, 86); ctx.restore();
  rrect(ctx, -170, -150, 340, 300, 26); fillStroke(ctx, null, 9);
  for (const rx of [-90, 90]) { rrect(ctx, rx - 12, -176, 24, 56, 10); fillStroke(ctx, '#c9c2b2', 6); }
  text(ctx, sub, 0, -106, 46, '#fff', INK, 0, 'Poppins', 700);
  text(ctx, String(day), 0, 40, String(day).length > 3 ? 78 : (day >= 100 ? 120 : 140), INK, INK, 0, 'Poppins', 700);
  ctx.restore();
}
function block(ctx, cx, top, w, col) {      // a pillar from the ground up to `top`
  rrect(ctx, cx - w / 2, top, w, GY + 30 - top, 14); fillStroke(ctx, col, 8);
  ctx.save(); rrect(ctx, cx - w / 2, top, w, GY + 30 - top, 14); ctx.clip(); ctx.fillStyle = 'rgba(30,10,40,.14)'; ctx.fillRect(cx + w * .15, top, w, 4000);
  for (let y = top + 70; y < GY; y += 70) { ctx.fillStyle = 'rgba(30,10,40,.12)'; ctx.fillRect(cx - w / 2, y, w, 6); }
  ctx.restore();
}
function pit(ctx, cx, w, depth) {
  ellipse(ctx, cx, GY + 10, w / 2, 34); fillStroke(ctx, '#3a2a22', 7);
  ctx.save(); ellipse(ctx, cx, GY + 10, w / 2 - 6, 30); ctx.clip(); ctx.fillStyle = '#1d1411'; ctx.fillRect(cx - w, GY + 10 - depth, w * 2, depth * 3); ctx.restore();
}
function plusPop(ctx, str, x, y, lt0, col) {
  if (lt0 < 0 || lt0 > .9) return;
  const k = backOut(clamp(lt0 / .2)), a = 1 - clamp((lt0 - .55) / .35);
  ctx.save(); ctx.globalAlpha = a; bigText(ctx, str, x, y - lt0 * 120, 70, col, k); ctx.restore();
}

const SHOTS = [];
// A (0 - 2.54) hook: two friends, same start, same number
SHOTS.push({ start: 0, end: 2.54, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 900 + hh[1], z: 1.0 + lt * .05 };
  field(ctx, t, cam);
  applyCam(ctx, cam, 1);
  const pop = backOut(clamp(lt / .25));
  sign(ctx, 330, 520, '1.00', pop); sign(ctx, 750, 520, '1.00', backOut(clamp((lt - .12) / .25)));
  const wave = Math.sin(t * 9) * .35;
  drawStick(ctx, C(RAJU, { x: 330, y: GY, s: 440, arms: { L: [.3, -.1], R: [2.3 + wave, .4] }, face: { eyes: 'happy', mouth: 'grin' }, bob: Math.sin(t * 3) * .006 }));
  drawStick(ctx, C(GOLU, { x: 750, y: GY, s: 440, flip: -1, arms: { L: [.3, -.1], R: [2.3 - wave, .4] }, face: { eyes: 'happy', mouth: 'grin' }, bob: Math.sin(t * 3 + 1) * .006 }));
  text(ctx, 'raju', 330, 670, 52, '#fff', INK, 11); text(ctx, 'golu', 750, 670, 52, '#fff', INK, 11);
} });
// B (2.54 - 5.9) one year later, Raju shoots up a pillar to 37x
SHOTS.push({ start: 2.54, end: 5.9, tr: 'whip', draw(ctx, lt, t) {
  const rise = kf(lt, [[.5, 0], [2.0, 1, easeOut]]);
  const top = lerp(GY - 10, 520, rise);
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: lerp(900, 760, rise) + hh[1], z: lerp(1.05, .95, rise) };
  field(ctx, t, cam);
  applyCam(ctx, cam, 1);
  block(ctx, 540, top, 260, '#f2b52a');
  drawStick(ctx, C(RAJU, { x: 540, y: top, s: 330, shadow: false, arms: rise > .9 ? POSE.handsUp.arms : { L: [.5, -.2], R: [.5, -.2] }, face: { eyes: rise > .9 ? 'happy' : 'wide', mouth: rise > .9 ? 'teeth' : 'o' } }));
  const k = clamp((lt - 2.0) / .25);
  if (k > 0) { burst(ctx, 820, top - 260, 120 * backOut(k), 12, '#ffe14d'); bigText(ctx, '37x', 820, top - 260, 96, '#fff', backOut(k)); }
  calendar(ctx, 210, 470, .62, '1 saal', '');
  for (let i = 0; i < 3; i++) { const q = (lt * 1.3 + i * .33) % 1; if (rise > .05 && rise < .98) line(ctx, 380 + i * 160, top + 100 + q * 300, 380 + i * 160, top + 180 + q * 300, 6, 'rgba(255,255,255,.8)'); }
} });
// C (5.9 - 7.94) and Golu sinks into a pit: almost zero
SHOTS.push({ start: 5.9, end: 7.94, tr: 'whip', draw(ctx, lt, t) {
  const sink = kf(lt, [[.35, 0], [1.75, .82, easeIn]]);
  const hh = handheld(t, 4);
  const cam = { x: 540 + hh[0], y: 960 + hh[1], z: 1.08 + lt * .04 };
  field(ctx, t, cam, { top: '#6f8fb0', bot: '#c9d6df' });
  applyCam(ctx, cam, 1);
  pit(ctx, 540, 380, 400);
  ctx.save(); ctx.beginPath(); ctx.rect(-500, -2000, 2100, GY + 10 + 2000); ctx.ellipse(540, GY + 10, 184, 30, 0, 0, Math.PI); ctx.clip();
  drawStick(ctx, C(GOLU, { x: 540, y: GY + sink * 470, s: 420, shadow: false, arms: POSE.handsUp.arms, face: { eyes: sink > .1 ? 'wide' : 'normal', mouth: sink > .1 ? 'o' : 'flat' } }));
  ctx.restore();
  if (sink > .1) { const sw = Math.sin(t * 20) * 6; sweat(ctx, 700 + sw, GY - 360 + sink * 470, 30, 1 - sink); }
  const k = clamp((lt - .9) / .25);
  if (k > 0) bigText(ctx, '≈ 0', 540, 640, 150, '#ff5a4f', backOut(k));
} });
// D (7.94 - 10.16) the whole difference: 1%
SHOTS.push({ start: 7.94, end: 10.16, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 930 + hh[1], z: 1 + lt * .04 };
  field(ctx, t, cam);
  applyCam(ctx, cam, 1);
  const k = clamp(lt / .3), b = Math.sin(t * 6) * 14;
  burst(ctx, 540, 600 + b, 260 * backOut(k), 14, '#ffd23a', 4);
  bigText(ctx, '1%', 540, 600 + b, 230, '#fff', backOut(k));
  drawStick(ctx, C(RAJU, { x: 270, y: GY, s: 400, arms: { L: [.3, -.1], R: [2.2, .5] }, headTilt: -.15, face: { eyes: 'wide', mouth: 'o', look: [.5, -.6] } }));
  drawStick(ctx, C(GOLU, { x: 810, y: GY, s: 400, flip: -1, arms: { L: [.3, -.1], R: [2.2, .5] }, headTilt: -.15, face: { eyes: 'wide', mouth: 'o', look: [.5, -.6] } }));
} });
// E (10.16 - 12.75) Raju reads one page a day
SHOTS.push({ start: 10.16, end: 12.75, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 900 + hh[1], z: 1.1 + lt * .05 };
  field(ctx, t, cam, { top: '#ffb45e', bot: '#ffe8bd' });
  applyCam(ctx, cam, 1);
  const o = { x: 520, y: GY, s: 520 };
  drawStick(ctx, C(RAJU, Object.assign(o, { arms: { L: { ik: [-.2, -.55], bend: -1 }, R: { ik: [.2, -.55], bend: 1 } }, headTilt: .12, face: { eyes: 'half', mouth: 'smile', look: [0, .8] } })));
  const [bx, by] = wp(o, 0, -.57);
  book(ctx, bx, by, 1.05, (lt % .85) / .85 * 1.4 - .2);
  for (let i = 0; i < 3; i++) plusPop(ctx, '+1%', 830 - i * 40, 640, lt - .3 - i * .8, '#7be36b');
  calendar(ctx, 190, 460, .5, Math.floor(1 + lt * 1.2));
} });
// F (12.75 - 16.13) Golu scrolls one extra hour a day
SHOTS.push({ start: 12.75, end: 16.13, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 900 + hh[1], z: 1.1 + lt * .05 };
  field(ctx, t, cam, { top: '#3b3f8c', bot: '#8d86c9' });
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(20,10,40,.25)'; ctx.fillRect(0, 0, W, H);
  applyCam(ctx, cam, 1);
  const o = { x: 540, y: GY, s: 520, flip: -1 };
  drawStick(ctx, C(GOLU, Object.assign(o, { arms: { L: [.3, -.15], R: { ik: [.22, -.44], bend: 1 } }, headTilt: .22, face: { eyes: 'half', mouth: 'flat', look: [.3, .7], blink: (lt % 2.2) > 2.05 ? 1 : 0 } })));
  const [px, py] = wp(o, .24, -.46);
  phone(ctx, px, py, .85, t, 1);
  for (let i = 0; i < 3; i++) plusPop(ctx, '-1%', 260 + i * 30, 640, lt - .5 - i * 1.0, '#ff5a4f');
  const z = 'z'; if (lt > 1.6) text(ctx, z, 680 + Math.sin(t * 3) * 10, 560 - (lt - 1.6) * 60, 60, '#fff', INK, 8);
} });
// G (16.13 - 18.46) 100 days: hardly any difference
SHOTS.push({ start: 16.13, end: 18.46, tr: 'cut', draw(ctx, lt, t) {
  const day = Math.round(kf(lt, [[0, 1], [1.7, 100, easeOut]]));
  const up = Math.pow(1.01, day), dn = Math.pow(.99, day);
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 900 + hh[1], z: 1.0 };
  field(ctx, t, cam);
  applyCam(ctx, cam, 1);
  const tr = GY - 60 - (up - 1) * 40, tg = GY - 60 - (dn - 1) * 40;
  block(ctx, 300, tr, 220, '#f2b52a'); block(ctx, 780, tg, 220, '#d9cfc0');
  drawStick(ctx, C(RAJU, { x: 300, y: tr, s: 340, shadow: false, face: { eyes: 'normal', mouth: 'smile' } }));
  drawStick(ctx, C(GOLU, { x: 780, y: tg, s: 340, shadow: false, flip: -1, face: { eyes: 'normal', mouth: 'smile' } }));
  calendar(ctx, 540, 430, .7, day);
  text(ctx, up.toFixed(2), 300, tr - 400, 64, '#fff', INK, 12); text(ctx, dn.toFixed(2), 780, tg - 400, 64, '#fff', INK, 12);
} });
// H (18.46 - 20.56) but 365 days: the calendar races, the pillars split
SHOTS.push({ start: 18.46, end: 20.56, tr: 'whip', draw(ctx, lt, t) {
  const day = Math.round(kf(lt, [[0, 100], [1.9, 365, easeIn]]));
  const up = Math.pow(1.01, day), dn = Math.pow(.99, day);
  const p = (up - 2.7) / (37.78 - 2.7);
  const sh = shake(t, 4 + 10 * clamp(p), 2);
  const cam = { x: 540 + sh[0], y: lerp(900, 780, clamp(p)) + sh[1], z: lerp(1.0, .9, clamp(p)) };
  field(ctx, t, cam);
  applyCam(ctx, cam, 1);
  const tr = lerp(GY - 60 - 1.7 * 40, 380, clamp(p)), tg = GY - 60 + (1 - dn) * 60;
  block(ctx, 300, tr, 220, '#f2b52a'); block(ctx, 780, tg, 220, '#d9cfc0');
  drawStick(ctx, C(RAJU, { x: 300, y: tr, s: 300, shadow: false, arms: POSE.handsUp.arms, face: { eyes: 'wide', mouth: 'grin' } }));
  drawStick(ctx, C(GOLU, { x: 780, y: tg, s: 340, shadow: false, flip: -1, face: { eyes: 'wide', mouth: 'o', look: [-.5, -.7] }, headTilt: -.2 }));
  calendar(ctx, 760, 430, .7, day);
} });
// I (20.56 - 24.55) the result: 37x vs 0.03
SHOTS.push({ start: 20.56, end: 24.55, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 860 + hh[1], z: .92 + lt * .02 };
  field(ctx, t, cam);
  applyCam(ctx, cam, 1);
  block(ctx, 320, 520, 240, '#f2b52a');
  pit(ctx, 790, 260, 300);
  const conf = rng(3);
  for (let i = 0; i < 40; i++) { const x = 60 + conf() * 520, y = (conf() * 900 + lt * 380 * (.6 + conf())) % 1000 + 150, r = 8 + conf() * 8; ctx.save(); ctx.translate(x, y); ctx.rotate(t * 3 + i); ctx.fillStyle = ['#ff5a4f', '#ffd84a', '#5be0a0', '#4aa8ff'][i % 4]; ctx.fillRect(-r, -r / 2, r * 2, r); ctx.restore(); }
  drawStick(ctx, C(RAJU, { x: 320, y: 520, s: 330, shadow: false, arms: POSE.handsUp.arms, bob: Math.sin(t * 8) * .015, face: { eyes: 'happy', mouth: 'teeth' } }));
  ctx.save(); ctx.beginPath(); ctx.rect(-500, -2000, 2100, GY + 10 + 2000); ctx.ellipse(790, GY + 10, 124, 30, 0, 0, Math.PI); ctx.clip();
  drawStick(ctx, C(GOLU, { x: 790, y: GY + 240, s: 330, shadow: false, flip: -1, headTilt: -.2, face: { eyes: 'normal', mouth: 'frown', look: [0, -.8] }, arms: { L: [.3, -.1], R: [.3, -.1] } }));
  ctx.restore();
  const k1 = clamp((lt - .2) / .25), k2 = clamp((lt - 1.9) / .25);
  if (k1 > 0) { burst(ctx, 320, 230, 140 * backOut(k1), 12, '#ffe14d'); bigText(ctx, '37x', 320, 230, 110, '#fff', backOut(k1)); }
  if (k2 > 0) bigText(ctx, '0.03', 790, 900, 110, '#ff5a4f', backOut(k2));
} });
// J (24.55 - end) your turn: raju or golu?
SHOTS.push({ start: 24.55, end: 27.95, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 900 + hh[1], z: 1.05 + lt * .04 };
  field(ctx, t, cam);
  applyCam(ctx, cam, 1);
  const k = backOut(clamp(lt / .3));
  bigText(ctx, 'raju ya golu?', 540, 520, 104, '#fff', k);
  const wave = Math.sin(t * 9) * .35;
  drawStick(ctx, C(RAJU, { x: 300, y: GY, s: 430, arms: { L: [.3, -.1], R: [2.3 + wave, .4] }, face: { eyes: 'happy', mouth: 'grin' } }));
  drawStick(ctx, C(GOLU, { x: 780, y: GY, s: 430, flip: -1, arms: { L: [.9, -2.2], R: [.9, -2.2] }, headTilt: .1, face: { eyes: 'normal', mouth: 'smirk', look: [-.6, 0] } }));
  text(ctx, 'raju', 300, 735, 52, '#fff', INK, 11); text(ctx, 'golu', 780, 735, 52, '#fff', INK, 11);
  const c = clamp((lt - .8) / .3);
  if (c > 0) { ctx.save(); ctx.globalAlpha = c; rrect(ctx, 315, 595, 450, 84, 42); fillStroke(ctx, '#fff', 6); text(ctx, 'comment karo', 540, 638, 46, INK, INK, 0); ctx.restore(); }
} });
