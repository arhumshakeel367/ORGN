// hero backgrounds of the inner pages. Same space as the home page, one scene per page, each about what the page sells:
//   voice   podcasting: the ring of light is a live waveform around the studio table, one side speaks, the other answers
//   reels   curated content: our real reels orbit the one that is playing
//   launch  launch videos: a rocket follows its planned path over the horizon
//   stars   case studies: one star per follower of our own page, 789 growing to 13,000
(()=>{
  const cv=document.querySelector('canvas.sp'),host=cv&&cv.parentElement;if(!cv)return;
  const scene=cv.dataset.scene,anchor=host.querySelector('.plan,.reel-pl,.toc');
  const gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl||!anchor)return;
  const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const VS='#version 300 es\nin vec4 p;void main(){gl_Position=vec4(p.xy,0.,1.);}';
  const HEAD=`#version 300 es
precision highp float;precision highp sampler2D;out vec4 o;
uniform vec2 R,A,B;uniform float T,L,D,F;uniform sampler2D N,K;
const float TAU=6.2831853;
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 warm(float t){vec3 c=mix(vec3(.86,.45,.23),vec3(1.,.77,.54),smoothstep(.08,.5,t));return mix(c,vec3(1.,.955,.89),smoothstep(.55,.95,t));}
// quiet far stars, as on the home page
vec3 sky(vec2 f){vec3 c=vec3(0.);for(int k=0;k<2;k++){float s=k==0?74.:33.;vec2 g=f/s+float(k)*9.7,i=floor(g);if(h1(i+float(k)*31.)<(k==0?.24:.12)){
  vec2 st=i+.5+.8*(vec2(h1(i+3.1),h1(i+7.7))-.5);float d=length(g-st)*s,m=h1(i+5.3);c+=mix(vec3(.76,.85,1.),vec3(1.,.87,.74),h1(i+1.9))*(k==0?.16+.85*m*m*m:.2)*exp(-d*d*(k==0?1.9-.8*m:3.2));}}return c;}
vec3 done(vec3 c){c=1.-exp(-c*1.12);c+=vec3(.0036,.0042,.0056);return c+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/190.;}
`;
  const FS={
voice:`void main(){vec2 f=vec2(gl_FragCoord.x,R.y*D-gl_FragCoord.y)/D;vec3 col=sky(f);
  vec2 q=f-A;float S=B.x,r=length(q)/S,th=atan(q.x,-q.y)/TAU,px=1./(S*D);
  if(r>.6&&r<2.1){
    // who is speaking: left for a while, then right
    float turn=smoothstep(-.12,.12,sin(T*.62)+.25*sin(T*.23)),side=smoothstep(-.10,.10,sin(TAU*th));
    float on=mix(1.-turn,turn,side)*smoothstep(.0,.55,abs(sin(TAU*th)));
    // the voice: syllables, then the grain of the sound inside each one
    float syl=smoothstep(.36,.62,textureLod(N,vec2(T*.21,.13+.4*side),0.).r)*.75+.25,a=abs(th)*2.;
    float w1=textureLod(N,vec2(a*1.0+.1*side,T*.11),0.).r,w2=textureLod(N,vec2(a*3.,T*.23+.3),0.).r,w3=textureLod(N,vec2(a*8.,T*.37+.6),0.).r;
    float am=on*syl*(.35*smoothstep(.35,.75,w1)+.75*smoothstep(.40,.72,w2)*w3*1.7);am=am*1.25+.014;
    float e=.72+.30*cos(TAU*(th+.13));
    for(int k=0;k<13;k++){float s=float(k)/12.,rk=1.045+s*(.075+am),d=(r-rk)/max(px*(1.0-.2*s),.0024);
      col+=warm(1.-s*.95)*(1.15-.55*s)*e*(.36+1.9*on*syl)*exp(-d*d);}
    float x=r-1.035;if(x>0.)col+=warm(.42)*.17*on*syl*exp(-x*x/(.003+am*am*.6));
    col+=warm(.8)*.07*e*exp(-abs(x)*9.);
    float d=(r-1.)/max(px*1.1,.0018);col+=vec3(1.,.90,.78)*.85*e*exp(-d*d);
  }
  if(r<1.)col*=smoothstep(.98,1.,r);
  col*=smoothstep(0.,.16,L*1.16-abs(th)*2.*step(.9,r)*step(r,2.1));
  o=vec4(done(col),1.);}`,
reels:`uniform float Q;
vec4 band(vec2 q,float rad,float hh,float n,float spin,float near){
  // a drum of frames seen from a little above, with real perspective
  float ti=.44,ci=cos(ti),si=sin(ti),Dz=rad*4.2;vec3 ro=vec3(0.,Dz*si,Dz*ci),d=normalize(vec3(q.x,-q.y*ci-Dz*si+0.,-Dz*ci+q.y*-si*-1.)); 
  vec3 rt=vec3(1.,0.,0.),fw=-normalize(ro),up=cross(rt,fw);d=normalize(fw*Dz+rt*q.x-up*q.y);
  float a=d.x*d.x+d.z*d.z,b=ro.x*d.x+ro.z*d.z,c=dot(ro.xz,ro.xz)-rad*rad,h=b*b-a*c;if(h<0.)return vec4(0.);h=sqrt(h);
  float t=near>.5?(-b-h)/a:(-b+h)/a;vec3 p=ro+d*t;float v=p.y/hh;if(abs(v)>1.)return vec4(0.);
  float g=(atan(p.x,p.z)/TAU+spin)*n,i=floor(g),u=fract(g),fw2=n/(TAU*rad*max(abs(p.z)/rad,.12))/D;
  float gap=.045,m=smoothstep(0.,fw2*1.5,u-gap)*smoothstep(0.,fw2*1.5,1.-gap-u)*smoothstep(0.,1.6/(hh*D),1.-abs(v));
  if(near<.5)u=1.-u; // the far side is seen from inside: keep the pictures readable
  u=(u-gap)/(1.-2.*gap);float id=mod(i,16.);vec2 tc=(vec2(mod(id,8.),floor(id/8.))+vec2(clamp(u,.01,.99),clamp(.5-.5*v,.01,.99)))/vec2(8.,2.);
  float asp=max(0.,log2(128.*fw2*1.1));vec3 im=textureLod(K,tc,min(asp,3.5)).rgb;
  float z=p.z/rad,lit=mix(.30,1.,smoothstep(-1.,.9,z))*smoothstep(0.,.30,abs(z)+.10);
  float ed=smoothstep(.10,.0,min(min(u,1.-u)*.56,.5-.5*abs(v)));
  im=mix(vec3(dot(im,vec3(.3,.58,.12))),im,.62)*vec3(1.05,.985,.90);
  return vec4(im*lit*1.12+vec3(1.,.85,.68)*ed*.05*lit,m);}
void main(){vec2 f=vec2(gl_FragCoord.x,R.y*D-gl_FragCoord.y)/D;vec3 col=sky(f);
  vec2 q=f-A-vec2(0.,B.y*.17);float S=B.x*F;
  // the glow of the disc the reels ride on
  vec2 e=vec2(q.x,q.y/.43)/S;float r=length(e),th=atan(e.x,-e.y)/TAU;
  if(r>.5&&r<1.95){float x=(r-.62)/1.3,a=0.,b=0.;for(int k=0;k<2;k++){float ph=fract(T*.03+float(k)*.5),wt=1.-abs(2.*ph-1.),t=th-T*.006-(ph-.5)*.3*pow(r,-1.5)+.12*log(r)+float(k)*.37;
      a+=wt*textureLod(N,vec2(t,x*1.6+float(k)*.4),0.).r;b+=wt*textureLod(N,vec2(t*2.,x*9.+float(k)*.7),1.).r;}
    col+=warm(1.-x*1.2)*smoothstep(.36,.68,a)*(.25+.9*smoothstep(.36,.66,b))*smoothstep(0.,.12,x)*smoothstep(1.,.35,x)*.62;}
  float sp=T*.0075;vec4 s;
  s=band(q,S*1.42,S*.085,56.,-sp*.6,0.);col=mix(col,s.rgb*.62,s.a*Q*.9);
  s=band(q,S,S*.155,30.,sp,0.);col=mix(col,s.rgb,s.a*Q);
  s=band(q,S,S*.155,30.,sp,1.);col=mix(col,s.rgb,s.a*Q);
  // keep the words clear
  float cl=A.x-B.x;if(cl>R.x*.3)col*=mix(.05,1.,smoothstep(cl-150.,cl-6.,f.x));else col*=smoothstep(A.y-B.y-130.,A.y-B.y-40.,f.y)*.96+.04;
  col*=smoothstep(0.,.5,L*1.5-abs(f.x-A.x)/R.x);
  o=vec4(done(col),1.);}`,
launch:`void main(){vec2 f=vec2(gl_FragCoord.x,R.y*D-gl_FragCoord.y)/D;vec3 col=sky(f);
  bool wide=A.x-B.x>R.x*.3;
  float hz=wide?R.y-74.:R.y-46.,X0=wide?A.x-B.x-46.:A.x-B.x-(R.x>600.?30.:2.),top=A.y-B.y-(wide?40.:22.);
  float rp=R.x*(wide?2.3:3.2),cx=X0+R.x*.10;vec2 c=vec2(cx,hz+rp);float alt=rp-length(f-c); // below the limb is positive
  // the flight: 0 on the pad, 1 out of frame
  float cy=F>.5?.74:mod(T,17.)/8.2,fl=clamp(cy,0.,1.),hd=fl*fl*(1.25-.25*fl)*1.06,age=max(0.,cy-1.);
  float a=(R.x-X0)*1.06+40.,b=hz-top;vec2 q=vec2((X0+a-f.x)/a,(hz+6.-f.y)/b);const float NN=6.5;vec2 aq=max(q,vec2(1e-4)),qp=pow(aq,vec2(NN));float m=pow(qp.x+qp.y,1./NN),ph=atan(sqrt(qp.y),sqrt(qp.x))/(TAU*.25);
  vec2 gr=pow(aq/m,vec2(NN-1.))/vec2(a,b);float d=(m-1.)/max(length(gr),1e-5);
  float pad=exp(-length((f-vec2(X0,hz))/vec2(260.,120.)))*smoothstep(0.,.10,cy)*exp(-max(0.,cy-.25)*1.6);
  // the planet: a dark limb with a thin sunrise on it
  float air=exp(-max(0.,-alt)/9.)*.50+exp(-max(0.,-alt)/46.)*.16,sun=exp(-pow((f.x-cx)/(R.x*.42),2.));
  if(alt<0.)col+=vec3(1.,.70,.46)*air*(.16+1.15*sun)+vec3(.52,.62,.80)*exp(-max(0.,-alt)/4.)*.16;
  else{float sk=smoothstep(0.,60.,alt);col=vec3(1.,.74,.50)*exp(-alt/5.)*(.2+1.1*sun);
    vec2 g=vec2((f.x-c.x)/(1.+alt*.0016),alt*2.6)/7.,i=floor(g);float town=smoothstep(.50,.72,textureLod(N,i*.021+.3,0.).r);
    col+=vec3(1.,.72,.42)*step(.62,h1(i))*town*(.35+h1(i+4.))*exp(-dot(fract(g)-.5-.6*(vec2(h1(i+2.),h1(i+6.))-.5),fract(g)-.5-.6*(vec2(h1(i+2.),h1(i+6.))-.5))*26.)*1.2*smoothstep(2.,16.,alt)*(1.-sk*.35);
    col+=vec3(1.,.66,.38)*pad*.55*exp(-alt/34.);}
  if(alt<3.&&q.x>-.02){
    // the plan, drawn before anything flies
    float dash=smoothstep(.0,.12,abs(fract((hz-f.y+f.x-X0)/19.)-.5)-.22),ahead=smoothstep(-.004,.01,ph-hd);
    col+=vec3(.95,.86,.76)*.34*exp(-d*d*1.7)*dash*mix(.0,1.,max(ahead,smoothstep(.4,1.,age)))*smoothstep(0.,.03,L*1.05-ph)*smoothstep(1.02,.9,ph);
    // the flight itself: a bright head and a trail that widens and drifts as it cools
    float back=hd-ph;if(back>0.){float n=textureLod(N,vec2(ph*2.2,T*.012),0.).r,n2=textureLod(N,vec2(ph*9.,d*.012+T*.03),0.).r,w=1.5+back*9.*(.55+.9*n)+age*9.;
      float dd=d+(n-.5)*back*16.,fade=exp(-back*.95)*exp(-age*2.2)*1.55;
      col+=mix(vec3(1.,.97,.92),vec3(1.,.70,.42),smoothstep(0.,.55,back))*fade*(exp(-dd*dd/(w*w))*(.95-.35*smoothstep(0.,.4,back))*(.7+.6*n2)+.16*exp(-abs(dd)/(w*3.4)));}
    float hx=hd*TAU*.25;vec2 h=vec2(X0+a-a*pow(max(cos(hx),0.),2./NN),hz+6.-b*pow(sin(hx),2./NN));float hl=length(f-h);
    if(hd<1.05&&cy>.0)col+=vec3(1.,.95,.86)*(1.5*exp(-hl*hl/5.)+.42*exp(-hl/9.)+.09*exp(-hl/46.))*smoothstep(0.,.03,cy);
  }
  col+=vec3(1.,.62,.36)*pad*.42*step(alt,0.);
  if(wide)col*=mix(1.,.55,smoothstep(X0-60.,X0-240.,f.x)*step(alt,0.));
  o=vec4(done(col*(.25+.75*L)),1.);}`,
stars:`void main(){vec2 f=vec2(gl_FragCoord.x,R.y*D-gl_FragCoord.y)/D;vec3 col=sky(f)*.7;vec2 q=f-A;float c=.966,s=.259;q=vec2(c*q.x-s*q.y,s*q.x+c*q.y);
  float r=length(vec2(q.x,q.y/.54))/(B.x*F);col+=warm(.55)*(.20*exp(-r*r*5.)+.085*exp(-r*r*1.5))*L;o=vec4(done(col),1.);}`};
  const PV=`#version 300 es
in vec4 p;uniform vec2 R,A,B;uniform float T,L,D,F;out vec3 c;
void main(){float r=p.x,th=p.y-T*.022*pow(max(r,.15),-1.),born=smoothstep(p.w,p.w+.05,L);
  vec2 q=vec2(cos(th),sin(th))*r*B.x*F;q.y=q.y*.54+(fract(p.z*91.7)-.5)*B.x*.05*exp(-r*2.);q=vec2(.966*q.x+.259*q.y,-.259*q.x+.966*q.y)+A;
  gl_Position=vec4(q.x/R.x*2.-1.,1.-q.y/R.y*2.,0.,1.);float m=fract(p.z*17.3),first=step(p.w,.001);
  gl_PointSize=(1.45+1.7*m*m*m+first*.9+1.6*born*(1.-smoothstep(p.w+.05,p.w+.16,L))*(1.-first))*D;
  vec3 k=mix(vec3(1.,.95,.88),vec3(.98,.62,.36),smoothstep(.25,1.05,r+.25*(m-.5)));k=mix(k,vec3(.80,.88,1.),step(.9,fract(p.z*7.7))*.8);
  float cl=A.x-B.x,x=q.x;float keep=cl>R.x*.3?mix(.10,1.,smoothstep(cl-190.,cl+10.,x)):mix(.0,1.,smoothstep(A.y-B.y-46.,A.y-B.y+30.,q.y));
  c=k*(.62+1.15*m+.45*first)*born*keep*mix(1.,.55,smoothstep(.7,1.15,r));}`;
  const PF='#version 300 es\nprecision highp float;in vec3 c;out vec4 o;void main(){vec2 q=gl_PointCoord-.5;o=vec4(c*exp(-dot(q,q)*13.),1.);}';
  const build=(vs,fs)=>{const pr=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))console.error(scene,gl.getShaderInfoLog(h));gl.attachShader(pr,h)}
    gl.bindAttribLocation(pr,0,'p');gl.linkProgram(pr);const u={};for(const k of 'RABTLDFNKQ')u[k]=gl.getUniformLocation(pr,k);return gl.getProgramParameter(pr,gl.LINK_STATUS)?{pr,u}:null};
  const bg=build(VS,HEAD+FS[scene]);if(!bg)return;
  const buf=(data,n)=>{const v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,n,gl.FLOAT,false,0,0);return v};
  const quad=buf(new Float32Array([-1,-1,3,-1,-1,3]),2);
  let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
  let pts=null,vao=null;const COUNT=13000,FIRST=789;
  if(scene==='stars'){pts=build(PV,PF);const a=new Float32Array(COUNT*4),g=()=>(rnd()+rnd()+rnd()-1.5)/1.5;
    for(let i=0;i<COUNT;i++){const k=i<FIRST?0:(i-FIRST)/(COUNT-FIRST),arm=i%2,r=i<FIRST?.17+.36*Math.pow(rnd(),.8):.20+.95*Math.pow(Math.min(1,k*.75+rnd()*.35),.9);
      const loose=rnd()<.3;a[i*4]=r+g()*.035;a[i*4+1]=arm*Math.PI+2.5*Math.log(r)+(loose?rnd()*6.283:g()*(.62+.25*r));a[i*4+2]=rnd();a[i*4+3]=i<FIRST?0:.10+.80*k}
    vao=buf(a,4)}
  // a small tile of soft noise that repeats without a seam
  {const n=256,img=new Uint8Array(n*n),acc=new Float32Array(n*n);let amp=1,sum=0;
    for(const g of [4,8,16,32,64]){const v=Float32Array.from({length:g*g},rnd),k=g/n;
      for(let y=0;y<n;y++){const fy=y*k,y0=fy|0,ty=fy-y0,sy=ty*ty*(3-2*ty),a=y0*g,b=((y0+1)%g)*g;
        for(let x=0;x<n;x++){const fx=x*k,x0=fx|0,tx=fx-x0,sx=tx*tx*(3-2*tx),x1=(x0+1)%g;acc[y*n+x]+=amp*((v[a+x0]*(1-sx)+v[a+x1]*sx)*(1-sy)+(v[b+x0]*(1-sx)+v[b+x1]*sx)*sy)}}
      sum+=amp;amp*=.55}
    for(let i=0;i<n*n;i++)img[i]=255*Math.min(1,Math.max(0,(acc[i]/sum-.5)*1.5+.5));
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,n,n,0,gl.RED,gl.UNSIGNED_BYTE,img);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}
  let pics=0,W=0,H=0,dpr=1,vis=true,raf=0,last=0,L=still?1:0,T=scene==='launch'?0:scene==='voice'?3:20;
  if(scene==='reels'){const im=new Image();im.onload=()=>{gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.activeTexture(gl.TEXTURE0);pics=still?1:.001;if(!raf)draw()};im.src='assets/space-reels.webp?1'}
  const G=[0,0,0,0],set=(p)=>{gl.useProgram(p.pr);gl.uniform2f(p.u.R,W,H);gl.uniform2f(p.u.A,G[0],G[1]);gl.uniform2f(p.u.B,G[2],G[3]);gl.uniform1f(p.u.D,dpr);gl.uniform1f(p.u.T,T);gl.uniform1f(p.u.L,scene==='stars'?L:L*L*(3-2*L));
    gl.uniform1f(p.u.F,scene==='launch'?+still:scene==='reels'?(W>820?1.30:1.16):scene==='stars'?(W>820?2.55:2.2):0);gl.uniform1i(p.u.N,0);gl.uniform1i(p.u.K,1);gl.uniform1f(p.u.Q,pics)};
  const size=()=>{const b=host.getBoundingClientRect(),c=anchor;if(!b.width)return;let x=0,y=0;for(let e=c;e&&e!==host;e=e.offsetParent){x+=e.offsetLeft;y+=e.offsetTop} // offsets ignore the entrance animation
    dpr=Math.min(devicePixelRatio||1,1.5);W=b.width;H=b.height;G[2]=c.offsetWidth/2;G[3]=c.offsetHeight/2;G[0]=x+G[2];G[1]=y+G[3];
    const w=Math.round(W*dpr),h=Math.round(H*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}gl.viewport(0,0,w,h);if(!raf)draw()};
  const draw=()=>{gl.disable(gl.BLEND);gl.bindVertexArray(quad);set(bg);gl.drawArrays(gl.TRIANGLES,0,3);
    if(pts){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.bindVertexArray(vao);set(pts);gl.drawArrays(gl.POINTS,0,COUNT)}};
  const LEN={voice:1.8,reels:1.8,launch:1.6,stars:7}[scene];
  const loop=t=>{const dt=last?Math.min(.05,(t-last)/1000):0;last=t;L=Math.min(1,L+dt/LEN);if(scene!=='launch'||L>.7)T+=dt;if(pics&&pics<1)pics=Math.min(1,pics+dt/.9);draw();raf=vis&&!document.hidden?requestAnimationFrame(loop):0};
  const go=()=>{if(vis&&!raf&&!still&&!document.hidden){last=0;raf=requestAnimationFrame(loop)}};
  new ResizeObserver(size).observe(host);new ResizeObserver(size).observe(anchor);size();cv.classList.add('on');
  new IntersectionObserver(es=>{vis=es[es.length-1].isIntersecting;go()}).observe(host);document.addEventListener('visibilitychange',go);go();
})();
