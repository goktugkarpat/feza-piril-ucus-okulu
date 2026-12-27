/* Mucit atölyesi düzeneklerinin görünüşü: disli (gülen pirinç çark) ve bant (yürüyen bant). Yalnız görünüş; fizik duz19.js'te. Sahibi: bolum19.
   Çark: dönen gövde + dönmeyen yüzlü göbek + ayak. Bant: tek ağ, yüzeyi gölgelendiricide yürür; makaralar ayrı döner. Aynı id = aynı bağ rengi (düğme, kapı, çark, bant). */
(function () {
  'use strict';
  if (!MV.duzenek) return;
  const { YAP, sakla, M, ID, birles, kutu, cisim, yildizGeo, RENK, renkNo } = MV.duzenek, AZ = !MV.pc, PI = Math.PI, IKI = PI * 2, RAD = PI / 180, DIS = .34;
  const kis = (x, a, b) => x < a ? a : x > b ? b : x, C = h => new THREE.Color(h), NOTR = ['#2f8f9d', '#1d6377', '#bdeef0'];
  const torna = (N, k = 32) => new THREE.LatheGeometry(N.map(p => new THREE.Vector2(Math.max(p[0], 1e-4), p[1])), k);
  const egri = (N, n) => new THREE.SplineCurve(N.map(p => new THREE.Vector2(p[0], p[1]))).getPoints(n).map(p => [p.x, p.y]);
  const top = (r, a = 14, b = 10) => new THREE.SphereGeometry(r, a, b);
  function Yay(k, s) { this.x = 0; this.v = 0; this.k = k; this.s = s; }
  Yay.prototype.git = function (dt) { let n = Math.ceil(dt / .008); const h = dt / (n || 1); while (n-- > 0) { this.v += (-this.k * this.x - this.s * this.v) * h; this.x += this.v * h; } return this.x; };
  const BAS = `
  const vec3 MUR=vec3(.0242,.0075,.0513);
  float dol(float d){ return 1.-ks(0.,d); }
  vec3 pirinc(vec3 p,float gn){ vec3 c=mix(R(255.,205.,104.),R(232.,158.,62.),ks(.56,gn)*.62); return mix(c,R(255.,228.,146.),ks(.70,gr(p.xy*1.3+7.))*.5); }
  vec3 celik(vec3 p,float gn,vec3 a,vec3 b){ return mix(a,b,ks(.56,gn)*.55); }
  vec3 goz(vec2 q,vec2 bk,float k,vec3 kapak){
    vec3 c=mix(vec3(1.),R(206.,222.,250.),smoothstep(.15,1.,q.y)*.7); vec2 i=(q-bk)/vec2(.64,.70); float l=length(i);
    c=mix(c,R(16.,70.,96.),1.-ks(1.,l)); c=mix(c,mix(R(96.,226.,214.),R(22.,120.,150.),smoothstep(-.7,.6,i.y)),1.-ks(.86,l)); c=mix(c,MUR,1.-ks(.56,l));
    c=mix(c,vec3(1.),1.-ks(.34,length(i-vec2(-.32,.40)))); c=mix(c,vec3(1.),1.-ks(.16,length(i-vec2(.36,-.40))));
    float s=(k*2.2-1.1)-q.y-(1.-k)*q.x*q.x*.35; c=mix(kapak,c,ks(0.,s)); c=mix(c,MUR,(1.-ks(.09,abs(s)))*step(k,.97)); return c; }
  `;

  /* ---------- ÇARK ---------- */
  function carkGeo(r, kol, kolF) {
    const n = Math.max(6, 2 * Math.round(r * 2)), s = new THREE.Shape(), ic = r - DIS, e = .07, P = [], koy = (a, x, y) => P.push(new THREE.Vector2(Math.cos(a) * x - Math.sin(a) * y, Math.sin(a) * x + Math.cos(a) * y));
    for (let i = 0; i < n; i++) { const a = i / n * IKI, g = Math.asin(.40 / ic); koy(a, ic * Math.cos(g) - e, -.50 + e); koy(a, ic + .10, -.40 + e); koy(a, r + DIS - .10, -.34 + e); koy(a, r + DIS - e, -.22 + e); koy(a, r + DIS - e, .22 - e); koy(a, r + DIS - .10, .34 - e); koy(a, ic + .10, .40 - e); koy(a, ic * Math.cos(g) - e, .50 - e); const b0 = a + g + .07, b1 = a + IKI / n - g - .07; for (let j = 0; j <= 3; j++) { const b = b0 + (b1 - b0) * j / 3; P.push(new THREE.Vector2(Math.cos(b) * (ic - e), Math.sin(b) * (ic - e))); } }
    s.setFromPoints(P);
    const np = r < 1.8 ? 4 : r < 2.6 ? 5 : 6, r0 = Math.max(.72, r * .44) + .06, r1 = ic - .42; if (r1 - r0 > .3) for (let i = 0; i < np; i++) { // pencereler: köşesi yuvarlak dilimler
      const a = (i + .5) / np * IKI, H = [], d0 = PI / np - .20 / r0, d1 = PI / np - .20 / r1, k = Math.min(.16, (r1 - r0) * .3), N = AZ ? 5 : 8, nok = (q, ro) => H.push(new THREE.Vector2(Math.cos(a + q) * ro, Math.sin(a + q) * ro));
      for (let j = 0; j <= N; j++) nok(-d1 + k / r1 + (2 * d1 - 2 * k / r1) * j / N, r1); nok(d1, r1 - k); nok(d0, r0 + k); for (let j = 0; j <= N; j++) nok(d0 - k / r0 - (2 * d0 - 2 * k / r0) * j / N, r0); nok(-d0, r0 + k); nok(-d1, r1 - k); s.holes.push(new THREE.Path(H)); }
    const g = new THREE.ExtrudeGeometry(s, { depth: .86, bevelEnabled: true, bevelThickness: .08, bevelSize: e, bevelSegments: AZ ? 1 : 3, curveSegments: 4 }); g.translate(0, 0, -.43); const L = [[0, new THREE.BufferGeometry().copy(g).toNonIndexed()]];
    const np2 = np * 2; for (let i = 0; i < np2; i++) { const a = i / np2 * IKI; L.push([1, top(.115, 12, 8), M(Math.cos(a) * (ic - .20), Math.sin(a) * (ic - .20), .50, 0, 0, 0, 1, 1, .6)]); }
    if (kol) { const K = M(0, 0, .02, 0, 0, kolF * RAD); L.push([2, kutu(kol - .5, .56, 1.12, .16), K.clone().multiply(M((kol - .5) / 2 + .02, 0, 0))], [3, kutu(1.15, .72, 1.24, .30), K.clone().multiply(M(kol - .55, 0, 0))], [1, yildizGeo(.30, .12), K.clone().multiply(M(kol - .55, 0, .66, 0, 0, -PI / 2))]); for (const x of [.35, .6]) L.push([1, top(.10, 12, 8), K.clone().multiply(M(kol * x, 0, .58, 0, 0, 0, 1, 1, .6))]); }
    return birles(L);
  }
  const gobekGeo = R0 => birles([[0, torna(egri([[.001, -.14], [.88, -.13], [1, -.02], [.97, .08], [.86, .15], [.001, .20]], 18).map(p => [p[0] * R0, p[1]]), AZ ? 32 : 46), M(0, 0, .56, PI / 2)]]);
  /* ayak: göbekten yere inen iki döküm bacak (çarpışmaz, arkada durur) */
  function ayakGeo(H, en) { const e = Math.min(en, H * .30), b = Math.hypot(e, H), a = Math.atan2(e, H), L = []; for (const s of [-1, 1]) L.push([0, kutu(.30, b, .30, .11), M(s * e / 2, -H / 2, -.95, 0, 0, s * a)], [1, kutu(.95, .30, .80, .12), M(s * e, -H + .15, -.92)]); if (H > 3) L.push([0, kutu(e * 1.1, .20, .20, .08), M(0, -H * .56, -.93)]); if (H > 7) L.push([0, kutu(e * .62, .20, .20, .08), M(0, -H * .32, -.93)]); L.push([1, new THREE.CylinderGeometry(.24, .24, .8, 18), M(0, 0, -.72, PI / 2)]); return birles(L); }
  const ayakMal = () => sakla('at19AyM', () => MV.boya({ isl: .35, bas: BAS, desen: `${ID} float gn=gr(p.xy*2.1+p.z*1.7);
    if(id<.5){ c=celik(p,gn,R(92.,158.,172.),R(66.,124.,146.)); c=mix(c,c*1.18,ks(.80,gr(p.xy*1.1+3.))*.5); } else { c=pirinc(p,gn)*.94; isl=.6; }` }));
  const CR = v => v.id === undefined && v.renk === undefined ? NOTR : RENK[renkNo(v)];
  YAP.disli = v0 => {
    const r = v0.r || 2, kol = v0.kol || 0, kolF = (v0.kolA === undefined ? 90 : v0.kolA) - (v0.a0 === undefined ? 90 : v0.a0), y0 = Math.max(.6, v0.y || 0), R0 = Math.max(.72, r * .44), u = { uA: { value: C('#fff') }, uB: { value: C('#fff') }, uR: { value: new THREE.Vector4(r, r - DIS, R0, kol) }, uP: { value: 0 } }, f = { uA: u.uA, uB: u.uB, uK: { value: 1 }, uY: { value: new THREE.Vector2() }, uM: { value: 0 }, uQ: { value: R0 } };
    const m = MV.boya({ isl: .75, u, bas: BAS, desen: `${ID} float gn=gr(p.xy*2.1+p.z*1.7), r=length(p.xy); c=pirinc(p,gn);
      if(id<.5){ if(abs(vNo.z)>.6){ float ic=uR.y;                                                       // ön yüz: mine halka, oyuk çizgiler, parlak diş uçları
          float h=max(uR.z+.10-r,r-(uR.z+.26)); c=mix(c,R(168.,96.,44.),dol(h-.035)); c=mix(c,mix(uA,uB,ks(.55,gn)*.5),dol(h));
          c=mix(c,R(178.,104.,46.),(1.-ks(.022,abs(r-(ic-.40))))*.75); c=mix(c,R(255.,240.,178.),(1.-ks(.020,abs(r-(ic-.45))))*.7);
          c=mix(c,R(178.,104.,46.),(1.-ks(.020,abs(r-(ic+.02))))*.55); c=mix(c,R(255.,232.,150.),ks(uR.x-.02,r)*.75); c=mix(c,R(255.,246.,196.),uP*.35);
        } else { c=mix(c,R(206.,126.,52.),.45); c=mix(c,R(255.,226.,140.),ks(uR.x+.18,r)*.6); isl=.5; } }
      else if(id<1.5){ c=mix(R(255.,214.,96.),R(255.,244.,176.),ks(.5,b)); isl=1.; }
      else if(id<2.5){ c=celik(p,gn,uA,uB); isl=.55; }
      else { c=mix(R(255.,248.,232.),R(240.,220.,204.),ks(.55,gn)*.6); float s=abs(fract(b*3.)-.5); c=mix(c,uA,1.-ks(.12,s)); isl=.5; }` });
    const mg = MV.boya({ isl: .8, u: f, bas: BAS, desen: `vec2 q=p.xy/uQ; float gn=gr(p.xy*2.4), l=length(q); c=mix(R(255.,222.,132.),R(246.,182.,84.),ks(.56,gn)*.5);
      c=mix(c,mix(uA,uB,ks(.55,gn)*.4),ks(.84,l)); c=mix(c,R(160.,88.,44.),(1.-ks(.020,abs(l-.84)))*.8);
      if(l<.84){ isl=.35; float yn=min(length((q-vec2(-.56,-.17))/vec2(.15,.10)),length((q-vec2(.56,-.17))/vec2(.15,.10))); c=mix(c,R(255.,128.,112.),(1.-smoothstep(.5,1.1,yn))*.75);
        for(int i=0;i<2;i++){ float s=i==0?-1.:1.; vec2 e=(q-vec2(s*.31,.14))/vec2(.235,.285); float d=length(e); c=mix(c,MUR,1.-ks(1.13,d)); if(d<1.02) c=mix(c,goz(e,uY,uK,R(246.,182.,84.)),1.-ks(1.,d)); }
        float a0=abs(q.x)/.27, us=-.30+.07*a0*a0, al=us-(.10+.22*uM)*sqrt(max(0.,1.-a0*a0)); float d=max(max(q.y-us,al-q.y),abs(q.x)-.27); c=mix(c,MUR,dol(d-.035)); vec3 ag=mix(R(255.,120.,140.),R(120.,24.,70.),ks(-.42,q.y)); c=mix(c,ag,dol(d)); }` });
    const g = new THREE.Group(), don = cisim(sakla('cark' + [r, kol, kolF], () => carkGeo(r, kol, kolF)), m, 7), gb = cisim(sakla('gobek' + R0.toFixed(2), () => gobekGeo(R0)), mg, 6), ay = cisim(sakla('cayak' + [y0, r], () => ayakGeo(y0, r * .62)), ayakMal(), 6);
    g.add(ay, don, gb); if (kol) gb.position.z = .16; const y = new Yay(190, 9); let kirp = 2, son = 0, hz = 0, faz = 0, sev = 0;
    return { grup: g, sifirla(v) { g.position.set(v.x || 0, v.y || 0, 0); const c = CR(v); u.uA.value.set(c[0]); u.uB.value.set(c[1]); don.rotation.z = (v.a0 === undefined ? 90 : v.a0) * RAD; y.x = y.v = 0; faz = (v.x || 0) * 1.7; kirp = 1.5 + faz % 2; hz = sev = 0; f.uM.value = 0; u.uP.value = 0; },
      vur(e) { y.v += 2.4; sev = 1.6; },
      guncelle(dt, t, o) { if (o && typeof o.a === 'number') { don.rotation.z = o.a * RAD; hz = MV.yak(hz, o.hz || 0, 10, dt); } const h = Math.abs(hz) > 5 ? 1 : 0, k = kis(y.git(dt), -.12, .12), q = Math.sin(t * 2.1 + faz) * .008; don.scale.set(1 + k, 1 + k, 1); gb.scale.set(1 - k - q, 1 + k + q, 1); gb.rotation.z = Math.sin(t * 1.3 + faz) * .05 + kis(hz / 1400, -.12, .12); sev = Math.max(0, sev - dt);
        kirp -= dt; if (kirp < -.13) kirp = 2 + (t * 3.7 % 1) * 2.4; f.uK.value = MV.yak(f.uK.value, kirp < 0 ? 0 : 1, 26, dt); f.uM.value = MV.yak(f.uM.value, h || sev ? 1 : .15, 8, dt); u.uP.value = MV.yak(u.uP.value, h, 6, dt); const w = h ? -hz * RAD * .0 + t * 5 : 0, bx = h ? Math.cos(w) * .16 * Math.sign(-hz) : -.16 + .10 * Math.sin(t * .7 + faz), by = h ? Math.sin(w) * .14 : .02; f.uY.value.set(MV.yak(f.uY.value.x, bx, 9, dt), MV.yak(f.uY.value.y, by, 9, dt)); } };
  };
  YAP.disli.anahtar = v => [v.r, v.kol, v.kolA, v.a0, v.y].join();

  /* ---------- YÜRÜYEN BANT ---------- */
  const ZB = 1.36; // derinlik
  function bantGeo(w, h, H, a) {
    const r = h / 2, x = w / 2 - r, L = [], hal = (ri, k) => { const s = new THREE.Shape(); s.moveTo(-x, -ri); s.lineTo(x, -ri); s.absarc(x, 0, ri, -PI / 2, PI / 2, false); s.lineTo(-x, ri); s.absarc(-x, 0, ri, PI / 2, PI * 1.5, false); return s; }, ek = (s, d, z, b) => new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: !!b, bevelThickness: b, bevelSize: b, bevelSegments: AZ ? 1 : 2, curveSegments: AZ ? 10 : 16 }).toNonIndexed().translate(0, 0, z);
    L.push([0, ek(hal(r - .04), ZB - .08, -ZB / 2 + .04, .04)], [1, ek(hal(r - .20), .12, ZB / 2 - .02, .03)]);
    const n = Math.max(2, Math.round((w - h) / 2.4)); for (let i = 0; i <= n; i++) L.push([2, top(.075, 10, 8), M(-x + 2 * x * i / n, 0, ZB / 2 + .16, 0, 0, 0, 1, 1, .6)]);
    if (H > .5) { const N = w > 6.5 ? 3 : 2; for (let i = 0; i < N; i++) { const X = (-1 + 2 * i / (N - 1)) * (w / 2 - 1.1), Hh = H + Math.sin(a) * X; L.push([3, kutu(.32, Hh, .32, .11), M(X * Math.cos(a), Math.sin(a) * X - Hh / 2 - .1, -.92, 0, 0, 0).premultiply(M(0, 0, 0, 0, 0, -a))], [2, kutu(.90, .28, .80, .11), M(0, 0, 0, 0, 0, -a).multiply(M(X * Math.cos(a), -H + .14, -.92))]); } }
    return birles(L);
  }
  YAP.bant = v0 => {
    const w = v0.w || 6, h = v0.h || .8, H = v0.y || 0, a = (v0.a || 0) * RAD, u = { uA: { value: C('#fff') }, uB: { value: C('#fff') }, uC: { value: C('#fff') }, uS: { value: 0 }, uV: { value: 0 }, uP: { value: 0 }, uO: { value: new THREE.Vector2(w / 2 - h / 2, h / 2) } };
    const m = MV.boya({ isl: .5, u, bas: BAS, desen: `${ID} float gn=gr(p.xy*2.1+p.z*1.7);
      if(id<.5){ float X=clamp(p.x,-uO.x,uO.x), e=p.x-X, s; vec2 d=vec2(e,p.y); float t=atan(d.y,d.x), yy=1.5708*uO.y; if(abs(p.x)<uO.x) s=p.y>0.?-p.x:p.x+2.*uO.x+2.*yy; else s=p.x>0.?-uO.x-(1.5708-t)*uO.y:uO.x+(t>0.?t-1.5708:t+4.7124)*uO.y; // kapalı yol boyunca uzaklık (sola artar)
        float q=(s+uS)/.62, l=abs(fract(q)-.5); c=mix(R(64.,84.,124.),R(46.,60.,100.),ks(.55,gn)*.6); c=mix(c,R(118.,146.,186.),(1.-ks(.15,l))*.85); isl=.35;
        if(abs(vNo.z)>.6){ c=mix(R(74.,96.,138.),R(150.,178.,212.),1.-ks(.17,l)); } }
      else if(id<1.5){ c=mix(uA,uB,ks(.56,gn)*.45); isl=.5; if(vNo.z>.6){ float y=p.y/(uO.y-.18), x=p.x-uV*uS*0., yon=uV; float d;                      // ön levha: yön okları (yönü belli değilse yuvarlak ışıklar)
          float q=(p.x+uS)/.78; if(abs(yon)<.5){ q=p.x/.78; d=length(vec2((fract(q)-.5)*.78,p.y))-.085; } else { vec2 z=vec2((fract(q)-.5)*.78*yon,p.y); d=abs(z.x+abs(z.y)*.95-.09)-.055; d=max(d,abs(z.y)-.145); }
          d=max(d,abs(p.x)-uO.x+.12); c=mix(c,uB*.75,dol(d-.035)); c=mix(c,mix(uC,R(255.,248.,180.),uP),dol(d)); duz=dol(d)*uP*.8; } }
      else if(id<2.5){ c=pirinc(p,gn); isl=.8; }
      else { c=celik(p,gn,R(92.,158.,172.),R(66.,124.,146.)); isl=.35; }` });
    const g = new THREE.Group(), o1 = cisim(sakla('bantG' + [w, h, H, a], () => bantGeo(w, h, H, a)), m, 7); g.add(o1); const y = new Yay(260, 12); let k = 0, ikiYon = null, yon = 1;
    return { grup: g, sifirla(v) { g.position.set(v.x || 0, v.y || 0, 0); g.rotation.z = (v.a || 0) * RAD; const c = CR(v); u.uA.value.set(c[0]); u.uB.value.set(c[1]); u.uC.value.set(c[2]); y.x = y.v = 0; k = 0; ikiYon = null; yon = (v.hiz === undefined ? 5 : v.hiz) < 0 ? -1 : 1; u.uS.value = 0; u.uP.value = 0; u.uV.value = yon; },
      vur(e) { y.v += e && e.ne === 'dur' ? .5 : 1.1; },
      guncelle(dt, t, o, D) { if (o) { if (ikiYon === null) ikiYon = o.v.id !== undefined && !!(D && D.duz && D.duz.some(e => e.t === 'disli' && e.v.id === o.v.id)); k = o.k || 0; u.uS.value = -(o.yol || 0); u.uV.value = Math.abs(k) > .03 ? (k * yon > 0 ? 1 : -1) : ikiYon ? 0 : yon; } u.uP.value = MV.yak(u.uP.value, Math.abs(k) > .1 ? 1 : 0, 8, dt); y.git(dt); o1.position.y = kis(y.x, -.06, .06) + (Math.abs(k) > .1 ? Math.sin(t * 34) * .010 : 0); } };
  };
  YAP.bant.anahtar = v => [v.w, v.h, v.y, v.a].join();
  Object.assign(MV.duzenek.OLCU, { disli: { r: 2, a0: 90 }, bant: { w: 6, h: .8, hiz: 5 } });
})();
