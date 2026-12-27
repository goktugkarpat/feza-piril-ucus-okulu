/* Gölet düzeneklerinin görünüşü: `nilufer` (kenarı kıvrık dev yaprak + nilüfer çiçeği, uzunsa sap, atacağı yönü gösteren damlalar) ve `su` (boyalı gölet yüzeyi, çim kıyı, halkalar, sıçrama).
   su verisine `kopru: [x0, x1, y]` yazılırsa arkada sabit köprüyü taşıyan taş ayaklar çizilir. Fizik: duz14.js. Sahibi: bolum14. */
(function () {
  'use strict';
  const Q = MV.duzenek; if (!Q) return; const { YAP, cisim, sakla, M, ID, birles, kutu, OLCU } = Q, PI = Math.PI, IKI = PI * 2, AZ = !MV.pc, kis = MV.kis;
  OLCU.nilufer = { w: 2.6, guc: 16, yon: 64 }; OLCU.su = { w: 12, y: .4 };
  function yayAdim(y, k, s, dt) { let n = Math.max(1, Math.ceil(dt / .008)); const h = dt / n; while (n-- > 0) { y.v += (-k * y.x - s * y.v) * h; y.x += y.v * h; } return y.x; }
  const CS = '\n#include <colorspace_fragment>\n}', GK = 'float k(float d,float p){ return clamp(.5-d/p,0.,1.); }';

  /* ---------- NİLÜFER ---------- */
  /* birim yaprak: yarıçap 1; tabak gibi, kenarı yukarı kıvrık, önde-solda yumuşak yarık */
  function yaprakGeo() {
    const N = [[.001, .00], [.22, -.012], [.45, -.02], [.66, -.01], [.80, .01], [.90, .05], [.965, .12], [1.0, .19], [1.04, .20], [1.055, .15], [1.03, .05], [.95, -.05], [.80, -.12], [.45, -.17], [.001, -.18]], n = AZ ? 48 : 72, P = [], T = [], I = [], YA = 4.05;
    for (let i = 0; i <= n; i++) { const a = i / n * IKI, f = Math.abs(a - YA), y = 1 - .50 * Math.exp(-Math.pow(f / .13, 2)), d = 1 + .018 * Math.sin(a * 5 + 1) + .012 * Math.sin(a * 9); N.forEach(([r, h], j) => { const q = r * (j ? y * d : 1), kal = r > .85 ? 1 + .16 * Math.sin(a * 3 + .6) + .10 * Math.sin(a * 7) : 1; P.push(Math.cos(a) * q, h * kal, Math.sin(a) * q * .72); T.push(i / n, j / (N.length - 1)); }); }
    const m = N.length; for (let i = 0; i < n; i++) for (let j = 0; j < m - 1; j++) { const a = i * m + j, b = a + m; I.push(a, b + 1, b, a, a + 1, b + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2)); g.setIndex(I); g.computeVertexNormals();
    { const V = g.attributes.normal; for (let j = 0; j < m; j++) { const a = j, b = n * m + j, x = V.getX(a) + V.getX(b), y = V.getY(a) + V.getY(b), z = V.getZ(a) + V.getZ(b), l = Math.hypot(x, y, z) || 1; V.setXYZ(a, x / l, y / l, z / l); V.setXYZ(b, x / l, y / l, z / l); } }
    if (g.index.count) { const n0 = g.attributes.normal; let s = 0; for (let i = 0; i <= n; i++) s += n0.getY(i * m + 2); if (s < 0) { const x = g.index.array; for (let i = 0; i < x.length; i += 3) { const t = x[i]; x[i] = x[i + 1]; x[i + 1] = t; } for (let i = 0; i < n0.count; i++) n0.setXYZ(i, -n0.getX(i), -n0.getY(i), -n0.getZ(i)); } }
    return g;
  }
  /* lotus: üç halka dolgun taç yaprağı + sarı göbek */
  function cicek(L, x, y, z, s) {
    const K = (a, e, o, b, id) => { const g = MV.yaprak(.66 * b, .30 * b, .62, .09, 1.25); g.rotateX(-o); g.applyMatrix4(M(Math.cos(a) * e, 0, Math.sin(a) * e, 0, -a + PI / 2, 0)); g.applyMatrix4(M(x, y, z, .12, 0, 0, s)); L.push([id, g]); };
    for (let i = 0; i < 7; i++) K(i / 7 * IKI + .22, .10, -1.12, 1.10, 2); for (let i = 0; i < 6; i++) K(i / 6 * IKI, .06, -.60, 1.02, 3); for (let i = 0; i < 4; i++) K(i / 4 * IKI + .4, .03, -.18, .80, 4);
    L.push([5, new THREE.SphereGeometry(.15 * s, 14, 10), M(x, y + .24 * s, z, 0, 0, 0, 1, .8, 1)]);
  }
  const yapMal = () => sakla('nilM', () => MV.boya({ isl: .55, desen: `${ID}
    if(id<.5){ float r=length(vec2(p.x,p.z/.72)), an=atan(p.z/.72,p.x); vec3 k1=R(120.,214.,112.),k2=R(38.,160.,116.),k3=R(196.,240.,132.);
      if(b<.52){ c=mix(k3,k1,smoothstep(.0,.40,r)); c=mix(c,k2,smoothstep(.45,1.,r)*.62); float n=gr(vec2(an*5.,r*4.)); c=mix(c,c*vec3(.86,.95,.88),ks(.56,n)*.7);
        float d=abs(fract(an*2.228+.5)-.5)/2.228*r; c=mix(c,R(222.,252.,168.),(1.-ks(.013+.012*(1.-r),d))*smoothstep(.04,.12,r)*.95);
        float d2=abs(fract(an*4.456+.0)-.5)/4.456*r; c=mix(c,R(200.,244.,150.),(1.-ks(.007,d2))*step(.52,r)*.7);
        float h=abs(r-.80-.012*sin(an*9.))-.010; c=mix(c,R(222.,252.,168.),(1.-ks(0.,h))*.55); }
      else { c=mix(R(255.,120.,164.),R(214.,70.,140.),smoothstep(.62,.86,b)); float s=abs(fract(an*5.73)-.5); c=mix(c,R(255.,186.,204.),(1.-ks(.10,s))*.65*(1.-ks(.80,b))); }
      c=mix(c,R(255.,150.,184.),(ks(.455,b)-ks(.60,b))); }
    else if(id<1.5){ c=mix(R(64.,176.,112.),R(30.,128.,108.),ks(.52,gr(vec2(a*7.,b*5.)))*.8); float s=abs(fract(a*7.)-.5); c=mix(c,R(150.,222.,130.),(1.-ks(.07,s))*.6); isl=.4; }
    else if(id<4.5){ vec3 k=id<2.5?R(255.,122.,176.):id<3.5?R(255.,156.,200.):R(255.,196.,222.); c=mix(R(255.,236.,240.),k,smoothstep(.10,.95,b)); float s=abs(fract(a*8.)-.5); c=mix(c,k*.86,(1.-ks(.06,s))*.35*ks(.25,b)); isl=.35; }
    else { float s=gr(p.xz*30.); c=mix(R(255.,218.,84.),R(248.,150.,44.),ks(.55,s)); isl=.7; }` }));
  function sapGeo(H) { // yapraktan yere inen kalın sap + küçük yapraklar
    const E = new THREE.CatmullRomCurve3([[0, -.10], [.10, -H * .28], [-.16, -H * .62], [.05, -H]].map(p => new THREE.Vector3(p[0], p[1], -.25))), ce = t => { const T = E.getTangent(t); return { x: new THREE.Vector3(0, 0, 1), y: new THREE.Vector3(-T.y, T.x, 0) }; }, r = t => .20 + .05 * Math.pow(1 - t, 6) + .10 * Math.pow(t, 5), L = [[1, MV.supur(AZ ? 16 : 26, 12, t => E.getPoint(t), r, r, ce)]];
    const n = Math.max(1, Math.floor(H / 3)); for (let i = 0; i < n; i++) { const t = (i + .7) / (n + .4), P = E.getPoint(t), s = i % 2 ? 1 : -1, y = MV.yaprak(1.05, .34, .9, .06); y.rotateX(-.95); y.rotateY(s * PI / 2 - s * .45); y.translate(P.x + s * .10, P.y, P.z + .06); L.push([1, y]); }
    return birles(L);
  }
  /* atacağı yönü gösteren damla dizisi: yaprağın gerçek fırlatma yayında yükselir */
  const damMal = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: { value: 0 }, uV: { value: new THREE.Vector2(6, 14) }, uB: { value: new THREE.Vector4(4, 4, 0, 0) }, uG: { value: 1 } }, vertexShader: 'varying vec2 vU; uniform vec4 uB; void main(){ vU=uB.zw+position.xy*uB.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(vU,-.30,1.); }',
    fragmentShader: `varying vec2 vU; uniform float uT,uG; uniform vec2 uV; ${GK}
    void main(){ float P=fwidth(vU.x)+1e-4, D=0., E=0., W=0.; for(int i=0;i<6;i++){ float z=fract(uT*.34+float(i)/6.), t=.06+z*.40; vec2 c=uV*t+vec2(0.,-9.*t*t+.35), T=normalize(uV+vec2(0.,-18.*t)), q=vU-c; q=vec2(dot(q,vec2(T.y,-T.x)),dot(q,T)); float r=.22*(1.-.55*z), g=smoothstep(0.,.12,z)*(1.-smoothstep(.78,1.,z)); float d=length(vec2(q.x*(1.+max(0.,q.y)/r*.75),q.y*(q.y>0.?.62:1.)))-r; E=max(E,k(d-.045,P)*g); D=max(D,k(d,P)*g); W=max(W,k(length(q-vec2(-.34,-.05)*r)-r*.28,P)*g); }
      float A=max(D*.95,E*.85)*uG; if(A<.01) discard; vec3 c=mix(vec3(.02,.09,.30),mix(vec3(.24,.74,.95),vec3(.70,.96,1.),.45),D); c=mix(c,vec3(1.),W); gl_FragColor=vec4(c,A);${CS}` });
  YAP.nilufer = v => {
    const g = new THREE.Group(), ic = new THREE.Group(), uz = v.y > 1.2, ya = cisim(sakla('nilG', () => { const L = [[0, yaprakGeo()]]; return birles(L); }), yapMal(), 7), ci = cisim(sakla('nilC', () => { const L = []; cicek(L, 0, 0, 0, 1); return birles(L); }), yapMal(), 5), dm = damMal(), da = new THREE.Mesh(sakla('duzlem', () => new THREE.PlaneGeometry(1, 1)), dm), y = { x: 0, v: 0 }, U = dm.uniforms; let s = 1.3, eg = 0, faz = 0, gy = 0, sap = null, yn = 1;
    ic.add(ya, ci); g.add(ic, da); da.renderOrder = 6; da.frustumCulled = false; if (uz) { sap = cisim(sakla('nilS' + v.y, () => sapGeo(v.y)), yapMal(), 6); g.add(sap); }
    return { grup: g, sifirla(v) { s = v.w / 2; eg = (v.yon - 90) * PI / 180 * .30; yn = v.yon > 90 ? -1 : 1; g.position.set(v.x || 0, v.y || 0, 0); faz = (v.x || 0) * .7; y.x = y.v = 0; gy = 0; const a = v.yon * PI / 180, X = Math.cos(a) * v.guc, Y = Math.sin(a) * v.guc; U.uV.value.set(X, Y); const x1 = X * .46, y1 = Y * .46 - 9 * .2116 + 1.6; U.uB.value.set(Math.abs(x1) + 1.2, y1 + 1, x1 / 2, y1 / 2 - .1); U.uG.value = 1;
        ci.position.set(-yn * .60, .10, -.58); ci.scale.setScalar(kis(1.25 / s, .5, 1)); }, // çiçek arkada, atış yönünün tersinde: iniş yeri boş
      vur() { y.v = -5.2; U.uG.value = 0; },
      guncelle(dt, t, o) { const e = kis(yayAdim(y, 190, 7.5, dt), -.42, .34), n = Math.sin(t * 1.5 + faz), b = o && o.bat || 0; gy = MV.yak(gy, -b, 14, dt); U.uT.value = t + faz; U.uG.value = MV.yak(U.uG.value, 1, 1.6, dt); // o.bat fizikteki batma
        ic.position.set(0, gy + e * .55 + n * .025, 0); ic.rotation.set(.46 + e * .25, 0, eg * 1.25 + n * .012 - yn * e * .18, 'ZXY'); ic.scale.set(s * (1 - e * .12), s * (1 + e * .55) * .92, s * (1 - e * .12)); ci.rotation.z = yn * .10 + Math.sin(t * 1.2 + faz) * .05 - e * .5; if (sap) { sap.scale.set(1 - e * .25, Math.max(.1, 1 + (gy + e * .55) / Math.max(1, g.position.y)), 1); sap.position.y = 0; sap.rotation.z = e * .02; } } };
  }; YAP.nilufer.anahtar = v => v.y > 1.2 ? 'S' + v.y : '';

  /* ---------- SU ---------- */
  const ZO = 1.25, ZD = 3.9, NR = 5, NK = 12; // ZO orta derinlik, ZD yarı derinlik
  const kiyi = (a, X) => { const c = Math.cos(a), s = Math.sin(a), u = 2 / 3.4, d = 1 + .03 * Math.sin(a * 3 + X) + .022 * Math.sin(a * 5 + 1); return [Math.sign(c) * Math.pow(Math.abs(c), u) * X * (1 + .012 * Math.sin(a * 7)), ZO + Math.sign(s) * Math.pow(Math.abs(s), u) * ZD * d]; };
  function suGeo(X) { const n = AZ ? 56 : 84, P = [0, 0, ZO], R = [0], I = []; for (let i = 0; i <= n; i++) { const [x, z] = kiyi(i / n * IKI, X); for (const r of [.90, 1.02]) { P.push(x * r, 0, ZO + (z - ZO) * r); R.push(r); } } for (let i = 0; i < n; i++) { const a = 1 + i * 2, b = a + 2; I.push(0, b, a, a, b, b + 1, a, b + 1, a + 1); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('kn', new THREE.Float32BufferAttribute(R, 1)); g.setIndex(I); return g; }
  function kiyiGeo(X, Y) { // çim sırtı + ıslak kum dudağı + iri çakıllar
    const n = AZ ? 64 : 96, N = [[-.10, -.16], [.02, .02], [.14, .085], [.30, .095], [.46, .03], [.62, -Y * .5], [.74, -Y - .03]], P = [], T = [], I = [], m = N.length;
    for (let i = 0; i <= n; i++) { const a = i / n * IKI, [x, z] = kiyi(a, X), [x2, z2] = kiyi(a + .01, X), l = Math.hypot(x2 - x, z2 - z) || 1, nx = (z2 - z) / l, nz = -(x2 - x) / l, k = 1 + .16 * Math.sin(a * 11) + .10 * Math.sin(a * 17 + 2); N.forEach(([d, h], j) => { P.push(x + nx * d * k, h, z + nz * d * k); T.push(i / n, j / (m - 1)); }); }
    for (let i = 0; i < n; i++) for (let j = 0; j < m - 1; j++) { const a = i * m + j, b = a + m; I.push(a, b, b + 1, a, b + 1, a + 1); }
    let g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2)); g.setIndex(I); g.computeVertexNormals(); let s = 0; for (let i = 0; i <= n; i++) s += g.attributes.normal.getY(i * m + 3); if (s < 0) { for (let i = 0; i < I.length; i += 3) { const t = I[i]; I[i] = I[i + 1]; I[i + 1] = t; } g.setIndex(I); g.computeVertexNormals(); }
    const L = [[0, g]], tas = Math.round(X * 1.5) + 6; for (let i = 0; i < tas; i++) { const h = Math.sin(i * 78.2 + X) * .5 + .5, h2 = Math.sin(i * 41.7 + 2) * .5 + .5, a = (i + h * .7) / tas * IKI, [x, z] = kiyi(a, X), r = .15 + .17 * h2, d = 1 + .32 / X; L.push([1 + i % 3, new THREE.SphereGeometry(r, AZ ? 9 : 14, AZ ? 6 : 9), M(x * d, .02, ZO + (z - ZO) * (1 + .13), 0, h * 3, 0, 1.25, .72, 1)]); } return birles(L);
  }
  const kiyiMal = () => sakla('kiyiM', () => MV.boya({ isl: .1, desen: `${ID}
    if(id<.5){ float n=gr(p.xz*2.3), m=gr(p.xz*vec2(7.,3.)); c=mix(R(146.,216.,104.),R(84.,186.,112.),smoothstep(.42,1.,b+.25*(n-.5))); c=mix(c,R(190.,236.,122.),ks(.66,m)*.55*(1.-b)); c=mix(c,mix(R(255.,226.,170.),R(236.,190.,140.),ks(.5,m)),1.-ks(.27+.06*n,b)); c=mix(c,R(196.,146.,118.),1.-ks(.11,b)); isl=0.; }
    else { vec3 k=id<1.5?R(196.,186.,222.):id<2.5?R(240.,214.,206.):R(164.,196.,214.); c=mix(k,k*.80,ks(.55,gr(p.xy*5.+p.z*3.))*.7); c=mix(c,R(140.,206.,110.),ks(.10,p.y)*ks(.45,gr(p.xz*4.))*.75); isl=.35; }` }));
  const suMal = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: { value: 0 }, uH: { value: Array.from({ length: NR }, () => new THREE.Vector4(0, 0, 9, 0)) }, uK: { value: Array.from({ length: NK }, () => new THREE.Vector4(0, 0, 0, 0)) }, uO: MV.ortam }, vertexShader: 'attribute float kn; varying vec2 vU; varying float vK; void main(){ vU=position.xz; vK=kn; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 vU; varying float vK; uniform float uT; uniform vec4 uH[${NR}], uK[${NK}]; uniform vec3 uO;
    float hs(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float gr(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); }
    float ks(float e,float x){ float w=length(vec2(dFdx(x),dFdy(x)))*.8+1e-5; return smoothstep(e-w,e+w,x); }
    void main(){ vec2 q=vU; float dl=.10*sin(q.x*1.3+uT*.9)+.07*sin(q.x*2.9-uT*1.3+q.y); float der=smoothstep(-2.6,4.6,q.y+dl);
      vec3 c=mix(vec3(.18,.72,.74),vec3(.02,.36,.50),der*.85); c=mix(c,vec3(.95,.52,.68),(1.-smoothstep(-2.2,-.4,q.y+dl*2.))*.42);                   // arkada pembe gök yansıması, önde derin turkuaz
      float n=gr(vec2(q.x*.55+uT*.10,q.y*1.7+dl*2.)), m=gr(vec2(q.x*.8-uT*.13+7.,q.y*2.4)); c=mix(c,vec3(.26,.84,.80),ks(.60,n)*.42); c=mix(c,vec3(.02,.30,.46),ks(.68,m)*.30);
      float y=q.y*2.1+dl*1.6, sr=floor(y), u=q.x*.42+hs(vec2(sr,3.))*9.+uT*(.05+.05*hs(vec2(sr,1.))), ka=hs(vec2(floor(u),sr)), f=fract(u); float cz=(abs(fract(y)-.5)-.085*sin(3.1416*clamp((f-.15)/(.25+.45*ka),0.,1.))); c=mix(c,vec3(.86,1.,.98),(1.-ks(0.,cz))*step(.50,ka)*step(.15,f)*step(f,.40+.45*ka)*.85);   // boyalı ışık çizgileri
      for(int i=0;i<${NR};i++){ vec4 h=uH[i]; if(h.z>1.8) continue; float l=length((q-h.xy)*vec2(1.,1.25)), r=.35+h.z*2.7, w=.16*(1.-h.z/1.8); float d=min(abs(l-r)-w,abs(l-r*.58)-w*.7); c=mix(c,vec3(.95,1.,1.),(1.-ks(0.,d))*h.w*(1.-smoothstep(1.,1.8,h.z))); }
      for(int i=0;i<${NK};i++){ vec4 h=uK[i]; if(h.y<=0.) continue; vec2 e=abs(q-vec2(h.x,0.))-vec2(h.y,h.z); float l=length(max(e,0.))+min(max(e.x,e.y),0.); l+=.035*sin(q.x*6.+uT*2.2)+.03*sin(q.y*7.-uT*1.7); c=mix(c,vec3(.02,.27,.42),(1.-ks(.34,l))*.35); c=mix(c,vec3(.95,1.,1.),1.-ks(.03,abs(l-.15)-.035)); }              // suda duranların çevresinde köpük
      float ke=vK+.012*sin(q.x*3.+uT*1.4); c=mix(c,vec3(.80,.98,.94),ks(.952,ke)*.85); c=mix(c,vec3(.30,.80,.78),ks(.978,ke)*.6);
      gl_FragColor=vec4(c*uO,.93);${CS}` });
  /* sıçrama: iki yana açılan damla tacı */
  const sicMal = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uS: { value: 0 }, uP: { value: 1 }, uI: { value: 0 } }, vertexShader: 'varying vec2 vU; void main(){ vU=vec2(position.x*7.,(position.y+.5)*4.4-.2); gl_Position=projectionMatrix*modelViewMatrix*vec4(vU,0.,1.); }',
    fragmentShader: `varying vec2 vU; uniform float uS,uP,uI; ${GK}
    void main(){ float P=fwidth(vU.x)+1e-4, z=uS, d=9., w=9.; for(int i=0;i<13;i++){ float f=float(i), s=(f-6.)/6., hy=(4.6+2.6*fract(f*.618))*uP*(1.-.45*abs(s)), hx=s*3.6*uP+uI*1.6; vec2 c=vec2(s*.55+hx*z*1.15,.12+hy*z*1.15-8.5*z*z); float r=(.10+.11*fract(f*.37+.2))*(1.-z*.9)*(.7+.3*uP); vec2 q=vU-c; d=min(d,length(q)-r); w=min(w,length(q-vec2(-.3,.3)*r)-r*.35); }
      float hz=sin(min(1.,z*2.4)*3.1416), W=(.75+2.1*z)*uP, e=(vU.x-uI*.15)/W, y0=-.15*sqrt(max(0.,1.-e*e)); if(abs(e)<1.&&hz>.02){ float h=1.25*uP*hz*(.52+.48*pow(abs(cos(e*6.2832*.75)),2.2))*sqrt(max(0.,1.-e*e)); float t=(vU.y-h)*.30; d=min(d,max(t,max(y0-vU.y,(abs(e)-1.)*W))); } // dilimli su tacı
      float ic=k(d,P), dis=k(d-.045,P); if(dis<.01) discard; vec3 c=mix(vec3(.46,.88,.95),vec3(1.),clamp(vU.y*.45,0.,.7)); c=mix(c,vec3(1.),k(w,P)); gl_FragColor=vec4(mix(vec3(.02,.12,.32),c,ic),dis*(1.-smoothstep(.75,.95,z)));${CS}` });
  /* köprünün arkasındaki taş ayaklar */
  const kopMal = () => sakla('kopM', () => MV.boya({ isl: .1, desen: `${ID} vec2 q=vec2(p.x+p.z*.6,p.y); float sr=floor(q.y*1.5), u=q.x*1.15+.5*mod(sr,2.); vec2 f=abs(vec2(fract(u),fract(q.y*1.5))-.5); float h=hs(vec2(floor(u),sr)); c=mix(R(172.,166.,214.),R(148.,146.,200.),h); c=mix(c,R(190.,190.,228.),ks(.6,gr(p.xy*3.))*.4); c=mix(c,R(104.,98.,160.),max(ks(.455,f.x),ks(.44,f.y))*.8); c=mix(c,R(116.,190.,130.),(1.-ks(.55+.35*gr(p.xz*3.+p.x),p.y))*.8);` }));
  function kopGeo(b, x) { const [x0, x1, y] = b, n = Math.max(2, Math.round((x1 - x0) / 4.4) + 1), L = []; for (let i = 0; i < n; i++) { const X = x0 + .5 + (x1 - x0 - 1) * i / (n - 1) - x; L.push([0, kutu(.95, y + .1, .8, .14, .03), M(X, y / 2, -1.25)], [0, kutu(1.5, .42, 1.05, .12, .03), M(X, y - .16, -1.2)]); } return birles(L); }

  const poz = { x: 0, y: 0, a: 0 };
  YAP.su = v => {
    const g = new THREE.Group(), X = v.w / 2, ad = v.w + '_' + v.y, sm = suMal(), su = new THREE.Mesh(sakla('suG' + v.w, () => suGeo(X)), sm), ky = cisim(sakla('kiyG' + ad, () => kiyiGeo(X, v.y)), kiyiMal(), 5), U = sm.uniforms, SI = [0, 1].map(() => { const m = sicMal(), a = new THREE.Mesh(sakla('duzlem', () => new THREE.PlaneGeometry(1, 1)), m); a.visible = false; a.renderOrder = 9; a.frustumCulled = false; a.t = 9; return a; }); let hi = 0, si = 0, x0 = 0, Y = .4, kg = 0;
    su.renderOrder = -4; g.add(su, ky, SI[0], SI[1]); if (v.kopru) g.add(cisim(sakla('kopG' + v.kopru.join('_'), () => kopGeo(v.kopru, v.x)), kopMal(), 6));
    const halka = (x, guc) => { const h = U.uH.value[hi = (hi + 1) % NR]; h.set(x - x0, 0, 0, guc); };
    if (v.kopru) g.children[g.children.length - 1].position.y = -v.y;
    return { grup: g, sifirla(v) { x0 = v.x || 0; Y = v.y; g.position.set(x0, Y, 0); for (const h of U.uH.value) h.z = 9; for (const s of SI) { s.visible = false; s.t = 9; } kg = 2; },
      vur(o) { if (!o || o.x === undefined) return; const p = o.ne === 'sek' ? .95 : o.piril ? .72 : .6; halka(o.x, 1); const s = SI[si = 1 - si]; s.t = 0; s.visible = true; s.position.set(o.x - x0, 0, .95); s.material.uniforms.uP.value = p; s.material.uniforms.uI.value = o.ne === 'sek' ? 1 : 0; },
      guncelle(dt, t, o, D) {
        U.uT.value = t; for (const h of U.uH.value) if (h.z < 2) h.z += dt; for (const s of SI) if (s.visible) { s.t += dt; s.material.uniforms.uS.value = s.t; if (s.t > .95) s.visible = false; }
        const u = D && D.ucan; if (o && o.yuzen && u && (kg -= dt) < 0) { kg = .5; halka(u.g.x, .55); }
        let n = 0; const K = U.uK.value; if (D && D.blok) { for (const b of D.blok) if (n < NK && b.canli && b.g.y0 < Y - .02 && b.g.y1 > Y && b.g.x > x0 - X && b.g.x < x0 + X) { D.poz(b, poz); const w = Math.abs(Math.cos(poz.a)) * b.v.w + Math.abs(Math.sin(poz.a)) * (b.v.h || b.v.w); K[n++].set(poz.x - x0, w / 2, .5, 0); } for (const a of D.ark) if (n < NK && !a.kurtuldu && a.g.y0 < Y - .05 && a.g.x > x0 - X && a.g.x < x0 + X) K[n++].set(a.g.x - x0, .55, .35, 0); if (u && n < NK && o && o.yuzen) K[n++].set(u.g.x - x0, .6, .35, 0); } for (; n < NK; n++) K[n].y = 0;
      } };
  }; YAP.su.anahtar = v => v.w + '_' + v.y + (v.kopru ? v.kopru.join('_') : '');
})();
