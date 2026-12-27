/* Bambu ormanı düzeneklerinin görünüşü: `bambu` (kurdeleli, esnek dev bambu) ve `fener` (değince uyanıp ışıldayan, yük taşıyan kâğıt fener). Yalnız görünüş; fizik duz18.js. Sahibi: bolum18.
   Bambu tek ağdır, gövdesi 9 kemikle eğilir (boya + çizgi = 2 çağrı). Fener: gövde + çizgi + ışık + ipler. */
(function () {
  'use strict';
  const Q = MV.duzenek; if (!Q || !MV.bambuUc) return; const { YAP, cisim, sakla, M, ID, birles } = Q, AZ = !MV.pc, PI = Math.PI, IKI = PI * 2, RAD = PI / 180, kis = MV.kis, NK = 9;
  if (Q.OLCU) { Q.OLCU.bambu = { boy: 6, a: 60, guc: 19 }; Q.OLCU.fener = { r: 1.15, yuk: 5 }; }
  function Yay(k, s) { this.x = 0; this.v = 0; this.k = k; this.s = s; } Yay.prototype.git = function (dt) { let n = Math.ceil(dt / .008); const h = dt / (n || 1); while (n-- > 0) { this.v += (-this.k * this.x - this.s * this.v) * h; this.x += this.v * h; } return this.x; };
  const torna = (N, k = 24) => new THREE.LatheGeometry(N.map(p => new THREE.Vector2(Math.max(p[0], 1e-4), p[1])), k), top = (r, a = 14, b = 10) => new THREE.SphereGeometry(r, a, b);
  const egri = (N, n) => new THREE.SplineCurve(N.map(p => new THREE.Vector2(p[0], p[1]))).getPoints(n).map(p => [p.x, p.y]);

  /* ---------- BAMBU ---------- */
  /* yaprak: dolgun, kavisli bambu yaprağı; kökü (0,0), ucu (1,0)'a doğru, ucu aşağı sarkar */
  const yaprakGeo = () => { const s = new THREE.Shape(), n = AZ ? 9 : 13, w = t => .135 * Math.pow(Math.sin(PI * Math.pow(t, .62)), .85) + .012; for (let i = 0; i <= n; i++) { const t = i / n; i ? s.lineTo(t, w(t)) : s.moveTo(0, w(0)); } for (let i = n; i >= 0; i--) s.lineTo(i / n, -w(i / n)); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: .02, bevelEnabled: true, bevelSize: .022, bevelThickness: .03, bevelSegments: 2 }), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); u.setXY(i, kis(x, 0, 1), kis(y / .32 + .5, 0, 1)); p.setY(i, y + .10 * Math.sin(x * PI) - .20 * x * x); p.setZ(i, p.getZ(i) + .10 * Math.sin(x * PI) - 1.1 * y * y); } g.computeVertexNormals(); return g; };
  function bambuGeo(B, yon) {
    const L = [], ys = yaprakGeo(), nb = Math.max(4, Math.round(B / 1.25)), rr = y => .50 - .17 * y / B, N = [[.001, 0]]; // boğumlu gövde: her boğumda hafif şişkin iki dudak
    for (let i = 0; i < nb; i++) { const y0 = i / nb * B, h = B / nb, a = rr(y0), b = rr(y0 + h); N.push([a * 1.13, y0 + .02], [a * 1.17, y0 + .08], [a * 1.04, y0 + .16], [a * .95, y0 + h * .4], [b * .96, y0 + h * .72], [b * 1.05, y0 + h - .1], [b * 1.13, y0 + h - .03], [b * 1.02, y0 + h]); }
    N.push([rr(B) * .96, B], [rr(B) * .84, B + .03], [rr(B) * .72, B - .05], [.001, B - .10]); const g = torna(N, AZ ? 18 : 28), u = g.attributes.uv, p = g.attributes.position; for (let i = 0; i < p.count; i++) { const f = p.getY(i) / B * nb; u.setY(i, f); } L.push([0, g]);
    const yap = (x, y, z, rz, ry, k, no) => L.push([no, ys.clone(), M(x, y, z, 0, ry, rz, k)]);
    for (let i = 1; i < nb; i++) { const y = i / nb * B + .06, s = i % 2 ? 1 : -1, r = rr(y); if (i / nb > .66 && i / nb < .8) continue; const k = .95 + .35 * (i * .618 % 1); L.push([3, new THREE.CylinderGeometry(.035, .055, .34, 7), M(s * (r + .12), y + .10, .10, 0, 0, -s * .95)]); const ex = s * (r + .25), ey = y + .19; for (let j = 0; j < 3; j++) yap(ex, ey, .12 + j * .05, (s > 0 ? 0 : PI) + s * (.75 - j * .62), 0, k * (1 - .13 * j), 1 + (i + j) % 2); }
    /* tepe püskülü fırlatacağı yana bakar */
    for (let j = 0; j < 7; j++) { const q = (yon > 0 ? .15 : PI - .15) + yon * (j - 1.6) * .38; yap(Math.cos(q) * .16, B - .02 + Math.sin(q) * .05, (j % 2 ? .16 : -.12), q, 0, 1.45 - Math.abs(j - 2) * .14, 1 + j % 2); }
    /* kurdele: iki sargı, düğüm, iki uç */
    const yk = B * .74, rk = rr(yk); for (const d of [-.11, .11]) L.push([4, new THREE.TorusGeometry(rk * 1.02, .12, 9, AZ ? 18 : 26), M(0, yk + d, 0, PI / 2, 0, 0, 1, 1, 1)]); L.push([4, top(.19), M(yon * .10, yk, rk + .10)]);
    for (const s of [-1, 1]) L.push([4, top(.24, 14, 10), M(yon * .10 + s * .27, yk + .13, rk + .09, 0, 0, s * .45, 1.15, .68, .45)]);
    for (const s of [0, 1]) { const w = new THREE.BoxGeometry(1, .24, .05, 10, 1, 1), q = w.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i) + .5; q.setX(i, yon * x * (1.15 - s * .3)); q.setY(i, q.getY(i) * (1 + .25 * x) - (.18 + s * .42) * x + .07 * Math.sin(x * 6 + s)); q.setZ(i, q.getZ(i) + .05 * Math.sin(x * 5)); } if (yon < 0) { const I = w.index; for (let i = 0; i < I.count; i += 3) { const a = I.getX(i); I.setX(i, I.getX(i + 1)); I.setX(i + 1, a); } } w.computeVertexNormals(); L.push([5, w, M(yon * .14, yk - .06, rk + .05)]); }
    const n1 = L.reduce((t, l) => t + l[1].attributes.position.count, 0);
    /* dip: yosun tümseği, iki filiz, çakıl (eğilmez) */
    L.push([6, new THREE.SphereGeometry(1, 22, 9, 0, IKI, 0, PI / 2), M(0, -.04, 0, 0, 0, 0, 1.15, .42, .8)]); for (const [x, z, h, a] of [[-.86, .42, .78, .16], [.80, .36, 1.05, -.14], [1.16, .30, .55, -.3]]) L.push([7, torna(egri([[.001, 0], [.17, .02], [.20, .22], [.14, .60], [.05, .92], [.001, 1]], 14), 14), M(x, 0, z, 0, 0, a, h, h, h)]);
    const G = birles(L), P = G.attributes.position, S = new Uint16Array(P.count * 4), W = new Float32Array(P.count * 4); let i = 0;
    for (const [no, q, m] of L) { const n = q.attributes.position.count, bag = no >= 1 && no < 6 && no !== 4; let ortak = -1; if (bag) { q.boundingBox = null; const e = new THREE.Vector3(q.attributes.position.getX(0), q.attributes.position.getY(0), 0); ortak = m ? new THREE.Vector3().setFromMatrixPosition(m).y : e.y; } /* yaprak kökünden tutunur, kendi bükülmez */
      for (let j = 0; j < n; j++, i++) { if (i >= n1) { W[i * 4] = 1; continue; } const f = kis((ortak >= 0 ? ortak : P.getY(i)) / B, 0, 1) * (NK - 1), a = Math.min(NK - 2, Math.floor(f)); S[i * 4] = a; S[i * 4 + 1] = a + 1; W[i * 4] = 1 - (f - a); W[i * 4 + 1] = f - a; } }
    G.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(S, 4)); G.setAttribute('skinWeight', new THREE.BufferAttribute(W, 4)); return G;
  }
  const bambuBoya = yon => sakla('bambuM' + yon, () => MV.boya({ isl: .5, u: { uP: { value: 0 } }, desen: `${ID}
    if(id<.5){ float f=fract(b), n=floor(b), g=gr(vec2(a*26.,b*1.1)); c=mix(R(96.,190.,92.),R(172.,222.,96.),smoothstep(.05,.95,f)); c=mix(c,R(70.,164.,96.),ks(.60,g)*.45); c=mix(c,R(206.,238.,130.),ks(.70,gr(vec2(a*19.+7.,b*.8+n)))*.6);
      float d=min(f,1.-f); c=mix(c,R(250.,240.,184.),1.-ks(.105,d)); c=mix(c,R(74.,132.,74.),1.-ks(.022,d)); c=mix(c,R(66.,146.,92.),(1.-ks(.17,f))*ks(.105,f)*.55); c=mix(c,vec3(1.,1.,.72),uP*.45); isl=.55; }
    else if(id<1.5){ c=mix(R(66.,172.,86.),R(140.,216.,92.),ks(.5,b)); c=mix(c,R(34.,122.,76.),(1.-ks(.045,abs(b-.5)))*step(a,.94)*.8); isl=.3; }
    else if(id<2.5){ c=mix(R(112.,196.,78.),R(196.,234.,110.),ks(.5,b)); c=mix(c,R(66.,150.,70.),(1.-ks(.045,abs(b-.5)))*step(a,.94)*.8); isl=.3; }
    else if(id<3.5){ c=R(120.,176.,80.); isl=.2; }
    else if(id<4.5){ c=${yon > 0 ? 'mix(R(255.,96.,92.),R(255.,140.,112.),ks(.6,gr(p.xy*5.)))' : 'mix(R(60.,150.,226.),R(112.,198.,246.),ks(.6,gr(p.xy*5.)))'}; isl=.6; }
    else if(id<5.5){ c=${yon > 0 ? 'mix(R(255.,96.,92.),R(255.,214.,120.),ks(.33,abs(b-.5)))' : 'mix(R(60.,150.,226.),R(214.,244.,255.),ks(.33,abs(b-.5)))'}; isl=.35; }
    else if(id<6.5){ c=mix(R(78.,160.,84.),R(156.,212.,92.),ks(.48,gr(p.xz*5.+p.y*4.))); isl=.1; }
    else { float s=fract(b*4.+abs(fract(a*4.)-.5)*1.1); c=mix(R(226.,160.,104.),R(255.,214.,150.),s); c=mix(c,R(146.,88.,74.),1.-ks(.09,s)); c=mix(c,R(150.,206.,96.),ks(.84,b)); isl=.2; }` }));
  YAP.bambu = v => {
    const yon = Math.cos(v.a * RAD) >= 0 ? 1 : -1, B = v.boy, geo = sakla('bambuG' + YAP.bambu.anahtar(v), () => bambuGeo(B, yon)), m = bambuBoya(yon), g = new THREE.Group(), K = Array.from({ length: NK }, () => new THREE.Bone()), sk = new THREE.Skeleton(K, K.map((_, i) => new THREE.Matrix4().makeTranslation(0, -B * i / (NK - 1), 0))), I = new THREE.Matrix4(), c = { x: 0, y: 0 }, y = new Yay(210, 3.6); K.forEach(k => g.add(k));
    [[geo, m], [MV.sadeGeo(geo, .5), MV.konturP(7)]].forEach(([q, w]) => { const a = new THREE.SkinnedMesh(q, w); a.bind(sk, I); a.frustumCulled = false; g.add(a); }); let faz = 0, tutu = false, parla = 0;
    return { grup: g, sifirla(v) { g.position.set(v.x || 0, v.y || 0, 0); faz = (v.x || 0) * .9; y.x = y.v = 0; tutu = false; parla = 0; }, vur(e) { if (e && e.ne === 'firlat') { y.x = 0; y.v = yon * 9.5; parla = 1; } else if (e && e.ne === 'egil') parla = .6; },
      guncelle(dt, t, o) { let e; if (o && o.durum) { e = o.e; y.x = e; y.v = 0; tutu = true; } else { if (tutu) { tutu = false; if (Math.abs(y.x) > .2) y.x = 0; } e = kis(y.git(dt), -.75, .75) + Math.sin(t * 1.25 + faz) * .035 + Math.sin(t * .7 + faz * 2) * .02; } parla *= Math.exp(-4 * dt); m.userData.u.uP.value = parla;
        for (let i = 0; i < NK; i++) { const s = i / (NK - 1); MV.bambuUc(B, e, s, c); K[i].position.set(c.x, c.y, 0); K[i].rotation.z = -e * s; } } };
  }; YAP.bambu.anahtar = v => v.boy + (Math.cos(v.a * RAD) >= 0 ? 'S' : 'G');

  /* ---------- FENER ---------- birim: yarıçap 1 */
  const fenerGeo = () => { const N = []; const n = 8; for (let i = 0; i <= n * 4; i++) { const t = i / (n * 4), q = -PI / 2 + t * PI, r = Math.pow(Math.cos(q * .86), .72) * 1.0, k = 1 - .045 * Math.pow(Math.abs(Math.cos(t * n * PI)), 6); N.push([Math.max(.30, r * k), Math.sin(q) * .84]); }
    const L = [[0, torna(N, AZ ? 30 : 48)]]; for (const s of [-1, 1]) L.push([1, torna(egri([[.001, -.11], [.36, -.11], [.44, -.05], [.40, .05], [.34, .11], [.001, .11]], 14), 26), M(0, s * .88, 0)]); L.push([1, new THREE.TorusGeometry(.17, .055, 8, 20), M(0, 1.13, 0)]);
    L.push([2, top(.18), M(0, -1.10, 0)], [3, torna(egri([[.001, -.50], [.25, -.52], [.28, -.44], [.21, -.08], [.16, .06], [.001, .08]], 14), 16), M(0, -1.24, 0)]); return birles(L); };
  const YUZ = `float ov(vec2 q,vec2 r){ return (length(q/r)-1.)*min(r.x,r.y); }`;
  /* dört düz ip tek ağda: her ip bir kemiktir (uçları arasında gerilir) */
  const NI = 4, ipGeo = () => { const L = [], S = []; for (let i = 0; i < NI; i++) { const q = new THREE.CylinderGeometry(.085, .085, 1, 8, 1, true); q.translate(0, .5, 0); L.push([i, q]); for (let j = 0; j < q.attributes.position.count; j++) S.push(i, 0, 0, 0); } const g = birles(L), W = new Float32Array(S.length); for (let i = 0; i < W.length; i += 4) W[i] = 1; g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(S, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(W, 4)); return g; };
  function ipler() {
    const g = new THREE.Group(), K = Array.from({ length: NI }, () => new THREE.Bone()), sk = new THREE.Skeleton(K, K.map(() => new THREE.Matrix4())), I = new THREE.Matrix4(), geo = sakla('fenerIpG', ipGeo), m = sakla('fenerIpM', () => MV.boya({ isl: 0, yum: .06, desen: `${ID} float s=fract(b*16.+a*2.); c=mix(R(255.,226.,160.),R(222.,146.,80.),ks(.62,s)); c=mix(c,R(150.,84.,54.),1.-ks(.08,abs(s-.5)*2.));` })); K.forEach(k => g.add(k));
    for (const w of [m, MV.konturP(6)]) { const a = new THREE.SkinnedMesh(geo, w); a.bind(sk, I); a.frustumCulled = false; g.add(a); } g.visible = false;
    return { g, koy(i, x1, y1, x2, y2) { const k = K[i], dx = x2 - x1, dy = y2 - y1; k.position.set(x1, y1, 0); k.rotation.z = Math.atan2(-dx, dy); k.scale.set(1, Math.hypot(dx, dy) || .001, 1); }, yok(i) { K[i].scale.setScalar(1e-4); } };
  }
  YAP.fener = () => {
    const u = { uY: { value: 0 }, uK: { value: 0 }, uG: { value: 0 } }, m = MV.boya({ isl: .35, yum: .06, bas: YUZ, u, desen: `${ID} const vec3 MU=vec3(.0242,.0075,.0513);
      if(id<.5){ float h=p.y*.5+.5, ka=abs(fract(b*8.)-.5); vec3 s=mix(R(232.,96.,96.),R(255.,150.,118.),smoothstep(-.7,.6,p.y)), y=mix(R(255.,150.,52.),R(255.,246.,170.),1.-smoothstep(.05,1.05,length(p.xy-vec2(0.,-.12)))); c=mix(s,y,uY); c=mix(c,c*vec3(.86,.66,.70),(1.-ks(.045,.5-ka))*(1.-uY*.35)); // çıtalar
        float ci=abs(length(vec2(abs(fract(a*6.+.25)-.5)*1.05,(abs(p.y)-.62)*1.3))-.0); c=mix(c,mix(R(255.,220.,160.),R(255.,255.,220.),uY),1.-ks(.10,ci)); // küçük benekler
        duz=max(duz,uY*.72);
        if(p.z>0.){ vec2 q=vec2(abs(p.x),p.y-.02); float ac=uK; vec2 e=q-vec2(.37,.08);
          float ya=ov(q-vec2(.62,-.20),vec2(.15,.10)); c=mix(c,R(255.,120.,130.),(1.-ks(0.,ya))*.75);
          if(ac>.12){ float d=ov(e,vec2(.205,.27*ac)); c=mix(c,MU,1.-ks(.035,d)); c=mix(c,vec3(1.),1.-ks(0.,d)); float ic=1.-ks(0.,d); vec2 i=vec2(p.x-sign(p.x)*.345,p.y-.09); float r=ov(i,vec2(.145,.20)); c=mix(c,mix(R(255.,170.,60.),R(150.,60.,40.),smoothstep(-.14,.14,i.y)),ic*(1.-ks(0.,r))); c=mix(c,MU,ic*(1.-ks(0.,ov(i,vec2(.085,.125))))); c=mix(c,vec3(1.),ic*(1.-ks(.058,length(i-vec2(-.05,.075))))); c=mix(c,vec3(1.),ic*(1.-ks(.028,length(i-vec2(.055,-.07))))); }
          else { float y=abs(e.y+.10-.55*e.x*e.x*4.*.5)-.030; c=mix(c,MU,(1.-ks(0.,y))*(1.-ks(.19,abs(e.x)))); }
          vec2 g=vec2(p.x,p.y+.24); float gu=mix(.10,.20,uY); if(uY>.5){ float d=max(ov(g,vec2(.20,.19)),g.y-.0); c=mix(c,MU,1.-ks(.03,d)); c=mix(c,R(150.,40.,70.),1.-ks(0.,d)); c=mix(c,R(255.,130.,140.),(1.-ks(0.,d))*(1.-ks(0.,ov(g-vec2(0.,-.17),vec2(.13,.09))))); }
          else { float y=abs(g.y+.045-2.2*g.x*g.x)-.024; c=mix(c,MU,(1.-ks(0.,y))*(1.-ks(gu,abs(g.x)))); } } isl=.35*(1.-uY); }
      else if(id<1.5){ c=mix(R(232.,150.,50.),R(255.,216.,98.),ks(.4,vNo.y*.5+.5)); isl=.9; }
      else if(id<2.5){ c=R(72.,196.,170.); isl=1.; }
      else { float s=abs(fract(a*14.)-.5); c=mix(R(214.,62.,86.),R(255.,122.,112.),ks(.24,s)); c=mix(c,R(255.,214.,110.),1.-ks(.09,abs(b-.28))); isl=.15; }` });
    const iu = { uT: { value: 0 }, uY: { value: 0 }, uB: { value: 0 } }, isik = new THREE.Mesh(sakla('fenerDuz', () => new THREE.PlaneGeometry(6.4, 6.4)), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: iu, vertexShader: 'varying vec2 vU; void main(){ vU=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `varying vec2 vU; uniform float uT,uY,uB; float hs(float n){ return fract(sin(n*91.7)*437.58); } float pr(vec2 p,float r){ p=abs(p)/r; return clamp(1.-(sqrt(p.x)+sqrt(p.y)),0.,1.); }
      void main(){ float l=length(vU), an=atan(vU.y,vU.x), g=max(uY,.16); vec3 c=mix(vec3(1.,.74,.42),vec3(1.,.93,.55),uY); float al=pow(clamp(1.-l/3.05,0.,1.),1.7)*(.75*uY+.22*(.5+.5*sin(uT*2.4))*(1.-uY));
        float is=smoothstep(.1,.9,sin(an*9.+uT*.5)*.5+.5); al+=is*uY*.20*smoothstep(1.,1.5,l)*(1.-smoothstep(1.7,2.9,l));
        for(int i=0;i<8;i++){ float n=float(i), z=uT*(.32+.2*hs(n))+hs(n+3.)*4., f=fract(z), a=hs(n+floor(z)*7.)*6.283; vec2 o=vec2(cos(a),sin(a))*(1.25+f*.9)+vec2(0.,f*.35); float d=smoothstep(0.,.10,pr(vU-o,.34*sin(3.1416*f)*(.35+.65*uY)+.01)); c=mix(c,vec3(1.,1.,.88),d); al=max(al,d*g*1.2); }
        float h=(1.-smoothstep(0.,.10+.12*uB,abs(l-(1.-uB)*3.)))*uB; c=mix(c,vec3(1.,1.,.86),h); al=max(al,h*.9); if(al<.01) discard; gl_FragColor=vec4(c,min(al,1.));
        #include <colorspace_fragment>
      }` })); isik.position.z = -.55; isik.renderOrder = 4;
    const g = new THREE.Group(), ic = new THREE.Group(), don = new THREE.Group(), de = cisim(sakla('fenerG', fenerGeo), m, 7), ip = ipler(), y = new Yay(120, 5), z = new Yay(160, 6), c = { x: 0, y: 0, a: 0 }, A = [0, 0], E = [0, 0]; don.add(de); ic.add(isik, don); g.add(ic, ip.g); let X = 0, Y = 0, r = 1, faz = 0, kirp = 2;
    /* ipler: en üstteki yükün iki omzuna (dar yükte tek noktaya); altında ikinci yük varsa ondan ötekine iki dik ip */
    const ucu = (D, b, s, ust, T) => { D.poz(b, c); const w = (b.v.w < 1.6 ? .22 : .40) * b.v.w * s, h = (b.v.h || b.v.w) / 2 * (ust ? 1 : -1); T[0] = c.x + w * Math.cos(c.a) - h * Math.sin(c.a) - X; T[1] = c.y + w * Math.sin(c.a) + h * Math.cos(c.a) - Y; };
    return { grup: g, sifirla(v) { X = v.x || 0; Y = v.y || 0; r = (v.r || 1.15) * .98; faz = X * 1.1; g.position.set(X, Y, 0); y.x = y.v = z.x = z.v = 0; u.uY.value = u.uK.value = iu.uY.value = iu.uB.value = 0; ip.g.visible = false; this.tek = undefined; },
      vur(e) { if (!e) return; if (e.ne === 'yan') { y.v = 5; z.v = 3; iu.uB.value = 1; } else if (e.ne === 'kalk') y.v = 3; },
      guncelle(dt, t, o, D) {
        const yan = o && o.acik ? 1 : 0, bekler = yan && !(o.kalk > 0); u.uY.value = MV.yak(u.uY.value, yan, 9, dt); iu.uY.value = u.uY.value * (1 + .06 * Math.sin(t * 5 + faz)); iu.uT.value = t + faz; iu.uB.value = Math.max(0, iu.uB.value - dt * 1.8);
        kirp -= dt; if (kirp < -.14) kirp = 2 + (t * 7.3 % 1) * 2.4; u.uK.value = MV.yak(u.uK.value, yan && kirp > 0 ? 1 : 0, 24, dt);
        const v = o ? o.v : null, pay = v && v.cik !== undefined && v.yuk ? v.cik / v.yuk : 1, dy = (o ? o.dy || 0 : 0) * pay, e = kis(y.git(dt), -.25, .3), q = z.git(dt), cx = Math.sin(t * 1.1 + faz) * .05, cy = dy + Math.sin(t * 1.5 + faz) * .07 + (bekler ? .22 * u.uY.value + Math.abs(Math.sin(t * 7)) * .05 : 0);
        ic.position.set(cx, cy, 0); don.scale.set(r * (1 + e * .5), r * (1 + e * .5 - Math.abs(e) * .3), r * (1 + e * .5)); don.rotation.set(0, Math.sin(t * .8 + faz) * .16, Math.sin(t * 1.3 + faz) * .05 + q * .25);
        if (!o || !D || !o.L || !o.L.length) return; const L = o.L; let a = L[0], b = null; for (const w of L) if (w.g.y > a.g.y) a = w; for (const w of L) if (w !== a && (!b || w.g.y > b.g.y)) b = w; if (!a.canli) { ip.g.visible = false; return; }
        if (this.tek === undefined) { this.tek = 0; for (const w of D.duz) if (w !== o && w.t === 'fener' && w.v.id === o.v.id) this.tek = w.v.x > o.v.x ? -1 : 1; } // iki fener bir yükü taşıyorsa her biri kendi omzundan
        const bx = cx, by = cy - r * 1.62; ip.g.visible = true; ucu(D, a, this.tek || -1, 1, A); ip.koy(0, bx, by, A[0], A[1]); if (this.tek) ip.yok(1); else { ucu(D, a, 1, 1, A); ip.koy(1, bx, by, A[0], A[1]); }
        for (let i = 0; i < 2; i++) if (b && b.canli) { ucu(D, a, i * 2 - 1, 0, A); ucu(D, b, i * 2 - 1, 1, E); ip.koy(2 + i, A[0], A[1], E[0], E[1]); } else ip.yok(2 + i);
      } };
  };
})();
