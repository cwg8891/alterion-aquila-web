/* Draco desktop engine — v2 (2026-12-15). Same skeleton as helix.js / orion.js:
 * #pin > #pinner > #stagewrap (a transparent canvas is injected here), plus four .sec blocks each holding one .panel.
 * Beat 1 intro, beat 2 Explore (agents identified), beat 3 Protect (one agent quarantined), beat 4 Comply (agents
 * fall into squads under Draco). Beat = whichever #pin .sec is nearest the viewport centre.
 */
(function(){
var __started=false;
function __visible(){var e=document.getElementById('pin');return !!(e&&e.getClientRects().length)}
function __boot(){ if(__started||!__visible())return; __started=true; __start(); }
function DracoEngine(cv,opts){opts=opts||{};


const O='#D24A2F',OFF='#FFF4EB',EDGE='#3d3d3d',GRID='#1c1c1c',FLOOR='#0f0f0f';
const S=440,M=S/2,CELL=20,T=8;
const DEF={gap:471,plate:1,thick:100,yaw:-38,pitch:44,fov:70,dist:900,ty:0,zoom:1.01,cubes:0,circ:.3,spin:4,spill:1,agN:38,agTop:90,agDepth:520,agSpread:1.3,agSpeed:1,agSize:16,agVis:.55};
const CTRL={
 'g-plate':[['gap','Distance below Draco',0,900,1],['plate','Plate size',.4,2.5,.01]],
 'g-cam':[['pitch','Elevation (− = from below)',-89,89,1],['yaw','Orbit',-180,180,1],['fov','Perspective (0 = flat iso)',0,110,1],['dist','Camera distance',120,4000,10],['ty','Look-at height',-900,400,1],['zoom','Zoom',.2,3,.01],['spin','Rotation speed (°/s)',0,30,.5]],
 'g-ag':[['agN','How many',0,120,1],['agTop','Gap under Draco',0,600,1],['agDepth','Cloud depth',60,1400,10],['agSpread','Spread (× slab width)',.4,4,.05],['agSpeed','Motion speed',0,4,.05],['agSize','Agent size',6,40,1],['agVis','Visibility',0,1,.01]],
 'g-obj':[['thick','Slab thickness',20,240,1],['spill','Seam spill strength',0,2.5,.05],['cubes','Cubes inside (visibility)',0,1,.01],['circ','Circuit strength',0,1,.01]]};
const PRESETS={
 'Above, close':{...DEF},
 'Below, close':{...DEF,pitch:-37},
 'v34 view':{...DEF,gap:120,pitch:32,fov:0,dist:1400,ty:0,zoom:1},
 'Right below Draco':{...DEF,gap:260,pitch:-22,yaw:-38,fov:70,dist:900,ty:-60,zoom:1},
 'Between the layers':{...DEF,gap:420,pitch:-8,yaw:-30,fov:85,dist:620,ty:-150,zoom:1},
 'Looking straight up':{...DEF,gap:320,pitch:-72,yaw:-38,fov:65,dist:950,ty:-40,zoom:1},
 'Low horizon':{...DEF,gap:180,pitch:6,yaw:-38,fov:45,dist:1500,ty:-40,zoom:1}};
let st={...PRESETS['Right below Draco']};
/* ---------- camera ---------- */
const g=cv.getContext('2d');let W=0,H=0,DPR=1;
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const nrm=a=>{const l=Math.hypot(...a)||1;return mul(a,1/l)},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
let C,drag=null;
function camera(){const th=st.yaw*Math.PI/180,ph=st.pitch*Math.PI/180,hT=st.thick;
 const tgt=[0,(false?(hT-st.gap)/2:hT/2)+st.ty,0],D=[Math.cos(ph)*Math.sin(th),Math.sin(ph),Math.cos(ph)*Math.cos(th)];
 const persp=st.fov>0.5,pos=add(tgt,mul(D,persp?st.dist:5000)),f=mul(D,-1),r=nrm(cross(f,[0,1,0])),u=cross(r,f);
 const K=H/1000*st.zoom,focal=persp?(H/2)/Math.tan(st.fov*Math.PI/360)*st.zoom:0;
 C={pos,f,r,u,persp,K,focal}}
/* beat 2: Draco tips forward onto its side (like a UFO banking) and recedes behind the agents */
let XF=false;const D2R=Math.PI/180;
const POSE_ZERO={rx:0,ry:0,rz:0,tx:0,ty:0,tz:0,wy:0},POSE_TILT={rx:78,ry:0,rz:0,tx:0,ty:0,tz:760,wy:-40};
let userPose={rx:-68,ry:-12,rz:0,tx:170,ty:-150,tz:650,wy:0}; /* v46: hand-placed pose, pushed back and right so agent discovery leads */ /* beat 2 pose placed by hand (ry 708 = -12) */
const POSE={...POSE_ZERO};
function rotAx(v,k,th){const c=Math.cos(th),s=Math.sin(th),d=dot(k,v),x=cross(k,v);return[v[0]*c+x[0]*s+k[0]*d*(1-c),v[1]*c+x[1]*s+k[1]*d*(1-c),v[2]*c+x[2]*s+k[2]*d*(1-c)]}
function XN(n){if(!XF)return n;let q=rotAx(n,C.f,POSE.rz*D2R);q=rotAx(q,C.u,POSE.ry*D2R);return rotAx(q,C.r,POSE.rx*D2R)}
function XF_(p){if(!XF)return p;const ctr=[0,st.thick/2,0];let q=add(mul(XN(sub(p,ctr)),DSC),ctr);
 return add(q,add(add(mul(C.r,POSE.tx),mul(C.u,POSE.ty)),add(mul(C.f,POSE.tz),[0,POSE.wy,0])))}
function cam(p){p=XF_(p);const v=sub(p,C.pos);return[dot(v,C.r),dot(v,C.u),dot(v,C.f)]}
const NEAR=8;
function scr(c){const s=C.persp?C.focal/c[2]:C.K;return[W/2+c[0]*s,H/2-c[1]*s]}
function seg(a,b){let A=cam(a),B=cam(b);if(C.persp){if(A[2]<NEAR&&B[2]<NEAR)return null;
  if(A[2]<NEAR){const t=(NEAR-A[2])/(B[2]-A[2]);A=[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,NEAR]}
  if(B[2]<NEAR){const t=(NEAR-B[2])/(A[2]-B[2]);B=[B[0]+(A[0]-B[0])*t,B[1]+(A[1]-B[1])*t,NEAR]}}
 return[scr(A),scr(B)]}
function poly(pts){let P=pts.map(cam);if(C.persp){const o=[];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],ia=a[2]>=NEAR,ib=b[2]>=NEAR;
  if(ia)o.push(a);if(ia!==ib){const t=(NEAR-a[2])/(b[2]-a[2]);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,NEAR])}}P=o}
 return P.map(scr)}
function pathPoly(pts){const q=poly(pts);if(q.length<3)return false;g.beginPath();q.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();return true}
function lines(list,col,w,a,blur){g.save();g.strokeStyle=col;g.lineWidth=w;g.globalAlpha*=a;g.lineCap='round';if(blur)g.filter=`blur(${blur}px)`;g.beginPath();
 list.forEach(([p,q])=>{const s=seg(p,q);if(s){g.moveTo(s[0][0],s[0][1]);g.lineTo(s[1][0],s[1][1])}});g.stroke();g.restore()}
function faceVisible(c,n){c=XF_(c);n=XN(n);return C.persp?dot(n,sub(C.pos,c))>0:dot(n,C.f)<0}
function lit(list,env,o={}){const w=o.w||2,base=o.base??.15,peak=o.peak??.42,core=o.core??1;
 lines(list,O,9,base+(peak-base)*env,3.5);lines(list,O,w,core,0);if(env>0)lines(list,OFF,1,.2*env,0)}

/* ---------- geometry ---------- */
function F(o,a,La,b,Lb,n,fill,seams){return{o,a,La,b,Lb,n,fill,seams,
 pts:[o,add(o,mul(a,La)),add(add(o,mul(a,La)),mul(b,Lb)),add(o,mul(b,Lb))],c:add(o,add(mul(a,La/2),mul(b,Lb/2)))}}
function grid(f,a){const L=[];for(let u=CELL;u<f.La-1;u+=CELL){const p=add(f.o,mul(f.a,u));L.push([p,add(p,mul(f.b,f.Lb))])}
 for(let v=CELL;v<f.Lb-1;v+=CELL){const p=add(f.o,mul(f.b,v));L.push([p,add(p,mul(f.a,f.La))])}lines(L,GRID,1,a)}
function seamLines(f){if(f.seams==2&&typeof b2k!=='undefined'&&b2k>0&&f.n&&f.n[1])return seamGap(f,34*Math.min(1,b2k*1.2));
 return seamLines0(f)}
function seamGap(f,gp){const L=[],c=add(f.o,add(mul(f.a,f.La/2),mul(f.b,f.Lb/2)));
 [[f.b,f.Lb],[f.a,f.La]].forEach(([ax,len])=>{const s0=sub(c,mul(ax,len/2)),s1=add(c,mul(ax,len/2));L.push([s0,sub(c,mul(ax,gp))]);L.push([add(c,mul(ax,gp)),s1])});return L}
function seamLines0(f){const L=[],ha=add(f.o,mul(f.a,f.La/2));L.push([ha,add(ha,mul(f.b,f.Lb))]);
 if(f.seams==2){const hb=add(f.o,mul(f.b,f.Lb/2));L.push([hb,add(hb,mul(f.a,f.La))])}return L}
const X=[1,0,0],Y=[0,1,0],Z=[0,0,1];
function slabFaces(){const h=st.thick;return[
 F([-M,h,-M],X,S,Z,S,Y,'#141414',2),F([-M,0,-M],X,S,Z,S,[0,-1,0],'#0e0e0e',2),
 F([M,0,-M],Z,S,Y,h,X,'#0c0c0c',1),F([-M,0,-M],Z,S,Y,h,[-1,0,0],'#0c0c0c',1),
 F([-M,0,M],X,S,Y,h,Z,'#111111',1),F([-M,0,-M],X,S,Y,h,[0,0,-1],'#111111',1)]}

/* circuits: edge pads -> into the lattice seams (top-face coords, 0..S) */
const RC=[[[0,60],[80,60],[80,120],[M,120]],[[0,300],[60,300],[60,260],[140,260],[140,M]],[[100,0],[100,80],[160,80],[160,M]],[[320,0],[320,60],[M,60]],
 [[S,100],[380,100],[380,160],[300,160],[300,M]],[[S,340],[360,340],[360,280],[M,280]],[[260,S],[260,380],[300,380],[300,M]],[[60,S],[60,360],[160,360],[160,300],[M,300]]];
const plen=pl=>{let L=0;for(let i=1;i<pl.length;i++)L+=Math.hypot(...sub(pl[i],pl[i-1]));return L};
function circ3(i,y,flip){return RC[i].map(([x,z])=>[x-M,y,flip?M-z:z-M])}
const ORDER=[0,4,2,6,1,5,3,7],SPEED=300;
const EV=ORDER.map((ci,n)=>{const ts=(.03+n/8)*T,L=plen(circ3(ci,0)),arr=ts+L/SPEED;return{ci,ts,L,arr,side:n%4}});
const SIDES=[[0,0,-1],[1,0,0],[0,0,1],[-1,0,0]];
function env(t,peaks,rise,fall){let m=0;peaks.forEach(p=>{let d=((t-p)%T+T)%T;if(d<fall)m=Math.max(m,1-d/fall);let d2=((p-t)%T+T)%T;if(d2<rise)m=Math.max(m,1-d2/rise)});return m}
function along(pl,s){let acc=0;for(let i=1;i<pl.length;i++){const l=Math.hypot(...sub(pl[i],pl[i-1]));if(acc+l>=s){return add(pl[i-1],mul(sub(pl[i],pl[i-1]),(s-acc)/l))}acc+=l}return pl[pl.length-1]}
function pulse(pl,head,len,w,a){const L=plen(pl),s0=Math.max(0,head-len),s1=Math.min(L,head);if(s1<=s0)return;
 const pts=[along(pl,s0)];let acc=0;for(let i=1;i<pl.length;i++){acc+=Math.hypot(...sub(pl[i],pl[i-1]));if(acc>s0&&acc<s1)pts.push(pl[i])}pts.push(along(pl,s1));
 const L2=[];for(let i=1;i<pts.length;i++)L2.push([pts[i-1],pts[i]]);
 lines(L2,O,w*4.5,.75*a,5);lines(L2,O,w,a,0);
 const c0=Math.max(s0,s1-len*.35),cp=[along(pl,c0),along(pl,s1)];lines([cp],OFF,w*.6,.9*a,0)}
const tmod=t=>((t%T)+T)%T;
function pulseAt(pl,start,speed,t,len,w,a){const L=plen(pl),dt=tmod(t-start);if(dt*speed>L+len)return;pulse(pl,dt*speed,len,w,a)}

/* cubes inside the slab: the Platform Overview control-plane blocks, scaled to almost fill it */
const BLOCKS=[[8,10,20,80,20],[36,10,56,26,12],[36,52,16,38,17],[56,52,16,38,17],[76,52,16,38,17]];
function cubes(){const a=st.cubes;if(a<=0)return;const h=st.thick,fit=(v)=>-M+S*(.04+.92*v/100);
 BLOCKS.forEach(([x,z,w,d,bh])=>{const x0=fit(x),x1=fit(x+w),z0=fit(z),z1=fit(z+d),y0=h*.06,y1=h*(.06+.86*bh/20);
  const V=[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]];
  [[[4,5,6,7],Y],[[0,1,2,3],[0,-1,0]],[[1,2,6,5],X],[[0,3,7,4],[-1,0,0]],[[3,2,6,7],Z],[[0,1,5,4],[0,0,-1]]].forEach(([ix,n])=>{
   const P=ix.map(i=>V[i]),c=mul(P.reduce(add),1/4);if(!faceVisible(c,n))return;
   g.save();g.globalAlpha=a*.35;g.fillStyle='#767C7E';if(pathPoly(P))g.fill();g.restore();
   lines(ix.map((i,k)=>[V[i],V[ix[(k+1)%4]]]),'#8a8c8e',1,a*.9,0)})})}

/* ---------- agents: Orion's swarm (wireframe tetrahedra #8E8B86, tumbling, wandering loose loops, breathing opacity) ---------- */
const AGC='#8E8B86',TV=[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]].map(v=>mul(v,1/Math.sqrt(3))),TE=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
const AG=[];(function(){let sd=11;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
 for(let i=0;i<1100;i++){const loop=[];for(let k=0;k<5;k++){const a=2*Math.PI*k/5+(r()-.5)*.8;loop.push([Math.cos(a)*(.4+.6*r()),(r()-.5)*2*(.5+.5*r()),Math.sin(a)*(.4+.6*r())])}
  AG.push({u:r()*2-1,v:r(),w:r()*2-1,loop,amp:40+70*r(),dur:16+14*r(),ph:r(),sc:.55+.4*r(),rot:[r()*6.28,r()*6.28,r()*6.28],rs:[(.2+.3*r())*(r()<.5?-1:1),(.15+.25*r())*(r()<.5?-1:1),(.1+.2*r())],op:.6+.4*r(),bd:5+4*r(),bph:r()*6.28})}})();
function cr(p0,p1,p2,p3,t){const t2=t*t,t3=t2*t;return [0,1,2].map(i=>.5*(2*p1[i]+(-p0[i]+p2[i])*t+(2*p0[i]-5*p1[i]+4*p2[i]-p3[i])*t2+(-p0[i]+3*p1[i]-3*p2[i]+p3[i])*t3))}
let agClock=0;
function agentPos(a){const ac=agClock-(a.frz||0),L=a.loop,n=L.length,u=(((ac/a.dur+a.ph)%1)+1)%1*n,i=Math.floor(u),f=u-i;
 const q=cr(L[(i+n-1)%n],L[i],L[(i+1)%n],L[(i+2)%n],f),half=M*st.agSpread;
 return[a.u*half+q[0]*a.amp,-st.agTop-a.v*st.agDepth+q[1]*a.amp*.6,a.w*half+q[2]*a.amp]}
/* ---- beat 2: four cell rectangles; one at a time flares and identifies an agent ---- */
const AGT=['SHADOW AGENT','CONTAINERIZED AGENT','SERVERLESS AGENT','SAAS AGENT','ENDPOINT AGENT'],AGK=['shadow','containers','serverless','saas','endpoints'],QC=[[-1,-1],[1,-1],[1,1],[-1,1]],CAP_P=5;
let b2k=0,b2t=0,capEv=-1,capAi=-1,capHist=[],slabBot=0,cellS=[null,null,null,null];
const eo3=x=>1-Math.pow(1-Math.max(0,Math.min(1,x)),3);
function capPhase(){const ev=Math.floor(b2t/CAP_P),ph=(b2t%CAP_P)/CAP_P;const fl=ph<.1?eo3(ph/.1):ph<.72?1:Math.max(0,1-(ph-.72)/.28);return{ev,q:ev%5,ph,fl}}
function pickAgent(){const n=Math.min(st.agN,AG.length),c=[];for(let i=0;i<n;i++){const z=cam(agentPos(AG[i]));if(z[2]<180)continue;const p=scr(z);
  if(p[0]<80||p[0]>W-80||p[1]<slabBot+40||p[1]>H-200)continue;if(capHist.includes(i))continue;c.push([i,Math.abs(p[0]-W/2)*.6+Math.abs(p[1]-(slabBot+(H-slabBot)*.45))])}
 if(!c.length)return capAi;c.sort((a,b)=>a[1]-b[1]);const pick=c[Math.min(c.length-1,(capEv*7)%Math.min(6,c.length))][0];capHist=[pick,...capHist].slice(0,3);return pick}
function drawCells(fs){if(b2k<=0)return;const top=fs.find(f=>f.n[1]===1)||fs.find(f=>f.n[1]===-1);if(!top)return;const h=top.n[1]===1?st.thick:0,R=34,cp=capPhase();
 {let mx=0;for(const x of[-M,M])for(const y of[0,h===0?st.thick:h])for(const z of[-M,M]){const q=cam([x,y,z]);if(q[2]>NEAR)mx=Math.max(mx,scr(q)[1])}slabBot=mx}
 [[0,0]].forEach(([qx,qz])=>{const cx=0,cz=0,qi=cp.q;{const q=cam([cx,h,cz]);const v=q[2]>NEAR?scr(q):null;cellS=[v,v,v,v]}const P=[[cx-R,h,cz-R],[cx+R,h,cz-R],[cx+R,h,cz+R],[cx-R,h,cz+R]];
  const a=cp.fl,L=P.map((p,k)=>[p,P[(k+1)%4]]);
  g.save();g.globalAlpha=b2k*(.06+.1*a);g.fillStyle=O;if(pathPoly(P))g.fill();g.restore();
  lines(L,O,9,b2k*(.15+.27*a),3.5);lines(L,O,2,b2k,0);if(a>0)lines(L,OFF,1,b2k*.2*a,0)})} /* v45: bright orange square; the lattice lines stop at it */
function drawCapture(){if(b2k<=0||capAi<0)return;const cp=capPhase();const a=b2k*cp.fl;if(a<=0)return;
 const p=agentPos(AG[capAi]),z=cam(p);if(z[2]<NEAR)return;const s=scr(z),sz=st.agSize*AG[capAi].sc*(1+2.5*cp.fl*b2k)*(C.persp?C.focal/z[2]:C.K);
 const r=sz*1.25+6,rr=r*(1+1.6*(1-eo3(cp.ph/.14))),k=Math.max(4,rr*.38);
 const c0=cellS[0];if(c0){const gr=eo3(cp.ph/.16),dx=s[0]-c0[0],dy=s[1]-c0[1],dl=Math.hypot(dx,dy)||1,ex=s[0]-dx/dl*(r+2),ey=s[1]-dy/dl*(r+2);
  const x1=c0[0]+(ex-c0[0])*gr,y1=c0[1]+(ey-c0[1])*gr;g.save();g.globalAlpha=a;g.strokeStyle=O;g.lineCap='butt';
  g.lineWidth=5;g.globalAlpha=a*.25;g.filter='blur(3px)';g.beginPath();g.moveTo(c0[0],c0[1]);g.lineTo(x1,y1);g.stroke();g.filter='none';
  g.globalAlpha=a;g.lineWidth=1.4;g.beginPath();g.moveTo(c0[0],c0[1]);g.lineTo(x1,y1);g.stroke();g.fillStyle=O;g.fillRect(c0[0]-2.5,c0[1]-2.5,5,5);g.restore()}
 g.save();g.globalAlpha=a;g.strokeStyle=O;g.lineWidth=1.3;g.lineCap='butt';g.beginPath();
 [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([sx,sy])=>{const x=s[0]+sx*rr,y=s[1]+sy*rr;g.moveTo(x-sx*k,y);g.lineTo(x,y);g.lineTo(x,y-sy*k)});g.stroke();
 const la=eo3((cp.ph-.1)/.08);if(la>0){/* v48: an identification window flashes in below the agent */
  const INFO=[['Unregistered host','Unregistered, with no owner or rules.'],['Container','Behavior shifts as models change.'],['Cloud function','Cloud-built, often without an owner.'],['Business app','Borrowed access inside your apps.'],['Employee device','On devices, unseen by security.']][cp.q];
  const A2=a*la,rise=(1-la)*6,WW=214,PAD=10,LH=14,MONO="'IBM Plex Mono',ui-monospace,Menlo,monospace";
  g.font='400 10px '+MONO;if('letterSpacing' in g)g.letterSpacing='0.4px';
  const words=INFO[1].split(' '),wrap=[];let ln='';words.forEach(w=>{const tt=ln?ln+' '+w:w;if(g.measureText(tt).width>WW-PAD*2-56){wrap.push(ln);ln=w}else ln=tt});if(ln)wrap.push(ln);
  const rows=[['STATUS','Identified'],['RUNS ON',INFO[0]],['RISK',wrap[0]||'']].concat(wrap.slice(1).map(w=>['',w]));
  const HH=26+rows.length*LH+PAD,below=s[1]+r+16+HH+6<=H,right=s[0]+r+16+WW+6<=W;
  let x0,y0;if(below){x0=Math.max(6,Math.min(W-WW-6,s[0]-WW/2));y0=s[1]+r+16+rise}
  else{x0=right?s[0]+r+16:s[0]-r-16-WW;y0=Math.max(6,Math.min(H-HH-6,s[1]-HH/2))+rise} /* no room below: beside the agent, never over it or the line */
  g.globalAlpha=A2;g.strokeStyle=O;g.lineWidth=1;g.beginPath();if(below){g.moveTo(s[0],s[1]+r+2);g.lineTo(s[0],y0)}else if(right){g.moveTo(s[0]+r+2,s[1]);g.lineTo(x0,s[1])}else{g.moveTo(s[0]-r-2,s[1]);g.lineTo(x0+WW,s[1])}g.stroke(); /* short tick from the brackets */
  g.fillStyle='rgba(8,9,8,.94)';g.fillRect(x0,y0,WW,HH);g.strokeStyle='#3d3d3d';g.strokeRect(x0+.5,y0+.5,WW-1,HH-1);
  g.fillStyle=O;g.fillRect(x0,y0,WW,2); /* lit top edge */
  g.font='500 10px '+MONO;if('letterSpacing' in g)g.letterSpacing='1.2px';g.fillStyle=O;g.fillRect(x0+PAD,y0+11,4,4);g.fillStyle='#EDEEEC';g.fillText(AGT[cp.q],x0+PAD+9,y0+16.5);
  g.fillStyle='#2a2d2a';g.fillRect(x0+PAD,y0+24,WW-PAD*2,1);
  g.font='400 10px '+MONO;if('letterSpacing' in g)g.letterSpacing='0.4px';
  rows.forEach(([k2,v],ri)=>{const yy=y0+38+ri*LH;g.fillStyle='#7C807D';g.fillText(k2,x0+PAD,yy);g.fillStyle=ri===0?O:'#C9CCC8';g.fillText(v,x0+PAD+56,yy)})}
 g.restore()}
const CC=12,CR=10,FSP=28,CGAP=34,FC=CC*3,FR=CR*3,NF=CC*CR*9,FDIST=1150,FYO=-120,ATT=[[0,1,0],[.9428,-1/3,0],[-.4714,-1/3,.8165],[-.4714,-1/3,-.8165]];let fk=0; /* v52: beat 3 parade; v53: 216 agents in 3x3 squads with gaps between them, Draco hovering higher above */
let FB=null;function fBasis(){const fh=nrm([C.f[0],0,C.f[2]]),ra=nrm(add(mul(fh,.62),[0,.78,0]));FB={c:add(C.pos,add(mul(fh,FDIST),[0,FYO,0])),r:C.r,ra}} /* block faces the viewer; rows step back and up like a parade ground seen from above */
function fSlotI(i){const k=Math.floor(i/9),j=i%9,cx=k%CC,cy=Math.floor(k/CC),col=j%3,row=Math.floor(j/3),P=3*FSP+CGAP;
 return add(FB.c,add(mul(FB.r,(cx-(CC-1)/2)*P+(col-1)*FSP),mul(FB.ra,((cy-(2))*P+(row-1)*FSP)*1.05)))}
function fFade(i){const cy=Math.floor(Math.floor(i/9)/CC);return cy<=3?1:Math.max(.05,1-(cy-3)/7)}
function fRow(i){const k=Math.floor(i/9);return Math.floor(k/CC)*3+Math.floor((i%9)/3)}
/* ---- beat 3 (02 Protect): quarantine. The scene freezes; elbowed lines run out of Draco's sides and down to a few agents just below it; one window sums it up ---- */
let q3k=0,q3t=0,qEv=-1,qSet=[],qFl=0,qHist=[];const Q_P=7,QN=4,QGREY='#8a8c8e';
function qPhase(){const ev=Math.floor(q3t/Q_P),ph=(q3t%Q_P)/Q_P;const fl=ph<.06?eo3(ph/.06):ph<.88?1:Math.max(0,1-(ph-.88)/.12);return{ev,ph,fl}}
let SLABPTS=[]; /* Draco's projected face corners, recorded while it is drawn */
function dracoScreen(){const pts=SLABPTS;if(pts.length<3)return null;
 /* convex hull of Draco's silhouette, so the lines leave from its actual left and right edges */
 const P=pts.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]),cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),lo=[],up=[];
 for(const p of P){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}for(const p of P.slice().reverse()){while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)}
 const hull=lo.slice(0,-1).concat(up.slice(0,-1));let top=1e9,bot=-1e9;hull.forEach(p=>{top=Math.min(top,p[1]);bot=Math.max(bot,p[1])});
 const edgeX=(y,dir)=>{let best=null;for(let k=0;k<hull.length;k++){const a=hull[k],b=hull[(k+1)%hull.length];if((a[1]-y)*(b[1]-y)>0||a[1]===b[1])continue;const x=a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1]);if(best===null||(dir<0?x<best:x>best))best=x}return best};
 return{top,bot,edgeX,cx:(P[0][0]+P[P.length-1][0])/2}}
/* the window: large, centered in the open space above Draco */
function qWin(ds){const HH=196,WW=Math.min(380,W-24);return{x0:W/2-WW/2,y0:Math.max(10,ds.top-HH-28),HH,WW}}
function qPick(){const n=Math.min(st.agN,AG.length),ds=dracoScreen();if(!ds)return[];const wn=qWin(ds),c=[];
 const sy=ds.top+(ds.bot-ds.top)*.6,ex=ds.edgeX(sy,-1);if(ex==null)return[];
 for(let i=0;i<n;i++){const z=cam(agentPos(AG[i]));if(z[2]<180)continue;const s=scr(z);
  if(s[0]>ex-50||s[0]<30||s[0]+300>W||s[1]<ds.bot+30||s[1]>H-40)continue; /* down and to the left of Draco, clear of the window */
  c.push([i,Math.abs(s[0]-(ex-110))+Math.abs(s[1]-(ds.bot+80))*.6+(qHist.includes(i)?400:0)])}
 c.sort((a,b)=>a[1]-b[1]);qHist=c.length?[c[0][0]]:[];return qHist.slice()}
function drawQuarantine(){if(q3k<=0||!qSet.length)return;const cp=qPhase(),a=q3k*cp.fl;if(a<=0)return;const ds=dracoScreen();if(!ds)return;
 const ai=qSet[0],z=cam(agentPos(AG[ai]));if(z[2]<NEAR)return;const s=scr(z),r=st.agSize*AG[ai].sc*1.8*(C.persp?C.focal/z[2]:C.K)+5;
 const sy=ds.top+(ds.bot-ds.top)*.6,ex=ds.edgeX(sy,-1);if(ex==null)return;const sx=ex-2,ty=s[1]-r-3;
 const path=[[sx,sy],[s[0],sy],[s[0],ty]];const segs=[Math.abs(sx-s[0]),Math.abs(ty-sy)],L=segs[0]+segs[1]; /* one line: out of Draco's left side, then down onto the agent */
 const grow=eo3((cp.ph-.05)/.2);if(grow>0){let left=L*grow;g.save();g.strokeStyle=O;g.lineCap='butt';g.lineJoin='miter';g.beginPath();g.moveTo(sx,sy);
  for(let i=1;i<path.length&&left>0;i++){const f=Math.min(1,left/segs[i-1]);g.lineTo(path[i-1][0]+(path[i][0]-path[i-1][0])*f,path[i-1][1]+(path[i][1]-path[i-1][1])*f);left-=segs[i-1]}
  g.lineWidth=5;g.globalAlpha=a*.18;g.filter='blur(3px)';g.stroke();g.filter='none';g.globalAlpha=a;g.lineWidth=1.4;g.stroke();g.fillStyle=O;g.fillRect(sx-2.5,sy-2.5,5,5);
  if(grow>=1){const kk=Math.max(4,r*.4);g.lineWidth=1.4;g.beginPath();[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([qx,qy])=>{const x=s[0]+qx*r,y=s[1]+qy*r;g.moveTo(x-qx*kk,y);g.lineTo(x,y);g.lineTo(x,y-qy*kk)});g.stroke()}
  g.restore()}
 const la=eo3((cp.ph-.3)/.08);if(la<=0)return;
 const rows=[['STATUS','Quarantined'],['ACTION','Blocked in real time'],['CONTROL','Built-in guardrail'],['SENT TO','SIEM, SOAR, SOC']];
 const HH=196,x0=s[0]+r+24,WW=Math.max(260,Math.min(380,W-x0-10)),y0=Math.max(10,Math.min(H-HH-10,s[1]-28))+(1-la)*8,PAD=22,MONO="'IBM Plex Mono',ui-monospace,Menlo,monospace";
 g.save();g.globalAlpha=a*la;g.strokeStyle=O;g.lineWidth=1;g.beginPath();g.moveTo(s[0]+r+3,s[1]);g.lineTo(x0,s[1]);g.stroke();g.fillStyle='rgba(8,9,8,.95)';g.fillRect(x0,y0,WW,HH);g.strokeStyle='#3d3d3d';g.lineWidth=1;g.strokeRect(x0+.5,y0+.5,WW-1,HH-1);g.fillStyle=O;g.fillRect(x0,y0,WW,3);
 g.font='500 15px '+MONO;if('letterSpacing' in g)g.letterSpacing='2px';g.fillStyle=O;g.fillRect(x0+PAD,y0+25,7,7);g.fillStyle='#EDEEEC';g.fillText('AGENT QUARANTINED',x0+PAD+16,y0+34);
 g.fillStyle='#2a2d2a';g.fillRect(x0+PAD,y0+52,WW-PAD*2,1);g.font='400 13px '+MONO;if('letterSpacing' in g)g.letterSpacing='0.6px';
 rows.forEach(([k2,v],ri)=>{const yy=y0+82+ri*27;g.fillStyle='#7C807D';g.fillText(k2,x0+PAD,yy);g.fillStyle=ri===0?O:'#C9CCC8';g.fillText(v,x0+PAD+104,yy)});g.restore()}
function drawAgents(){const n0=Math.min(st.agN,AG.length),n=fk>0?Math.max(n0,Math.min(AG.length,NF)):n0;if(!n||st.agVis<=0)return;const rk=eo3((fk-.8)/.2);if(fk>0)fBasis();
 for(let i=0;i<n;i++){const a=AG[i],row=fRow(i),inF=fk>0&&i<NF,ki=inF?ease(Math.max(0,Math.min(1,fk*1.7-row/FR*.7))):0,p0=agentPos(a),p=ki>0?add(mul(p0,1-ki),mul(fSlotI(i),ki)):p0,t=agClock-(a.frz||0),rx=a.rot[0]+t*a.rs[0],ry=a.rot[1]+t*a.rs[1],rz=a.rot[2]+t*a.rs[2],isCap=i===capAi&&b2k>0,cpp=isCap?capPhase():null,fl=isCap?cpp.fl*b2k:0,R=st.agSize*(a.sc+(.8-a.sc)*ki)*(1+2.5*fl)*(qSet.includes(i)?1+.8*qFl:1); /* v47: found agents grow to ~350% */
  const V=TV.map(v=>{let[x,y,z]=v,c=Math.cos(rx),s=Math.sin(rx);[y,z]=[y*c-z*s,y*s+z*c];c=Math.cos(ry);s=Math.sin(ry);[x,z]=[x*c+z*s,-x*s+z*c];c=Math.cos(rz);s=Math.sin(rz);[x,y]=[x*c-y*s,x*s+y*c];return add(p,mul([x,y,z],R))});
  if(rk>0&&inF)for(let q=0;q<4;q++)V[q]=add(mul(V[q],1-rk),mul(add(p,mul(ATT[q],R)),rk));
  let al=st.agVis*a.op*(.78+.22*Math.sin(t*6.28/a.bd+a.bph));if(qFl>0&&qSet.includes(i))al=Math.max(al,.95*qFl);if(ki>0)al+=(st.agVis*.9-al)*ki;if(i>=n0)al*=ki;if(inF)al*=1-(1-fFade(i))*ki;
  if(C.persp){const z=cam(p)[2];al*=Math.max(0,Math.min(1,(z-40)/160))}
  if(fl>0){const kind=AGK[cpp.q],A=Math.max(al,.95*fl),E=TE.map(e=>[V[e[0]],V[e[1]]]);
   const tet=(c,rr,rot,alp,dash)=>{const W2=TV.map(v=>{let[x,y,z]=v,cc=Math.cos(rx+rot),ss=Math.sin(rx+rot);[y,z]=[y*cc-z*ss,y*ss+z*cc];cc=Math.cos(ry+rot);ss=Math.sin(ry+rot);[x,z]=[x*cc+z*ss,-x*ss+z*cc];return add(c,mul([x,y,z],rr))});
     g.save();if(dash)g.setLineDash(dash);lines(TE.map(e=>[W2[e[0]],W2[e[1]]]),AGC,1.2,alp,0);g.restore()};
   if(kind==='saas'){/* app window behind the agent */const c=add(add(p,mul(C.f,R*.7)),mul(C.u,R*.15)),w=R*1.15,h=R*1.05,P=[add(add(c,mul(C.r,-w)),mul(C.u,-h)),add(add(c,mul(C.r,w)),mul(C.u,-h)),add(add(c,mul(C.r,w)),mul(C.u,h)),add(add(c,mul(C.r,-w)),mul(C.u,h))];
     g.save();g.globalAlpha=.92*fl;g.fillStyle='#0C0C0C';if(pathPoly(P))g.fill();g.restore();lines(P.map((q,k)=>[q,P[(k+1)%4]]),AGC,1.1,A*.85,0);
     const tb=add(c,mul(C.u,h*.78));lines([[add(tb,mul(C.r,-w)),add(tb,mul(C.r,w))]],AGC,1.1,A*.85,0)}
   if(kind==='endpoints'){/* device base under the agent */const w=R*.95,y1=p[1]-R*.62,y0=y1-R*.22,B=(y)=>[[p[0]-w,y,p[2]-w],[p[0]+w,y,p[2]-w],[p[0]+w,y,p[2]+w],[p[0]-w,y,p[2]+w]],T=B(y1),U=B(y0);
     g.save();g.globalAlpha=.9*fl;g.fillStyle='#0C0C0C';if(pathPoly(T))g.fill();g.restore();
     lines(T.map((q,k)=>[q,T[(k+1)%4]]).concat(U.map((q,k)=>[q,U[(k+1)%4]]),T.map((q,k)=>[q,U[k]])),AGC,1.1,A*.8,0)}
   if(kind==='serverless'){/* fading copies trailing behind */[[.9,.22],[.45,.45]].forEach(([d,o])=>tet(add(add(p,mul(C.r,-R*d)),mul(C.u,-R*d*.5)),R*.85,0,A*o))}
   if(kind==='shadow'){g.save();g.setLineDash([1.5,3]);lines(E,AGC,1.6,A,0);g.restore()}
   else lines(E,AGC,1.3,A,0);
   if(kind==='containers'){/* a smaller agent nested inside */tet(p,R*.45,.6,A)}
  }else lines(TE.map(e=>[V[e[0]],V[e[1]]]),AGC,1.1,al,0)}}

/* ---------- Seam spill (round 3 keep c1-0): hard-edged stepped bands of light either side of each seam, swelling on each call ---------- */
const SPILL=[[10,.10],[30,.05],[60,.022]],SPILL_PLATE=[[10,.06],[30,.025]];
function spillFace(f,steps,e){if(st.spill<=0)return;const bands=[];
 const along=(axisA)=>{let prev=0;steps.forEach(([hw,op])=>{const a2=Math.min(1,op*st.spill*(1+1.2*e));[-1,1].forEach(sg=>{
  const c=(axisA?f.La:f.Lb)/2,p0=c+sg*prev,p1=c+sg*hw;
  const P=axisA?[add(f.o,mul(f.a,p0)),add(f.o,mul(f.a,p1)),add(add(f.o,mul(f.a,p1)),mul(f.b,f.Lb)),add(add(f.o,mul(f.a,p0)),mul(f.b,f.Lb))]
              :[add(f.o,mul(f.b,p0)),add(f.o,mul(f.b,p1)),add(add(f.o,mul(f.b,p1)),mul(f.a,f.La)),add(add(f.o,mul(f.b,p0)),mul(f.a,f.La))];
  bands.push([P,a2])});prev=hw})};
 along(true);if(f.seams==2)along(false);
 bands.forEach(([P,a])=>{g.save();g.globalAlpha=a;g.fillStyle=O;if(pathPoly(P))g.fill();g.restore()})}

/* ---------- draw ---------- */
function drawSlab(t){XF=true;try{drawSlab0(t)}finally{XF=false}}
function drawSlab0(t){const fs=slabFaces().filter(f=>faceVisible(f.c,f.n)),h=st.thick,peaks=EV.map(e=>e.arr);SLABPTS=[];fs.forEach(f=>f.pts.forEach(p=>{const q=cam(p);if(q[2]>NEAR)SLABPTS.push(scr(q))}));
 const se=env(t,peaks,.24,1.44);fs.forEach(f=>{g.save();g.fillStyle=f.fill;if(pathPoly(f.pts))g.fill();g.restore();grid(f,f.n[1]?.7:.6);spillFace(f,SPILL,se)});
 /* cubes seen through the slab skin */
 g.save();cubes();g.restore();
 const top=fs.find(f=>f.n[1]===1),bot=fs.find(f=>f.n[1]===-1);
 [[top,h,false],[bot,0,true]].forEach(([f,y,flip])=>{if(!f||(flip&&!true))return;const ca=st.circ;
  RC.forEach((_,i)=>{const pl=circ3(i,y,flip),L=[];for(let k=1;k<pl.length;k++)L.push([pl[k-1],pl[k]]);
   lines(L,O,5,.2*ca,3.5);lines(L,O,1.6,.62*ca,0);
   const p=scr(cam(pl[0]));const e=env(t,EV.filter(v=>v.ci===i).map(v=>v.ts),.08,.64);
   g.save();g.globalAlpha=ca*(.7+.3*e);g.fillStyle=O;g.fillRect(p[0]-3,p[1]-3,6,6);g.restore()});
  if(true)EV.forEach(e=>{g.save();g.globalAlpha=ca;pulseAt(circ3(e.ci,y,flip),e.ts,SPEED,t,40,2.4,1);g.restore()})});
 const e=env(t,peaks,.4,1.6);
 fs.forEach(f=>lit(seamLines(f),e));drawCells(fs);
 if(true)EV.forEach(ev=>{const d=SIDES[ev.side],f=fs.find(f=>f.n[0]===d[0]&&f.n[2]===d[2]&&!f.n[1]);if(!f)return;
  pulseAt([[d[0]*M,h,d[2]*M],[d[0]*M,0,d[2]*M]],ev.arr+.08,600,t,30,2.2,1)});
 fs.forEach(f=>lines(f.pts.map((p,i)=>[p,f.pts[(i+1)%4]]),EDGE,1.4,1,0))}
function drawGap(t){const y=-st.gap;SIDES.forEach(d=>{g.save();g.setLineDash([2,5]);lines([[[d[0]*M,0,d[2]*M],[d[0]*M,y,d[2]*M]]],O,1,.18,0);g.restore()});
 if(true)EV.forEach(ev=>{const d=SIDES[ev.side],h=st.thick;
  pulseAt([[d[0]*M,0,d[2]*M],[d[0]*M,y,d[2]*M]],ev.arr+.08+h/600,700,t,30,1.8,1)})}
function drawPlate(t){const PM=M*st.plate,y=-st.gap,n=C.persp?(C.pos[1]>y?Y:[0,-1,0]):(C.f[1]<0?Y:[0,-1,0]);
 const f=F([-PM,y,-PM],X,2*PM,Z,2*PM,n,FLOOR,2);
 g.save();g.fillStyle=FLOOR;if(pathPoly(f.pts))g.fill();g.restore();grid(f,.55);
 const pk=EV.map(e=>e.arr+.08+st.thick/600+st.gap/700);spillFace(f,SPILL_PLATE,env(t,pk,.24,1.44));
 lit(seamLines(f),env(t,pk,.3,1.4),{w:1.6,base:.08,peak:.3,core:.55});
 if(true)EV.forEach((ev,i)=>{const d=SIDES[ev.side],r=Math.min(M,PM);
  pulseAt([[d[0]*r,y,d[2]*r],[0,y,0]],pk[i],520,t,36,1.8,1)});
 lines(f.pts.map((p,i)=>[p,f.pts[(i+1)%4]]),EDGE,1.2,.8,0)}

/* ---- story camera: beat 1 = "Right below Draco"; later beats ease to the v34 near-iso view ---- */
const CAMS=[{pitch:32,fov:10,fac:1.0,ty:(opts.introTy!=null?opts.introTy:280)},{pitch:-22,fov:70,fac:1.26,ty:-60}]; /* v36: beat 1 = near-iso from above, agents below; beat 2 (and on, for now) = right below Draco */
let oyA=null,rawTop=null,camK=0,camGoal=0,spinYaw=-38,editing=false,pdrag=null,curStep=0;
const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
/* beat 2: pdrag Draco yourself */
const bar=null,out=null;
let pose3={rx:56,ry:0,rz:0,tx:0,ty:0,tz:270,wy:40,s:0.86},DSC=1;
function showPose(){}
function frame(now){if(opts.active&&!opts.active()){frame.last=now;requestAnimationFrame(frame);return}const d=Math.min(2,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;if(!w||!h){requestAnimationFrame(frame);return}
 if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}
 W=w;H=h;g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,W,H);const dt=Math.min(.1,(now-(frame.last||now))/1000);frame.last=now;
 const on=opts.beat();camGoal=on<=0?0:1;
 camK+=(camGoal-camK)*Math.min(1,dt*1.6);const e=ease(Math.max(0,Math.min(1,camK)));
 const A=CAMS[0],B=CAMS[1],L=(k)=>A[k]+(B[k]-A[k])*e;
 editing=false;if(bar)bar.hidden=!editing;cv.style.cursor=editing?(pdrag?'grabbing':'grab'):'';cv.style.touchAction=editing?'none':'';
 const goal=on<=0?POSE_ZERO:on===1?userPose:pose3, /* beat 3 shares beat 4's Draco pose */kk=pdrag?1:Math.min(1,dt*2.2);for(const k in POSE)POSE[k]+=(goal[k]-POSE[k])*kk;DSC+=((on===2||on===3?(pose3.s||1.5):1)-DSC)*kk;
 spinYaw=((spinYaw+st.spin*dt*(1-q3k)+540)%360)-180; /* beat 3: Draco stops turning */
 st.yaw=spinYaw;st.pitch=L('pitch');st.fov=L('fov');st.ty=L('ty');st.dist=500/Math.tan(st.fov*Math.PI/360)*L('fac');st.zoom=opts.zoom?opts.zoom(W,H):Math.min(innerHeight-140,680)/H;
 b2k+=((on===1?1:0)-b2k)*Math.min(1,dt*2);if(on===1){b2t+=dt}else{b2t=0;capEv=-1;capHist=[]}
 q3k+=((on===2?1:0)-q3k)*Math.min(1,dt*2);if(on===2){if(q3k>.95)q3t+=dt}else{q3t=0;qEv=-1;qHist=[];if(q3k<.01)qSet=[]}qFl=q3k*qPhase().fl;/* the whole scene freezes on beat 3 (agClock below) */ /* beat 3: the quarantined agent holds still */
 if(capAi>=0&&b2k>0&&capPhase().fl>0)AG[capAi].frz=(AG[capAi].frz||0)+dt*st.agSpeed; /* v49: the agent being looked at holds still */
 fk=Math.max(0,Math.min(1,fk+dt*(on===3?.45:-.9)));agClock+=dt*st.agSpeed*(1-q3k);camera(); /* beat 3: every agent freezes */if(opts.anchor){const ay=opts.anchor();if(ay!=null&&rawTop!=null){const tg=ay-rawTop;oyA=oyA==null?tg:oyA+(tg-oyA)*Math.min(1,dt*6)}if(oyA!=null)g.setTransform(d,0,0,d,0,oyA*(1-e)*d)}const t=(now/1000)%T;
 const camAbove=C.persp?C.pos[1]>0:C.f[1]<0;
 if((camAbove&&on<1&&POSE.tz<200)||on===3){drawAgents();drawSlab(t)}else{drawSlab(t);if(b2k>0){const ev=capPhase().ev;if(ev!==capEv){capEv=ev;capAi=pickAgent()}}if(q3k>.95){const ev=qPhase().ev;if(ev!==qEv){qEv=ev;qSet=qPick()}} /* pick once Draco has settled */drawAgents();drawCapture();drawQuarantine()} /* beats 2+: agents always in front */rawTop=SLABPTS.length?Math.min.apply(null,SLABPTS.map(p=>p[1])):null;
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
return {};
}
function __start(){
document.documentElement.classList.add('js-anim');
try{if(document.fonts&&document.fonts.load){document.fonts.load("500 10px 'IBM Plex Mono'");}}catch(e){}
// ---- copy driver (Helix's): panels scroll at 0.6x and fade in at the centre line; graphic fades as #cta arrives
var sections=[].slice.call(document.querySelectorAll('#pin .sec'));
var panels=sections.map(function(s){return s.querySelector('.panel')});
var pinner=document.getElementById('pinner'), cta=document.getElementById('cta');
// short windows: fit each panel below the fixed nav and spread panels so neighbours never overlap (orion.js)
var navEl=document.querySelector('.nav_bar'), L={R:0.6,s:[],dy:[],nh:0,crowd:false};
function layout(){
 var vh=innerHeight, nr=navEl?navEl.getBoundingClientRect():null;
 var nh=(nr&&nr.bottom>0&&nr.bottom<160)?nr.bottom:0, room=vh-nh-40, need=0;
 L.nh=nh;
 panels.forEach(function(pn,i){
  if(!pn){L.s[i]=1;L.dy[i]=0;return;}
  var h=pn.offsetHeight, sc=Math.min(1,room/h), hs=h*sc;
  L.s[i]=sc;
  L.dy[i]=Math.max(0,(nh+20)-(vh/2-hs/2));
  need=Math.max(need,hs+56);
 });
 L.R=Math.min(1,Math.max(0.6,need/vh));
 // crowded: two panels can't both fit below the nav during a handoff, so the outgoing one must be
 // mostly faded before it reaches the nav (false on tall windows, which keep Helix's fade as is)
 L.crowd=nh>0&&2*(need-56)>vh-nh;
}
function onScroll(){
 var ctaP=0;
 if(cta){var cr=cta.getBoundingClientRect();ctaP=Math.min(1,Math.max(0,(innerHeight*0.85-cr.top)/(innerHeight*0.55)));}
 if(pinner)pinner.style.opacity=1-ctaP;
 var vh=innerHeight,R=L.R;
 panels.forEach(function(pn,i){
  if(!pn)return;
  var o=sections[i].getBoundingClientRect().top, eff=o*R, s=L.s[i]||1;
  pn.style.transformOrigin='0 50%';
  pn.style.transform='translateY(-50%) translateY('+(eff-o+(L.dy[i]||0)).toFixed(1)+'px)'+(s<1?' scale('+s.toFixed(3)+')':'');
  var dn=Math.min(1,Math.abs(eff)/(vh*0.5));
  var op=Math.max(0,1-Math.pow(dn,1.5));
  if(L.crowd&&op>0){var tp=pn.getBoundingClientRect().top;op*=Math.min(1,Math.max(0,.5+(tp-L.nh)/40));}
  pn.style.opacity=(op*(1-ctaP)).toFixed(3);
 });
}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',function(){layout();onScroll();});layout();onScroll();
// ---- beat: the .sec nearest the viewport centre (0-3)
var beat=0;
function pickBeat(){var best=0,bd=1e9,vc=innerHeight*0.5;
 sections.forEach(function(sec,i){var r=sec.getBoundingClientRect();var c=r.top+r.height/2;var d=Math.abs(c-vc);if(d<bd){bd=d;best=i}});
 beat=Math.min(best,3);}
addEventListener('scroll',pickBeat,{passive:true});pickBeat();
// ---- scene: a transparent canvas filling #stagewrap
var wrap=document.getElementById('stagewrap'); if(!wrap) return;
[].slice.call(wrap.querySelectorAll('.anim-ph')).forEach(function(n){n.style.display='none'});
var cv=wrap.querySelector('canvas#stage')||document.createElement('canvas');
cv.classList.add('draco-stage');cv.setAttribute('role','img');
cv.setAttribute('aria-label','Draco, the control plane: it finds every agent below it, quarantines a rogue one, and brings the rest into governed formation');
if(!cv.parentNode)wrap.appendChild(cv);
DracoEngine(cv,{beat:function(){return beat},anchor:function(){
 var p=panels[0]&&panels[0].querySelector('p'); if(!p)return null;
 var pr=p.getBoundingClientRect(), cr=cv.getBoundingClientRect(); if(!pr.height)return null;
 var nb=navEl?navEl.getBoundingClientRect().bottom:0; nb=(nb>0&&nb<160)?nb:0;
 return Math.max((pr.top+pr.bottom)/2-cr.top, nb-cr.top+12, 8);},active:function(){var r=wrap.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight}});
layout();onScroll();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){layout();onScroll();});
}
function __ready(fn){document.readyState==='loading'?document.addEventListener('DOMContentLoaded',fn):fn()}
__ready(__boot);
var __t=null;
addEventListener('resize',function(){if(__started)return;clearTimeout(__t);__t=setTimeout(__boot,200)},{passive:true});
})();
