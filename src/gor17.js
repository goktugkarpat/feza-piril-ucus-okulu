/* Sonbahar ormanı düzeneklerinin görünüşü: `kutuk` (içi boş dev kütük; içinden geçen Pırıl'ın ışığı kabuğun çatlaklarından kayar) ve `palamut` (güler yüzlü meşe; gıdıklanınca iri palamutlarını döker). Yalnız görünüş; fizik duz17.js. Sahibi: bolum17.
   Her düzenek TEK ağdır (boya + çizgi = 2 çağrı); meşenin tacı, palamutları ve uçuşan yaprakları birer kemiktir. */
(function () {
  'use strict';
  const Q = MV.duzenek; if (!Q || !MV.kutukYolu) return; const { YAP, cisim, sakla, M, ID, birles } = Q, AZ = !MV.pc, PI = Math.PI, IKI = PI * 2, RAD = PI / 180, kis = MV.kis;
  if (Q.OLCU) { Q.OLCU.kutuk = { r: 1.35, a: 180, a2: 0 }; Q.OLCU.palamut = { n: 3, w: 4.6, yon: 1 }; }
  const torna = (N, k = 24) => new THREE.LatheGeometry(N.map(p => new THREE.Vector2(Math.max(p[0], 1e-4), p[1])), k), top = (r, a = 14, b = 10) => new THREE.SphereGeometry(r, a, b);
  const egri = (N, n) => new THREE.SplineCurve(N.map(p => new THREE.Vector2(p[0], p[1]))).getPoints(n).map(p => [p.x, p.y]);
  function Yay(k, s) { this.x = 0; this.v = 0; this.k = k; this.s = s; } Yay.prototype.git = function (dt) { let n = Math.ceil(dt / .008); const h = dt / (n || 1); while (n-- > 0) { this.v += (-this.k * this.x - this.s * this.v) * h; this.x += this.v * h; } return this.x; };
  function izgara(nu, nv, f, ters) { // f(u,v) → [x,y,z,uvx,uvy]; dikişte dikme düzeltilir
    const P = [], T = [], I = []; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const q = f(i / nu, j / nv); P.push(q[0], q[1], q[2]); T.push(q[3], q[4]); } for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; if (ters) I.push(a, a + 1, b, b, a + 1, b + 1); else I.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2)); g.setIndex(I); g.computeVertexNormals();
    const n = g.attributes.normal; for (let i = 0; i <= nu; i++) { const a = i * (nv + 1), b = a + nv; if (Math.hypot(P[a * 3] - P[b * 3], P[a * 3 + 1] - P[b * 3 + 1], P[a * 3 + 2] - P[b * 3 + 2]) > 1e-4) continue; const x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b), l = Math.hypot(x, y, z) || 1; n.setXYZ(a, x / l, y / l, z / l); n.setXYZ(b, x / l, y / l, z / l); } return g;
  }
  /* meşe yaprağı: yuvarlak lobları olan, ortası hafif kabarık; boyu 1 */
  const yaprakGeo = () => { const s = new THREE.Shape(), n = AZ ? 22 : 34, w = t => .30 * Math.pow(Math.sin(PI * Math.min(1, t * .97 + .03)), .62) * (1 + .27 * Math.cos(t * IKI * 3 + .5)); for (let i = 0; i <= n; i++) { const t = i / n; i ? s.lineTo(w(t), t - .5) : s.moveTo(w(0), -.5); } for (let i = n; i >= 0; i--) { const t = i / n; s.lineTo(-w(t), t - .5); } s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: .02, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 2 }); const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { u.setXY(i, kis(p.getX(i) + .5, 0, 1), p.getY(i) + .5); p.setZ(i, p.getZ(i) + .10 * Math.cos(p.getX(i) * 4) - .22 * p.getY(i) * p.getY(i)); } g.computeVertexNormals(); return g; };
  const mantarcik = (L, x, y, z, k, rz, no) => { const m = M(x, y, z, 0, 0, rz, k), c = (g, id) => L.push([id, g, m.clone()]); c(torna(egri([[.001, -.1], [.10, -.1], [.075, .10], [.09, .24], [.001, .25]], 10), 12), 5); c(torna(egri([[.08, .20], [.25, .19], [.29, .24], [.22, .37], [.10, .43], [.001, .44]], 14), 20), no); };
  const BOYA = `${ID}
    float gn=gr(p.xy*2.1+p.z*1.7);
    if(id<.5){ /* kabuk: boyuna yarıklar, üstte altın yosun */
      float w=gr(vec2(b*.75,a*5.))*1.5+gr(vec2(b*2.1,a*9.))*.4, y=a*13.+w, l=abs(fract(y)-.5), kal=.085*ks(.30,gr(vec2(b*.9+floor(y)*5.3,floor(y)*1.7)));
      c=mix(R(176.,112.,72.),R(140.,80.,58.),ks(.52,gr(vec2(b*1.1,a*12.)))*.75); c=mix(c,R(208.,144.,90.),ks(.68,gr(vec2(b*.8+4.,a*15.)))*.7);
      float yar=(1.-smoothstep(kal,kal+.05,l))*step(.001,kal); c=mix(c,R(84.,40.,48.),yar*.85);
      float yo=vNo.y+.34*gr(p.xy*2.6)-.17; c=mix(c,R(168.,150.,44.),ks(.70,yo)); c=mix(c,R(226.,196.,72.),ks(.90,yo)*ks(.45,gr(p.xy*6.))*.8);
      float is=exp(-pow((b-uI)*.95,2.))*uG; c=mix(c,R(255.,214.,96.),is*.55); c=mix(c,R(255.,250.,190.),is*yar); duz=max(duz,is*.8); isl=.10; }
    else if(id<1.5){ /* kesik yüz: yaş halkaları */
      float h=b*3.3+gr(vec2(a*6.,b*2.))*.35; c=mix(R(255.,226.,170.),R(238.,178.,112.),ks(.5,fract(h))*.8); float ca=abs(fract(a*9.+.2)-.5); c=mix(c,R(188.,112.,72.),(1.-ks(.03+.03*b,ca))*step(.35,b)*.7); c=mix(c,R(255.,222.,120.),uA*.45); isl=.25; }
    else if(id<2.5){ /* içi: ağızda sıcak bal, derinde koyu */
      float d=clamp(b,0.,1.), dal=gr(vec2(a*9.,d*3.)); c=mix(R(222.,134.,66.),R(92.,40.,52.),smoothstep(.0,.55,d+.18*dal)); c=mix(c,R(46.,20.,44.),smoothstep(.5,1.,d)); float ha=abs(fract(d*3.-uT*.35)-.5); c=mix(c,R(255.,196.,96.),(1.-ks(.05,ha))*(1.-d)*.55*uD); c=mix(c,R(255.,226.,120.),uA*(1.-d*.4)); duz=.75; isl=0.; }
    else if(id<3.5){ c=mix(R(236.,96.,48.),R(255.,160.,58.),ks(.5,b+.25*gn)); c=mix(c,R(170.,50.,44.),(1.-ks(.035,abs(a-.5)))*.75); isl=.35; }
    else if(id<4.5){ c=mix(R(255.,176.,46.),R(255.,220.,92.),ks(.5,b+.25*gn)); c=mix(c,R(208.,110.,34.),(1.-ks(.035,abs(a-.5)))*.75); isl=.35; }
    else if(id<5.5){ c=R(255.,240.,212.); isl=.2; }
    else if(id<6.5){ c=mix(R(238.,82.,60.),R(255.,244.,224.),ks(.62,sin(a*31.4)*sin(b*13.+1.))*step(.35,b)); isl=.8; }
    else if(id<7.5){ /* meşe tacı: üst üste binen yuvarlak yapraklar */
      vec2 q=vec2(p.x*1.02+p.z*.7,p.y*1.18); vec3 k0=mix(R(196.,44.,58.),R(236.,84.,52.),ks(.44,gr(q*.55+3.))); k0=mix(k0,R(255.,142.,60.),ks(.60,gr(q*.7+vec2(p.y*.5,9.))+.22*vNo.y)); c=k0;
      for(int i=0;i<2;i++){ vec2 s=q*(1.9-.3*float(i))+float(i)*vec2(.5,.37); s.x+=.5*mod(floor(s.y),2.); vec2 e=fract(s)-.5; float dn=length(e*vec2(1.,1.15)-vec2(0.,.12)); float cz=(1.-ks(.045,abs(dn-.40)))*step(e.y,.10); c=mix(c,k0*vec3(.62,.42,.55),cz*.80*ks(.20,gr(q*.9+float(i)*7.))); }
      c=mix(c,c*1.18+vec3(.05,.03,0.),ks(.62,gr(q*2.3+5.))*.6); isl=0.; }
    else if(id<8.5){ /* palamut gövdesi */ c=mix(R(236.,150.,58.),R(196.,96.,42.),ks(.55,gr(vec2(a*16.,b*1.2)))*.6); c=mix(c,R(255.,206.,110.),1.-ks(.24,b)); isl=1.; }
    else if(id<9.5){ /* palamut şapkası: pullar */ vec2 s=vec2(a*16.,b*5.); s.x+=.5*mod(floor(s.y),2.); vec2 e=fract(s)-.5; float dn=length(e-vec2(0.,.15)); c=mix(R(150.,92.,62.),R(118.,64.,54.),ks(.44,dn)); c=mix(c,R(196.,136.,84.),(1.-ks(.20,dn))*.7); isl=.2; }
    else if(id<10.5){ /* göz */ vec2 e=(vec2(a,b)-.5)*2.; float r=length(e); c=vec3(1.); float ir=length(e-uB*vec2(.10,.08)-vec2(0.,-.04)); c=mix(c,R(132.,66.,34.),1.-ks(.80,ir)); c=mix(c,R(232.,146.,54.),(1.-ks(.62,length(e-vec2(.02,-.32))))*(1.-ks(.72,ir))); c=mix(c,R(34.,14.,34.),1.-ks(.46,ir)); c=mix(c,vec3(1.),1.-ks(.25,length(e-vec2(-.26,.32)))); c=mix(c,vec3(1.),1.-ks(.12,length(e-vec2(.26,-.26))));
      float kap=1.-uK*2.3; c=mix(c,R(176.,104.,68.),ks(0.,e.y-kap-.25*e.x*e.x)); float gul=abs(e.y+.15-.55*(1.-e.x*e.x)*1.); c=mix(c,mix(R(176.,104.,68.),R(60.,24.,40.),1.-ks(.12,gul)),step(.92,uK)); duz=1.; isl=0.; }
    else if(id<11.5){ c=R(255.,132.,112.); isl=.1; }
    else { c=R(96.,34.,48.); c=mix(c,R(255.,120.,120.),1.-ks(.34,b)); duz=1.; isl=0.; }`;
  const degisken = () => ({ uI: { value: -99 }, uG: { value: 0 }, uA: { value: 0 }, uT: { value: 0 }, uD: { value: 1 }, uB: { value: new THREE.Vector2() }, uK: { value: 0 } });

  /* ---------- KÜTÜK ---------- */
  const RG = MV.rasgele, uz200 = g => { const A = g.attributes.uv.array; for (let i = 1; i < A.length; i += 2) A[i] += 200; return g; }; // ayaklar geçen ışıkla parlamasın
  function kutukGeo(v) {
    const { P, boy } = MV.kutukYolu(v), r = v.r, L = [], n = P.length - 1, EG = Math.min(2.6, boy * .3), zk = v.z || 0, C = P.map((p, i) => { const s = boy * i / n, a = Math.max(0, 1 - s / EG), b = Math.max(0, 1 - (boy - s) / EG), orta = MV.yum(0, 3.2, Math.min(s, boy - s)); return new THREE.Vector3(p[0] - v.x, p[1] - v.y, -.95 + zk * orta + 1.35 * (a * a + b * b)); });
    /* çatı: her noktada teğet, yan (ekran düzlemi) ve ön yönü; ağızlar bize dönük */
    const F = C.map((c, i) => { const T = C[Math.min(n, i + 1)].clone().sub(C[Math.max(0, i - 1)]).normalize(), B = new THREE.Vector3(0, 0, -1), N = new THREE.Vector3().crossVectors(B, T).normalize(); B.crossVectors(T, N).normalize(); return { N, B, T }; });
    const at = s => { const q = kis(s / boy, 0, 1) * n, i = Math.min(n - 1, Math.floor(q)), f = q - i; return { c: C[i].clone().lerp(C[i + 1], f), N: F[i].N.clone().lerp(F[i + 1].N, f).normalize(), B: F[i].B.clone().lerp(F[i + 1].B, f).normalize(), T: F[i].T.clone().lerp(F[i + 1].T, f).normalize() }; };
    const rs = RG(97 + Math.round(v.x * 13)), f1 = rs() * 6, f2 = rs() * 6, yari = (s, q) => { const u = Math.min(s, boy - s); return r * (.93 + .11 * Math.exp(-u * 1.7) + .035 * Math.sin(q * 3 + s * .5 + f1) + .025 * Math.sin(q * 7 + f2 + s * .9) * (1 - Math.exp(-u * 3))); };
    const nok = (s, q, R, uz = 0) => { const K = at(s), c = Math.cos(q), d = Math.sin(q); return [K.c.x + (K.B.x * c + K.N.x * d) * R + K.T.x * uz, K.c.y + (K.B.y * c + K.N.y * d) * R + K.T.y * uz, K.c.z + (K.B.z * c + K.N.z * d) * R + K.T.z * uz]; };
    const nu = Math.round(boy * (AZ ? 2.6 : 4)), nv = AZ ? 26 : 40; L.push([0, izgara(nu, nv, (u, w) => { const s = u * boy, q = w * IKI; return [...nok(s, q, yari(s, q)), w, s]; }, false)]);
    for (const uc of [0, 1]) { const s0 = uc ? boy : 0, yon = uc ? 1 : -1; // kesik yüz: dolgun, dışa kabarık halka; sonra içeri giden koyu tünel
      L.push([1, izgara(6, nv, (u, w) => { const q = w * IKI, R0 = yari(s0, q), k = R0 * (1 - .215 * u); return [...nok(s0, q, k, yon * .13 * Math.sin(u * PI)), w, u]; }, !uc)]);
      const D = Math.min(1.9, boy * .3); L.push([2, izgara(7, nv, (u, w) => { const q = w * IKI, s = uc ? boy - u * D : u * D; return [...nok(s, q, yari(s0, q) * .785 * (1 - .10 * u)), w, u]; }, !uc)], [2, izgara(1, nv, (u, w) => { const q = w * IKI, s = uc ? boy - D : D; return [...nok(s, q, yari(s0, q) * .71 * (1 - u)), w, 1]; }, !uc)]); }
    /* süsler: yaprak, mantar, budak ve yere basan çatal ayaklar */
    const ust = (s, q, R = 1) => { const p = nok(s, q, yari(s, q) * R), K = at(s), c = Math.cos(q), d = Math.sin(q); return { p, rz: Math.atan2(K.N.y * d + K.B.y * c, K.N.x * d + K.B.x * c) - PI / 2 }; }; const isa = at(boy / 2).N.y > 0 ? 1 : -1, SU = [];
    for (let s = 1.5, i = 0; s < boy - (v.temiz || 1.4); s += 1.5 + rs() * .9, i++) { const yk = at(s).N.y; if (Math.abs(yk) < .45) continue; const e = ust(s, isa * (PI / 2 + .55 + rs() * .3), 1); SU.push(e); const j = i % 3; if (j === 1) { const g = ust(s, isa * (PI / 2 + .25), .97); mantarcik(L, g.p[0], g.p[1], g.p[2], 1.15, g.rz, 6); mantarcik(L, g.p[0] + .33, g.p[1] - .02, g.p[2] + .1, .72, g.rz - .2, 6); } else L.push([j ? 4 : 3, sakla('gyap', yaprakGeo).clone(), M(e.p[0], e.p[1] + .02, e.p[2] + .10, -.5, .2, 1.1 + rs() * 1.2 * (i % 2 ? 1 : -1), .80)]); }
    { const s = boy * .5 + .6, K = at(s), q = isa * (PI / 2 - .1), a = nok(s, q, r * .8), b = nok(s, q, r * 1.42); if (Math.abs(K.N.y) > .5 && !v.sade) { const d = new THREE.CylinderGeometry(.19, .30, r * .75, 12, 2); d.attributes.uv.array.forEach((_, i, A) => { if (i % 2) A[i] += 200; }); L.push([0, d, M((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, 0, 0, Math.atan2(b[1] - a[1], b[0] - a[0]) - PI / 2)], [1, top(.185, 12, 8), M(b[0], b[1], b[2], 0, 0, 0, 1, .5, 1)]); } }
    for (const f of boy > 11 ? [.2, .8] : [.24, .78]) { const K = at(boy * f), y = K.c.y + v.y - r * .8; if (y < 1.1 || v.ayak === false) continue; const h = y, d = torna(egri([[.001, 0], [.52, 0], [.40, .10], [.27, h * .3], [.23, h * .7], [.27, h], [.001, h]], 16), 16), z = K.c.z - .35; d.attributes.uv.array.forEach((_, i, A) => { if (i % 2) A[i] = A[i] * h + 200; }); L.push([0, d, M(K.c.x, -v.y, z)]); for (const s of [-1, 1]) L.push([0, uz200(new THREE.CylinderGeometry(.13, .2, r * .8, 10)), M(K.c.x + s * .42, y - v.y - .22, z + .1, 0, 0, -s * .75)]); }
    return birles(L);
  }
  const kAd = v => [v.x, v.y, v.a, v.x2, v.y2, v.a2, v.r, v.kiv, v.z, v.ayak, v.temiz].join();
  YAP.kutuk = v => {
    const u = degisken(), m = MV.boya({ isl: .2, u, desen: BOYA, cift: false }), g = new THREE.Group(), ic = cisim(kutukGeo(v), m, 7), boy = MV.kutukYolu(v).boy, y = new Yay(170, 9); g.add(ic); let par = 0;
    return { grup: g, sifirla(v) { g.position.set(v.x, v.y, 0); y.x = y.v = 0; u.uG.value = u.uA.value = 0; }, vur(e) { y.v = e && e.ne === 'gir' ? -1.5 : 1.9; par = 1; },
      guncelle(dt, t, o) { u.uT.value = t; const icte = o && o.durum === 1; u.uI.value = icte ? o.ic * boy : u.uI.value; u.uG.value = MV.yak(u.uG.value, icte ? 1 : 0, icte ? 26 : 5, dt); par = Math.max(0, par - dt * 1.7); u.uA.value = par * par * .85; y.git(dt); const k = kis(y.x, -.05, .05); ic.scale.set(1 + k * .5, 1 - k * .5, 1); } };
  }; YAP.kutuk.anahtar = kAd;

  /* ---------- MEŞE + PALAMUTLAR ---------- */
  const NY = 12;
  function kemikGeo(L, Y) { const S = [], g = birles(L.map(([id, q, m, k = 0]) => { const t = Y[k], n = q.attributes.position.count; for (let i = 0; i < n; i++) S.push(k, 0, 0, 0); const T = M(t[0], t[1], t[2]); return [id, q, m ? T.multiply(m) : T]; })), W = new Float32Array(S.length); for (let i = 0; i < W.length; i += 4) W[i] = 1; g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(S, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(W, 4)); return g; }
  function boruGeo(N, r, n, k) { const e = new THREE.CatmullRomCurve3(N.map(p => new THREE.Vector3(...p))), F = e.computeFrenetFrames(n), l = e.getLength(); return izgara(n, k, (u, w) => { const i = Math.round(u * n), c = e.getPointAt(u), q = w * IKI, R = r(u, q), a = Math.cos(q) * R, b = Math.sin(q) * R; return [c.x + F.normals[i].x * a + F.binormals[i].x * b, c.y + F.normals[i].y * a + F.binormals[i].y * b, c.z + F.normals[i].z * a + F.binormals[i].z * b, w, u * l]; }, true); }
  function tacGeo(T, k) { // topların yumuşak birleşimi: tek pofuduk gövde, kenarı yaprak yaprak
    const en = AZ ? 54 : 84, boy = AZ ? 30 : 46, g = new THREE.SphereGeometry(1, en, boy), p = g.attributes.position, w = new THREE.Vector3(), OR = T.reduce((a, q) => [a[0] + q[0] / T.length, a[1] + q[1] / T.length], [0, 0]), sd = (x, y, z) => { let d = 9; for (const [a, b, c, r] of T) { const e = Math.hypot(x - a, y - b, z - c) - r, h = Math.max(k - Math.abs(d - e), 0) / k; d = Math.min(d, e) - h * h * k * .25; } return d; };
    for (let i = 0; i < p.count; i++) { w.fromBufferAttribute(p, i).normalize(); w.x *= 1.9; w.normalize(); let son = .3; for (let s = 0; s < 6; s += .06) if (sd(OR[0] + w.x * s, OR[1] + w.y * s, w.z * s) < 0) son = s; const X = OR[0] + w.x * son, Y = OR[1] + w.y * son, Z = w.z * son, c = .07 * Math.sin(X * 5.2 + Z * 3) * Math.sin(Y * 5.6 + Z * 2); p.setXYZ(i, X + w.x * c, Y + w.y * c, Z + w.z * c); } g.computeVertexNormals();
    const n = g.attributes.normal; for (let j = 0; j <= boy; j++) { const a = j * (en + 1), b = a + en, x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b), l = Math.hypot(x, y, z) || 1; n.setXYZ(a, x / l, y / l, z / l); n.setXYZ(b, x / l, y / l, z / l); } return g;
  }
  const yuzY = v => v.yuz || Math.min(v.y * .56, 3.6);
  function meseGeo(v, Y, G) {
    const L = [], gx = G, h = v.y, s = v.yon, w = v.w, yy = yuzY(v);
    L.push([0, boruGeo([[gx + s * .04, -.05, -.1], [gx - s * .03, h * .33, -.1], [gx + s * .05, h * .7, -.1], [gx, h + 1.0, -.15]], (u, q) => .54 * (1 + .75 * Math.pow(Math.max(0, 1 - u * 6), 2) * (1 + .3 * Math.sin(q * 5)) + .04 * Math.sin(q * 6 + u * 5)) * (1 - .12 * u), AZ ? 22 : 34, AZ ? 18 : 28)]);
    L.push([0, boruGeo([[gx, h - .75, -.15], [gx - s * .7, h - .12, -.1], [-s * .3, h + .06, -.05], [-s * (w / 2 - .5), h - .02, -.05], [-s * (w / 2), h + .10, 0]], (u, q) => (.40 - .20 * u) * (1 + .05 * Math.sin(q * 5 + u * 9)), AZ ? 20 : 32, AZ ? 12 : 18)]);
    /* yüz: iri parlak gözler, yanaklar, gülen ağız */
    const goz = x => { const g = top(1, 22, 16), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) * .5 + .5, p.getY(i) * .5 + .5); L.push([10, g, M(gx + x, yy, .36, 0, x * .5, 0,   .28, .35, .15)]); }; goz(-.29); goz(.29);
    for (const x of [-.45, .45]) L.push([11, top(1, 12, 8), M(gx + x, yy - .44, .27, 0, x, 0, .15, .10, .07)]);
    { const g = izgara(6, 14, (u, w) => { const x = (w - .5) * 2, ust = -.02 - .10 * x * x * -1, alt = ust - .30 * Math.sqrt(Math.max(0, 1 - x * x)); return [gx + x * .24, yy - .46 + ust + (alt - ust) * u, .475 - .10 * x * x, w, 1 - u]; }, false); L.push([12, g]); }
    /* taç (kemik 1, kökü dalın ortası) */
    const T = [], nt = Math.max(3, Math.round((w + 1.6) / 1.35)); for (let i = 0; i < nt; i++) { const f = i / (nt - 1) * 2 - 1; T.push([f * (w / 2 - .05) + s * .25, .78 + .28 * Math.cos(f * 1.5) + (i % 2) * .10, (i % 2 ? .22 : -.10), .80 + .16 * (i % 2)]); } T.push([s * .15 - w * .17, 1.85, -.1, .86], [s * .15 + w * .17, 1.70, .1, .94]);
    L.push([7, tacGeo(T, .26), null, 1]); const ys = sakla('gyap', yaprakGeo); for (let i = 0; i < 7; i++) { const f = i / 6 * 2 - 1; L.push([i % 2 ? 4 : 3, ys.clone(), M(f * (w / 2 + .1) + s * .2, .16 + .10 * (i % 3), .55 + .12 * (i % 2), -.25, 0, PI + f * .6 + (i % 2 ? .35 : -.3), .72), 1]); }
    /* palamutlar: gövde ucu aşağı, şapkası üstte */
    for (let i = 0; i < v.n; i++) { const k = 2 + i; L.push([8, torna(egri([[.001, -.74], [.05, -.70], [.24, -.58], [.47, -.26], [.55, .06], [.52, .24], [.001, .26]], 22), AZ ? 20 : 30), null, k], [9, torna(egri([[.44, .12], [.62, .14], [.665, .23], [.60, .40], [.42, .55], [.20, .625], [.001, .64]], 18), AZ ? 20 : 30), null, k], [0, new THREE.CylinderGeometry(.055, .085, .34, 8), M(.03, .76, 0, 0, 0, -.15), k]); }
    for (let i = 0; i < NY; i++) L.push([i % 2 ? 4 : 3, ys.clone(), null, 2 + v.n + i]); return kemikGeo(L, Y);
  }
  YAP.palamut = v => {
    const gX = v.yon * (v.w / 2 + .35), Y = [[0, 0, 0], [0, 40, 0]]; for (let i = 0; i < v.n + NY; i++) Y.push([-14 - i * 2, 0, 0]);
    const u = degisken(), geo = sakla('meseG' + YAP.palamut.anahtar(v), () => { const q = meseGeo(v, Y, gX); if (AZ) MV.hiz.cisim(q, { oran: .6, sinir: 2e-6 }); return q; }), g = new THREE.Group(), K = Y.map(() => new THREE.Bone()), sk = new THREE.Skeleton(K, Y.map(t => new THREE.Matrix4().makeTranslation(-t[0], -t[1], -t[2]))), I = new THREE.Matrix4(); K.forEach(k => g.add(k));
    [[geo, MV.boya({ isl: .2, u, desen: BOYA })], [MV.sadeGeo(geo, .5), MV.konturP(7)]].forEach(([q, m]) => { const a = new THREE.SkinnedMesh(q, m); a.bind(sk, I); a.frustumCulled = false; g.add(a); });
    const rs = RG(313), YA = Array.from({ length: NY }, (_, i) => ({ x: (i / (NY - 1) - .5) * (v.w + .8), y: .4 + rs() * 1.6, f: rs() * 6, h: 1.3 + rs() * .9, s: rs() * .35 })), tac = new Yay(60, 3.4), dal = new Yay(120, 5); let X = 0, Yy = 0, st = -1, gz = 0, gul = 0, faz = 0;
    return { grup: g, kemik: K, sifirla(v) { X = v.x; Yy = v.y; faz = X * .7; g.position.set(X, 0, 0); tac.x = tac.v = dal.x = dal.v = 0; st = -1; gul = 0; u.uK.value = 0; K.forEach((k, i) => { if (i > 1 + v.n) k.scale.setScalar(1e-4); }); }, vur(e) { if (e && e.ne === 'sars') { tac.v = 2.6; dal.v = 1.6; st = 0; gul = 1.9; } else { tac.v += .5; dal.v += .5; } },
      guncelle(dt, t, o) {
        tac.git(dt); dal.git(dt); const sl = Math.sin(t * 1.25 + faz), a = kis(tac.x, -.3, .3); K[1].position.set(a * .7, Yy + kis(dal.x, -.2, .2) * .5, .05); K[1].rotation.z = -a * .22 + sl * .010; K[1].scale.set(1 + sl * .008, 1 - sl * .008 + kis(dal.x, -.15, .15) * .35, 1);
        for (let i = 0; i < v.n; i++) { const k = K[2 + i], q = o && o.top && o.top[i]; if (!q) continue; if (!q.var) { k.scale.setScalar(1e-4); continue; } k.scale.setScalar(1); if (!q.dustu) { const w = Math.sin(t * 1.6 + i * 1.3 + faz) * .07 + (st >= 0 ? Math.sin(t * 34 + i) * .16 : 0), b = .85; k.position.set(q.ax - X + Math.sin(w) * b, q.ay + b - Math.cos(w) * b, .12); k.rotation.z = w; } else { k.position.set(q.g.x - X, q.g.y, .12); k.rotation.z = q.g.a; } }
        for (let i = 0; i < NY; i++) { const k = K[2 + v.n + i], q = YA[i], s = st - q.s; if (st < 0 || s < 0) { k.scale.setScalar(1e-4); continue; } const y = Yy + q.y - s * q.h; k.position.set(q.x + Math.sin(s * 2.6 + q.f) * .7, y, .9 + .3 * Math.sin(q.f)); k.rotation.set(Math.sin(s * 3 + q.f) * .8, Math.cos(s * 2.3 + q.f) * .8, s * 1.4 + q.f); k.scale.setScalar(Math.max(1e-4, .62 * Math.min(1, s / .15) * kis((y - .1) / .7, 0, 1))); }
        if (st >= 0) st += dt; gul = Math.max(0, gul - dt); gz -= dt; if (gz < -.16) gz = 2.6 + Math.abs(Math.sin(t * 7.3)) * 2.4; u.uK.value = gul > 0 ? 1 : gz < 0 ? Math.sin(-gz / .16 * PI) * .9 : 0; const P = MV.ucucuYer; if (P) { const dx = P.x - X - gX, dy = P.y - yuzY(v), l = Math.hypot(dx, dy) || 1; u.uB.value.set(dx / l, dy / l); } else u.uB.value.set(-1, .1);
      } };
  }; YAP.palamut.anahtar = v => [v.y, v.n, v.w, v.yon, v.yuz].join();
})();
