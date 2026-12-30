// closing card background: the black hole from the hero, seen from straight above and very close.
// The title and calendar sit inside the dark centre; the gas turns around them. Loaded only when the card is near.
(()=>{
  const cv=document.querySelector('.cta-card canvas.hz'),host=cv&&cv.parentElement;if(!cv)return;
  const gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return;
  const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const VS='#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const FS=`#version 300 es
precision highp float;out vec4 o;
uniform vec2 R,C,M;uniform float S,T,L,D,P;uniform vec4 K;uniform sampler2D N;
const float TAU=6.2831853,OUT=1.95;
void main(){
  vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);
  if(f.x>K.x&&f.y>K.y&&f.x<K.z&&f.y<K.w){o=vec4(.004,.008,.012,1.);return;} // under the calendar: nothing to draw
  vec2 q=(f-C)/S;float r=length(q),th=atan(q.x,-q.y)/TAU,px=1./S;vec3 col=vec3(0.);
  // gas: long streaks wound inward, the inside turning faster than the outside
  float x=(r-1.)/(OUT-1.);
  if(x>0.){
    float om=pow(r,-1.5),a=0.,b=0.,c=0.,h4=0.,w=px/(OUT-1.);
    for(int k=0;k<2;k++){
      float ph=fract(T*.03+float(k)*.5),wt=1.-abs(2.*ph-1.),t=th-T*.0085-om*(ph-.5)*.30+.16*log(r)+float(k)*.37;
      a+=wt*textureLod(N,vec2(t,x*.62+float(k)*.43),0.).r;
      b+=wt*textureLod(N,vec2(t*2.+.17,x*2.1+float(k)*.21),log2(max(w*2.1*256.,1.))).r;
      c+=wt*textureLod(N,vec2(t+.6,x*6.3+float(k)*.71),log2(max(w*6.3*256.,1.))).r;
      h4+=wt*textureLod(N,vec2(t+.23,x*17.+float(k)*.33),log2(max(w*17.*256.,1.))).r;}
    float lane=smoothstep(.36,.66,a),mid=smoothstep(.34,.68,b),fine=smoothstep(.36,.66,c),hair=smoothstep(.36,.64,h4);
    float inner=smoothstep(.035,.16,x),flux=inner*exp(-x*2.3)*1.25;
    float g=flux*(.03+2.1*lane*(.16+.84*mid)*(.22+.78*fine)*(.50+.62*hair)+.26*mid*fine*hair);
    float heat=clamp(1.02-x*1.25+.22*(b-.5),0.,1.);
    vec3 h=mix(vec3(.86,.45,.23),vec3(1.,.77,.54),smoothstep(.10,.52,heat));h=mix(h,vec3(1.,.955,.89),smoothstep(.58,.96,heat));
    // one side a little brighter, as in the hero
    g*=.80+.42*cos(TAU*(th+.13));
    // the pointer warms the gas around it
    vec2 m=(f-M)/D;g*=1.+.85*P*exp(-dot(m,m)/26000.);
    col+=h*g;
    col+=vec3(1.,.80,.60)*.034*exp(-x*3.6)*(.8+.42*cos(TAU*(th+.13)));
  }
  // the ring of light around the dark, and the glow it leaves inside
  float d=(r-1.)/max(px*1.1*D,.0011),e=.78+.34*cos(TAU*(th+.13));
  col+=vec3(1.,.90,.78)*.80*e*exp(-d*d);
  col+=vec3(1.,.82,.64)*.085*e*exp(-abs(r-1.)*(r<1.?30.:16.));
  // it draws itself round from the top the first time it is seen
  col*=smoothstep(0.,.16,L*1.16-abs(th)*2.);
  col=1.-exp(-col*1.12);
  col+=vec3(.0039,.0078,.0118);
  col+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/190.;
  o=vec4(col,1.);
}`;
  const pr=gl.createProgram();
  for(const [t,s] of [[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);gl.attachShader(pr,h)}
  gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){console.warn(gl.getProgramInfoLog(pr));return}
  gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const at=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);
  const u={};for(const k of 'RCMSTLDPKN')u[k]=gl.getUniformLocation(pr,k);
  // a small tile of soft noise that repeats without a seam
  const n=256,img=new Uint8Array(n*n);let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
  {const acc=new Float32Array(n*n);let amp=1,sum=0;
    for(const g of [4,8,16,32,64]){const v=Float32Array.from({length:g*g},rnd),k=g/n;
      for(let y=0;y<n;y++){const fy=y*k,y0=fy|0,ty=fy-y0,sy=ty*ty*(3-2*ty),a=y0*g,b=((y0+1)%g)*g;
        for(let x=0;x<n;x++){const fx=x*k,x0=fx|0,tx=fx-x0,sx=tx*tx*(3-2*tx),x1=(x0+1)%g;
          acc[y*n+x]+=amp*((v[a+x0]*(1-sx)+v[a+x1]*sx)*(1-sy)+(v[b+x0]*(1-sx)+v[b+x1]*sx)*sy)}}
      sum+=amp;amp*=.55}
    for(let i=0;i<n*n;i++)img[i]=255*Math.min(1,Math.max(0,(acc[i]/sum-.5)*1.5+.5))}
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,n,n,0,gl.RED,gl.UNSIGNED_BYTE,img);gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);

  let W=0,H=0,dpr=1,vis=false,raf=0,last=0,T=40,L=still?1:0,seen=false,mx=0,my=0,P=0,want=0;
  const cal=host.querySelector('.cal');
  const size=()=>{const b=host.getBoundingClientRect();if(!b.width)return;
    dpr=Math.min(devicePixelRatio||1,1.5);W=b.width;H=b.height;const w=Math.round(W*dpr),h=Math.round(H*dpr);
    if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}
    const k=Math.min(1,Math.max(0,(W-340)/560)),rad=W*(.70+(.478-.70)*k),top=30+26*k,c=cal.getBoundingClientRect(),i=12;
    gl.uniform2f(u.R,w,h);gl.uniform2f(u.C,w/2,(top+rad)*dpr);gl.uniform1f(u.S,rad*dpr);gl.uniform1f(u.D,dpr);
    gl.uniform4f(u.K,(c.left-b.left+i)*dpr,(c.top-b.top+i)*dpr,(c.right-b.left-i)*dpr,(c.bottom-b.top-i)*dpr);
    if(!raf)draw()};
  const draw=()=>{gl.uniform1f(u.T,T);gl.uniform1f(u.L,L<1?(L<.5?2*L*L:1-2*(1-L)*(1-L)):1);gl.uniform1f(u.P,P);gl.uniform2f(u.M,mx*dpr,my*dpr);gl.drawArrays(gl.TRIANGLES,0,3)};
  const loop=t=>{const dt=last?Math.min(.05,(t-last)/1000):0;last=t;T+=dt;if(seen)L=Math.min(1,L+dt/2.8);P+=(want-P)*Math.min(1,dt*4);draw();raf=vis&&!document.hidden?requestAnimationFrame(loop):0};
  const go=()=>{if(vis&&!raf&&!still&&!document.hidden){last=0;raf=requestAnimationFrame(loop)}};
  new ResizeObserver(size).observe(host);size();cv.classList.add('on');
  new IntersectionObserver(es=>{const e=es[es.length-1];vis=e.isIntersecting;if(e.intersectionRatio>=.2)seen=true;go()},{threshold:[0,.2]}).observe(host);
  document.addEventListener('visibilitychange',go);
  if(matchMedia('(hover:hover)').matches){host.addEventListener('pointermove',e=>{const b=host.getBoundingClientRect();mx=e.clientX-b.left;my=e.clientY-b.top;want=1},{passive:true});host.addEventListener('pointerleave',()=>want=0)}
})();
