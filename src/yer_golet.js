/* Dünya 14: NİLÜFER GÖLETİ. Turkuaz sabah: suyun ortasında üç katlı havuzdan yükselen dev pembe nilüfer çeşmesi, yaprak damlı minik kurbağa evleri, mercan köprü, salkım söğütler, ördek ailesi, kâğıt gemiler, süzülen pembe taç yaprakları.
   Oyun yeri: yosunlu yassı taşlı düz kıyı (y=0), önünde de su ve nilüferler. Kule alanının (x 13–30) arkası göl ve soluk tepeler: sakin. Sahibi: yer14.
   MV.yer.golet = { kur(ctx) → grup, guncelle(dt, t), isik, birak(), sevin(güç) }. Kurtarmada (ve sevin ile) dev nilüfer açılır, ışıldar, arkasında gökkuşağı belirir.
   Dev nilüfer x=30, z=-84'te: nişan kadrajında sapanla kulenin arasına düşer. Çizim sırası -100..-10. */
(function () {
  'use strict';
  const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), kar = (a, b, t) => a + (b - a) * t, rgb = s => { const n = parseInt(s, 16); return new THREE.Vector3((n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255); }, L3 = s => new THREE.Color('#' + s);
  const u = { uT: { value: 0 }, uZ: { value: 0 }, uSev: { value: 0 } };
  let grup = null, atik = [], sev = 0, atlas = null, cesmePus = null;
  const SX = 30, SZ = -84, SY = 2.2, SO = 1.16;                       // dev nilüferin yeri ve ölçeği
  const GZ0 = -9, GZ1 = -122, golY = z => -1.05 + (-14 - z) * .052;   // göl yüzeyi uzağa doğru hafif yükselir: alçak kamerada da geniş görünür
  /* göldeki yansıma: [x, z, yarı en, gövde boyu, uç boyu, -] (çeşmenin kendi ölçüsünde) */
  const KULE = [[0, 0, 2.6, 13, 12], [-4.2, 0, 2.4, 12, 9], [4.2, 0, 2.4, 12, 9], [-8.2, 0, 2.2, 11, 5.5], [8.2, 0, 2.2, 11, 5.5]];

  /* suda yüzen nilüfer yaprakları (gölde ve öndeki suda aynı çizim): p dünya xz, s göz boyu, f ekran payı → renk + örtme */
  const NIL = `
    vec4 ned(vec2 p,float s,vec2 fw,float sik){ vec2 q=p/s, i=floor(q), f=fract(q)-.5; float h=hs(i*1.7+s), h2=hs(i+31.), r=.27+.15*h2; if(h>sik) return vec4(0.); vec2 j=(vec2(hs(i+3.),hs(i+8.))-.5)*2.*(.48-r); vec2 d=f-j; float l=length(d), an=atan(d.y,d.x), a0=h2*6.28; vec2 dn=abs(d)/max(l,1e-4); float w=dot(dn,fw/s)*.55+.003;
      float da=abs(mod(an-a0+3.14159,6.28318)-3.14159), rr=r*(1.+.018*sin(an*9.+h*20.)), cen=(da-.24*smoothstep(.04,r,l))*l; float D=max(l-rr,-cen); float a=smoothstep(w,-w,D); vec3 c=mix(vec3(.26,.70,.46),vec3(.50,.85,.44),smoothstep(-.15,.15,dot(d,vec2(-.5,-.8))/r*.5+.12*sin(an*5.)));
      float v=abs(fract((an-a0)/6.28318*11.)-.5)/11.*6.28318*l; c=mix(c,vec3(.27,.64,.47),(1.-smoothstep(.006,.006+w*1.3,v))*.55*smoothstep(.02,.08,l)); c=mix(c,vec3(.80,.97,.62),smoothstep(-.055-w,-.055+w,D)*.55); c=mix(c,vec3(.93,.60,.66),smoothstep(-.026-w,-.026+w,D)*.55); c=mix(c,vec3(.10,.37,.43),smoothstep(-.014-w*.8,-.014+w*.4,D)*.9); return vec4(c,a); }
    vec4 nedG(vec2 p,float s,float sik){ vec2 q=p/s,i=floor(q),f=fract(q)-.5; float h=hs(i*1.7+s),h2=hs(i+31.),r=.27+.15*h2; if(h>sik) return vec4(0.); vec2 j=(vec2(hs(i+3.),hs(i+8.))-.5)*2.*(.48-r); float l=length((f-j-vec2(.02,.06))); return vec4(0.,0.,0.,smoothstep(r*1.12,r*.8,l)); }`;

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
        vec3 c=mix(vec3(1.,.95,.80),vec3(.90,.97,.84),smoothstep(6.,24.,y)); c=mix(c,vec3(.70,.94,.88),smoothstep(18.,42.,y)); c=mix(c,vec3(.45,.85,.87),smoothstep(38.,70.,y)); c=mix(c,vec3(.27,.72,.83),smoothstep(64.,108.,y)); c=mix(c,vec3(.17,.56,.76),smoothstep(100.,180.,y));
        vec2 d=w-uG.xy; float r=length(d), a=atan(d.x,d.y);
        float is=.5+.5*sin(a*15.+.7*sin(a*6.)+uT*.05); is=smoothstep(.40,.64,is)*smoothstep(8.,26.,r)*exp(-r*.017); c+=vec3(.9,.95,.62)*is*(.10+.26*uSev);
        c=mix(c,vec3(1.,.95,.76),exp(-r*r*.00115)*(.80+.2*uSev)); c=mix(c,vec3(1.,.99,.90),exp(-r*r*.0052)*.7);
        /* gökkuşağı: yalnız kurtarmada, nilüferin üstünden kocaman kemer */
        { vec2 k=w-vec2(uG.x+16.,-14.); float q=(length(k)-83.)/9.5; float f=q*6., i=floor(f); vec3 g=i<1.?vec3(.80,.70,1.):i<2.?vec3(.62,.84,1.):i<3.?vec3(.68,.95,.76):i<4.?vec3(1.,.95,.62):i<5.?vec3(1.,.80,.60):vec3(1.,.64,.70); float fr=fract(f); g=mix(g,min(g*1.08+.05,1.),1.-smoothstep(.30,.36,fr));
          float w2=fwidth(q)+.01, m=smoothstep(-w2,w2,q)*(1.-smoothstep(1.-w2,1.+w2,q)); m*=smoothstep(4.,40.,y)*(1.-.55*smoothstep(10.,80.,k.x)); c=mix(c,g,m*(.80*uSev)); float ke=(1.-smoothstep(.02,.02+w2*1.6,abs(q)))+(1.-smoothstep(.02,.02+w2*1.6,abs(q-1.))); c=mix(c,vec3(.72,.55,.86),min(ke,1.)*smoothstep(10.,50.,y)*.30*uSev); }
        /* tül bulutlar: fırça izi */
        vec2 p=vec2(w.x*.026+y*.02-uT*.008,y*.17-w.x*.012); float n=fb(p+vec2(fb(p*.6)*1.6,0.)), ma=smoothstep(26.,44.,y)*(1.-smoothstep(78.,120.,y)), wn=fwidth(n)+.012;
        c=mix(c,vec3(.90,1.,.96),smoothstep(.60-wn,.60+wn,n)*ma*.42); c=mix(c,vec3(1.,.93,.94),smoothstep(.70-wn,.70+wn,n)*ma*.55);
        c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.; gl_FragColor=vec4(c,1.); }` });
    const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = -100;
    o.onBeforeRender = (r, s, k) => { const U = m.uniforms; U.uTers.value.copy(k.matrixWorld).setPosition(0, 0, 0).multiply(k.projectionMatrixInverse); const K = U.uK.value.setFromMatrixPosition(k.matrixWorld), q = (K.z + 170) / (K.z - SZ); U.uG.value.set(K.x + (SX - K.x) * q, K.y + (SY + 15 - K.y) * q, 0); }; return o;
  }

  /* ---------- uzak tepeler: iki büyük levha, sırtı gölgelendirici çizer ---------- */
  function tepeler() {
    const P = [], A = [], I = []; [[-168, 0, 60], [-126, 1, 40]].forEach(([z, k, h], i) => { [[-420, -6], [520, -6], [-420, h], [520, h]].forEach(q => { P.push(q[0], q[1], z); A.push(k); }); const n = i * 4; I.push(n, n + 1, n + 2, n + 2, n + 1, n + 3); });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aK', new THREE.Float32BufferAttribute(A, 1)); g.setIndex(I);
    const m = new THREE.ShaderMaterial({ uniforms: { uT: u.uT }, toneMapped: false, blending: THREE.CustomBlending, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor, vertexShader: 'attribute float aK; varying vec2 p; varying float vK; void main(){ p=position.xy; vK=aK; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `precision highp float; varying vec2 p; varying float vK; uniform float uT;
      float hs(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
      float gr(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); }
      float dag(float x){ return 21.+8.*sin(x*.021+1.)+5.*sin(x*.049+.4)+1.3*sin(x*.15); } float tep(float x){ return 10.+3.4*sin(x*.034+2.2)+1.7*sin(x*.083); }
      void main(){ vec3 c; float d,w;
        if(vK<.5){ d=dag(p.x)-p.y; float k=p.x+p.y*.7; float yz=smoothstep(-.05,.05,sin(k*.13+1.7*sin(p.y*.16)+.8)+.25*gr(p*.3)-.25); c=mix(vec3(.55,.82,.84),vec3(.67,.89,.86),yz*(1.-smoothstep(0.,17.,d))); c=mix(c,vec3(.86,.97,.90),(1.-smoothstep(1.6,2.,d+2.*sin(p.x*.6)*.5+1.4*gr(vec2(p.x*.5,2.))))*.75); c=mix(c,vec3(.90,.97,.86),smoothstep(6.,30.,d)); w=fwidth(d); c=mix(c,vec3(.36,.66,.74),(1.-smoothstep(.16+w,.16+w*2.2,d))*.85); }
        else { float x=p.x, o=pow(abs(sin(x*.40+.6*sin(x*.13))),.7)*1.5*smoothstep(.42,.55,gr(vec2(x*.05,3.))); d=tep(x)+o-p.y; float s=tep(x)-p.y;
          c=mix(vec3(.50,.80,.62),vec3(.66,.88,.60),smoothstep(.48,.52,fract(s*.16+.35*sin(x*.05)+x*.012))); c=mix(c,vec3(.34,.68,.62),step(s,.25)*.9); c=mix(c,vec3(.62,.88,.66),step(s,.25)*smoothstep(.0,.9,1.-d)*.8);
          vec2 q=vec2(x*.55,s*.9), i=floor(q); vec2 f=fract(q)-.5; c=mix(c,vec3(1.,.68,.80),(1.-smoothstep(.16,.24,length(f)))*step(.80,hs(i))*step(1.2,s)*.8); c=mix(c,vec3(.86,.97,.84),smoothstep(3.,13.,s)*.75); w=fwidth(d); c=mix(c,vec3(.16,.47,.52),(1.-smoothstep(.10+w,.10+w*2.2,d))*.85); }
        float a=smoothstep(0.,w+.02,d); if(a<.01) discard; gl_FragColor=vec4(c,a); }` });
    const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = -92; return o;
  }

  /* ---------- göl: turkuaz, fırça dalgacıkları, dev nilüferin titrek yansıması, kıyıda köpük ---------- */
  function gol() {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-420, golY(GZ0), GZ0, 520, golY(GZ0), GZ0, -420, golY(GZ1), GZ1, 520, golY(GZ1), GZ1], 3)); g.setIndex([0, 1, 2, 2, 1, 3]);
    const m = new THREE.ShaderMaterial({ uniforms: { uT: u.uT, uSev: u.uSev, uKu: { value: KULE.map(k => new THREE.Vector4(SX + k[0] * SO, k[2] * SO, SY + k[3] * SO + 3, k[4] * SO)) } }, toneMapped: false, side: THREE.DoubleSide, vertexShader: 'varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }',
      fragmentShader: `precision highp float; varying vec3 p; uniform float uT,uSev; uniform vec4 uKu[${KULE.length}];
      float hs(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
      float gr(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); }
      ${NIL}
      void main(){ float D=46.-p.z, f=clamp((-14.-p.z)/100.,0.,1.), l=log(D), k=52./D;
        vec3 c=mix(vec3(.16,.68,.74),vec3(.28,.80,.80),smoothstep(.02,.22,f)); c=mix(c,vec3(.52,.90,.84),smoothstep(.18,.45,f)); c=mix(c,vec3(.80,.96,.86),smoothstep(.42,.80,f)); c=mix(c,vec3(1.,.96,.84),smoothstep(.8,1.,f));
        float sx=1.1*sin(l*95.+uT*.9)+.7*sin(l*211.-uT*1.3)+.5*sin(l*47.+uT*.5); // dalgayla kıvrılan yansıma
        float x=cameraPosition.x+(p.x-cameraPosition.x)*(cameraPosition.z+84.)/(cameraPosition.z-p.z)+sx*(1.-f*.6), Y=(p.z+77.)*.77, re=0., kr=0.; vec3 q=vec3(0.);
        for(int i=0;i<${KULE.length};i++){ vec4 t=uKu[i]; float b=Y<t.z?t.y:t.y*1.2*(1.-(Y-t.z)/t.w); float ic=smoothstep(b+.35,b-.35,abs(x-t.x))*step(0.,Y)*step(.05,b); re=max(re,ic); kr=mix(kr,step(t.z,Y),ic); }
        if(abs(x-uKu[0].x)<9.&&Y>0.&&Y<6.) re=1.;
        q=mix(vec3(.98,.95,.86),mix(vec3(1.,.55,.74),vec3(1.,.74,.84),.5+.5*sin(x*.75)),kr); q=mix(q,vec3(1.,.90,.55),0.); c=mix(c,q,re*(.62+.2*uSev)*smoothstep(0.,2.,Y)*(1.-.55*smoothstep(18.,44.,Y)));
        { float e=abs(p.x-uKu[0].x-(sx*3.))/(5.+34.*(1.-f)); c+=vec3(.10,.07,.05)*exp(-e*e*3.)*(1.+1.4*uSev); }
        vec2 v=vec2(p.x*k*.34+.5*sin(uT*.23+l*9.),l*30.+uT*.10); float n=gr(v)*.62+gr(v*vec2(2.3,1.9)+4.)*.38, w=fwidth(n)*.8+.02; c=mix(c,min(c*1.05+vec3(.10,.09,.07),1.),smoothstep(.60-w,.60+w,n)*.75); c=mix(c,c*vec3(.86,.88,.97),(1.-smoothstep(.33-w,.33+w,n))*.6);
        vec2 s=vec2(p.x*k*.9,l*52.), i=floor(s), z=fract(s)-.5; float h=hs(i), pa=pow(max(0.,sin(uT*(.8+h)+h*50.)),4.); c=mix(c,vec3(1.,.99,.88),(1.-smoothstep(.0,.12,abs(z.y)*.5+z.x*z.x*1.6-.02))*step(.80,h)*pa*(.75+.25*uSev)); // parıltı
        { vec2 fw=fwidth(p.xz); float yo=smoothstep(.40,.56,gr(p.xz*vec2(.045,.075)+3.))*smoothstep(-86.,-60.,p.z)*smoothstep(-13.8,-16.5,p.z); vec2 pp=p.xz+vec2(.10*sin(uT*.5+p.z*.3),.06*sin(uT*.7+p.x*.2)); vec4 g=nedG(pp,4.6,.75); c=mix(c,vec3(.07,.45,.56),g.a*.45*step(.5,yo)); vec4 n1=ned(pp,4.6,fw,.75); c=mix(c,mix(n1.rgb,vec3(.80,.95,.82),f*1.1),n1.a*step(.5,yo)); vec4 n2=ned(pp+2.7,2.9,fw,.40); c=mix(c,mix(n2.rgb,vec3(.80,.95,.82),f*1.1),n2.a*step(.35,yo)); }
        float ky=p.z+13.15+.55*sin(p.x*.42+uT*.35)+.3*sin(p.x*1.1-uT*.27); float wk=fwidth(ky); c=mix(c,vec3(.72,.95,.88),smoothstep(-1.3-wk,-1.3+wk,ky)*.45); c=mix(c,vec3(1.),smoothstep(-.32-wk,-.32+wk,ky)*.95);
        gl_FragColor=vec4(c,1.); }` });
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
     aO: (tür, ağırlık, faz, hız) 2 açılan taç yaprağı (aV.xyz dışa yön); aV: (eksen xyz, yüzme fazı) */
  const HB = 'attribute vec4 aO,aV; uniform float uT,uZ,uSev;\n';
  const HK = `{ vec3 q=transformed; float n=aO.x, w=aO.y; if(n>1.5&&n<2.5){ float k=w*w*aO.w*(uSev*.95+.10*sin(uT*.9+aO.z)); q+=aV.xyz*k; q.y-=k*.45; } if(aV.w>0.) q.y+=.4*sin(uT*.42+aV.w*3.7); transformed=q; }
    `;
  /* uv.x = tür*2 + u(0..1), uv.y = v */
  const DESEN = `float tu=floor(vU.x*.5+.001), a=vU.x-tu*2., b=vU.y; vec3 c0=c; float lek=gr(p.xy*.55+p.z)*.6+gr(p.xy*1.7+3.)*.4;
    if(tu<.5){ c=mix(c,c*vec3(.94,.90,.97),smoothstep(.45,.62,lek)*.7); }
    else if(tu<1.5){ vec2 q=vec2(a*16.,b*.95); float s=floor(q.y); q.x+=.5*mod(s,2.)+hs(vec2(s,2.))*.3; vec2 i=vec2(floor(q.x),s), f=fract(q), g2=min(f,1.-f); float h=hs(i+4.), ke=1.-sb(.07,min(g2.x,g2.y)); c=mix(c,c*vec3(1.02,.94,.90),step(.68,h)); c=mix(c,c0*vec3(.90,.76,.78),ke*step(.52,hs(i+9.))*.7); c=mix(c,R(255.,206.,120.),uSev*.22); }
    else if(tu<2.5){ isl=.18; duz=.42; float x=abs(a-.5)*2., s=abs(fract(a*7.+.12*sin(b*7.))-.5)*2.; c=mix(c,c*vec3(1.,.80,.88),(1.-smoothstep(.10,.26,s))*smoothstep(.10,.4,b)*(1.-smoothstep(.80,.98,b))*.55); c=mix(c,min(c*1.10+.07,1.),smoothstep(.62,.95,x)*.55); c=mix(c,R(255.,246.,214.),uSev*(1.-b)*.45+uSev*.10); } // taç yaprağı: ince damarlar, açık kenar
    else if(tu<3.5){ float q=b+.07*abs(sin(p.x*1.15+p.z))+.05*gr(p.xz*1.3), k=max(ks(.88,q),ks(.50,q)*(1.-ks(.66,q))); vec3 cm=mix(R(98.,190.,120.),R(160.,222.,122.),ks(.52,gr(p.xz*.7+3.))); float s=p.y*.62+.30*sin(p.x*.6+p.z), i=floor(s); vec3 ky=mix(R(222.,214.,206.),R(176.,190.,204.),hs(vec2(i,1.))); ky=mix(ky,ky*vec3(.60,.72,.82),(1.-sb(.10,fract(s)))*.75); c=mix(ky,cm,k); c=mix(c,R(255.,238.,196.),1.-ks(${(golY(-76) + .55).toFixed(2)}+.15*sin(p.x*.9),p.y)); }
    else if(tu<4.5){ duz=.85; isl=0.; float n=gr(vec2(a*11.+.6*gr(vec2(a*9.,b*2.-uAk*1.2)),b*2.4-uAk*2.6)); c=mix(R(150.,206.,246.),R(218.,238.,255.),ks(.44,n)); c=mix(c,vec3(1.),ks(.62,n)); c=mix(c,vec3(1.),smoothstep(.78,1.,b)*.9); }
    else if(tu<5.5){ duz=1.; isl=0.; float y=b*2.-1.; c=mix(c,c*vec3(1.,.78,.62),smoothstep(-.4,1.,-y)*(1.-uSev)); c=mix(c,R(255.,244.,150.),uSev*.95); }
    else if(tu<6.5){ float s=abs(fract(a*12.)-.5)*2.; c=mix(c,R(66.,158.,112.),(1.-smoothstep(.05,.05+fwidth(a*24.)+.04,s))*smoothstep(.08,.3,b)*.75); c=mix(c,R(206.,244.,150.),ks(.80,b)*.6); c=mix(c,c*vec3(.86,.96,.92),smoothstep(.45,.62,lek)*.6); } // yaprak dam
    else if(tu<7.5){ isl=.95; c=mix(c,R(255.,238.,160.),ks(.60,lek)*.35); c=mix(c,R(255.,246.,200.),uSev*.5); }
    else if(tu<8.5){ duz=.85; isl=0.; float n=gr(vec2(a*96.+.9*gr(vec2(a*40.,b*2.-uAk*1.2)),b*1.7-uAk*1.9))*.7+gr(vec2(a*210.,b*2.6-uAk*2.6))*.3; c=mix(R(104.,208.,222.),R(168.,234.,236.),smoothstep(.36,.42,n)); c=mix(c,R(236.,254.,250.),smoothstep(.56,.62,n)); c=mix(c,vec3(1.),smoothstep(.76,1.,b)*.9); } // havuzdan taşan su
    `;
  function hareket(m, ek) { const e = m.onBeforeCompile, k = m.customProgramCacheKey; m.onBeforeCompile = s => { e(s); Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace(/void main\(\)\s*\{/, HB + 'void main(){').replace('#include <begin_vertex>', '#include <begin_vertex>\n' + HK); if (ek) ek(s); }; m.customProgramCacheKey = () => k() + 'golet' + (ek ? 'p' : ''); return m; }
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

  /* taç yaprağı: ince kapalı kabuk; kökten L boy, W yarı en, e0→e1 yükseliş açısı (yataydan), ic: kaşık çukuru */
  function yaprak(L, W, e0, e1, ic, nv, nu) {
    const O = [], Nn = [], P = [], U = [], I = []; let r = 0, y = 0; for (let j = 0; j <= nv; j++) { const t = j / nv, e = kar(e0, e1, t * t * (3 - 2 * t)); O.push([r, y]); Nn.push([-Math.sin(e), Math.cos(e)]); r += Math.cos(e) * L / nv; y += Math.sin(e) * L / nv; }
    for (const s of [1, -1]) for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const v = j / nv, q = i / nu * 2 - 1, w = W * Math.pow(Math.max(0, 1 - Math.pow(v, 2.3)), .72) * (.42 + .58 * Math.sin(Math.min(1, v * 1.75) * PI / 2)), k = ic * q * q * w + s * .11 * Math.sqrt(Math.max(0, 1 - q * q)) * (v < 1 ? 1 : 0); P.push(q * w, O[j][1] + Nn[j][1] * k, O[j][0] + Nn[j][0] * k); U.push(i / nu, v); }
    const m = (nv + 1) * (nu + 1); for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + nu + 1; I.push(a, a + 1, b, b, a + 1, b + 1); const c = a + m, d = b + m; I.push(c, d, c + 1, d, d + 1, c + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); const d = []; for (let i = 0; i < I.length; i += 3) d.push(I[i], I[i + 2], I[i + 1]); g.setIndex(d); g.computeVertexNormals(); return g;
  }
  const TAS = 'fbf3e4', TAS2 = 'e9e2ee', MERCAN = 'ff9f92', ALTIN = 'ffd25e';
  /* dev nilüfer çeşmesi, adası, yaprak damlı evler, köprü */
  function cesme(Y) {
    const D = MV.pc ? 40 : 20, NV = MV.pc ? 12 : 7, NU = MV.pc ? 8 : 6; Y.ust = mat4(SX, SY + 3, SZ, SO);
    /* iki katlı havuz ve kenarından tül gibi taşan su */
    const havuz = (r, y, h) => { Y.koy(torna([[r * .22, y - h], [r * .34, y - h * .72], [r * .70, y - h * .34], [r * .98, y - .30], [r * 1.05, y - .1], [r * 1.05, y + .22], [r * .98, y + .34], [r * .90, y + .22], [r * .88, y - .05]], D), TAS, {}); Y.koy(torna([[0, y + .02], [r * .90, y + .02]].reverse(), D), '9be8e2', { ince: .01 }); for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; if (Math.cos(a) > -.2) Y.koy(new THREE.SphereGeometry(r * .055 + .08, 8, 6), i % 2 ? MERCAN : ALTIN, { tur: 7, m: mat4(Math.sin(a) * r * 1.05, y + .06, Math.cos(a) * r * 1.05), ince: .6 }); } };
    const tul = (r, y0, y1, dis) => { const g = torna([[r + dis, y0], [r + dis * .92, kar(y0, y1, .35)], [r + dis * .68, kar(y0, y1, .70)], [r + dis * .34, kar(y0, y1, .92)], [r, y1]], D), q = g.attributes.uv; for (let i = 0; i < q.count; i++) q.setY(i, 1 - q.getY(i)); Y.koy(g, 'ffffff', { tur: 8, ince: .35 }); };
    Y.koy(torna([[9.2, -3.2], [9.2, -.6], [9.5, -.3], [9.5, .3], [9.0, .5], [8.4, .2]], D), TAS2, { tur: 1, vs: 3 }); Y.koy(torna([[8.7, .1], [0, .1]], D), '7fdcdc', { ince: .01 });
    Y.koy(torna([[2.2, -.2], [1.7, .8], [1.4, 2.2], [1.7, 3.4]], D), TAS, {}); havuz(6.3, 4.2, 1.7); tul(6.5, .2, 4.5, 1.0); Y.koy(torna([[1.5, 4.0], [1.1, 5.0], [1.0, 6.6], [1.5, 7.6]], D), TAS, {}); havuz(3.9, 8.2, 1.3); tul(4.05, 4.3, 8.5, .8);
    /* dev nilüfer: dıştan içe dört kat taç yaprağı */
    const KAT = [[11, 10.2, 2.35, -.06, .62, .34, ['fff0d0', 'ffb8d2', 'ff8fbd', 'f7629f'], .9, 0], [10, 10.6, 2.35, .42, 1.02, .38, ['fff2cf', 'ffc4d8', 'ff97c0', 'f566a4'], 1.5, .3], [8, 10.4, 2.25, .86, 1.34, .42, ['fff4cc', 'ffd6e2', 'ffaccd', 'f97cb2'], 2.0, .1], [6, 8.6, 1.9, 1.16, 1.62, .46, ['fff3b8', 'ffe6ea', 'ffc4da', 'ff93be'], 2.0, .45]];
    Y.koy(torna([[.8, 8.2], [1.3, 9.2], [2.0, 10.0], [1.2, 10.6]], D), '6cc48c', {});
    KAT.forEach(([n, L, W, e0, e1, ic, R, ac, f], kt) => { const C = R.map(L3), o = new THREE.Color(); for (let i = 0; i < n; i++) { const a = (i + f) / n * 2 * PI, g = yaprak(L * (1 + .03 * Math.sin(i * 2.7)), W, e0, e1, ic, NV, NU), q = g.attributes.uv, vs = []; for (let j = 0; j < q.count; j++) vs.push(q.getY(j)); let j = 0;
      const dis = 1.5 - kt * .28; Y.koy(g, () => { const t = MV.kis(vs[j++], 0, .9999) * 3, k = Math.floor(t); return o.copy(C[k]).lerp(C[k + 1], t - k).getHexString(); }, { tur: 2, m: mat4(Math.sin(a) * dis, 10.0 + kt * .18, Math.cos(a) * dis, 1, 0, a), w: (() => { let j = 0; return () => vs[j++]; })(), o: [2, 0, i * 1.3 + kt, ac], v: [Math.sin(a), 0, Math.cos(a)] }); } });
    Y.koy(new THREE.SphereGeometry(1.5, 16, 10), 'ffe07a', { tur: 7, m: mat4(0, 12.2, 0, [1, .7, 1]) }); for (let i = 0; i < 14; i++) { const a = i * 2.4, d = .4 + .9 * Math.sqrt(i / 14); Y.koy(torna([[.10, 0], [.12, 1.6], [.30, 1.9], [.26, 2.3], [0, 2.45]], 6), 'ffd25e', { tur: 7, m: mat4(Math.sin(a) * d, 12.6, Math.cos(a) * d, 1, Math.cos(a) * .3 * d, 0, -Math.sin(a) * .3 * d), ince: .6 }); }
    /* fıskiye yayları */
    for (const s of [-1, 1]) for (const [x1, y1, h, z] of [[8.2, .3, 7.6, 3.4], [6.2, .3, 5.4, 5.6]]) { const N = []; for (let i = 0; i <= 10; i++) { const t = i / 10; N.push([s * kar(4.4, x1, t), 8.4 * (1 - t) + y1 * t + (h - 3.6) * 4 * t * (1 - t) * .55, z]); } const g = boru(N, .17, 6, 14), q = g.attributes.uv; for (let i = 0; i < q.count; i++) q.setXY(i, q.getY(i), q.getX(i) * 2); Y.koy(g, 'e9fffb', { tur: 4, ince: .35 }); }
    /* söğütlü ada: basamaklı yosunlu kaya */
    Y.ust = null; const tepe = (x, z, R, H, der, tohum) => { const n = MV.pc ? 72 : 44, s1 = tohum * 1.7, y0 = golY(z + R * der) - .6, S = [[0, 1.0], [.60, 1.0], [.74, .93], [.78, .62], [.86, .55], [.92, .47], [.95, .20], [1.02, .13], [1.06, 0]], P = [], U = [], I = []; S.forEach((s, i) => { for (let j = 0; j <= n; j++) { const a = j / n * 2 * PI, d = 1 + (i ? .07 * Math.sin(3 * a + s1) + .045 * Math.sin(7 * a + s1 * 2) + .02 * Math.sin(13 * a + i * .5) : 0); P.push(x + Math.cos(a) * s[0] * d * R, y0 + s[1] * H, z + Math.sin(a) * s[0] * d * R * der); U.push(j / n, s[1]); } }); for (let i = 0; i < S.length - 1; i++) for (let j = 0; j < n; j++) { const a = i * (n + 1) + j, b = a + n + 1; I.push(a, a + 1, b, b, a + 1, b + 1); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); Y.koy(g, 'ffffff', { tur: 3 }); return y0 + H; };
    const k0 = tepe(SX, SZ + 1, 18.5, 3.2, .52, 1), k1 = tepe(SX + 39, SZ + 2, 8.2, 2.6, .55, 2);
    /* kurbağa evi: fıçı gövde, nilüfer yaprağı dam, tepesinde pembe çiçek */
    const ev = (x, y, z, b, renk) => { Y.ust = mat4(x, y, z, b); const n = MV.pc ? 26 : 14; Y.koy(torna([[1.72, -.6], [1.86, 0], [2.0, 1.2], [1.86, 2.5], [1.5, 3.3]], n), renk, { tur: 1, vs: 2.4 }); { const g = torna([[1.1, 2.9], [2.7, 2.62], [3.15, 2.78], [3.2, 3.0], [2.6, 3.45], [1.5, 4.15], [.5, 4.55], [0, 4.62]], n), q = g.attributes.uv; for (let i = 0; i < q.count; i++) q.setY(i, 1 - MV.kis((q.getY(i) - .35) / .65, 0, 1)); Y.koy(g, '78cf86', { tur: 6 }); }
      Y.koy(levha(kemer(.86, 2.0), .3), 'fff4df', { m: mat4(.1, -.2, 1.86, 1, -.06) }); Y.koy(levha(kemer(.62, 1.7), .3), 'ff8f9c', { m: mat4(.1, -.2, 1.98, 1, -.06), ince: .6 }); Y.koy(new THREE.SphereGeometry(.09, 6, 5), ALTIN, { m: mat4(.46, .6, 2.18), ince: .4 });
      for (const [a, yy] of [[-.72, 1.75], [.86, 1.85]]) { const g = new THREE.CircleGeometry(.40, 16); Y.koy(new THREE.TorusGeometry(.44, .11, 6, 16), 'fff4df', { m: mat4(Math.sin(a) * 2.02, yy, Math.cos(a) * 2.02, 1, 0, a), ince: .6 }); Y.koy(g, 'ffe08a', { tur: 5, m: mat4(Math.sin(a) * 2.12, yy, Math.cos(a) * 2.12, 1, 0, a), ince: .01 }); }
      for (let kt = 0; kt < 2; kt++) for (let i = 0; i < 6; i++) { const a = (i + kt * .5) / 6 * 2 * PI, g = yaprak(1.15 - kt * .2, .36, .25 + kt * .55, .95 + kt * .4, .3, 4, 4); Y.koy(g, kt ? 'ffc3da' : 'ff8fbc', { m: mat4(0, 4.45, 0, 1, 0, a), ince: .45 }); } Y.koy(new THREE.SphereGeometry(.26, 8, 6), ALTIN, { m: mat4(0, 4.8, 0), ince: .5 }); Y.ust = null; };
    ev(SX - 14.0, k0 - .6, SZ + 5.6, 1.12, 'ffe2c8'); ev(SX + 14.2, k0 - .6, SZ + 5.4, 1.0, 'ffd3d6'); ev(SX + 38.4, k1, SZ + 3, 1.35, 'fff0c8');
    /* mercan kemerli köprü: ada ile küçük ada arasında */
    { const x0 = SX + 16.5, x1 = SX + 33, z = SZ + 4, yS = golY(z), ust = t => yS + 2.5 + 3.0 * Math.sin(t * PI), n = 16, L = [], A = []; for (let i = 0; i <= n; i++) L.push([kar(x0, x1, i / n), ust(i / n)]); for (let i = n; i >= 0; i--) L.push([kar(x0, x1, i / n), ust(i / n) - .55]); const g = levha(L.reverse(), 2.0); Y.koy(g, 'ffd9b8', { m: mat4(0, 0, z) }); for (let i = 0; i <= 8; i++) A.push([kar(x0, x1, i / 8), ust(i / 8) + 1.25, z + 1]); Y.koy(boru(A, .17, 6, 18), MERCAN, { ince: .8 });
      for (let i = 0; i <= 8; i++) { const t = i / 8, x = kar(x0, x1, t); Y.koy(torna([[.15, -.1], [.15, 1.25], [.27, 1.35], [.24, 1.65], [0, 1.72]], 7), i % 2 ? 'fff4df' : MERCAN, { m: mat4(x, ust(t), z + 1), ince: .7 }); } for (const t of [.22, .78]) Y.koy(torna([[.42, 0], [.32, 1], [.30, ust(t) - yS + .1]], 8), 'f2bfa2', { m: mat4(kar(x0, x1, t), yS - .4, z + .5), ince: .8 }); }
  }
  /* kıyıdaki nilüfer fenerler: kıvrık saz sapında ışıklı tomurcuk */
  function fener(Y, x, z, h, s) { Y.koy(boru([[x, -.1, z], [x + s * .08, h * .5, z], [x + s * .34, h * .92, z], [x + s * .85, h * 1.02, z], [x + s * 1.12, h * .86, z]], .10, 7, 16), '4fb584', {}); Y.koy(torna([[0, -.46], [.24, -.42], [.40, -.18], [.36, .16], [.14, .36]], 12), 'ffe58f', { tur: 5, m: mat4(x + s * 1.12, h * .74, z), ince: .7 }); for (let i = 0; i < 6; i++) { const g = yaprak(.92, .30, -1.0, -1.75, .3, 5, 4); Y.koy(g, 'ff9cc2', { m: mat4(x + s * 1.12, h * .90, z, 1, 0, i / 6 * 2 * PI), ince: .6 }); } Y.koy(torna([[.62, 0], [.55, .16], [.2, .3], [.12, .34]], 14), 'e6ddea', { m: mat4(x, -.02, z) }); }

  /* ---------- boyalı bitkiler, ördekler, gemiler: tek doku (2048×1024), kameraya dönen levhalar ----------
     Hücre: 0 pembe nilüfer (saplı) 1 krem nilüfer 2 kamış başağı 3 tomurcuk ve yaprak 4 şemsiye yaprak 5 mor süsen 6 fuşya nilüfer 7 saz · 8 salkım söğüt 9 yuvarlak ağaç · 10 çiçekli çalı 11 papatyalar 12 kâğıt gemi 13 ot 14 anne ördek 15 suda nilüfer 16 ördek yavruları 17 kelebek kanadı */
  let BL = [], doku = null; const HC = [0, 1, 2, 3, 4, 5, 6, 7].map(i => [i * 256, 0, 256, 512, .5, .985]).concat([[0, 512, 512, 512, .5, .96], [512, 512, 512, 512, .5, .96]], [0, 1, 2, 3, 4, 5, 6, 7].map(i => [1024 + i % 4 * 256, 512 + (i >> 2) * 256, 256, 256, .5, i === 4 ? .90 : i === 5 ? .92 : .95]));
  async function bitkiDoku() {
    const t = document.createElement('canvas'); t.width = 2048; t.height = 1024; const c = t.getContext('2d'), r = MV.rasgele(23), YB = MV.yaprakBoya, MK = '#6e2154', YK = '#14514f', nf = MV.nefes || (() => 0); c.lineJoin = c.lineCap = 'round';
    const lin = (x0, y0, x1, y1, ...R) => { const g = c.createLinearGradient(x0, y0, x1, y1); R.forEach((q, i) => g.addColorStop(i / (R.length - 1), q)); return g; }, rad = (x, y, a, b, ...R) => { const g = c.createRadialGradient(x, y, a, x, y, b); R.forEach((q, i) => g.addColorStop(i / (R.length - 1), q)); return g; };
    const sek = (yol, dolgu, ic, en = 5, mu = MK) => { c.beginPath(); yol(); c.strokeStyle = mu; c.lineWidth = en * 2; c.stroke(); c.fillStyle = dolgu; c.fill(); if (ic) { c.save(); c.clip(); ic(); c.restore(); } };
    const hucre = (i, f) => { const [x, y, w, h] = HC[i]; c.save(); c.translate(x, y); c.beginPath(); c.rect(2, 2, w - 4, h - 4); c.clip(); f(); c.restore(); };
    const sap = (N, k, a = '#58b877', b = '#a9e68c') => { const yol = () => { c.beginPath(); c.moveTo(N[0], N[1]); c.bezierCurveTo(...N.slice(2)); }; for (const [w, q, dx] of [[k + 10, YK, 0], [k, a, 0], [k * .32, b, -k * .22]]) { c.save(); c.translate(dx, 0); yol(); c.strokeStyle = q; c.lineWidth = w; c.stroke(); c.restore(); } };
    /* iri kıvrık yaprak: (x,y) kök, l boy, a açı (0 = yukarı, + sağa) */
    const yap = (x, y, l, w, a, k1 = '#8fdf8b', k2 = '#379e74') => { c.save(); c.translate(x, y); c.rotate(a); if (a < 0) c.scale(-1, 1); const yol = () => { c.moveTo(-6, 0); c.bezierCurveTo(-w, -l * .30, -w * .7, -l * .75, w * .55, -l); c.bezierCurveTo(w * 1.0, -l * .62, w * .95, -l * .25, 6, 0); c.closePath(); }; sek(yol, lin(0, -l, 0, 0, k1, k2), () => { c.fillStyle = 'rgba(236,255,190,.42)'; c.beginPath(); c.moveTo(-6, 0); c.bezierCurveTo(-w, -l * .30, -w * .7, -l * .75, w * .55, -l); c.bezierCurveTo(-w * .1, -l * .7, -w * .15, -l * .3, -2, 0); c.fill(); c.strokeStyle = 'rgba(31,90,80,.55)'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-w * .12, -l * .35, 0, -l * .7, w * .5, -l * .94); c.stroke(); }, 5, YK); c.restore(); };
    const taban = (s) => { yap(122, 505, 176 * s, 42, -.50); yap(134, 505, 186 * s, 42, .46, '#a5e88f', '#46ad78'); yap(126, 508, 120 * s, 36, -1.05, '#7fd38a', '#2f8f6e'); yap(132, 508, 116 * s, 34, 1.08, '#7fd38a', '#2f8f6e'); };
    const parla = (x, y, a, b, d, g = .5) => { c.fillStyle = `rgba(255,255,255,${g})`; c.beginPath(); c.ellipse(x, y, a, b, d, 0, 7); c.fill(); };
    /* taç yapraklı çiçek: n yaprak, iki kat */
    const papatya = (x, y, R, a, b, k, n, en, eg, orta) => { c.save(); c.translate(x, y); c.scale(1, eg); for (const m of [1, 0]) for (let i = 0; i < n; i++) { if (i % 2 !== m) continue; c.save(); c.rotate(i / n * 2 * PI + .15); const l = R * (m ? 1 : .94), w = R * en; sek(() => { c.moveTo(0, 0); c.bezierCurveTo(-w, -l * .35, -w * 1.05, -l * .92, 0, -l); c.bezierCurveTo(w * 1.05, -l * .92, w, -l * .35, 0, 0); }, lin(0, 0, 0, -l, k, b, a), () => { c.fillStyle = 'rgba(255,255,255,.40)'; c.beginPath(); c.ellipse(-w * .36, -l * .66, w * .16, l * .20, .12, 0, 7); c.fill(); c.strokeStyle = k; c.globalAlpha = .55; c.lineWidth = 3; for (const s of [-.18, .18]) { c.beginPath(); c.moveTo(0, -l * .25); c.quadraticCurveTo(s * w * 2, -l * .5, s * w * 1.6, -l * .72); c.stroke(); } }); c.restore(); }
      if (orta) { const q = R * .30; sek(() => c.arc(0, 0, q, 0, 7), rad(-q * .3, -q * .35, 1, q * 1.4, '#fff3a8', '#ffcf4e', '#ee9340')); c.fillStyle = '#d9803a'; for (let i = 0; i < 16; i++) { const d = q * .82 * Math.sqrt(i / 16), e = i * 2.4; c.globalAlpha = .5; c.beginPath(); c.arc(Math.cos(e) * d, Math.sin(e) * d, 2.6, 0, 7); c.fill(); } c.globalAlpha = 1; parla(-q * .32, -q * .4, q * .28, q * .16, -.5, .75); } c.restore(); };
    /* nilüfer çiçeği: (x,y) kök, R yaprak boyu */
    const PEM = ['#ffeaf1', '#ff9ec6', '#e25399'], KRE = ['#fffdf2', '#ffe9cf', '#f7a98f'], FUS = ['#ffd3ea', '#fb74b4', '#bf3390'];
    const nil = (x, y, R, K, en = 4.6) => { const tac = (a, l, w) => { c.save(); c.translate(x, y); c.rotate(a); sek(() => { c.moveTo(0, 0); c.bezierCurveTo(-w, -l * .22, -w * 1.05, -l * .66, 0, -l); c.bezierCurveTo(w * 1.05, -l * .66, w, -l * .22, 0, 0); }, lin(0, 0, 0, -l, '#fff6dc', K[0], K[1], K[2]), () => { c.strokeStyle = K[2]; c.globalAlpha = .42; c.lineWidth = R * .022; for (const s of [-.32, 0, .32]) { c.beginPath(); c.moveTo(0, -l * .12); c.quadraticCurveTo(s * w * 1.7, -l * .5, s * w * .5, -l * .88); c.stroke(); } c.globalAlpha = 1; c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(-w * .42, -l * .56, w * .13, l * .20, .14, 0, 7); c.fill(); }, en); c.restore(); };
      for (const [n, ya, l, w] of [[7, 1.34, .98, .23], [6, .98, 1.02, .25], [5, .62, .94, .26]]) { const S = [...Array(n).keys()].map(i => (i / (n - 1) - .5) * 2).sort((a, b) => Math.abs(b) - Math.abs(a)); for (const q of S) tac(q * ya, R * l * (1 - .10 * Math.abs(q)), R * w); }
      sek(() => c.ellipse(x, y - R * .36, R * .30, R * .13, 0, 0, 7), rad(x - R * .1, y - R * .42, 1, R * .34, '#fff6b0', '#ffd45a', '#f2a13e'), null, en * .8); for (const q of [-1, 1, -.5, .5, 0]) tac(q * 1.05, R * (.52 + .06 * Math.abs(q)), R * .22); };
    /* yayvan yaprak: üstten bakışlı elips */
    const yas = (x, y, a, b, d = 0, k1 = '#b2ec9a', k2 = '#46b184') => { c.save(); c.translate(x, y); c.rotate(d); sek(() => { for (let i = 0; i <= 60; i++) { const e = i / 60 * 2 * PI, q = 1 + .025 * Math.sin(e * 9); c.lineTo(Math.cos(e) * a * q, Math.sin(e) * b * q); } c.closePath(); }, lin(0, -b, 0, b, k1, k2), () => { c.strokeStyle = 'rgba(20,81,79,.45)'; c.lineWidth = 3; for (let i = 0; i < 12; i++) { const e = i / 12 * 2 * PI + .2; c.beginPath(); c.moveTo(0, -b * .1); c.quadraticCurveTo(Math.cos(e) * a * .5, Math.sin(e) * b * .4 - b * .1, Math.cos(e) * a, Math.sin(e) * b); c.stroke(); } c.strokeStyle = 'rgba(238,255,190,.7)'; c.lineWidth = 5; c.beginPath(); c.ellipse(0, 0, a * .92, b * .86, 0, PI * 1.05, PI * 1.75); c.stroke(); }, 5, YK); c.restore(); };
    const kamis = (x, y, l, e) => { c.save(); c.translate(x, y); c.rotate(e); c.strokeStyle = YK; c.lineWidth = 13; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -l * .56); c.stroke(); c.lineWidth = 6; c.beginPath(); c.moveTo(0, -l * .56); c.lineTo(0, -l * .68); c.stroke(); sek(() => c.roundRect(-14, -l * .56, 28, l * .30, 14), lin(-14, 0, 14, 0, '#d99a62', '#b06a46', '#7f4639'), () => { c.fillStyle = 'rgba(255,226,170,.55)'; c.beginPath(); c.ellipse(-5, -l * .43, 3.4, l * .10, 0, 0, 7); c.fill(); }, 5, '#4a2540'); c.restore(); };
    hucre(0, () => { sap([128, 505, 108, 400, 148, 310, 128, 196], 16); taban(1); nil(128, 208, 122, PEM); }); await nf();
    hucre(1, () => { sap([128, 505, 150, 400, 108, 320, 128, 196], 16); yap(128, 390, 110, 34, 1.0); taban(.95); nil(128, 208, 120, KRE); }); await nf();
    hucre(2, () => { c.translate(128, 0); c.scale(.74, 1); c.translate(-128, 0); for (const [x, y, l, a] of [[150, 505, 330, .36], [104, 505, 360, -.32]]) yap(x, y, l, 26, a, '#8fdc8a', '#3a9f7c'); for (const [x, l, a] of [[96, 470, -.12], [168, 440, .15], [130, 490, .02]]) kamis(x, 508, l, a); for (const [x, l, a] of [[128, 300, .05], [80, 230, -.38], [180, 250, .42], [112, 200, -.12]]) yap(x, 508, l, 24, a, '#b4ec92', '#4bb583'); }); await nf();
    hucre(3, () => { sap([128, 505, 90, 400, 96, 300, 92, 170], 14); sap([128, 505, 160, 420, 186, 360, 184, 290], 12); yas(184, 282, 66, 24, .10); taban(.95); const x = 92, y = 172; for (const [a, w, K] of [[-.30, 30, PEM], [.30, 30, PEM], [0, 34, ['#fff2f6', '#ffb4d2', '#e25399']]]) { c.save(); c.translate(x, y); c.rotate(a); sek(() => { c.moveTo(0, 0); c.bezierCurveTo(-w * 1.5, -34, -w * 1.2, -104, 0, -150); c.bezierCurveTo(w * 1.2, -104, w * 1.5, -34, 0, 0); }, lin(0, 0, 0, -150, K[0], K[1], K[2]), () => parla(-w * .5, -70, 5, 26, .12, .6)); c.restore(); } }); await nf();
    hucre(4, () => { sap([128, 505, 100, 380, 156, 240, 128, 104], 15); taban(.9); sek(() => { c.moveTo(12, 96); c.quadraticCurveTo(128, 176, 244, 96); c.closePath(); }, '#3a9f7c', null, 5, YK); yas(128, 88, 118, 44, 0); }); await nf();
    hucre(5, () => { c.translate(128, 0); c.scale(.86, 1); c.translate(-128, 0); sap([128, 505, 120, 400, 134, 300, 128, 190], 15); for (const [x, l, a] of [[110, 330, -.22], [148, 350, .20], [96, 220, -.5], [160, 230, .5]]) yap(x, 508, l, 24, a, '#a5e88f', '#46ad78'); const K = ['#f0e4ff', '#b79cff', '#7a5cd6'], ta = (a, l, w) => { c.save(); c.translate(128, 150); c.rotate(a); sek(() => { c.moveTo(0, 0); c.bezierCurveTo(-w * .5, -l * .3, -w * 1.5, -l * .75, 0, -l); c.bezierCurveTo(w * 1.5, -l * .75, w * .5, -l * .3, 0, 0); }, lin(0, 0, 0, -l, K[2], K[1], K[0]), () => { parla(-w * .4, -l * .7, w * .16, l * .13, .2, .5); }); c.restore(); }; ta(-.42, 130, 34); ta(.42, 130, 34); ta(0, 140, 36); ta(-2.0, 116, 38); ta(2.0, 116, 38); ta(PI, 106, 40); sek(() => c.ellipse(128, 186, 13, 34, 0, 0, 7), lin(0, 150, 0, 220, '#fff0a0', '#ffbe45'), null, 3.6); }); await nf();
    hucre(6, () => { sap([128, 505, 146, 400, 112, 320, 128, 196], 16); yap(128, 380, 108, 34, -1.0); taban(1); nil(128, 208, 120, FUS); }); await nf();
    hucre(7, () => { c.translate(128, 0); c.scale(.62, 1); c.translate(-128, 0); for (const [x, l, a, k] of [[120, 480, -.10, 0], [140, 460, .14, 1], [108, 400, -.30, 1], [152, 390, .34, 0], [98, 280, -.55, 0], [160, 280, .58, 1], [128, 330, .02, 1]]) yap(x, 508, l, 25, a, k ? '#c2f09a' : '#94de8c', k ? '#54bb82' : '#379e7c'); }); await nf();
    hucre(8, () => { // salkım söğüt: kıvrık gövde, perde perde sarkan dallar
      sek(() => { c.moveTo(206, 500); c.bezierCurveTo(244, 430, 214, 330, 236, 190); c.lineTo(292, 190); c.bezierCurveTo(286, 330, 296, 430, 330, 500); c.quadraticCurveTo(268, 484, 206, 500); }, lin(206, 0, 330, 0, '#c99a86', '#a8747a', '#7a4f6a'), () => { c.strokeStyle = 'rgba(74,37,64,.5)'; c.lineWidth = 4; for (const q of [-18, 2, 22]) { c.beginPath(); c.moveTo(262 + q * 1.4, 490); c.bezierCurveTo(252 + q, 420, 262 + q, 320, 262 + q * .8, 200); c.stroke(); } }, 6, '#4a2540');
      const dal = (x0, y0, x1, y1, k, w) => { const K = [['#5cba8a', '#2f8a78'], ['#8ad98f', '#48ab82'], ['#c0f0a0', '#6cc88a']][k], n = Math.max(8, Math.round((y1 - y0) / 15)); const B = t => [kar(kar(x0, kar(x0, x1, .85), t), kar(kar(x0, x1, .85), x1, t), t), kar(kar(y0, y0 - 26, t), kar(y0 - 26, y1, t), t)]; for (let i = n; i >= 1; i--) { const [x, y] = B(i / n), q = w * (1 - .45 * i / n); for (const s of [-1, 1]) { c.save(); c.translate(x, y); c.rotate(s * .42 + (x1 - x0) * -.0012); sek(() => { c.moveTo(0, -4); c.bezierCurveTo(-q * .5, q * .3, -q * .4, q * .9, 0, q * 1.35); c.bezierCurveTo(q * .4, q * .9, q * .5, q * .3, 0, -4); }, lin(0, 0, 0, q * 1.3, K[0], K[1]), null, 2.2, YK); c.restore(); } } };
      sek(() => { for (const [x, y, q] of [[256, 96, 84], [170, 128, 74], [344, 128, 74], [104, 176, 56], [408, 176, 56], [220, 150, 70], [300, 150, 70]]) { c.moveTo(x + q, y); c.arc(x, y, q, 0, 7); } }, lin(0, 10, 0, 240, '#a6e898', '#4fb288', '#2f8a78'), null, 6, YK);
      for (let kt = 0; kt < 3; kt++) for (let i = 0; i < 11; i++) { const q = (i + .5 * (kt % 2)) / 10 * 2 - 1, x = 256 + q * (222 - kt * 26); dal(256 + q * 150, 66 + kt * 22 + 84 * q * q, x, (kt === 1 ? 420 : 380) - 70 * kt * .8 + 34 * Math.sin(i * 2.3 + kt) - (Math.abs(q) < .25 ? 110 : 0), kt, 21 - kt); }
      for (const [x, y] of [[190, 78], [250, 48], [318, 74], [142, 124], [376, 126], [262, 112]]) { c.fillStyle = 'rgba(226,255,190,.55)'; c.beginPath(); c.ellipse(x, y, 26, 12, -.3, 0, 7); c.fill(); } }); await nf();
    hucre(9, () => { sap([256, 500, 250, 440, 262, 400, 256, 330], 40, '#b98a90', '#dcb4b0'); c.translate(14, 0); YB.tac(c, 484, r, { murekkep: '#14514f', koyu: '#349a86', orta: '#5cc494', acik: '#92e2a0', isik: '#d4f8b4', cicek: '#ff9ec6' }, 'top'); }); await nf();
    hucre(10, () => { c.save(); c.translate(10, 34); c.scale(.92, .90); YB.tac(c, 256, r, { murekkep: '#14514f', koyu: '#349a80', orta: '#58be8c', acik: '#8edc94', isik: '#ccf5a8' }, 'cali'); c.restore(); [[62, 176, 22], [116, 122, 24], [178, 158, 23], [212, 206, 17], [122, 200, 20], [40, 214, 14]].forEach((q, i) => papatya(q[0], q[1], q[2], ...(i % 3 === 1 ? ['#ffffff', '#fff2f8', '#ffc0da'] : ['#ffd9e8', '#ff9ec6', '#e25399']), 6, .46, .92, 1)); });
    hucre(11, () => { [[70, 96], [128, 58], [188, 104]].forEach(([x, y]) => sap([128, 244, 128, 190, x, 160, x, y], 6)); yap(122, 246, 96, 20, -.8); yap(134, 246, 100, 20, .8); yap(128, 246, 74, 18, -.2); papatya(70, 96, 42, '#ffffff', '#fff6fa', '#ffc6de', 9, .30, .9, 1); papatya(188, 104, 40, '#ffe0ee', '#ffacd0', '#ec6ca6', 6, .44, .9, 1); papatya(128, 56, 44, '#fffbe0', '#ffec9c', '#f7b94e', 9, .30, .9, 1); });
    const suIzi = (x, y, a) => { c.fillStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.ellipse(x, y, a, 11, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(52,160,176,.6)'; c.beginPath(); c.ellipse(x, y + 1, a * .86, 7, 0, 0, 7); c.fill(); };
    hucre(12, () => { suIzi(128, 230, 104); const M2 = '#7a3b66'; sek(() => { c.moveTo(128, 40); c.lineTo(188, 172); c.lineTo(68, 172); c.closePath(); }, lin(68, 0, 188, 0, '#ffffff', '#ffe3ee', '#f3b6d2'), () => { c.fillStyle = 'rgba(214,120,170,.28)'; c.fillRect(128, 30, 70, 150); }, 5, M2); sek(() => { c.moveTo(14, 150); c.lineTo(74, 176); c.lineTo(182, 176); c.lineTo(242, 150); c.lineTo(196, 230); c.lineTo(60, 230); c.closePath(); }, lin(0, 150, 0, 230, '#ffffff', '#ffd2e2', '#f79fc4'), () => { c.fillStyle = '#ff8f9c'; c.beginPath(); c.moveTo(30, 178); c.lineTo(226, 178); c.lineTo(216, 196); c.lineTo(40, 196); c.fill(); }, 5, M2); c.fillStyle = '#ffd25e'; c.strokeStyle = M2; c.lineWidth = 4; c.beginPath(); for (let i = 0; i < 10; i++) { const e = -PI / 2 + i * PI / 5, q = i % 2 ? 9 : 19; c.lineTo(128 + Math.cos(e) * q, 132 + Math.sin(e) * q); } c.closePath(); c.stroke(); c.fill(); });
    hucre(13, () => { for (const [x, l, a, k] of [[96, 90, -.7, 0], [160, 96, .7, 0], [112, 132, -.25, 1], [146, 126, .28, 1], [128, 104, .02, 0]]) yap(x, 246, l, 15, a, k ? '#b8f09a' : '#8fdf8b', k ? '#4fb67c' : '#379e74'); });
    /* ördek: sağa bakar. o: gövde renkleri */
    const ordek = (x, y, b, G, on) => { c.save(); c.translate(x, y); c.scale(b, b); sek(() => { c.moveTo(-104, -66); c.bezierCurveTo(-76, -46, -44, -58, -8, -56); c.bezierCurveTo(24, -58, 20, -84, 16, -108); c.bezierCurveTo(10, -168, 92, -172, 92, -112); c.bezierCurveTo(92, -86, 76, -78, 78, -62); c.bezierCurveTo(86, -30, 60, 0, 8, 0); c.bezierCurveTo(-56, 0, -96, -20, -104, -66); }, lin(0, -160, 0, 0, G[0], G[1], G[2]), () => { c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(34, -136, 16, 9, -.5, 0, 7); c.fill(); }, 4 / b);
      sek(() => { c.moveTo(28, -44); c.bezierCurveTo(10, -62, -40, -60, -74, -46); c.bezierCurveTo(-60, -34, -62, -30, -50, -26); c.bezierCurveTo(-46, -16, -36, -14, -24, -14); c.bezierCurveTo(10, -10, 32, -22, 28, -44); }, lin(0, -60, 0, -10, G[1], G[2]), null, 3.4 / b); sek(() => { c.moveTo(86, -118); c.quadraticCurveTo(118, -118, 122, -104); c.quadraticCurveTo(108, -90, 82, -96); c.closePath(); }, lin(0, -118, 0, -92, '#ffc45c', '#f58a4c'), null, 3.6 / b); c.fillStyle = '#3a2450'; c.beginPath(); c.ellipse(62, -122, 9.5, 12, 0, 0, 7); c.fill(); parla(59, -126, 4, 4.8, 0, 1); parla(65, -117, 2, 2, 0, .9); c.fillStyle = 'rgba(255,120,150,.55)'; c.beginPath(); c.ellipse(56, -100, 10, 6, 0, 0, 7); c.fill(); if (on) on(); c.restore(); };
    hucre(14, () => { suIzi(124, 230, 112); ordek(116, 230, 1.02, ['#ffffff', '#fff6ea', '#f2cfc4'], () => { papatya(40, -158, 20, '#ffd9e8', '#ff9ec6', '#e25399', 6, .46, .92, 1); }); });
    hucre(15, () => { yas(124, 206, 116, 34, 0); nil(124, 200, 104, PEM, 4.2); }); await nf();
    hucre(16, () => { suIzi(70, 226, 58); suIzi(184, 230, 58); ordek(62, 226, .54, ['#fff6b8', '#ffe07a', '#f7b04e']); ordek(178, 230, .56, ['#fff6b8', '#ffe07a', '#f7b04e']); });
    hucre(17, () => { const kanat = (x, y, rx, ry, a, R) => { c.save(); c.translate(x, y); c.rotate(a); sek(() => c.ellipse(0, 0, rx, ry, 0, 0, 7), rad(-rx * .2, 0, 2, rx * 1.2, ...R), () => { c.fillStyle = 'rgba(255,255,255,.65)'; for (const q of [[.55, -.3, .15], [.62, .25, .12], [.2, .05, .2]]) { c.beginPath(); c.ellipse(rx * q[0], ry * q[1], rx * q[2], rx * q[2], 0, 0, 7); c.fill(); } }, 7); c.restore(); }; kanat(130, 176, 82, 50, .62, ['#fff2c0', '#ffc27e', '#ff8f9c']); kanat(136, 92, 104, 62, -.52, ['#fff6d8', '#ffb0a0', '#ef6fa8']); });
    const d = new THREE.CanvasTexture(t); d.colorSpace = THREE.SRGBColorSpace; d.anisotropy = 4; d.onUpdate = () => { d.onUpdate = null; setTimeout(() => { if (d.image === t) { t.width = t.height = 1; } }, 0); }; return d;
  }
  function bitkiAg(pus, renk, sira) {
    BL.sort((a, b) => a[2] - b[2]); const P = [], U = [], M = [], I = []; for (const [x, y, z, k, w, ay, hz] of BL) { const [X, Y, W, H, ax, ae] = HC[k], n = P.length / 3, h = w * H / W; [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(q => { P.push(x + (q[0] - ax) * w, y + (q[1] - 1 + ae) * h, z); U.push((X + 3 + (ay ? 1 - q[0] : q[0]) * (W - 6)) / 2048, 1 - (Y + 3 + (1 - q[1]) * (H - 6)) / 1024); M.push(x, hz || 0, k === 14 || k === 15 || k === 12 || k === 16 ? 0 : k < 8 ? q[1] * .035 * h : q[1] * .02 * w, z > 13.5 ? 2 : k === 14 || k === 15 || k === 12 || k === 16 ? 1 : 0); }); I.push(n, n + 1, n + 2, n + 2, n + 1, n + 3); } BL = [];
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('aM', new THREE.Float32BufferAttribute(M, 4)); g.setIndex(I);
    const m = new THREE.ShaderMaterial({ transparent: true, toneMapped: false, uniforms: { uT: u.uT, uZ: u.uZ, uSev: u.uSev, uD: { value: doku }, uP: { value: pus }, uC: { value: L3(renk) } }, vertexShader: 'attribute vec4 aM; uniform float uT,uZ,uSev; varying vec2 vU; void main(){ vU=uv; vec3 p=position; float cx=aM.x; if(aM.y!=0.){ float n=mod(cx+uT*aM.y+90.,220.)-90.; p.x+=n-cx; cx=n; } p.x+=aM.z*sin(uZ*1.15+aM.x); if(aM.w>1.5){ float s=smoothstep(17.,22.,-(modelViewMatrix*vec4(cx,0.,p.z,1.)).z); p.x=cx+(p.x-cx)*s; p.y*=s; } else p.y+=aM.w*(.10*sin(uT*1.1+aM.x)); p.xz+=(p.x-cx)*(normalize(vec2(viewMatrix[0][0],viewMatrix[2][0]))-vec2(1.,0.)); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }',
      fragmentShader: `uniform sampler2D uD; uniform float uP; uniform vec3 uC; varying vec2 vU; void main(){ vec4 c=texture2D(uD,vU,-.6); if(c.a<.35) discard; gl_FragColor=vec4(mix(c.rgb,uC,uP),smoothstep(.35,.75,c.a));
        #include <colorspace_fragment>
      }` }), o = new THREE.Mesh(g, m); o.name = 'bitki'; o.frustumCulled = false; o.renderOrder = sira; return o;
  }
  /* kelebekler: iki kanat levhası gövde çizgisinde katlanır */
  function kelebekler() {
    const L = [[2, 4.2, -9, .62, 0], [9.5, 7.5, -12, .74, 1.7], [-6, 6, -8, .70, 3.1], [44, 6.5, -10, .72, 4.4], [36, 9, -13, .66, 5.6], [14, 11, -15, .60, 2.5]], P = [], U = [], A = [], B = [], I = [], [X, Y, W, H] = HC[17];
    for (const [x, y, z, b, f] of L) for (const s of [-1, 1]) { const n = P.length / 3; [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(q => { P.push(x, y, z); A.push(s * q[0] * b, (q[1] - .5) * b, s, f); U.push((X + 26 + q[0] * (W - 30)) / 2048, 1 - (Y + 4 + (1 - q[1]) * (H - 8)) / 1024); }); I.push(n, n + 1, n + 2, n + 2, n + 1, n + 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('aA', new THREE.Float32BufferAttribute(A, 4)); g.setIndex(I);
    const m = new THREE.ShaderMaterial({ transparent: true, side: THREE.DoubleSide, toneMapped: false, uniforms: { uZ: u.uZ, uD: { value: doku } }, vertexShader: 'attribute vec4 aA; uniform float uZ; varying vec2 vU; void main(){ vU=uv; float f=aA.w; vec3 p=position+vec3(2.6*sin(uZ*.31+f)+.7*sin(uZ*.9+f*2.),1.2*sin(uZ*.47+f*3.)+.25*sin(uZ*7.+f),.8*cos(uZ*.4+f)); float k=.25+.75*abs(sin(uZ*5.5+f*4.)); vec2 q=vec2(aA.x*k,aA.y+abs(aA.x)*(1.-k)*.35); float r=.35*sin(uZ*.5+f); q=vec2(q.x*cos(r)-q.y*sin(r),q.x*sin(r)+q.y*cos(r)); vec4 v=modelViewMatrix*vec4(p,1.); v.xy+=q; gl_Position=projectionMatrix*v; }', fragmentShader: `uniform sampler2D uD; varying vec2 vU; void main(){ vec4 c=texture2D(uD,vU,-.6); if(c.a<.35) discard; gl_FragColor=vec4(c.rgb,smoothstep(.35,.75,c.a));
        #include <colorspace_fragment>
      }` }), o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = -12; return o;
  }

  /* ---------- zemin: yosunlu yassı taş yol, çimenli kıyı, önde nilüferli su, arkada göle inen yamaç ---------- */
  function zemin() {
    const S = [[-15.5, -1.5], [-8.6, 0], [70, 0]], P = [], N = [], I = []; for (const [z, y] of S) for (const x of [-420, 520]) { P.push(x, y, z); N.push(0, 1, 0); } for (let i = 0; i < 2; i++) { const n = i * 2; I.push(n, n + 2, n + 1, n + 1, n + 2, n + 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(12), 2)); g.setIndex(I);
    const m = MV.boya({ isl: 0, ortam: false, u: { uAk: u.uT }, bas: NIL + `
      vec2 tas(vec2 q,out vec2 id){ vec2 i=floor(q),f=fract(q); float a=9.,b=9.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 k=vec2(float(x),float(y)), o=.5+.34*(vec2(hs(i+k),hs(i+k+17.))*2.-1.); float d=length(k+o-f); if(d<a){ b=a; a=d; id=i+k; } else if(d<b) b=d; } return vec2(a,b-a); }`, desen: `duz=1.; float z=p.z; vec2 fw=fwidth(p.xz); float kiy=10.4+.5*sin(p.x*.33+1.)+.28*sin(p.x*.83)+.12*sin(p.x*2.1), yb=z-kiy;
      { vec2 q=vec2(p.x*.16+.05*z,z*.42); float n=gr(q)*.6+gr(q*2.3+5.)*.4; c=mix(R(98.,196.,122.),R(134.,218.,124.),ks(.44,n)); c=mix(c,R(180.,236.,134.),ks(.63,n)*.85); vec2 t=p.xz*vec2(1.5,.9), i=floor(t), f=fract(t)-.5; float h=hs(i); c=mix(c,h>.93?R(255.,170.,204.):h>.86?R(255.,250.,240.):R(255.,232.,140.),(1.-ks(.13,length((f+(h-.5)*.4)*vec2(1.,1.5))))*step(.80,h)); } // çimen
      float yol=min(z+5.4+.5*sin(p.x*.41)+.2*sin(p.x*1.3),6.6+.45*sin(p.x*.37+2.)+.2*sin(p.x*1.1)-z);
      { vec2 id; vec2 q=p.xz*vec2(.44,.40)+vec2(.12*sin(z*1.3),.10*sin(p.x*.9)); vec2 t=tas(q,id); float h=hs(id*1.3+2.), h2=hs(id+41.), gen=.09+.05*h2, d=t.y-gen, w=(fw.x*.44+fw.y*.40)*.9+.006; float var=smoothstep(-.1,.5,yol-.9*h2), ic=smoothstep(-w,w,d)*var;
        c=mix(c,R(72.,166.,116.),smoothstep(-.12,-.02,d)*(1.-ic)*var*.75); vec3 s=h>.72?R(250.,222.,214.):h>.42?R(246.,238.,220.):h>.18?R(222.,232.,228.):R(232.,222.,238.); float l=gr(p.xz*vec2(1.3,2.2)+h*9.); s=mix(s,s*vec3(.90,.92,.96),smoothstep(.45,.62,l)*.7); s=mix(s,min(s*1.06+.03,1.),smoothstep(.05,.22,d)*.8); s=mix(s,s*vec3(.80,.86,.90),(1.-smoothstep(.02,.07,d))*.8); s=mix(s,R(142.,210.,132.),smoothstep(.62,.74,gr(p.xz*1.1+20.))*.75); c=mix(c,s,ic); c=mix(c,R(66.,104.,122.),(1.-smoothstep(.008+w*.4,.010+w*1.6,abs(d)))*var*.75); }
      { vec2 o=vec2(p.x,z+.3); float ra=length(o), an=atan(o.y,o.x)/6.2832; if(ra<3.1){ float w=fwidth(ra)+.01; c=mix(c,R(66.,104.,122.),1.-ks(3.02,ra)); c=mix(c,R(250.,240.,222.),1.-ks(2.94,ra)); c=mix(c,R(110.,200.,140.),1.-ks(2.62,ra)); float y=pow(abs(fract(an*9.)-.5)*2.,1.6); c=mix(c,R(255.,150.,190.),1.-ks(mix(2.45,1.2,y),ra)); float y2=pow(abs(fract(an*9.+.5)-.5)*2.,1.6); c=mix(c,R(255.,206.,222.),1.-ks(mix(1.95,.9,y2),ra)); c=mix(c,R(255.,218.,110.),1.-ks(.78,ra)); } } // sapanın yeri: taş nilüfer madalyon
      if(z<-6.){ c=mix(c,R(64.,164.,128.),(1.-ks(-11.0+.35*sin(p.x*.8)+.2*sin(p.x*2.3),z))*.7); c=mix(c,R(246.,240.,206.),1.-ks(-12.0+.3*sin(p.x*.6+1.),z)); }
      if(yb>-1.2){ float w=fwidth(yb)+.02; c=mix(c,R(196.,228.,150.),smoothstep(-.75-w,-.75+w,yb)); c=mix(c,R(236.,222.,176.),smoothstep(-.32-w,-.32+w,yb)); // kumlu dudak
        float de=clamp(yb/9.,0.,1.); vec3 s=mix(R(120.,226.,210.),R(44.,184.,190.),smoothstep(0.,.35,de)); s=mix(s,R(26.,150.,172.),smoothstep(.3,1.,de)); vec2 q=p.xz*vec2(.30,.55)+vec2(uAk*.05,uAk*.04); float n=gr(q+gr(q*2.+uAk*.06)*.9); s=mix(s,s*1.10+vec3(.05,.07,.05),smoothstep(.50,.54,n)*.7); s=mix(s,s*vec3(.86,.94,.97),1.-smoothstep(.34,.38,n));
        float ag=abs(gr(p.xz*.9+vec2(uAk*.10,-uAk*.07))-gr(p.xz*.9+vec2(-uAk*.08,uAk*.09)+31.)); s=mix(s,R(206.,250.,238.),(1.-smoothstep(.012,.05,ag))*.45); // ışık ağı
        vec2 pp=p.xz+vec2(.05*sin(uAk*.6+z),.04*sin(uAk*.8+p.x*.5)); float yo=smoothstep(.9,1.5,yb); vec4 g1=nedG(pp,3.1,.62); s=mix(s,R(14.,104.,134.),g1.a*.45*yo); vec4 n1=ned(pp,3.1,fw,.62); s=mix(s,n1.rgb,n1.a*yo); vec4 g2=nedG(pp+1.7,1.9,.34); s=mix(s,s*.72,g2.a*.35*yo); vec4 n2=ned(pp+1.7,1.9,fw,.34); s=mix(s,n2.rgb,n2.a*yo);
        c=mix(c,s,smoothstep(-w,w,yb)); float kp=.10+.07*sin(p.x*1.7+uAk*.8); c=mix(c,vec3(1.),smoothstep(-.10-w,-.10+w,yb)*(1.-smoothstep(kp-w,kp+w,yb))*.95); float k2=yb-.62-.12*sin(p.x*1.1-uAk*.6); c=mix(c,vec3(1.),(1.-smoothstep(.02,.02+w,abs(k2)))*.55*(1.-n1.a)); }` });
    const o = new THREE.Mesh(g, m); o.renderOrder = -30; o.frustumCulled = false; return o;
  }

  /* ---------- süzülen pembe taç yaprakları (0) ve dev nilüferin çevresindeki yıldız tozu (1; sevinince coşar) ---------- */
  function isiltilar() {
    const P = [], A = [], K = [], I = [], r = MV.rasgele(8), ek = (x, y, z, s, k) => { const n = P.length / 3, f = r() * 6.28; for (let j = 0; j < 4; j++) { P.push(x, y, z); A.push(j % 2 ? 1 : -1, j > 1 ? 1 : -1, s, f); K.push(k); } I.push(n, n + 1, n + 2, n + 2, n + 1, n + 3); };
    for (let i = 0; i < 30; i++) ek(-40 + 120 * r(), 24 * r(), -24 + 17 * r(), .34 + .26 * r(), 0); for (let i = 0; i < 40; i++) { const a = r() * 6.28, q = 3 + 13 * r(); ek(SX + Math.cos(a) * q, SY + 5 + 36 * r() * (1 - q / 24), SZ + 5, .7 + .9 * r(), 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aA', new THREE.Float32BufferAttribute(A, 4)); g.setAttribute('aK', new THREE.Float32BufferAttribute(K, 1)); g.setIndex(I);
    const m = new THREE.ShaderMaterial({ uniforms: u, depthWrite: false, toneMapped: false, blending: THREE.CustomBlending, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor, vertexShader: 'attribute vec4 aA; attribute float aK; uniform float uT,uZ,uSev; varying vec4 v; void main(){ vec3 p=position; float f=aA.w, s=aA.z, k; if(aK<.5){ p.y=mod(p.y-uZ*(.34+.05*f),25.)-.6; p.x+=1.5*sin(uZ*.27+f*3.)+.4*sin(uZ*.8+f); k=smoothstep(-.6,1.5,p.y)*(1.-smoothstep(20.,24.4,p.y))*(.72+.28*sin(uT*1.3+f*5.)); s*=1.25+.35*uSev; } else { k=pow(max(0.,sin(uT*(.9+1.6*uSev)+f*5.)),3.)*(.55+.45*uSev); s*=(.5+k)*(1.+.25*uSev); } v=vec4(aA.xy,k,aK*10.+mod(f*7.,3.)); vec4 q=modelViewMatrix*vec4(p,1.); q.xy+=aA.xy*s; gl_Position=projectionMatrix*q; }',
      fragmentShader: `precision highp float; varying vec4 v; uniform float uT; void main(){ vec2 p=v.xy; float a; vec3 c;
        if(v.w<5.){ float o=uT*(.5+.12*v.w)+v.w*2.1+v.z*2., cs=cos(o), sn=sin(o); vec2 q=vec2(cs*p.x-sn*p.y,sn*p.x+cs*p.y)/vec2(.42+.22*sin(uT*1.1+v.w*3.),.80); float t=q.y*.5+.5, g=1.05*sqrt(max(0.,t*(1.-t)))*2.*(1.-.35*t), d=abs(q.x)-g, w=fwidth(q.x)+fwidth(q.y)*.5+.01; a=smoothstep(w,-w,d)*step(abs(q.y),1.); c=mix(vec3(1.,.90,.93),vec3(1.,.58,.76),t); c=mix(c,vec3(1.,.97,.98),smoothstep(.12,.0,abs(q.x+.25*g))*.6); c=mix(c,vec3(.72,.28,.52),smoothstep(-.20-w,-.12+w,d)*.8); a*=v.z; }
        else { vec2 q=abs(p); float e=pow(q.x+1e-4,.55)+pow(q.y+1e-4,.55), w=fwidth(e); a=(1.-smoothstep(.92-w,.92+w,e))*smoothstep(.02,.25,v.z)*.95; c=vec3(1.,.97,.80); }
        if(a<.01) discard; gl_FragColor=vec4(c,a); }` });
    const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = -14; return o;
  }

  /* ---------- kurulum ---------- */
  async function kur(ctx) {
    if (grup) birak(); const G = grup = new THREE.Group(); G.name = 'yer_golet'; const nf = MV.nefes || (() => 0), r = MV.rasgele(41); sev = 0; BL = [];
    atlas = bulutAtlasi(ctx.cizici); atik.push(atlas); G.add(gokyuzu()); await nf(0); doku = await bitkiDoku(); atik.push(doku); await nf(0);
    G.add(bulutKatmani([{ h: 1, x: -64, y: 60, z: -164, b: 9, hiz: .30 }, { h: 0, x: 0, y: 68, z: -166, b: 8, hiz: .34, t: 1 }, { h: 3, x: 80, y: 62, z: -163, b: 9, hiz: .28 }, { h: 2, x: 128, y: 49, z: -162, b: 6, hiz: .22 }, { h: 2, x: -26, y: 46, z: -162, b: 5, hiz: .25, t: 1 }, { h: 1, x: 172, y: 68, z: -165, b: 8, hiz: .3, t: 1 }], ['ffffff', 'fff1f3', 'ffcfe0', 'ffcfe0', '5aa6b8'], -95, { x0: -130, x1: 220, kal: .8 }), tepeler(), gol()); await nf(0);
    G.add(bulutKatmani([[4, -96, 4.4, 4.8], [6, -66, 4.0, 4.2], [7, -30, 3.8, 3.8], [6, 104, 4.0, 4.2], [4, 132, 4.2, 4.6]].map(b => ({ h: b[0], x: b[1], y: b[2], b: b[3], z: -119 })), ['ffffff', 'eefcf2', 'c8f0e4', 'e4f8e8', '8accc8'], -86, { dip0: 5, dip1: 0, kal: .7 })); // gölün ucunda sis
    { const Y = Yigin(); cesme(Y); await nf(0); const M = malzeme(.05, 'dff6ea', [SY - 3, SY + 5, .10]); cesmePus = M.userData.pus; G.add(await ag3(Y, M, '2a5c78', 8, -80, MV.pc ? [SX + 16] : [])); }
    /* adanın ağaçları, gölde ördekler, gemiler, nilüferler */
    for (const [x, z, k, w, a, y] of [[-18.2, 2.4, 8, 11, 0, 3.6], [18.6, 1.8, 8, 10, 1, 3.6], [-10.6, 6.4, 10, 3.6, 0, 4.6], [10.8, 6.4, 10, 3.6, 1, 4.6], [-6.8, 8.4, 10, 2.8, 1, 4.2], [7.2, 8.4, 10, 2.8, 0, 4.2], [-17.6, 7.4, 2, 2.6, 0, 3.0], [17.8, 7.2, 2, 2.6, 1, 3.0], [44.2, 2.6, 9, 6.0, 0, 4.0], [33.8, 3.6, 10, 2.8, 1, 4.0], [42.6, 6, 10, 2.6, 0, 3.6]]) BL.push([SX + x, y, SZ + z, k, w, a]);
    G.add(bitkiAg(.10, 'dff6ea', -70));
    for (const [x, z, k, w, h] of [[8, -40, 14, 3.4, .42], [4.4, -39.6, 16, 2.9, .42], [.8, -39.8, 16, 2.7, .42], [62, -46, 12, 3.4, .36], [98, -43, 14, 3.4, .42], [94.4, -42.6, 16, 2.9, .42], [30, -52, 12, 3.0, .36], [-30, -47, 12, 3.4, .36]]) BL.push([x, golY(z) - .1, z, k, w, 0, h]);
    for (const [x, z, w, a] of [[6, -22, 2.4, 0], [9, -25, 1.9, 1], [-8, -23, 2.5, 1], [18, -31, 1.9, 0], [39, -24, 2.4, 1], [43, -27, 1.8, 0], [56, -24, 2.5, 0], [-24, -26, 2.6, 0], [-3, -33, 2.2, 0], [70, -29, 2.6, 1], [48, -36, 2.0, 0]]) BL.push([x, golY(z) - .15, z, 15, w, a, 0]);
    G.add(bitkiAg(.05, 'dff6ea', -60)); await nf(0);
    G.add(zemin());
    { const Y = Yigin(); for (const [x, h, s] of [[-9.6, 3.6, 1], [8.8, 3.3, -1], [41, 3.6, 1], [57, 3.5, -1], [-26, 3.6, 1], [73, 3.6, -1]]) fener(Y, x, -7.2, h, s); G.add(await ag3(Y, malzeme(.02, 'dff6ea', [-60, -59, 0]), '1f3f5e', 6, -29, [])); }
    /* kıyı bahçesi: solda, sapanla kule arasında ve sağda iri nilüferler, kamışlar; kulenin arkasında yalnız alçak bitkiler */
    for (const [x, z, k, w, a] of [[-15.4, -12.6, 8, 15, 0], [-5.8, -10.8, 0, 4.2], [-8.6, -11.8, 2, 4.4, 1], [-11.4, -10.7, 4, 4.3], [-14.6, -11.2, 6, 4.4], [-18.4, -10.8, 7, 4.2, 1], [-22.4, -11.6, 1, 4.6], [-27, -11, 2, 4.8], [-32, -11.5, 0, 4.8], [-37, -11, 5, 4.6], [-43, -11.5, 4, 5],
      [13.0, -11.9, 2, 3.0, 1], [10.2, -11.6, 7, 2.3], [7.2, -11.9, 2, 2.8], // burada büyük pembe çiçek yok: oyundaki zıplatan nilüferle karışmasın
     
      [37.4, -11.6, 6, 3.6], [40.2, -11.9, 2, 4.4, 1], [43.6, -11.2, 0, 4.4], [47.0, -11.9, 4, 4.8], [52.5, -12.8, 8, 15, 1], [51.0, -11.2, 5, 4.4, 1], [55.6, -11.8, 1, 4.7], [60.2, -11.2, 7, 4.6], [65, -11.8, 0, 4.9, 1], [70, -11.2, 2, 4.9], [76, -11.8, 6, 5], [83, -11.4, 4, 5], [91, -11.8, 0, 5]]) BL.push([x, -.55, z, k, w, a]);
    for (let x = -48; x < 100; x += 3.0 + 2.6 * r()) { const kl = x > 13 && x < 36; BL.push([x, -.12, -9.0 - .5 * r(), kl ? (r() < .6 ? 13 : 11) : [10, 11, 10, 13, 11][Math.floor(r() * 5)], kl ? 1.5 + .5 * r() : 2.1 + 1.0 * r(), r() < .5 ? 1 : 0]); }
    G.add(bitkiAg(.02, 'dff6ea', -28));
    /* öndeki kıyı ve su: otlar, küçük çiçekler; suda nilüferler, kenarda iri olanlar */
    for (let x = -30; x < 78; x += 1.5 + 2.0 * r()) { const on = x > -11 && x < 3; BL.push([x, -.04, 8.4 + 1.3 * r(), on ? 13 : [11, 13, 13, 10, 11][Math.floor(r() * 5)], on ? .8 : 1.05 + .6 * r(), r() < .5 ? 1 : 0]); }
    for (const [x, z, w, a] of [[-7.2, 13.2, 1.9, 0], [-1.6, 15.0, 1.7, 1], [4.6, 13.0, 2.0, 0], [9.2, 15.2, 1.8, 1], [14.0, 13.2, 1.9, 0], [19.4, 14.9, 1.9, 1], [24.2, 13.0, 1.9, 0], [29.6, 14.6, 2.0, 1], [34.4, 13.1, 1.9, 0], [40, 14.6, 2.0, 1], [-13.4, 14.6, 2.0, 1]]) BL.push([x, .13, z, 15, w, a]);
    for (const [x, z, k, w] of [[-14.5, 12.2, 2, 1.8], [-16.4, 13.0, 0, 2.0], [46.5, 11.8, 2, 1.8], [49, 12.6, 6, 1.9]]) BL.push([x, -.05, z, k, w, 0]);
    for (let i = 0; i < 34; i++) BL.push([-52 + 116 * r(), +.13, 17 + 30 * r() * r(), 15, 1.6 + .5 * r(), i % 2]); // önde seyrek nilüferler; kameraya yaklaşınca küçülüp kaybolur
    G.add(bitkiAg(0, 'ffffff', -20), kelebekler(), isiltilar()); return G;
  }
  function guncelle(dt) { if (!grup) return; dt = dt || 0;
    if (cesmePus) { const a = MV.oyun && MV.oyun.asama, h = a === 'giris' || a === 'ucus' ? .28 : .05; cesmePus.x += (h - cesmePus.x) * (1 - Math.exp(-2.2 * dt)); } // kuleye yakın kadrajda çeşme arkada kalır: soluklaşır, kule okunur
    u.uT.value += dt; sev = Math.max(0, sev - dt * .35); const s = Math.min(1, sev); u.uSev.value += (s - u.uSev.value) * (1 - Math.exp(-4 * dt)); u.uZ.value += dt * (1 + 1.2 * u.uSev.value); }
  function birak() { if (!grup) return; grup.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { o.material.dispose(); const i = MV.boyalar ? MV.boyalar.indexOf(o.material) : -1; if (i >= 0) MV.boyalar.splice(i, 1); } }); atik.forEach(a => a.dispose()); atik = []; BL = []; if (grup.parent) grup.parent.remove(grup); grup = atlas = doku = cesmePus = null; sev = u.uSev.value = 0; }
  MV.yer = MV.yer || {};
  MV.yer.golet = { kur, guncelle, birak, sevin: g => { sev = Math.min(2, sev + (g || 1)); }, isik: { ortam: 'fbfffa', golge: ['1f6a72', .34], pus: 'dff6ea' } };
  if (MV.on) { MV.on('kurtuldu', () => { if (grup) sev = 2; }); MV.on('pop', () => { if (grup) sev = Math.min(2, sev + .6); }); }
})();
