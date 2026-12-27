/* Doğum günü düzeneklerinin görünüşü: `hediye` (kurdeleli kutu, içinden yaylı yıldız) ve `havai` (gülen fişek, renkli çiçek gibi açılır). Yalnız görünüş; fizik duz20.js'te. Sahibi: bolum20.
   hediye: 2 çizim (kemikli ağ + çizgisi). havai: 2 + ışık ağı 1. Bölüm verisinde isteğe bağlı: hediye.renk 0..3 · havai.renk 0..3 · havai.tut 'direk' (yere saplı çubuk) | 'ip' (yukarıdan asılı, ipBoy) | 'balon' */
(function () {
  'use strict';
  if (!MV.duzenek) return;
  const { YAP, sakla, M, ID, birles, kutu, yildizGeo } = MV.duzenek, AZ = !MV.pc, PI = Math.PI, IKI = PI * 2, RAD = PI / 180, kis = MV.kis, C = h => new THREE.Color(h);
  const torna = (N, k = 28) => new THREE.LatheGeometry(N.map(p => new THREE.Vector2(Math.max(p[0], 1e-4), p[1])), k);
  const egri = (N, n) => new THREE.SplineCurve(N.map(p => new THREE.Vector2(p[0], p[1]))).getPoints(n).map(p => [p.x, p.y]);
  const boru = (P, r, n = 18, k = 8) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map(p => new THREE.Vector3(...p))), n, r, k);
  const top = (r, a = 14, b = 10) => new THREE.SphereGeometry(r, a, b);
  function Yay(k, s) { this.x = 0; this.v = 0; this.k = k; this.s = s; } Yay.prototype.git = function (dt, h = 0) { let n = Math.max(1, Math.ceil(dt / .008)); const e = dt / n; while (n-- > 0) { this.v += (this.k * (h - this.x) - this.s * this.v) * e; this.x += this.v * e; } return this.x; };
  /* L: [no, geometri, matris, kemik] · Y: kemiklerin bağlama yeri */
  function kemikGeo(L, Y) {
    const S = [], g = birles(L.map(([id, q, m, k = 0]) => { const t = Y[k], n = q.attributes.position.count; for (let i = 0; i < n; i++) S.push(k, 0, 0, 0); const T = M(t[0], t[1], t[2]); return [id, q, m ? T.multiply(m) : T]; }));
    const W = new Float32Array(S.length); for (let i = 0; i < W.length; i += 4) W[i] = 1; g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(S, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(W, 4)); return g;
  }
  function kemikli(geo, Y, mal, kalin) {
    if (AZ) MV.hiz.cisim(geo, { oran: .6, sinir: 2e-6 }); const g = new THREE.Group(), K = Y.map(() => new THREE.Bone()), sk = new THREE.Skeleton(K, Y.map(t => new THREE.Matrix4().makeTranslation(-t[0], -t[1], -t[2]))), I = new THREE.Matrix4(); K.forEach(k => g.add(k));
    [[geo, mal], [MV.sadeGeo(geo, .5), MV.konturP(kalin)]].forEach(([q, m]) => { const a = new THREE.SkinnedMesh(q, m); a.bind(sk, I); a.frustumCulled = false; g.add(a); }); return { g, K };
  }
  const YIL = `const vec3 MUR=vec3(.0242,.0075,.0513);
  float yil(vec2 p,float r){ const vec2 a=vec2(.809017,-.587785),b=vec2(-.809017,-.587785); p.x=abs(p.x); p-=2.*max(dot(a,p),0.)*a; p-=2.*max(dot(b,p),0.)*b; p.x=abs(p.x); p.y-=r; vec2 ba=.56*vec2(-a.y,a.x)-vec2(0.,1.); float h=clamp(dot(p,ba)/dot(ba,ba),0.,r); return length(p-ba*h)*sign(p.y*ba.x-p.x*ba.y); }`;
  const YUZ = YIL + `
  float dol(float d){ return 1.-ks(0.,d); }
  /* gülen yüz: q yüz düzlemi (gözler ±.21), k göz açıklığı, ag ağız açıklığı */
  vec3 yuz(vec3 c,vec2 q,float k,float ag,vec3 i1,vec3 i2,vec3 yan){
    float ax=abs(q.x), s=sign(q.x); c=mix(c,yan,(1.-ks(.105,length((vec2(ax-.36,q.y+.11))*vec2(.85,1.15))))*.85);
    vec2 e=vec2(ax-.195,q.y-.06)/vec2(.140,.180*max(k,.08)); float l=length(e); c=mix(c,MUR,1.-ks(1.20,l)); vec2 f=vec2(e.x*s,e.y);
    vec3 g=mix(vec3(1.),R(206.,222.,250.),smoothstep(.15,1.,f.y)*.6); vec2 i=(f-vec2(0.,.04))/vec2(.68,.76); float m=length(i); g=mix(g,mix(i1,i2,smoothstep(-.7,.6,i.y)),1.-ks(1.,m)); g=mix(g,MUR,1.-ks(.60,m)); g=mix(g,vec3(1.),1.-ks(.36,length(i-vec2(-.34,.42)))); g=mix(g,vec3(1.),1.-ks(.17,length(i-vec2(.40,-.40)))); c=mix(c,g,(1.-ks(1.,l))*step(.3,k));
    float us=2.4*q.x*q.x, al=us-(.045+.10*ag)*(1.-ax*ax/.0169); float d=max(max(q.y+.135-us,al-(q.y+.135)),ax-.13); c=mix(c,MUR,dol(d-.022)); c=mix(c,mix(R(255.,120.,140.),R(150.,30.,80.),ks(-.21,q.y)),dol(d)); return c; }`;

  /* ================= HEDİYE ================= */
  const KAGIT = [['#ff6f7d', '#e2486f', '#fff3df', '#ffd24a', '#f29a2c'], ['#38c7cf', '#1f97bd', '#eafff6', '#ff7fb0', '#dc4a8c'], ['#9a6cf0', '#7146cf', '#ffe9ff', '#ffcf4c', '#f0932c'], ['#ffc24a', '#f59a35', '#fff8dc', '#6a8cff', '#4561dc']];
  const der = (w, h) => kis(Math.min(w, h) * .95, 1.3, 2.4), KAP = h => kis(h * .24, .34, .8);
  function sarmal(r, tur, n, k) { const P = []; for (let i = 0; i <= n; i++) { const a = i / n * tur * IKI; P.push([Math.cos(a) * r, i / n, Math.sin(a) * r]); } return boru(P, k, n, 7); }
  function fiyonk(s) { // ortası (0,0): iki dolgun halka, düğüm, iki kuyruk
    const L = []; for (const k of [-1, 1]) {
      const g = new THREE.SphereGeometry(1, 20, 14), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), u = (x + 1) / 2, e = .30 + .70 * Math.sin(Math.pow(u, .75) * PI * .62); p.setXYZ(i, x * .50, y * .46 * e + (y > 0 ? .03 : 0), z * .24 * (.6 + .5 * u)); } g.computeVertexNormals();
      L.push([4, g, M(k * .46 * s, .10 * s, 0, 0, k < 0 ? PI : 0, .22 * (k < 0 ? 1 : 1), s)]);
      L.push([5, kutu(.30 * s, .82 * s, .12 * s, .05 * s, .05), M(k * .30 * s, -.42 * s, -.04 * s, 0, 0, k * .42)]); }
    L.push([6, kutu(.32 * s, .34 * s, .34 * s, .12 * s), M(0, .04 * s, .05 * s)]); return L;
  }
  function hediyeGeo(v, Y) {
    const w = v.w, h = v.h, d = der(w, h), kh = KAP(h), L = [], fs = kis(Math.min(w, h) * .46, .62, 1.5), ks = kis(Math.min(w, h) * .30, .55, 1.1);
    L.push([0, kutu(w - .10, h - kh * .55, d - .10, .10), M(0, -kh * .275, 0)], [3, kutu(w - .34, .06, d - .34, .02), M(0, h / 2 - kh * .50, 0)]);                 // gövde + içerisi
    for (const p of fiyonk(fs)) L.push([p[0], p[1], M(0, h / 2 - kh - fs * .42, d / 2 + .10).multiply(p[2])]);
    L.push([1, kutu(w + .02, kh, d + .10, .11), M(0, kh / 2, d / 2 + .05), 1]);                                                                               // kapak: menteşesi arkada
    L.push([7, sarmal(.30 * ks / .7, 4.5, AZ ? 60 : 90, .065), null, 2]);
    L.push([8, yildizGeo(1.0 * ks / .7 * .95, .34), null, 3]); return kemikGeo(L, Y);
  }
  YAP.hediye = v0 => {
    const v = Object.assign({ w: 2.4 }, v0); v.h = v.h || +(v.w * .8).toFixed(3); const w = v.w, h = v.h, d = der(w, h), kh = KAP(h), ks = kis(Math.min(w, h) * .30, .55, 1.1) / .7, Y = [[0, 0, 0], [0, 40, 0], [0, 60, 0], [0, 80, 0]];
    const u = { uA: { value: C('#fff') }, uB: { value: C('#fff') }, uC: { value: C('#fff') }, uD: { value: C('#fff') }, uE: { value: C('#fff') }, uO: { value: new THREE.Vector3(w, h, d) }, uK: { value: 1 }, uM: { value: .4 }, uN: { value: 0 }, uS: { value: ks } };
    const mal = MV.boya({ isl: .55, u, bas: YUZ, desen: `${ID} float sr=clamp(min(uO.x,uO.y)*.13,.20,.42);
      if(id<1.5){ vec3 q=p; if(id>.5) q=vec3(p.x,p.y-40.,p.z-uO.z*.5-.05); vec3 an=abs(vNo); vec2 y=an.z>an.x&&an.z>an.y?q.xy:an.x>an.y?q.zy:q.xz; float kv=clamp(min(uO.x,uO.y)*.30,.55,.95);
        c=mix(uA,uB,ks(.62,gr(y*1.7+3.))*.30); 
        if(uN<.5||uN>2.5&&uN<3.5){ vec2 z=y/kv; z.x+=.5*mod(floor(z.y),2.); vec2 f=fract(z)-.5; float e=length(f); c=mix(c,uB,(1.-sb(.27,length(f-vec2(.03,-.04))))*.8); c=mix(c,uC,1.-sb(.235,e)); }
        else if(uN<1.5){ vec2 z=y/kv; z.x+=.5*mod(floor(z.y),2.); vec2 f=fract(z)-.5; float e=yil(f,.32); c=mix(c,uB,1.-sb(.04,e+.0)); c=mix(c,uC,1.-sb(0.,e)); }
        else { float s=fract((y.x+y.y)/kv*.72); c=mix(c,uC,sb(.62,s)*(1.-sb(.97,s))); c=mix(c,uB,sb(.30,s)*(1.-sb(.38,s))); }
        if(id>.5) c=mix(c,min(c*1.10+.03,1.),.6);
        float r=an.x>an.z&&an.x>an.y?abs(q.z):abs(q.x); vec3 rc=mix(uD,uE,ks(.62,abs(fract(r/sr*1.5)-.5)*2.)*.35); c=mix(c,uB*.62,(1.-ks(sr+.045,r))); c=mix(c,rc,1.-ks(sr,r));
        if(id<.5&&an.y<.5) c=mix(c,c*vec3(.70,.58,.80),ks(uO.y*.5-${(kh * .55).toFixed(3)}-.16,p.y+.03*sin(p.x*5.)));                                            // kapağın gölgesi
        isl=.45; }
      else if(id<3.5){ float r=length(p.xz)/uO.x; c=mix(R(255.,240.,150.),R(120.,50.,150.),smoothstep(.05,.42,r)); duz=.8; isl=0.; }
      else if(id<5.5){ float s=abs(fract(b*4.+a*2.)-.5); c=mix(uD,uE,(1.-ks(.10,s))*.55); c=mix(c,uE,ks(.70,gr(p.xy*3.))*.3); isl=.7; }
      else if(id<6.5){ c=mix(uD,uE,.35); isl=.7; }
      else if(id<7.5){ c=mix(R(255.,108.,150.),R(255.,250.,240.),ks(.5,fract(a*18.))); isl=.9; }
      else { vec2 q=vec2(p.x,p.y-80.)/(uS*1.28); float r=length(q); c=mix(R(255.,238.,110.),R(255.,186.,40.),smoothstep(.2,.95,r)); if(vNo.z>0.) c=yuz(c,q*1.02+vec2(0.,.02),uK,uM,R(120.,190.,255.),R(70.,70.,210.),R(255.,140.,110.)); isl=.8; }` });
    const { g, K } = kemikli(sakla('hediyeG' + [w, h], () => hediyeGeo(v, Y)), Y, mal, 7), kap = new Yay(130, 7), yay = new Yay(150, 5.2), ez = new Yay(330, 14), sal = new Yay(60, 3); let faz = 0, acik = false, a = 0, goz = 2;
    const diz = t => { const e = kis(ez.x, -.25, .25), q = kis(kap.x, 0, 1.25), b = kis(yay.x, 0, 1.4), y0 = h / 2 - kh * .45;
      K[0].scale.set(1 - e * .4, 1 + e, 1); K[0].position.y = h / 2 * e; const ust = h * e;
      K[1].position.set(0, h / 2 - kh + ust, -d / 2 - .05); K[1].rotation.x = -q * 1.95; K[1].scale.setScalar(1);
      const boy = (.30 + 2.0 * ks) * b, gor = b > .05; K[2].position.set(0, y0 + ust, -d * .22); K[2].rotation.z = a + sal.x * .6; K[2].scale.set(gor ? 1 : 1e-4, Math.max(1e-4, boy), gor ? 1 : 1e-4);
      const r = a + sal.x * .6; K[3].position.set(-Math.sin(r) * (boy + ks * .55), y0 + ust + Math.cos(r) * (boy + ks * .55), -d * .22 + .02); K[3].rotation.set(0, Math.sin(t * 3) * .12, a + sal.x * 1.5); K[3].scale.setScalar(gor ? kis(b * 1.5, 0, 1) : 1e-4); };
    return { grup: g, kemik: K,
      sifirla(v) { g.position.set(v.x || 0, v.y || 0, 0); g.rotation.z = 0; faz = (v.x || 0) * .7; const n = v.renk === undefined ? Math.abs(Math.round(v.x || 0)) % 4 : v.renk % 4, r = KAGIT[n]; [u.uA, u.uB, u.uC, u.uD, u.uE].forEach((q, i) => q.value.set(r[i])); u.uN.value = n; a = ((v.a === undefined ? 90 : v.a) - 90) * RAD; for (const y of [kap, yay, ez, sal]) y.x = y.v = 0; acik = false; u.uK.value = 1; diz(0); },
      vur() { acik = true; ez.v = -5; yay.v = 16; kap.v = 14; sal.v = 2.2; },
      guncelle(dt, t, o) { acik = !!(o && o.durum); kap.git(dt, acik ? 1 : 0); if (!acik && kap.x < 0) { kap.x = 0; kap.v *= -.3; } yay.git(dt, acik ? 1 : 0); if (!acik && yay.x < 0) yay.x = yay.v = 0; ez.git(dt); sal.git(dt); if (!acik && Math.sin(t * .9 + faz) > .985) ez.v += dt * 14; /* arada bir içinden kıpırdar */
        goz -= dt; if (goz < 0) goz = 2.4; u.uK.value = goz < .12 ? .1 : 1; u.uM.value = acik ? 1 : .4; diz(t); } };
  };
  YAP.hediye.anahtar = v => [v.w || 2.4, v.h || 0].join();

  /* ================= HAVAİ FİŞEK ================= */
  const FRENK = [['#ff5f86', '#fff4e2', '#ffd04a', '#58c8ff'], ['#3fb6ff', '#fff4e2', '#ff9a4c', '#ff86c0'], ['#8f6bf2', '#fff4e2', '#ffd04a', '#6fe08a'], ['#33c79a', '#fff4e2', '#ff7fae', '#ffd04a']];
  function havaiGeo(v, Y) { // burnu yukarı; gövde −.75…+.55, külah +.5…+1.25, çubuk aşağı
    const L = [[0, torna(egri([[.001, -.74], [.36, -.74], [.43, -.68], [.45, -.40], [.46, .10], [.45, .44], [.43, .52], [.001, .53]], 26), 30)], [1, torna(egri([[.56, .46], [.585, .50], [.55, .56], [.33, .88], [.14, 1.14], [.06, 1.21], [.001, 1.23]], 18).concat(), 30)], [1, torna([[.001, .47], [.56, .46]], 30)], [2, yildizGeo(.27, .12), M(0, 1.34, 0)], [3, new THREE.CylinderGeometry(.055, .055, 1.0, 8), M(.0, -1.18, -.12)], [2, new THREE.TorusGeometry(.445, .055, 8, 26), M(0, -.56, 0, PI / 2)]];
    L.push([5, boru([[.18, -.72, .10], [.24, -.88, .14], [.34, -.92, .16], [.40, -1.04, .16], [.36, -1.18, .14]], .045, 14, 7)]);
    for (const k of [-1, 1]) L.push([4, kutu(.36, .50, .12, .10, .05), M(k * .50, -.60, 0, 0, 0, k * .42)]);
    const y = v.y || 0;
    if (v.tut === 'ip') L.push([6, new THREE.CylinderGeometry(.045, .045, v.ipBoy || 2, 7), M(0, (v.ipBoy || 2) / 2 + .1, -.30), 1], [2, top(.12, 12, 8), M(0, .12, -.30), 1], [2, kutu(.7, .22, .5, .08), M(0, (v.ipBoy || 2) + .02, -.30), 1]);
    else if (v.tut === 'balon') { L.push([6, boru([[0, .5, -.4], [.08, 1.2, -.42], [-.05, 1.8, -.42], [0, 2.35, -.40]], .032, 14, 6), null, 1]); for (const [x, yy, r, id] of [[-.52, 3.0, .60, 7], [.50, 3.12, .62, 8], [0, 3.62, .64, 9]]) { const T = torna(egri([[.001, -1.12], [.10, -1.10], [.07, -1.02], [.34, -.78], [.80, -.20], [.94, .24], [.72, .74], [.36, .96], [.001, 1.0]], 22), 26); L.push([id, T, M(x, yy, -.42 - (id === 9 ? .25 : 0), 0, 0, -x * .35, r), 1]); } }
    else { const H = Math.max(.3, y - .75); L.push([6, new THREE.CylinderGeometry(.13, .15, H, 14), M(0, -.75 - H / 2, -.34), 1], [2, torna(egri([[.001, .18], [.30, .16], [.52, .06], [.56, 0], [.001, 0]], 10), 24), M(0, -y, -.34), 1], [2, kutu(.72, .18, .40, .07), M(0, -.82, -.30), 1]); for (const k of [-1, 1]) L.push([2, kutu(.15, .50, .34, .06), M(k * .56, -.62, -.36, 0, 0, -k * .16), 1]); }
    return kemikGeo(L, Y);
  }
  const ISV = `attribute float tur; uniform vec2 uP0,uP1; uniform float uR,uAc; varying vec2 vU; varying float vK,vL;
    void main(){ vU=position.xy; vK=tur; vL=1.; vec3 q; float c=cos(uAc), s=sin(uAc);
      if(tur<.5) q=vec3(uP1+position.xy*uR*1.25,.9);
      else if(tur<1.5){ vec2 d=vec2(-s,c); q=vec3(uP1-d*1.12+vec2(.30*c,.30*s)+position.xy*.75,.75); }
      else { vec2 d=uP1-uP0; float l=length(d); vL=l; if(l<.05) q=vec3(0.,0.,-9999.); else { d/=l; q=vec3(uP0+d*(position.x*.5+.5)*(l-.7)+vec2(-d.y,d.x)*position.y*.55,-.3); } }
      if(q.z<-999.) gl_Position=vec4(2.,2.,2.,1.); else gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }`;
  const ISF = `uniform float uT,uD,uS,uG,uR; uniform vec3 uA,uB,uC,uE; varying vec2 vU; varying float vK,vL; ${YIL}
    float hs(float n){ return fract(sin(n*91.7)*437.58); }
    void us(inout vec3 c,inout float al,vec3 r,float a){ a=clamp(a,0.,1.); float n=a+al*(1.-a); c=(r*a+c*al*(1.-a))/max(n,1e-4); al=n; } // üst üste temiz boya
    void main(){ vec3 c=vec3(1.); float al=0.;
      if(vK<.5){ if(uD<1.5||uS>1.5) discard; vec2 q=vU*1.25; float l=length(q), an=atan(q.y,q.x), px=fwidth(q.x)+1e-5; float t=uS, k=1.-pow(1.-min(t/.75,1.),3.), so=1.-smoothstep(.75,1.45,t);
        /* ortadaki yumuşak çiçek: dört kat taç yaprağı, içi boşalarak solar */
        for(int j=0;j<3;j++){ float f=float(j), R0=(.92-.27*f)*k, w=cos(an*(8.-f)+f*1.3+t*.8*(1.-f))*.5+.5, e=l-R0*(.66+.34*sqrt(w)); float ic=1.-smoothstep(-px,px,e), bos=smoothstep(.0,.30,l-R0*1.25*smoothstep(.18,1.0,t)); vec3 r=j==0?uA:j==1?uC:uB; r=mix(r,vec3(1.),.35*smoothstep(R0*.9,R0*.2,l)); r=mix(r,vec3(1.),.12); float a=ic*(.80+.08*f)*bos*so; float cz=(1.-smoothstep(.014,.014+px*1.5,abs(e)))*so*bos; us(c,al,r,a); us(c,al,vec3(1.),cz*.95); }
        /* dışa akan renkli damlalar */
        for(int j=0;j<3;j++){ float f=float(j), n=16.-4.*f, h=an/6.28318*n+f*.33, i=floor(h); float da=(fract(h)-.5)*6.28318/n, r1=k*(1.08-.30*f)*(.94+.10*hs(i+f*7.)), y=l*sin(da)+0., x=l*cos(da), u=clamp((x-r1*.62)/(r1*.38),0.,1.), w=.040*u*u*so*(1.-.15*f), d=max(abs(y)-w,x-r1); float bs=yil(vec2(y,x-r1),.105*so+.001); d=min(d,bs); float m=(1.-smoothstep(-px,px,d))*smoothstep(.05,.45,u)*step(.02,so), o=(1.-smoothstep(-px,px,d-.016))*smoothstep(.05,.45,u)*step(.02,so); float s=mod(i+f,4.); vec3 r=s<.5?uA:s<1.5?uC:s<2.5?uE:R1; r=mix(r,vec3(1.),smoothstep(.0,-.055,bs)*.65); us(c,al,MUR,o*(1.-m*.0)*.9); us(c,al,r,m); }
        float p=(1.-smoothstep(.0,.55,l))*(1.-smoothstep(0.,.16,t)); us(c,al,vec3(1.,1.,.90),p); }
      else if(vK<1.5){ if(uD<.5||uD>1.5) discard; vec2 q=vU; float l=length(q), a=atan(q.y,q.x), z=.55+.35*fract(sin(floor(uT*22.))*43.7); float d=l-z*(.42+.30*cos(a*7.+floor(uT*22.)*1.7)), px=fwidth(l)+1e-5; float o=1.-smoothstep(-px,px,d-.07), m=1.-smoothstep(-px,px,d), n=1.-smoothstep(-px,px,d+.20); al=max(o,(1.-smoothstep(.1,1.,l))*.55); c=mix(vec3(1.,.72,.20),vec3(.80,.20,.12),o); c=mix(c,vec3(1.,.80,.16),m); c=mix(c,vec3(1.),n); }
      else { if(uD<.5) discard; float x=vU.x*.5+.5, so=uD>1.5?1.-smoothstep(0.,.5,uS):1.; float w=(.10+.75*x)*so, g=sin(x*vL*3.2-uT*20.)*.12, y=abs(vU.y+g*.5), px=fwidth(vU.y)+1e-5; float m=1.-smoothstep(-px,px,y-w); vec3 r=fract(x*vL*.7)<.33?uC:fract(x*vL*.7)<.66?uA:vec3(1.,.97,.90); c=mix(r,vec3(1.),(1.-smoothstep(0.,w*.6+.001,y))*.6); al=m*smoothstep(0.,.25,x)*.92; }
      if(al<.01) discard; gl_FragColor=vec4(c,al);
      #include <colorspace_fragment>
    }`.replace(/R1;/, 'vec3(1.,.93,.45);');
  function isGeo() { const P = [], K = [], I = []; [2, 1, 0].forEach(t => { const b = P.length / 3; for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { P.push(x, y, 0); K.push(t); } I.push(b, b + 1, b + 2, b, b + 2, b + 3); }); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('tur', new THREE.Float32BufferAttribute(K, 1)); g.setIndex(I); return g; }
  YAP.havai = v0 => {
    const v = Object.assign({}, v0), Y = [[0, 0, 0], [0, 40, 0]], u = { uA: { value: C('#fff') }, uB: { value: C('#fff') }, uC: { value: C('#fff') }, uE: { value: C('#fff') }, uK: { value: 1 }, uM: { value: .3 } };
    const mal = MV.boya({ isl: .6, u, bas: YUZ, desen: `${ID}
      if(id<.5){ float s=fract(a*3.+p.y*.95); c=mix(uA,uB,ks(.5,s)*(1.-ks(.985,s))); c=mix(c,uA*.72,(1.-ks(.03,abs(s-.5)))*.5); if(vNo.z>0.){ vec2 q=vec2(p.x,p.y+.04); float e=length(q/vec2(.40,.36)); c=mix(c,uA*.72,1.-ks(1.07,e)); c=mix(c,R(255.,240.,214.),1.-ks(1.,e)); c=yuz(c,q*1.28+vec2(0.,.0),uK,uM,R(120.,200.,255.),R(60.,70.,210.),R(255.,150.,150.)); } isl=.6; }
      else if(id<1.5){ float s=fract((p.y-.46)*2.6); c=mix(uC,mix(uC,vec3(1.),.55),ks(.62,s)*(1.-ks(.97,s))); c=mix(c,uC*.72,1.-ks(.50,p.y)); isl=.7; }
      else if(id<2.5){ c=mix(R(255.,206.,58.),R(255.,244.,166.),ks(.5,vNo.y*.5+.5)); isl=.9; }
      else if(id<3.5){ c=mix(R(214.,146.,84.),R(238.,184.,120.),ks(.5,gr(vec2(p.x*20.,p.y*3.)))); isl=.2; }
      else if(id<4.5){ c=mix(uE,uE*.8,ks(.5,vNo.y*.5+.5)*.3); isl=.6; }
      else if(id<5.5){ c=mix(R(255.,246.,226.),R(226.,120.,120.),ks(.5,fract(a*7.))); isl=.2; }
      else if(id<6.5){ float s=fract(p.y*1.1+a*1.); c=mix(R(255.,248.,234.),R(255.,122.,140.),ks(.5,s)*(1.-ks(.985,s))); isl=.4; }
      else { c=id<7.5?uA:id<8.5?uC:uE; c=mix(c,c*.86,ks(.6,gr(p.xy*2.))*.5); isl=1.; }` });
    const { g, K } = kemikli(sakla('havaiG' + YAP.havai.anahtar(v), () => havaiGeo(v, Y)), Y, mal, 7);
    const w = { uT: { value: 0 }, uD: { value: 0 }, uS: { value: 0 }, uG: { value: 0 }, uR: { value: 4 }, uAc: { value: 0 }, uP0: { value: new THREE.Vector2() }, uP1: { value: new THREE.Vector2() }, uA: u.uA, uB: u.uB, uC: u.uC, uE: u.uE };
    const is = new THREE.Mesh(sakla('havaiI', isGeo), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: w, vertexShader: ISV, fragmentShader: ISF })); is.frustumCulled = false; is.renderOrder = 27; g.add(is); const yay = new Yay(210, 9); let a = 0, X = 0, Yy = 0, faz = 0, goz = 1;
    return { grup: g, kemik: K,
      sifirla(v) { X = v.x || 0; Yy = v.y || 0; g.position.set(X, Yy, 0); a = ((v.a === undefined ? 90 : v.a) - 90) * RAD; faz = X * .9 + Yy; const r = FRENK[(v.renk === undefined ? Math.abs(Math.round(X + Yy)) : v.renk) % 4];
        u.uA.value.set(r[0]); u.uB.value.set(r[1]); u.uC.value.set(r[2]); u.uE.value.set(r[3]); w.uR.value = v.r || 4; w.uP0.value.set(X, Yy); w.uP1.value.set(X, Yy); w.uD.value = 0; w.uS.value = 0; yay.x = yay.v = 0; K[0].position.set(0, 0, 0); K[0].rotation.set(0, 0, a); K[0].scale.setScalar(1); K[1].position.set(0, 0, 0); K[1].rotation.set(0, 0, 0); K[1].scale.setScalar(1); },
      vur(e) { yay.v = 4.5; },
      guncelle(dt, t, o) { const d = o ? o.durum : 0, s = o ? o.gec : 0, px = o ? o.px : X, py = o ? o.py : Yy; w.uT.value = t; w.uD.value = d; w.uS.value = s; w.uP1.value.set(px, py); w.uAc.value = a; is.visible = d === 1 || d === 2 && s < 1.5;
        yay.git(dt); goz -= dt; if (goz < 0) goz = 2.7; u.uK.value = goz < .12 ? .1 : 1; u.uM.value = MV.yak(u.uM.value, d ? 1 : .3, 12, dt); const n = Math.sin(t * 1.8 + faz), as = v0.tut === 'direk' || !v0.tut ? 0 : 1, tit = d === 1 ? Math.sin(t * 60) * .035 : 0;
        K[0].position.set(px - X + tit, py - Yy + (d ? 0 : as * n * .07), 0); K[0].rotation.set(0, d ? 0 : Math.sin(t * 1.1 + faz) * .16, a + (d ? 0 : n * .03)); const b = d === 2 ? kis(1 - s / .09, 0, 1) : 1, z = d === 1 ? 1 + .10 * kis(s / (v0.gecik || .7), 0, 1) : 1; K[0].scale.set(Math.max(1e-4, b * (z - yay.x * .4)), Math.max(1e-4, b * (z + yay.x)), Math.max(1e-4, b));
        if (v0.tut === 'balon') { const q = d ? (d === 1 ? s : (v0.gecik || .7) + s) : 0; K[1].position.set(Math.sin(q * 3) * .3 * Math.min(1, q), as * n * .07 + q * q * 2.6, 0); K[1].rotation.z = n * .05; K[1].scale.setScalar(Math.max(1e-4, 1 - MV.yum(1.6, 2.4, q))); } else if (v0.tut === 'ip') { K[1].rotation.z = 0; K[1].position.y = 0; } } };
  };
  YAP.havai.anahtar = v => [v.tut || 'direk', v.tut === 'balon' ? '' : v.tut === 'ip' ? v.ipBoy || 2 : v.y || 0].join();
  if (MV.duzenek.OLCU) { MV.duzenek.OLCU.hediye = { w: 2.4 }; MV.duzenek.OLCU.havai = { r: 4, a: 90 }; }
})();
