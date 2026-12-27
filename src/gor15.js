/* Müzik Sahnesi düzeneklerinin görünüşü: davul (uyur; çalınınca gözlerini açar, derisi ışır) ve trompet (yanakları şişer, notalar üfler). Yalnız görünüş; fizik duz15.js'te. Sahibi: bolum15.
   Her düzenek TEK kemikli ağdır (boya + çizgi = 2 çağrı): deri, huni, piston, nota birer kemiktir. */
(function () {
  'use strict';
  if (!MV.duzenek) return;
  const { YAP, sakla, M, ID, birles, kutu, yildizGeo, RENK, OLCU } = MV.duzenek, AZ = !MV.pc, PI = Math.PI, IKI = PI * 2, RAD = PI / 180;
  const kis = (x, a, b) => x < a ? a : x > b ? b : x, C = h => new THREE.Color(h), V = (x, y, z) => new THREE.Vector3(x, y, z);
  const torna = (N, k = 36) => new THREE.LatheGeometry(N.map(p => new THREE.Vector2(Math.max(p[0], 1e-4), p[1])), k);
  const egri = (N, n) => new THREE.SplineCurve(N.map(p => new THREE.Vector2(p[0], p[1]))).getPoints(n).map(p => [p.x, p.y]);
  const top = (r, a = 14, b = 10) => new THREE.SphereGeometry(r, a, b), tekUv = (g, a, b = .5) => { const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, a, b); return g; };
  Object.assign(OLCU, { davul: { w: 3, a: 0 }, trompet: { gir: 180, a: 0, r: 1.6, guc: 18 } });
  function Yay(k, s) { this.x = 0; this.v = 0; this.k = k; this.s = s; }
  Yay.prototype.git = function (dt) { let n = Math.ceil(dt / .008); const h = dt / (n || 1); while (n-- > 0) { this.v += (-this.k * this.x - this.s * this.v) * h; this.x += this.v * h; } return this.x; };
  function kemikGeo(L, Y) {
    const S = [], g = birles(L.map(([id, q, m, k = 0]) => { const t = Y[k], n = q.attributes.position.count; for (let i = 0; i < n; i++) S.push(k, 0, 0, 0); const T = M(t[0], t[1], t[2]); return [id, q, m ? T.multiply(m) : T]; }));
    const W = new Float32Array(S.length); for (let i = 0; i < W.length; i += 4) W[i] = 1; g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(S, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(W, 4)); return g;
  }
  function kemikli(geo, Y, mal, kalin) {
    if (AZ) MV.hiz.cisim(geo, { oran: .6, sinir: 2e-6 });
    const g = new THREE.Group(), K = Y.map(() => new THREE.Bone()), sk = new THREE.Skeleton(K, Y.map(t => new THREE.Matrix4().makeTranslation(-t[0], -t[1], -t[2]))), I = new THREE.Matrix4(); K.forEach(k => g.add(k));
    [[geo, mal], [MV.sadeGeo(geo, .5), MV.konturP(kalin)]].forEach(([q, m]) => { const a = new THREE.SkinnedMesh(q, m); a.bind(sk, I); a.frustumCulled = false; g.add(a); }); return { g, K };
  }
  /* (nx,ny) yönüne bakan, kameraya t kadar dönük duruş: +y ekseni o yöne gelir */
  const yone = (q, nx, ny, t) => { const a = Math.atan2(-nx, ny); q.setFromAxisAngle(V(0, 0, 1), a); return q.premultiply(new THREE.Quaternion().setFromAxisAngle(V(ny, -nx, 0), t)); };
  const YUZ = `const vec3 MUR=vec3(.0242,.0075,.0513);
  float yil(vec2 p,float r){ const vec2 a=vec2(.809017,-.587785),b=vec2(-.809017,-.587785); p.x=abs(p.x); p-=2.*max(dot(a,p),0.)*a; p-=2.*max(dot(b,p),0.)*b; p.x=abs(p.x); p.y-=r; vec2 ba=.56*vec2(-a.y,a.x)-vec2(0.,1.); float h=clamp(dot(p,ba)/dot(ba,ba),0.,r); return length(p-ba*h)*sign(p.y*ba.x-p.x*ba.y); }
  vec3 notaR(float k){ return k<.5?R(255.,206.,70.):k<1.5?R(96.,214.,240.):k<2.5?R(255.,122.,160.):R(158.,232.,120.); }
  /* yüz: q yerel yer, s ölçü (göz yarı boyu), k göz açıklığı 0..1, g ağız açıklığı 0..1 */
  void yuz(inout vec3 c,inout float isl,vec2 q,float s,float k,float g){ vec2 e=vec2(abs(q.x)-s*1.18,q.y-s*.25); float yan=length((q-vec2(sign(q.x)*s*2.05,-s*.72))/vec2(s*.62,s*.42)); c=mix(c,mix(c,R(255.,96.,130.),.62),1.-smoothstep(.55,1.05,yan));
    if(k>.14){ vec2 r=vec2(s*.80,s*1.02*k); float d=length(e/r)-1.; c=mix(c,MUR,1.-ks(.17,d)); float ic=1.-ks(0.,d); c=mix(c,vec3(1.),ic); vec2 i=(vec2(q.x-sign(q.x)*s*1.10,q.y-s*.25))/(r*vec2(.78,.82)); float l=length(i), v=ic*(1.-ks(1.,l)); c=mix(c,mix(R(150.,96.,240.),R(58.,34.,150.),smoothstep(-.7,.5,i.y)),v); c=mix(c,MUR,ic*(1.-ks(.62,l))); c=mix(c,vec3(1.),ic*(1.-ks(.34,length(i-vec2(-.30,.40))))); c=mix(c,vec3(1.),ic*(1.-ks(.16,length(i-vec2(.36,-.40))))); if(d<.2) isl=0.; }
    else { float y=abs(e.y+s*.10-e.x*e.x*.62/s)-s*.105; c=mix(c,MUR,(1.-ks(0.,y))*(1.-ks(s*.78,abs(e.x)))); for(int j=0;j<2;j++){ float f=float(j)*.9+.35, sx=e.x-s*f*.72; c=mix(c,MUR,(1.-ks(s*.07,abs(sx-(e.y+s*.0)*-.35)))*(1.-ks(s*.16,abs(e.y+s*.10-s*.28*f)))*step(0.,.0)); } }
    vec2 m=vec2(q.x,q.y+s*.62); float gu=abs(m.y-m.x*m.x*.70/s+s*.10)-s*.10; c=mix(c,MUR,(1.-ks(0.,gu))*(1.-ks(s*.52,abs(m.x)))*(1.-step(.1,g)));
    if(g>.1){ vec2 a=(m+vec2(0.,s*.22*g))/vec2(s*.56,s*.62*g); float d=max(length(a)-1.,(a.y-.42)*.9); c=mix(c,MUR,1.-ks(.20,d)); c=mix(c,R(150.,26.,74.),1.-ks(0.,d)); c=mix(c,R(255.,128.,150.),(1.-ks(0.,d))*(1.-ks(.62,length(a-vec2(0.,-.85))))); } }
  `;
  const ALTIN = 'mix(R(255.,220.,112.),R(238.,158.,54.),ks(.56,gn)*.7)';
  /* tombul nota: tek sap + dalgalı bayrak ya da kirişli çift nota (boy ~1) */
  function notaGeo(cift) {
    const L = [], bas = (x, y) => L.push([0, top(.23, 14, 10), M(x, y, 0, 0, 0, .42, 1.18, .86, .7)]); bas(-.04, -.38); L.push([0, kutu(.10, .92, .13, .045), M(.18, .08, 0)]);
    if (cift) { bas(.58, -.30); L.push([0, kutu(.10, .92, .13, .045), M(.80, .16, 0)], [0, kutu(.74, .22, .15, .06), M(.49, .56, 0, 0, 0, .13)]); } else L.push([0, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(.18, .50, 0), V(.32, .30, 0), V(.50, .16, 0), V(.42, -.10, 0)]), 10, .075, 7)], [0, top(.075, 8, 6), M(.42, -.10, 0)]);
    const g = birles(L); if (cift) g.translate(-.3, 0, 0); return g;
  }
  const NN = 6, notaEkle = (L, Y, ilk) => { for (let i = 0; i < NN; i++) L.push([10, tekUv(notaGeo(i % 2), (i % 4 + .5) / 4), null, ilk + i]); };
  const notaDiz = (K, ilk, st, x, y, nx, ny, boy) => { for (let i = 0; i < NN; i++) { const k = K[ilk + i]; if (st < 0) { k.scale.setScalar(1e-4); continue; } const a = (i / (NN - 1) - .5) * 1.7, c = Math.cos(a), s = Math.sin(a), h = (2.4 + i % 3 * .9) * (1 - Math.exp(-2.6 * st)), g = st - i * .035; k.scale.setScalar(Math.max(1e-4, boy * kis(g / .13, 0, 1) * (1 - MV.yum(.95, 1.5, st)))); k.position.set(x + (nx * c - ny * s) * h + Math.sin(st * 5 + i * 2) * .16, y + (nx * s + ny * c) * h + st * st * .9, 1.0 + i * .05); k.rotation.z = Math.sin(st * 6 + i) * .32; } };

  /* ---------- DAVUL ---------- */
  const YANI = v => Math.abs(Math.sin(v.a * RAD)) > .35, DONUK = v => YANI(v) ? .82 : .40; // derinin kameraya dönüklüğü · YANI: yana bakan davulun yüzü derisindedir, ötekilerin gövdesinde
  function davulGeo(v, Y) {
    const r = v.w / 2, h = v.h, D = .74, hy = h / 2, L = [], n = AZ ? 40 : 56, b = Math.min(.17, h * .09), S = M(0, 0, 0, 0, 0, 0, 1, 1, D);
    L.push([0, torna(egri([[r * .93, -hy + .06], [r * .985, -h * .22], [r, 0], [r * .985, h * .22], [r * .93, hy - .06]], 14), n), S, 1]);
    for (const s of [-1, 1]) L.push([1, new THREE.TorusGeometry(r * .955, b, AZ ? 8 : 11, n), M(0, s * (hy - b * .6), 0, PI / 2, 0, 0, 1, D, 1), 1]);
    L.push([3, torna([[.001, -hy - .03], [r * .5, -hy - .02], [r * .92, -hy + .02]], n), S, 1]);
    const k = Math.max(8, Math.round(r * 5)); for (let i = 0; i < k; i++) { const a = (i + .5) / k * IKI; for (const s of [-1, 1]) L.push([1, kutu(b * 1.15, b * 2.7, b * 1.1, b * .4), M(Math.cos(a) * r * 1.0, s * (hy - b * 2.2), Math.sin(a) * r * D, 0, PI / 2 - a, 0), 1]); }
    L.push([2, torna(egri([[r * .93, 0], [r * .80, .05], [r * .45, .085], [.001, .10]], 14), n), S, 2]); // gergin deri
    const yer = v.y - hy; if (Math.abs(v.a) < 40 && yer < 1.2) { for (const s of [-1, 1]) L.push([4, kutu(.36, Math.max(.3, yer + .5), .5, .13), M(s * r * .62, -hy - yer / 2 + .05, r * .22)]); }
    else { const u = v.y; L.push([4, new THREE.CylinderGeometry(.17, .20, u, 14), M(0, -u / 2, -r * D - .25)], [1, top(.34, 16, 12), M(0, 0, -r * D - .2)], [4, torna(egri([[.001, .46], [.24, .44], [.42, .26], [1.05, .14], [1.12, 0], [.001, 0]], 16).reverse(), 32), M(0, -u, -r * D - .25, 0, 0, 0, 1, 1, .7)], [1, new THREE.TorusGeometry(.25, .08, 8, 20), M(0, -u * .5, -r * D - .25, PI / 2)]); }
    notaEkle(L, Y, 3); return kemikGeo(L, Y);
  }
  const VAR = [['#ff5f6d', '#c9306a', '#ffd9c4']], renk = v => v.id === undefined ? VAR[0] : RENK[(v.renk || 0) % 6];
  YAP.davul = v0 => {
    const v = Object.assign({ w: 3, a: 0 }, v0); v.h = v.h || v.w * .5; const Y = [[0, 0, 0], [0, 0, 0], [0, 40, 0]]; for (let i = 0; i < NN; i++) Y.push([-20 - i * 3, 0, 0]);
    const u = { uA: { value: C(renk(v)[0]) }, uB: { value: C(renk(v)[1]) }, uC: { value: C(renk(v)[2]) }, uS: { value: new THREE.Vector4(v.w / 2, v.h, Math.cos(v.a * RAD), Math.sin(v.a * RAD)) }, uD: { value: 0 }, uK: { value: 0 }, uG: { value: 0 }, uP: { value: 0 }, uZ: { value: 0 }, uT: { value: 0 } };
    const m = MV.boya({ isl: .5, u, bas: YUZ, desen: `${ID}
      float gn=gr(p.xy*2.1+p.z*1.7), R0=uS.x, H=uS.y;
      if(id<.5){ c=mix(uA,uB,ks(.56,gn)*.42); c=mix(c,uA*1.14+.04,ks(.66,gr(p.xy*4.+p.z*3.))*.30);
        float n=floor(R0*3.2+.5), z=abs(fract(a*n)-.5)*2., y=p.y/H+.5, yan=ks(H*.60,abs(uS.z*p.x-uS.w*p.y)); if(p.z<0.||uD>0.) yan=1.;
        float ip=abs(y-mix(.14,.86,z))-.030; c=mix(c,MUR,(1.-ks(.022,ip))*yan*.85); c=mix(c,R(255.,246.,226.),(1.-ks(0.,ip))*yan);                      // gergi ipi zikzağı
        float bt=min(abs(y-.125),abs(y-.875)); c=mix(c,uB*.8,(1.-ks(.016,bt))*.7);
        if(p.z>0.&&uD<=0.){ vec2 q=vec2(uS.z*p.x-uS.w*p.y,uS.w*p.x+uS.z*p.y); yuz(c,isl,q,min(H*.185,R0*.30),uK,uG); } }
      else if(id<1.5){ c=${ALTIN}; isl=.9; }
      else if(id<2.5){ vec2 q=vec2(p.x,p.z/.74)/R0; float l=length(q); c=mix(R(255.,248.,230.),R(250.,222.,190.),ks(.58,gn)*.6); c=mix(c,R(240.,196.,160.),ks(.80,l)*.6); c=mix(c,uA,(1.-ks(.028,abs(l-.70)))*.95);
        if(uD>0.){ vec2 y=p.x*uS.zw+p.z*uD*vec2(uS.w,-uS.z); c=mix(c,R(255.,240.,150.),uP*.5*(1.-smoothstep(.3,.75,l))); yuz(c,isl,y-vec2(0.,R0*.06),R0*.235,uK,uG); }
        else { float par=.5+.5*sin(uT*2.6), d=yil(vec2(q.x,-q.y),.44); c=mix(c,MUR,1.-ks(.030,d)); c=mix(c,mix(R(255.,206.,70.),R(255.,244.,170.),mix(par*.35,.75,uP)),1.-ks(0.,d)); c=mix(c,R(255.,240.,150.),uP*.45*(1.-ks(.9,l))); }
        float hz=1.-uZ; c=mix(c,vec3(1.),(1.-ks(.05,abs(l-hz*1.05)))*uZ); isl=.35; duz=uP*.35; }
      else if(id<3.5){ c=mix(R(250.,226.,200.),R(226.,184.,166.),ks(.5,gn)); isl=.2; }
      else if(id<9.5){ c=mix(R(116.,92.,196.),R(82.,60.,158.),ks(.55,gn)*.7); isl=.5; }
      else { c=notaR(floor(a*4.)); isl=.9; duz=.25; }` });
    const { g, K } = kemikli(sakla('davulG' + YAP.davul.anahtar(v), () => davulGeo(v, Y)), Y, m, 7), ez = new Yay(260, 9), de = new Yay(520, 10), qb = new THREE.Quaternion(), qs = new THREE.Quaternion(), ek = V(0, 0, 1); let nx = 0, ny = 1, st = -1, zev = 0, kirp = 2, f = 0, hy = v.h / 2, w = v.w, sal = 0;
    const diz = t => { const e = kis(ez.x, -.22, .22), nef = Math.sin(t * 1.8 + f) * .012; qb.setFromAxisAngle(ek, Math.sin(t * 17) * sal); K[1].quaternion.copy(qs).premultiply(qb); K[1].scale.set(1 - e * .45, 1 + e + nef, 1 - e * .45); K[2].quaternion.copy(K[1].quaternion); K[2].position.set(0, (hy - .10) * K[1].scale.y, 0).applyQuaternion(K[1].quaternion); K[2].scale.set(K[1].scale.x, 1 + kis(de.x, -4.5, 4.5), K[1].scale.z); notaDiz(K, 3, st, nx * hy, ny * hy, nx, ny, kis(w * .26, .7, 1.25)); };
    return { grup: g, kemik: K, sifirla(v) { g.position.set(v.x || 0, v.y || 0, 0); nx = -Math.sin(v.a * RAD); ny = Math.cos(v.a * RAD); yone(qs, nx, ny, DONUK(v)); u.uD.value = YANI(v) ? Math.sin(DONUK(v)) : 0; f = (v.x || 0) * .7; ez.x = ez.v = de.x = de.v = sal = 0; st = -1; zev = 0; const r = renk(v); u.uA.value.set(r[0]); u.uB.value.set(r[1]); u.uC.value.set(r[2]); u.uK.value = u.uG.value = u.uP.value = u.uZ.value = 0; diz(0); },
      vur(e) { const ne = e && e.ne, s = e && e.guc || .6; if (ne === 'tamam') { zev = 2.4; ez.v = 3; return; } ez.v = -4.2 * (.4 + s * .6); de.v = -70 * (.4 + s * .6); sal = .05 * s; st = 0; zev = Math.max(zev, 1.1); u.uZ.value = 1; },
      guncelle(dt, t, o) { const ca = o && o.calindi; u.uT.value = t + f; ez.git(dt); de.git(dt); sal *= Math.exp(-4 * dt); if (o && o.tamam && zev < .2) zev = .2; zev = Math.max(0, zev - dt); if (st >= 0) { st += dt; if (st > 1.55) st = -1; }
        kirp -= dt; if (kirp < -.13) kirp = 2.2 + (t * 5.3 % 1) * 2.3; u.uK.value = MV.yak(u.uK.value, ca || zev > 0 ? (kirp < 0 ? 0 : 1) : 0, 38, dt); u.uG.value = MV.yak(u.uG.value, zev > 0 ? .9 + .15 * Math.sin(t * 15) : 0, 14, dt); u.uP.value = MV.yak(u.uP.value, ca ? 1 : 0, 6, dt); u.uZ.value = Math.max(0, u.uZ.value - dt * 2.4); diz(t); } };
  };
  YAP.davul.anahtar = v => [v.w, v.h, v.a, v.y].join();

  /* ---------- TROMPET ---------- */
  const EG = .46; // ağızların kameraya dönüklüğü: içi görünsün
  function huni(L, r, k) { const n = AZ ? 36 : 48; L.push([0, torna(egri([[.34, -1.62], [.37, -1.25], [.50, -.80], [r * .62, -.34], [r * .93, -.07], [r * 1.0, .02]], 22), n), null, k], [2, new THREE.TorusGeometry(r * .985, .105, 9, n), M(0, .03, 0, PI / 2), k], [1, torna(egri([[r * .95, .05], [r * .82, -.10], [r * .54, -.42], [.34, -.86], [.001, -1.05]], 18), n), null, k], [2, new THREE.TorusGeometry(.40, .09, 8, 22), M(0, -1.28, 0, PI / 2), k]); }
  function trOlcu(v) { const X = v.x2 - v.x, Y = v.y2 - v.y, m = [Math.cos(v.gir * RAD), Math.sin(v.gir * RAD)], c = [Math.cos(v.a * RAD), Math.sin(v.a * RAD)], A = [-m[0] * 1.3, -m[1] * 1.3], B = [X - c[0] * 1.3, Y - c[1] * 1.3], w = v.yer || .6, O = [A[0] * (1 - w) + B[0] * w, A[1] * (1 - w) + B[1] * w]; return { X, Y, m, c, A, B, O }; }
  function trGeo(v, Y) {
    const o = trOlcu(v), L = [], z = -Math.sin(EG), k = Math.cos(EG), dip = (x, y, d, n) => V(x - d[0] * k * n, y - d[1] * k * n, z * n), P = [dip(0, 0, o.m, 1.35), dip(0, 0, o.m, 1.75), V(o.O[0], o.O[1], -.45), dip(o.X, o.Y, o.c, 1.75), dip(o.X, o.Y, o.c, 1.35)];
    L.push([0, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), AZ ? 30 : 44, .36, AZ ? 9 : 13)]); huni(L, v.r, 1); huni(L, v.r * .84, 2);
    L.push([0, new THREE.TorusGeometry(1.12, .20, AZ ? 8 : 11, AZ ? 32 : 44), M(o.O[0], o.O[1] - .62, -.78, .12, 0, 0, 1.42, 1.08, 1)]);                                   // arkadaki kıvrım borusu
    L.push([3, top(1, AZ ? 28 : 40, AZ ? 20 : 28), M(0, 0, 0, 0, 0, 0, 1.18, .98, .80), 3]);                                                                               // yüzlü gövde
    for (let i = 0; i < 3; i++) { const x = (i - 1) * .56, y = i === 1 ? .98 : .84; L.push([2, new THREE.CylinderGeometry(.215, .235, .52, 16), M(x, y, -.05), 3], [2, new THREE.TorusGeometry(.225, .05, 7, 16), M(x, y + .25, -.05, PI / 2), 3], [4, new THREE.CylinderGeometry(.075, .075, .5, 10), M(0, 0, 0), 4 + i], [5, torna(egri([[.001, .20], [.16, .19], [.235, .11], [.22, .02], [.001, 0]], 12).reverse(), 20), M(0, .2, 0), 4 + i]); }
    const alt = v.y + o.O[1]; if (alt > 1.6) { const u = alt - .4; L.push([6, new THREE.CylinderGeometry(.16, .19, u, 14), M(o.O[0], o.O[1] - .4 - u / 2, -1.15)], [6, torna(egri([[.001, .46], [.24, .44], [.42, .26], [1.0, .14], [1.08, 0], [.001, 0]], 16).reverse(), 32), M(o.O[0], -v.y, -1.15, 0, 0, 0, 1, 1, .7)], [2, new THREE.TorusGeometry(.24, .075, 8, 20), M(o.O[0], o.O[1] - .4 - u * .5, -1.15, PI / 2)]); }
    notaEkle(L, Y, 7); return kemikGeo(L, Y);
  }
  YAP.trompet = v0 => {
    const tam = v0 => { const v = Object.assign({ gir: 180, a: 0, r: 1.6 }, v0); if (v.x2 === undefined) { v.x2 = v.x + 3.6; v.y2 = v.y; } return v; }, v = tam(v0), Y = [[0, 0, 0], [0, 40, 0], [0, 50, 0], [0, -40, 0]]; for (let i = 0; i < 3; i++) Y.push([10 + i * 3, -40, 0]); for (let i = 0; i < NN; i++) Y.push([-20 - i * 3, 60, 0]);
    const u = { uK: { value: 1 }, uG: { value: 0 }, uP: { value: 0 }, uT: { value: 0 } };
    const m = MV.boya({ isl: .9, u, bas: YUZ, desen: `${ID}
      float gn=gr(p.xy*1.9+p.z*1.7);
      if(id<.5){ c=${ALTIN}; c=mix(c,R(255.,244.,180.),ks(.70,gr(p.xy*3.3+7.))*.35); }
      else if(id<1.5){ c=mix(R(110.,22.,78.),R(255.,112.,120.),smoothstep(.12,.95,b)); float s=abs(fract(b*4.-uT*.9)-.5); c=mix(c,R(255.,196.,150.),(1.-ks(.10,s))*.55*smoothstep(.15,.6,b)); c=mix(c,R(255.,236.,150.),uP*.6); isl=.2; duz=.35; }
      else if(id<2.5){ c=mix(R(255.,236.,156.),R(250.,184.,72.),ks(.56,gn)*.6); isl=1.; }
      else if(id<3.5){ vec2 q=p.xy-vec2(0.,-40.); c=mix(R(255.,214.,96.),R(246.,170.,58.),ks(.60,gn)*.6); c=mix(c,R(255.,240.,170.),(1.-ks(.55,length((q-vec2(0.,-.52))/vec2(1.3,.8))))*.35); if(p.z>0.) yuz(c,isl,q-vec2(0.,.05),.30,uK,uG); }
      else if(id<4.5){ c=R(250.,240.,250.); }
      else if(id<5.5){ c=mix(R(255.,96.,120.),R(214.,52.,110.),ks(.5,gn)*.6); isl=1.; }
      else if(id<9.5){ c=mix(R(116.,92.,196.),R(82.,60.,158.),ks(.55,gn)*.7); isl=.5; }
      else { c=notaR(floor(a*4.)); isl=.9; duz=.25; }` });
    const { g, K } = kemikli(sakla('trompetG' + YAP.trompet.anahtar(v), () => trGeo(v, Y)), Y, m, 7), a1 = new Yay(230, 10), a2 = new Yay(230, 8), go = new Yay(180, 9); let o = trOlcu(v), st = -1, kirp = 2, f = 0, sis = 0, ne = 0;
    const diz = t => { const n = Math.sin(t * 2 + f) * .012, e1 = kis(a1.x, -.25, .3), e2 = kis(a2.x, -.3, .4), h = kis(go.x, -.2, .3) + sis * .20; K[1].scale.set(1 + e1 + n, 1 - e1 * .5, 1 + e1 + n); K[2].scale.set(1 + e2 - n, 1 + e2 * .4, 1 + e2 - n); K[3].position.set(o.O[0], o.O[1] + Math.sin(t * 1.6 + f) * .02, .12); K[3].scale.set(1 + h + n, 1 + h * .55 - n, 1 + h * .5); K[3].rotation.z = Math.sin(t * 1.2 + f) * .025 + Math.sin(t * 38) * .03 * sis; for (let i = 0; i < 3; i++) { const q = sis > .05 ? .5 + .5 * Math.sin(t * 26 + i * 2.1) : ne > 0 ? .5 + .5 * Math.sin(t * 13 + i * 2.1) : 0, k = K[4 + i], x = (i - 1) * .56 * K[3].scale.x; k.position.set(o.O[0] + x, K[3].position.y + (i === 1 ? 1.42 : 1.28) * K[3].scale.y - q * .20, .07); } notaDiz(K, 7, st, o.X, o.Y, o.c[0], o.c[1], 1.05); };
    return { grup: g, kemik: K, sifirla(v1) { const v = tam(v1); o = trOlcu(v); g.position.set(v.x || 0, v.y || 0, 0); yone(K[1].quaternion, o.m[0], o.m[1], EG); yone(K[2].quaternion, o.c[0], o.c[1], EG); K[1].position.set(0, 0, 0); K[2].position.set(o.X, o.Y, 0); a1.x = a1.v = a2.x = a2.v = go.x = go.v = sis = ne = 0; st = -1; f = (v.x || 0) * .6; u.uK.value = 1; u.uG.value = u.uP.value = 0; diz(0); },
      vur(e) { const q = e && e.ne; if (q === 'yut') { a1.v = 5; u.uP.value = .5; } else if (q === 'ufle') { a2.v = 8; go.v = -4; st = 0; ne = 1.6; u.uP.value = 1; } else a1.v = 2; },
      guncelle(dt, t, d) { u.uT.value = t; const i = d && d.durum ? 1 : 0; sis = MV.yak(sis, i, i ? 12 : 22, dt); ne = Math.max(0, ne - dt); if (st >= 0) { st += dt; if (st > 1.55) st = -1; } kirp -= dt; if (kirp < -.13) kirp = 2.4 + (t * 5.7 % 1) * 2.2; u.uK.value = MV.yak(u.uK.value, kirp < 0 && !i ? 0 : 1 + .1 * sis, 26, dt); u.uG.value = MV.yak(u.uG.value, ne > 0 ? 1 : i ? .45 : 0, 16, dt); u.uP.value = Math.max(0, u.uP.value - dt * 1.8); a1.git(dt); a2.git(dt); go.git(dt); diz(t); } };
  };
  YAP.trompet.anahtar = v => [v.gir, v.a, v.r, v.x2 - v.x, v.y2 - v.y, v.y, v.yer].join();
})();
