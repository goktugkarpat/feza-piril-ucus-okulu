/* Dünya 17: GÜZ (sonbahar ormanı). Berrak gökyüzü altında kızıl, turuncu, altın ağaçlı tepeler; ortada gülümseyen koca Meşe Dede (dallarında pencereler, sincap evi, palamut fenerler, salıncak),
   palamut şapkalı küçük evler, balkabakları, mantarlar, uçuşan yapraklar, göçen kuşlar. Oyun yeri: kütük dilimi döşeli toprak yol (y=0). Kule alanının (x 13–30) arkası açık renk çayır: sakin. Sahibi: yer17.
   MV.yer.guz = { kur(ctx) → grup, guncelle(dt, t), isik, birak(), sevin(güç) }. Kurtarmada (ve sevin ile) meşenin pencereleri, fenerleri parlar, yapraklar coşar, Meşe Dede gözlerini kısıp güler.
   Meşe x=SX, z=SZ'de: nişan kadrajında sapanla kulenin arasına düşer. Çizim sırası -100..-10. */
(function () {
  'use strict';
  const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), kar = (a, b, t) => a + (b - a) * t, rgb = s => { const n = parseInt(s, 16); return new THREE.Vector3((n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255); }, L3 = s => new THREE.Color('#' + s);
  const u = { uT: { value: 0 }, uZ: { value: 0 }, uSev: { value: 0 } };
  let grup = null, atik = [], sev = 0, atlas = null, mesePus = null;
  const SX = 29, SZ = -84, SY = 1.6, SO = 1.12;                       // meşenin yeri ve ölçeği
  const GZ0 = -9, GZ1 = -122, golY = z => -1.05 + (-14 - z) * .052;   // çayır uzağa doğru hafif yükselir: alçak kamerada da geniş görünür

  /* ---------- gökyüzü: her bakış, uzak bir düzlemde dünya noktasına çevrilir ---------- */
  function gokyuzu() {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    const m = new THREE.ShaderMaterial({
      uniforms: { uT: u.uT, uSev: u.uSev, uTers: { value: new THREE.Matrix4() }, uK: { value: V(0, 0, 0) }, uG: { value: V(0, 0, 0) } }, depthTest: false, depthWrite: false, toneMapped: false,
      vertexShader: 'uniform mat4 uTers; varying vec3 vD; void main(){ vec4 a=uTers*vec4(position.xy,1.,1.); vec4 b=uTers*vec4(position.xy,-1.,1.); vD=a.xyz/a.w-b.xyz/b.w; gl_Position=vec4(position.xy,.9999,1.); }',
      fragmentShader: `precision highp float; varying vec3 vD; uniform float uT,uSev; uniform vec3 uK,uG;
      float hs(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
      float gr(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); }
      float fb(vec2 p){ return gr(p)*.55+gr(p*2.1+7.)*.29+gr(p*4.3+3.)*.16; }
      void main(){
        vec2 w=uK.xy+vD.xy/max(-vD.z,1e-3)*(uK.z+170.); float y=w.y;
        vec3 c=mix(vec3(1.,.90,.70),vec3(1.,.93,.80),smoothstep(6.,26.,y)); c=mix(c,vec3(.86,.94,.90),smoothstep(24.,48.,y)); c=mix(c,vec3(.60,.84,.90),smoothstep(42.,74.,y)); c=mix(c,vec3(.38,.68,.86),smoothstep(68.,112.,y)); c=mix(c,vec3(.24,.50,.76),smoothstep(104.,180.,y));
        vec2 d=w-uG.xy-vec2(46.,34.); float r=length(d), a=atan(d.x,d.y);
        float is=.5+.5*sin(a*13.+.7*sin(a*5.)+uT*.04); is=smoothstep(.40,.64,is)*smoothstep(9.,24.,r)*exp(-r*.022); c+=vec3(1.,.80,.42)*is*(.13+.22*uSev);
        c=mix(c,vec3(1.,.95,.74),exp(-r*r*.0022)*.75); c=mix(c,vec3(1.,.985,.88),1.-smoothstep(8.2,8.2+fwidth(r)*1.5,r)); 
        /* tül bulutlar: fırça izi */
        vec2 p=vec2(w.x*.022+y*.03-uT*.010,y*.15-w.x*.016); float n=fb(p+vec2(fb(p*.6)*1.6,0.)), ma=smoothstep(34.,52.,y)*(1.-smoothstep(96.,140.,y)), wn=fwidth(n)+.012;
        c=mix(c,vec3(1.,.95,.86),smoothstep(.58-wn,.58+wn,n)*ma*.45); c=mix(c,vec3(1.,.99,.95),smoothstep(.69-wn,.69+wn,n)*ma*.6);
        /* göçen kuşlar: uzakta iki V */
        for(int j=0;j<2;j++){ float J=float(j), t=mod(uT*(1.5+.4*J)+60.*J+30.,260.)-110.; vec2 m=vec2(t,74.-J*15.+2.*sin(uT*.2+J)); for(int i=0;i<7;i++){ float k=float(i)-3.; vec2 q=(w-m-vec2(-abs(k)*3.4,k*1.7-abs(k)*.3))/(1.35-.3*J); if(abs(q.x)<1.5&&abs(q.y)<1.2){ float f=.35+.45*sin(uT*5.+k*1.3+J), l=abs(q.y-f*abs(q.x)*(1.25-.45*abs(q.x))); float we=fwidth(q.x)+.02; c=mix(c,vec3(.36,.30,.46),(1.-smoothstep(.10,.10+we,l+.10*max(0.,abs(q.x)-.7)))*(1.-smoothstep(1.2,1.3,abs(q.x)))*.85); } } }
        c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.; gl_FragColor=vec4(c,1.); }` });
    const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = -100;
    o.onBeforeRender = (r, s, k) => { const U = m.uniforms; U.uTers.value.copy(k.matrixWorld).setPosition(0, 0, 0).multiply(k.projectionMatrixInverse); const K = U.uK.value.setFromMatrixPosition(k.matrixWorld), q = (K.z + 170) / (K.z - SZ); U.uG.value.set(K.x + (SX - K.x) * q, K.y + (SY + 17 - K.y) * q, 0); }; return o;
  }

  /* ---------- uzak orman tepeleri: iki büyük levha, ağaç tepelerini gölgelendirici çizer ---------- */
  function tepeler() {
    const P = [], A = [], I = []; [[-168, 0, 60], [-140, 1, 46], [-126, 2, 40]].forEach(([z, k, h], i) => { [[-420, -6], [520, -6], [-420, h], [520, h]].forEach(q => { P.push(q[0], q[1], z); A.push(k); }); const n = i * 4; I.push(n, n + 1, n + 2, n + 2, n + 1, n + 3); });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aK', new THREE.Float32BufferAttribute(A, 1)); g.setIndex(I);
    const m = new THREE.ShaderMaterial({ uniforms: { uT: u.uT }, toneMapped: false, blending: THREE.CustomBlending, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor, vertexShader: 'attribute float aK; varying vec2 p; varying float vK; void main(){ p=position.xy; vK=aK; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `precision highp float; varying vec2 p; varying float vK; uniform float uT;
      float hs(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
      float gr(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); }
      float sirt(float x){ return vK<.5?25.+7.*sin(x*.021+1.)+4.*sin(x*.049+.4):vK<1.5?17.+4.2*sin(x*.030+2.4)+2.2*sin(x*.071):9.5+2.8*sin(x*.036+.6)+1.5*sin(x*.09); }
      void main(){ float x=p.x, bo=vK<.5?3.2:vK<1.5?4.0:4.4; vec3 c=vec3(0.); float a=0., w=fwidth(p.x)+fwidth(p.y);
        /* sıra sıra yuvarlak ağaçlar: arkadan öne altı sıra */
        for(int i=0;i<6;i++){ float I=float(i), X=x/bo+I*.5+hs(vec2(I,vK))*.3, id=floor(X); for(int j=-1;j<=1;j++){ float k=id+float(j); vec2 h=vec2(hs(vec2(k,I+vK*9.)),hs(vec2(k+7.,I*3.+vK*5.))); float cx=(k+.5+(h.x-.5)*.4-I*.5-hs(vec2(I,vK))*.3)*bo, R=bo*(.62+.22*h.y), cy=sirt(cx)-I*bo*.72-R*.4;
          vec2 q=(p-vec2(cx,cy))/R; q.y*=mix(1.,.80,h.x); float an=atan(q.y,q.x), rr=1.+.045*sin(an*9.+h.x*20.)+.03*sin(an*17.+h.y*9.), d=length(q)-rr; float al=1.-smoothstep(-w/R,w/R*.4,d); if(al<=0.) continue;
          vec3 t=h.y<.30?vec3(.98,.68,.30):h.y<.55?vec3(.99,.80,.40):h.y<.75?vec3(.93,.52,.32):h.y<.90?vec3(.80,.78,.42):vec3(.90,.44,.40);
          float l=dot(q,vec2(.45,.75))+.22*(gr(p*1.6/bo*3.+I)-.5); t*=mix(vec3(.80,.74,.86),vec3(1.),smoothstep(-.38,-.30,l)); t=mix(t,min(t*1.10+vec3(.10,.09,.05),1.),smoothstep(.22,.30,l)); t=mix(t,min(t*1.08+vec3(.08),1.),smoothstep(.62,.70,l)*.8);
          t=mix(t,vec3(.62,.34,.36),smoothstep(-.085-w/R,-.03,d)*.75); c=mix(c,t,al); a=max(a,al); } }
        float yb=sirt(x)-3.6*bo; if(p.y<yb){ a=1.; }
        if(a<.01) discard; float s=sirt(x)-p.y; vec3 pus=vec3(1.,.90,.70); c=mix(c,pus,vK<.5?.62:vK<1.5?.42:.22); c=mix(c,pus,smoothstep(bo*1.2,bo*3.4,s)*.9); gl_FragColor=vec4(c,a); }` });
    const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = -92; return o;
  }

  /* ---------- ışıklı çayır: altın-yeşil fırça izleri, meşeye kıvrılan patika, düşmüş yaprak halıları, meşenin gölgesi ---------- */
  function gol() {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-420, golY(GZ0), GZ0, 520, golY(GZ0), GZ0, -420, golY(GZ1), GZ1, 520, golY(GZ1), GZ1], 3)); g.setIndex([0, 1, 2, 2, 1, 3]);
    const m = new THREE.ShaderMaterial({ uniforms: { uT: u.uT, uSev: u.uSev }, toneMapped: false, side: THREE.DoubleSide, vertexShader: 'varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }',
      fragmentShader: `precision highp float; varying vec3 p; uniform float uT,uSev;
      float hs(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
      float gr(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); }
      void main(){ float D=46.-p.z, f=clamp((-14.-p.z)/100.,0.,1.), l=log(D), k=52./D;
        vec3 c=mix(vec3(.80,.82,.42),vec3(.93,.87,.52),smoothstep(.0,.40,f)); c=mix(c,vec3(1.,.90,.66),smoothstep(.40,1.,f));
        vec2 v=vec2(p.x*.05+2.*sin(l*3.),l*13.); float n=gr(v)*.62+gr(v*vec2(2.7,2.1)+4.)*.38, w=fwidth(n)*.8+.015;
        c=mix(c,vec3(.72,.76,.38),(1.-smoothstep(.38-w,.38+w,n))*.45*(1.-f*.7)); c=mix(c,vec3(1.,.93,.62),smoothstep(.60-w,.60+w,n)*.6); // ışık yolları
        vec2 b=vec2(p.x*k*1.0,l*46.); vec2 bi=floor(b), bf=fract(b)-.5; float bh=hs(bi); c=mix(c,vec3(.62,.66,.30),(1.-smoothstep(.03,.03+fwidth(b.x),abs(bf.x+(bf.y)*.25*(bh-.5))))*step(.80,bh)*smoothstep(.5,-.2,bf.y)*.55*(1.-f)); // ot çizgileri
        /* düşmüş yapraklar */
        { vec2 s=vec2(p.x*k*1.35,l*62.), i=floor(s), z=fract(s)-.5; float h=hs(i+3.), al=smoothstep(.50,.64,gr(p.xz*vec2(.07,.10)+9.)); z-=(vec2(hs(i+5.),hs(i+8.))-.5)*.5; float a=h*40.; z=vec2(cos(a)*z.x-sin(a)*z.y,sin(a)*z.x+cos(a)*z.y); float e=length(z/vec2(.30,.15)); c=mix(c,h<.35?vec3(.95,.56,.28):h<.7?vec3(.98,.74,.30):vec3(.88,.42,.32),(1.-smoothstep(.8,1.15,e))*step(hs(i+1.),.10+.62*al)*(1.-f*.75)); }
        /* patika: önden meşenin kapısına kıvrılır */
        { float t=clamp((-10.-p.z)/72.,0.,1.), x=mix(6.,${SX.toFixed(1)}-1.5,t)+9.*sin(t*6.6)*(1.-t), g=mix(1.7,2.3,t)+.35*sin(p.z*.9)+.2*sin(p.z*2.3), q=abs(p.x-x)-g, wq=fwidth(q); float ic=(1.-smoothstep(-wq,wq,q))*step(p.z,-9.)*step(-83.,p.z); vec3 y=mix(vec3(.90,.70,.48),vec3(1.,.86,.66),smoothstep(.35,.65,gr(vec2(p.x*.5,l*30.)))); y=mix(y,vec3(1.,.88,.68),f*.6); c=mix(c,y,ic); c=mix(c,vec3(.66,.46,.34),(1.-smoothstep(.10,.10+wq*1.5,abs(q)))*step(-83.,p.z)*.55*(1.-f*.4)); }
        /* meşenin gölgesi ve dökülmüş yaprak halısı */
        { vec2 q=vec2(p.x-${SX.toFixed(1)}+2.,(p.z+81.)*1.5); float r=length(q)+1.6*sin(atan(q.y,q.x)*9.); c=mix(c,vec3(.98,.70,.34),(1.-smoothstep(16.,17.,r))*.75); c=mix(c,vec3(.84,.50,.30),(1.-smoothstep(10.5,11.5,r+1.2*gr(p.xz)))*.55); }
        c=mix(c,vec3(1.,.90,.70),smoothstep(.72,1.,f)*.8); gl_FragColor=vec4(c,1.); }` });
    const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = -88; return o;
  }

  /* ---------- bulut çizimleri: bir kez çizilir. R: kenara uzaklık, G: ışık, B: öndeki tomurcuğun kıvrım çizgisi ----------
     0-3 göğde gezen bulutlar, 4-7 bulut denizinin sırtları (altı yok, dolguya karışır) */
  const BUL = [
    [[-1.15, -.14, .30], [-.62, .16, .42], [.06, .34, .52], [.66, .12, .42], [1.18, -.14, .32], [-.80, -.20, .34], [.92, -.24, .30], [-.22, -.12, .44], [.42, -.20, .38]],
    [[-1.30, -.24, .22], [-.92, -.04, .33], [-.36, .10, .40], [.30, .34, .48], [.86, .06, .38], [1.28, -.20, .26], [-.55, -.22, .32], [.10, -.12, .42], [.66, -.24, .34]],
    [[-.80, -.14, .28], [-.26, .12, .38], [.30, .02, .34], [.76, -.18, .26], [-.42, -.22, .28], [.12, -.20, .32]],
    [[-1.34, -.22, .26], [-.96, .04, .36], [-.40, .30, .46], [.24, .16, .42], [.76, .22, .40], [1.24, -.12, .32], [-.66, -.16, .38], [-.02, -.18, .40], [.56, -.20, .38], [1.0, -.28, .24]],
    [[-1.10, -.34, .55], [-.70, .06, .46], [-.16, .36, .50], [.40, .10, .50], [.92, -.18, .50], [-.42, -.14, .44], [.10, -.10, .42], [1.30, -.52, .48], [-1.32, -.62, .45], [.60, -.42, .46], [-.80, -.50, .46], [-.10, -.56, .52]],
    [[-1.20, -.50, .50], [-.76, -.18, .44], [-.30, -.02, .40], [.16, .24, .46], [.62, .38, .42], [1.02, -.04, .48], [1.34, -.50, .44], [.40, -.14, .42], [-.52, -.52, .46], [.05, -.52, .50], [.78, -.50, .48]],
    [[-1.34, -.44, .42], [-.88, -.18, .44], [-.36, -.06, .46], [.18, -.20, .42], [.62, -.02, .44], [1.10, -.24, .44], [1.42, -.50, .36], [-.62, -.50, .44], [-.05, -.52, .46], [.48, -.50, .44], [.98, -.58, .42]],
    [[-1.38, -.52, .38], [-.98, -.22, .42], [-.46, -.26, .38], [.02, -.02, .48], [.56, -.24, .40], [1.02, -.16, .42], [1.40, -.48, .38], [-.72, -.58, .40], [-.20, -.54, .42], [.34, -.56, .42], [.84, -.60, .42]]];
  function bulutAtlasi(cizici) {
    const h = new THREE.WebGLRenderTarget(1024, 1024, { depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter });
    let g = ''; BUL.forEach((b, i) => { g += (i ? 'else ' : '') + `if(n<${i}.5){ ${b.map(p => `top(${p.map(x => x.toFixed(3)).join(',')});`).join(' ')} }\n`; });
    const m = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, vertexShader: 'varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: `precision highp float; varying vec2 vU; vec2 A; float D,G,C;
      void top(float x,float y,float r){ vec2 p=A-vec2(x,y); float an=atan(p.y,p.x), rr=r*(1.+.030*sin(an*3.+x*9.)+.016*sin(an*7.+y*17.)), d=length(p)-rr;
        float sh=clamp(dot(p/r,normalize(vec2(-.62,.78)))*.5+.50,0.,1.), o=smoothstep(.015,-.07,d); sh=mix(sh,clamp(.60+(A.y+.05)*.58-A.x*.12,0.,1.),.46);
        float ust=smoothstep(-.25,.35,p.y/r-.35*abs(p.x/r+.15)), ic=smoothstep(.02,-.05,D);
        C*=smoothstep(-.03,.0,d); C=max(C,smoothstep(.030,.010,abs(d+.004))*ust*ic);
        G=mix(G,sh,o); { float a=D,k=.07,q=max(k-abs(a-d),0.)/k; D=min(a,d)-q*q*k*.25; } }
      void main(){ vec2 k=floor(vU*vec2(2.,4.)), f=fract(vU*vec2(2.,4.)); float n=k.x+2.*k.y; A=(f-.5)*vec2(4.,2.); D=9.; G=0.; C=0.;
        ${g} if(n<3.5){ float tb=A.y+.46+.035*sin(A.x*4.+n), a=D,b=-tb,q=max(.18-abs(a-b),0.)/.18; D=max(a,b)+q*q*.045; G*=smoothstep(-.05,.42,tb)*.70+.30; } else G*=smoothstep(-.80,-.05,A.y);
        gl_FragColor=vec4(clamp(.5-D*1.6,0.,1.),G,C,1.); }` });
    const s = new THREE.Scene(), geo = new THREE.PlaneGeometry(2, 2), o = new THREE.Mesh(geo, m); o.frustumCulled = false; s.add(o);
    const e = cizici.getRenderTarget(); cizici.setRenderTarget(h); cizici.render(s, new THREE.Camera()); cizici.setRenderTarget(e); geo.dispose(); m.dispose(); return h;
  }
  /* L: [{h: hücre, x, y, z, b: boy, en, t: ters, hiz, ort}] veya {dolgu, y, z}. renk: [ışık, orta, gölge, dip, çizgi] */
  function bulutKatmani(L, renk, sira, o) {
    o = o || {}; const P = [], A = [], B = [], I = [], rnd = MV.rasgele(31 - sira);
    for (const b of L) { const n = P.length / 3; for (let j = 0; j < 4; j++) { const sx = j % 2 ? 1 : -1, sy = j > 1 ? 1 : -1; if (b.dolgu) { P.push(sx * 400, sy > 0 ? b.y : b.y - 90, b.z); A.push(0, 0, 0, 0); B.push(9, 0, 1, 0); } else { P.push(b.x, b.y, b.z); A.push(sx * b.b * (b.en || 1) * 2, sy * b.b, (b.t ? -sx : sx), sy); B.push(b.h, b.hiz || 0, b.ort || 1, rnd() * 6.28); } } I.push(n, n + 1, n + 2, n + 2, n + 1, n + 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aA', new THREE.Float32BufferAttribute(A, 4)); g.setAttribute('aB', new THREE.Float32BufferAttribute(B, 4)); g.setIndex(I);
    const m = new THREE.ShaderMaterial({
      uniforms: { uT: u.uT, uSev: u.uSev, uTx: { value: atlas.texture }, uC: { value: renk.map(rgb) }, uDon: { value: new THREE.Vector2(o.x0 || -90, o.x1 || 120) }, uDip: { value: new THREE.Vector2(o.dip0 || -20, o.dip1 || -60) }, uSal: { value: o.sal || 0 }, uKal: { value: o.kal || 1 } }, toneMapped: false, depthWrite: false, side: THREE.DoubleSide,
      blending: THREE.CustomBlending, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
      vertexShader: `attribute vec4 aA,aB; uniform float uT,uSev,uSal; uniform vec2 uDon; varying vec2 vU,vS; varying vec4 vB; varying float vY;
      void main(){ vec3 p=position; if(aB.y!=0.) p.x=mod(p.x-uDon.x+uT*aB.y,uDon.y-uDon.x)+uDon.x; if(aB.x<8.5){ float s=1.+.012*sin(uT*.5+aB.w); p.y+=(uSal+.0)*sin(uT*.32+aB.w)+uSev*uSal*1.5*abs(sin(uT*3.+aB.w)); p.xy+=aA.xy*s; }
        vS=aA.zw; vU=(vec2(aA.z,aA.w)*.494+.5+vec2(mod(aB.x,2.),floor(aB.x*.5)))/vec2(2.,4.); vB=aB; vY=p.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
      fragmentShader: `precision highp float; uniform sampler2D uTx; uniform vec3 uC[5]; uniform vec2 uDip; uniform float uKal; varying vec2 vU,vS; varying vec4 vB; varying float vY;
      void main(){ vec3 dip=mix(uC[2],uC[3],smoothstep(uDip.x,uDip.y,vY)); if(vB.x>8.5){ gl_FragColor=vec4(dip,1.); return; }
        vec4 t=texture2D(uTx,vU); float w=clamp(fwidth(t.r)*.8,.004,.25), a=smoothstep(.5-w,.5+w,t.r)*vB.z; float srt=step(3.5,vB.x); a*=mix(1.,smoothstep(-.80,-.42,vS.y),srt); if(a<.004) discard;
        float n=t.g, wg=fwidth(n)*.8+.006; vec3 c=mix(uC[2],uC[1],smoothstep(.27-wg-.02,.27+wg+.02,n)); c=mix(c,uC[0],smoothstep(.535-wg,.535+wg,n));
        c=mix(c,min(uC[0]*1.05+.03,1.),smoothstep(.80-wg,.80+wg,n)*.8);
        c=mix(c,mix(uC[2],uC[4],.45),t.b*.55*mix(1.,smoothstep(-.45,-.1,vS.y),srt));
        float cz=(1.-smoothstep(.5+w+(w*1.1+.010)*uKal,.5+w+(w*2.4+.016)*uKal,t.r)); c=mix(c,uC[4],cz*mix(1.,smoothstep(-.55,-.15,vS.y),srt));
        c=mix(c,dip,srt*(1.-smoothstep(-.62,-.22,vS.y))); gl_FragColor=vec4(c,a); }` });
    const e = new THREE.Mesh(g, m); e.frustumCulled = false; e.renderOrder = sira; return e;
  }

  /* ---------- 3B parçalar: tek ağda toplanır, hareketi köşe bilgisi taşır ----------
     aO: (tür, ağırlık, faz, hız) 1 bayrak · 5 süzülme; aV: (eksen xyz, yüzme fazı) */
  const HB = 'attribute vec4 aO,aV; uniform float uT,uZ,uSev;\n';
  const HK = `{ vec3 q=transformed; float n=aO.x, w=aO.y; if(n>.5&&n<1.5){ float f=uZ*4.2-w*5.+aO.z; q.y+=w*aO.w*(.22*sin(f)-.10*w); q.z+=w*aO.w*.35*sin(f+1.); } if(aV.w>0.) q.y+=.4*sin(uT*.42+aV.w*3.7); transformed=q; }
    `;
  /* uv.x = tür*2 + u(0..1), uv.y = v */
  const DESEN = `float tu=floor(vU.x*.5+.001), a=vU.x-tu*2., b=vU.y; vec3 c0=c; float lek=gr(p.xy*.55+p.z)*.6+gr(p.xy*1.7+3.)*.4;
    if(tu<.5){ c=mix(c,c*vec3(.93,.88,.92),smoothstep(.45,.62,lek)*.7); }
    else if(tu<1.5){ float n=gr(vec2(a*34.,b*.35))*.7+gr(vec2(a*70.,b*.8))*.3, k=a*26.+1.3*sin(b*.55+a*9.)+.8*sin(b*1.3), f=abs(fract(k)-.5), h=hs(vec2(floor(k),2.)); // meşe kabuğu: dalgalı boyuna yarıklar
      c=mix(c,c*vec3(.74,.62,.66),(1.-sb(.10+.10*gr(vec2(b*.9,h*9.)),f))*step(.25,gr(vec2(h*7.,b*.40)))); c=mix(c,min(c*1.16+vec3(.06,.05,.02),1.),ks(.34,f)*ks(.45,n)*.75); c=mix(c,c*vec3(.88,.80,.86),smoothstep(.55,.70,lek)*.6);
      c=mix(c,R(178.,176.,84.),(1.-ks(.9+1.4*gr(vec2(a*20.,1.)),b))*step(0.,b+2.)*.75); }
    else if(tu<2.5){ duz=.3; vec2 q=vec2(a*22.,b*7.); q.x+=.5*mod(floor(q.y),2.); vec2 f=fract(q)-vec2(.5,.0); float e=length(f*vec2(1.,.95)); c=mix(c,min(c*1.25+.04,1.),(1.-ks(.34,e))*.8); c=mix(c,c0*vec3(.58,.50,.56),(1.-sb(.07,abs(e-.56)))*.8); } // palamut şapkası: pul pul
    else if(tu<3.5){ float s=fract(b*3.); c=mix(c,c*vec3(.70,.58,.62),1.-sb(.08,min(s,1.-s))); c=mix(c,min(c*1.12+.04,1.),ks(.55,gr(vec2(p.x*.8+floor(b*3.)*7.,p.y*6.)))*.6); } // tahta
    else if(tu<5.5){ duz=1.; isl=0.; float y=b*2.-1.; c=mix(c,c*vec3(1.,.80,.60),smoothstep(-.4,1.,-y)*(1.-uSev)); c=mix(c,R(255.,246.,158.),uSev*.95); }
    else if(tu<6.5){ duz=.9; isl=0.; vec2 q=vec2(a,fract(b))*2.-1.; // göz: uv dairesi
      vec2 ba=vec2(.20*sin(uAk*.43)+.10*sin(uAk*.9),-.06+.10*sin(uAk*.31)); float r=length((q-ba)*vec2(1.,.94)); c=mix(R(255.,253.,245.),R(214.,206.,236.),ks(.45,q.y+.25*q.x*q.x)*.7); vec3 iris=mix(R(120.,62.,24.),R(236.,158.,50.),smoothstep(.30,-.62,q.y-ba.y)); c=mix(iris,c,ks(.62,r)); c=mix(c,R(58.,26.,44.),(ks(.56,r)-ks(.64,r))); c=mix(R(40.,18.,42.),c,ks(.38,r)); c=mix(vec3(1.),c,ks(1.,length((q-ba*.8-vec2(-.22,.27))/vec2(.17,.20)))); c=mix(vec3(1.),c,ks(.09,length(q-ba-vec2(.22,-.24))));
      c=mix(c,R(58.,26.,44.),ks(.90,length(q))*.9);
      float gul=smoothstep(.45,.62,uSev), kap=max(gul,1.-smoothstep(.0,.10,abs(fract(uAk*.17)-.5)*6.)), yy=mix(1.3,-1.25,kap); vec3 kp=mix(R(176.,108.,66.),R(204.,138.,90.),ks(-.1,q.y)); // kapak: hızlı kapanır, yarım durmaz; sevinince ^ ^ biçiminde güler
      if(q.y>yy){ c=kp; duz=.3; } float ya=gul>.5?.34-.95*q.x*q.x:-.42+.55*q.x*q.x; c=mix(c,R(58.,26.,44.),(1.-sb(.13*(1.-.5*q.x*q.x),abs(q.y-ya)))*step(abs(q.x),.80)*step(.93,kap)); }
    else if(tu<7.5){ isl=.8; c=mix(c,R(255.,226.,150.),ks(.60,lek)*.35); c=mix(c,R(255.,240.,180.),uSev*.5); }
    else if(tu<8.5){ duz=1.; isl=0.; float k=length(vec2(a,fract(b))*2.-1.); c=mix(c,c*vec3(.96,.80,.72),ks(.5,k)*.4); } // yanak
    `;
  function hareket(m, ek) { const e = m.onBeforeCompile, k = m.customProgramCacheKey; m.onBeforeCompile = s => { e(s); Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace(/void main\(\)\s*\{/, HB + 'void main(){').replace('#include <begin_vertex>', '#include <begin_vertex>\n' + HK); if (ek) ek(s); }; m.customProgramCacheKey = () => k() + 'guz' + (ek ? 'p' : ''); return m; }
  function malzeme(pus, renk, alt) { // pus: uzaklık tülü gücü; alt: [y0, y1, güç] dibi bulut rengine karışır
    const m = MV.boya({ isl: .22, yum: .035, ortam: false, desen: DESEN, u: { uAk: u.uT, uSev: u.uSev } }); m.vertexColors = true;
    const P = { value: new THREE.Vector4(pus, alt[0], alt[1], alt[2]) }, C = { value: L3(renk) }; m.userData.yerel = 1; m.userData.pus = P.value;
    return hareket(m, s => { s.uniforms.uPus = P; s.uniforms.uPusC = C; s.fragmentShader = s.fragmentShader.replace('varying vec3 vP,', 'uniform vec4 uPus; uniform vec3 uPusC; varying vec3 vP,').replace('outgoingLight=r;', 'outgoingLight=mix(r,uPusC,clamp(uPus.x+uPus.w*(1.-smoothstep(uPus.y,uPus.z,vP.y)),0.,1.));'); });
  }
  const mat4 = (x, y, z, s, rx, ry, rz) => new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx || 0, ry || 0, rz || 0)), Array.isArray(s) ? V(...s) : V(s || 1, s || 1, s || 1));
  function Yigin() {
    const L = [], o = { L, ust: null, ek: null }; // ust: ortak dönüşüm, ek: ortak hareket
    o.koy = (g, renk, k) => { k = Object.assign({}, o.ek, k); if (k.w) { const p = g.attributes.position, W = []; for (let i = 0; i < p.count; i++) W.push(k.w(p.getX(i), p.getY(i), p.getZ(i))); g.setAttribute('aW', new THREE.Float32BufferAttribute(W, 1)); } if (k.m) g.applyMatrix4(k.m); if (o.ust) g.applyMatrix4(o.ust); if (!g.index) g.setIndex(Array.from({ length: g.attributes.position.count }, (_, i) => i)); MV.yumusakN(g); L.push([g, renk, k]); };
    o.geo = async (L) => { let n = 0, q = 0; L.forEach(a => { n += a[0].attributes.position.count; q += a[0].index.count; }); const F = b => new Float32Array(n * b), P = F(3), N = F(3), D = F(3), C = F(3), U = F(2), O = F(4), W = F(4), I = new Uint32Array(q), c = new THREE.Color(); let b = 0, j = 0;
      for (const [g, renk, k] of L) { const A = g.attributes, m = A.position.count, h = k.o || [0, 0, 0, 0], v = k.v || [0, 0, 0], tu = (k.tur || 0) * 2, vs = k.vs || 1, sabit = typeof renk === 'string' ? L3(renk) : null; P.set(A.position.array, b * 3); N.set(A.normal.array, b * 3); D.set(A.dn.array, b * 3); if (k.ince) for (let i = b * 3; i < (b + m) * 3; i++) D[i] *= k.ince;
        for (let i = 0; i < m; i++) { if (sabit) c.copy(sabit); else c.set('#' + renk(A.position.getX(i), A.position.getY(i), A.position.getZ(i))); C.set([c.r, c.g, c.b], (b + i) * 3); U.set([tu + (A.uv ? MV.kis(A.uv.getX(i), 0, 1) : .5), A.uv ? A.uv.getY(i) * vs : 0], (b + i) * 2); O.set([h[0], A.aW ? A.aW.getX(i) : h[1], h[2], h[3]], (b + i) * 4); W.set([v[0], v[1], v[2], k.sal || 0], (b + i) * 4); }
        for (let i = 0; i < g.index.count; i++) I[j++] = g.index.getX(i) + b; b += m; g.dispose(); if (MV.nefes) await MV.nefes(); }
      const g = new THREE.BufferGeometry(); [['position', P, 3], ['normal', N, 3], ['dn', D, 3], ['color', C, 3], ['uv', U, 2], ['aO', O, 4], ['aV', W, 4]].forEach(a => g.setAttribute(a[0], new THREE.BufferAttribute(a[1], a[2]))); g.setIndex(new THREE.BufferAttribute(I, 1)); return g; };
    return o;
  }
  /* bol: [x...] verilirse ağ o çizgilerden parçalanır, kadraj dışındaki parça çizilmez; sürü (tür 4) hep çizilir, bayrakların (tür 1) çizgisi sadeleşmez */
  async function ag3(Y, mat, cizgi, kalin, sira, bol) {
    const o = new THREE.Group(), B = new Map(), cm = hareket(MV.kontur(kalin, { renk: L3(cizgi) })); for (const q of Y.L) { let j = 0; if (q[2].o && q[2].o[0] === 4) j = -1; else if (q[2].o && q[2].o[0] === 1) j = 99; else if (bol) { q[0].computeBoundingBox(); const x = (q[0].boundingBox.min.x + q[0].boundingBox.max.x) / 2; while (j < bol.length && x > bol[j]) j++; } if (!B.has(j)) B.set(j, []); B.get(j).push(q); }
    for (const [j, L] of B) { const g = await Y.geo(L), c = j === 99 ? g : MV.sadeGeo(g, .38), a = new THREE.Mesh(g, mat), k = new THREE.Mesh(c, cm); a.renderOrder = k.renderOrder = sira; g.computeBoundingSphere(); g.boundingSphere.radius += 7; c.boundingSphere = g.boundingSphere; a.frustumCulled = k.frustumCulled = !!bol && j >= 0; o.add(a, k); } return o; }
  const torna = (N, d) => new THREE.LatheGeometry(N.map(p => new THREE.Vector2(Math.max(p[0], 1e-4), p[1])), d);
  const boru = (N, r, d, n) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(N.map(p => V(p[0], p[1], p[2] || 0))), n || 10, r, d || 6);
  function levha(K, kal) { const s = new THREE.Shape(K.map(p => new THREE.Vector2(p[0], p[1]))), g = new THREE.ExtrudeGeometry(s, { depth: kal, bevelEnabled: false }); g.translate(0, 0, -kal / 2); let y0 = 1e9, y1 = -1e9; K.forEach(p => { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }); const p = g.attributes.position, U = g.attributes.uv; for (let i = 0; i < p.count; i++) U.setXY(i, .5, (p.getY(i) - y0) / (y1 - y0)); return g; }
  const kemer = (w, h) => { const K = [[-w, 0]]; for (let i = 0; i <= 10; i++) { const a = PI - i / 10 * PI; K.push([Math.cos(a) * w, h - w + Math.sin(a) * w * 1.25]); } K.push([w, 0]); return K.reverse(); };
  const renkY = (R, y0, y1) => { const C = R.map(L3), o = new THREE.Color(); return (x, y) => { const t = MV.kis((y - y0) / (y1 - y0), 0, .9999) * (C.length - 1), i = Math.floor(t); return o.copy(C[i]).lerp(C[i + 1], t - i).getHexString(); }; };
  /* incelen kıvrık dal: N noktalar, r0→r1 */
  function dal(N, r0, r1, d, n, lob) {
    const C = new THREE.CatmullRomCurve3(N.map(p => V(p[0], p[1], p[2] || 0))), F = C.computeFrenetFrames(n), P = [], U = [], I = [], q = new THREE.Vector3(); for (let i = 0; i <= n; i++) { const t = i / n, r = kar(r0, r1, Math.pow(t, .8)); C.getPointAt(t, q); for (let j = 0; j <= d; j++) { const a = j / d * 2 * PI, R = r * (1 + (lob || .05) * Math.sin(a * 3 + i * .7)), c = Math.cos(a) * R, s = Math.sin(a) * R, A = F.normals[i], B = F.binormals[i]; P.push(q.x + A.x * c + B.x * s, q.y + A.y * c + B.y * s, q.z + A.z * c + B.z * s); U.push(j / d * .5, 4 + t * 8); } }
    for (let i = 0; i < n; i++) for (let j = 0; j < d; j++) { const a = i * (d + 1) + j, b = a + d + 1; I.push(a, a + 1, b, b, a + 1, b + 1); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
  }
  const KAB = 'bf7a48', KAB2 = 'a2623c', CERCEVE = 'f2c27a', PENC = 'ffdf86', SAPKA = 'a9693a', TAHTA = 'e0a263', KAPI = 'c4503c';
  const disk = (rx, ry, rz, n) => { const g = new THREE.SphereGeometry(1, n || 20, Math.round((n || 20) * .6), 0, PI, 0, PI), p = g.attributes.position, U = g.attributes.uv; for (let i = 0; i < p.count; i++) U.setXY(i, p.getX(i) * .5 + .5, Math.min(.999, p.getY(i) * .4995 + .5)); g.scale(rx, ry, rz); return g; }; // öne bakan yarım küre, uv düz izdüşüm
  /* palamut şapkalı kubbe */
  const sapka = (Y, x, y, z, r, h, sap) => { const D = MV.pc ? 26 : 16; Y.koy(torna([[r * .55, h * .02], [r * 1.02, -h * .10], [r * 1.12, h * .02], [r * 1.06, h * .22], [r * .84, h * .56], [r * .50, h * .84], [r * .16, h * .98], [0, h]], D), SAPKA, { tur: 2, m: mat4(x, y, z) }); Y.koy(dal([[0, h * .94, 0], [r * .04, h * 1.15, 0], [r * .16, h * 1.34, 0]], r * .10, r * .12, 6, 4), '7a4a30', { m: mat4(x, y, z), ince: .7 }); if (sap) for (const s of [-1, 1]) Y.koy(levha([[0, 0], [s * .5, .34], [s * 1.0, .30], [s * 1.35, .02], [s * .85, -.16], [s * .4, -.12]].slice().sort(() => 0), .1), s > 0 ? 'e88a3a' : 'f2b445', { m: mat4(x, y + h * 1.04, z + r * .1, r * .5), ince: .6 }); };
  const pencere = (Y, x, y, z, w, h, f) => { Y.koy(levha(kemer(w * 1.45, h * 1.24), .3), CERCEVE, { tur: 7, m: mat4(x, y - .14, z, 1, 0, f) }); Y.koy(levha(kemer(w, h), .3), PENC, { tur: 5, m: mat4(x + Math.sin(f) * .14, y, z + Math.cos(f) * .14, 1, 0, f), ince: .3 }); for (const [sx, sy] of [[.07, h * .86], [w * .95, .07]]) { const g = new THREE.BoxGeometry(sx * 2, sy, .1); g.deleteAttribute('uv'); Y.koy(g, CERCEVE, { m: mat4(x + Math.sin(f) * .30, y + h * .42, z + Math.cos(f) * .30, 1, 0, f), ince: .01 }); } };
  const fenerAs = (Y, x, y, z, ip, b) => { Y.koy(boru([[0, 0, 0], [.03, -ip * .5, 0], [0, -ip, 0]], .05 * b + .02, 4, 3), '7a4a30', { m: mat4(x, y, z), ince: .5 }); Y.koy(torna([[0, -1.5], [.16, -1.36], [.52, -1.0], [.66, -.5], [.62, 0]], 14), PENC, { tur: 5, m: mat4(x, y - ip - .5 * b, z, b), ince: .7 }); sapka(Y, x, y - ip - .55 * b, z, .66 * b, .62 * b); };

  /* ---------- Meşe Dede: gövde, kökler, dallar, yüz, kapı, pencereler, sincap evi, salıncak ---------- */
  function mese(Y) {
    const D = MV.pc ? 44 : 30, N = MV.pc ? 20 : 14; Y.ust = mat4(SX, SY + .4, SZ, SO);
    { const P = [], U = [], I = [], H = 18; for (let i = 0; i <= N; i++) { const t = i / N, y = -2.2 + (H + 2.2) * t, yy = Math.max(0, y); for (let j = 0; j <= D; j++) { const a = j / D * 2 * PI, kok = Math.exp(-yy / 1.7), r = (3.5 + 1.25 * Math.exp(-yy / 3.2) - .05 * yy + 1.1 * MV.yum(12, 18, y)) * (1 + .035 * Math.sin(a * 7 + y * .3) + kok * .46 * Math.pow(Math.abs(Math.cos(a * 2.5 + .4)), 2.2)); P.push(Math.sin(a) * r + .35 * Math.sin(y * .22), y, Math.cos(a) * r * .86); U.push(j / D, y); } } for (let i = 0; i < N; i++) for (let j = 0; j < D; j++) { const a = i * (D + 1) + j, b = a + D + 1; I.push(a, a + 1, b, b, a + 1, b + 1); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); Y.koy(g, KAB, { tur: 1 }); }
    const d2 = MV.pc ? 12 : 8, L = [[[[-2.2, 14, .3], [-6.0, 17.2, 1.0], [-10.5, 18.4, 1.2], [-14.0, 21, .6]], 1.7, .5], [[[2.2, 13.4, .4], [6.4, 15.6, 1.2], [11.0, 16.0, 1.4], [14.6, 18.6, .8]], 1.7, .5], [[[-1.2, 16.5, 0], [-3.6, 21, 0], [-6.8, 25, -.4]], 1.6, .5], [[[1.2, 16.5, 0], [3.4, 21.4, 0], [7.4, 25.4, -.4]], 1.6, .5], [[[0, 16.5, 0], [.4, 22, -.3], [-.4, 27, -.6]], 1.8, .5], [[[-8.2, 17.8, 1.1], [-10.4, 15.9, 1.8], [-12.6, 15.8, 2.0]], .6, .22]]; for (const [n, a, b] of L) Y.koy(dal(n, a, b, d2, MV.pc ? 12 : 8), KAB, { tur: 1 });
    /* yüz */
    const zO = 3.05; for (const s of [-1, 1]) { Y.koy(disk(1.42, 1.56, .55, 26), KAB2, { m: mat4(s * 1.62 + .3, 9.6, zO - .02), ince: .6 }); Y.koy(disk(1.18, 1.32, .60, 28), 'ffffff', { tur: 6, m: mat4(s * 1.62 + .3, 9.6, zO + .16), ince: .3 });
      Y.koy(disk(.95, .62, .30, 14), 'f08a72', { tur: 8, m: mat4(s * 2.55 + .3, 7.25, zO - .30, 1, 0, s * .45), ince: .01 });
      Y.koy(dal([[s * .70, 12.15, .55], [s * 1.7, 12.40, .60], [s * 2.80, 11.75, .15]], .30, .20, 8, 6, .12), s > 0 ? 'f0a03c' : 'f0a03c', { m: mat4(.3, 0, zO + .15), ince: .8 }); }
    Y.koy(new THREE.SphereGeometry(1, 16, 12), 'c98a5c', { m: mat4(.3, 7.95, zO + .55, [.78, .66, .75]), ince: .9 });
    { const K = [], M = 16; for (let i = 0; i <= M; i++) { const t = i / M * 2 - 1; K.push([t * 1.9, 6.75 - .62 * (1 - t * t)]); } for (let i = M; i >= 0; i--) { const t = i / M * 2 - 1; K.push([t * 1.9, 6.80 - 2.05 * Math.pow(1 - t * t, .75)]); } Y.koy(levha(K, .5), '7c2440', { m: mat4(.3, 0, zO + .28), ince: .9 }); const T = []; for (let i = 0; i <= 14; i++) { const a = i / 14 * 2 * PI; T.push([Math.cos(a) * .92, 5.20 + Math.sin(a) * .40]); } Y.koy(levha(T, .1), 'ff8f8a', { m: mat4(.3, 0, zO + .55), ince: .01 }); }
    /* kapı ve basamak, posta kutusu gibi küçük lamba */
    Y.koy(levha(kemer(1.35, 3.5), .8), CERCEVE, { tur: 7, m: mat4(.2, -.4, 4.35) }); Y.koy(levha(kemer(1.05, 3.05), .8), KAPI, { tur: 3, m: mat4(.2, -.4, 4.52), ince: .5 }); Y.koy(disk(.40, .40, .16, 14), PENC, { tur: 5, m: mat4(.2, 1.55, 4.95), ince: .5 }); Y.koy(new THREE.SphereGeometry(.13, 8, 6), 'ffd35a', { m: mat4(.85, .9, 5.0), ince: .4 });
    for (let i = 0; i < 3; i++) Y.koy(torna([[0, .4], [2.0 + i * .7, .4], [2.1 + i * .7, .3], [2.1 + i * .7, -.6]], 20), i % 2 ? 'e8bf92' : 'd9a878', { m: mat4(.2, -.75 - i * .42, 4.4 + i * .2, [1, 1, .6]), ince: .6 });
    pencere(Y, -2.75, 3.4, 3.2, .46, 1.3, -.65); pencere(Y, 3.2, 3.0, 3.1, .46, 1.3, .65); pencere(Y, -.9, 14.2, 2.9, .50, 1.5, -.12); pencere(Y, 1.7, 14.6, 2.9, .40, 1.2, .25);
    /* sincap evi: sağ dalın üstünde */
    { const x = 10.2, y = 17.0, z = 2.2; const g = new THREE.CylinderGeometry(3.1, 2.9, .5, 20); g.deleteAttribute('uv'); Y.koy(g, TAHTA, { m: mat4(x, y, z) }); Y.koy(torna([[1.7, 0], [2.15, 1.4], [2.1, 2.8], [1.6, 3.6]], 20), 'f6dcae', { tur: 3, vs: 1.6, m: mat4(x, y + .2, z) }); sapka(Y, x, y + 3.4, z, 2.5, 2.5, 1); Y.koy(disk(.92, .92, .3, 20), CERCEVE, { tur: 7, m: mat4(x - .3, y + 2.0, z + 1.95) }); Y.koy(disk(.66, .66, .3, 18), PENC, { tur: 5, m: mat4(x - .3, y + 2.0, z + 2.12), ince: .3 });
      for (let i = 0; i < 9; i++) { const a = -1.5 + i / 8 * 3.0; Y.koy(torna([[.12, 0], [.12, 1.0], [.2, 1.05], [0, 1.25]], 6), 'f2c27a', { m: mat4(x + Math.sin(a) * 2.9, y + .25, z + Math.cos(a) * 2.9), ince: .5 }); } { const K = []; for (let i = 0; i <= 12; i++) { const a = -1.5 + i / 12 * 3.0; K.push([x + Math.sin(a) * 2.9, y + 1.05, z + Math.cos(a) * 2.9]); } Y.koy(boru(K, .11, 5, 14), 'f2c27a', { ince: .5 }); }
      /* ip merdiven */ for (const s of [-.62, .62]) Y.koy(boru([[x + 1.4 + s, y, z + 2.6], [x + 1.6 + s, y - 8, z + 2.8], [x + 1.4 + s, y - 17.4, z + 3.0]], .08, 4, 10), 'c98a50', { ince: .4 }); for (let i = 0; i < 14; i++) { const t = (i + .6) / 14; Y.koy(boru([[-.85, 0, 0], [.85, 0, 0]], .15, 5, 1), 'f0c48a', { m: mat4(x + 1.4 + .3 * Math.sin(t * PI), y - 17.2 * t, z + 2.7 + .3 * t), ince: .5 }); } }
    /* salıncak ve palamut fenerler */
    for (const s of [-.9, .9]) Y.koy(boru([[-11.0 + s, 18.4, 1.8], [-11.0 + s, 10, 1.9], [-11.0 + s, 3.6, 2.0]], .08, 4, 2), 'c98a50', { ince: .4 }); { const g = new THREE.BoxGeometry(2.9, .32, 1.1); g.deleteAttribute('uv'); Y.koy(g, KAPI, { m: mat4(-11.0, 3.5, 2.0) }); }
    fenerAs(Y, -7.2, 17.0, 2.4, 2.2, 1.15); fenerAs(Y, -14.2, 19.6, 1.8, 2.6, 1.0); fenerAs(Y, 5.9, 14.4, 2.8, 1.8, 1.05); fenerAs(Y, 14.4, 17.4, 2.0, 2.4, 1.0);
    Y.ust = null;
  }
  /* palamut şapkalı evcik */
  function evcik(Y, x, z, b, renk, kapi, don) { const y = golY(z) - .2; Y.ust = mat4(x, y, z, b, 0, don); Y.koy(torna([[2.0, -.6], [2.35, .6], [2.45, 2.0], [2.2, 3.6], [1.8, 4.2]], MV.pc ? 24 : 16), renk, { m: mat4(0, 0, 0) }); sapka(Y, 0, 3.8, 0, 2.6, 2.7, 1); Y.koy(torna([[.34, 0], [.34, 1.9], [.46, 1.9], [.46, 2.3], [.2, 2.3]], 8), 'c97a5a', { m: mat4(1.5, 4.9, -.2), ince: .7 });
    Y.koy(levha(kemer(.95, 2.5), .5), CERCEVE, { tur: 7, m: mat4(-.5, -.3, 2.2, 1, 0, -.2) }); Y.koy(levha(kemer(.72, 2.15), .5), kapi, { tur: 3, m: mat4(-.53, -.3, 2.34, 1, 0, -.2), ince: .5 }); Y.koy(new THREE.SphereGeometry(.10, 8, 6), 'ffd35a', { m: mat4(-.12, .7, 2.62), ince: .4 }); Y.koy(disk(.62, .62, .22, 16), CERCEVE, { tur: 7, m: mat4(1.25, 2.2, 1.95, 1, 0, .55) }); Y.koy(disk(.44, .44, .24, 16), PENC, { tur: 5, m: mat4(1.31, 2.2, 2.05, 1, 0, .55), ince: .3 }); Y.ust = null; }
  /* yol kenarı: ahşap direkte palamut fener */
  function fener(Y, x, z, h, s) { Y.koy(dal([[0, -.1, 0], [.06, h * .6, 0], [s * .12, h, 0], [s * .55, h + .42, 0], [s * 1.0, h + .30, 0]], .22, .12, 8, 10), KAB2, { tur: 1, m: mat4(x, 0, z) }); fenerAs(Y, x + s * .98, h + .30, z, .30, .62); }

  /* ---------- boyalı bitkiler: tek doku (2048×1024), kameraya dönen levhalar ----------
     BL: [x, y, z, hücre, en, ayna, kayma hızı]. Hücre: 0–3 ağaç (kızıl, turuncu, altın, zeytin), 4–7 aynı ağaçların yalnız tacı, 8 balkabakları, 9 yaprak yığını, 10 çalı, 11 pembe-mor yıldızpatı, 12 altın başak otu, 13 ot, 14 mantarlar, 15 eğrelti, 16 kütük ve palamutlar, 17 kızılgerdan, 18 yapraklar (2×2), 19 tek balkabağı */
  let BL = [], doku = null; const HC = [0, 1, 2, 3].map(i => [i * 512, 0, 512, 512, .5, .965]).concat([0, 1, 2, 3].map(i => [1024 + i * 256, 768, 256, 256, .5, .5]), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => [i % 8 * 256, 512 + (i >> 3) * 256, 256, 256, .5, .95]));
  const TACR = [{ murekkep: '#5a1f3a', koyu: '#b8383a', orta: '#e25a3c', acik: '#f7854a', isik: '#ffb872' }, { murekkep: '#6a2a34', koyu: '#cf6428', orta: '#f28a2e', acik: '#ffb048', isik: '#ffdc84' }, { murekkep: '#6e3a30', koyu: '#d98f28', orta: '#f7b936', acik: '#ffd75c', isik: '#fff2a4' }, { murekkep: '#4a3a30', koyu: '#8f8a34', orta: '#b9ac40', acik: '#dccb5a', isik: '#f8ea92' }];
  async function bitkiDoku() {
    const t = document.createElement('canvas'); t.width = 2048; t.height = 1024; const c = t.getContext('2d'), r = MV.rasgele(23), YB = MV.yaprakBoya, MK = '#4a1f3a', YK = '#5a4a2a', nf = MV.nefes || (() => 0); c.lineJoin = c.lineCap = 'round';
    const lin = (x0, y0, x1, y1, ...R) => { const g = c.createLinearGradient(x0, y0, x1, y1); R.forEach((q, i) => g.addColorStop(i / (R.length - 1), q)); return g; }, rad = (x, y, a, b, ...R) => { const g = c.createRadialGradient(x, y, a, x, y, b); R.forEach((q, i) => g.addColorStop(i / (R.length - 1), q)); return g; };
    const sek = (yol, dolgu, ic, en = 5, mu = MK) => { c.beginPath(); yol(); c.strokeStyle = mu; c.lineWidth = en * 2; c.stroke(); c.fillStyle = dolgu; c.fill(); if (ic) { c.save(); c.clip(); ic(); c.restore(); } };
    const hucre = (i, f) => { const [x, y, w, h] = HC[i]; c.save(); c.translate(x, y); c.beginPath(); c.rect(2, 2, w - 4, h - 4); c.clip(); f(); c.restore(); };
    const parla = (x, y, a, b, d, g = .5) => { c.fillStyle = `rgba(255,255,255,${g})`; c.beginPath(); c.ellipse(x, y, a, b, d, 0, 7); c.fill(); };
    const sap = (N, k, a = '#a8a24a', b = '#dccb6a', m = YK) => { const yol = () => { c.beginPath(); c.moveTo(N[0], N[1]); c.bezierCurveTo(...N.slice(2)); }; for (const [w, q, dx] of [[k + 8, m, 0], [k, a, 0], [k * .32, b, -k * .22]]) { c.save(); c.translate(dx, 0); yol(); c.strokeStyle = q; c.lineWidth = w; c.stroke(); c.restore(); } };
    const yap = (x, y, l, w, a, k1 = '#d6d060', k2 = '#9a9438', m = YK) => { c.save(); c.translate(x, y); c.rotate(a); if (a < 0) c.scale(-1, 1); sek(() => { c.moveTo(-6, 0); c.bezierCurveTo(-w, -l * .30, -w * .7, -l * .75, w * .55, -l); c.bezierCurveTo(w * 1.0, -l * .62, w * .95, -l * .25, 6, 0); c.closePath(); }, lin(0, -l, 0, 0, k1, k2), () => { c.fillStyle = 'rgba(255,250,190,.38)'; c.beginPath(); c.moveTo(-6, 0); c.bezierCurveTo(-w, -l * .30, -w * .7, -l * .75, w * .55, -l); c.bezierCurveTo(-w * .1, -l * .7, -w * .15, -l * .3, -2, 0); c.fill(); }, 4, m); c.restore(); };
    /* çınar yaprağı: 5 sivri dilim, yumuşak girintiler */
    const cinar = (x, y, R, a, k1, k2, en = 4) => { c.save(); c.translate(x, y); c.rotate(a); const T = [[0, 1], [.62, .80], [1.18, .92], [1.85, .62]], N = []; c.strokeStyle = MK; c.lineWidth = en * 2.2; c.beginPath(); c.moveTo(0, R * .2); c.quadraticCurveTo(R * .06, R * .7, R * .16, R * 1.0); c.stroke();
      sek(() => { c.moveTo(0, R * .42); for (const s of [1, -1]) { const U = s > 0 ? T.slice().reverse() : T; U.forEach(([w, q], i) => { if (s < 0 && i === 0) return; const an = -PI / 2 + s * w, X = Math.cos(an) * R * q, Y = Math.sin(an) * R * q, pv = s > 0 ? an + .30 : an + .30, g = R * .47; c.quadraticCurveTo(Math.cos(pv) * g * 1.05, Math.sin(pv) * g * 1.05, X, Y); const sn = an - .30; c.quadraticCurveTo(Math.cos(sn) * g * 1.05, Math.sin(sn) * g * 1.05, Math.cos(an - .34) * g * .92, Math.sin(an - .34) * g * .92); }); } c.quadraticCurveTo(-R * .3, R * .3, 0, R * .42); }, lin(-R * .5, -R, R * .5, R * .6, k1, k2), () => { c.strokeStyle = 'rgba(120,40,40,.55)'; c.lineWidth = en * .7; for (const w of [0, .62, -.62, 1.18, -1.18]) { c.beginPath(); c.moveTo(0, R * .35); c.lineTo(Math.cos(-PI / 2 + w) * R * .72, Math.sin(-PI / 2 + w) * R * .72); c.stroke(); } parla(-R * .28, -R * .30, R * .20, R * .10, -.9, .35); }, en); c.restore(); };
    const mese = (x, y, l, a, k1, k2, en = 4) => { c.save(); c.translate(x, y); c.rotate(a); sek(() => { c.moveTo(0, l * .5); for (const [w, q] of [[.14, .30], [.26, .14], [.17, .04], [.34, -.12], [.20, -.22], [.27, -.38]]) c.quadraticCurveTo(l * w * 1.25, l * (q + .07), l * w, l * q); c.quadraticCurveTo(l * .14, -l * .56, 0, -l * .54); for (const [w, q] of [[.27, -.38], [.20, -.22], [.34, -.12], [.17, .04], [.26, .14], [.14, .30]]) c.quadraticCurveTo(-l * w * 1.25, l * (q - .07), -l * w, l * q); c.quadraticCurveTo(-l * .05, l * .42, 0, l * .5); }, lin(-l * .3, -l * .5, l * .3, l * .5, k1, k2), () => { c.strokeStyle = 'rgba(120,40,40,.5)'; c.lineWidth = en * .7; c.beginPath(); c.moveTo(0, l * .5); c.lineTo(0, -l * .4); for (const q of [.1, -.12, -.32]) for (const s of [-1, 1]) { c.moveTo(0, l * (q + .1)); c.lineTo(s * l * .2, l * (q - .04)); } c.stroke(); parla(-l * .12, -l * .22, l * .06, l * .16, .2, .35); }, en); c.restore(); };
    const kabak = (x, y, R, k = 0) => { const K = [['#ffc25c', '#fb8f34', '#d85a2c'], ['#fff0c4', '#f8d58c', '#dca45e'], ['#ffa862', '#ee6a34', '#b83c2e']][k]; c.save(); c.translate(x, y); sek(() => { c.moveTo(-R * .10, -R * .62); c.quadraticCurveTo(-R * .12, -R * .95, R * .14, -R * 1.12); c.lineTo(R * .32, -R * 1.0); c.quadraticCurveTo(R * .12, -R * .85, R * .16, -R * .6); }, lin(0, -R, 0, -R * .6, '#c9c060', '#7f7f3a'), null, 4, YK); for (const [dx, rx] of [[-.62, .42], [.62, .42], [-.34, .46], [.34, .46], [0, .42]]) sek(() => c.ellipse(dx * R, 0, rx * R, R * (.72 - Math.abs(dx) * .12), 0, 0, 7), lin(-R * .3 + dx * R, -R * .7, dx * R + R * .2, R * .7, ...K), () => { parla(dx * R - R * .12, -R * .26, R * .09, R * .24, .2, .42); c.fillStyle = 'rgba(120,30,60,.20)'; c.beginPath(); c.ellipse(dx * R + R * .1, R * .62, R * .5, R * .30, 0, 0, 7); c.fill(); }, 3.4); c.restore(); };
    const palamut = (x, y, R, a) => { c.save(); c.translate(x, y); c.rotate(a); sek(() => { c.moveTo(-R * .62, -R * .1); c.bezierCurveTo(-R * .66, R * .7, -R * .2, R * .98, 0, R * 1.16); c.bezierCurveTo(R * .2, R * .98, R * .66, R * .7, R * .62, -R * .1); }, lin(-R * .5, 0, R * .5, 0, '#f0b45e', '#d08436', '#9a5628'), () => parla(-R * .26, R * .3, R * .08, R * .28, .1, .6), 3.4); sek(() => { c.moveTo(-R * .78, 0); c.bezierCurveTo(-R * .8, -R * .85, R * .8, -R * .85, R * .78, 0); c.quadraticCurveTo(0, R * .2, -R * .78, 0); }, lin(0, -R * .7, 0, R * .1, '#c98a50', '#7f4c30'), () => { c.strokeStyle = 'rgba(70,30,30,.5)'; c.lineWidth = 2; for (let i = -4; i < 5; i++) { c.beginPath(); c.moveTo(i * R * .26 - R * .4, -R); c.lineTo(i * R * .26 + R * .4, R * .3); c.moveTo(i * R * .26 + R * .4, -R); c.lineTo(i * R * .26 - R * .4, R * .3); c.stroke(); } }, 3.4); c.strokeStyle = MK; c.lineWidth = 7; c.beginPath(); c.moveTo(0, -R * .62); c.lineTo(R * .08, -R * .95); c.stroke(); c.restore(); };
    for (let i = 0; i < 4; i++) { hucre(i, () => {
      const kv = [10, -14, 8, -6][i], gov = () => { c.moveTo(206, 498); c.bezierCurveTo(236, 470, 232 + kv, 420, 232 + kv, 300); c.lineTo(280 + kv, 300); c.bezierCurveTo(280 + kv, 420, 280, 470, 312, 498); c.quadraticCurveTo(284, 488, 270, 498); c.quadraticCurveTo(256, 486, 242, 498); c.closePath(); };
      sek(gov, lin(206, 0, 312, 0, '#c08a62', '#a06a4c', '#6e4040'), () => { c.strokeStyle = 'rgba(74,31,58,.45)'; c.lineWidth = 3; for (const x of [246, 258, 268]) { c.beginPath(); c.moveTo(x + kv, 330); c.bezierCurveTo(x + kv, 400, x, 440, x + (x - 258) * 1.6, 494); c.stroke(); } c.fillStyle = 'rgba(80,20,60,.28)'; c.fillRect(200, 330, 120, 62); }, 6);
      for (const s of [-1, 1]) { c.strokeStyle = MK; c.lineWidth = 26; c.beginPath(); c.moveTo(256 + kv, 392); c.quadraticCurveTo(256 + kv + s * 30, 350, 256 + s * 84, 320); c.stroke(); c.strokeStyle = '#a06a4c'; c.lineWidth = 15; c.stroke(); }
      c.save(); c.translate(56, 2); c.scale(1, .97); YB.tac(c, 400, r, TACR[i], i % 2 ? 'agac' : 'top'); c.restore(); }); await nf(); }
    for (let i = 0; i < 4; i++) hucre(4 + i, () => { c.save(); c.translate(3, 3); YB.tac(c, 250, r, TACR[i], 'top'); c.restore(); }); await nf();
    const YR = [['#ffcf6a', '#f08a2e'], ['#ff9a5a', '#d84a34'], ['#fff09a', '#f0b434'], ['#f47a5a', '#b02f40'], ['#eadc78', '#b0a038']];
    hucre(8, () => { yap(40, 240, 60, 16, -.9); kabak(74, 172, 66, 0); kabak(196, 190, 48, 1); kabak(134, 206, 42, 2); cinar(228, 236, 20, .8, ...YR[1], 3); mese(24, 236, 34, 1.2, ...YR[2], 3); }); await nf();
    hucre(9, () => { sek(() => { c.moveTo(14, 244); c.quadraticCurveTo(40, 150, 90, 132); c.quadraticCurveTo(130, 96, 172, 130); c.quadraticCurveTo(222, 156, 242, 244); c.closePath(); }, '#d86a34'); for (let k = 0; k < 58; k++) { const v = Math.pow(r(), .8), y = 236 - v * 124, w = 108 * Math.sqrt(1 - v * .86), x = 128 + (r() * 2 - 1) * w, q = YR[Math.floor(r() * 5)]; k % 2 ? cinar(x, y, 17 + 6 * r(), r() * 6.28, q[0], q[1], 2.4) : mese(x, y, 38 + 10 * r(), r() * 6.28, q[0], q[1], 2.4); } palamut(96, 214, 17, -.6); palamut(170, 222, 15, .7); }); await nf();
    hucre(10, () => { c.save(); c.translate(4, 34); c.scale(.97, .90); YB.tac(c, 256, r, TACR[0], 'cali'); c.restore(); for (const [x, y] of [[62, 176], [76, 190], [120, 126], [134, 138], [178, 160], [192, 172], [212, 206], [104, 204], [150, 196], [40, 214]]) sek(() => c.arc(x, y, 8, 0, 7), rad(x - 3, y - 3, 1, 11, '#fff6c0', '#ffcf4a', '#ee8a30'), null, 2.6); }); await nf();
    hucre(11, () => { const F = [[66, 96, 34, 0], [128, 58, 38, 1], [192, 100, 34, 0], [98, 140, 28, 1], [162, 146, 28, 0]]; F.forEach(([x, y]) => sap([128, 246, 128, 200, x, 180, x, y], 5)); for (const a of [-.9, -.35, .4, .95]) yap(128, 247, 84, 15, a); F.forEach(([x, y, R, k]) => { for (let i = 0; i < 16; i++) { c.save(); c.translate(x, y); c.rotate(i / 16 * 2 * PI); sek(() => c.ellipse(0, -R * .66, R * .13, R * .36, 0, 0, 7), lin(0, -R, 0, -R * .3, k ? '#f6d0ff' : '#ffd0e2', k ? '#b078e0' : '#f07aa6'), null, 2.4); c.restore(); } sek(() => c.arc(x, y, R * .34, 0, 7), rad(x - 4, y - 4, 1, R * .4, '#fff3a8', '#ffc53e', '#e8862e'), null, 2.6); }); }); await nf();
    hucre(12, () => { for (const [x, y, e] of [[44, 74, -1], [88, 40, -1], [132, 24, 1], [174, 44, 1], [214, 82, 1]]) { sap([128, 246, 128, 190, x, 170, x, y + 30], 4, '#d8b04e', '#ffe69a'); for (let j = 7; j >= 0; j--) for (const s of [-1, 1]) sek(() => c.ellipse(x + s * 7, y + j * 9, 6, 9, s * .5, 0, 7), (j + s) % 2 ? '#ffd974' : '#f4b34a', null, 2.4, '#7a4a34'); } for (const a of [-.7, -.2, .3, .8]) yap(128, 247, 92, 13, a, '#f6e08a', '#c4a040'); });
    hucre(13, () => { for (const [x, l, a, k] of [[96, 90, -.7, 0], [160, 96, .7, 0], [112, 132, -.25, 1], [146, 126, .28, 1], [128, 104, .02, 0]]) yap(x, 246, l, 15, a, k ? '#f0e27a' : '#d8cc5a', k ? '#b8a840' : '#98923a'); });
    hucre(14, () => { const man = (x, y, w, h, b, K) => { sek(() => { c.moveTo(x - w * .26, y); c.quadraticCurveTo(x - w * .16, y - b * .5, x - w * .20, y - b); c.lineTo(x + w * .20, y - b); c.quadraticCurveTo(x + w * .16, y - b * .5, x + w * .28, y); c.quadraticCurveTo(x, y + 8, x - w * .26, y); }, lin(x - w * .3, 0, x + w * .3, 0, '#fffaf0', '#f4dcc0', '#cfa898')); sek(() => { c.moveTo(x - w, y - b + 4); c.bezierCurveTo(x - w * .95, y - b - h * 1.3, x + w * .95, y - b - h * 1.3, x + w, y - b + 4); c.quadraticCurveTo(x, y - b + h * .36, x - w, y - b + 4); }, lin(x - w * .4, y - b - h, x + w * .4, y - b, ...K), () => { for (const [a, q, s] of [[-.45, -.42, .15], [.15, -.70, .17], [.55, -.30, .13], [-.02, -.22, .11]]) { c.fillStyle = 'rgba(255,248,230,.95)'; c.beginPath(); c.ellipse(x + a * w, y - b + q * h, s * w, s * w * .75, 0, 0, 7); c.fill(); } parla(x - w * .5, y - b - h * .6, w * .16, h * .10, -.6, .5); }); }; man(178, 240, 50, 56, 76, ['#ff9a6a', '#e4543c', '#ae2f42']); man(92, 244, 66, 76, 100, ['#ffb86a', '#ee6e38', '#bc3e3a']); man(34, 244, 24, 26, 32, ['#ffd98a', '#f0a040', '#c46a34']); for (const [x, a] of [[130, -.3], [142, .4], [226, .5]]) yap(x, 248, 54, 11, a); });
    hucre(15, () => { for (const [a, l] of [[-1.15, 150], [1.12, 148], [-.62, 190], [.60, 186], [-.05, 206]]) { c.save(); c.translate(128, 246); c.rotate(a); const e = a < 0 ? -1 : 1, X = q => e * 34 * q * q, Y = q => -l * q; for (let i = 11; i >= 1; i--) { const q = i / 11.5, b = 46 * Math.sin(PI * Math.pow(q, .65)) + 9; for (const s of [-1, 1]) YB.yaprak(c, X(q), Y(q), b, -PI / 2 + s * 1.05 + e * .3 * q, i % 2 ? '#f2a648' : '#e08a3c', '#7a3430', 2.4); } c.strokeStyle = '#7a3430'; c.lineWidth = 7; c.beginPath(); for (let i = 0; i <= 10; i++) c.lineTo(X(i / 10), Y(i / 10)); c.stroke(); c.strokeStyle = '#ffd488'; c.lineWidth = 3; c.stroke(); c.restore(); } }); await nf();
    hucre(16, () => { sek(() => { c.moveTo(40, 244); c.bezierCurveTo(62, 226, 60, 190, 60, 150); c.lineTo(196, 150); c.bezierCurveTo(196, 190, 196, 226, 220, 244); c.quadraticCurveTo(170, 236, 128, 246); c.quadraticCurveTo(84, 236, 40, 244); }, lin(40, 0, 220, 0, '#c99468', '#a46c4c', '#6e4040'), () => { c.strokeStyle = 'rgba(74,31,58,.5)'; c.lineWidth = 3.4; for (const x of [84, 106, 132, 158, 178]) { c.beginPath(); c.moveTo(x, 160); c.bezierCurveTo(x + 5, 190, x - 5, 210, x + (x - 130) * .35, 244); c.stroke(); } }); sek(() => c.ellipse(128, 150, 69, 26, 0, 0, 7), lin(60, 130, 196, 170, '#ffe6b8', '#f0c088'), () => { c.strokeStyle = 'rgba(176,104,64,.75)'; c.lineWidth = 3; for (const q of [.82, .60, .38, .16]) { c.beginPath(); c.ellipse(124, 150, 69 * q, 26 * q, 0, 0, 7); c.stroke(); } }); palamut(98, 122, 23, .25); palamut(146, 126, 21, -.35); palamut(122, 106, 20, 1.3); palamut(226, 226, 16, .9); cinar(34, 226, 24, -.5, ...YR[1], 3); }); await nf();
    hucre(17, () => { sek(() => { c.moveTo(58, 150); c.lineTo(10, 176); c.lineTo(22, 188); c.lineTo(76, 178); }, '#8a5a4a'); for (const x of [120, 146]) { c.strokeStyle = MK; c.lineWidth = 10; c.beginPath(); c.moveTo(x, 206); c.lineTo(x + 4, 240); c.lineTo(x + 16, 242); c.stroke(); c.strokeStyle = '#e09a4a'; c.lineWidth = 4; c.stroke(); } sek(() => { c.moveTo(46, 146); c.bezierCurveTo(80, 118, 84, 48, 146, 44); c.bezierCurveTo(206, 42, 216, 104, 206, 144); c.bezierCurveTo(198, 196, 158, 214, 122, 210); c.bezierCurveTo(82, 206, 62, 180, 46, 146); }, lin(0, 44, 0, 210, '#c08a68', '#9a644e'), () => { c.fillStyle = lin(0, 80, 0, 210, '#ff9a4a', '#f0603c', '#ffe9cc'); c.beginPath(); c.ellipse(178, 142, 58, 64, 0, 0, 7); c.fill(); }); sek(() => { c.moveTo(62, 146); c.bezierCurveTo(90, 118, 132, 128, 138, 150); c.bezierCurveTo(126, 184, 90, 184, 48, 170); c.closePath(); }, lin(60, 120, 120, 180, '#b27a5c', '#7c4c48'), null, 4); sek(() => { c.moveTo(204, 88); c.lineTo(238, 100); c.lineTo(204, 110); c.closePath(); }, '#ffc04a', null, 4); c.fillStyle = '#fff'; c.beginPath(); c.arc(176, 88, 17, 0, 7); c.fill(); c.fillStyle = '#2f1430'; c.beginPath(); c.arc(180, 88, 13, 0, 7); c.fill(); parla(176, 82, 5, 5, 0, 1); parla(185, 94, 2.6, 2.6, 0, .9); });
    hucre(18, () => { cinar(64, 58, 48, .3, ...YR[1], 4); mese(192, 62, 106, .4, ...YR[2], 4); mese(64, 190, 106, -.3, ...YR[0], 4); cinar(192, 184, 48, -.4, ...YR[0], 4); });
    hucre(19, () => { kabak(128, 164, 98, 0); yap(132, 78, 60, 20, 1.3, '#d6d060', '#8f9038'); });
    const d = new THREE.CanvasTexture(t); d.colorSpace = THREE.SRGBColorSpace; d.anisotropy = 4; d.onUpdate = () => { d.onUpdate = null; setTimeout(() => { if (d.image === t) { t.width = t.height = 1; } }, 0); }; return d;
  }
  function bitkiAg(pus, renk, sira) {
    BL.sort((a, b) => a[2] - b[2]); const P = [], U = [], M = [], I = []; for (const [x, y, z, k, w, ay, hz] of BL) { const [X, Y, W, H, ax, ae] = HC[k], n = P.length / 3, h = w * H / W; [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(q => { P.push(x + (q[0] - ax) * w, y + (q[1] - 1 + ae) * h, z); U.push((X + 3 + (ay ? 1 - q[0] : q[0]) * (W - 6)) / 2048, 1 - (Y + 3 + (1 - q[1]) * (H - 6)) / 1024); M.push(x, hz || 0, k === 8 || k === 9 ? 0 : k < 8 ? (.25 + q[1]) * .012 * h : q[1] * .02 * w, z > 13.5 ? 2 : 0); }); I.push(n, n + 1, n + 2, n + 2, n + 1, n + 3); } BL = [];
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('aM', new THREE.Float32BufferAttribute(M, 4)); g.setIndex(I);
    const m = new THREE.ShaderMaterial({ transparent: true, toneMapped: false, uniforms: { uT: u.uT, uZ: u.uZ, uSev: u.uSev, uD: { value: doku }, uP: { value: pus }, uC: { value: L3(renk) } }, vertexShader: 'attribute vec4 aM; uniform float uT,uZ,uSev; varying vec2 vU; void main(){ vU=uv; vec3 p=position; float cx=aM.x; if(aM.y!=0.){ float n=mod(cx+uT*aM.y+90.,220.)-90.; p.x+=n-cx; cx=n; } p.x+=aM.z*sin(uZ*1.15+aM.x); if(aM.w>1.5){ float s=smoothstep(17.,22.,-(modelViewMatrix*vec4(cx,0.,p.z,1.)).z); p.x=cx+(p.x-cx)*s; p.y*=s; } else p.y+=aM.w*(.10*sin(uT*1.1+aM.x)); p.xz+=(p.x-cx)*(normalize(vec2(viewMatrix[0][0],viewMatrix[2][0]))-vec2(1.,0.)); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }',
      fragmentShader: `uniform sampler2D uD; uniform float uP; uniform vec3 uC; varying vec2 vU; void main(){ vec4 c=texture2D(uD,vU,-.6); if(c.a<.35) discard; gl_FragColor=vec4(mix(c.rgb,uC,uP),smoothstep(.35,.75,c.a));
        #include <colorspace_fragment>
      }` }), o = new THREE.Mesh(g, m); o.name = 'bitki'; o.frustumCulled = false; o.renderOrder = sira; return o;
  }
  /* ---------- zemin: kütük dilimi döşeli toprak yol, altın-yeşil çimen, dökülmüş yapraklar, çayıra inen yamaç ---------- */
  function zemin() {
    const S = [[-15.5, -1.5], [-8.6, 0], [70, 0]], P = [], N = [], I = []; for (const [z, y] of S) for (const x of [-420, 520]) { P.push(x, y, z); N.push(0, 1, 0); } for (let i = 0; i < 2; i++) { const n = i * 2; I.push(n, n + 2, n + 1, n + 1, n + 2, n + 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(12), 2)); g.setIndex(I);
    const m = MV.boya({ isl: 0, ortam: false, desen: `duz=1.; float z=p.z; vec3 cz=R(104.,52.,62.);
      vec2 q=vec2(p.x*.16+.05*z,z*.42); float n=gr(q)*.6+gr(q*2.3+5.)*.4; c=mix(R(176.,178.,74.),R(206.,200.,88.),ks(.44,n)); c=mix(c,R(236.,220.,112.),ks(.63,n)*.85);
      { vec2 t=p.xz*vec2(2.2,1.1), i=floor(t), f=fract(t)-.5; float h=hs(i); c=mix(c,R(140.,146.,58.),(1.-ks(.05,abs(f.x+f.y*.4*(h-.5))))*step(.66,h)*smoothstep(-.5,.3,f.y)*.7); }
      float y0=-3.4+.45*sin(p.x*.31)+.2*sin(p.x*.93+1.), y1=5.2+.5*sin(p.x*.27+2.)+.22*sin(p.x*.8), e=min(z-y0,y1-z), w=fwidth(z)+fwidth(p.x)*.4;
      { vec3 t=mix(R(206.,150.,104.),R(226.,174.,124.),ks(.46,gr(p.xz*vec2(.5,1.3)))); t=mix(t,R(240.,196.,146.),ks(.64,gr(p.xz*vec2(.8,2.)+7.))*.7);
        vec2 s=p.xz/vec2(2.05,1.75); s.x+=.5*mod(floor(s.y),2.); vec2 i=floor(s), f=fract(s)-.5-(vec2(hs(i),hs(i+4.))-.5)*.16; float h=hs(i+9.), R0=.36+.09*h, an=atan(f.y,f.x), r=length(f)*(1.+.035*sin(an*5.+h*20.)); // kütük dilimleri
        float wr=w*.45; vec3 od=h<.4?R(250.,218.,166.):h<.75?R(242.,200.,146.):R(255.,230.,186.); float hal=abs(fract(r*13.+.25*gr(vec2(an*1.5,h*9.))+h)-.5); od=mix(od,od*vec3(.88,.74,.66),(1.-ks(.12,hal))*(1.-smoothstep(.06,.16,wr*2.))*.8); od=mix(od,od*vec3(.80,.66,.62),(1.-smoothstep(.0,.02,abs(sin(an*.5+h*3.))*r*.6))*step(r,R0*.8)*.8);
        float ic=1.-smoothstep(R0-wr,R0+wr,r), al=1.-smoothstep(R0-wr,R0+wr,length(f-vec2(.02,.055))); t=mix(t,t*vec3(.74,.62,.66),al*(1.-ic)); t=mix(t,R(168.,104.,70.),ic); t=mix(t,od,1.-smoothstep(R0-.045-wr,R0-.045+wr,r)); t=mix(t,cz,(1.-smoothstep(.012,.012+wr*1.6,abs(r-R0)))*.62);
        float ci=1.-smoothstep(-w,w,-e); c=mix(c,t,ci); c=mix(c,R(150.,150.,60.),(1.-ks(.34+.30*abs(sin(p.x*2.6))+.2*sin(p.x*5.1),abs(e+.1)))*step(e,.6)*.9); c=mix(c,cz,(1.-smoothstep(.03,.03+w,abs(e-.42-.26*abs(sin(p.x*2.6)))))*.38); }
      for(int j=0;j<2;j++){ float J=float(j); vec2 s=p.xz*(j==0?vec2(.80,.52):vec2(1.25,.80))+J*13.7, i=floor(s), f=fract(s)-.5-(vec2(hs(i+2.),hs(i+5.))-.5)*.4; float h=hs(i+7.), a=h*37.; f=vec2(cos(a)*f.x-sin(a)*f.y,sin(a)*f.x+cos(a)*f.y); // düşmüş yapraklar
        float cv=step(hs(i+11.),(e>0.?.16:.40)+.2*step(8.,z)); f/=(.95+.35*h); float en2=.155*(1.-pow(abs(f.x)/.27,1.7))*(1.+.22*sin(f.x*46.)), d=abs(f.y)-en2; float wd=min(w*(j==0?.5:.8),.06); float dis=(1.-smoothstep(.022,.022+wd,d))*step(abs(f.x),.29)*cv, ic=(1.-smoothstep(-wd,.004,d))*step(abs(f.x),.27)*cv;
        float k=hs(i+3.); vec3 y=k<.28?R(238.,96.,58.):k<.58?R(252.,150.,52.):k<.84?R(255.,206.,84.):R(206.,62.,62.); y=mix(y,min(y*1.12+.07,1.),step(0.,f.y)*.8); y=mix(y,y*vec3(.72,.55,.6),1.-smoothstep(.008,.008+wd,abs(f.y))); c=mix(c,c*vec3(.80,.72,.74),(1.-smoothstep(.0,.05,d-.03))*step(abs(f.x),.30)*cv*.55); c=mix(c,cz,dis*.55); c=mix(c,y,ic); }
      c=mix(c,R(150.,150.,64.),(1.-ks(-11.2+.35*sin(p.x*.8)+.2*sin(p.x*2.3),z))*.6); c=mix(c,R(204.,206.,106.),1.-ks(-12.2+.3*sin(p.x*.6+1.),z));` });
    const o = new THREE.Mesh(g, m); o.renderOrder = -30; o.frustumCulled = false; return o;
  }

  /* ---------- uçuşan yapraklar: rüzgârla salınarak iner, döner; sevinince girdap gibi coşar ---------- */
  function yapraklar() {
    const P = [], A = [], U = [], I = [], r = MV.rasgele(8), [X, Y] = HC[18]; for (let i = 0; i < 64; i++) { const n = i * 4, k = i % 4, x = -40 + 120 * r(), y = 26 * r(), z = i < 52 ? -46 + 38 * r() * r() : 8 + 5 * r(), f = r() * 6.28, s = (z > 0 ? .30 : .42) + .16 * r(); for (let j = 0; j < 4; j++) { P.push(x, y, z); A.push(j % 2 ? s : -s, j > 1 ? s : -s, f, .7 + .6 * r()); A[A.length - 1] = .7 + .6 * ((i * .618) % 1); U.push((X + (k % 2) * 128 + 3 + (j % 2) * 122) / 2048, 1 - (Y + (k >> 1) * 128 + 3 + (j > 1 ? 0 : 1) * 122) / 1024); } I.push(n, n + 1, n + 2, n + 2, n + 1, n + 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aA', new THREE.Float32BufferAttribute(A, 4)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I);
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, uniforms: { uZ: u.uZ, uSev: u.uSev, uD: { value: doku } }, vertexShader: `attribute vec4 aA; uniform float uZ,uSev; varying vec2 vU; varying float vG; void main(){ vU=uv; float f=aA.z, h=aA.w; vec3 p=position; float t=uZ*h; p.y=mod(p.y-t*.95,26.)-.4; p.x=mod(p.x+t*.75+40.,120.)-40.+1.3*sin(t*1.1+f)+.5*sin(t*2.3+f*2.); p.y+=.35*sin(t*2.2+f*2.+1.)+uSev*1.6*sin(t*2.+f*3.);
      float a=f+1.1*sin(t*1.1+f+.6), k=cos(t*1.9+f*3.), e=smoothstep(-.4,1.2,p.y)*(1.-smoothstep(22.,25.4,p.y)); vec2 q=vec2(aA.x*(.35+.65*abs(k)),aA.y)*e; q=vec2(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a)); vG=k; vec4 v=modelViewMatrix*vec4(p,1.); v.xy+=q; gl_Position=projectionMatrix*v; }`, fragmentShader: `uniform sampler2D uD; varying vec2 vU; varying float vG; void main(){ vec4 c=texture2D(uD,vU,-.5); if(c.a<.35) discard; gl_FragColor=vec4(c.rgb*(vG<0.?.88:1.),smoothstep(.35,.75,c.a));
        #include <colorspace_fragment>
      }` }), o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = -14; return o;
  }

  /* ---------- kurulum ---------- */
  async function kur(ctx) {
    if (grup) birak(); const G = grup = new THREE.Group(); G.name = 'yer_guz'; const nf = MV.nefes || (() => 0), r = MV.rasgele(77); sev = 0; BL = [];
    atlas = bulutAtlasi(ctx.cizici); atik.push(atlas); G.add(gokyuzu()); await nf(0); doku = await bitkiDoku(); atik.push(doku); await nf(0);
    G.add(bulutKatmani([{ h: 0, x: -60, y: 58, z: -164, b: 8, hiz: .30 }, { h: 3, x: 4, y: 68, z: -166, b: 8.5, hiz: .34, t: 1 }, { h: 1, x: 84, y: 60, z: -163, b: 7.6, hiz: .28 }, { h: 2, x: 130, y: 47, z: -162, b: 5.6, hiz: .22 }, { h: 2, x: -20, y: 46, z: -162, b: 5, hiz: .25, t: 1 }, { h: 0, x: 170, y: 66, z: -165, b: 8, hiz: .3, t: 1 }], ['fffdf4', 'fff0d8', 'f3d3b8', 'f3d3b8', 'b98a84'], -95, { x0: -130, x1: 220, kal: .8 }), tepeler(), gol()); await nf(0);
    /* meşenin arka tacı, gövde, ön taç */
    for (const [x, y, k, w, a] of [[-12, 25, 5, 15, 0], [12.5, 25, 4, 15, 1], [-6, 31, 4, 16, 1], [6.5, 31.5, 5, 16, 0], [0, 34, 6, 15, 0], [-16.5, 21, 4, 11, 1], [17, 22, 5, 11, 0]]) BL.push([SX + x, SY + y, SZ - 3.5, k, w, a]);
    G.add(bitkiAg(.10, 'ffe9c4', -82));
    { const Y = Yigin(); mese(Y); await nf(0); const M = malzeme(.05, 'ffe9c4', [SY - 3, SY + 6, .08]); mesePus = M.userData.pus; G.add(await ag3(Y, M, '5a2a3c', 9, -80, MV.pc ? [SX] : [])); }
    for (const [x, y, k, w, a] of [[-13.6, 26.5, 5, 11, 1], [-7.2, 27, 6, 12, 0], [0, 26.6, 5, 12.5, 1], [7.4, 29.4, 6, 11, 0], [14.4, 28.6, 5, 10.5, 1], [-3.8, 32.5, 5, 12, 0], [4, 33.5, 5, 11.5, 1], [-17.6, 22.8, 6, 7.6, 0], [18.2, 22.4, 6, 7, 1], [-3.4, 20.9, 6, 7.4, 1], [3.6, 21.0, 5, 7.2, 0], [.2, 22.4, 4, 7.6, 0]]) BL.push([SX + x, SY + y, SZ + 5, k, w, a]);
    G.add(bitkiAg(.04, 'ffe9c4', -78)); await nf(0);
    /* çayırdaki ağaçlar ve palamut evler: ortası açık */
    { const Y = Yigin(); evcik(Y, -3, -66, 1.30, 'fff0d0', 'c4503c', .15); evcik(Y, -13.5, -58, 1.0, 'ffe2b4', '4f9a94', .3); evcik(Y, 62, -62, 1.25, 'fff0d0', '4f9a94', -.3); G.add(await ag3(Y, malzeme(.08, 'ffe9c4', [-9, -8, 0]), '5a2a3c', 7, -72, [])); }
    for (const [x, z, k, w, a] of [[-9, -72, 2, 13], [-20, -66, 0, 14, 1], [-33, -72, 1, 14], [-30, -56, 2, 11, 1], [-48, -62, 3, 14], [-64, -70, 0, 15], [54, -74, 1, 13, 1], [70, -70, 0, 14], [82, -62, 2, 13], [96, -70, 1, 15, 1], [112, -66, 3, 14], [130, -72, 0, 15], [-82, -66, 1, 15], [47, -80, 2, 11], [8, -80, 3, 9, 1]]) BL.push([x, golY(z) - .3, z, k, w, a || 0]);
    for (const [x, z, k, w, a] of [[1.5, -62, 8, 2.8], [-8, -57, 10, 3.0], [57, -57, 8, 3.2], [67, -58, 10, 3.2], [18, -76, 9, 4], [38, -76, 9, 4, 1], [42, -75, 14, 3], [22, -74, 8, 3, 1]]) BL.push([x, golY(z) - .15, z, k, w, a || 0]);
    G.add(bitkiAg(.13, 'ffe9c4', -70));
    for (const [x, z, k, w, a] of [[-11.5, -31, 1, 9.5], [-21, -28, 2, 9, 1], [-31, -32, 0, 10], [-43, -29, 1, 10, 1], [-56, -31, 2, 10], [50, -31, 0, 9.5, 1], [59, -28, 2, 9.5], [69, -32, 1, 10], [80, -29, 0, 10, 1], [92, -32, 2, 10]]) BL.push([x, golY(z) - .2, z, k, w, a || 0]);
    for (const [x, z, k, w, a] of [[-5, -24, 10, 2.4], [12, -28, 13, 1.4], [20, -30, 12, 1.5], [27, -27, 13, 1.4], [35, -29, 12, 1.6], [43, -25, 10, 2.4, 1], [8, -22, 8, 2.0], [-16, -23, 9, 2.6]]) BL.push([x, golY(z) - .15, z, k, w, a || 0]);
    G.add(bitkiAg(.06, 'ffeccb', -60)); await nf(0);
    G.add(zemin());
    { const Y = Yigin(); fener(Y, -9.8, -6.6, 2.7, 1); fener(Y, 8.4, -6.8, 2.6, -1); fener(Y, 41, -6.8, 2.8, 1); fener(Y, 57, -6.8, 2.8, -1); fener(Y, -26, -6.8, 2.8, 1); fener(Y, 73, -6.8, 2.8, 1); G.add(await ag3(Y, malzeme(.02, 'ffe9c4', [-60, -59, 0]), '4a1f3a', 6, -29, [])); }
    /* yamaç kenarı: solda ve sağda ağaçlar, çalılar; kulenin arkasında yalnız alçak otlar */
    for (const [x, z, k, w, a] of [[-15.5, -11.4, 0, 7.4], [-22.5, -11.8, 1, 7.8, 1], [-30, -11.2, 2, 7.6], [-38, -11.8, 0, 8], [-46, -11.4, 1, 8, 1], [47.5, -11.6, 1, 7.4, 1], [54.5, -11.2, 0, 7.6], [62, -11.8, 2, 7.8], [70, -11.4, 1, 8, 1], [78, -11.8, 0, 8], [87, -11.4, 2, 8]]) BL.push([x, -.6, z, k, w, a || 0]);
    for (let x = -48; x < 100; x += 2.6 + 2.2 * r()) { const kl = x > 13 && x < 36; BL.push([x, -.12, -9.0 - .5 * r(), kl ? [13, 12, 11][Math.floor(r() * 3)] : [10, 11, 15, 12, 10, 9][Math.floor(r() * 6)], kl ? 1.3 + .4 * r() : 2.0 + .9 * r(), r() < .5 ? 1 : 0]); }
    for (const [x, z, k, w, a] of [[-5.0, -7.6, 8, 2.8], [5.4, -7.8, 14, 2.1, 1], [10.6, -7.8, 16, 1.9], [36.6, -7.6, 8, 2.6, 1], [44.4, -7.6, 9, 3.0], [50, -7.6, 16, 2.4], [-13, -7.6, 9, 3.0], [-18, -7.6, 14, 2.6], [64, -7.6, 8, 3]]) BL.push([x, 0, z, k, w, a || 0]);
    BL.push([10.75, 1.12, -7.7, 17, .95, 1]);
    G.add(bitkiAg(.02, 'ffe9c4', -28));
    /* öndeki çimen */
    for (let x = -30; x < 78; x += 1.5 + 1.8 * r()) { const z = 10.6 + 4.4 * r(), on = x > -11 && x < 3; BL.push([x, -.04, on ? z + 1.6 : z, on ? 13 : [11, 13, 12, 13, 14, 15][Math.floor(r() * 6)], on ? .8 : 1.1 + .6 * r(), r() < .5 ? 1 : 0]); }
    for (const [x, z, k, w] of [[-14.5, 12.6, 8, 2.6], [-17.4, 13.4, 9, 2.8], [47, 11.6, 8, 2.6], [50, 12.6, 9, 2.6], [9, 12.4, 19, 1.3], [33, 12.2, 9, 1.9]]) BL.push([x, -.05, z, k, w, 0]);
    for (let i = 0; i < 80; i++) BL.push([-52 + 116 * r(), -.04, 15.5 + 32 * r() * r(), [11, 14, 13, 12, 15][i % 5], 1.0 + .5 * r(), i % 2]); // kameraya yaklaşınca küçülüp kaybolur
    G.add(bitkiAg(0, 'ffffff', -20), yapraklar()); return G;
  }
  function guncelle(dt) { if (!grup) return; dt = dt || 0;
    if (mesePus) { const a = MV.oyun && MV.oyun.asama, h = a === 'giris' || a === 'ucus' ? .30 : .07; mesePus.x += (h - mesePus.x) * (1 - Math.exp(-2.2 * dt)); } // kuleye yakın kadrajda meşe arkada kalır: soluklaşır, kule okunur
    u.uT.value += dt; sev = Math.max(0, sev - dt * .35); const s = Math.min(1, sev); u.uSev.value += (s - u.uSev.value) * (1 - Math.exp(-4 * dt)); u.uZ.value += dt * (1 + 1.2 * u.uSev.value); }
  function birak() { if (!grup) return; grup.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { o.material.dispose(); const i = MV.boyalar ? MV.boyalar.indexOf(o.material) : -1; if (i >= 0) MV.boyalar.splice(i, 1); } }); atik.forEach(a => a.dispose()); atik = []; BL = []; if (grup.parent) grup.parent.remove(grup); grup = atlas = doku = mesePus = null; sev = u.uSev.value = 0; }
  MV.yer = MV.yer || {};
  MV.yer.guz = { kur, guncelle, birak, sevin: g => { sev = Math.min(2, sev + (g || 1)); }, isik: { ortam: 'fff4e0', golge: ['7a4430', .32], pus: 'ffe9c4' } };
  if (MV.on) { MV.on('kurtuldu', () => { if (grup) sev = 2; }); MV.on('pop', () => { if (grup) sev = Math.min(2, sev + .6); }); }
})();
