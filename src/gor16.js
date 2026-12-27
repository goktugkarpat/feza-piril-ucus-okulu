/* Safari düzeneklerinin görünüşü: `sarmasik` (akasya dalından sarkan çiçekli asma) ve `hortum` (eyerli, gülen fil + su). Yalnız görünüş; fizik duz16.js'te. Sahibi: bolum16. */
(function () {
  'use strict';
  const Q = MV.duzenek; if (!Q) return; const { YAP, OLCU, cisim, sakla, birles, M, ID } = Q, AZ = !MV.pc, PI = Math.PI, IKI = PI * 2, kis = MV.kis;
  OLCU.sarmasik = { boy: 4 }; OLCU.hortum = { w: 5.6, a: 0 };
  function Yay(k, s) { this.x = 0; this.v = 0; this.k = k; this.s = s; } Yay.prototype.git = function (dt) { let n = Math.max(1, Math.ceil(dt / .008)); const h = dt / n; while (n-- > 0) { this.v += (-this.k * this.x - this.s * this.v) * h; this.x += this.v * h; } return this.x; };
  const MUR = 'const vec3 MUR=vec3(.0242,.0075,.0513);';

  /* ---------- ASMA + AKASYA ---------- */
  /* xy düzleminde eğri boru: N noktalar [x,y,z], r(t) yarıçap; uçları kapalı */
  function boru(N, r, n, k) {
    const e = new THREE.CatmullRomCurve3(N.map(p => new THREE.Vector3(...p))), P = [], D = [], U = [], I = [], p = new THREE.Vector3(), t = new THREE.Vector3(); n = AZ ? Math.ceil(n * .6) : n;
    for (let i = 0; i <= n; i++) { const q = i / n, y = Math.max(.002, r(q)); e.getPointAt(q, p); e.getTangentAt(q, t); const l = Math.hypot(t.x, t.y) || 1, nx = -t.y / l, ny = t.x / l; for (let j = 0; j <= k; j++) { const a = j / k * IKI, c = Math.cos(a), s = Math.sin(a); P.push(p.x + nx * c * y, p.y + ny * c * y, p.z + s * y); D.push(nx * c, ny * c, s); U.push(j / k, q); } }
    for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const a = i * (k + 1) + j, b = a + k + 1; I.push(a, a + 1, b, a + 1, b + 1, b); }
    const g = new THREE.BufferGeometry(), F = (a, c) => new THREE.Float32BufferAttribute(a, c); g.setAttribute('position', F(P, 3)); g.setAttribute('normal', F(D, 3)); g.setAttribute('uv', F(U, 2)); g.setIndex(I); return g;
  }
  /* yayvan yaprak kümesi: kabarık toplar, altı yassı; yüzeyi yuzey() örer (w yarı en, h yükseklik) */
  function kume(w, h, n, r, faz) {
    const T = []; for (let i = 0; i < n; i++) { const q = i / (n - 1) * 2 - 1; T.push([q * w, .06 * Math.sin(i * 2.1 + faz), .10 * Math.cos(i * 1.7), r * (.92 + .16 * Math.sin(i * 2.9 + faz)) * (1 - .22 * q * q)]); }
    for (let i = 0; i < n - 1; i++) { const q = (i + .5) / (n - 1) * 2 - 1; T.push([q * w * .84, h * (1 - q * q * .8) + .05 * Math.sin(i * 3.3 + faz), -.05, r * (.95 + .14 * Math.sin(i * 2.3 + faz + 1))]); if (i % 2) T.push([q * w * .55, h * 1.75 * (1 - q * q * .7), -.1, r * .86]); }
    const f = (x, y, z) => { let d = 9; for (const [a, b, c, q] of T) d = bir(d, Math.hypot(x - a, y - b, (z - c) * .9) - q, .10); return -bir(-d, y + r * .42, .22); }, X = w + r + .25, [P, I] = yuzey(f, -X, -r, -r - .5, X, h * 1.8 + r + .25, r + .5, AZ ? .13 : .095), g = new THREE.BufferGeometry(), nk = P.length / 3;
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(nk * 2), 2)); g.setIndex(I); g.computeVertexNormals(); return g;
  }
  const agacGeo = Y => { // yerel (0,0) = asmanın bağı, yer = -Y
    const L = [], T = [[-2.85, -Y - .1, -1.5], [-2.85, -Y + .9, -1.5], [-3.3, -Y * .55, -1.5], [-2.75, -Y * .22, -1.4], [-1.5, -.40, -1.0], [-.1, .12, -.35], [1.0, .55, -.6]];
    L.push([0, boru(T, q => .2 + .30 * Math.pow(1 - q, 1.4) + .30 * Math.exp(-q * 22) - .16 * MV.yum(.9, 1, q), 44, 14)], [0, boru([[-2.95, -Y * .29, -1.45], [-3.45, -Y * .13, -1.5], [-3.9, .8, -1.5]], q => .26 - .12 * q, 12, 10)]);
    L.push([1, kume(2.35, .42, 7, .50, 0), M(-.35, .78, -1.1)], [1, kume(1.2, .30, 4, .44, 2), M(-3.75, 1.05, -1.6)], [1, kume(1.2, .34, 4, .46, 4), M(-1.05, 1.95, -1.9)]);
    return birles(L);
  };
  const agacMal = () => sakla('safAgacM', () => MV.boya({ isl: .12, yum: .05, bas: MUR, desen: `${ID}
    if(id<.5){ float s=gr(vec2(a*9.,b*22.)), y=fract(a*5.+gr(vec2(b*9.,a*3.))*1.6); c=mix(R(214.,142.,92.),R(172.,98.,74.),ks(.5,s)*.6); c=mix(c,R(108.,56.,58.),(1.-ks(.085,abs(y-.5)))*step(.35,gr(vec2(floor(a*5.)*7.,b*14.)))*.75); c=mix(c,R(240.,186.,122.),ks(.72,s)*.5); }
    else { duz=.55; float u=smoothstep(-.75,.75,vNo.y); c=mix(R(104.,158.,72.),R(196.,220.,100.),u); vec2 q=p.xy*2.1+vec2(p.z*.9,p.z*.5), i=floor(q); float en=9.; vec2 yy=vec2(0.); for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++){ vec2 h=i+vec2(x,y), o=h+.5+.34*vec2(hs(h)-.5,hs(h+7.)-.5)-q; float an=hs(h+3.)*2.4-1.2; o=vec2(o.x*cos(an)-o.y*sin(an),o.x*sin(an)+o.y*cos(an)); float d=length(o*vec2(1.,1.8)); if(d<en){ en=d; yy=vec2(hs(h+5.),o.y); } }
      float ya=1.-ks(.44,en); c=mix(c*.70,mix(c*1.06,R(240.,236.,130.),step(.70,yy.x)*.55*u),ya); c=mix(c,c*.72,(1.-ks(.05,abs(yy.y)))*ya*.35); }` }));
  /* asma: burgulu iki gövde, yuvarlak yapraklar, çiçekler, ucunda tutunma halkası; şekil 0 = yay gibi bükülme */
  function asmaGeo(L0) {
    const uc = L0 - .62, L = [], n = Math.round(uc * 9), S = f => { const N = []; for (let i = 0; i <= n; i++) { const q = i / n; N.push([Math.sin(q * uc * 3.4 + f) * .085, .15 - q * (uc + .1), Math.cos(q * uc * 3.4 + f) * .085]); } return N; };
    L.push([0, boru(S(0), () => .10, n * 2, 8)], [1, boru(S(PI), () => .085, n * 2, 8)], [0, new THREE.TorusGeometry(.40, .095, 10, 30), M(0, -uc - .36, 0)], [1, new THREE.SphereGeometry(.17, 14, 10), M(0, -uc + .02, 0, 0, 0, 0, 1.1, .8, 1.1)]);
    const kan = (x, y, z, a, b) => L.push([2, new THREE.SphereGeometry(1, AZ ? 9 : 14, AZ ? 7 : 10), M(x, y, z, 0, 0, a, b, b * .58, b * .24)]);
    for (let i = 0, y = .35; y < uc - .15; i++, y += .52) { const s = i % 2 ? 1 : -1, b = .27 + .05 * Math.sin(i * 2.3); kan(s * (.12 + b * .8), -y, .10, s > 0 ? -.5 : PI + .5, b); if (i % 3 === 1) kan(-s * .30, -y - .16, -.05, -s > 0 ? -.2 : PI + .2, b * .8); }
    const cic = (x, y, z, b, id) => { for (let i = 0; i < 5; i++) { const a = i / 5 * IKI + PI / 2; L.push([id, new THREE.SphereGeometry(1, 10, 8), M(x + Math.cos(a) * b, y + Math.sin(a) * b, z, 0, 0, a, b * .78, b * .62, b * .3)]); } L.push([5, new THREE.SphereGeometry(b * .5, 10, 8), M(x, y, z + b * .2)]); };
    cic(.10, -uc + .06, .22, .20, 3); for (let i = 0, y = 1.1; y < uc - .7; i++, y += 1.55) cic(i % 2 ? .13 : -.13, -y, .2, .16, i % 2 ? 3 : 4);
    const g = birles(L), p = g.attributes.position, d = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const q = kis(-p.getY(i) / L0, 0, 1); d[i * 3] = Math.sin(q * PI) * 1; d[i * 3 + 1] = 0; } g.morphAttributes.position = [new THREE.Float32BufferAttribute(d, 3)]; g.morphTargetsRelative = true; g.boundingSphere.radius += 1; return g;
  }
  const asmaMal = () => sakla('safAsmaM', () => MV.boya({ isl: .35, yum: .05, bas: MUR, desen: `${ID}
    if(id<1.5){ vec3 k=id<.5?R(112.,186.,74.):R(152.,212.,88.); float s=fract(b*26.+a); c=mix(k,k*.72,(1.-ks(.10,abs(s-.5)))*.7); c=mix(c,R(210.,240.,130.),ks(.7,gr(vec2(a*4.,b*30.)))*.5); }
    else if(id<2.5){ vec2 q=vec2((a-.5)*2.,(b-.5)*2.); c=mix(R(74.,164.,72.),R(154.,218.,88.),smoothstep(-.6,.8,vNo.y+vNo.x*.3)); c=mix(c,R(44.,118.,66.),(1.-ks(.08,abs(q.y)))*step(.2,vNo.z)*.6); }
    else if(id<3.5){ c=mix(R(255.,112.,136.),R(255.,186.,186.),ks(.5,a)); }
    else if(id<4.5){ c=mix(R(255.,164.,66.),R(255.,216.,120.),ks(.5,a)); }
    else { c=mix(R(255.,206.,60.),R(255.,244.,150.),ks(.6,vNo.y)); isl=.6; }` }));
  YAP.sarmasik = v => {
    const g = new THREE.Group(), kol = new THREE.Group(), Y = v.y || 12, L = v.boy || 4, a = v.agac === 0 ? null : cisim(sakla('safAgac' + Y, () => agacGeo(Y)), agacMal(), 7), s = cisim(sakla('safAsma' + L, () => asmaGeo(L)), asmaMal(), 6), y = new Yay(26, 1.7), b = new Yay(60, 5);
    s.children.forEach(c => c.updateMorphTargets()); s.children[1].morphTargetInfluences = s.children[0].morphTargetInfluences; const mi = s.children[0].morphTargetInfluences; kol.add(s); if (a) g.add(a); g.add(kol); let yon = 1, faz = 0, th = 0, once = 0, hiz = 0;
    return { grup: g, sifirla(v) { yon = v.yon || 1; faz = (v.x || 0) * .7; g.position.set(v.x || 0, v.y || 0, 0); y.x = y.v = b.x = b.v = 0; th = once = hiz = 0; mi[0] = 0; if (a) a.scale.x = v.agac === 1 ? -1 : 1; },
      vur(o) { if (o && o.ne === 'tut') b.v += 3; },
      guncelle(dt, t, o) {
        const n = Math.sin(t * 1.25 + faz) * .045 + Math.sin(t * .7 + faz * 2) * .02; let q;
        if (o && o.durum === 1) { q = o.th * yon; if (dt > 0) hiz = MV.yak(hiz, (q - th) / dt, 25, dt); y.x = q - n; y.v = kis(hiz, -5, 5); once = 1; } else { if (once) { once = 0; y.v = kis(hiz, -4, 4); } q = n + y.git(dt); hiz = MV.yak(hiz, y.v, 12, dt); }
        th = q; kol.rotation.z = q; b.v += -hiz * dt * 6; mi[0] = kis(b.git(dt) + Math.sin(t * 1.6 + faz) * .05, -.55, .55); // gövde geriden gelir, yay gibi bükülür
      } };
  }; YAP.sarmasik.anahtar = v => [v.y || 12, v.boy || 4, v.agac === 0 ? 0 : 1].join('_');

  /* ---------- FİL ----------
     Gövde uzaklık alanından örülür (tek ağ); yüz, eyer örtüsü, kulak içi ve tırnaklar boyayla. Birim: en 5.6, ayak -2.24, sağa bakar. */
  const bir = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
  const el = (x, y, z, E) => { const a = (x - E[0]) / E[3], b = (y - E[1]) / E[4], c = (z - E[2]) / E[5], k = Math.sqrt(a * a + b * b + c * c), m = Math.sqrt(a * a / (E[3] * E[3]) + b * b / (E[4] * E[4]) + c * c / (E[5] * E[5])) || 1e-6; return k * (k - 1) / m; };
  const kon = (x, y, z, A, B) => { const dx = B[0] - A[0], dy = B[1] - A[1], dz = B[2] - A[2], t = kis(((x - A[0]) * dx + (y - A[1]) * dy + (z - A[2]) * dz) / (dx * dx + dy * dy + dz * dz), 0, 1); return Math.hypot(x - A[0] - dx * t, y - A[1] - dy * t, z - A[2] - dz * t) - (A[3] + (B[3] - A[3]) * t); };
  const KULAK = [-.02, .74, 1.24, .92, 1.10, .21], KUL2 = [2.42, 1.10, -.62, .62, .92, .16];
  const alanYap = a => { const c = Math.cos(a), s = Math.sin(a), H = [[1.92, .30, .78, .56], [2.36, -.22, .84, .47], [2.80, -.20, .66, .39], [2.95 + c * .30, .12 + s * .30, .42, .35], [2.95 + c * .66, .15 + s * .66, .32, .36]], ux = 2.95 + c * 1.0, uy = .15 + s * 1.0;
    return (x, y, z) => {
      let d = el(x, y, z, [-.75, .12, 0, 1.75, 1.45, 1.25]); d = bir(d, el(x, y, z, [1.18, .74, .10, 1.26, 1.22, 1.12]), .3);
      let b = Math.min(kon(x, y, z, [-1.72, -.7, .55, .60], [-1.76, -1.8, .62, .56]), kon(x, y, z, [.32, -.7, .62, .58], [.34, -1.8, .70, .55])); b = Math.min(b, kon(x, y, z, [-.98, -.7, -.62, .56], [-.98, -1.7, -.66, .52]), kon(x, y, z, [1.04, -.6, -.5, .54], [1.10, -1.7, -.55, .50])); b = Math.max(b, -2.24 - y); d = bir(d, b, .22);
      let h = 9; for (let i = 0; i < 4; i++) h = bir(h, kon(x, y, z, H[i], H[i + 1]), .10); h = Math.max(h, (x - 2.95) * c + (y - .15) * s - .86); d = bir(d, h, .20); d = -bir(-d, Math.hypot(x - ux, y - uy, (z - .30)) - .27, .06);
      d = bir(d, el(x, y, z, KULAK), .10); d = bir(d, el(x, y, z, KUL2), .06); d = bir(d, kon(x, y, z, [-2.36, .5, 0, .13], [-2.82, -.22, .1, .09]), .1); d = bir(d, el(x, y, z, [-2.88, -.42, .1, .17, .27, .17]), .05);
      d = bir(d, kon(x, y, z, [1.30, 1.8, .15, .17], [1.52, 2.24, .2, .07]), .10); d = bir(d, kon(x, y, z, [1.12, 1.8, .15, .16], [1.02, 2.20, .2, .06]), .08); return d; }; };
  function yuzey(f, x0, y0, z0, x1, y1, z1, h) { // hücre başına bir nokta, yüzeye oturtulur (gor8'deki yöntem)
    const X = Math.ceil((x1 - x0) / h), Y = Math.ceil((y1 - y0) / h), Z = Math.ceil((z1 - z0) / h), a = X + 1, b = a * (Y + 1), F = new Float32Array(b * (Z + 1)), id = new Int32Array(b * (Z + 1)).fill(-1), P = [], I = []; for (let k = 0, i = 0; k <= Z; k++) for (let j = 0; j <= Y; j++) for (let l = 0; l <= X; l++) F[i++] = f(x0 + l * h, y0 + j * h, z0 + k * h);
    const KN = [[0, 1], [0, a], [0, b], [1, 1 + a], [1, 1 + b], [a, a + 1], [a, a + b], [b, b + 1], [b, b + a], [1 + a, 1 + a + b], [1 + b, 1 + a + b], [a + b, 1 + a + b]], yer = i => [i % a, Math.floor(i / a) % (Y + 1), Math.floor(i / b)], e = .004;
    for (let k = 0; k < Z; k++) for (let j = 0; j < Y; j++) for (let l = 0; l < X; l++) { const i = l + j * a + k * b; let n = 0, sx = 0, sy = 0, sz = 0; for (const [p, q] of KN) { const u = F[i + p], w = F[i + q]; if (u < 0 === w < 0) continue; const t = u / (u - w), A = yer(p), B = yer(q); sx += A[0] + (B[0] - A[0]) * t; sy += A[1] + (B[1] - A[1]) * t; sz += A[2] + (B[2] - A[2]) * t; n++; } if (!n) continue;
      let x = x0 + (l + sx / n) * h, y = y0 + (j + sy / n) * h, z = z0 + (k + sz / n) * h; for (let s = 0; s < 3; s++) { const d = f(x, y, z), gx = (f(x + e, y, z) - d) / e, gy = (f(x, y + e, z) - d) / e, gz = (f(x, y, z + e) - d) / e, m = gx * gx + gy * gy + gz * gz || 1, c = kis(d / m, -h * .4, h * .4); x -= gx * c; y -= gy * c; z -= gz * c; } id[i] = P.length / 3; P.push(x, y, z); }
    const dort = (p, q, r, s, t) => t ? I.push(p, q, r, p, r, s) : I.push(p, r, q, p, s, r);
    for (let k = 1; k < Z; k++) for (let j = 1; j < Y; j++) for (let l = 1; l < X; l++) { const i = l + j * a + k * b, ic = F[i] < 0; if (ic !== F[i + 1] < 0) dort(id[i - a - b], id[i - b], id[i], id[i - a], ic); if (ic !== F[i + a] < 0) dort(id[i - 1 - b], id[i - 1], id[i], id[i - b], ic); if (ic !== F[i + b] < 0) dort(id[i - 1 - a], id[i - a], id[i], id[i - 1], ic); }
    return [P, I];
  }
  function filGeo(a) {
    const [P, I] = yuzey(alanYap(a), -3.2, -2.42, -1.6, 4.2, 2.45, 1.7, AZ ? .10 : .09), g = new THREE.BufferGeometry(), n = P.length / 3; g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(n * 2), 2)); g.setIndex(I); g.computeVertexNormals();
    const MP = [], sekil = fn => { const q = new Float32Array(n * 3), v = [0, 0, 0]; for (let i = 0; i < n; i++) { v[0] = P[i * 3]; v[1] = P[i * 3 + 1]; v[2] = P[i * 3 + 2]; fn(v); for (let j = 0; j < 3; j++) q[i * 3 + j] = v[j] - P[i * 3 + j]; } MP.push(new THREE.Float32BufferAttribute(q, 3)); }; const c = Math.cos(a), s = Math.sin(a);
    sekil(v => { const [x, y, z] = v, d = el(x, y, z, KULAK), w = (1 - MV.yum(.02, .22, d)) * MV.yum(.75, -.7, x) * MV.yum(1.0, 1.15, z); v[0] += .34 * w; v[2] += .55 * w; const e = (1 - MV.yum(.02, .2, el(x, y, z, KUL2))) * MV.yum(2.2, 2.95, x); v[0] -= .22 * e; }); // 0: kulaklar öne çırpar
    sekil(v => { const w = MV.yum(2.45, 3.0, v[0]), t = (v[0] - 2.95) * c + (v[1] - .15) * s, m = -(v[0] - 2.95) * s + (v[1] - .15) * c; if (w > 0 && v[1] < 1.05 && v[2] > -.2) { const k = Math.exp(-Math.pow((t - .3) / .32, 2)) * .34 * w; v[0] += -s * m * k * 2.2; v[1] += c * m * k * 2.2; v[2] += (v[2] - .35) * k * 2; } const y = Math.exp(-Math.pow((v[0] - 1.25) / .6, 2) - Math.pow((v[1] - .25) / .5, 2)) * MV.yum(.4, .9, v[2]); v[2] += .28 * y; v[1] -= .05 * y; }); // 1: su dolar, hortum ve yanak şişer
    sekil(v => { const w = MV.yum(-2.25, -2.8, v[0]) * MV.yum(.6, .3, v[1]); v[1] += .55 * w; v[0] -= .12 * w; }); // 2: kuyruk kalkar
    g.morphAttributes.position = MP; g.morphTargetsRelative = true; MV.yumusakN(g); g.computeBoundingSphere(); g.boundingSphere.radius *= 1.15; return g;
  }
  const filMal = () => { const u = { uK: { value: 1 }, uB: { value: new THREE.Vector2() }, uS: { value: 0 } }; return MV.boya({ isl: .42, yum: .05, u, bas: `${MUR}
    float elp(vec3 p,vec3 m,vec3 r){ vec3 q=(p-m)/r; float k=length(q); return k*(k-1.)/max(length(q/r),1e-4); }
    float yld(vec2 p,float r){ const vec2 a=vec2(.809017,-.587785),b=vec2(-.809017,-.587785); p.x=abs(p.x); p-=2.*max(dot(a,p),0.)*a; p-=2.*max(dot(b,p),0.)*b; p.x=abs(p.x); p.y-=r; vec2 ba=.56*vec2(-a.y,a.x)-vec2(0.,1.); float h=clamp(dot(p,ba)/dot(ba,ba),0.,r); return length(p-ba*h)*sign(p.y*ba.x-p.x*ba.y); }
    void gozc(inout vec3 c,inout float isl,vec2 q,vec2 r,float k,vec2 bak){ vec2 e=q/vec2(r.x,r.y*max(k,.08)); float d=length(e)-1.;
      if(k>.16){ c=mix(c,MUR,1.-ks(.15,d)); float ic=1.-ks(0.,d); c=mix(c,vec3(1.),ic); vec2 i=(q-bak*r)/(r*vec2(.78,.82)); float l=length(i), g=ic*(1.-ks(1.,l)); c=mix(c,mix(R(236.,150.,64.),R(120.,58.,40.),smoothstep(-.7,.5,i.y)),g); c=mix(c,MUR,ic*(1.-ks(.64,l))); c=mix(c,vec3(1.),ic*(1.-ks(.33,length(i-vec2(-.30,.42))))); c=mix(c,vec3(1.),ic*(1.-ks(.16,length(i-vec2(.36,-.38))))); if(d<.2) isl=0.; }
      else { float y=abs(q.y-(.42*r.y-q.x*q.x*1.7))-.036; c=mix(c,MUR,(1.-ks(0.,y))*(1.-ks(r.x*.95,abs(q.x)))); } }`, desen: `
    vec3 u1=R(178.,168.,222.), u2=R(136.,122.,192.), u3=R(214.,206.,244.); float n=gr(p.xy*1.5+p.z); c=mix(u2,u1,smoothstep(-1.9,.6,p.y+.2*n)); c=mix(c,u3,smoothstep(.9,2.,p.y)*.6); c=mix(c,c*.90,ks(.62,n)*.4);
    float ku=elp(p,vec3(${KULAK.slice(0, 3).join()}),vec3(${KULAK.slice(3).join()})), kon=step(1.02,p.z)*(1.-ks(.10,ku)); bool hor=p.x>2.25&&p.y<.95&&p.z>-.12;
    if(kon<.5&&p.x<.9&&p.y>-.62){ // eyer örtüsü
      vec2 q=vec2(p.x+1.18,p.y); float en=.74-.05*sin(p.y*2.), al=-.34+.10*cos(q.x*8.5), d=max(abs(q.x)-en,al-p.y); float f=1.-ks(0.,d); vec3 o=mix(R(255.,104.,92.),R(226.,62.,92.),smoothstep(.6,-.4,p.y)); o=mix(o,R(255.,206.,78.),ks(-.17,d)); o=mix(o,R(196.,108.,40.),(1.-ks(.018,abs(d+.17)))*.8); if(p.z>0.) o=mix(o,R(255.,224.,110.),1.-ks(0.,yld(q-vec2(-.18,.42),.26))); c=mix(c,MUR,1.-ks(.038,abs(d))); c=mix(c,o,f*(1.-(1.-ks(.038,abs(d))))); }
    if(kon>.5){ float k=1.-ks(-.055,ku); vec2 q=(p.xy-vec2(-.02,.72))/vec2(.66,.82); vec3 pe=mix(R(255.,186.,196.),R(244.,138.,172.),smoothstep(.2,1.,length(q-vec2(.25,.1)))); c=mix(c,pe,1.-ks(1.,length(q))); }
    if(p.z<-.35&&p.x>1.9&&p.y>.15){ vec2 q=(p.xy-vec2(2.46,1.10))/vec2(.40,.66); c=mix(c,R(244.,150.,180.),1.-ks(1.,length(q))); }
    if(hor){ float t=p.x*1.0-p.y*.25, l=abs(fract(t*4.6)-.5); c=mix(c,u2*.86,(1.-ks(.07,l))*step(.2,vNo.z+vNo.y*.6)*.55*(1.-step(3.5,p.x))); c=mix(c,R(250.,170.,190.),ks(3.62,p.x)*.75); }
    if(p.y<-1.72&&p.x<1.8){ float x=p.x<-1.4?p.x+1.76:p.x<-.6?p.x+.98:p.x<.7?p.x-.34:p.x-1.10; float t=1e2; for(int i=-1;i<=1;i++) t=min(t,length((vec2(x-.10-float(i)*.30,p.y+2.18))/vec2(.13,.24))-1.); if(vNo.z>.0){ c=mix(c,MUR,(1.-ks(.22,t))*.8); c=mix(c,R(255.,244.,222.),1.-ks(0.,t)); } }
    if(p.x<-2.66&&p.y<-.14) c=mix(u2,R(92.,72.,146.),.8); if(p.y>1.98&&p.x>.9) c=R(110.,88.,170.);
    if(p.z>.25&&p.x>.8&&p.x<2.6&&!(kon>.5)){
      { float y=length((p.xy-vec2(1.16,.42))/vec2(.30,.19)); c=mix(c,R(255.,142.,170.),(1.-smoothstep(.55,1.,y))*.85); }
      { vec2 q=p.xy-vec2(1.42,.13); float k=clamp(q.x/.34,-1.,1.); float us=-.02+.17*k*k, al=-.30*uS-.05+(.20+.30*uS)*k*k, ic=max(max(al-q.y,q.y-us),abs(q.x)-.34); if(p.y<.45){ c=mix(c,MUR,1.-ks(.045,ic)); vec3 a=mix(R(158.,38.,84.),R(255.,132.,150.),1.-ks(.17,length((q-vec2(.02,-.30))*vec2(.8,1.)))); c=mix(c,a,(1.-ks(0.,ic))*step(.05,uS)); } }
      gozc(c,isl,p.xy-vec2(1.33,1.00),vec2(.34,.42),uK,uB); gozc(c,isl,p.xy-vec2(2.06,1.02),vec2(.23,.39),uK,uB);
      for(int i=0;i<2;i++){ vec2 q=p.xy-(i==0?vec2(1.30,1.56):vec2(2.0,1.55)); float y=abs(q.y+q.x*q.x*1.4)-.032; c=mix(c,R(92.,72.,146.),(1.-ks(0.,y))*(1.-ks(.20,abs(q.x)))); } }` }); };
  const dugGeo = () => birles([[0, new THREE.CylinderGeometry(.50, .58, .22, 26), M(0, 0, 0)], [1, new THREE.SphereGeometry(.42, 24, 12, 0, IKI, 0, PI / 2), M(0, .10, 0, 0, 0, 0, 1, .95, 1)]]);
  const dugMal = () => sakla('safDugM', () => MV.boya({ isl: .9, desen: `${ID} if(id<.5){ c=mix(R(255.,214.,84.),R(232.,150.,44.),ks(.5,fract(a*12.))*.6); } else { c=mix(R(255.,70.,84.),R(255.,150.,120.),ks(.8,vNo.y)*.5); isl=1.; }` }));
  /* su: köpüklü sütun, akan çizgiler, sıçrayan damlalar, ucunda pofuduk köpük. uL uzunluk, uG güç, uC kesildi mi */
  const suMal = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: { value: 0 }, uL: { value: 1 }, uG: { value: 0 }, uC: { value: 0 } }, vertexShader: 'varying vec2 vU; uniform float uL; void main(){ vU=vec2((position.x+.5)*(uL+3.2)-1.2,position.y*5.2); gl_Position=projectionMatrix*modelViewMatrix*vec4(vU,0.,1.); }',
    fragmentShader: `varying vec2 vU; uniform float uT,uL,uG,uC; float k(float d,float p){ return clamp(.5-d/p,0.,1.); } float hs(float n){ return fract(sin(n*91.7)*437.58); } float bi(float a,float b,float s){ float h=max(s-abs(a-b),0.)/s; return min(a,b)-h*h*s*.25; }
    void main(){ vec2 q=vU; float px=fwidth(q.x)+1e-4, s=clamp(q.x/max(uL,.1),0.,1.), w=mix(.24,.70,smoothstep(0.,.35,q.x/6.))*uG, dal=.07*sin(q.x*2.6-uT*22.)+.04*sin(q.x*5.3-uT*31.); float d=max(abs(q.y)-w-dal*uG,max(-q.x,q.x-uL));
      for(int i=0;i<6;i++){ float f=float(i), a=(f-2.5)*.42; float r=(.34+.12*sin(uT*13.+f*2.))*uG*mix(.75,1.25,uC); vec2 m=vec2(uL-.10+uC*-.12*abs(f-2.5),(f-2.5)*mix(.24,.42,uC)*uG); d=bi(d,length(q-m)-r,.22); }
      for(int i=0;i<14;i++){ float f=float(i), z=fract(uT*(1.1+.5*hs(f))+hs(f+3.)), y=mod(f,2.)<.5?1.:-1.; vec2 m; if(f<8.) m=vec2(uL*hs(f+floor(uT*.9+f))*.9+z*1.6,y*(w+.10+z*.75)-z*z*.5); else m=vec2(uL-uC*z*1.5+(1.-uC)*z*1.2,y*(.5+z*(1.0+.8*uC))-z*z*.7); d=min(d,length(q-m)-(.07+.10*hs(f+5.))*(1.-z)*uG); }
      float ic=k(d,px), dis=k(d-.055,px)*smoothstep(0.,.12,uG); if(dis<.01) discard; float an=q.y/max(w,.05), se=sin(q.x*1.7-uT*30.+an*2.2+sin(an*4.)*.8); vec3 c=mix(vec3(.16,.60,.94),vec3(.46,.84,1.),smoothstep(-.1,.1,se)); c=mix(c,vec3(1.),smoothstep(.70,.78,sin(q.x*1.1-uT*26.+an*3.+2.))*.9); c=mix(c,vec3(1.),smoothstep(uL-.75,uL-.35,q.x)*.8); c=mix(c,vec3(.82,.97,1.),smoothstep(-.16,-.05,d)*.7); c=mix(vec3(.03,.07,.30),c,ic); gl_FragColor=vec4(c,dis*.97);
      #include <colorspace_fragment>
    }` });
  YAP.hortum = v => {
    const a = (v.a || 0) * PI / 180, g = new THREE.Group(), ic = new THREE.Group(), m = filMal(), f = cisim(sakla('safFil' + (v.a || 0), () => filGeo(a)), m, 7), dg = cisim(sakla('safDug', dugGeo), dugMal(), 6), sm = suMal(), su = new THREE.Mesh(sakla('duzlem', () => new THREE.PlaneGeometry(1, 1)), sm), U = m.userData.u, S = sm.uniforms, e = new Yay(210, 9), kl = new Yay(70, 4), bs = new Yay(260, 16);
    f.children.forEach(c => c.updateMorphTargets()); const mi = f.children[1].morphTargetInfluences = f.children[0].morphTargetInfluences; su.frustumCulled = false; su.renderOrder = 6; su.position.set(2.95 + Math.cos(a) * .80, .15 + Math.sin(a) * .80, -.25); su.rotation.z = a; dg.position.set(-1.18, 1.56, .1); dg.rotation.z = .12; ic.add(f, dg); g.add(ic, su); let ol = 1, dol = 0, sev = 0, kirp = 2, faz = 0, G = 0;
    return { grup: g, sifirla(v) { ol = (v.w || 5.6) / 5.6; g.position.set(v.x || 0, v.y === undefined ? 2.24 * ol : v.y, 0); g.scale.set(ol * (v.yon < 0 ? -1 : 1), ol, ol); faz = (v.x || 0) * .6; e.x = e.v = kl.x = kl.v = bs.x = bs.v = dol = sev = G = 0; mi[0] = mi[1] = mi[2] = 0; S.uG.value = 0; su.visible = false; U.uK.value = 1; },
      vur(o) { const n = o && o.ne; if (n === 'dolu') { e.v = 3.4; bs.v = -9; kl.v = 5; } else if (n === 'fiskir') { e.v = -3.6; kl.v = 9; sev = 2.6; } },
      guncelle(dt, t, o) {
        if (g.scale.y === 1 || Math.abs(g.scale.x) !== g.scale.y) { /* motor boyu değiştirdiyse yönü koru */ const y = g.scale.y || 1; g.scale.x = y * (o && o.v.yon < 0 ? -1 : 1); }
        const d = o ? o.durum : 0, n = Math.sin(t * 1.8 + faz); dol = MV.yak(dol, d === 1 ? 1 : 0, d === 1 ? 9 : 14, dt); sev = Math.max(0, sev - dt); const q = kis(e.git(dt), -.14, .14);
        mi[0] = kis(.18 + .22 * Math.sin(t * 1.5 + faz) + kl.git(dt) + (sev ? .45 + .5 * Math.sin(t * 14) : 0), -.3, 1.15); mi[1] = dol * (1 + .08 * Math.sin(t * 40)) + (d === 2 ? .22 + .16 * Math.sin(t * 30) : 0); mi[2] = MV.yak(mi[2], sev ? .7 + .5 * Math.sin(t * 13) : .2 + .3 * Math.sin(t * 2.2 + faz), 14, dt);
        kirp -= dt; if (kirp < -.14) kirp = 2.3 + (t * 5.3 % 1) * 2.3; const mut = sev > 0 && d === 0; U.uK.value = MV.yak(U.uK.value, kirp < 0 || mut ? 0 : dol > .5 ? 1.1 : 1, 28, dt); U.uS.value = MV.yak(U.uS.value, d === 1 ? 0 : sev ? 1 : .42, 12, dt); const B = U.uB.value; B.x = MV.yak(B.x, d ? .22 : .08 + .14 * Math.sin(t * .6 + faz), 7, dt); B.y = MV.yak(B.y, d ? .02 : .06 * Math.sin(t * .8), 7, dt);
        ic.scale.set(1 + q * .7 - .006 * n, 1 - q + .010 * n, 1 + q * .4); ic.position.y = 2.24 * (ic.scale.y - 1); ic.position.x = d === 2 ? -.10 - .03 * Math.sin(t * 38) : MV.yak(ic.position.x, 0, 10, dt); dg.position.y = 1.56 + kis(bs.git(dt), -.22, .1) - (d ? .12 : 0);
        G = MV.yak(G, d === 2 ? o.guc : 0, 24, dt); S.uT.value = t; S.uG.value = G; if (d === 2) { S.uL.value = Math.max(.3, (o.menzil - .18) / ol); S.uC.value = MV.yak(S.uC.value, o.menzil < o.v.boy - .2 && o.gecen > .25 ? 1 : 0, 14, dt); } su.visible = G > .02;
      } };
  }; YAP.hortum.anahtar = v => String(v.a || 0);
})();
