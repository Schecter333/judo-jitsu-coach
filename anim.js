/* Judo-Jitsu Coach 3D guide engine: two IK mannequins (tori = blue gi, uke = white gi),
   software-projected onto a 2D canvas, with keyframes, footprints, arrows and pointer labels.
   Coordinates: metres, y up. A figure with yaw 0 faces +z; its right side is -x. */
(function(){
const D=Math.PI/180;
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],sc=(a,s)=>[a[0]*s,a[1]*s,a[2]*s];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],len=a=>Math.hypot(a[0],a[1],a[2]);
const nrm=a=>{const l=len(a)||1;return[a[0]/l,a[1]/l,a[2]/l]};
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const lerp=(a,b,u)=>a+(b-a)*u,lv=(a,b,u)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u),lerp(a[2],b[2],u)];
const rotY=(v,y)=>{const c=Math.cos(y),s=Math.sin(y);return[v[0]*c+v[2]*s,v[1],-v[0]*s+v[2]*c]};
const ease=u=>u<0?0:u>1?1:u*u*(3-2*u);
function basis(yaw,pitch,roll){let F=[0,0,1],U=[0,1,0],R=[-1,0,0];const p=pitch*D,r=roll*D;
 let U1=add(sc(U,Math.cos(p)),sc(F,Math.sin(p))),F1=sub(sc(F,Math.cos(p)),sc(U,Math.sin(p)));
 let U2=add(sc(U1,Math.cos(r)),sc(R,Math.sin(r))),R2=sub(sc(R,Math.cos(r)),sc(U1,Math.sin(r)));
 return{F:rotY(F1,yaw*D),U:rotY(U2,yaw*D),R:rotY(R2,yaw*D)}}
const qMul=(a,b)=>[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]];
const qAx=(v,a)=>{const h=a*D/2,s=Math.sin(h);return[v[0]*s,v[1]*s,v[2]*s,Math.cos(h)]};
const qE=(y,p,r)=>qMul(qMul(qAx([0,1,0],y),qAx([1,0,0],p)),qAx([0,0,1],r));
const qRot=(q,v)=>{const u=[q[0],q[1],q[2]],t=sc(cross(u,v),2);return add(add(v,sc(t,q[3])),cross(u,t))};
const basisQ=q=>({F:qRot(q,[0,0,1]),U:qRot(q,[0,1,0]),R:qRot(q,[-1,0,0])});
function ik(A,T,l1,l2,pole,mn){let d=sub(T,A),dist=len(d);const mx=l1+l2-0.002;if(dist>mx)dist=mx;const lo=mn||0.06;if(dist<lo)dist=lo;
 const u=nrm(d);let v=sub(pole,sc(u,dot(pole,u)));if(len(v)<1e-4)v=cross(u,[0,1,0]);if(len(v)<1e-4)v=[1,0,0];v=nrm(v);
 const ca=(l1*l1+dist*dist-l2*l2)/(2*l1*dist),sa=Math.sqrt(Math.max(0,1-ca*ca));
 return[add(A,add(sc(u,l1*ca),sc(v,l1*sa))),add(A,sc(u,dist))]}
const L={th:.46,sh:.45,ua:.29,fa:.27,sp:.5};
const BASE={p:[0,.93,0],r:[0,0,0],ln:4,sd:0,tw:0,hd:0,fl:{l:[-.14,-.86,.02]},fr:{l:[.14,-.86,.02]},hl:{c:[-.24,-.5,.12]},hr:{c:[.24,-.5,.12]},kp:[0,0,1],fy:null};

function torso(P){const b=P.q?basisQ(P.q):basis(P.r[0],P.r[1],P.r[2]),p=P.p;
 const tw=P.tw*D,ln=P.ln*D,sd=P.sd*D;
 const R1=add(sc(b.R,Math.cos(tw)),sc(b.F,-Math.sin(tw))),F1=add(sc(b.F,Math.cos(tw)),sc(b.R,Math.sin(tw)));
 let Uc=add(sc(b.U,Math.cos(ln)),sc(F1,Math.sin(ln))),Fc=sub(sc(F1,Math.cos(ln)),sc(b.U,Math.sin(ln)));
 const Uc2=add(sc(Uc,Math.cos(sd)),sc(R1,Math.sin(sd))),Rc=sub(sc(R1,Math.cos(sd)),sc(Uc,Math.sin(sd)));
 const C=add(p,sc(Uc2,L.sp));const hn=P.hd*D;const Uh=add(sc(Uc2,Math.cos(hn)),sc(Fc,Math.sin(hn)));
 const N=add(C,sc(Uc2,.07)),H=add(N,sc(Uh,.15));
 return{b,P:p,c:{U:Uc2,F:Fc,R:Rc},C,N,H,Uh,Fh:sub(sc(Fc,Math.cos(hn)),sc(Uc2,Math.sin(hn))),
  hipR:add(p,add(sc(b.R,.1),sc(b.U,-.04))),hipL:add(p,add(sc(b.R,-.1),sc(b.U,-.04))),
  shR:add(C,sc(Rc,.19)),shL:add(C,sc(Rc,-.19))}}

function landmark(S,name){const t=S.t,c=t.c,b=t.b;const ch=(r,u,f)=>add(t.C,add(add(sc(c.R,r),sc(c.U,u)),sc(c.F,f)));
 const pl=(r,u,f)=>add(t.P,add(add(sc(b.R,r),sc(b.U,u)),sc(b.F,f)));
 switch(name){
 case"sleeveR":return S.eR?lv(S.eR,S.wR,.3):ch(.26,-.3,.05);case"sleeveL":return S.eL?lv(S.eL,S.wL,.3):ch(-.26,-.3,.05);
 case"cuffR":return S.wR?lv(S.eR,S.wR,.8):ch(.25,-.5,.1);case"cuffL":return S.wL?lv(S.eL,S.wL,.8):ch(-.25,-.5,.1);
 case"lapelR":return ch(.09,-.13,.13);case"lapelL":return ch(-.09,-.13,.13);
 case"collar":return ch(0,.05,-.1);case"collarR":return ch(.07,.04,-.07);case"collarL":return ch(-.07,.04,-.07);
 case"chest":return ch(0,-.15,.12);case"back":return ch(0,-.15,-.14);case"belly":return pl(0,.1,.15);
 case"belt":return pl(0,.04,.15);case"beltBack":return pl(0,.06,-.15);case"beltR":return pl(.15,.05,.06);case"beltL":return pl(-.15,.05,.06);
 case"waistR":return pl(.17,.1,0);case"waistL":return pl(-.17,.1,0);
 case"frontR":return ch(.2,.02,.28);case"frontL":return ch(-.2,.02,.28);case"armpitR":return ch(.17,-.12,0);case"armpitL":return ch(-.17,-.12,0);
 case"shoulderR":return t.shR;case"shoulderL":return t.shL;case"neck":return t.N;case"head":return t.H;
 case"headBack":return add(t.H,sc(t.Fh,-.13));case"neckBack":return add(t.N,sc(c.F,-.09));case"neckR":return add(t.N,sc(c.R,.08));case"neckL":return add(t.N,sc(c.R,-.08));
 case"pelvis":return t.P;case"hipR":return t.hipR;case"hipL":return t.hipL;
 case"kneeR":return S.kR;case"kneeL":return S.kL;case"ankleR":return S.aR;case"ankleL":return S.aL;
 case"thighR":return lv(S.t.hipR,S.kR,.55);case"thighL":return lv(S.t.hipL,S.kL,.55);
 case"innerThighL":return add(lv(S.t.hipL,S.kL,.5),sc(b.R,.05));case"innerThighR":return add(lv(S.t.hipR,S.kR,.5),sc(b.R,-.05));
 case"shinR":return lv(S.kR,S.aR,.5);case"shinL":return lv(S.kL,S.aL,.5);
 case"handR":return S.wR;case"handL":return S.wL;case"elbowR":return S.eR;case"elbowL":return S.eL;
 case"footR":return S.toeR;case"footL":return S.toeL;
 }return t.P}

function resolve(spec,S,figs,fallback){
 if(!spec)return fallback;
 if(Array.isArray(spec))return spec;
 if(spec.w)return spec.w;
 if(spec.l){const b=S.t.b,v=spec.l;return add(S.t.P,add(add(sc(b.R,v[0]),sc(b.U,v[1])),sc(b.F,v[2])))}
 if(spec.c){const c=S.t.c,v=spec.c;return add(S.t.C,add(add(sc(c.R,v[0]),sc(c.U,v[1])),sc(c.F,v[2])))}
 const s=typeof spec==="string"?spec:spec.m,[f,n]=s.split(".");const o=figs[f];let p=o?landmark(o,n):fallback;if(!p)p=fallback;
 return spec.o?add(p,spec.o):p}


/* ---- anatomy: which way a knee or elbow can point ----
 knee: points the way the front of the thigh faces (hip flexion swings it from forward to up to back);
 elbow: points opposite the front of the upper arm. Hip rotation allows about ±40°, shoulder rotation about ±80°. */
const LIM_LEG=40*Math.PI/180,LIM_ARM=80*Math.PI/180,MIN_LEG=.25,MIN_ARM=.18;
function anatN(F,U,d,isArm){const th=Math.atan2(dot(d,F),-dot(d,U));let n=add(sc(F,Math.cos(th)),sc(U,Math.sin(th)));if(isArm)n=sc(n,-1);
 n=sub(n,sc(d,dot(n,d)));if(len(n)<1e-3){n=sub(isArm?sc(F,-1):F,sc(d,dot(F,d)));if(len(n)<1e-3)n=cross(d,[0,1,0])}return nrm(n)}
function sgnAng(a,b,ax){return Math.atan2(dot(cross(a,b),ax),dot(a,b))}
function clampPole(pole,n,d,lim){let v=sub(pole,sc(d,dot(pole,d)));if(len(v)<1e-4)return n;v=nrm(v);let a=sgnAng(n,v,d);a=Math.max(-lim,Math.min(lim,a));return rotAxis(n,d,a)}
function legs(S,P,figs){const t=S.t,b=t.b;
 const kp=add(add(sc(b.R,P.kp[0]),sc(b.U,P.kp[1])),sc(b.F,P.kp[2]));
 for(const side of["L","R"]){const hip=side==="L"?t.hipL:t.hipR;const T=resolve(side==="L"?P.fl:P.fr,S,figs,add(hip,[0,-.85,0]));
  const out=sc(b.R,side==="L"?-.25:.25);const dd=nrm(sub(T,hip)),nn=anatN(b.F,b.U,dd,false);const[K,A]=ik(hip,T,L.th,L.sh,clampPole(add(kp,out),nn,dd,LIM_LEG),MIN_LEG);S["k"+side]=K;S["a"+side]=A;
  let fd;const fy=side==="L"?P.fyl:P.fyr;if(fy!=null)fd=rotY([0,0,1],fy*D);else{fd=[b.F[0],0,b.F[2]];if(len(fd)<.2)fd=[-b.U[0],0,-b.U[2]];if(len(fd)<.2)fd=[0,0,1];fd=nrm(fd)}
  const lift=A[1]>.16;S["toe"+side]=add(A,lift?sc(nrm(add(fd,sc(sub(K,A),-.3))),.17):[fd[0]*.17,-.05,fd[2]*.17])}}
function arms(S,P,figs){const t=S.t,c=t.c;
 for(const side of["L","R"]){const sh=side==="L"?t.shL:t.shR,sg=side==="L"?-1:1;
  const T=resolve(side==="L"?P.hl:P.hr,S,figs,add(sh,sc(c.U,-.5)));
  const ep=P["ep"+side]?add(add(sc(c.R,P["ep"+side][0]),sc(c.U,P["ep"+side][1])),sc(c.F,P["ep"+side][2])):add(add(sc(c.U,-1),sc(c.R,sg*.7)),sc(c.F,-.35));
  const dd=nrm(sub(T,sh)),nn=anatN(c.F,c.U,dd,true);const[E,W]=ik(sh,T,L.ua,L.fa,clampPole(ep,nn,dd,LIM_ARM),MIN_ARM);S["e"+side]=E;S["w"+side]=W}}


/* ---- collision ---- */
function cpSeg(p,a,b){const ab=sub(b,a),d=dot(ab,ab)||1e-9;let t=dot(sub(p,a),ab)/d;t=t<0?0:t>1?1:t;return add(a,sc(ab,t))}
function rotAxis(v,k,th){const c=Math.cos(th),s=Math.sin(th);return add(add(sc(v,c),sc(cross(k,v),s)),sc(k,dot(k,v)*(1-c)))}
function bodyCaps(S){const t=S.t,R=t.c.R,lo=lv(t.P,t.C,.45);return[{a:t.P,b:lv(t.P,t.C,.95),r:.15},{a:add(lo,sc(R,.065)),b:add(t.C,sc(R,.085)),r:.125},{a:add(lo,sc(R,-.065)),b:add(t.C,sc(R,-.085)),r:.125},{a:t.hipL,b:t.hipR,r:.13},{a:t.H,b:t.H,r:.115}]}
function limbCaps(S){return[{a:S.t.hipL,b:S.kL,r:.075},{a:S.kL,b:S.aL,r:.06},{a:S.t.hipR,b:S.kR,r:.075},{a:S.kR,b:S.aR,r:.06}]}
function moveTorso(t,v){for(const k of["P","C","N","H","hipR","hipL","shR","shL"])t[k]=add(t[k],v)}
function segDist(a1,b1,a2,b2){let best=1e9,pa=a1,pb=a2;for(let i=0;i<=6;i++){const p=lv(a1,b1,i/6),q=cpSeg(p,a2,b2),d=len(sub(p,q));if(d<best){best=d;pa=p;pb=q}}
 for(let i=0;i<=6;i++){const q=lv(a2,b2,i/6),p=cpSeg(q,a1,b1),d=len(sub(p,q));if(d<best){best=d;pa=p;pb=q}}return{d:best,pa,pb}}
function separate(figs){const ks=Object.keys(figs);if(ks.length<2)return;const A=figs.tori,B=figs.uke;
 for(let it=0;it<6;it++){let moved=false;
  for(const ca of bodyCaps(A))for(const cb of bodyCaps(B)){const r=segDist(ca.a,ca.b,cb.a,cb.b),need=ca.r+cb.r-.015;
   if(r.d<need){let dir=sub(r.pb,r.pa);dir=len(dir)<1e-5?[0,1,0]:nrm(dir);const def=need-r.d;
    const dy=A.t.P[1]-B.t.P[1];
    if(Math.abs(dy)>.12){if(dy>0)moveTorso(A.t,sc(dir,-def));else moveTorso(B.t,sc(dir,def))}
    else{moveTorso(B.t,sc(dir,def*.6));moveTorso(A.t,sc(dir,-def*.4))}moved=true}}
  if(!moved)break}}
function obstacles(figs,k,isArm,side){const out=[];for(const o in figs){const O=figs[o];if(o!==k){out.push(...bodyCaps(O));if(O.kL)out.push(...limbCaps(O));if(O.eL)out.push({a:O.t.shL,b:O.eL,r:.05},{a:O.eL,b:O.wL,r:.042},{a:O.t.shR,b:O.eR,r:.05},{a:O.eR,b:O.wR,r:.042})}else{const bc=bodyCaps(O);
  if(isArm){out.push(...bc.slice(0,3));if(O.kL)out.push(...limbCaps(O))}
  else{out.push(bc[1],bc[2],bc[4]);if(O.kL){const os=side==="L"?"R":"L";out.push({a:O.t["hip"+os],b:O["k"+os],r:.07},{a:O["k"+os],b:O["a"+os],r:.055})}
   if(O.eL)out.push({a:O.t.shL,b:O.eL,r:.05},{a:O.eL,b:O.wL,r:.045},{a:O.t.shR,b:O.eR,r:.05},{a:O.eR,b:O.wR,r:.045})}}}return out}
function penetration(root,M,E,rl,obs){let p=0;const pts=[lv(root,M,.6),M,lv(M,E,.5)];
 for(const q of pts){if(q[1]<rl)p+=(rl-q[1])*2;for(const c of obs){const d=len(sub(q,cpSeg(q,c.a,c.b))),need=c.r+rl*.85;if(d<need)p+=need-d}}return p}
function fixLimb(S,k,side,isArm,figs,prevM){const t=S.t;const root=isArm?(side==="L"?t.shL:t.shR):(side==="L"?t.hipL:t.hipR);
 const mk=isArm?"e"+side:"k"+side,ek=isArm?"w"+side:"a"+side;let M=S[mk],E=S[ek];if(!M||!E)return;
 const l1=isArm?L.ua:L.th,l2=isArm?L.fa:L.sh,rl=isArm?.055:.07;const obs=obstacles(figs,k,isArm,side);
 // push the end point out of other bodies (contact, not penetration)
 for(const c of obs){const q=cpSeg(E,c.a,c.b),d=len(sub(E,q));if(d<c.r*.92&&c.r>.1){const n=d<1e-5?[0,1,0]:nrm(sub(E,q));E=add(q,sc(n,c.r*.95))}}
 if(!isArm&&E[1]<.07)E=[E[0],.07,E[2]];
 let base=penetration(root,M,E,rl,obs);
 const ax=nrm(sub(E,root));const fr=isArm?t.c:t.b,lim=isArm?LIM_ARM:LIM_LEG,mn=isArm?MIN_ARM:MIN_LEG,nn=anatN(fr.F,fr.U,ax,isArm);
 const pole0=clampPole(sub(M,root),nn,ax,lim);
 let best={M,E,p:base,cost:base};
 {const r=ik(root,E,l1,l2,pole0,mn);best={M:r[0],E:r[1],p:penetration(root,r[0],r[1],rl,obs)};best.cost=best.p+(prevM?len(sub(r[0],prevM))*.35:0)}
 if(best.p>.004){const a0=sgnAng(nn,nrm(sub(pole0,sc(ax,dot(pole0,ax)))),ax);
  for(let i=-8;i<=8;i++){const a=i/8*lim;if(Math.abs(a-a0)<1e-3)continue;const pole=rotAxis(nn,ax,a);const[M2,E2]=ik(root,E,l1,l2,pole,mn);
   const p=penetration(root,M2,E2,rl,obs),cost=p+Math.abs(a-a0)*.02+(prevM?len(sub(M2,prevM))*.35:0);if(cost<best.cost)best={M:M2,E:E2,p,cost}}}
 // a limb can't pass through a body: slide the hand or foot out until the whole limb clears
 if(best.p>.004){let Mx=best.M,Ex=best.E;
  for(let it=0;it<6;it++){let push=[0,0,0],hit=false;
   for(const[q,wgt,rq]of[[lv(root,Mx,.6),.5,rl],[Mx,.8,rl],[lv(Mx,Ex,.5),1,rl*.9],[Ex,1,rl*.8]])for(const c of obs){const cp=cpSeg(q,c.a,c.b),dv=sub(q,cp),d=len(dv),need=c.r+rq*.85;
    if(d<need){hit=true;const nv=d<1e-5?[0,1,0]:sc(dv,1/d);push=add(push,sc(nv,(need-d)*wgt))}}
   if(!hit)break;Ex=add(Ex,push);if(!isArm&&Ex[1]<.07)Ex=[Ex[0],.07,Ex[2]];const ax2=nrm(sub(Ex,root)),n2=anatN(fr.F,fr.U,ax2,isArm),r=ik(root,Ex,l1,l2,clampPole(sub(Mx,root),n2,ax2,lim),mn);Mx=r[0];Ex=r[1]}
  best.M=Mx;best.E=Ex}
 const dE=sub(best.E,S[ek]);S[mk]=best.M;S[ek]=best.E;if(!isArm){const tk="toe"+side;if(S[tk])S[tk]=add(S[tk],dE)}}
function grounded(S){const t=S.t;let lo=Math.min(t.P[1]-.12,t.C[1]-.14,t.H[1]-.105,t.shL[1]-.07,t.shR[1]-.07);
 for(const[k,r]of[["kL",.055],["kR",.055],["eL",.045],["eR",.045]])if(S[k])lo=Math.min(lo,S[k][1]-r);if(lo<0)moveAll(S,[0,-lo,0]);
 for(const[k,r]of[["wL",.03],["wR",.03],["aL",.06],["aR",.06],["toeL",.012],["toeR",.012]])if(S[k]&&S[k][1]<r)S[k]=[S[k][0],r,S[k][2]]}
function moveAll(S,v){moveTorso(S.t,v);for(const k of["kL","kR","aL","aR","eL","eR","wL","wR","toeL","toeR"])if(S[k])S[k]=add(S[k],v)}
function solveFrame(poses,prev){const figs={};
 for(const k in poses){figs[k]={t:torso(poses[k])};if(prev&&prev[k])Object.assign(figs[k],{kL:prev[k].kL,kR:prev[k].kR,aL:prev[k].aL,aR:prev[k].aR,eL:prev[k].eL,eR:prev[k].eR,wL:prev[k].wL,wR:prev[k].wR,toeL:prev[k].toeL,toeR:prev[k].toeR})}
 const order=Object.keys(poses).sort((a,b)=>a==="uke"?-1:b==="uke"?1:0);
 for(const k of order){const S=figs[k];if(!S.kL){S.kL=S.t.hipL;S.kR=S.t.hipR;S.aL=add(S.t.hipL,[0,-.85,0]);S.aR=add(S.t.hipR,[0,-.85,0])}}
 separate(figs);
 for(const k of order)legs(figs[k],poses[k],figs);
 for(const k of order)for(const sd of["L","R"])fixLimb(figs[k],k,sd,false,figs,prev&&prev[k]&&prev[k]["k"+sd]);
 for(let i=0;i<2;i++)for(const k of order)arms(figs[k],poses[k],figs);
 for(const k of order)for(const sd of["L","R"])fixLimb(figs[k],k,sd,true,figs,prev&&prev[k]&&prev[k]["e"+sd]);
 for(const k of order)grounded(figs[k]);
 return figs}

/* ---- keyframes ---- */
function merge(base,d){const o=Object.assign({},base);for(const k in d)o[k]=d[k];return o}
function build(anim){let cur={tori:merge(BASE,anim.start?.tori||{}),uke:merge(BASE,anim.start?.uke||{})};if(anim.solo)delete cur.uke;
 const keys=[];let t=0;for(const k of anim.keys){t+=k.d??1.1;const n={};for(const f in cur)n[f]=merge(cur[f],k[f]||{});cur=n;const h=k.hold||0;keys.push({t,poses:n,k,h});t+=h}
 keys.unshift({t:0,poses:keys[0].poses,k:keys[0].k,h:0});return keys}
const isW=s=>Array.isArray(s);
function lerpSpec(a,b,u){if(a===b)return a;if(isW(a)&&isW(b))return lv(a,b,u);
 if(a&&b&&a.l&&b.l)return{l:lv(a.l,b.l,u)};if(a&&b&&a.c&&b.c)return{c:lv(a.c,b.c,u)};return null}
function herm(p0,p1,p2,p3,t0,t1,t2,t3,u){const dt=t2-t1||1;let m1=(p2-p0)/((t2-t0)||1)*dt,m2=(p3-p1)/((t3-t1)||1)*dt;
 if((p2-p1)*(p1-p0)<=0)m1=0;if((p3-p2)*(p2-p1)<=0)m2=0;const u2=u*u,u3=u2*u;
 return(2*u3-3*u2+1)*p1+(u3-2*u2+u)*m1+(-2*u3+3*u2)*p2+(u3-u2)*m2}
function unwrap(ref,x){return ref+(((x-ref)%360+540)%360-180)}
function blend(keys,cache,i,u){const n=keys.length-1,I=[Math.max(0,i-1),i,Math.min(n,i+1),Math.min(n,i+2)],K=I.map(j=>keys[j]),T=K.map(k=>k.t);
 if(T[0]===T[1])T[0]=T[1]-1;if(T[3]===T[2])T[3]=T[2]+1;const ue=ease(u);const out={};
 for(const f in K[1].poses){const P=K.map(k=>k.poses[f]),o={};
  for(const k in P[1]){const v=P.map(x=>x[k]);
   if(v.every(x=>typeof x==="number"))o[k]=herm(v[0],v[1],v[2],v[3],T[0],T[1],T[2],T[3],u);
   else if(k==="r"&&v.every(Boolean)){const Q=v.map(r=>qE(r[0],r[1],r[2]));const al=(a,b)=>(a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3])<0?b.map(x=>-x):b;
    Q[0]=al(Q[1],Q[0]);Q[2]=al(Q[1],Q[2]);Q[3]=al(Q[2],Q[3]);let q=[0,1,2,3].map(j=>herm(Q[0][j],Q[1][j],Q[2][j],Q[3][j],T[0],T[1],T[2],T[3],u));const ql=Math.hypot(...q)||1;o.q=q.map(x=>x/ql);const w=[v[1].slice()];w.unshift(v[0].map((x,j)=>unwrap(v[1][j],x)));w.push(v[2].map((x,j)=>unwrap(v[1][j],x)));w.push(v[3].map((x,j)=>unwrap(w[2][j],x)));
    o[k]=[0,1,2].map(j=>herm(w[0][j],w[1][j],w[2][j],w[3][j],T[0],T[1],T[2],T[3],u))}
   else if((k==="p"||k==="kp"||k.startsWith("ep"))&&v.every(Boolean))o[k]=[0,1,2].map(j=>herm(v[0][j],v[1][j],v[2][j],v[3][j],T[0],T[1],T[2],T[3],u));
   else if(["fl","fr","hl","hr"].includes(k)){const s2=lerpSpec(v[1],v[2],ue);if(s2)o[k]=s2;else{const wa=cacheLm(keys,cache,I[1],f,k),wb=cacheLm(keys,cache,I[2],f,k);o[k]={w:lv(wa,wb,ue)}}}
   else o[k]=ue<.5?v[1]:v[2]}
  out[f]=o}return out}
function cacheLm(keys,cache,i,f,k){if(!cache[i]){let prev=null;for(let j=0;j<3;j++)prev=solveFrame(keys[i].poses,prev);cache[i]=prev}
 const S=cache[i][f];const m={fl:S.aL,fr:S.aR,hl:S.wL,hr:S.wR};return m[k]}

/* ---- renderer: per-pixel depth buffer ---- */
const RGB={tori:{gi:[45,99,224],line:[22,58,150],belt:[24,26,31]},uke:{gi:[238,238,233],line:[170,174,182],belt:[31,86,214]},skin:[224,172,134],hair:[44,36,31],eye:[30,24,22]};
function ell(c,R,F,w,d,n){const o=[];for(let i=0;i<n;i++){const a=i/n*2*Math.PI;o.push(add(c,add(sc(R,Math.cos(a)*w),sc(F,Math.sin(a)*d))))}return o}
function prims(S,who){const C=RGB[who],t=S.t,b=t.b,cf=t.c,out=[];
 const cap=(a,bb,ra,rb,col,sh)=>out.push({k:"c",a,b:bb,ra,rb,col,sh});const sph=(p,r,col,sh)=>out.push({k:"s",a:p,r,col,sh});
 const lo=lv(t.P,t.C,.45);
 // torso: pelvis bar, abdomen, two chest columns, shoulder bar
 cap(add(t.hipL,sc(b.U,.04)),add(t.hipR,sc(b.U,.04)),.13,.13,C.gi);cap(t.P,lv(t.P,t.C,.7),.145,.15,C.gi);
 cap(add(lo,sc(cf.R,.065)),add(t.C,add(sc(cf.R,.085),sc(cf.U,-.02))),.12,.125,C.gi);cap(add(lo,sc(cf.R,-.065)),add(t.C,add(sc(cf.R,-.085),sc(cf.U,-.02))),.12,.125,C.gi);
 cap(t.shL,t.shR,.08,.08,C.gi);
 // lapels on the chest surface
 const fr=(p,d)=>add(p,sc(cf.F,d));
 cap(fr(add(t.C,add(sc(cf.R,.07),sc(cf.U,.01))),.115),fr(add(lv(t.P,t.C,.3),sc(b.R,-.035)),.15),.011,.011,C.line,.6);
 cap(fr(add(t.C,add(sc(cf.R,-.07),sc(cf.U,.01))),.115),fr(add(lv(t.P,t.C,.36),sc(b.R,.03)),.15),.011,.011,C.line,.6);
 // belt ring, knot, tails
 const bc=add(t.P,sc(b.U,.06)),ring=ell(bc,b.R,b.F,.205,.155,20);for(let i=0;i<ring.length;i++)cap(ring[i],ring[(i+1)%ring.length],.022,.022,C.belt);
 const kn=add(bc,sc(b.F,.16));sph(kn,.034,C.belt);cap(kn,add(kn,add(sc(b.U,-.19),sc(b.R,.05))),.022,.019,C.belt);cap(kn,add(kn,add(sc(b.U,-.18),sc(b.R,-.045))),.022,.019,C.belt);
 // legs
 for(const sd of["L","R"]){const hp=sd==="L"?t.hipL:t.hipR,K=S["k"+sd],A=S["a"+sd],T=S["toe"+sd];
  cap(hp,K,.09,.066,C.gi);const cu=lv(K,A,.86);cap(K,cu,.066,.056,C.gi);cap(cu,A,.042,.037,RGB.skin);
  const fd=nrm(sub(T,A)),heel=add(A,sc(fd,-.035));cap(add(heel,[0,-.03,0]),add(A,add(sc(fd,.13),[0,-.012,0])),.04,.028,RGB.skin)}
 // arms
 for(const sd of["L","R"]){const sh=sd==="L"?t.shL:t.shR,E=S["e"+sd],Wr=S["w"+sd];
  sph(sh,.066,C.gi);cap(sh,E,.062,.05,C.gi);const cu=lv(E,Wr,.78);cap(E,cu,.05,.045,C.gi);cap(cu,Wr,.033,.031,RGB.skin);
  cap(Wr,add(Wr,sc(nrm(sub(Wr,E)),.085)),.04,.031,RGB.skin)}
 // neck and head
 const Uh=t.Uh||cf.U;cap(t.C,t.N,.056,.05,RGB.skin);sph(t.H,.105,RGB.skin);
 return out}
const LIT=(()=>{const l=[-.45,.62,.64],m=Math.hypot(...l);return l.map(x=>x/m)})(),HV=(()=>{const h=[LIT[0],LIT[1],LIT[2]+1],m=Math.hypot(...h);return h.map(x=>x/m)})();
function raster(buf,prs,proj,s){const{w,h,D,Cb}=buf;
 const put=(idx,z,nx,ny,nz,col,sh)=>{if(z>=D[idx])return;D[idx]=z;let lam=nx*LIT[0]+ny*LIT[1]+nz*LIT[2];lam=lam<0?0:lam;let sp=nx*HV[0]+ny*HV[1]+nz*HV[2];sp=sp<0?0:sp;sp=Math.pow(sp,22)*(sh==null?.22:sh*.3);
  const k=.42+.58*lam,o=idx*4;Cb[o]=col[0]*k+sp*255;Cb[o+1]=col[1]*k+sp*255;Cb[o+2]=col[2]*k+sp*255;Cb[o+3]=255};
 for(const o of prs){
  if(o.k==="s"){const q=proj(o.a);if(!q)continue;const cx=q[0]*s,cy=q[1]*s,R=o.r*q[3]*s;if(R<.3)continue;
   const x0=Math.max(0,Math.floor(cx-R)),x1=Math.min(w-1,Math.ceil(cx+R)),y0=Math.max(0,Math.floor(cy-R)),y1=Math.min(h-1,Math.ceil(cy+R)),R2=R*R;
   for(let y=y0;y<=y1;y++){const dy=y+.5-cy;for(let x=x0;x<=x1;x++){const dx=x+.5-cx,d2=dx*dx+dy*dy;if(d2>R2)continue;const nz=Math.sqrt(1-d2/R2);put(y*w+x,q[2]-o.r*nz,dx/R,-dy/R,nz,o.col,o.sh)}}}
  else{const qa=proj(o.a),qb=proj(o.b);if(!qa||!qb)continue;const ax=qa[0]*s,ay=qa[1]*s,bx=qb[0]*s,by=qb[1]*s,ra=o.ra*qa[3]*s,rb=o.rb*qb[3]*s;
   const ex=bx-ax,ey=by-ay,L2=ex*ex+ey*ey||1e-6,rm=Math.max(ra,rb);
   const x0=Math.max(0,Math.floor(Math.min(ax,bx)-rm)),x1=Math.min(w-1,Math.ceil(Math.max(ax,bx)+rm)),y0=Math.max(0,Math.floor(Math.min(ay,by)-rm)),y1=Math.min(h-1,Math.ceil(Math.max(ay,by)+rm));
   for(let y=y0;y<=y1;y++){const py=y+.5;for(let x=x0;x<=x1;x++){const px=x+.5;let tt=((px-ax)*ex+(py-ay)*ey)/L2;tt=tt<0?0:tt>1?1:tt;
     const cx=ax+ex*tt,cy=ay+ey*tt,R=ra+(rb-ra)*tt,dx=px-cx,dy=py-cy,d2=dx*dx+dy*dy;if(d2>R*R)continue;const nz=Math.sqrt(1-d2/(R*R));
     put(y*w+x,qa[2]+(qb[2]-qa[2])*tt-(o.ra+(o.rb-o.ra)*tt)*nz,dx/R,-dy/R,nz,o.col,o.sh)}}}}
 // silhouette and crease outlines from depth discontinuities
 const E=new Uint8Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,z=D[i];if(z===Infinity)continue;
  const nb=[x>0?D[i-1]:Infinity,x<w-1?D[i+1]:Infinity,y>0?D[i-w]:Infinity,y<h-1?D[i+w]:Infinity];for(const zz of nb){if(zz-z>.035){E[i]=1;break}}}
 for(let i=0;i<w*h;i++)if(E[i]){const o=i*4;Cb[o]*=.45;Cb[o+1]*=.45;Cb[o+2]*=.5}}
const PTS=["kL","kR","aL","aR","eL","eR","wL","wR","toeL","toeR"],TP=["P","C","N","H","hipR","hipL","shR","shL"],TV=["Fh","Uh"];
function smoothFigs(d,s,a){if(!d||a>=1)return JSON.parse(JSON.stringify(s));const o={};
 for(const k in s){const A=d[k],B=s[k];if(!A){o[k]=JSON.parse(JSON.stringify(B));continue}const t={b:{},c:{}};
  for(const p of TP)t[p]=lv(A.t[p],B.t[p],a);for(const p of TV)if(B.t[p])t[p]=nrm(lv(A.t[p]||B.t[p],B.t[p],a));
  for(const f of["R","U","F"]){t.b[f]=nrm(lv(A.t.b[f],B.t.b[f],a));t.c[f]=nrm(lv(A.t.c[f],B.t.c[f],a))}
  const n={t};for(const p of PTS)if(B[p])n[p]=A[p]?lv(A[p],B[p],a):B[p];o[k]=n}return o}
/* ---- WebGL renderer: smooth one-piece figures, soft lighting, cast shadows ---- */
const GLC={tori:{gi:[.2,.43,.9],line:[.1,.25,.6],belt:[.07,.07,.09]},uke:{gi:[.93,.93,.91],line:[.66,.68,.72],belt:[.13,.35,.85]},skin:[.88,.67,.52],hair:[.16,.13,.11],eye:[.08,.06,.05]};
function hexRGB(h,def){h=String(h||"").trim();const m=h.match(/^#([0-9a-f]{6})$/i);if(!m)return def;const n=parseInt(m[1],16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}
function Mesh(){this.v=[];this.i=[]}
Mesh.prototype.face=function(ps,c){const n=nrm(cross(sub(ps[1],ps[0]),sub(ps[2],ps[0])));const b=this.v.length/9;for(const p of ps)this.vert(p,n,c);for(let i=1;i<ps.length-1;i++)this.i.push(b,b+i,b+i+1)};
// FlowRoll-style foot: flat sole, high heel under the ankle, sloping to a low toe (a triangle seen from the side)
Mesh.prototype.wedge=function(A,F,U,R,c){const P=(f,u,r)=>add(A,add(add(sc(F,f),sc(U,u)),sc(R,r)));
 const hb=-.06,tf=.175,so=-.075,hw=.043,tw=.03;
 const sHL=P(hb,so,-hw),sHR=P(hb,so,hw),sTL=P(tf,so,-tw),sTR=P(tf,so,tw),aL=P(-.035,.025,-.038),aR=P(-.035,.025,.038),tL=P(tf,so+.018,-tw),tR=P(tf,so+.018,tw);
 this.face([sHL,sTL,sTR,sHR],c);this.face([sHR,aR,aL,sHL],c);this.face([aL,aR,tR,tL],c);this.face([sTL,tL,tR,sTR],c);
 this.face([sHL,aL,tL,sTL],c);this.face([sHR,sTR,tR,aR],c)};
Mesh.prototype.vert=function(p,n,c){this.v.push(p[0],p[1],p[2],n[0],n[1],n[2],c[0],c[1],c[2]);return this.v.length/9-1};
/* tube along points with per-point frames; rx along X, ry along Y */
Mesh.prototype.tube=function(P,ref,prof,colf,ns,o){o=o||{};const n=P.length,base=this.v.length/9;let X=null;const rings=[];
 for(let k=0;k<n;k++){const t=k/(n-1);let T=o.closed?sub(P[(k+1)%n],P[(k-1+n)%n]):k===0?sub(P[1],P[0]):k===n-1?sub(P[n-1],P[n-2]):sub(P[k+1],P[k-1]);T=nrm(T);
  let r=o.frame?o.frame(k,T):null;let Xk,Yk;if(r){Xk=r[0];Yk=r[1]}else{const s=X||ref;Xk=sub(s,sc(T,dot(s,T)));if(len(Xk)<1e-5)Xk=cross(T,[0,1,0]);Xk=nrm(Xk);X=Xk;Yk=cross(T,Xk)}
  const[rx,ry]=prof(t);const col=colf(t);rings.push({c:P[k],X:Xk,Y:Yk,T,rx,ry,col});
  for(let j=0;j<ns;j++){const a=j/ns*2*Math.PI,ca=Math.cos(a),sa=Math.sin(a);this.vert(add(P[k],add(sc(Xk,ca*rx),sc(Yk,sa*ry))),nrm(add(sc(Xk,ca/Math.max(rx,1e-4)),sc(Yk,sa/Math.max(ry,1e-4)))),col)}}
 const R=o.closed?n:n-1;for(let k=0;k<R;k++){const a=base+k*ns,b=base+((k+1)%n)*ns;for(let j=0;j<ns;j++){const j1=(j+1)%ns;this.i.push(a+j,b+j,b+j1,a+j,b+j1,a+j1)}}
 const cap=(rg,dir,first)=>{const bi=this.v.length/9;const steps=3;let prevStart=first?base:base+(n-1)*ns;
  for(let s=1;s<=steps;s++){const th=s/(steps+1)*Math.PI/2,cs=Math.cos(th),sn=Math.sin(th);const st=this.v.length/9;
   for(let j=0;j<ns;j++){const a=j/ns*2*Math.PI,ca=Math.cos(a),sa=Math.sin(a);const rad=add(sc(rg.X,ca*rg.rx*cs),sc(rg.Y,sa*rg.ry*cs));
    const p=add(add(rg.c,rad),sc(dir,Math.min(rg.rx,rg.ry)*sn));this.vert(p,nrm(add(sc(nrm(add(sc(rg.X,ca),sc(rg.Y,sa))),cs),sc(dir,sn))),rg.col)}
   for(let j=0;j<ns;j++){const j1=(j+1)%ns;this.i.push(prevStart+j,st+j,st+j1,prevStart+j,st+j1,prevStart+j1)}prevStart=st}
  const pole=this.vert(add(rg.c,sc(dir,Math.min(rg.rx,rg.ry))),dir,rg.col);for(let j=0;j<ns;j++)this.i.push(prevStart+j,pole,prevStart+(j+1)%ns)};
 if(o.capStart)cap(rings[0],sc(rings[0].T,-1),true);if(o.capEnd)cap(rings[n-1],rings[n-1].T,false)};
/* ellipsoid with axes X,Y,Z (Z = pole axis), optional latitude limit */
Mesh.prototype.ellip=function(c,X,Y,Z,a,b,h,col,nl,nm,maxLat){nl=nl||10;nm=nm||14;maxLat=maxLat||Math.PI;const base=this.v.length/9;
 for(let i=0;i<=nl;i++){const th=i/nl*maxLat,st=Math.sin(th),ct=Math.cos(th);for(let j=0;j<nm;j++){const ph=j/nm*2*Math.PI,cp=Math.cos(ph),sp=Math.sin(ph);
  const p=add(c,add(add(sc(X,a*st*cp),sc(Y,b*st*sp)),sc(Z,h*ct)));const nn=nrm(add(add(sc(X,st*cp/a),sc(Y,st*sp/b)),sc(Z,ct/h)));this.vert(p,nn,col)}}
 for(let i=0;i<nl;i++)for(let j=0;j<nm;j++){const j1=(j+1)%nm,a0=base+i*nm,a1=base+(i+1)*nm;this.i.push(a0+j,a1+j,a1+j1,a0+j,a1+j1,a0+j1)}};
const lerpProf=(pts)=>t=>{let i=0;while(i<pts.length-2&&t>pts[i+1][0])i++;const A=pts[i],B=pts[i+1],u=Math.min(1,Math.max(0,(t-A[0])/((B[0]-A[0])||1)));return[A[1]+(B[1]-A[1])*u,(A[2]??A[1])+((B[2]??B[1])-(A[2]??A[1]))*u]};
function limbPts(A,B,C,n,dl){const o=[];const P0=lv(A,B,1-2*dl),P2=lv(B,C,2*dl);for(let k=0;k<n;k++){const t=k/(n-1);
 if(t<.5-dl)o.push(lv(A,B,t/.5));else if(t>.5+dl)o.push(lv(B,C,(t-.5)/.5));else{const s=(t-(.5-dl))/(2*dl);o.push(add(add(sc(P0,(1-s)*(1-s)),sc(B,2*(1-s)*s)),sc(P2,s*s)))}}return o}
const LEGP=lerpProf([[0,.1],[.2,.088],[.45,.064],[.5,.061],[.62,.066],[.75,.062],[.9,.056],[.92,.044],[1,.04]]);
const ARMP=lerpProf([[0,.07],[.2,.062],[.44,.05],[.5,.047],[.6,.051],[.8,.045],[.87,.044],[.89,.034],[1,.031]]);
const TORP=lerpProf([[0,.1,.08],[.08,.16,.115],[.22,.178,.122],[.42,.153,.106],[.62,.18,.12],[.8,.2,.128],[.9,.2,.11],[.96,.15,.085],[1,.07,.06]]);
function buildFig(M,S,who){const C=GLC[who],t=S.t,b=t.b,cf=t.c,sk=GLC.skin;
 // torso
 const Pb=sub(t.P,sc(b.U,.11)),Ct=add(t.C,sc(cf.U,.05));const tp=[];const NT=18;
 for(let k=0;k<NT;k++){const u=k/(NT-1);tp.push(u<.22?lv(Pb,t.P,u/.22):lv(t.P,Ct,(u-.22)/.78))}
 M.tube(tp,b.R,TORP,()=>C.gi,16,{capStart:true,frame:(k,T)=>{const u=k/(NT-1),w=Math.min(1,Math.max(0,(u-.3)/.45));let R=nrm(lv(b.R,cf.R,w));R=nrm(sub(R,sc(T,dot(R,T))));return[R,cross(T,R)]}});
 // lapels and belt
 const fr=(p,d)=>add(p,sc(cf.F,d));
 for(const sg of[1,-1])M.tube([fr(add(t.C,add(sc(cf.R,.075*sg),sc(cf.U,.02))),.11),fr(add(lv(t.P,t.C,.55),sc(cf.R,.02*sg)),.125),fr(add(lv(t.P,t.C,.3),sc(b.R,-.035*sg)),.125)],cf.U,()=>[.009,.009],()=>C.line,5);
 const bc=add(t.P,sc(b.U,.06)),bp=[];for(let k=0;k<24;k++){const a=k/24*2*Math.PI;bp.push(add(bc,add(sc(b.R,Math.cos(a)*.188),sc(b.F,Math.sin(a)*.133))))}
 M.tube(bp,b.U,()=>[.025,.011],()=>C.belt,6,{closed:true,frame:(k,T)=>{const o=nrm(sub(bp[k],bc));return[b.U,o]}});
 const kn=add(bc,sc(b.F,.14));M.ellip(kn,b.R,b.U,b.F,.035,.026,.02,C.belt,6,10);
 for(const sg of[1,-.8])M.tube([kn,add(kn,add(sc(b.U,-.09),sc(b.R,.025*sg))),add(kn,add(sc(b.U,-.19),sc(b.R,.045*sg)))],b.R,()=>[.022,.008],()=>C.belt,6,{frame:(k,T)=>[nrm(sub(b.R,sc(T,dot(b.R,T)))),b.F]});
 // legs and feet
 for(const sd of["L","R"]){const hp=sd==="L"?t.hipL:t.hipR,K=S["k"+sd],A=S["a"+sd],Tt=S["toe"+sd];
  M.tube(limbPts(add(hp,sc(b.U,.03)),K,A,20,.07),b.R,LEGP,u=>u<.915?C.gi:sk,12,{capEnd:true});
  const fd=nrm(sub(Tt,A));let up=sub(K,A);up=sub(up,sc(fd,dot(up,fd)));up=len(up)<1e-4?[0,1,0]:nrm(up);const side=nrm(cross(fd,up));
  M.wedge(A,fd,up,side,sk)}
 // arms and hands
 for(const sd of["L","R"]){const sh=sd==="L"?t.shL:t.shR,E=S["e"+sd],Wr=S["w"+sd];
  M.tube(limbPts(add(sh,sc(cf.U,-.01)),E,Wr,18,.07),cf.F,ARMP,u=>u<.885?C.gi:sk,12,{capStart:true});
  const dir=nrm(sub(Wr,E));let sv=nrm(sub(cf.R,sc(dir,dot(cf.R,dir))));if(len(sv)<.1)sv=nrm(cross(dir,[0,1,0]));
  M.tube([Wr,add(Wr,sc(dir,.045)),add(Wr,sc(dir,.09))],sv,lerpProf([[0,.032,.022],[.45,.044,.024],[1,.034,.018]]),()=>sk,10,{capEnd:true})}
 // neck and head
 const Uh=t.Uh||cf.U,Fh=t.Fh;let Rh=nrm(sub(cf.R,sc(Uh,dot(cf.R,Uh))));const Fh2=nrm(cross(Uh,Rh));
 M.tube([t.C,lv(t.C,t.N,.6),add(t.N,sc(Uh,.04))],cf.R,()=>[.055,.052],()=>sk,10);
 const Hc=add(t.H,sc(Uh,.005));M.ellip(Hc,Rh,Fh2,Uh,.09,.102,.116,sk,12,16);
}
function makeGL(canvas){let gl=null;try{gl=canvas.getContext("webgl",{antialias:true,stencil:true,alpha:false})||canvas.getContext("experimental-webgl",{antialias:true,stencil:true,alpha:false})}catch(e){}
 if(!gl)return null;
 const VS=`attribute vec3 aP;attribute vec3 aN;attribute vec3 aC;uniform vec3 vCam,uR,uU,uF,vLd;uniform float uFoc,vShadow;uniform vec2 uHalf;varying vec3 vN,vC,vW;
 void main(){vec3 p=aP;if(vShadow>.5){p=p-vLd*(p.y/vLd.y);p.y=.004;}vec3 d=p-vCam;float z=dot(d,uF);float n=.05,f=60.;
 gl_Position=vec4(dot(d,uR)*uFoc/uHalf.x,dot(d,uU)*uFoc/uHalf.y,z*(f+n)/(f-n)-2.*f*n/(f-n),z);vN=aN;vC=aC;vW=p;}`;
 const FS=`precision mediump float;uniform vec3 uCam,uLd,uBg;uniform float uShadow,uGround;uniform sampler2D uTex;varying vec3 vN,vC,vW;
 void main(){if(uShadow>.5){gl_FragColor=vec4(0.,0.,.05,.22);return;}
 if(uGround>.5){vec3 c=texture2D(uTex,(vW.xz+4.)/8.).rgb;float r=length(vW.xz-uCam.xz*0.)/4.;gl_FragColor=vec4(mix(c,uBg,smoothstep(.55,1.,r)),1.);return;}
 vec3 N=normalize(vN);vec3 V=normalize(uCam-vW);if(dot(N,V)<0.)N=-N;float key=max(dot(N,uLd),0.);vec3 F2=normalize(vec3(-.6,.25,.7));float fill=max(dot(N,F2),0.);
 float hemi=.5+.5*N.y;vec3 H=normalize(uLd+V);float sp=pow(max(dot(N,H),0.),30.)*.16;float rim=pow(1.-max(dot(N,V),0.),3.)*.25;
 vec3 col=vC*(.30*hemi+.18+.62*key+.16*fill)+vec3(sp)+rim*vec3(.8,.86,1.);gl_FragColor=vec4(pow(col,vec3(.95)),1.);}`;
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o};
 let pr;try{pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){window.__glErr=gl.getProgramInfoLog(pr);return null}}catch(e){window.__glErr=e.message;return null}
 gl.useProgram(pr);const U={};for(const n of["uCam","uR","uU","uF","uLd","uFoc","uShadow","uHalf","uGround","uTex","uBg","vCam","vLd","vShadow"])U[n]=gl.getUniformLocation(pr,n);
 const u1=(n,v)=>{gl.uniform1f(U[n],v);gl.uniform1f(U["v"+n.slice(1)]||null,v)},u3=(n,v)=>{gl.uniform3fv(U[n],v);if(U["v"+n.slice(1)])gl.uniform3fv(U["v"+n.slice(1)],v)};
 const A={p:gl.getAttribLocation(pr,"aP"),n:gl.getAttribLocation(pr,"aN"),c:gl.getAttribLocation(pr,"aC")};
 const vb=gl.createBuffer(),ib=gl.createBuffer(),gb=gl.createBuffer();const ext=gl.getExtension("OES_element_index_uint");
 const tex=gl.createTexture(),gc=document.createElement("canvas");gc.width=gc.height=1024;const g2=gc.getContext("2d");let gKey="";
 const LD=nrm([-.42,.82,.4]);
 function ground(bg,mat,ln,prints){const key=[bg,mat,ln,JSON.stringify(prints)].join("|");if(key===gKey)return;gKey=key;const S2=128;
  g2.fillStyle=mat;g2.fillRect(0,0,1024,1024);g2.strokeStyle=ln;g2.lineWidth=2;for(let x=0;x<=8;x++){g2.beginPath();g2.moveTo(x*S2,0);g2.lineTo(x*S2,1024);g2.stroke()}for(let z=0;z<=8;z+=2){g2.beginPath();g2.moveTo(0,z*S2);g2.lineTo(1024,z*S2);g2.stroke()}
  g2.font="700 22px Inter,sans-serif";g2.textAlign="center";g2.textBaseline="middle";
  for(const f of prints){const cx=(f.x+4)*S2,cy=(f.z+4)*S2;g2.save();g2.translate(cx,cy);g2.rotate(-(f.yaw||0)*D);g2.fillStyle=f.who==="uke"?"rgba(120,126,138,.55)":(f.c||"rgba(226,54,44,.6)");g2.beginPath();g2.ellipse(0,0,.05*S2,.12*S2,0,0,7);g2.fill();g2.restore();
   if(f.n!=null){g2.fillStyle="#fff";g2.fillText(String(f.n),cx,cy)}}
  gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,gc);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)}
 const bind=()=>{gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.enableVertexAttribArray(A.p);gl.vertexAttribPointer(A.p,3,gl.FLOAT,false,36,0);gl.enableVertexAttribArray(A.n);gl.vertexAttribPointer(A.n,3,gl.FLOAT,false,36,12);gl.enableVertexAttribArray(A.c);gl.vertexAttribPointer(A.c,3,gl.FLOAT,false,36,24)};
 return{render(o){const{figs,CB,foc,W,H,pr:px}=o;const bg=hexRGB(o.bg,[.93,.95,.98]);
  gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(bg[0],bg[1],bg[2],1);gl.clearStencil(0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT|gl.STENCIL_BUFFER_BIT);
  u3("uCam",CB.pos);gl.uniform3fv(U.uR,CB.r);gl.uniform3fv(U.uU,CB.u);gl.uniform3fv(U.uF,CB.f);u3("uLd",LD);gl.uniform1f(U.uFoc,foc);gl.uniform2f(U.uHalf,W/2,H/2);gl.uniform3fv(U.uBg,bg);
  ground(o.bg,o.mat,o.ln,o.prints);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniform1i(U.uTex,0);
  // ground quad
  const gq=new Float32Array([-4,0,-4,0,1,0,0,0,0, 4,0,-4,0,1,0,0,0,0, 4,0,4,0,1,0,0,0,0, -4,0,-4,0,1,0,0,0,0, 4,0,4,0,1,0,0,0,0, -4,0,4,0,1,0,0,0,0]);
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);gl.depthMask(true);
  gl.bindBuffer(gl.ARRAY_BUFFER,gb);gl.bufferData(gl.ARRAY_BUFFER,gq,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(A.p);gl.vertexAttribPointer(A.p,3,gl.FLOAT,false,36,0);gl.enableVertexAttribArray(A.n);gl.vertexAttribPointer(A.n,3,gl.FLOAT,false,36,12);gl.enableVertexAttribArray(A.c);gl.vertexAttribPointer(A.c,3,gl.FLOAT,false,36,24);
  gl.uniform1f(U.uGround,1);u1("uShadow",0);gl.drawArrays(gl.TRIANGLES,0,6);gl.uniform1f(U.uGround,0);
  // figure mesh
  const M=new Mesh();for(const k in figs)buildFig(M,figs[k],k);
  gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(M.v),gl.DYNAMIC_DRAW);bind();
  const big=M.v.length/9>65000&&ext;gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,big?new Uint32Array(M.i):new Uint16Array(M.i),gl.DYNAMIC_DRAW);const it=big?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT;
  // shadows (stencil: each pixel darkened once)
  gl.enable(gl.STENCIL_TEST);gl.stencilFunc(gl.EQUAL,0,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.INCR);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);
  u1("uShadow",1);gl.drawElements(gl.TRIANGLES,M.i.length,it,0);u1("uShadow",0);
  gl.disable(gl.STENCIL_TEST);gl.disable(gl.BLEND);gl.depthMask(true);
  gl.drawElements(gl.TRIANGLES,M.i.length,it,0)},
  destroy(){const e=gl.getExtension("WEBGL_lose_context");if(e)e.loseContext()}}}

function Viewer(canvas,anim,opts){
 const ctx=canvas.getContext("2d");let W=0,H=0,dpr=1;
 const cam={yaw:anim.cam?.[0]??38,pitch:anim.cam?.[1]??16,dist:anim.cam?.[2]??4.4,tgt:anim.tgt||[0,.7,0]};
 const keys=build(anim),cache={},total=keys[keys.length-1].t;
 let buf=null,off=null,offc=null,disp=null,lastDraw=0,snapF=true,snap=true,time=0,playing=true,speed=1,last=0,raf=0,prev=null,alive=true,onStep=opts&&opts.onStep,curStep=-1;
 let glc=null,GLR=null;if(!(opts&&opts.noGL)&&canvas.parentNode){glc=document.createElement("canvas");glc.setAttribute("aria-hidden","true");glc.style.cssText="position:absolute;pointer-events:none;display:block";
  if(getComputedStyle(canvas.parentNode).position==="static")canvas.parentNode.style.position="relative";canvas.parentNode.insertBefore(glc,canvas);GLR=makeGL(glc);
  if(GLR){canvas.style.position="relative";canvas.style.zIndex="1";canvas.style.background="transparent"}else{glc.remove();glc=null}}
 function size(){const r=canvas.getBoundingClientRect();dpr=Math.min(2,window.devicePixelRatio||1);W=r.width;H=r.height;canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);
  if(glc){const gd=Math.min(dpr,1.75);glc.width=Math.max(1,Math.round(W*gd));glc.height=Math.max(1,Math.round(H*gd));glc.style.left=canvas.offsetLeft+"px";glc.style.top=canvas.offsetTop+"px";glc.style.width=W+"px";glc.style.height=H+"px"}}
 const ro=new ResizeObserver(()=>{size();draw()});ro.observe(canvas);size();
 function camB(){const y=cam.yaw*D,p=cam.pitch*D;const pos=add(cam.tgt,[cam.dist*Math.cos(p)*Math.sin(y),cam.dist*Math.sin(p),cam.dist*Math.cos(p)*Math.cos(y)]);
  const f=nrm(sub(cam.tgt,pos)),r=nrm(cross(f,[0,1,0])),u=cross(r,f);return{pos,f,r,u}}
 let CB;const foc=()=>Math.min(W,H*1.25)*1.25;
 function proj(p){const d=sub(p,CB.pos),z=dot(d,CB.f);if(z<.05)return null;const fz=foc()/z;return[W/2+dot(d,CB.r)*fz,H/2-dot(d,CB.u)*fz,z,fz]}
 function shade(col,z){return col}
 function stepAt(t){let i=0;while(i<keys.length-1&&keys[i+1].t<=t)i++;return i}
 function draw(){if(!W)return;CB=camB();ctx.setTransform(dpr,0,0,dpr,0,0);
  const css=getComputedStyle(canvas);const bg=css.getPropertyValue("--c3bg").trim()||"#eef2fa",mat=css.getPropertyValue("--c3mat").trim()||"#dbe4f5",ln=css.getPropertyValue("--c3line").trim()||"#b9c6e0",ink=css.getPropertyValue("--c3ink").trim()||"#121722";
  if(GLR)ctx.clearRect(0,0,W,H);else{ctx.fillStyle=bg;ctx.fillRect(0,0,W,H)}
  // mat
  const poly=(pts,fill,stroke)=>{const pp=pts.map(proj);if(pp.some(x=>!x))return;ctx.beginPath();pp.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke()}};
  if(!GLR){poly([[-3,0,-3],[3,0,-3],[3,0,3],[-3,0,3]],mat);
  for(let x=-3;x<=3;x+=1)poly([[x,0,-3],[x,0,3],[x,0,3],[x,0,-3]],null,ln);
  for(let z=-3;z<=3;z+=2)poly([[-3,0,z],[3,0,z],[3,0,z],[-3,0,z]],null,ln)}
  // compass for orientation
  // time
  let i=stepAt(time);const A=keys[i],B=keys[Math.min(i+1,keys.length-1)];const hA=A.h||0;const u=B.t>A.t+hA?Math.min(1,Math.max(0,(time-A.t-hA)/(B.t-A.t-hA))):0;
  const poses=blend(keys,cache,i,u);prev=solveFrame(poses,prev);
  {const now=performance.now(),dt=lastDraw?Math.min(.1,(now-lastDraw)/1000):1;lastDraw=now;const a=snapF||!disp?1:1-Math.exp(-dt*16);snapF=false;disp=smoothFigs(disp,prev,a)}
  {let cx=0,cz=0,n=0;for(const k in disp){cx+=disp[k].t.P[0];cz+=disp[k].t.P[2];n++}cx/=n;cz/=n;const f=anim.follow===false?0:(snap?1:.045);snap=false;
   cam.tgt=[lerp(cam.tgt[0],cx,f),cam.tgt[1],lerp(cam.tgt[2],cz,f)]}
  const si=Math.min(keys.length-1,time>=total?keys.length-1:(u<1e-6&&i>0?i:i+1));if(si!==curStep){curStep=si;onStep&&onStep(si-1,keys[si].k)}
  const K=keys[si].k;
  if(GLR){GLR.render({figs:disp,CB,foc:foc(),W,H,bg,mat,ln,prints:(anim.prints||[]).filter(f=>!(f.at!=null&&f.at>si))})}
  else{
  // footprints
  const fps=anim.prints||[];ctx.font="600 11px Inter,sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";
  for(const f of fps){if(f.at!=null&&f.at>si)continue;const y=(f.yaw||0)*D,ctr=[f.x,0.002,f.z];const pts=[];for(let a=0;a<12;a++){const th=a/12*2*Math.PI;let v=[Math.cos(th)*.05,0,Math.sin(th)*.12];v=rotY(v,y);pts.push(add(ctr,v))}
   const fill=f.who==="uke"?"rgba(120,126,138,.45)":(f.c||"rgba(226,54,44,.55)");poly(pts,fill);
   if(f.n!=null){const q=proj(ctr);if(q){ctx.fillStyle="#fff";ctx.fillText(String(f.n),q[0],q[1])}}}
  // shadows
  for(const k in disp){const p=disp[k].t.P;const pts=[];for(let a=0;a<12;a++){const th=a/12*2*Math.PI;pts.push([p[0]+Math.cos(th)*.32,0.001,p[2]+Math.sin(th)*.22])}poly(pts,"rgba(0,0,0,.08)")}
  // figures (z-buffered)
  {const sc2=Math.min(dpr,1.6,Math.sqrt(420000/Math.max(1,W*H)));const bw=Math.max(1,Math.round(W*sc2)),bh=Math.max(1,Math.round(H*sc2));
   if(!buf||buf.w!==bw||buf.h!==bh){buf={w:bw,h:bh,D:new Float32Array(bw*bh),img:new ImageData(bw,bh)};buf.Cb=buf.img.data;off=document.createElement("canvas");off.width=bw;off.height=bh;offc=off.getContext("2d")}
   buf.D.fill(Infinity);buf.Cb.fill(0);let prs=[];for(const k in disp)prs=prs.concat(prims(disp[k],k));raster(buf,prs,proj,sc2);
   offc.putImageData(buf.img,0,0);ctx.imageSmoothingEnabled=true;ctx.drawImage(off,0,0,W,H)}
  }
  // arrows
  const figs=disp;
  for(const a of (K.arr||[])){const p0=resolve(a.p,figs.tori||figs.uke,figs,[0,0,0]);const p1=add(p0,a.v);const q0=proj(p0),q1=proj(p1);if(!q0||!q1)continue;
   const col=a.c||"#e2362c";ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=4;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(q0[0],q0[1]);ctx.lineTo(q1[0],q1[1]);ctx.stroke();
   const an=Math.atan2(q1[1]-q0[1],q1[0]-q0[0]);ctx.beginPath();ctx.moveTo(q1[0]+Math.cos(an)*6,q1[1]+Math.sin(an)*6);ctx.lineTo(q1[0]+Math.cos(an+2.5)*13,q1[1]+Math.sin(an+2.5)*13);ctx.lineTo(q1[0]+Math.cos(an-2.5)*13,q1[1]+Math.sin(an-2.5)*13);ctx.closePath();ctx.fill()}
  // labels
  const labs=(K.lab||[]).map(l=>{const p=resolve(l.at,figs.tori||figs.uke,figs,[0,1,0]);const q=proj(p);return q?{q,t:l.t}:null}).filter(Boolean);
  const fs=W<420?12:13;ctx.font=`600 ${fs}px Inter,sans-serif`;ctx.textBaseline="top";ctx.textAlign="left";const maxW=Math.min(150,W*.34),lh=fs+3;
  const wrap=t=>{const ws=t.split(" "),ls=[];let c="";for(const w of ws){const n=c?c+" "+w:w;if(ctx.measureText(n).width>maxW&&c){ls.push(c);c=w}else c=n}ls.push(c);return ls};
  const sides={l:[],r:[]};for(const L2 of labs){(L2.q[0]<W/2?sides.l:sides.r).push(L2)}
  for(const s of["l","r"]){const arr=sides[s].sort((a,b)=>a.q[1]-b.q[1]);let y=8;
   for(const L2 of arr){const ls=wrap(L2.t),bw=Math.max(...ls.map(x=>ctx.measureText(x).width))+14,bh=ls.length*lh+10;
    let by=Math.max(y,Math.min(H-bh-8,L2.q[1]-bh/2));y=by+bh+6;const bx=s==="l"?8:W-bw-8;
    ctx.strokeStyle=ink;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(s==="l"?bx+bw:bx,by+bh/2);ctx.lineTo(L2.q[0],L2.q[1]);ctx.stroke();
    ctx.fillStyle="#e2362c";ctx.beginPath();ctx.arc(L2.q[0],L2.q[1],4,0,7);ctx.fill();ctx.strokeStyle="#fff";ctx.lineWidth=1.5;ctx.stroke();
    ctx.fillStyle="rgba(255,255,255,.95)";ctx.strokeStyle="#e2362c";ctx.lineWidth=1.5;ctx.beginPath();if(ctx.roundRect)ctx.roundRect(bx,by,bw,bh,7);else ctx.rect(bx,by,bw,bh);ctx.fill();ctx.stroke();
    ctx.fillStyle="#121722";ls.forEach((x,j)=>ctx.fillText(x,bx+7,by+5+j*lh))}}
  // legend
  ctx.font="500 11px Inter,sans-serif";ctx.textBaseline="bottom";ctx.textAlign="left";ctx.fillStyle=ink;
  if(!anim.solo){ctx.fillStyle="#2d63e0";ctx.fillRect(10,H-20,10,10);ctx.fillStyle=ink;ctx.fillText((anim.who||["Tori"])[0],24,H-9);ctx.fillStyle="#f5f5f2";ctx.strokeStyle="#8b8f98";ctx.fillRect(62,H-20,10,10);ctx.strokeRect(62,H-20,10,10);ctx.fillStyle=ink;ctx.fillText((anim.who||[0,"Uke"])[1],76,H-9)}
 }
 function loop(ts){if(!alive)return;const dt=last?Math.min(.05,(ts-last)/1000):0;last=ts;
  if(playing){time+=dt*speed;if(time>total+1.2)time=0}draw();opts&&opts.onTime&&opts.onTime(Math.min(time,total)/total);raf=requestAnimationFrame(loop)}
 raf=requestAnimationFrame(loop);
 // orbit
 let drag=null,pinch=null;
 canvas.addEventListener("pointerdown",e=>{drag={x:e.clientX,y:e.clientY,yaw:cam.yaw,pitch:cam.pitch};canvas.setPointerCapture(e.pointerId)});
 canvas.addEventListener("pointermove",e=>{if(!drag)return;cam.yaw=drag.yaw-(e.clientX-drag.x)*.45;cam.pitch=Math.max(2,Math.min(85,drag.pitch+(e.clientY-drag.y)*.35));if(!playing)draw()});
 const end=()=>{drag=null};canvas.addEventListener("pointerup",end);canvas.addEventListener("pointercancel",end);
 canvas.addEventListener("wheel",e=>{e.preventDefault();cam.dist=Math.max(2.2,Math.min(8,cam.dist*(e.deltaY>0?1.08:.92)));if(!playing)draw()},{passive:false});
 canvas.addEventListener("touchstart",e=>{if(e.touches.length===2){drag=null;pinch={d:Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY),dist:cam.dist}}},{passive:true});
 canvas.addEventListener("touchmove",e=>{if(pinch&&e.touches.length===2){const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);cam.dist=Math.max(2.2,Math.min(8,pinch.dist*pinch.d/d))}},{passive:true});
 canvas.addEventListener("touchend",()=>{pinch=null},{passive:true});
 return{
  play(){playing=true;if(time>=total)time=0},pause(){playing=false},toggle(){playing?this.pause():this.play();return playing},get playing(){return playing},
  setSpeed(s){speed=s},seek(f){time=f*total;snap=true;snapF=true;draw()},
  step(n){playing=false;snap=true;snapF=true;let i=stepAt(time);const tgt=Math.max(0,Math.min(keys.length-1,(time>=keys[i].t+.01&&n<0?i:i+n)));time=keys[tgt].t;draw()},
  goStep(i){playing=false;time=keys[Math.min(keys.length-1,i+1)].t;snap=true;snapF=true;draw()},
  view(v){const V={front:[90,10,4.4],side:[0,10,4.4],top:[30,80,5],reset:[anim.cam?.[0]??38,anim.cam?.[1]??16,anim.cam?.[2]??4.4]}[v];if(V){cam.yaw=V[0];cam.pitch=V[1];cam.dist=V[2];draw()}},
  steps:keys.slice(1).map(k=>k.k),
  destroy(){alive=false;cancelAnimationFrame(raf);ro.disconnect();if(GLR)GLR.destroy();if(glc)glc.remove()}}}
window.G3D={Viewer,basis,landmark,makeGL,_t:{build,blend,solveFrame,bodyCaps,limbCaps,anatN,cpSeg}};
})();
