/* Çiftlik düzeneklerinin görünüşü: degirmen (gülen ayçiçeği göbekli, bez kanatlı yel değirmeni) ve makara (iki hasır sepetli saman vinci). Yalnız görünüş; fizik duz13.js'te. Sahibi: bolum13.
   Her düzenek TEK kemikli ağdır (boya + çizgi = 2 çağrı). */
(function () {
  'use strict';
  if (!MV.duzenek) return;
  const { YAP, sakla, M, ID, birles, kutu } = MV.duzenek, AZ = !MV.pc, PI = Math.PI, IKI = PI * 2, RAD = PI / 180, N = (c, a) => AZ ? a : c;
  const kis = (x, a, b) => x < a ? a : x > b ? b : x;
  const torna = (L, k = 28) => new THREE.LatheGeometry(L.map(p => new THREE.Vector2(Math.max(p[0], 1e-4), p[1])), k);
  const egri = (L, n) => new THREE.SplineCurve(L.map(p => new THREE.Vector2(p[0], p[1]))).getPoints(n).map(p => [p.x, p.y]);
  const boru = (P, r, n = 18, k = 8) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map(p => new THREE.Vector3(...p))), n, r, k);
  const top = (r, a = 14, b = 10) => new THREE.SphereGeometry(r, a, b);
  function Yay(k, s) { this.x = 0; this.v = 0; this.k = k; this.s = s; }
  Yay.prototype.git = function (dt) { let n = Math.ceil(dt / .008); const h = dt / (n || 1); while (n-- > 0) { this.v += (-this.k * this.x - this.s * this.v) * h; this.x += this.v * h; } return this.x; };
  /* L: [no, geometri, matris, kemik] · Y: kemiklerin bağlama yeri */
  function kemikGeo(L, Y) {
    const S = [], g = birles(L.map(([id, q, m, k = 0]) => { const t = Y[k], n = q.attributes.position.count; for (let i = 0; i < n; i++) S.push(k, 0, 0, 0); const T = M(t[0], t[1], t[2]); return [id, q, m ? T.multiply(m) : T]; }));
    const W = new Float32Array(S.length); for (let i = 0; i < W.length; i += 4) W[i] = 1; g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(S, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(W, 4)); return g;
  }
  function kemikli(geo, Y, mal, kalin) {
    if (AZ) MV.hiz.cisim(geo, { oran: .6, sinir: 2e-6 });
    const g = new THREE.Group(), K = Y.map(() => new THREE.Bone()), sk = new THREE.Skeleton(K, Y.map(t => new THREE.Matrix4().makeTranslation(-t[0], -t[1], -t[2]))), I = new THREE.Matrix4(); K.forEach(k => g.add(k));
    [[geo, mal], [MV.sadeGeo(geo, .5), MV.konturP(kalin)]].forEach(([q, m]) => { const a = new THREE.SkinnedMesh(q, m); a.bind(sk, I); a.frustumCulled = false; g.add(a); }); return { g, K };
  }
  const BAS = `
  const vec3 MUR=vec3(.0242,.0075,.0513);
  vec3 ahs(vec2 q,vec3 a,vec3 b){ float n=gr(vec2(q.x*.8,q.y*5.)), m=gr(vec2(q.x*.6+9.,q.y*2.)); vec3 c=mix(a,b,ks(.52,n)*.55); c=mix(c,a*1.10,ks(.70,m)*.45); float y=q.y*4.+m*2., l=abs(fract(y)-.5), k=.045*ks(.4,gr(vec2(q.x*1.2+floor(y)*7.,floor(y)))); return mix(c,b*.55,(1.-smoothstep(k,k+.05,l))*step(.001,k)*.75); }
  float kalp(vec2 p){ p.x=abs(p.x); p.y+=.12; if(p.y+p.x>1.) return length(p-vec2(.25,.75))-.3536; return sqrt(min(dot(p-vec2(0.,1.),p-vec2(0.,1.)),dot(p-.5*max(p.x+p.y,0.),p-.5*max(p.x+p.y,0.))))*sign(p.x-p.y); }
  float dol(float d){ return 1.-ks(0.,d); }
  `;

  /* ---------- YEL DEĞİRMENİ ---------- kemik: 0 kule, 1 çark, 2 yüz, 3–6 kanat ucu kurdeleleri */
  const ZK = -2.0, KX = .45, XR = 60, XF = 90;
  /* bez kanat: rüzgârla dolmuş yastık; boyu göbekten uca, eni ±e */
  function bezGeo(x0, x1, e) {
    const nu = N(16, 10), nv = N(8, 6), P = [], T = [], I = [], yuz = s => { const b = P.length / 3; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const u = i / nu, v = j / nv, q = Math.pow(Math.sin(u * PI), .5) * Math.pow(Math.sin(v * PI), .5), r = 1 - .05 * Math.sin(u * PI); P.push(x0 + (x1 - x0) * u, (v * 2 - 1) * e * r, .10 + (s > 0 ? .07 + .30 * q : -.05)); T.push(u, v); }
      for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = b + i * (nv + 1) + j, c = a + nv + 1; if (s > 0) I.push(a, c, a + 1, a + 1, c, c + 1); else I.push(a, a + 1, c, a + 1, c + 1, c); } };
    yuz(1); yuz(-1); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
  }
  function degGeo(v, Y) {
    const r = v.r, H = Math.max(1.5, v.y), L = [], b = kis(r * .30, .9, 1.45), a = b * 1.55, ty = r * .24, W = N(36, 24);
    // kule: aşağı doğru genişleyen boyalı ahşap gövde, taş etek, balkon, kırmızı külah
    L.push([0, torna(egri([[a, -H + .9], [a * .90, -H + H * .35], [b * 1.08, -H * .25], [b, ty]], 14), W), M(KX, 0, ZK, 0, 0, 0, 1, 1, .62)]);
    L.push([1, torna(egri([[.001, -H], [a * 1.14, -H], [a * 1.17, -H + .3], [a * 1.12, -H + .85], [a * 1.0, -H + .98], [.001, -H + 1]], 18), W), M(KX, 0, ZK, 0, 0, 0, 1, 1, .64)]);
    L.push([2, torna(egri([[.001, ty - .02], [b * 1.20, ty - .02], [b * 1.28, ty + .10], [b * 1.12, ty + .34], [b * .92, ty + b * .75], [b * .52, ty + b * 1.22], [.001, ty + b * 1.42]], 22), W), M(KX, 0, ZK, 0, 0, 0, 1, 1, .66)], [3, top(.20, 14, 10), M(KX, ty + b * 1.46, ZK)]);
    L.push([3, new THREE.CylinderGeometry(.30, .36, 1.5, 18), M(KX * .4, 0, ZK + 1.0, PI / 2)]);
    // çark: iki yandan çıtalı dört kanat
    for (let i = 0; i < 4; i++) { const A = M(0, 0, 0, 0, 0, i * PI / 2), ek = (id, g, m) => L.push([id, g, A.clone().multiply(m || M()), 1]), x0 = r * .27, x1 = r - .12, e = .56;
      ek(4, kutu(r - .1, .20, .20, .08, .01, 4), M(r / 2 + .02, 0, -.10)); for (const s of [-1, 1]) ek(4, kutu(x1 - x0 + .14, .12, .16, .05, 0, 3), M((x0 + x1) / 2, s * e, .02)); for (const x of [x0, x1]) ek(4, kutu(.14, e * 2 + .14, .18, .05, 0, 3), M(x, 0, .04));
      const g = bezGeo(x0 + .04, x1 - .04, e - .03); ek(i % 2 ? 6 : 5, g);
      ek(3, top(.17, 12, 9), M(r + .02, 0, 0));
      // uç kurdelesi: çarkın gittiği yönün gerisinde
      const k = 3 + i, d = v.yon > 0 ? 1 : -1; L.push([i % 2 ? 8 : 7, boru([[0, 0, 0], [.10, d * .35, .05], [-.06, d * .72, 0], [.08, d * 1.10, .04]], .085, N(18, 12), 6), M(0, 0, 0, 0, 0, 0, 1, 1, .45), k]); }
    // ayçiçeği göbek: yapraklar döner, yüz düz durur
    const R0 = kis(r * .235, .72, 1.02); for (let i = 0; i < 12; i++) { const q = i / 12 * IKI; L.push([9, top(.5, N(12, 9), N(9, 7)), M(Math.cos(q) * R0 * 1.02, Math.sin(q) * R0 * 1.02, .30, 0, 0, q, .70 * R0, .44 * R0, .30), 1]); }
    L.push([10, torna(egri([[.001, -.16], [R0 * .80, -.14], [R0 * .86, 0], [R0 * .78, .16], [R0 * .45, .27], [.001, .30]], 16), N(40, 28)), M(0, 0, .46, PI / 2), 2]);
    return kemikGeo(L, Y);
  }
  YAP.degirmen = v0 => {
    const v = Object.assign({ r: 3.6, yon: 1 }, v0), r = v.r, Y = [[0, 0, 0], [XR, 0, 0], [XF, 0, 0], [100, 0, 0], [104, 0, 0], [108, 0, 0], [112, 0, 0]], R0 = kis(r * .235, .72, 1.02), H = Math.max(1.5, v.y), b = kis(r * .30, .9, 1.45);
    const u = { uK: { value: 1 }, uB: { value: new THREE.Vector2(0, 0) }, uM: { value: 0 }, uH: { value: H }, uR: { value: R0 }, uW: { value: b } };
    const m = MV.boya({ isl: .4, u, bas: BAS, desen: `${ID}
      float gn=gr(p.xy*1.6+p.z*1.3); vec3 kr=R(255.,244.,220.), kz=R(240.,84.,84.), kk=R(196.,48.,74.), alt=R(255.,206.,82.);
      if(id<.5){ float l=p.x/uW, k=abs(fract(l*2.6+.5)-.5); c=mix(kr,R(246.,222.,190.),ks(.54,gn)*.8); c=mix(c,R(226.,186.,156.),(1.-ks(.045,k))*.75); isl=.12;
        vec2 q=vec2(p.x-${KX.toFixed(2)},p.y+uH-2.15); float kd=max(abs(q.x)-.62,max(-q.y-1.3,length(vec2(q.x,max(q.y,0.)))-.62)); if(uH>4.4&&p.z>${(ZK).toFixed(1)}){ c=mix(c,R(255.,252.,240.),dol(kd-.16)); c=mix(c,MUR,dol(abs(kd-.16)-.022)); c=mix(c,ahs(q.yx+vec2(0.,q.x),R(86.,176.,196.),R(52.,128.,168.)),dol(kd)); c=mix(c,MUR,dol(abs(kd)-.022)); c=mix(c,R(255.,226.,120.),dol(kalp((q-vec2(0.,-.02))/.26)*.26)); c=mix(c,alt,dol(length(q-vec2(.40,-.45))-.07)); } }
      else if(id<1.5){ vec2 q=vec2(a*13.,(p.y+uH)*2.2); q.x+=.5*mod(floor(q.y),2.); vec2 f=fract(q)-.5; float t=max(abs(f.x)*.95,abs(f.y))-.42; float h=gr(floor(q)*3.7+.5); c=mix(R(190.,178.,210.),R(150.,138.,182.),h); c=mix(c,R(104.,90.,142.),ks(0.,t)*.8); isl=.12; }
      else if(id<2.5){ float y=(p.y-${(r * .24).toFixed(3)})/uW*4.2, s=floor(y), x=a*16.+.5*mod(s,2.), f=fract(x)-.5, w=fract(y); float d=w-.18-.62*sqrt(max(0.,1.-f*f*4.)); c=mix(kz,kk,ks(.5,gr(vec2(floor(x)*3.1,s*5.7)))*.6); c=mix(c,kk*.72,(1.-ks(.07,abs(d)))*.8); if(y<.35) c=mix(alt,R(236.,158.,52.),ks(.55,gn)); isl=.4; }
      else if(id<3.5){ c=mix(R(255.,220.,112.),R(238.,160.,56.),ks(.56,gr(p.xy*2.3+p.z))*.7); isl=.9; }
      else if(id<4.5){ vec2 q=p.xy-vec2(${XR}.,0.); c=ahs(abs(q.x)>abs(q.y)?q:q.yx,R(232.,164.,92.),R(176.,106.,58.)); isl=.25; }
      else if(id<6.5){ vec3 k=id<5.5?R(255.,104.,96.):R(255.,196.,64.), d=id<5.5?R(222.,62.,86.):R(244.,150.,44.); float s=abs(fract(a*3.5)-.5)*2.; c=mix(k,d,ks(.58,gr(vec2(a*5.,b*2.)))*.55); c=mix(c,R(255.,248.,228.),1.-ks(.36,s)); c=mix(c,d*.8,(1.-ks(.035,abs(s-.36)))*.6);
        { float e=min(min(a,1.-a)*4.,min(b,1.-b)); c=mix(c,R(255.,248.,228.),(1.-ks(.012,abs(e-.11)))*step(.5,fract((a*4.+b)*5.))*.9); } c*=mix(1.,.86,ks(.42,abs(b-.5))); isl=.25; }
      else if(id<8.5){ c=id<7.5?R(86.,190.,236.):R(126.,212.,96.); c=mix(c,c*.8,ks(.5,fract(b*2.))); isl=.5; }
      else if(id<9.5){ vec2 q=p.xy-vec2(${XR}.,0.); float l=length(q)/uR; c=mix(R(255.,150.,34.),R(255.,214.,62.),smoothstep(.78,1.2,l)); float t=atan(q.y,q.x)*1.90986; c=mix(c,R(240.,140.,30.),(1.-ks(.045,abs(fract(t+.5)-.5)))*(1.-ks(1.22,l))*.7); isl=.35; }
      else { vec2 q=(p.xy-vec2(${XF}.,0.))/uR; float l=length(q); c=mix(R(255.,226.,128.),R(255.,200.,88.),smoothstep(-.1,.8,-q.y)); c=mix(c,R(206.,122.,48.),ks(.75,l)*.85); isl=.25;
        if(p.z>.2){ vec2 e=(vec2(abs(q.x)-.33,q.y-.14))/vec2(.235,.315); float sx=sign(q.x), d=length(e); c=mix(c,R(255.,142.,126.),(1.-ks(.14,length((vec2(abs(q.x)-.58,q.y+.26))*vec2(.85,1.1))))*.8);
          if(uK>.15){ vec2 e1=vec2(e.x,e.y/max(uK,.2)); d=length(e1); c=mix(c,MUR,1.-ks(1.15,d)); vec3 g=mix(vec3(1.),R(206.,222.,250.),smoothstep(.2,1.,e1.y)*.7); vec2 i=(vec2(e1.x*sx,e1.y)-uB)/vec2(.66,.70); float t=length(i); g=mix(g,R(40.,72.,40.),1.-ks(1.,t)); g=mix(g,mix(R(120.,220.,110.),R(34.,140.,96.),smoothstep(-.7,.6,i.y)),1.-ks(.86,t)); g=mix(g,MUR,1.-ks(.56,t)); g=mix(g,vec3(1.),1.-ks(.34,length(i-vec2(-.34,.42)))); g=mix(g,vec3(1.),1.-ks(.15,length(i-vec2(.36,-.42)))); c=mix(c,g,1.-ks(1.,d)); }
          else c=mix(c,MUR,(1.-ks(.16,abs(e.y+.1-.35*e.x*e.x)))*(1.-ks(1.,abs(e.x))));
          vec2 g=vec2(q.x,q.y+.27); float us=.55*g.x*g.x, al=us-(.10+.15*uM)*sqrt(max(0.,1.-g.x*g.x/.0576)), dd=max(max(g.y-us,al-g.y),abs(g.x)-.24); c=mix(c,MUR,dol(dd-.030)); c=mix(c,mix(R(255.,122.,138.),R(150.,34.,70.),ks(-.10,g.y)),dol(dd)); } }` });
    const { g, K } = kemikli(sakla('degG' + YAP.degirmen.anahtar(v), () => degGeo(v, Y)), Y, m, 7), esn = new Yay(170, 9), kur = new Yay(60, 3.2); let a0 = 0, once = null, hiz = 0, kirp = 2, faz = 0, guler = 0, yon = 1, bx = 0, by = 0;
    const diz = (a, t) => { K[1].rotation.z = a; K[1].position.z = -.35; const e = kis(esn.x, -.14, .14); K[1].scale.set(1 + e, 1 + e, 1); K[2].position.set(0, .03 * Math.sin(t * 2.1 + faz), -.33); K[2].scale.set(1 + e * 1.4, 1 - e, 1); K[2].rotation.z = Math.sin(t * 1.3 + faz) * .05 + kis(hiz * .10, -.16, .16);
      for (let i = 0; i < 4; i++) { const q = a + i * PI / 2, k = K[3 + i], s = Math.min(1, Math.abs(hiz) * 1.1), ucu = yon * PI / 2; k.position.set(Math.cos(q) * r, Math.sin(q) * r, -.36); const asili = (yon > 0 ? PI : 0) , akan = q; let d = akan - asili; d = Math.atan2(Math.sin(d), Math.cos(d)); k.rotation.z = asili + d * s + kur.x * .5 + Math.sin(t * (2.2 + s * 7) + i * 1.7) * (.10 + .10 * s); } };
    return { grup: g, kemik: K, sifirla(v) { g.position.set(v.x || 0, v.y || 0, 0); g.rotation.z = 0; yon = v.yon || 1; a0 = (v.a0 === undefined ? 20 : v.a0) * RAD; once = null; hiz = 0; esn.x = esn.v = kur.x = kur.v = 0; faz = (v.x || 0) * .7; guler = 0; diz(a0, 0); },
      vur(e) { esn.v = e && e.piril ? 2.6 : 1.1; if (e && e.piril) { guler = 1.6; kirp = 1.5; } },
      guncelle(dt, t, o, D) {
        const a = (o && typeof o.a === 'number' ? o.a : a0 / RAD) * RAD, w = once === null || dt <= 0 ? 0 : (a - once) / dt; once = a; if (Math.abs(w) < 8) { const h0 = hiz; hiz = MV.yak(hiz, w, 8, dt); kur.v += (h0 - hiz) * .8; } esn.git(dt); kur.git(dt);
        const dur = 1 - Math.min(1, Math.abs(hiz) * 4), f = (t * .55 + faz) % 1, n = f < .55 ? MV.yum(0, .55, f) : 1 - MV.yum(.55, .8, f); // beklerken döneceği yöne doğru hafifçe kıpırdar
        diz(a - yon * n * .055 * dur, t); guler = Math.max(0, guler - dt); u.uM.value = MV.yak(u.uM.value, guler > 0 ? 1 : Math.abs(hiz) > .1 ? .55 : .15, 10, dt);
        kirp -= dt; if (kirp < -.14) kirp = 2.1 + (t * 5.7 % 1) * 2.3; u.uK.value = MV.yak(u.uK.value, kirp < 0 ? 0 : 1, 28, dt); const c = D && D.ucan && D.ucan.g; let X = -.22, Z = .02; if (c) { const dx = c.x - g.position.x, dy = c.y - g.position.y, l = Math.hypot(dx, dy) || 1; X = dx / l * .34; Z = dy / l * .26; } bx = MV.yak(bx, X, 9, dt); by = MV.yak(by, Z, 9, dt); u.uB.value.set(bx, by); } };
  };
  YAP.degirmen.anahtar = v => [v.r, v.y, (v.yon || 1) > 0 ? 1 : 0].join();

  /* ---------- MAKARA ---------- kemik: 0 direk+kiriş, 1 büyük çark, 2–3 uç makaraları, 4 A sepeti, 5 B sepeti, 6–9 sepet ipleri (birim boy, aşağı) */
  const ZM = -1.35, UC = .42, SX = 60, SXB = 80;
  function sepetGeo(w) { // hasır tekne: ağzı açık, dibi yuvarlatılmış; y: tabanın ortası 0
    const L = [], e = w / 2, d = .80, kes = (x, s) => Math.sign(x) * Math.pow(Math.abs(x), s), nu = N(12, 9), nv = N(52, 36);
    const kab = (dis) => { const P = [], T = [], I = [], pr = dis ? [[0, -.26], [.80, -.26], [.93, -.20], [.985, -.02], [1.0, .30], [1.03, .62]] : [[1.0, .62], [.93, .30], [.90, .20], [0, .17]], Q = egri(pr, nu); Q.forEach(([k, y], i) => { for (let j = 0; j <= nv; j++) { const a = j / nv * IKI; P.push(kes(Math.cos(a), .42) * e * k, y, -kes(Math.sin(a), .5) * d * k); T.push(j / nv, i / nu); } }); for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, c = a + nv + 1; I.push(a, a + 1, c, a + 1, c + 1, c); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2)); g.setIndex(I); g.computeVertexNormals(); return g; };
    L.push([4, kab(true)], [5, kab(false)]); const P = []; for (let j = 0; j < 40; j++) { const a = j / 40 * IKI; P.push(new THREE.Vector3(kes(Math.cos(a), .42) * e * 1.03, .63, -kes(Math.sin(a), .5) * d * 1.03)); } L.push([6, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P, true), N(90, 56), .115, 8, true)]);
    for (const s of [-1, 1]) L.push([7, new THREE.TorusGeometry(.19, .07, 8, 18), M(s * (e - .12), .74, -.55, 0, 0, 0)]); return L;
  }
  function makGeo(v, Y) {
    const H = Math.max(2, v.y), h = v.ara / 2, L = [], boy = v.ara + 1.7;
    L.push([0, kutu(.62, H + .5, .56, .15, .03), M(0, -H / 2 + .15, ZM - .1)], [1, kutu(boy, .50, .50, .16, .02), M(0, 0, ZM + .1)], [2, kutu(.86, .30, .74, .10), M(0, -.42, ZM - .02)]);
    const ds = Math.min(1.9, h * .62); for (const s of [-1, 1]) { L.push([1, kutu(ds * 1.45, .28, .28, .10, .02), M(s * ds * .52, -ds * .52 - .1, ZM, 0, 0, s * PI / 4)], [2, kutu(.30, .60, .62, .09), M(s * (boy / 2 - .06), 0, ZM + .1)]); }
    for (let i = 0; i < 5; i++) { const a = i / 5 * IKI; L.push([3, kutu(.52, .36, .42, .15), M(Math.cos(a) * .46, -H + .12, ZM - .1 + Math.sin(a) * .40, 0, a, 0)]); }
    // minik kırmızı çatı ve horoz yerine yıldızlı rüzgâr gülü: çiftlik vinci olduğu uzaktan anlaşılsın
    for (const s of [-1, 1]) L.push([8, kutu(1.75, .22, .95, .09), M(s * .70 + .12, 1.52, ZM, 0, 0, -s * .55)]); L.push([2, top(.15, 12, 9), M(.12, 2.06, ZM + .1)]);
    const cark = (R, k, x) => { L.push([9, torna(egri([[.001, -.17], [R * .92, -.17], [R, -.15], [R * .86, -.05], [R * .86, .05], [R, .15], [R * .92, .17], [.001, .17]], 26), N(36, 24)), M(0, 0, 0, PI / 2), k], [2, top(R * .24, 14, 10), M(0, 0, .17, 0, 0, 0, 1, 1, .6), k]); }; cark(.78, 1); cark(UC, 2); cark(UC, 3);
    // kiriş boyunca duran ip
    L.push([10, boru([[-h, UC, 0], [-h * .5, .62, 0], [0, .80, 0], [h * .5, .62, 0], [h, UC, 0]], .075, 26, 7), M(0, 0, ZM + .62)]);
    for (let k = 4; k < 6; k++) for (const [id, g, m] of sepetGeo(k > 4 ? v.wb || v.w : v.w)) L.push([id, g, m, k]);
    for (let k = 6; k < 10; k++) L.push([11, new THREE.CylinderGeometry(.07, .07, 1, 8, 1), M(0, -.5, 0), k]);
    return kemikGeo(L, Y);
  }
  YAP.makara = v0 => {
    const v = Object.assign({ ara: 6, w: 2.8, boyA: 3, boyB: 3 }, v0), h = v.ara / 2, Y = [[0, 0, 0], [40, 0, 0], [44, 0, 0], [47, 0, 0], [SX, 0, 0], [SXB, 0, 0], [90, 0, 0], [92, 0, 0], [94, 0, 0], [96, 0, 0]];
    const u = { uH: { value: Math.max(2, v.y) }, uW: { value: v.w } };
    const m = MV.boya({ isl: .3, u, bas: BAS, desen: `${ID}
      float gn=gr(p.xy*2.+p.z*1.5); vec3 alt=R(255.,216.,104.), al2=R(238.,156.,54.);
      if(id<.5){ float s=abs(fract(p.y*.42+p.x*.32)-.5)*4.-1.; c=mix(ahs(p.yx+vec2(3.,p.z*.4),R(255.,246.,226.),R(240.,214.,184.)),ahs(p.yx+vec2(3.,p.z*.4),R(238.,92.,86.),R(204.,60.,76.)),ks(0.,s)); }
      else if(id<1.5) c=ahs(p.xy+vec2(0.,p.z*.4),R(234.,168.,96.),R(178.,108.,58.));
      else if(id<2.5){ c=mix(alt,al2,ks(.56,gn)*.7); isl=.9; }
      else if(id<3.5){ c=mix(R(198.,188.,214.),R(150.,138.,184.),ks(.52,gn)*.8); isl=.12; }
      else if(id<5.5){ float ic=step(4.5,id), x=a*(uW*9.+10.), y=(ic>.5?b*5.:b*9.); float k=mod(floor(x)+floor(y),2.); vec2 f=vec2(fract(x),fract(y))-.5; float q=k<.5?f.y:f.x; c=mix(R(246.,196.,108.),R(222.,150.,70.),k); c=mix(c,c*1.12+.02,(1.-ks(.16,abs(q+.12)))*.7); c=mix(c,R(150.,88.,50.),ks(.41,max(abs(f.x),abs(f.y)))*.75); if(ic>.5) c*=vec3(.74,.62,.66); isl=.12;
        if(ic<.5){ vec2 q2=vec2(p.x-(p.x>${((SX + SXB) / 2).toFixed(1)}?${SXB}.:${SX}.),p.y-.17); if(p.z>.3){ float d=kalp((q2+vec2(0.,.10))/.36)*.36; c=mix(c,MUR,dol(d-.05)); c=mix(c,p.x>${((SX + SXB) / 2).toFixed(1)}?R(86.,190.,236.):R(255.,96.,110.),dol(d)); } } }
      else if(id<6.5){ float s=fract(a*26.+b); c=mix(R(255.,226.,150.),R(224.,152.,76.),ks(.55,s)); c=mix(c,R(150.,88.,50.),1.-ks(.07,abs(s-.5)*2.)); isl=.1; }
      else if(id<7.5){ c=mix(alt,al2,b); isl=.9; }
      else if(id<8.5){ float s=abs(fract(p.x*2.6)-.5); c=mix(R(240.,84.,84.),R(204.,52.,76.),ks(.55,gn)*.6); c=mix(c,R(150.,30.,62.),(1.-ks(.05,s))*.6); isl=.35; }
      else if(id<9.5){ float t=fract(a*3.); c=mix(R(86.,190.,226.),R(255.,248.,228.),ks(.5,t)*(1.-ks(.985,t))); c=mix(c,R(48.,128.,184.),(1.-ks(.05,abs(b-.12)))*.6); isl=.5; }
      else { float s=fract(a*2.+(id<10.5?b*22.:b*11.)); c=mix(R(255.,222.,150.),R(214.,146.,78.),ks(.6,s)); c=mix(c,R(140.,80.,48.),(1.-ks(.08,abs(s-.5)*2.))*.8); isl=.05; }` });
    const { g, K } = kemikli(sakla('makG' + YAP.makara.anahtar(v), () => makGeo(v, Y)), Y, m, 7), yA = new Yay(150, 7), yB = new Yay(150, 7), tit = new Yay(420, 9); let s = 0, ph = 0, b0 = [3, 3];
    const diz = t => { K[1].position.set(0, .02, ZM + .62); K[2].position.set(-h, 0, ZM + .62); K[3].position.set(h, 0, ZM + .62); K[1].rotation.z = s / .78 + tit.x * .2; K[2].rotation.z = K[3].rotation.z = s / UC; K[0].rotation.z = tit.x * .008;
      for (let i = 0; i < 2; i++) { const y = -(b0[i] + (i ? -s : s)) + kis((i ? yB : yA).x, -.2, .2), x = i ? h : -h, k = K[4 + i]; k.position.set(x, y, 0); k.rotation.z = Math.sin(t * 1.2 + ph + i * 2) * .012;
        for (let q = 0; q < 2; q++) { const c = K[6 + i * 2 + q], X = (q ? 1 : -1) * ((i ? v.wb || v.w : v.w) / 2 - .12), Yy = y + .85, x0 = (q ? 1 : -1) * .12; const l = Math.hypot(X - x0, Yy), z0 = ZM + .62; c.position.set(x + x0, 0, z0); c.scale.set(1, l, 1); c.rotation.z = Math.atan2(X - x0, -Yy); } } };
    return { grup: g, kemik: K, sifirla(v) { g.position.set(v.x || 0, v.y || 0, 0); g.rotation.z = 0; s = 0; b0 = [v.boyA || 3, v.boyB || 3]; ph = v.x || 0; yA.x = yA.v = yB.x = yB.v = tit.x = tit.v = 0; diz(0); },
      vur(e) { if (e && e.ne === 'dur') { yA.v = -1.6; yB.v = 1.6; tit.v = 9; } else tit.v = 5; },
      guncelle(dt, t, o) { if (o) s = o.s || 0; yA.git(dt); yB.git(dt); tit.git(dt); diz(t); } };
  };
  YAP.makara.anahtar = v => [v.ara, v.w, v.wb || v.w, v.y].join();
  Object.assign(MV.duzenek.OLCU, { degirmen: { r: 3.6, hiz: 60, yon: 1 }, makara: { ara: 6, boyA: 3, boyB: 3, w: 2.8 } });
})();
