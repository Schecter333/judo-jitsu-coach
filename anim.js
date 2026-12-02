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
function ik(A,T,l1,l2,pole){let d=sub(T,A),dist=len(d);const mx=l1+l2-0.002;if(dist>mx)dist=mx;if(dist<0.06)dist=0.06;
 const u=nrm(d);let v=sub(pole,sc(u,dot(pole,u)));if(len(v)<1e-4)v=cross(u,[0,1,0]);if(len(v)<1e-4)v=[1,0,0];v=nrm(v);
 const ca=(l1*l1+dist*dist-l2*l2)/(2*l1*dist),sa=Math.sqrt(Math.max(0,1-ca*ca));
 return[add(A,add(sc(u,l1*ca),sc(v,l1*sa))),add(A,sc(u,dist))]}
const L={th:.46,sh:.45,ua:.29,fa:.27,sp:.5};
const BASE={p:[0,.93,0],r:[0,0,0],ln:4,sd:0,tw:0,hd:0,fl:{l:[-.14,-.86,.02]},fr:{l:[.14,-.86,.02]},hl:{c:[-.24,-.5,.12]},hr:{c:[.24,-.5,.12]},kp:[0,0,1],fy:null};

function torso(P){const b=basis(P.r[0],P.r[1],P.r[2]),p=P.p;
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

function legs(S,P,figs){const t=S.t,b=t.b;
 const kp=add(add(sc(b.R,P.kp[0]),sc(b.U,P.kp[1])),sc(b.F,P.kp[2]));
 for(const side of["L","R"]){const hip=side==="L"?t.hipL:t.hipR;const T=resolve(side==="L"?P.fl:P.fr,S,figs,add(hip,[0,-.85,0]));
  const out=sc(b.R,side==="L"?-.25:.25);const[K,A]=ik(hip,T,L.th,L.sh,add(kp,out));S["k"+side]=K;S["a"+side]=A;
  let fd;const fy=side==="L"?P.fyl:P.fyr;if(fy!=null)fd=rotY([0,0,1],fy*D);else{fd=[b.F[0],0,b.F[2]];if(len(fd)<.2)fd=[-b.U[0],0,-b.U[2]];if(len(fd)<.2)fd=[0,0,1];fd=nrm(fd)}
  const lift=A[1]>.16;S["toe"+side]=add(A,lift?sc(nrm(add(fd,sc(sub(K,A),-.3))),.17):[fd[0]*.17,-.05,fd[2]*.17])}}
function arms(S,P,figs){const t=S.t,c=t.c;
 for(const side of["L","R"]){const sh=side==="L"?t.shL:t.shR,sg=side==="L"?-1:1;
  const T=resolve(side==="L"?P.hl:P.hr,S,figs,add(sh,sc(c.U,-.5)));
  const ep=P["ep"+side]?add(add(sc(c.R,P["ep"+side][0]),sc(c.U,P["ep"+side][1])),sc(c.F,P["ep"+side][2])):add(add(sc(c.U,-1),sc(c.R,sg*.7)),sc(c.F,-.35));
  const[E,W]=ik(sh,T,L.ua,L.fa,ep);S["e"+side]=E;S["w"+side]=W}}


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
function obstacles(figs,k,isArm,side){const out=[];for(const o in figs){const O=figs[o];if(o!==k){out.push(...bodyCaps(O));if(O.kL)out.push(...limbCaps(O))}else if(isArm)out.push(...bodyCaps(O).slice(0,3));else if(O.kL){const os=side==="L"?"R":"L";out.push({a:O.t["hip"+os],b:O["k"+os],r:.07},{a:O["k"+os],b:O["a"+os],r:.055})}}return out}
function penetration(root,M,E,rl,obs){let p=0;const pts=[lv(root,M,.6),M,lv(M,E,.5)];
 for(const q of pts){if(q[1]<rl)p+=(rl-q[1])*2;for(const c of obs){const d=len(sub(q,cpSeg(q,c.a,c.b))),need=c.r+rl*.85;if(d<need)p+=need-d}}return p}
function fixLimb(S,k,side,isArm,figs){const t=S.t;const root=isArm?(side==="L"?t.shL:t.shR):(side==="L"?t.hipL:t.hipR);
 const mk=isArm?"e"+side:"k"+side,ek=isArm?"w"+side:"a"+side;let M=S[mk],E=S[ek];if(!M||!E)return;
 const l1=isArm?L.ua:L.th,l2=isArm?L.fa:L.sh,rl=isArm?.055:.07;const obs=obstacles(figs,k,isArm,side);
 // push the end point out of other bodies (contact, not penetration)
 for(const c of obs){const q=cpSeg(E,c.a,c.b),d=len(sub(E,q));if(d<c.r*.92&&c.r>.1){const n=d<1e-5?[0,1,0]:nrm(sub(E,q));E=add(q,sc(n,c.r*.95))}}
 if(!isArm&&E[1]<.07)E=[E[0],.07,E[2]];
 let base=penetration(root,M,E,rl,obs);
 const ax=nrm(sub(E,root));let pole0=sub(M,root);pole0=sub(pole0,sc(ax,dot(pole0,ax)));if(len(pole0)<1e-4)pole0=cross(ax,[0,1,0]);
 let best={M,E,p:base,cost:base};
 if(base>.004){for(let i=1;i<16;i++){const th=(i<8?i:i-16)*Math.PI/8;const pole=rotAxis(pole0,ax,th);const[M2,E2]=ik(root,E,l1,l2,pole);
   const p=penetration(root,M2,E2,rl,obs),cost=p+Math.abs(th)*.02;if(cost<best.cost)best={M:M2,E:E2,p,cost}}}
 else{const r=ik(root,E,l1,l2,pole0);best.M=r[0];best.E=r[1]}
 const dE=sub(best.E,S[ek]);S[mk]=best.M;S[ek]=best.E;if(!isArm){const tk="toe"+side;if(S[tk])S[tk]=add(S[tk],dE)}}
function grounded(S){const t=S.t;let lo=Math.min(t.P[1]-.12,t.C[1]-.14,t.H[1]-.105);if(lo<0)moveAll(S,[0,-lo,0])}
function moveAll(S,v){moveTorso(S.t,v);for(const k of["kL","kR","aL","aR","eL","eR","wL","wR","toeL","toeR"])if(S[k])S[k]=add(S[k],v)}
function solveFrame(poses,prev){const figs={};
 for(const k in poses){figs[k]={t:torso(poses[k])};if(prev&&prev[k])Object.assign(figs[k],{kL:prev[k].kL,kR:prev[k].kR,aL:prev[k].aL,aR:prev[k].aR,eL:prev[k].eL,eR:prev[k].eR,wL:prev[k].wL,wR:prev[k].wR,toeL:prev[k].toeL,toeR:prev[k].toeR})}
 const order=Object.keys(poses).sort((a,b)=>a==="uke"?-1:b==="uke"?1:0);
 for(const k of order){const S=figs[k];if(!S.kL){S.kL=S.t.hipL;S.kR=S.t.hipR;S.aL=add(S.t.hipL,[0,-.85,0]);S.aR=add(S.t.hipR,[0,-.85,0])}}
 separate(figs);
 for(const k of order)legs(figs[k],poses[k],figs);
 for(const k of order)for(const sd of["L","R"])fixLimb(figs[k],k,sd,false,figs);
 for(let i=0;i<2;i++)for(const k of order)arms(figs[k],poses[k],figs);
 for(const k of order)for(const sd of["L","R"])fixLimb(figs[k],k,sd,true,figs);
 for(const k of order)grounded(figs[k]);
 return figs}

/* ---- keyframes ---- */
function merge(base,d){const o=Object.assign({},base);for(const k in d)o[k]=d[k];return o}
function build(anim){let cur={tori:merge(BASE,anim.start?.tori||{}),uke:merge(BASE,anim.start?.uke||{})};if(anim.solo)delete cur.uke;
 const keys=[];let t=0;for(const k of anim.keys){t+=k.d??1.1;const n={};for(const f in cur)n[f]=merge(cur[f],k[f]||{});cur=n;keys.push({t,poses:n,k})}
 keys.unshift({t:0,poses:keys[0].poses,k:keys[0].k});return keys}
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
   else if(k==="r"&&v.every(Boolean)){const w=[v[1].slice()];w.unshift(v[0].map((x,j)=>unwrap(v[1][j],x)));w.push(v[2].map((x,j)=>unwrap(v[1][j],x)));w.push(v[3].map((x,j)=>unwrap(w[2][j],x)));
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
 sph(add(t.H,add(sc(t.Fh,-.03),sc(Uh,.03))),.1,RGB.hair,.4);
 sph(add(add(t.H,sc(cf.R,.1)),sc(t.Fh,-.01)),.024,RGB.skin);sph(add(add(t.H,sc(cf.R,-.1)),sc(t.Fh,-.01)),.024,RGB.skin);
 for(const g of[1,-1])sph(add(add(t.H,sc(t.Fh,.094)),add(sc(cf.R,.036*g),sc(Uh,.022))),.013,RGB.eye,.2);
 sph(add(add(t.H,sc(t.Fh,.102)),sc(Uh,-.012)),.02,RGB.skin);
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
function Viewer(canvas,anim,opts){
 const ctx=canvas.getContext("2d");let W=0,H=0,dpr=1;
 const cam={yaw:anim.cam?.[0]??38,pitch:anim.cam?.[1]??16,dist:anim.cam?.[2]??4.4,tgt:anim.tgt||[0,.7,0]};
 const keys=build(anim),cache={},total=keys[keys.length-1].t;
 let buf=null,off=null,offc=null,disp=null,lastDraw=0,snapF=true,snap=true,time=0,playing=true,speed=1,last=0,raf=0,prev=null,alive=true,onStep=opts&&opts.onStep,curStep=-1;
 function size(){const r=canvas.getBoundingClientRect();dpr=Math.min(2,window.devicePixelRatio||1);W=r.width;H=r.height;canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr)}
 const ro=new ResizeObserver(()=>{size();draw()});ro.observe(canvas);size();
 function camB(){const y=cam.yaw*D,p=cam.pitch*D;const pos=add(cam.tgt,[cam.dist*Math.cos(p)*Math.sin(y),cam.dist*Math.sin(p),cam.dist*Math.cos(p)*Math.cos(y)]);
  const f=nrm(sub(cam.tgt,pos)),r=nrm(cross(f,[0,1,0])),u=cross(r,f);return{pos,f,r,u}}
 let CB;const foc=()=>Math.min(W,H*1.25)*1.25;
 function proj(p){const d=sub(p,CB.pos),z=dot(d,CB.f);if(z<.05)return null;const fz=foc()/z;return[W/2+dot(d,CB.r)*fz,H/2-dot(d,CB.u)*fz,z,fz]}
 function shade(col,z){return col}
 function stepAt(t){let i=0;while(i<keys.length-1&&keys[i+1].t<=t)i++;return i}
 function draw(){if(!W)return;CB=camB();ctx.setTransform(dpr,0,0,dpr,0,0);
  const css=getComputedStyle(canvas);const bg=css.getPropertyValue("--c3bg").trim()||"#eef2fa",mat=css.getPropertyValue("--c3mat").trim()||"#dbe4f5",ln=css.getPropertyValue("--c3line").trim()||"#b9c6e0",ink=css.getPropertyValue("--c3ink").trim()||"#121722";
  ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
  // mat
  const poly=(pts,fill,stroke)=>{const pp=pts.map(proj);if(pp.some(x=>!x))return;ctx.beginPath();pp.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke()}};
  poly([[-3,0,-3],[3,0,-3],[3,0,3],[-3,0,3]],mat);
  for(let x=-3;x<=3;x+=1)poly([[x,0,-3],[x,0,3],[x,0,3],[x,0,-3]],null,ln);
  for(let z=-3;z<=3;z+=2)poly([[-3,0,z],[3,0,z],[3,0,z],[-3,0,z]],null,ln);
  // compass for orientation
  // time
  let i=stepAt(time);const A=keys[i],B=keys[Math.min(i+1,keys.length-1)];const u=B.t>A.t?Math.min(1,Math.max(0,(time-A.t)/(B.t-A.t))):0;
  const poses=blend(keys,cache,i,u);prev=solveFrame(poses,prev);
  {const now=performance.now(),dt=lastDraw?Math.min(.1,(now-lastDraw)/1000):1;lastDraw=now;const a=snapF||!disp?1:1-Math.exp(-dt*16);snapF=false;disp=smoothFigs(disp,prev,a)}
  {let cx=0,cz=0,n=0;for(const k in disp){cx+=disp[k].t.P[0];cz+=disp[k].t.P[2];n++}cx/=n;cz/=n;const f=anim.follow===false?0:(snap?1:.08);snap=false;
   cam.tgt=[lerp(cam.tgt[0],cx,f),cam.tgt[1],lerp(cam.tgt[2],cz,f)]}
  const si=Math.min(keys.length-1,time>=total?keys.length-1:(u<1e-6&&i>0?i:i+1));if(si!==curStep){curStep=si;onStep&&onStep(si-1,keys[si].k)}
  const K=keys[si].k;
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
  if(!anim.solo){ctx.fillStyle="#2d63e0";ctx.fillRect(10,H-20,10,10);ctx.fillStyle=ink;ctx.fillText("Tori",24,H-9);ctx.fillStyle="#f5f5f2";ctx.strokeStyle="#8b8f98";ctx.fillRect(62,H-20,10,10);ctx.strokeRect(62,H-20,10,10);ctx.fillStyle=ink;ctx.fillText("Uke",76,H-9)}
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
  destroy(){alive=false;cancelAnimationFrame(raf);ro.disconnect()}}}
window.G3D={Viewer,basis,landmark};
})();
