// hero backgrounds of the inner pages. Same space as the home page, one scene per page, each about what the page sells:
//   voice   podcasting: the ring of light is a live waveform around the studio table, one side speaks, the other answers
//   reels   curated content: our real reels orbit the one that is playing, in two rings, and a rocket swings round it
//   launch  launch videos: a rocket follows its planned path over the horizon
//   stars   case studies: one star per follower of our own page, 789 growing to 13,000
//   milky   the dark sections further down: the Milky Way behind our work. data-rocket sends a rocket up behind the sliders
(()=>{
 const start=cv=>{
  const host=cv.parentElement,scene=cv.dataset.scene,anchor=scene==='milky'?host:host.querySelector('.plan,.reel-pl,.toc');
  const gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl||!anchor)return;
  const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const VS='#version 300 es\nin vec4 p;void main(){gl_Position=vec4(p.xy,0.,1.);}';
  const RK=`// the rocket itself. q from its tail, ax the way it points, back and d along and off its path, W the colour of its light, fo how solid
void rocket(inout vec3 col,vec2 q,vec2 ax,float len,float back,float d,vec3 W,float fo){vec2 sd2=vec2(-ax.y,ax.x);float t=dot(q,ax)/len,n=dot(q,sd2)/len,an=abs(n),pw=1./(len*D);
    if(t>-1.9&&t<1.3&&an<1.){
      // the flame and the light it throws around it
      float fk=.86+.14*sin(T*41.)*sin(T*27.),ft=max(back/len-.02,0.),nf=d/len,fw=.050*(1.-ft/.78)+.004;
      col+=fo*step(t,.0)*step(ft,.78)*fk*(vec3(1.,.97,.92)*2.3*exp(-nf*nf/(fw*fw*.35))*smoothstep(.42,.0,ft)+W*1.1*exp(-nf*nf/(fw*fw))*smoothstep(.78,.0,ft));
      col+=fo*W*1.08*fk*(.46*exp(-length(vec2(t+.05,n))*8.)+.10*exp(-length(vec2(t+.05,n))*2.4));
      // light from the upper left, and the warm glow of the horizon from below
      vec2 LT=vec2(-.56,-.62);float ld=dot(sd2,LT),lw=sd2.y,ro=T*.22;
      float w=.080*(t<.64?smoothstep(-.10,.07,t)*.22+.78:pow(max(1.-pow((t-.64)/.36,2.),0.),.70));if(t<0.||t>1.)w=0.;
      float sp=clamp((.28-t)/.21,0.,1.)*.118,c1=max(abs(cos(ro)),abs(sin(ro))),fin=smoothstep(pw,-pw,an-.076-sp*c1)*smoothstep(-pw,pw,t+.05-.32*max(an-.08,0.))*step(t,.28),sg=n<0.?-1.:1.;
      col=mix(col,vec3(.60,.62,.66)*(.42+.50*max(sg*ld,0.)+.12)+W*(.24*smoothstep(.12,-.04,t)+.10*max(sg*lw,0.)),fin*fo);
      float bell=smoothstep(pw,-pw,an-(.040-.35*t*.5))*step(-.05,t)*step(t,.0);col=mix(col,vec3(.24,.20,.17),bell*fo);
      if(w>0.){float x=clamp(n/w,-1.,1.),z=sqrt(1.-x*x),df=.13+1.12*pow(clamp(x*ld+.55*z,0.,1.),1.1);

#define BD(a,b) smoothstep(-pw,pw,t-a)*smoothstep(pw,-pw,t-b)
        vec3 b=vec3(1.,1.,1.02)*df;
        b*=1.-.82*(BD(.055,.080));b*=1.-.86*(BD(.585,.622));b*=1.-.45*(BD(.340,.346));b*=1.-.45*(BD(.200,.205));b*=1.-.30*(BD(.470,.474));
        b=mix(b,vec3(.05,.06,.08)+vec3(.5,.58,.7)*pow(z,6.)*.35,smoothstep(.026,.026-pw*1.6,length(vec2(t-.70,n)))); // window
        b+=vec3(1.,1.,1.)*.55*pow(clamp(x*ld*1.1+.72*z,0.,1.),14.);
        b+=W*1.05*(.42*pow(max(x*lw,0.),2.)+.22*smoothstep(.24,0.,t)*z);
        col=mix(col,b,smoothstep(pw,-pw,an-w)*fo);}}}
`;
  const HEAD=`#version 300 es
precision highp float;precision highp sampler2D;out vec4 o;
uniform vec2 R,A,B,M;uniform float T,L,D,F,P;uniform sampler2D N,K;
const float TAU=6.2831853;
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 warm(float t){vec3 c=mix(vec3(.86,.45,.23),vec3(1.,.77,.54),smoothstep(.08,.5,t));return mix(c,vec3(1.,.955,.89),smoothstep(.55,.95,t));}
// far stars, as on the home page: many faint, some clear, a few that breathe
vec3 sky(vec2 f){vec3 c=vec3(0.);for(int k=0;k<3;k++){float s=k==0?118.:k==1?58.:27.;vec2 g=(f+vec2(T*(k==0?.9:k==1?.5:.25),0.))/s+float(k)*9.7,i=floor(g);float h=h1(i+float(k)*31.);if(h<(k==0?.42:k==1?.34:.20)){
  vec2 st=i+.5+.8*(vec2(h1(i+3.1),h1(i+7.7))-.5);float d=length(g-st)*s,m=h1(i+5.3);
  float a=k==0?.55+.75*m*m:k==1?.24+.42*m*m:.16+.12*m,w=k==0?.62+.50*m:k==1?.60:.50;a*=1.-.35*step(.6,h1(i+2.2))*(.5+.5*sin(T*(.5+m)+m*40.));
  c+=mix(vec3(.76,.85,1.),vec3(1.,.87,.74),h1(i+1.9))*a*(exp(-d*d/(w*w))+(k==0?.05*m*exp(-d/2.6):0.));}}return c;}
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
    float am=on*syl*(.35*smoothstep(.35,.75,w1)+.75*smoothstep(.40,.72,w2)*w3*1.7);am=am*1.25;
    vec2 mq=M-A;float md=length(mq)/S,da=abs(fract(th-atan(mq.x,-mq.y)/TAU+.5)-.5),lobe=exp(-da*da/.0024),wide=exp(-da*da/.022);
    float w4=textureLod(N,vec2(da*3.2+.2,T*.55),0.).r,w5=textureLod(N,vec2(da*11.,T*.8+.4),0.).r;
    float reach=clamp(md-1.09,.16,.66),pm=reach*(lobe*(.78+.30*smoothstep(.25,.75,w4))+.36*wide*smoothstep(.35,.7,w4)*w5*1.5);
    float act=mix(on*syl,wide,P);am=mix(am,pm+am*.16,P)+.014;
    float e=.72+.30*cos(TAU*(th+.13));
    for(int k=0;k<13;k++){float s=float(k)/12.,rk=1.045+s*(.075+am),d=(r-rk)/max(clamp(fwidth(r-rk),px,px*2.6)*(1.0-.2*s),.0024);
      col+=warm(1.-s*.95)*(1.15-.55*s)*e*(.36+1.9*act)*exp(-d*d);}
    float x=r-1.035;if(x>0.)col+=warm(.42)*.17*act*exp(-x*x/(.003+am*am*.6));
    col+=warm(.8)*.07*e*exp(-abs(x)*9.);
    float d=(r-1.)/max(px*1.1,.0018);col+=vec3(1.,.90,.78)*.85*e*exp(-d*d);
  }
  if(r<1.)col*=smoothstep(.98,1.,r);
  col*=smoothstep(0.,.16,L*1.16-abs(th)*2.*step(.9,r)*step(r,2.1));
  o=vec4(done(col),1.);}`,
reels:RK+`uniform float Q;uniform vec4 C[14],E;uniform vec3 Z;
float ov(vec2 q){q=pow(abs(q)+1e-4,vec2(2.2));return pow(q.x+q.y,1./2.2);} // a hair squarer than an ellipse, so no reel slips behind the film
void main(){vec2 f=vec2(gl_FragCoord.x,R.y*D-gl_FragCoord.y)/D;vec3 col=sky(f);
  vec2 e=(f-A-vec2(0.,Z.x))/E.xy,e2=(f-A-vec2(0.,Z.y))/E.zw;float H=E.y;float r=ov(e),th=atan(e.x,-e.y)/TAU,px=1./(H*D);
  float side=.78+.40*cos(TAU*(th+.17));
  // the disc: the same wound light as the home page, lying round the film
  float x=(r-1.)/1.05;
  if(x>0.&&x<1.3){float om=pow(max(r,.5),-1.5),a=0.,b=0.,c=0.,h4=0.,w=px/1.05;
    for(int k=0;k<2;k++){float ph=fract(T*.03+float(k)*.5),wt=1.-abs(2.*ph-1.),t=th-T*.0085-om*(ph-.5)*.30+.16*log(r)+float(k)*.37;
      a+=wt*textureLod(N,vec2(t,x*.8+float(k)*.43),0.).r;b+=wt*textureLod(N,vec2(t*2.+.17,x*2.6+float(k)*.21),log2(max(w*2.6*256.,1.))).r;
      c+=wt*textureLod(N,vec2(t+.6,x*7.+float(k)*.71),log2(max(w*7.*256.,1.))).r;h4+=wt*textureLod(N,vec2(t+.23,x*17.+float(k)*.33),log2(max(w*17.*256.,1.))).r;}
    float lane=smoothstep(.36,.66,a),mid=smoothstep(.34,.68,b),fine=smoothstep(.36,.66,c),hair=smoothstep(.36,.64,h4);
    float g=smoothstep(.0,.05,x)*exp(-x*2.9)*1.35*(.05+1.7*lane*(.2+.8*mid)*(.25+.75*fine)*(.5+.6*hair)+.30*mid*fine*hair);
    col+=warm(clamp(.98-x*1.3,0.,1.))*g*side*mix(.62,1.,smoothstep(-.8,.8,e.y));}
  // the two orbits: the inner one bright, the outer one a quieter line
  float d=(r-1.)/max(px*1.1,.0016);col+=vec3(1.,.90,.78)*.62*side*exp(-d*d);
  col+=vec3(1.,.80,.60)*.05*side*exp(-abs(r-1.)*8.);
  float r2=ov(e2),s2=.78+.40*cos(TAU*(atan(e2.x,-e2.y)/TAU-.30)),d2=(r2-1.)/max(1.1/(E.w*D),.0012);col+=vec3(1.,.92,.82)*.34*s2*exp(-d2*d2)+vec3(1.,.82,.64)*.022*s2*exp(-abs(r2-1.)*9.);
  float cl=A.x-B.x;if(cl>R.x*.3)col=mix(sky(f),col,smoothstep(cl-B.x*1.15,cl-B.x*.55,f.x));else col=mix(sky(f),col,smoothstep(A.y-B.y-B.x*.78,A.y-B.y-B.x*.40,f.y));
  // the covers, far ones first
  for(int k=0;k<14;k++){vec4 c=C[k];float id=floor(c.w),far=fract(c.w)*2.;vec2 hs=vec2(.5614,1.)*c.z,u=f-c.xy;float rd=c.z*.11;vec2 b=abs(u)-hs+rd;float sd=length(max(b,0.))+min(max(b.x,b.y),0.)-rd;
    if(sd<c.z*.5){float z=clamp(c.z/Z.z*2.63-1.63,0.,1.); // 0 far, 1 near
      col*=1.-.55*Q*exp(-max(sd,0.)/(c.z*.13))*step(0.,sd);
      if(sd<1.){vec2 tc=clamp(u/hs*.5+.5,.004,.996);vec3 im=textureLod(K,(vec2(mod(id,8.),floor(id/8.))+tc)/vec2(8.,2.),max(0.,log2(114./(c.z*D)))).rgb;
        im=mix(vec3(dot(im,vec3(.3,.58,.12))),im,.80)*vec3(1.03,.99,.93)*mix(.34,1.08,z)*mix(1.,.80,far);im+=vec3(1.,.92,.82)*.16*mix(.4,1.,z)*smoothstep(-1.6,-.4,sd);
        col=mix(col,im*1.05,Q*smoothstep(.6,-.6,sd*D));}}}
  // the rocket: in low over the horizon, round under the film and up its open side. Never behind the film, so it is on show for the whole flight
  {bool wide=cl>R.x*.3;float hx=A.x+B.x,XR=min(hx+(R.x-hx)*.5,hx+B.x*.78),r=wide?min(230.,(XR-A.x)*.8):(XR-A.x)*.51,al=wide?62./R.x:.10,yb=wide?R.y-120.:mix(A.y+B.y,R.y-30.,.46),len=wide?158.:R.x>600.?124.:92.;
    vec2 C0=vec2(XR-r,yb-r),u=vec2(cos(al),-sin(al)),q=f-C0;float SL=(C0.x+r*sin(al)+len)/u.x,SA=r*(TAU*.25-al),top=wide?C0.y+len*1.2:C0.y-(A.y-B.y)+len*1.35,all=SL+SA+top;
    float k=F>.5?.80:mod(T-20.5,21.)/16.,hd=(k*.86+.14*k*k)*all,s,d; // how far along the path, and how far off it
    if(q.y<0.){d=q.x-r;s=SL+SA-q.y;}else if(dot(q,u)<0.&&q.x<r*.5){d=dot(q,vec2(-u.y,u.x))-r;s=SL+dot(q,u);}else{d=length(q)-r;s=SL+r*(atan(q.x,q.y)-al);}
    float gone=wide?1.:smoothstep(all,all-len*1.1,hd),here=wide?1.:smoothstep(all-len*.2,all-len*1.3,s),after=exp(-max(0.,hd-all)/all*9.);
    // the trail: hot and thin behind the engines, wide and faint as it cools
    float back=hd-s;if(back>-2.&&abs(d)<70.){float n=textureLod(N,vec2(s*.0016,T*.010),0.).r,n2=textureLod(N,vec2(s*.009,d*.010+T*.02),0.).r,w=2.2+back*.013*(.5+n),dd=d+(n-.5)*back*.045,fd=exp(-back/(all*.17))*smoothstep(-2.,6.,back)*here*after;
      col+=mix(vec3(1.,.93,.84),vec3(.95,.68,.46),smoothstep(0.,all*.2,back))*fd*(.80*exp(-dd*dd/(w*w))*(.6+.7*n2)+.13*exp(-abs(dd)/(w*3.2)));}
    vec2 ax,P0;if(hd<SL){ax=u;P0=C0-vec2(u.y,-u.x)*r+u*(hd-SL);}else if(hd<SL+SA){float g=al+(hd-SL)/r;ax=vec2(cos(g),-sin(g));P0=C0+r*vec2(sin(g),cos(g));}else{ax=vec2(0.,-1.);P0=C0+vec2(r,-(hd-SL-SA));}
    len*=mix(1.,.86,clamp(hd/all,0.,1.));if(hd<all+len*2.)rocket(col,f-P0,ax,len,back,d,vec3(1.,.67,.38),gone);}
  col*=smoothstep(0.,.5,L*1.5-abs(f.x-A.x)/R.x);
  o=vec4(done(col),1.);}`,
milky:RK+`float fb(vec2 p){return .52*textureLod(N,p,0.).r+.28*textureLod(N,p*2.3+.31,0.).r+.20*textureLod(N,p*5.7+.67,0.).r;}
void main(){vec2 f=vec2(gl_FragCoord.x,R.y*D-gl_FragCoord.y)/D;float U=max(R.x,900.);
  vec2 p=(f-vec2(R.x*.5,R.y*F))/U;float cs=cos(.30),sn=sin(.30);p=vec2(cs*p.x-sn*p.y,sn*p.x+cs*p.y);
  float t=T*.0011;vec2 w=vec2(p.x*.55+t,p.y*.9);float n=fb(w*1.1+.12*vec2(fb(w*1.7),fb(w*1.7+.5)));
  float core=exp(-p.x*p.x*7.),v=p.y+.030*(n-.5)*3.,th=.085+.060*core,band=exp(-v*v/(th*th));
  // clouds of far stars, and the dark dust that splits them
  float cl=smoothstep(.30,.74,fb(w*2.1+.4)),lane=smoothstep(.40,.62,fb(vec2(w.x*1.5,p.y*2.6)+.77)),rift=exp(-pow((v-.012+.05*(n-.5))/(.024+.018*core),2.));
  float dust=clamp(lane*.62*band+rift*.86*smoothstep(.30,.58,n),0.,.93);
  float g=band*(.16+.95*cl)*(.42+.95*core)*(1.-dust);
  vec3 col=mix(vec3(.50,.53,.58),vec3(.80,.83,.88),clamp(core*.85+.25*band,0.,1.))*g*.21+vec3(.62,.66,.72)*core*exp(-v*v/.05)*.022;
  // the grain of the band itself
  for(int k=0;k<2;k++){float s=k==0?5.5:9.;vec2 q=(f+vec2(T*.35,0.))/s+float(k)*3.3,i=floor(q);float h=h1(i+17.);
    if(h<(.10+.55*cl)*band*(1.-dust)){float m=h1(i+4.4),d=length(q-i-.5-.7*(vec2(h1(i+1.),h1(i+2.))-.5))*s;col+=mix(vec3(.82,.88,1.),vec3(.95,.95,.96),h1(i+8.))*(.10+.62*m*m*m*m)*exp(-d*d/(k==0?.30:.50));}}
  vec3 st=sky(f);col+=mix(vec3(dot(st,vec3(.3,.59,.11))),st,.3)*(1.-.6*dust); // silver, not gold
  col*=mix(1.,.62,exp(-pow((f.y-B.x)/92.,2.)-pow((f.x-R.x*.5)/330.,2.))); // calm behind the heading
  // the rocket: off the lower horizon, up behind the sliders, out beside the heading. Longer than a row of cards is tall, so part of it always shows
  if(M.x>=0.){float ph=step(R.x,600.),xe=R.x*.5+min(R.x*mix(.355,.424,ph),640.),run=min(R.x*mix(.25,.42,ph),420.),len=ph>.5?132.:R.x<1100.?210.:248.,r=(run*run+R.y*R.y)/(2.*run);
    vec2 C0=vec2(xe-r,0.),q=f-C0;float g0=asin(R.y/r),all=r*(g0+asin((len*.2)/r)),k=M.x/M.y,hd=mix(-len*.62,all,k*1.32-.32*k*k),s=r*(g0-atan(q.y,q.x)),d=length(q)-r,back=hd-s;
    if(back>-2.&&abs(d)<90.){float n=textureLod(N,vec2(s*.0016,T*.010),0.).r,n2=textureLod(N,vec2(s*.009,d*.010+T*.02),0.).r,w=3.+back*.015*(.5+n),dd=d+(n-.5)*back*.05,fd=1.15*exp(-back/(all*.30))*smoothstep(-2.,6.,back)*exp(-max(0.,hd-all)/all*7.);
      col+=mix(vec3(1.,.96,.90),vec3(.66,.70,.78),smoothstep(0.,all*.2,back))*fd*(.80*exp(-dd*dd/(w*w))*(.6+.7*n2)+.15*exp(-abs(dd)/(w*3.2)));}
    float g=g0-hd/r;rocket(col,f-C0-r*vec2(cos(g),sin(g)),vec2(sin(g),-cos(g)),len,back,d,vec3(.98,.80,.62),1.);}
  o=vec4(done(col*smoothstep(0.,1.,L)),1.);}`,
launch:`void main(){vec2 f=vec2(gl_FragCoord.x,R.y*D-gl_FragCoord.y)/D;vec3 col=sky(f);
  bool wide=A.x-B.x>R.x*.3;
  float hz=wide?R.y-74.:R.y-46.,X0=wide?A.x-B.x-46.:A.x-B.x-(R.x>600.?30.:2.),top=A.y-B.y-(wide?40.:22.);
  float rp=R.x*(wide?2.3:3.2),cx=R.x*.5;vec2 c=vec2(cx,hz+rp);float pd=hz+rp-sqrt(rp*rp-(X0-cx)*(X0-cx));float alt=rp-length(f-c); // below the limb is positive
  // the flight: 0 on the pad, 1 out of frame
  float cy=F>.5?.74:mod(T,17.)/8.2,fl=clamp(cy,0.,1.),hd=fl*fl*(1.25-.25*fl)*1.06,age=max(0.,cy-1.);
  float a=(R.x-X0)*1.06+40.,b=pd-top;vec2 q=vec2((X0+a-f.x)/a,(pd+6.-f.y)/b);const float NN=6.5;vec2 aq=max(q,vec2(1e-4)),qp=pow(aq,vec2(NN));float m=pow(qp.x+qp.y,1./NN),ph=atan(sqrt(qp.y),sqrt(qp.x))/(TAU*.25);
  vec2 gr=pow(aq/m,vec2(NN-1.))/vec2(a,b);float d=(m-1.)/max(length(gr),1e-5);
  float pad=exp(-length((f-vec2(X0,pd))/vec2(260.,120.)))*smoothstep(0.,.10,cy)*exp(-max(0.,cy-.25)*1.6);
  // the planet: a dark limb with a thin sunrise on it
  float air=exp(-max(0.,-alt)/9.)*.50+exp(-max(0.,-alt)/46.)*.16,sun=exp(-pow((f.x-cx)/(R.x*.42),2.));
  if(alt<0.)col+=vec3(1.,.70,.46)*air*(.16+1.15*sun)+vec3(.52,.62,.80)*exp(-max(0.,-alt)/4.)*.16;
  else{float sk=smoothstep(0.,60.,alt);col=vec3(1.,.74,.50)*exp(-alt/5.)*(.2+1.1*sun);
    vec2 g=vec2((f.x-c.x)/(1.+alt*.0016),alt*2.6)/7.,i=floor(g);float town=smoothstep(.50,.72,textureLod(N,i*.021+.3,0.).r);
    col+=vec3(1.,.72,.42)*step(.62,h1(i))*town*(.35+h1(i+4.))*exp(-dot(fract(g)-.5-.6*(vec2(h1(i+2.),h1(i+6.))-.5),fract(g)-.5-.6*(vec2(h1(i+2.),h1(i+6.))-.5))*26.)*1.2*smoothstep(2.,16.,alt)*(1.-sk*.35);
    col+=vec3(1.,.66,.38)*pad*.55*exp(-alt/34.);}
  if(alt<3.&&q.x>-.02){
    // the plan, drawn before anything flies
    float dash=smoothstep(.0,.12,abs(fract((pd-f.y+f.x-X0)/19.)-.5)-.22),ahead=smoothstep(-.004,.01,ph-hd);
    col+=vec3(.95,.86,.76)*.34*exp(-d*d*1.7)*dash*mix(.0,1.,max(ahead,smoothstep(.4,1.,age)))*smoothstep(0.,.03,L*1.05-ph)*smoothstep(1.02,.9,ph);
    // the flight itself: a bright head and a trail that widens and drifts as it cools
    float back=hd-ph;if(back>0.){float n=textureLod(N,vec2(ph*2.2,T*.012),0.).r,n2=textureLod(N,vec2(ph*9.,d*.012+T*.03),0.).r,w=1.5+back*9.*(.55+.9*n)+age*9.;
      float dd=d+(n-.5)*back*16.,fade=exp(-back*.95)*exp(-age*2.2)*1.55;
      col+=mix(vec3(1.,.97,.92),vec3(1.,.70,.42),smoothstep(0.,.55,back))*fade*(exp(-dd*dd/(w*w))*(.95-.35*smoothstep(0.,.4,back))*(.7+.6*n2)+.16*exp(-abs(dd)/(w*3.4)));}
    float hx=hd*TAU*.25;vec2 h=vec2(X0+a-a*pow(max(cos(hx),0.),2./NN),pd+6.-b*pow(sin(hx),2./NN));float hl=length(f-h);
    if(hd<1.05&&cy>.0)col+=vec3(1.,.95,.86)*(1.5*exp(-hl*hl/5.)+.42*exp(-hl/9.)+.09*exp(-hl/46.))*smoothstep(0.,.03,cy);
  }
  col+=vec3(1.,.62,.36)*pad*.42*step(alt,0.);
  if(wide)col*=mix(1.,.55,smoothstep(X0-60.,X0-240.,f.x)*step(alt,0.));
  o=vec4(done(col*(.25+.75*L)),1.);}`,
stars:`void main(){vec2 f=vec2(gl_FragCoord.x,R.y*D-gl_FragCoord.y)/D;vec3 col=sky(f)*.8;vec2 q=f-A;float c=.966,s=.259;q=vec2(c*q.x-s*q.y,s*q.x+c*q.y);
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
    gl.bindAttribLocation(pr,0,'p');gl.linkProgram(pr);const u={};for(const k of 'RABMPTLDFNKQCEZ')u[k]=gl.getUniformLocation(pr,k);return gl.getProgramParameter(pr,gl.LINK_STATUS)?{pr,u}:null};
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
  let pics=0,W=0,H=0,dpr=1,vis=true,raf=0,last=0,L=still?1:0,T=scene==='launch'?0:scene==='voice'?3:20,mx=0,my=0,tx=0,ty=0,P=0,want=0,idle=0;let fly=-1;const FLY=cv.parentElement.offsetWidth>600?10.5:9,N14=14,sat=new Float32Array(N14*4);
  if(scene==='reels'){const im=new Image();im.onload=()=>{gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.activeTexture(gl.TEXTURE0);pics=still?1:.001;if(!raf)draw()};im.src='assets/space-reels.webp?1'}
  const G=[0,0,0,0],set=(p)=>{gl.useProgram(p.pr);gl.uniform2f(p.u.R,W,H);gl.uniform2f(p.u.A,G[0],G[1]);gl.uniform2f(p.u.B,G[2],G[3]);gl.uniform1f(p.u.D,dpr);gl.uniform1f(p.u.T,T);gl.uniform1f(p.u.L,scene==='stars'?L:L*L*(3-2*L));
    gl.uniform1f(p.u.F,scene==='launch'||scene==='reels'?+still:scene==='milky'?.47:scene==='stars'?(W>820?2.55:2.2):0);gl.uniform1i(p.u.N,0);gl.uniform1i(p.u.K,1);gl.uniform1f(p.u.Q,pics);scene==='milky'?gl.uniform2f(p.u.M,fly<0?-1:still?FLY*.60:fly%(FLY+2),FLY):gl.uniform2f(p.u.M,mx,my);gl.uniform1f(p.u.P,P);
    if(scene==='reels'){const X=G[2],Y=G[3],big=W>600,th=X*(big?.17:.158),o=[],
        // inner orbit: six reels, closer and quicker. Outer orbit: eight, slower. near/far = how far below and above the film each one passes
        O=[{n:6,s:big?1.52:1.29,near:Y+th+X*(big?.20:.32),far:Y+th*.62+X*(big?.18:.34),v:.052,p:.2,id:[3,7,5,11,8,1]},{n:8,s:big?1.82:1.55,near:Y+th*3+X*(big?.29:.41),far:Y+th*1.86+X*(big?.27:.43),v:.033,p:.46,id:[15,6,2,13,0,14,12,10]}];
      O.forEach((q,j)=>{for(let k=0;k<q.n;k++){const a=k/q.n*6.28319+q.p+T*q.v,u=Math.sin(a),w=Math.cos(a),m=Math.pow(Math.pow(Math.abs(u),2.2)+Math.pow(Math.abs(w),2.2),1/2.2),c=w/m;o.push([G[0]+u/m*X*q.s,G[1]+(q.near-q.far)/2+c*(q.near+q.far)/2,th*(.81+.19*c),q.id[k]+j*.5,c])}});
      const [a,b]=O;gl.uniform4f(p.u.E,X*a.s,(a.near+a.far)/2,X*b.s,(b.near+b.far)/2);gl.uniform3f(p.u.Z,(a.near-a.far)/2,(b.near-b.far)/2,th);
      o.sort((a,b)=>a[4]-b[4]).forEach((v,k)=>sat.set(v.slice(0,4),k*4));gl.uniform4fv(p.u.C,sat)}};
  const size=()=>{const b=host.getBoundingClientRect(),c=anchor;if(!b.width)return;let x=0,y=0;for(let e=c;e&&e!==host;e=e.offsetParent){x+=e.offsetLeft;y+=e.offsetTop} // offsets ignore the entrance animation
    dpr=Math.min(devicePixelRatio||1,1.5);W=b.width;H=b.height;G[2]=c.offsetWidth/2;G[3]=c.offsetHeight/2;G[0]=x+G[2];G[1]=y+G[3];if(scene==='milky'){const e=host.querySelector('h2');let k=e.offsetHeight/2;for(let n=e;n&&n!==host;n=n.offsetParent)k+=n.offsetTop;G[2]=k}
    const w=Math.round(W*dpr),h=Math.round(H*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}gl.viewport(0,0,w,h);if(!raf)draw()};
  const draw=()=>{gl.disable(gl.BLEND);gl.bindVertexArray(quad);set(bg);gl.drawArrays(gl.TRIANGLES,0,3);
    if(pts){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.bindVertexArray(vao);set(pts);gl.drawArrays(gl.POINTS,0,COUNT)}};
  const LEN={voice:1.8,reels:1.8,launch:1.6,stars:7,milky:1.6}[scene];
  const loop=t=>{const dt=last?Math.min(.05,(t-last)/1000):0;last=t;L=Math.min(1,L+dt/LEN);if(scene!=='launch'||L>.7)T+=dt;if(fly>=0)fly+=dt;if(scene==='voice'){if(want&&performance.now()-idle>(want>1?1100:6000))want=0;const e=1-Math.exp(-dt*9);mx+=(tx-mx)*e;my+=(ty-my)*e;P+=((want?1:0)-P)*(1-Math.exp(-dt*(want?6:2.2)))}
    if(pics&&pics<1)pics=Math.min(1,pics+dt/.9);draw();raf=vis&&!document.hidden?requestAnimationFrame(loop):0};
  const go=()=>{if(vis&&!raf&&!still&&!document.hidden){last=0;raf=requestAnimationFrame(loop)}};
  if(scene==='voice'&&!still){const mv=e=>{const b=host.getBoundingClientRect();tx=e.clientX-b.left;ty=e.clientY-b.top;if(P<.03){mx=tx;my=ty}want=e.pointerType==='touch'?2:1;idle=performance.now();
      // only when the arrow is near the ring; over the headline the two voices carry on
      if(Math.hypot(tx-G[0],ty-G[1])>G[2]*2.35)want=0};host.addEventListener('pointermove',mv,{passive:true});host.addEventListener('pointerdown',mv,{passive:true});host.addEventListener('pointerleave',()=>{want=0})}
  // it takes off each time the section reaches the middle of the screen
  if('rocket' in cv.dataset){if(still)fly=1;else new IntersectionObserver(es=>{fly=es[es.length-1].isIntersecting?0:-1},{rootMargin:'-42% 0px -42% 0px'}).observe(host)}
  new ResizeObserver(size).observe(host);new ResizeObserver(size).observe(anchor);size();cv.classList.add('on');
  new IntersectionObserver(es=>{vis=es[es.length-1].isIntersecting;go()}).observe(host);document.addEventListener('visibilitychange',go);go();
 };
 document.querySelectorAll('canvas.sp').forEach(cv=>{if(cv.dataset.scene!=='milky')return start(cv);
  new IntersectionObserver((es,o)=>{if(es.some(e=>e.isIntersecting)){o.disconnect();start(cv)}},{rootMargin:'500px'}).observe(cv.parentElement)});
})();
