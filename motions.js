/* Judo-Jitsu Coach 3D motion library. Templates build keyframe animations for every technique.
   Tori (blue) is right-handed. Standing: tori faces +z (right side -x), uke faces -z (right side +x).
   Ground scenes are authored in a canonical frame: uke supine at the origin, head toward -z, uke's right side at -x. */
(function(){
const W=(x,z,y)=>[x,y??.08,z];
const T0=()=>({p:[0,.98,-.45],r:[0,0,0],ln:6,sd:0,tw:0,hd:0,fl:W(.16,-.53),fr:W(-.16,-.4),hl:"uke.sleeveR",hr:"uke.lapelL",kp:[0,0,1],epL:null,epR:null,fyl:null,fyr:null});
const U0=()=>({p:[0,.98,.45],r:[180,0,0],ln:6,sd:0,tw:0,hd:0,fl:W(-.16,.53),fr:W(.16,.4),hl:"tori.sleeveR",hr:"tori.lapelL",kp:[0,0,1],epL:null,epR:null,fyl:null,fyr:null});
const LEGS={fl:{l:[-.09,-.9,.06]},fr:{l:[.09,-.9,.06]}};
const LYARMS={hl:{c:[-.5,-.15,.05]},hr:{c:[.5,-.15,.05]}};
/* canonical ground poses */
const SUP=(o)=>Object.assign({p:[0,.15,0],r:[0,-90,0],ln:0,sd:0,tw:0,hd:15,fl:{l:[-.14,-.9,.05]},fr:{l:[.14,-.9,.05]},hl:{c:[-.3,-.45,.05]},hr:{c:[.3,-.45,.05]},kp:[0,0,1]},o||{});
function xf(pose,rot,off){if(!pose)return pose;const o={...pose};const R=(v)=>rot?[-v[0],v[1],-v[2]]:v.slice();
 const mv=v=>{const r=R(v);return[r[0]+off[0],r[1],r[2]+off[1]]};
 if(o.p)o.p=mv(o.p);if(o.r)o.r=[o.r[0]+(rot?180:0),o.r[1],o.r[2]];
 for(const k of["fl","fr","hl","hr"]){if(Array.isArray(o[k]))o[k]=mv(o[k]);else if(o[k]&&o[k].w)o[k]={w:mv(o[k].w)};else if(o[k]&&o[k].o)o[k]={m:o[k].m,o:R(o[k].o)}}
 if(o.fyl!=null)o.fyl+=rot?180:0;if(o.fyr!=null)o.fyr+=rot?180:0;return o}
function xfKey(k,rot,off){const o={...k};if(k.tori)o.tori=xf(k.tori,rot,off);if(k.uke)o.uke=xf(k.uke,rot,off);
 if(k.arr)o.arr=k.arr.map(a=>({...a,p:Array.isArray(a.p)?xf({fl:a.p},rot,off).fl:a.p,v:rot?[-a.v[0],a.v[1],-a.v[2]]:a.v}));return o}

/* ---------- ground presets (canonical) ---------- */
const G={
 kesa:{tori:{p:[-.32,.24,-.2],r:[180,0,0],ln:18,sd:28,tw:0,hd:10,fr:W(-.3,-.8),fl:W(-.9,.35),hl:"uke.sleeveR",hr:"uke.headBack",kp:[0,0,1]},uke:SUP({hr:"tori.armpitL",hl:{c:[-.35,-.3,.25]}}),
  lab:[{at:"tori.handR",t:"Arm around the neck"},{at:"uke.elbowR",t:"Uke's arm trapped in your armpit"},{at:"tori.footL",t:"Legs wide for a base"}]},
 kuzurekesa:{tori:{p:[-.32,.24,-.2],r:[180,0,0],ln:18,sd:28,fr:W(-.3,-.8),fl:W(-.9,.35),hl:"uke.sleeveR",hr:"uke.armpitL",kp:[0,0,1]},uke:SUP({hr:"tori.armpitL"}),
  lab:[{at:"tori.handR",t:"Arm under uke's far armpit"},{at:"uke.elbowR",t:"Near arm trapped"}]},
 ushirokesa:{tori:{p:[-.34,.24,-.4],r:[0,0,0],ln:18,sd:-28,fr:W(-.95,-.8),fl:W(-.3,.25),hl:"uke.beltL",hr:"uke.sleeveR",kp:[0,0,1]},uke:SUP({hr:"tori.armpitR"}),
  lab:[{at:"tori.chest",t:"Facing uke's legs, chest on chest"},{at:"tori.handL",t:"Control the far side / belt"}]},
 katagatame:{tori:{p:[-.38,.32,-.2],r:[90,55,0],ln:20,sd:0,fl:W(-.95,.1),fr:W(-.55,-.55),hl:"uke.neckL",hr:"uke.neckL",kp:[0,-.3,1]},uke:SUP({hr:{c:[.05,.35,.25]}}),
  lab:[{at:"tori.head",t:"Head beside uke's trapped arm"},{at:"tori.handL",t:"Hands clasped around head and arm"}]},
 kamishiho:{tori:{p:[0,.36,-.9],r:[0,75,0],ln:10,fl:W(.18,-1.3),fr:W(-.18,-1.3),hl:"uke.waistL",hr:"uke.waistR",kp:[0,0,1]},uke:SUP(),
  lab:[{at:"tori.chest",t:"Chest on chest from the head side"},{at:"tori.handR",t:"Grip the belt under uke's arms"}]},
 kuzurekami:{tori:{p:[-.25,.36,-.85],r:[-25,75,0],ln:10,fl:W(-.1,-1.35),fr:W(-.45,-1.2),hl:"uke.waistL",hr:"uke.collarR",kp:[0,0,1]},uke:SUP({hr:"tori.armpitR"}),
  lab:[{at:"tori.handR",t:"One arm under uke's arm"},{at:"uke.elbowR",t:"Arm pinched under your armpit"}]},
 yokoshiho:{tori:{p:[-.5,.36,-.05],r:[90,72,0],ln:12,fl:W(-.95,-.35),fr:W(-.95,.25),hl:"uke.headBack",hr:"uke.beltL",kp:[0,0,1]},uke:SUP(),
  lab:[{at:"tori.handR",t:"Arm between the legs / belt"},{at:"tori.handL",t:"Arm under the neck"},{at:"tori.kneeR",t:"Knees tight to hip and shoulder"}]},
 tateshiho:{tori:{p:[0,.36,-.12],r:[180,15,0],ln:30,fl:W(.3,.25,.1),fr:W(-.3,.25,.1),hl:"uke.neckR",hr:"uke.neckL",kp:[0,-.6,1]},uke:SUP({hr:{c:[.15,.35,.2]}}),
  lab:[{at:"tori.pelvis",t:"Sit on uke's belly, hips heavy"},{at:"tori.footR",t:"Feet hook uke's legs"},{at:"tori.handL",t:"Trap one arm and the head"}]},
 ukigatame:{tori:{p:[-.45,.5,0],r:[90,30,0],ln:20,fl:W(-.95,-.1),fr:{m:"uke.belly",o:[0,.12,0]},hl:"uke.collarL",hr:"uke.sleeveR",kp:[0,0,1]},uke:SUP(),
  lab:[{at:"tori.kneeR",t:"Knee across uke's belly"},{at:"tori.handR",t:"Control the near arm"}]},
 uragatame:{tori:{p:[-.32,.2,-.3],r:[-90,-80,0],ln:0,fl:W(-1.1,-.2),fr:W(-1.05,.2),hl:"uke.sleeveR",hr:"uke.waistL",kp:[0,0,1]},uke:SUP(),
  lab:[{at:"tori.back",t:"Your back across uke's chest"}]},
 back:{tori:{p:[0,.22,.28],r:[180,-15,0],ln:22,fl:W(.22,-.25,.15),fr:W(-.22,-.25,.15),hl:"uke.headBack",hr:"uke.neckL",kp:[0,.3,1]},uke:{p:[0,.22,0],r:[180,8,0],ln:10,hd:-5,fl:W(-.22,-.85),fr:W(.22,-.85),hl:"tori.handR",hr:"tori.elbowR",kp:[0,.4,1]},
  lab:[{at:"tori.handR",t:"Forearm across the throat"},{at:"tori.footL",t:"Hooks in, inside uke's thighs"},{at:"tori.head",t:"Head tight beside uke's"}]},
 turtle:{tori:{p:[.0,.62,.75],r:[180,35,0],ln:20,fl:W(.25,1.2),fr:W(-.25,1.2),hl:"uke.collarL",hr:"uke.beltBack",kp:[0,0,1]},uke:{p:[0,.5,.35],r:[180,72,0],ln:5,hd:20,fl:W(-.16,.75),fr:W(.16,.75),hl:W(-.15,-.08,.1),hr:W(.15,-.08,.1),kp:[0,0,1]},
  lab:[{at:"uke.head",t:"Uke turtled: elbows and knees in"},{at:"tori.handL",t:"Attack the collar from behind"}]},
 guard:{tori:SUP({p:[0,.16,0],hd:30,fl:{m:"uke.beltBack",o:[.13,.02,.02]},fr:{m:"uke.beltBack",o:[-.13,.02,.02]},hl:"uke.sleeveR",hr:"uke.collarL",kp:[0,0,1]}),uke:{p:[0,.56,.44],r:[180,18,0],ln:14,fl:W(-.2,.95),fr:W(.2,.95),hl:"tori.chest",hr:"tori.belly",kp:[0,-1,.5]},
  lab:[{at:"tori.footL",t:"Ankles locked behind uke's back"},{at:"tori.handR",t:"Collar and sleeve grips"},{at:"tori.kneeR",t:"Knees squeeze, pull uke in"}]},
 halfguard:{tori:SUP({p:[0,.15,0],r:[20,-90,0],fl:{m:"uke.kneeR",o:[0,0,.05]},fr:{m:"uke.ankleR"},hl:"uke.waistR",hr:"uke.neckR",kp:[0,.2,1]}),uke:{p:[.15,.5,.45],r:[180,40,0],ln:15,fl:W(-.25,1.0),fr:W(.15,.45,.1),hl:"tori.headBack",hr:"tori.waistL",kp:[0,-1,.4]},
  lab:[{at:"tori.footR",t:"One leg trapped between yours"},{at:"tori.handL",t:"Win the underhook"}]},
 juji:{tori:{p:[-.4,.15,-.42],r:[90,-90,0],ln:0,hd:15,fl:{m:"uke.neckL",o:[0,.1,0]},fr:{m:"uke.chest",o:[0,.12,.1]},hl:"uke.cuffR",hr:"uke.cuffR",kp:[0,1,.4]},uke:SUP({hr:W(-.42,-.45,.75)}),
  lab:[{at:"tori.kneeL",t:"Pinch the knees"},{at:"uke.handR",t:"Thumb up, arm straight"},{at:"tori.pelvis",t:"Elbow across your hips, lift"}]},
 triangle:{tori:SUP({p:[0,.18,0],hd:35,fl:{m:"uke.neckR",o:[-.02,.08,.05]},fr:{m:"uke.neckL",o:[.02,.1,-.02]},hl:"uke.headBack",hr:"uke.sleeveR",kp:[0,.3,1]}),uke:{p:[0,.52,.48],r:[180,38,0],ln:22,fl:W(-.22,1.0),fr:W(.22,1.0),hl:"tori.belly",hr:"tori.chest",kp:[0,-1,.5]},
  lab:[{at:"tori.footR",t:"Figure-four around head and one arm"},{at:"tori.handL",t:"Pull the head down"}]},
 knee:{tori:{p:[-.5,.75,0],r:[90,15,0],ln:10,fl:W(-1,-.2),fr:{m:"uke.belly",o:[0,.1,0]},hl:"uke.collarL",hr:"uke.beltL",kp:[0,0,1]},uke:SUP(),
  lab:[{at:"tori.kneeR",t:"Knee on the belly"},{at:"tori.footL",t:"Other leg posted out"}]},
 butterfly:{tori:{p:[0,.2,0],r:[0,-10,0],ln:25,fl:{m:"uke.innerThighL"},fr:{m:"uke.innerThighR"},hl:"uke.sleeveR",hr:"uke.armpitL",kp:[0,1,.6]},uke:{p:[0,.6,.62],r:[180,15,0],ln:10,fl:W(-.25,1.05),fr:W(.25,1.05),hl:"tori.shoulderR",hr:"tori.back",kp:[0,-1,.4]},
  lab:[{at:"tori.footL",t:"Hooks inside the thighs"},{at:"tori.handR",t:"Underhook"}]},
 dlr:{tori:SUP({fl:{m:"uke.kneeR",o:[.08,0,.05]},fr:{m:"uke.hipL"},hl:"uke.ankleR",hr:"uke.sleeveR",kp:[0,.5,1]}),uke:{p:[0,.95,.65],r:[180,10,0],fl:W(-.2,.8),fr:W(.18,.3),hl:"tori.collarL",hr:{c:[.25,-.4,.15]}},
  lab:[{at:"tori.footL",t:"Hook around the lead leg"},{at:"tori.handL",t:"Grip the ankle"}]},
 standOverGuard:{tori:SUP({fl:{m:"uke.hipL",o:[.05,0,0]},fr:{m:"uke.hipR",o:[-.05,0,0]},hl:"uke.sleeveR",hr:"uke.sleeveL",kp:[0,.4,1]}),uke:{p:[0,.95,.7],r:[180,15,0],ln:15,fl:W(-.25,.85),fr:W(.25,.75),hl:"tori.kneeL",hr:"tori.kneeR"}},
};
const ground=(name,extra)=>{const g=G[name];return{tori:{...g.tori},uke:{...g.uke},lab:g.lab,...(extra||{})}};

/* ---------- templates ---------- */
function startStand(){return{tori:T0(),uke:U0()}}
const GRIP={d:.9,step:"Grip",cap:"g",lab:[{at:"tori.handL",t:"Hikite: uke's sleeve"},{at:"tori.handR",t:"Tsurite: uke's lapel"}]};
const wrapD=d=>((d%360)+540)%360-180;
function stepAround(from,to,uke){if(!from||!to)return null;const dy=wrapD(to.r[0]-from.yaw);if(Math.abs(dy)<100)return null;
 const mx=(from.p[0]+to.p[0])/2,mz=(from.p[2]+to.p[2])/2,dx=to.p[0]-from.p[0],dz=to.p[2]-from.p[2];
 const side=[-dz,dx],sl=Math.hypot(...side)||1,ox=side[0]/sl*.35,oz=side[1]/sl*.35;
 const yaw=from.yaw+dy/2;return{d:.8,step:"Step around",cap:"n",tori:{p:[mx+ox,.9,mz+oz],r:[yaw,0,0],ln:22,sd:0,tw:0,fl:{l:[-.16,-.86,.05]},fr:{l:[.16,-.86,.08]},kp:[0,0,1],hr:{c:[.24,-.45,.25]}},uke:uke||{},lab:[{at:"tori.handL",t:"Keep the sleeve and step around"}]}}
function ne(kind,rot,off,from){if(!kind)return[];const g=G[kind];if(!g)return[];
 const k1=xfKey({d:1.1,step:"Into ne-waza",cap:"n",tori:g.tori,uke:g.uke,lab:g.lab},rot,off);const st=stepAround(from,k1.tori);return st?[st,k1]:[k1]}

function turnIn(o){o=Object.assign({hip:.74,gap:.2,arm:"seoi",leg:null,back:false,fall:[0,-.85],peak:1.45,ne:"kesa",kz:[.15,.12,-.45]},o);
 const tHR={seoi:{c:[.2,.08,.02]},ippon:"uke.shoulderR",waist:"uke.beltBack",neck:"uke.neckBack",std:{c:[.3,.04,.1]},sleeves:"uke.sleeveL",belt:"uke.beltBack",wrap:{c:[.18,-.32,.32]}}[o.arm];
 const armLab={seoi:"Forearm under uke's armpit",ippon:"Arm hooked under uke's arm",waist:"Arm around the waist",neck:"Arm around the neck",std:"Lapel hand lifts up and in",sleeves:"Push uke's sleeve high",belt:"Lift by the belt",wrap:"Wrap uke's arm, release the lapel"}[o.arm];
 const epR=["seoi","ippon"].includes(o.arm)?[.3,1,-.2]:null;
 const ukeLin=o.arm==="sleeves"?{hl:{c:[-.12,.55,.1]}}:{hl:"tori.back"};
 const keys=[GRIP,
  {d:1,step:"Kuzushi",cap:"k",tori:{p:[0,.98,-.38],ln:-2,hl:{m:"uke.sleeveR"}},uke:{p:[0,1.02,.36],r:[180,14,0],fl:W(-.16,.53,.12),fr:W(.16,.4,.12),hr:{c:[.22,.05,.5]}},
   arr:[{p:"uke.chest",v:o.kz}],lab:[{at:"tori.handL",t:"Pull the sleeve up and out"},{at:"uke.footR",t:"Uke up on the toes"}]},
  o.back?{d:.7,step:"Tai-sabaki",cap:"s",tori:{p:[.02,.92,-.05],r:[90,0,0],fl:W(.14,-.45),fr:W(.1,.15)},lab:[{at:"tori.footR",t:"Step 1: right foot in front of uke's right foot"}]}
        :{d:.7,step:"Tai-sabaki",cap:"s",tori:{p:[.05,.9,-.05],r:[90,0,0],fr:W(.12,.16),fyr:180},lab:[{at:"tori.footR",t:"Step 1: right foot across, toes turned in"}]},
  {d:.8,step:"Tsukuri",cap:"s",tori:{p:[0,o.hip,.36-o.gap],r:[180,0,0],ln:o.leg?12:20,tw:0,fl:W(-.13,.22),fr:W(.13,.16),fyr:null,hr:tHR,epR},uke:{p:[0,1.03,.42],r:[180,24,0],...ukeLin,hr:o.arm==="wrap"?"tori.armpitR":"tori.frontR"},
   lab:[{at:"tori.footL",t:"Step 2: pivot, feet inside uke's"},{at:"tori.hipR",t:o.leg==="block"||o.leg==="ashiguruma"||o.leg==="oguruma"?"Hips stay out: no hip contact":"Hips below uke's belt"},{at:"tori.handR",t:armLab}]}];
 const legK={harai:{tori:{r:[180,30,0],fr:{l:[.22,-.55,-.62]}},t:"Sweep the outside of uke's thigh",at:"tori.kneeR"},
  hane:{tori:{r:[180,22,0],fr:{l:[.32,-.55,-.2]},kp:[.8,0,.6]},t:"Bent leg springs uke's inner thigh",at:"tori.kneeR"},
  uchimata:{tori:{r:[180,35,0],fr:{l:[.03,-.5,-.66]}},t:"Back of thigh lifts uke's inner left thigh",at:"tori.kneeR"},
  block:{tori:{p:[-.05,o.hip,.05],fr:W(.42,.3,.12)},t:"Leg is a barrier across uke's shin",at:"tori.shinR"},
  ashiguruma:{tori:{p:[-.05,o.hip,.02],fr:W(.5,.36,.48)},t:"Leg straight across uke's knee",at:"tori.kneeR"},
  oguruma:{tori:{p:[-.05,o.hip,.02],fr:W(.5,.36,.75)},t:"Leg across uke's upper thigh / hip",at:"tori.kneeR"},
  kneel:{tori:{p:[0,.55,.12],fl:W(-.15,.55),fr:W(.15,.55),kp:[0,-1,.3]},t:"Drop to the knees under uke",at:"tori.kneeR"}};
 const L=o.leg&&legK[o.leg];
 keys.push({d:.8,step:"Kake",cap:"p",tori:Object.assign({ln:38,tw:-20,hl:{c:[-.35,-.25,.25]}},L?L.tori:{}),uke:{p:[o.leg==="block"?.2:0.06,1.12,.16],r:[180,68,-6],...LEGS},arr:[{p:"uke.pelvis",v:[o.fall[0]*.4,.25,-.5]}],
  lab:[L?{at:L.at,t:L.t}:{at:"tori.kneeR",t:"Straighten the legs and turn"},{at:"tori.handL",t:"Hikite pulls to your hip"}]});
 keys.push({d:.75,step:"Throw",cap:"p",tori:Object.assign({ln:55,tw:-35},o.wrapFall?{p:[0,.55,0],r:[180,45,25]}:{}),uke:{p:[.12,Math.min(o.peak,1.22),-.08],r:[180,128,-10],fl:{l:[-.09,-.86,.18]},fr:{l:[.09,-.86,.18]},hr:{c:[.3,.15,.4]},hl:{c:[-.45,-.1,.2]}}});
 keys.push({d:.6,step:"Throw",cap:"p",tori:{ln:42,tw:-25},uke:{p:[.08,.72,-.48],r:[180,200,-6]}});
 keys.push({d:.8,step:"Landing",cap:"m",tori:o.wrapFall?{p:[o.fall[0]+.25,.25,-.25],r:[180,80,30],ln:10,tw:0,fl:W(.1,.35),fr:W(-.1,.45)}:{p:[0,.92,.12],r:[180,0,0],ln:25,tw:-10,fl:W(-.16,.3),fr:W(.16,.05),kp:[0,0,1],hl:"uke.sleeveR"},
  uke:{p:[o.fall[0],.15,o.fall[1]],r:[180,265,0],fl:{l:[-.14,-.88,.12]},fr:{l:[.14,-.88,.12]},hr:{c:[.25,.2,.4]},hl:{c:[-.55,-.2,0]}},
  lab:[{at:"uke.handL",t:"Uke breakfalls (ukemi)"},{at:"tori.handL",t:"Keep the sleeve"}]});
 keys.push(...ne(o.ne,true,[o.fall[0],o.fall[1]],o.wrapFall?null:{p:[0,.92,.12],yaw:180}));
 return{start:startStand(),keys,cam:[50,14,4.6],tgt:[0,.65,0]}}

function rear(o){o=Object.assign({ne:"kesa",fall:[.2,.95],roll:10},o);
 const keys=[GRIP,
  {d:1,step:"Kuzushi",cap:"k",tori:{p:[.04,.98,-.32],ln:12},uke:{p:[o.ux??.04,.98,.5],r:[180,-12,o.roll],fl:W(-.16,.53),fr:W(.16,.4)},arr:[{p:"uke.chest",v:o.kz||[.25,.05,.4]}],
   lab:[{at:"tori.handL",t:o.hikite||"Pull the sleeve down and back"},{at:o.heel||"uke.ankleR",t:"Uke's weight onto this heel"}]},
  {d:.7,step:"Tai-sabaki",cap:"s",tori:o.step,lab:[{at:o.stepAt,t:o.stepT}]},
  {d:.6,step:"Kake",cap:"p",tori:o.reach,uke:o.ukeReach||{},lab:[{at:o.legAt,t:o.legT}]},
  {d:.7,step:"Reap",cap:"p",tori:o.reap,uke:Object.assign({p:[o.fall[0]*.5,.9,.62],r:[180,-50,o.roll]},o.ukeReap||{}),arr:[{p:"uke.pelvis",v:[o.fall[0]*.5,-.2,.5]}],lab:[{at:o.legAt,t:o.reapT||"Reap through"}]},
  {d:.85,step:"Landing",cap:"m",tori:o.after||{p:[.1,.85,.3],r:[0,0,0],ln:25,tw:0,fl:W(.2,.2),fr:W(-.1,.45),kp:[0,0,1],hl:"uke.sleeveR"},
   uke:{p:[o.fall[0],.15,o.fall[1]],r:[180,-90,0],fl:{l:[-.14,-.88,.1]},fr:{l:[.14,-.88,.1]},hr:{c:[.3,.2,.35]},hl:{c:[-.55,-.2,0]}},lab:[{at:"uke.handL",t:"Uke breakfalls"},{at:"tori.handL",t:"Keep the sleeve"}]}];
 keys.push(...ne(o.ne,false,[o.fall[0],o.fall[1]-.05],{p:(o.after&&o.after.p)||[.1,.85,.3],yaw:(o.after&&o.after.r)?o.after.r[0]:0}));
 return{start:startStand(),keys,cam:[60,14,4.6],tgt:[0,.65,.2]}}
/* ne() with rot=false places canonical scene (uke head -z) — uke fell backward so its head points +z: use rot */
function rearNe(kind,fall){return ne(kind,true,[fall[0],fall[1]])}

function sweep(o){o=Object.assign({ne:"kesa",fall:[.75,-.2]},o);
 const keys=[GRIP,
  {d:.9,step:"Kuzushi",cap:"k",tori:{p:[-.05,.98,-.4],r:[-15,0,0]},uke:{p:[.12,.98,.4],r:[180,5,8],fr:o.ukeStep||W(.2,.3)},arr:[{p:"uke.chest",v:o.kz||[.4,.1,-.1]}],lab:[{at:"tori.handL",t:"Lift and steer with the hands"},{at:o.foot||"uke.footR",t:o.footT||"Catch this foot as weight arrives"}]},
  {d:.6,step:"Tai-sabaki",cap:"s",tori:o.step||{},lab:[{at:"tori.footR",t:o.stepT||"Open the angle"}]},
  {d:.6,step:"Kake",cap:"p",tori:o.hit,uke:o.ukeHit||{},lab:[{at:o.hitAt||"tori.footL",t:o.hitT}]},
  {d:.75,step:"Throw",cap:"p",tori:{ln:-5,tw:-25},uke:{p:[o.fall[0]*.55,.75,o.fall[1]*.55+.15],r:[180,(o.flip??-30)*.5,o.side??60],...LEGS},arr:[{p:"uke.pelvis",v:[.45,-.2,-.1]}]},
  {d:.7,step:"Landing",cap:"m",tori:{p:[.05,.95,-.3],r:[30,0,0],ln:20,tw:0,fl:W(.15,-.4),fr:W(-.15,-.25),kp:[0,0,1],hl:"uke.sleeveR"},
   uke:{p:[o.fall[0],.15,o.fall[1]],r:[270,-90,0],fl:{l:[-.14,-.88,.1]},fr:{l:[.14,-.88,.1]},hr:{c:[.3,.2,.35]},hl:{c:[-.55,-.2,0]}},lab:[{at:"uke.handL",t:"Uke breakfalls (yoko-ukemi)"}]}];
 /* uke lands with head toward -x (yaw 90 supine): canonical head -z rotated 90° — use dedicated kesa pose */
 keys.push({d:1.1,step:"Into ne-waza",cap:"n",tori:{p:[o.fall[0]+.2,.24,o.fall[1]-.32],r:[90,0,0],ln:18,sd:28,tw:0,fr:W(o.fall[0]+.6,o.fall[1]-.3),fl:W(o.fall[0]-.3,o.fall[1]-.88),hl:"uke.sleeveR",hr:"uke.headBack",kp:[0,0,1]},uke:{hr:"tori.armpitL"},lab:G.kesa.lab});
 return{start:startStand(),keys,cam:[40,16,4.6],tgt:[.2,.6,0]}}

function sacrifice(o){o=Object.assign({ne:"tateshiho"},o);
 const keys=[GRIP,
  {d:.9,step:"Kuzushi",cap:"k",tori:{p:[0,.98,-.42],ln:-4},uke:{p:[0,1,.36],r:[180,14,0]},arr:[{p:"uke.chest",v:o.kz||[0,.1,-.45]}],lab:[{at:"tori.handL",t:"Draw uke forward"}]},
  {d:.6,step:"Tai-sabaki",cap:"s",tori:o.entry,lab:[{at:o.entryAt||"tori.footL",t:o.entryT}]},
  {d:.6,step:"Kake",cap:"p",tori:o.drop,uke:o.ukeDrop||{p:[0,1.0,.22],r:[180,35,0]},lab:[{at:o.dropAt||"tori.footR",t:o.dropT}]},
  {d:.6,step:"Throw",cap:"p",tori:o.roll||{},uke:o.ukeAir||{p:[0,1.32,-.45],r:[180,130,0],...LEGS},arr:[{p:"uke.pelvis",v:o.airV||[0,.1,-.5]}]},
  {d:.7,step:"Landing",cap:"m",tori:o.end||{},uke:{p:o.land||[0,.15,-1.3],r:[180,o.landPitch??265,0],fl:{l:[-.14,-.88,.1]},fr:{l:[.14,-.88,.1]},hr:{c:[.3,.2,.35]},hl:{c:[-.55,-.2,0]}},lab:[{at:"uke.handL",t:"Uke breakfalls"}]}];
 if(o.neK){if(o.rollOver){const z=o.land[2];keys.push({d:.9,step:o.neK.step,cap:"n",tori:{p:[.05,.3,-.1],r:[0,-25,0],ln:25,hd:0,fl:W(.15,.35),fr:W(-.12,.4),hl:"uke.sleeveR",hr:{c:[.25,-.45,.2]},kp:[0,0,1]},lab:[{at:"tori.handL",t:"Keep the sleeve and sit up"}]},
   {d:1,step:o.neK.step,cap:"n",tori:{p:[.35,.5,z*.55],r:[-70,35,0],ln:15,fl:W(.55,z*.55+.35,.06),fr:W(.75,z*.55+.05,.06),kp:[0,-.6,1],hl:"uke.sleeveR",hr:{c:[.25,-.4,.3]}},lab:[{at:"tori.kneeL",t:"Turn on your knees towards uke"}]})}keys.push(o.neK)}
 return{start:startStand(),keys,cam:[60,16,5],tgt:[0,.5,-.2]}}

/* ---------- specific judo throws ---------- */
const lift=(lab)=>({start:startStand(),cam:[55,14,4.6],tgt:[0,.7,0],keys:[GRIP,
 {d:.9,step:"Kuzushi",cap:"k",tori:{p:[.1,.85,.05],r:[150,0,0],ln:10,fl:W(.3,.0),fr:W(-.05,.35),hl:"uke.waistL",hr:"uke.waistR"},uke:{p:[0,1,.42],r:[180,15,0],hl:"tori.back",hr:"tori.shoulderR"},lab:[{at:"tori.pelvis",t:lab[0]}]},
 {d:.8,step:"Lift",cap:"s",tori:{p:[.1,.78,.15],ln:-15},uke:{p:[0,1.35,.35],r:[180,5,0],fl:{l:[-.12,-.88,.1]},fr:{l:[.12,-.88,.1]}},arr:[{p:"uke.pelvis",v:[0,.35,0]}],lab:[{at:"tori.kneeR",t:"Lift with the legs, back straight"}]},
 {d:.7,step:"Throw",cap:"p",tori:{p:[.05,.9,.1],ln:20},uke:{p:[-.05,1.1,-.2],r:[180,150,0]},lab:[{at:"uke.pelvis",t:lab[1]}]},
 {d:.7,step:"Landing",cap:"m",tori:{p:[0,.92,.12],ln:20,hl:"uke.sleeveR",hr:{c:[.25,-.4,.2]}},uke:{p:[0,.15,-.75],r:[180,265,0],fl:{l:[-.14,-.88,.1]},fr:{l:[.14,-.88,.1]},hr:{c:[.3,.2,.35]},hl:{c:[-.55,-.2,0]}}},
 ...ne("kesa",true,[0,-.75])]});

const J={
 "j-seoinage":()=>turnIn({arm:"seoi",hip:.66,gap:.16,back:false}),
 "j-ipponseoi":()=>turnIn({arm:"ippon",hip:.66,gap:.16,back:true,ne:"juji"}),
 "j-taiotoshi":()=>turnIn({arm:"std",hip:.8,gap:.42,leg:"block",kz:[.3,.1,-.35],fall:[.35,-.75]}),
 "j-ukigoshi":()=>turnIn({arm:"waist",hip:.82,gap:.24}),
 "j-ogoshi":()=>turnIn({arm:"waist",hip:.74,gap:.18}),
 "j-koshiguruma":()=>turnIn({arm:"neck",hip:.76,gap:.14}),
 "j-tsurikomigoshi":()=>turnIn({arm:"std",hip:.64,gap:.16}),
 "j-sodetsurikomigoshi":()=>turnIn({arm:"sleeves",hip:.66,gap:.16}),
 "j-haraigoshi":()=>turnIn({arm:"std",hip:.86,gap:.2,leg:"harai",kz:[.25,.12,-.4],fall:[.25,-.8]}),
 "j-tsurigoshi":()=>turnIn({arm:"belt",hip:.72,gap:.18}),
 "j-hanegoshi":()=>turnIn({arm:"std",hip:.84,gap:.2,leg:"hane",fall:[.2,-.8]}),
 "j-uchimata":()=>turnIn({arm:"std",hip:.86,gap:.22,leg:"uchimata",back:true}),
 "j-ashiguruma":()=>turnIn({arm:"std",hip:.86,gap:.42,leg:"ashiguruma",fall:[.35,-.8]}),
 "j-oguruma":()=>turnIn({arm:"std",hip:.88,gap:.42,leg:"oguruma",fall:[.35,-.8]}),
 "j-hanemakikomi":()=>turnIn({arm:"wrap",hip:.84,gap:.18,leg:"hane",wrapFall:true,ne:"kesa"}),
 "j-sotomakikomi":()=>turnIn({arm:"wrap",hip:.8,gap:.18,wrapFall:true,ne:"kesa"}),
 "j-kataguruma":()=>({start:startStand(),cam:[55,14,4.6],tgt:[0,.7,0],keys:[GRIP,
   {d:.9,step:"Kuzushi",cap:"k",tori:{hl:{m:"uke.sleeveR"}},uke:{p:[0,1,.38],r:[180,14,0],hr:{c:[.22,.05,.5]}},arr:[{p:"uke.chest",v:[.15,.1,-.4]}],lab:[{at:"tori.handL",t:"Pull uke's arm across your neck"}]},
   {d:.8,step:"Tai-sabaki",cap:"s",tori:{p:[0,.6,.18],r:[0,55,0],ln:10,fl:W(.2,.0),fr:W(-.15,.45),hr:"uke.innerThighR",kp:[0,0,1]},uke:{p:[0,1.0,.4],r:[180,45,0],hr:"tori.frontL"},lab:[{at:"tori.head",t:"Drop under, shoulders under uke's centre"},{at:"tori.handR",t:"Arm between uke's legs"}]},
   {d:.8,step:"Lift",cap:"p",tori:{p:[0,.92,.18],r:[0,10,0],ln:15},uke:{p:[-.05,1.6,.25],r:[90,90,0],...LEGS},lab:[{at:"tori.kneeL",t:"Lift with the legs"}]},
   {d:.7,step:"Throw",cap:"p",tori:{r:[0,20,-20]},uke:{p:[.5,1.0,.25],r:[90,150,0]}},
   {d:.7,step:"Landing",cap:"m",tori:{p:[0,.92,.0],r:[60,0,0],ln:20,hl:"uke.sleeveR",hr:{c:[.25,-.4,.2]}},uke:{p:[.7,.15,.4],r:[90,265,0],fl:{l:[-.14,-.88,.1]},fr:{l:[.14,-.88,.1]},hl:{c:[-.55,-.2,0]},hr:{c:[.3,.2,.35]}},lab:[{at:"uke.handL",t:"Uke breakfalls"}]}]}),
 "j-sukuinage":()=>lift(["Step behind uke, hips low","Tip uke backward"]),
 "j-utsurigoshi":()=>lift(["Lift uke off the mat","Switch your hip under uke"]),
 "j-ushirogoshi":()=>lift(["Sink your hips behind uke","Drop uke onto their back"]),
 "j-ukiotoshi":()=>({start:startStand(),cam:[55,15,4.8],tgt:[0,.6,0],keys:[GRIP,
   {d:1,step:"Kuzushi",cap:"k",tori:{p:[0,.98,-.6],fl:W(.16,-.7),fr:W(-.16,-.55)},uke:{p:[0,1,.25],r:[180,16,0],fl:W(-.16,.4),fr:W(.16,.18,.12)},arr:[{p:"uke.chest",v:[.25,.05,-.4]}],lab:[{at:"uke.footR",t:"Catch uke's front foot landing"}]},
   {d:.7,step:"Tai-sabaki",cap:"s",tori:{p:[-.05,.55,-.65],r:[-30,0,0],ln:5,fl:W(.15,-1.05),fr:W(-.45,-.4),kp:[0,-.5,1]},lab:[{at:"tori.kneeL",t:"Step back, drop onto the left knee"}]},
   {d:.7,step:"Kake",cap:"p",tori:{tw:-40,hl:{c:[-.5,-.35,.1]}},uke:{p:[.15,1.1,-.15],r:[180,110,-20],...LEGS},arr:[{p:"uke.pelvis",v:[.2,-.2,-.5]}],lab:[{at:"tori.handL",t:"Pull down in a big circle"}]},
   {d:.7,step:"Landing",cap:"m",uke:{p:[.25,.15,-.9],r:[180,265,0],fl:{l:[-.14,-.88,.1]},fr:{l:[.14,-.88,.1]},hl:{c:[-.55,-.2,0]},hr:{c:[.3,.2,.35]}},tori:{hl:"uke.sleeveR"}},
   ...ne("kesa",true,[.25,-.9])]}),
 "j-sumiotoshi":()=>rear({kz:[.3,-.05,.35],step:{p:[-.05,.95,-.15],fl:W(.3,.25),ln:15},stepAt:"tori.footL",stepT:"Step in outside uke's right foot",reach:{tw:20,hl:{c:[-.3,-.45,.35]}},legAt:"tori.handL",legT:"No leg contact: hands drive down and back",reap:{ln:25},fall:[.45,.95]}),
 "j-uchimatasukashi":()=>({start:startStand(),cam:[55,14,4.8],tgt:[0,.6,0],keys:[
   {d:.9,step:"Uke attacks",cap:"k",uke:{p:[0,.86,-.18],r:[0,30,0],fl:W(.13,-.25),fr:{l:[-.03,-.5,-.66]},hl:"tori.sleeveR",hr:"tori.lapelL"},tori:{p:[0,.98,-.6],fl:W(.2,-.7),fr:W(-.2,-.6)},lab:[{at:"uke.kneeR",t:"Uke's uchi-mata leg comes in"}]},
   {d:.7,step:"Tai-sabaki",cap:"s",tori:{p:[.15,.98,-.6],r:[-25,0,0],fr:W(-.05,-.8),tw:-15},lab:[{at:"tori.hipL",t:"Turn the hips: let the leg slip through"}]},
   {d:.7,step:"Throw",cap:"p",tori:{tw:-40,ln:15,hl:{c:[-.4,-.3,.2]}},uke:{p:[-.25,1.1,-.6],r:[-30,120,20],...LEGS},lab:[{at:"tori.handL",t:"Pull uke on through in a circle"}]},
   {d:.8,step:"Landing",cap:"n",uke:{p:[-.5,.15,-1.15],r:[-30,265,0],fl:{l:[-.14,-.88,.1]},fr:{l:[.14,-.88,.1]},hl:{c:[-.55,-.2,0]},hr:{c:[.3,.2,.35]}}}]}),
 "j-deashiharai":()=>sweep({ukeStep:W(.15,.15,.12),footT:"Uke's advancing foot",step:{p:[-.05,.98,-.45],fr:W(-.25,-.6)},hit:{p:[-.1,.98,-.45],r:[-20,0,10],fl:{m:"uke.ankleR",o:[-.05,0,0]},fyl:90},hitT:"Sole sweeps the foot before weight lands",ukeHit:{fr:W(-.12,.15,.15)}}),
 "j-hizaguruma":()=>sweep({step:{p:[-.05,.98,-.45],r:[-30,0,0],fr:W(-.4,-.38)},stepT:"Mae-sabaki: open the hips",hit:{r:[-45,0,15],fl:{m:"uke.kneeR",o:[.06,-.05,-.05]},fyl:60},hitAt:"tori.footL",hitT:"Sole on the outside of uke's knee",flip:-20,side:70,fall:[.8,.2]}),
 "j-sasae":()=>sweep({step:{p:[-.12,.98,-.25],r:[-40,0,0],fr:W(-.2,-.05),fyr:-60},stepT:"Right foot in front of uke's left foot, pivot",hit:{r:[-55,0,15],fl:{m:"uke.ankleR",o:[.02,0,-.08]},fyl:50},hitAt:"tori.footL",hitT:"Sole blocks the front of uke's right ankle",fall:[.8,.2]}),
 "j-okuriashi":()=>sweep({kz:[.45,.25,0],ukeStep:W(.3,.4),footT:"Uke stepping sideways",step:{p:[-.15,.98,-.45],fr:W(-.3,-.45),fl:W(.05,-.5)},stepT:"Move sideways with uke",hit:{r:[-20,0,15],fl:{m:"uke.ankleL",o:[-.06,0,0]},fyl:90},hitT:"Sweep the trailing foot into the leading foot",ukeHit:{fl:W(.15,.48,.15),fr:W(.4,.42,.2)},side:85,flip:-10,fall:[.85,.35]}),
 "j-haraitsurikomi":()=>sweep({step:{p:[-.08,.98,-.35],r:[-30,0,0],fr:W(-.3,-.3)},hit:{r:[-40,0,15],fl:{m:"uke.ankleR",o:[.03,.02,-.1]},fyl:40},hitT:"Sweep the front of the advanced ankle",fall:[.75,.0]}),
 "j-osotogari":()=>rear({step:{p:[.18,.97,.05],r:[0,0,0],ln:15,fl:W(.38,.3)},stepAt:"tori.footL",stepT:"Step deep beside uke's right foot",
   reach:{fr:{m:"uke.kneeR",o:[0,.05,.22]},ln:20},legAt:"tori.kneeR",legT:"Swing the leg past, behind uke's thigh",
   reap:{r:[0,50,0],ln:20,fr:{l:[0,-.3,-.75]}},reapT:"Reap back, head down like a see-saw",ukeReap:{fr:{l:[.1,-.6,.45]}},ne:null,
   after:{p:[.15,.9,.35],r:[0,0,0],ln:30,fl:W(.4,.35),fr:W(.0,.55),hl:"uke.sleeveR",kp:[0,0,1]},fall:[.2,1.05]}),
 "j-ouchigari":()=>rear({kz:[-.25,0,.4],heel:"uke.ankleL",step:{p:[0,.95,.0],ln:12,fl:W(.12,-.12)},stepAt:"tori.footL",stepT:"Step in close",
   reach:{fr:{m:"uke.ankleL",o:[.05,.12,.06]},kp:[-.5,0,1]},legAt:"tori.footR",legT:"Calf hooks uke's left leg from inside",
   reap:{fr:{w:[-.45,.25,.35]},ln:18},reapT:"Reap in a circle out to the side",ukeReap:{fl:W(-.55,.38,.2),p:[-.15,.85,.6]},fall:[-.25,1.0],roll:-8,
   after:{p:[-.1,.6,.55],r:[0,25,0],ln:25,fl:W(.15,.15),fr:W(-.25,.2),hl:"uke.sleeveR",kp:[0,-.5,1]}}),
 "j-kosotogari":()=>rear({step:{p:[.2,.97,-.15],r:[-20,0,0],fr:W(.0,-.2)},stepAt:"tori.footR",stepT:"Step to uke's right side",
   reach:{fl:{m:"uke.ankleR",o:[.0,0,.08]},fyl:-60},legAt:"tori.footL",legT:"Sole behind uke's right heel",
   reap:{fl:W(.2,-.05,.15)},reapT:"Reap toward uke's toes",ukeReap:{fr:W(.18,-.05,.18)},fall:[.3,1.0]}),
 "j-kouchigari":()=>rear({step:{p:[.0,.95,-.15],fl:W(.15,-.25)},stepAt:"tori.footL",stepT:"Step in, between uke's feet",
   reach:{fr:{m:"uke.ankleR",o:[-.06,0,.04]},fyr:90},legAt:"tori.footR",legT:"Sole hooks uke's right heel from inside",
   reap:{fr:W(.12,.05,.12),ln:18},reapT:"Reap toward uke's toes, sole on the mat",ukeReap:{fr:W(.15,.02,.15)},fall:[.15,1.0]}),
 "j-osotoguruma":()=>rear({step:{p:[.2,.97,.05],ln:15,fl:W(.4,.3)},stepAt:"tori.footL",stepT:"Step deep beside uke",
   reach:{fr:{w:[-.4,.35,.65]},ln:25},legAt:"tori.kneeR",legT:"Leg stretched behind both of uke's legs",
   reap:{r:[0,35,0]},reapT:"Wheel uke backward over the leg",fall:[.1,1.05]}),
 "j-kosotogake":()=>rear({step:{p:[.15,.96,.05],ln:20,fr:W(.0,.1)},stepAt:"tori.footR",stepT:"Step in close to uke's right side",
   reach:{fl:{m:"uke.ankleR",o:[.03,.06,.07]},fyl:-90},legAt:"tori.footL",legT:"Hook (don't sweep) behind the heel",
   reap:{ln:35},reapT:"Drive your chest into uke",fall:[.3,.95]}),
 "j-tomoenage":()=>sacrifice({entry:{p:[0,.9,-.05],fl:W(.0,.15)},entryT:"Step deep between uke's feet",
   drop:{p:[0,.2,.0],r:[0,-40,0],ln:20,fl:W(.15,-.35),fr:{m:"uke.belly"},kp:[0,.5,1],hl:"uke.sleeveR",hr:"uke.lapelL"},dropT:"Sit close to your heel; foot on uke's belt",
   ukeDrop:{p:[0,1.0,.22],r:[180,40,0]},roll:{p:[0,.15,.0],r:[0,-90,0],fr:{l:[.05,.3,.1]},ln:0},rollOver:true,ukeAir:{p:[0,1.3,-.5],r:[180,140,0],...LEGS},airV:[0,.1,-.6],
   land:[0,.15,-1.15],end:{p:[0,.15,-.05],fr:{l:[.12,-.88,.1]},fl:{l:[-.12,-.88,.1]}},
   neK:xfKey({d:1.1,step:"Into ne-waza",cap:"n",tori:G.yokoshiho.tori,uke:G.yokoshiho.uke,lab:G.yokoshiho.lab},true,[0,-1.15])}),
 "j-sumigaeshi":()=>sacrifice({entry:{p:[0,.85,-.15],ln:20,hr:"uke.back"},entryT:"Arm over uke's back",
   drop:{p:[0,.25,-.05],r:[0,-45,0],ln:15,fr:{m:"uke.kneeL",o:[0,0,.08]},fl:W(.15,-.4),kp:[0,.5,1]},dropT:"Instep hooks behind uke's knee",
   roll:{p:[0,.15,-.05],r:[0,-90,0],fr:{l:[.05,.2,.25]}},rollOver:true,land:[0,.15,-1.2],
   neK:xfKey({d:1.1,step:"Into ne-waza",cap:"n",tori:G.yokoshiho.tori,uke:G.yokoshiho.uke,lab:G.yokoshiho.lab},true,[0,-1.2])}),
 "j-uranage":()=>sacrifice({kz:[0,.3,0],entry:{p:[.15,.85,.25],r:[180,0,0],fl:W(.35,.25),fr:W(0,.5),hl:"uke.waistL",hr:"uke.belt",ln:-5},entryAt:"tori.pelvis",entryT:"Step behind uke, hips low",
   drop:{p:[.15,.75,.3],ln:-25},dropT:"Lift uke onto your chest",dropAt:"tori.chest",ukeDrop:{p:[.1,1.35,.2],r:[180,-20,0],...LEGS},
   roll:{p:[.15,.2,.6],r:[180,-85,0],ln:0},ukeAir:{p:[.15,1.1,.95],r:[180,-130,0],...LEGS},airV:[0,.1,.5],
   land:[.15,.15,1.4],landPitch:-265,end:{},neK:null}),
 "j-yokootoshi":()=>sacrifice({kz:[.4,0,0],entry:{p:[-.05,.95,-.3],fl:W(.35,.0)},entryT:"Left leg slides across in front of uke's right foot",
   drop:{p:[.25,.2,-.1],r:[-90,0,-80],fl:W(.55,.2)},dropT:"Drop beside uke, not in front",dropAt:"tori.hipL",ukeDrop:{p:[.25,.9,.35],r:[180,10,40]},
   ukeAir:{p:[.6,.8,.2],r:[180,20,90],...LEGS},airV:[.4,0,0],land:[.95,.15,.2],landPitch:265,end:{}}),
 "j-taniotoshi":()=>sacrifice({kz:[.2,-.1,.4],entry:{p:[.25,.9,.1],fl:W(.45,.2)},entryT:"Step around behind uke",
   drop:{p:[.35,.2,.4],r:[-90,0,-80],fl:W(-.15,.75)},dropT:"Left leg behind both of uke's legs",dropAt:"tori.kneeL",ukeDrop:{p:[.1,.85,.55],r:[180,-25,0]},
   ukeAir:{p:[.05,.7,.85],r:[180,-60,0],...LEGS},airV:[0,-.2,.4],land:[.0,.15,1.15],landPitch:-90,end:{}}),
 "j-ukiwaza":()=>sacrifice({kz:[.35,0,-.3],entry:{p:[0,.95,-.35]},entryT:"Catch uke stepping forward",
   drop:{p:[.15,.2,-.25],r:[-90,0,-80],fl:W(.55,.25)},dropT:"Left leg stretched out in front of uke's right foot",dropAt:"tori.footL",
   ukeAir:{p:[.55,.95,-.3],r:[150,110,0],...LEGS},airV:[.4,0,-.3],land:[.8,.15,-.7],end:{}}),
 "j-yokowakare":()=>sacrifice({entry:{p:[0,.95,-.3]},entryT:"Uke moving forward",
   drop:{p:[.0,.2,-.05],r:[-90,0,-80],fl:W(.45,.35),fr:W(.45,.2)},dropT:"Throw your body sideways, legs across in front",dropAt:"tori.footL",
   ukeAir:{p:[.3,1.0,-.35],r:[160,120,0],...LEGS},land:[.4,.15,-1.0],end:{}}),
 "j-yokoguruma":()=>sacrifice({entry:{p:[0,.9,-.1],ln:25,hr:"uke.back"},entryT:"Arm over uke's back as uke bends forward",
   drop:{p:[.05,.2,.25],r:[-90,0,-80],fr:W(-.05,.75)},dropT:"Right leg slides between uke's legs",dropAt:"tori.footR",ukeDrop:{p:[0,.9,.3],r:[180,55,0]},
   ukeAir:{p:[0,1.1,-.2],r:[180,140,30],...LEGS},land:[.1,.15,-.8],end:{}}),
 "j-yokogake":()=>sacrifice({kz:[.4,0,0],entry:{p:[-.05,.95,-.35]},entryT:"Load uke's weight onto the right foot",
   drop:{p:[.2,.2,-.15],r:[-90,0,-80],fl:{m:"uke.ankleR",o:[.05,0,0]}},dropT:"Sweep the right ankle out sideways as you fall",dropAt:"tori.footL",ukeDrop:{p:[.25,.9,.35],r:[180,0,40],fr:W(-.05,.45,.15)},
   ukeAir:{p:[.55,.75,.3],r:[180,10,90],...LEGS},land:[.9,.15,.3],landPitch:265,end:{}}),
};

/* ---------- groundwork: static holds animate from kneeling to finished hold ---------- */
function groundAnim(name,labels,finish){const g=G[name];
 const entryT={p:[-.7,.55,.1],r:[90,10,0],ln:10,sd:0,tw:0,fl:W(-1.15,.25),fr:W(-1.15,-.2),hl:{c:[-.2,-.4,.3]},hr:{c:[.2,-.4,.3]},kp:[0,-1,.5]};
 const k=[{d:.8,step:"Start",cap:"e",tori:entryT,uke:g.uke,lab:[{at:"uke.chest",t:"Uke on their back"}]},
  {d:1.1,step:"Position",cap:"d",tori:g.tori,uke:g.uke,lab:labels||g.lab}];
 if(finish)k.push(Object.assign({d:.9,step:"Finish",cap:"p"},finish));
 return{start:{tori:{...entryT},uke:{...g.uke}},keys:k,cam:[55,30,3.8],tgt:[-.2,.25,-.2]}}
function staticAnim(name,labels,finish,opts){const g=G[name];
 const k=[{d:.8,step:"Position",cap:"d",tori:g.tori,uke:g.uke,lab:labels||g.lab}];if(finish)k.push(Object.assign({d:1,step:"Finish",cap:"p"},finish));
 return Object.assign({start:{tori:{...g.tori},uke:{...g.uke}},keys:k,cam:[55,28,3.8],tgt:[0,.3,.1]},opts||{})}

Object.assign(J,{
 "j-kesa":()=>groundAnim("kesa"),"j-kuzurekesa":()=>groundAnim("kuzurekesa"),"j-ushirokesa":()=>groundAnim("ushirokesa"),
 "j-katagatame":()=>groundAnim("katagatame"),"j-kamishiho":()=>groundAnim("kamishiho"),"j-kuzurekamishiho":()=>groundAnim("kuzurekami"),
 "j-yokoshiho":()=>groundAnim("yokoshiho"),"j-tateshiho":()=>groundAnim("tateshiho"),"j-ukigatame":()=>groundAnim("ukigatame"),"j-uragatame":()=>groundAnim("uragatame"),
 "j-namijuji":()=>staticAnim("tateshiho",[{at:"tori.handR",t:"Thumbs inside, deep in the collar"},{at:"tori.handL",t:"Arms crossed"}],{tori:{ln:45,hl:"uke.collarR",hr:"uke.collarL"},lab:[{at:"tori.elbowR",t:"Close the elbows, head down beside uke's"}]}),
 "j-gyakujuji":()=>staticAnim("tateshiho",[{at:"tori.handR",t:"Fingers inside the collar, palms up"}],{tori:{ln:45,hl:"uke.collarR",hr:"uke.collarL"},lab:[{at:"tori.elbowL",t:"Elbows down and out"}]}),
 "j-katajuji":()=>staticAnim("tateshiho",[{at:"tori.handR",t:"One thumb-in, one fingers-in"}],{tori:{ln:45,hl:"uke.collarR",hr:"uke.collarL"},lab:[{at:"tori.head",t:"Forehead toward the mat beside uke"}]}),
 "j-ryotejime":()=>staticAnim("tateshiho",[{at:"tori.handR",t:"Both hands in the collar, not crossed"}],{tori:{ln:40,hl:"uke.collarL",hr:"uke.collarR"},lab:[{at:"tori.handL",t:"Rotate wrists in, elbows down"}]}),
 "j-tsukkomijime":()=>staticAnim("tateshiho",[{at:"tori.handR",t:"Lapel grip"}],{tori:{ln:40,hr:"uke.neckL"},lab:[{at:"tori.handR",t:"Thrust lapel into the side of the neck"}]}),
 "j-sodeguruma":()=>staticAnim("tateshiho",[{at:"tori.handR",t:"Hand behind the head grips own sleeve"}],{tori:{ln:45,hr:"uke.headBack",hl:"uke.neck"},lab:[{at:"tori.handL",t:"Forearm blade across the throat"}]}),
 "j-hadakajime":()=>staticAnim("back",[{at:"tori.handR",t:"Forearm across the throat, no gi"},{at:"tori.footL",t:"Control the body with the legs"}],{tori:{ln:28,hd:10},lab:[{at:"tori.elbowR",t:"Chest forward, elbows squeeze"}]}),
 "j-okurierijime":()=>staticAnim("turtle",[{at:"tori.handL",t:"Deep thumb-in grip on the far collar"}],{tori:{hl:"uke.collarL",hr:"uke.lapelL",ln:30},lab:[{at:"tori.handR",t:"Other hand pulls the lapel down"}]}),
 "j-katahajime":()=>staticAnim("turtle",[{at:"tori.handL",t:"Collar grip first"}],{tori:{hl:"uke.collarL",hr:"uke.neckBack",ln:30},uke:{hl:{c:[-.2,.4,.15]}},lab:[{at:"uke.handL",t:"Lift uke's arm high"},{at:"tori.handR",t:"Push the back of the neck"}]}),
 "j-katatejime":()=>staticAnim("turtle",[{at:"tori.handL",t:"Deep collar grip"}],{tori:{hl:"uke.neckL",ln:30},lab:[{at:"tori.elbowL",t:"Forearm presses the side of the neck"}]}),
 "j-sankakujime":()=>staticAnim("triangle",null,{tori:{hd:30},uke:{ln:30},lab:[{at:"tori.kneeL",t:"Squeeze the knees, cut the angle"}]}),
 "j-dojime":()=>staticAnim("guard",[{at:"tori.footL",t:"Legs around the trunk (banned in competition)"}]),
 "j-udegarami":()=>staticAnim("yokoshiho",[{at:"tori.handL",t:"Figure-four grip on the wrist"}],{tori:{hl:"uke.cuffR",hr:"uke.cuffR"},uke:{hr:W(-.35,-.5,.15)},lab:[{at:"uke.handR",t:"Pin the wrist, elbow at 90°"},{at:"tori.elbowR",t:"Slide the wrist down, lift the elbow"}]}),
 "j-juji":()=>staticAnim("juji",null,{tori:{p:[-.4,.2,-.42]},lab:[{at:"tori.pelvis",t:"Hips up slowly to finish"}]}),
 "j-udegatame":()=>staticAnim("guard",[{at:"uke.handR",t:"Uke's wrist trapped on your neck"}],{uke:{hr:"tori.neckL"},tori:{hl:"uke.elbowR",hr:"uke.elbowR"},lab:[{at:"tori.handR",t:"Both hands press the elbow in"}]}),
 "j-hizagatame":()=>staticAnim("guard",[{at:"uke.handR",t:"Wrist trapped in your armpit"}],{uke:{hr:"tori.armpitL"},tori:{fr:{m:"uke.elbowR"},kp:[.6,.3,1]},lab:[{at:"tori.kneeR",t:"Knee on the outside of the elbow"}]}),
 "j-wakigatame":()=>({start:startStand(),cam:[55,14,4.6],tgt:[0,.7,0],keys:[GRIP,{d:1,step:"Position",cap:"d",tori:{p:[.1,.9,-.25],r:[-60,0,0],ln:30,hl:"uke.cuffR",hr:"uke.cuffR"},uke:{p:[0,.9,.35],r:[180,20,0],hr:{c:[.25,-.05,.55]}},lab:[{at:"tori.armpitL",t:"Armpit presses down on uke's elbow"},{at:"tori.handL",t:"Both hands on the wrist"}]},
   {d:.9,step:"Finish",cap:"r",tori:{ln:40},uke:{p:[0,.75,.3],r:[180,40,0]},lab:[{at:"tori.head",t:"Control: never fall straight to the mat"}]}]}),
 "j-haragatame":()=>staticAnim("turtle",[{at:"tori.belly",t:"Stomach presses on the elbow"}],{uke:{hr:{c:[.3,-.3,-.1]}},tori:{hl:"uke.cuffR",hr:"uke.cuffR"}}),
 "j-ashigatame":()=>staticAnim("juji",[{at:"tori.kneeR",t:"Leg presses over the elbow"}]),
 "j-tegatame":()=>staticAnim("yokoshiho",[{at:"tori.handL",t:"Hands press the straight arm"}],{uke:{hr:{c:[.15,.4,.3]}},tori:{hl:"uke.elbowR",hr:"uke.cuffR"}}),
 "j-sankakugatame":()=>staticAnim("triangle",[{at:"tori.handR",t:"From the triangle, extend the trapped arm"}],{uke:{hr:{c:[.2,-.1,.55]}},tori:{hr:"uke.cuffR"}}),
 "j-ashigarami":()=>staticAnim("guard",[{at:"tori.footL",t:"Leg entanglement: banned in competition"}]),
 "j-tr-principles":()=>J["j-seoinage"](),"j-tr-kesa":()=>J["j-ogoshi"](),"j-tr-juji":()=>J["j-ipponseoi"](),
 "j-tr-turtle":()=>staticAnim("turtle",null,{tori:{hl:"uke.collarL",hr:"uke.lapelL",ln:30},lab:[{at:"tori.handR",t:"Okuri-eri-jime, or roll uke over"}]}),
 "j-tr-sankaku":()=>staticAnim("turtle",[{at:"tori.footR",t:"Leg in under uke's near arm"}],{tori:{p:[.05,.3,.0],r:[180,-60,-30],fl:{m:"uke.neckR"},fr:{m:"uke.armpitL"},kp:[0,1,.5]},uke:{p:[0,.3,.35],r:[180,40,-40]},lab:[{at:"tori.kneeL",t:"Lock the triangle, roll uke over"}]}),
 "j-tr-defend":()=>staticAnim("guard",[{at:"tori.footL",t:"Turn to face uke, legs between you"},{at:"tori.handL",t:"Grip the sleeve, stop the follow-up"}]),
 "j-tr-sacrifice":()=>J["j-tomoenage"](),
});

/* ---------- fundamentals ---------- */
const solo=(keys,o)=>Object.assign({solo:true,start:{tori:{...T0(),p:[0,.98,0],fl:W(.16,-.05),fr:W(-.16,.05),hl:{c:[-.25,-.55,.15]},hr:{c:[.25,-.55,.15]}}},keys,cam:[40,22,4.2],tgt:[0,.6,0]},o||{});
Object.assign(J,{
 "j-kuzushi":()=>{const dirs=[["Mae (forward)",[0,0,-1]],["Migi-mae-sumi (right-front)",[.7,0,-.7]],["Migi-yoko (right side)",[1,0,0]],["Migi-ushiro-sumi (right-back)",[.7,0,.7]],["Ushiro (back)",[0,0,1]],["Hidari-ushiro-sumi (left-back)",[-.7,0,.7]],["Hidari-yoko (left side)",[-1,0,0]],["Hidari-mae-sumi (left-front)",[-.7,0,-.7]]];
  const keys=[GRIP];for(const[n,v]of dirs){const pitch=-v[2]*16,roll=v[0]*16;keys.push({d:1,step:n,cap:null,uke:{p:[v[0]*.08,1.0,.45+v[2]*.08],r:[180,pitch,roll]},arr:[{p:"uke.chest",v:[v[0]*.5,.05,v[2]*.5]}],lab:[{at:"uke.chest",t:n}]});keys.push({d:.5,step:n,uke:{p:[0,.98,.45],r:[180,0,0]}})}
  return{start:startStand(),keys,cam:[30,40,4.4],tgt:[0,.6,.2]}},
 "j-taisabaki":()=>solo([
  {d:.8,step:"Shizen-hontai",lab:[{at:"tori.footR",t:"Start: natural stance"}]},
  {d:.9,step:"Mae-sabaki",tori:{p:[-.1,.98,.25],r:[-90,0,0],fr:W(-.35,.35),fyr:-90,fyl:-90},lab:[{at:"tori.footR",t:"Right foot steps forward, turn 90°"}]},
  {d:.6,step:"Reset",tori:{p:[0,.98,0],r:[0,0,0],fl:W(.16,-.05),fr:W(-.16,.05),fyr:null,fyl:null}},
  {d:.9,step:"Ushiro-sabaki",tori:{p:[.0,.98,-.15],r:[90,0,0],fr:W(-.1,-.4),fyr:90,fyl:90},lab:[{at:"tori.footR",t:"Right foot steps back, turn 90°"}]},
  {d:.6,step:"Reset",tori:{p:[0,.98,0],r:[0,0,0],fl:W(.16,-.05),fr:W(-.16,.05),fyr:null,fyl:null}},
  {d:.7,step:"Mae-mawari: step 1",tori:{p:[-.05,.95,.25],r:[-90,0,0],fr:W(.0,.4),fyr:180},lab:[{at:"tori.footR",t:"1: right foot steps across in front"}]},
  {d:.8,step:"Mae-mawari: step 2",tori:{p:[0,.9,.35],r:[-180,0,0],fl:W(-.16,.3),fr:W(.16,.42),fyr:null},lab:[{at:"tori.footL",t:"2: left foot swings behind, now facing back (180°)"}]},
  {d:.6,step:"Reset",tori:{p:[0,.98,0],r:[0,0,0],fl:W(.16,-.05),fr:W(-.16,.05)}},
  {d:.7,step:"Ushiro-mawari: step 1",tori:{p:[0,.95,-.15],r:[-90,0,0],fl:W(-.2,-.3),fyl:180},lab:[{at:"tori.footL",t:"1: left foot steps back behind the right"}]},
  {d:.8,step:"Ushiro-mawari: step 2",tori:{p:[-.05,.9,-.1],r:[-180,0,0],fr:W(.12,0),fl:W(-.2,-.08),fyl:null},lab:[{at:"tori.footR",t:"2: pivot on the right foot, spin 180°"}]},
  {d:.6,step:"Reset",tori:{p:[0,.98,0],r:[0,0,0],fl:W(.16,-.05),fr:W(-.16,.05)}},
  {d:.6,step:"Tsugi-ashi",tori:{p:[0,.96,.3],fr:W(-.16,.4)},lab:[{at:"tori.footR",t:"Lead foot slides forward…"}]},
  {d:.6,step:"Tsugi-ashi",tori:{fl:W(.16,.25)},lab:[{at:"tori.footL",t:"…trailing foot follows, never passes"}]},
  {d:.6,step:"Ayumi-ashi",tori:{p:[0,.96,.6],fl:W(.16,.8)},lab:[{at:"tori.footL",t:"Ayumi-ashi: normal walking steps"}]}],
  {prints:[]}),
 "j-kumikata":()=>({start:startStand(),cam:[55,12,3.6],tgt:[0,1,0],keys:[
  {d:1.3,step:"Standard grip",lab:[{at:"tori.handL",t:"Left hand: sleeve at the elbow"},{at:"tori.handR",t:"Right hand: lapel at collarbone height"}]},
  {d:1.3,step:"Kenka-yotsu",uke:{hl:"tori.lapelR",hr:"tori.sleeveL",fl:W(-.16,.4),fr:W(.16,.53)},lab:[{at:"uke.handL",t:"Uke left-handed: lapels clash"},{at:"tori.handR",t:"Win the lapel-hand battle first"}]},
  {d:1.3,step:"High collar",uke:{hl:"tori.sleeveR",hr:"tori.lapelL",fl:W(-.16,.53),fr:W(.16,.4)},tori:{hr:"uke.collarL"},lab:[{at:"tori.handR",t:"Back-of-collar: controls uke's head"}]},
  {d:1.3,step:"Sleeve-end grip",tori:{hr:"uke.lapelL",hl:"uke.cuffR"},lab:[{at:"tori.handL",t:"Pistol grip on the sleeve end"}]},
  {d:1.3,step:"Belt grip",tori:{hl:"uke.sleeveR",hr:"uke.beltBack"},lab:[{at:"tori.handR",t:"Belt grip: attack straight away"}]},
  {d:1.3,step:"Cross grip",tori:{hr:"uke.lapelR",hl:"uke.sleeveR"},lab:[{at:"tori.handR",t:"Cross grip: attack straight away"}]},
  {d:1.3,step:"Grip break",tori:{hr:{c:[.2,-.45,.25]},hl:"uke.cuffL"},uke:{hr:{c:[.25,-.4,.3]}},lab:[{at:"tori.handL",t:"Strip uke's grip, then re-grip"}]}]}),
 "j-ukemi":()=>solo([
  {d:.8,step:"Ushiro-ukemi",lab:[{at:"tori.head",t:"Tuck the chin"}]},
  {d:.8,step:"Ushiro-ukemi",tori:{p:[0,.45,-.15],ln:30,fl:W(.16,.15),fr:W(-.16,.15),kp:[0,0,1]},lab:[{at:"tori.pelvis",t:"Sit low, close to the heels"}]},
  {d:.8,step:"Ushiro-ukemi",tori:{p:[0,.15,-.3],r:[0,-75,0],ln:25,hd:40,fl:{l:[-.14,-.6,.4]},fr:{l:[.14,-.6,.4]},hl:{c:[-.5,-.2,0]},hr:{c:[.5,-.2,0]}},lab:[{at:"tori.handL",t:"Slap the mat at ~45°"},{at:"tori.back",t:"Round the back"}]},
  {d:.8,step:"Yoko-ukemi",tori:{p:[0,.98,0],r:[0,0,0],ln:5,hd:0,fl:W(.16,-.05),fr:W(-.16,.05),hl:{c:[-.25,-.55,.15]},hr:{c:[.25,-.55,.15]}}},
  {d:.9,step:"Yoko-ukemi",tori:{p:[-.25,.15,0],r:[0,-15,-80],ln:20,hd:40,fl:{l:[-.25,-.8,.2]},fr:{l:[.2,-.75,.35]},hr:{c:[.55,-.1,0]},hl:{c:[-.2,-.3,.35]}},lab:[{at:"tori.handR",t:"One-arm slap, side down"},{at:"tori.footL",t:"Legs apart, not crossed"}]},
  {d:.8,step:"Mae-ukemi",tori:{p:[0,.98,0],r:[0,0,0],ln:5,hd:0,fl:W(.16,-.05),fr:W(-.16,.05),hl:{c:[-.25,-.55,.15]},hr:{c:[.25,-.55,.15]}}},
  {d:.9,step:"Mae-ukemi",tori:{p:[0,.3,-.4],r:[0,80,0],ln:0,hd:-50,fl:W(.15,-1.1,.1),fr:W(-.15,-1.1,.1),hl:W(.25,.3),hr:W(-.25,.3),kp:[0,1,0]},lab:[{at:"tori.handL",t:"Land on forearms and palms"},{at:"tori.head",t:"Head turned, knees off the mat"}]}]),
 "j-shisei":()=>solo([
  {d:1,step:"Shizen-hontai",lab:[{at:"tori.footL",t:"Feet shoulder-width"},{at:"tori.kneeR",t:"Knees soft"}]},
  {d:1,step:"Migi-shizentai",tori:{fr:W(-.16,.25)},lab:[{at:"tori.footR",t:"Right foot forward"}]},
  {d:1,step:"Jigo-hontai",tori:{p:[0,.72,0],ln:10,fl:W(.4,-.05),fr:W(-.4,.05),kp:[0,0,1]},lab:[{at:"tori.pelvis",t:"Wide and low: defensive"}]}]),
});
J["j-tsukuri"]=()=>{const a=turnIn({arm:"seoi",hip:.66,gap:.16});a.keys[1].lab=[{at:"tori.handL",t:"Kuzushi: break the balance"}];a.keys[3].lab=[{at:"tori.hipR",t:"Tsukuri: fit in under the broken balance"}];a.keys[4].lab=[{at:"tori.kneeR",t:"Kake: commit and finish"}];return a};
J["j-training"]=()=>{const a=turnIn({arm:"seoi",hip:.66,gap:.16,ne:null});const ks=a.keys.slice(0,4);const back={d:.6,step:"Uchikomi rep",tori:T0(),uke:U0()};
 a.keys=[...ks,back,ks[1],ks[2],ks[3],back,ks[2],ks[3]];a.keys[4].lab=[{at:"tori.hipR",t:"Uchikomi: enter to the point of kake, return, repeat"}];return a};

/* ---------- BJJ ---------- */
const B={
 "rnc":()=>staticAnim("back",null,{tori:{ln:28},lab:[{at:"tori.elbowR",t:"Elbow under the chin; squeeze"}]}),
 "armbar":()=>staticAnim("guard",[{at:"tori.handL",t:"Control the wrist"}],{tori:{r:[60,-90,0],fl:{m:"uke.neckL",o:[0,.1,0]},fr:{m:"uke.chest",o:[0,.05,0]},hl:"uke.cuffR",hr:"uke.cuffR"},uke:{hr:{c:[.1,-.2,.55]}},lab:[{at:"tori.footR",t:"Foot on the hip, pivot perpendicular"},{at:"uke.handR",t:"Thumb up; lift the hips"}]}),
 "triangle":()=>staticAnim("triangle",null,{uke:{ln:30},lab:[{at:"tori.kneeL",t:"Cut the angle, squeeze"}]}),
 "kimura":()=>staticAnim("guard",[{at:"tori.handL",t:"Grip the wrist first"}],{tori:{r:[40,-70,0],hl:"uke.cuffR",hr:"uke.cuffR"},uke:{hr:{c:[.25,-.5,-.1]}},lab:[{at:"tori.handR",t:"Figure-four, rotate toward uke's head"}]}),
 "americana":()=>J["j-udegarami"](),
 "guillotine":()=>staticAnim("guard",[{at:"tori.handR",t:"Forearm under the chin"}],{tori:{r:[0,-75,0],hr:"uke.neck",hl:"uke.neckBack",ln:30},uke:{p:[0,.5,.45],r:[180,55,0]},lab:[{at:"tori.belly",t:"Close guard, crunch forward"}]}),
 "crosscollar":()=>staticAnim("guard",[{at:"tori.handR",t:"First hand deep, thumb in"}],{tori:{hl:"uke.collarR",hr:"uke.collarL",ln:20},lab:[{at:"tori.elbowL",t:"Pull elbows to the mat"}]}),
 "bowarrow":()=>staticAnim("back",[{at:"tori.handR",t:"Deep collar grip"}],{tori:{hl:"uke.kneeL",r:[150,-30,0]},uke:{r:[180,-10,-20],hl:"tori.handR",hr:{c:[.32,-.35,.15]}},lab:[{at:"tori.handL",t:"Grab the pant leg, stretch out"}]}),
 "anklelock":()=>staticAnim("standOverGuard",[{at:"tori.handR",t:"Wrist under the Achilles"}],{tori:{p:[0,.3,.25],r:[0,-30,0],fl:{m:"uke.thighR"},fr:{m:"uke.hipR"},hl:"uke.ankleR",hr:"uke.ankleR"},uke:{p:[0,.25,1.2],r:[180,-80,0],fr:{m:"tori.armpitR"},fl:W(-.3,.4)},lab:[{at:"tori.kneeL",t:"Pinch the knees"},{at:"tori.chest",t:"Arch back, chest up"}]}),
 "darce":()=>staticAnim("turtle",[{at:"tori.handR",t:"Thread under the arm and neck"}],{tori:{hr:"uke.neckL",hl:"uke.back"},lab:[{at:"tori.elbowR",t:"Lock on your biceps, walk toward the head"}]}),
 "omoplata":()=>staticAnim("guard",[{at:"tori.footR",t:"Leg over the shoulder"}],{tori:{r:[70,-90,0],fr:{m:"uke.shoulderR",o:[0,.15,0]},fl:{m:"uke.back"}},uke:{p:[0,.45,.55],r:[180,70,0]},lab:[{at:"tori.handL",t:"Sit up, grab the far hip"}]}),
 "ezekiel":()=>J["j-sodeguruma"](),
 "scissor":()=>({start:{tori:{...G.guard.tori},uke:{...G.guard.uke}},cam:[60,25,4],tgt:[0,.3,.3],keys:[
   {d:.9,step:"Grips",tori:{hl:"uke.sleeveR",hr:"uke.collarL"},lab:[{at:"tori.handR",t:"Collar and sleeve"}]},
   {d:.9,step:"Set up",tori:{r:[-50,-90,0],fl:W(.35,.7),fr:{m:"uke.belly",o:[-.05,0,0]}},lab:[{at:"tori.shinR",t:"Shin across the belly"},{at:"tori.footL",t:"Bottom leg low"}]},
   {d:.8,step:"Sweep",tori:{fl:W(-.3,.8,.15)},uke:{p:[-.3,.6,.45],r:[180,25,-60]},lab:[{at:"tori.footL",t:"Chop low, pull high"}]},
   {d:1,step:"Finish",cap:"n",tori:xf(G.tateshiho.tori,true,[0,.0]),uke:xf(G.tateshiho.uke,true,[0,0]),lab:[{at:"tori.pelvis",t:"Follow to mount"}]}]}),
 "hipbump":()=>({start:{tori:{...G.guard.tori},uke:{...G.guard.uke}},cam:[60,25,4],tgt:[0,.3,.3],keys:[
   {d:.9,step:"Sit up",tori:{p:[0,.25,0],r:[-30,-35,0],hl:W(.25,-.35),fl:W(.3,.6),fr:W(-.3,.7),hr:"uke.shoulderR"},lab:[{at:"tori.handL",t:"Post a hand behind you"}]},
   {d:.8,step:"Bump",tori:{p:[-.05,.4,.2]},uke:{p:[-.25,.55,.5],r:[180,0,-50]},lab:[{at:"tori.hipR",t:"Drive the hip into uke"}]},
   {d:1,step:"Finish",cap:"n",tori:xf(G.tateshiho.tori,true,[0,0]),uke:xf(G.tateshiho.uke,true,[0,0]),lab:[{at:"tori.pelvis",t:"Come up in mount"}]}]}),
 "flower":()=>({start:{tori:{...G.guard.tori},uke:{...G.guard.uke}},cam:[60,25,4],tgt:[0,.3,.3],keys:[
   {d:.9,step:"Grips",tori:{hl:"uke.kneeL",hr:"uke.sleeveR"},lab:[{at:"tori.handL",t:"Grab the far leg"},{at:"tori.handR",t:"Trap the near arm"}]},
   {d:.8,step:"Swing",tori:{fl:{l:[-.4,-.6,.6]},r:[20,-90,0]},uke:{p:[-.2,.7,.5],r:[180,20,-45]},lab:[{at:"tori.footL",t:"Pendulum the leg up high"}]},
   {d:1,step:"Finish",cap:"n",tori:xf(G.tateshiho.tori,true,[0,0]),uke:xf(G.tateshiho.uke,true,[0,0])}]}),
 "butterfly":()=>({start:{tori:{...G.butterfly.tori},uke:{...G.butterfly.uke}},cam:[60,25,4],tgt:[0,.3,.3],keys:[
   {d:.9,step:"Position",lab:G.butterfly.lab},
   {d:.8,step:"Fall",tori:{p:[.15,.18,0],r:[0,-40,-40]},lab:[{at:"tori.shoulderL",t:"Fall to the trapped-arm side"}]},
   {d:.8,step:"Lift",tori:{fr:{l:[.2,-.3,.5]}},uke:{p:[.4,.8,.3],r:[180,30,50]},lab:[{at:"tori.footR",t:"Lift with the hook"}]},
   {d:1,step:"Finish",cap:"n",tori:xf(G.yokoshiho.tori,false,[.5,.3]),uke:xf(G.yokoshiho.uke,false,[.5,.3])}]}),
 "tripod":()=>staticAnim("dlr",[{at:"tori.footR",t:"Foot on the hip"},{at:"tori.footL",t:"Hook behind the heel"}],{tori:{fr:{m:"uke.hipR"},fl:{m:"uke.ankleL",o:[0,0,.08]}},uke:{p:[0,.9,.9],r:[180,-30,0]},lab:[{at:"tori.handL",t:"Push the hip, pull the ankle"}]}),
 "upa":()=>({start:{tori:SUP({hl:"uke.sleeveR",hr:"uke.cuffR"}),uke:xf(G.tateshiho.tori,false,[0,0])},cam:[50,25,4],tgt:[0,.3,0],keys:[
   {d:.9,step:"Trap",tori:{fr:{m:"uke.ankleR",o:[-.1,0,0]}},lab:[{at:"tori.handL",t:"Trap the arm"},{at:"tori.footR",t:"Trap the same-side foot"}]},
   {d:.8,step:"Bridge",tori:{p:[0,.4,0],r:[0,-80,20]},uke:{p:[0,.65,-.15],r:[180,40,-20]},lab:[{at:"tori.pelvis",t:"Bridge high, over your shoulder"}]},
   {d:1,step:"Roll",tori:xf(G.tateshiho.tori,false,[-.3,0]),uke:xf(SUP(),false,[-.3,0]),lab:[{at:"tori.pelvis",t:"Land in uke's guard on top"}]}]}),
 "elbowknee":()=>({start:{tori:SUP(),uke:xf(G.tateshiho.tori,false,[0,0])},cam:[50,25,4],tgt:[0,.3,0],keys:[
   {d:.9,step:"Frame",tori:{hl:"uke.hipL",hr:"uke.hipR"},lab:[{at:"tori.handL",t:"Frame on the hip"}]},
   {d:.9,step:"Shrimp",tori:{p:[.25,.15,.1],r:[40,-90,0],fl:W(.2,.6,.3)},lab:[{at:"tori.pelvis",t:"Shrimp out to one side"}]},
   {d:1,step:"Recover",tori:{fl:{m:"uke.kneeL"},fr:{m:"uke.ankleR"}},lab:[{at:"tori.kneeL",t:"Knee through: half guard, then guard"}]}]}),
 "sideguard":()=>({start:{tori:SUP(),uke:{...G.yokoshiho.tori}},cam:[50,25,4],tgt:[-.2,.3,0],keys:[
   {d:.9,step:"Frames",tori:{hl:"uke.neck",hr:"uke.hipR"},lab:[{at:"tori.handL",t:"Forearm frame on the neck"},{at:"tori.handR",t:"Hand on the hip"}]},
   {d:.9,step:"Shrimp",tori:{p:[.3,.15,0],r:[-30,-90,0]},lab:[{at:"tori.pelvis",t:"Bridge, then shrimp away"}]},
   {d:.9,step:"Recover",tori:{fr:{m:"uke.belly"},kp:[0,1,0]},lab:[{at:"tori.kneeR",t:"Pummel the knee in"}]}]}),
 "backescape":()=>({start:{tori:sw(G.back.uke),uke:sw(G.back.tori)},cam:[-140,22,4.4],tgt:[.1,.3,.1],keys:[
  {d:.9,step:"Back taken",lab:[{at:"uke.handR",t:"Uke's arm around your neck"},{at:"uke.footR",t:"Hooks in"}]},
  {d:1,step:"Hand fight",tori:{hl:"uke.cuffR",hr:"uke.handR",hd:-12},lab:[{at:"tori.handL",t:"Both hands on the choking arm"},{at:"tori.head",t:"Chin down"}]},
  {d:1.1,step:"Hips to the side",tori:{p:[.18,.2,.02],r:[195,-25,0],ln:4},uke:{fr:W(.32,-.12,.1)},lab:[{at:"tori.pelvis",t:"Scoot your hips to the choking-arm side"}]},
  {d:1.2,step:"Shoulders to the mat",tori:{p:[.3,.16,.12],r:[200,-70,0],ln:0,fr:W(.15,-.45),fl:W(.45,-.5)},uke:{p:[0,.2,.3],r:[180,-30,0],fr:W(.3,.05,.1)},lab:[{at:"tori.shoulderL",t:"Back of your shoulders to the mat beside them"}]},
  {d:1.2,step:"Turn in",tori:{p:[.22,.3,.12],r:[0,85,90],hl:"uke.collarL",hr:"uke.beltL",fl:W(.5,-.3,.08),fr:W(.3,-.45,.08),kp:[0,0,1]},uke:{p:[0,.18,.32],r:[180,-75,0],fl:W(-.25,-.25,.15),fr:W(.25,-.1,.2)},lab:[{at:"tori.chest",t:"Turn your chest towards them"}]},
  {d:1.3,step:"On top",cap:"n",tori:xf(sw(G.guard.uke),true,[0,.3]),uke:xf(sw(G.guard.tori),true,[0,.3]),lab:[{at:"tori.pelvis",t:"Come up on top in their guard"}]}]}),
 "hitchhiker":()=>({start:{tori:{...G.juji.uke},uke:{...G.juji.tori}},cam:[50,30,4],tgt:[-.2,.2,-.2],keys:[
   {d:.9,step:"Thumb",lab:[{at:"tori.handR",t:"Thumb toward the mat"}]},
   {d:.9,step:"Rotate",tori:{r:[-70,-80,30],p:[.1,.2,.2]},lab:[{at:"tori.pelvis",t:"Rotate toward uke's feet"}]},
   {d:.9,step:"Up",tori:{p:[.2,.55,.4],r:[-90,40,0],fl:W(.2,.9),fr:W(.4,.85),kp:[0,-1,.5]},lab:[{at:"tori.head",t:"Come up on top"}]}]}),
 "toreando":()=>({start:{tori:xf(G.standOverGuard.uke,true,[0,0]),uke:xf(G.standOverGuard.tori,true,[0,0])},cam:[50,25,4.4],tgt:[0,.4,0],keys:[
   {d:.9,step:"Grip",tori:{hl:"uke.kneeR",hr:"uke.kneeL"},lab:[{at:"tori.handL",t:"Grip pants at the knees"}]},
   {d:.8,step:"Push aside",uke:{fl:W(.55,-.2,.3),fr:W(.6,-.4,.3)},lab:[{at:"uke.kneeL",t:"Throw the legs to one side"}]},
   {d:1,step:"Circle",tori:{p:[-.45,.9,.0],r:[90,15,0],fl:W(-.7,.15),fr:W(-.6,-.25)},lab:[{at:"tori.footR",t:"Circle wide around"}]},
   {d:1,step:"Side control",tori:xf(G.yokoshiho.tori,true,[0,0]),uke:xf(G.yokoshiho.uke,true,[0,0]),lab:[{at:"tori.chest",t:"Drop to side control"}]}]}),
 "kneeslice":()=>({start:{tori:{...G.halfguard.uke},uke:{...G.halfguard.tori}},cam:[50,25,4],tgt:[0,.3,.2],keys:[
   {d:.9,step:"Pin",tori:{hl:"uke.headBack",hr:"uke.waistL"},lab:[{at:"tori.handL",t:"Crossface / underhook"}]},
   {d:.9,step:"Slice",tori:{fr:W(-.35,.25,.1),p:[-.05,.55,.3]},lab:[{at:"tori.kneeR",t:"Knee slices across the thigh"}]},
   {d:1,step:"Side control",tori:xf(G.yokoshiho.tori,true,[0,0]),uke:xf(G.yokoshiho.uke,true,[0,0])}]}),
 "doubleunder":()=>staticAnim("guard",[{at:"uke.handL",t:"Arms under both thighs"}],{uke:{p:[0,.85,.25],r:[180,40,0],hl:"tori.thighL",hr:"tori.thighR"},tori:{p:[0,.35,-.1],r:[0,-130,0],fl:{l:[-.2,-.5,-.6]},fr:{l:[.2,-.5,-.6]}},lab:[{at:"tori.shoulderL",t:"Stack weight onto the shoulders"}]}),
 "overunder":()=>staticAnim("guard",[{at:"uke.handL",t:"One arm over, one under"}],{uke:{p:[-.2,.7,.35],r:[180,45,0],hl:"tori.thighL",hr:"tori.kneeR"},tori:{fl:W(.3,.6,.4),fr:W(.1,.8)},lab:[{at:"uke.head",t:"Head on the under-arm side, pin the hips"}]}),
 "legdrag":()=>staticAnim("standOverGuard",[{at:"tori.footL",t:"Drag the legs across"}],{tori:{fl:W(-.4,.5,.15),fr:W(-.45,.35,.15),r:[50,-90,0]},uke:{p:[-.2,.9,.55],hl:"tori.kneeL",hr:"tori.ankleR"},lab:[{at:"uke.hipR",t:"Pin them with the hip"}]}),
 "doubleleg":()=>({start:startStand(),cam:[60,14,4.6],tgt:[0,.6,0],keys:[
   {d:.9,step:"Stance",tori:{hl:{c:[-.25,-.35,.3]},hr:{c:[.25,-.35,.3]}},uke:{hl:{c:[-.25,-.35,.3]},hr:{c:[.25,-.35,.3]}},lab:[{at:"tori.pelvis",t:"Level change, straight back"}]},
   {d:.8,step:"Penetrate",tori:{p:[0,.6,.0],r:[0,25,0],ln:30,fl:W(.2,-.45),fr:W(-.1,.25),kp:[0,-.6,1],hl:"uke.kneeL",hr:"uke.kneeR"},lab:[{at:"tori.kneeR",t:"Penetration step between their feet"},{at:"tori.head",t:"Head outside, on their chest"}]},
   {d:.8,step:"Drive",tori:{p:[0,.7,.35],r:[0,35,0]},uke:{p:[0,.8,.8],r:[180,-50,0],fl:{l:[-.12,-.88,.1]},fr:{l:[.12,-.88,.1]}},lab:[{at:"tori.footL",t:"Drive through, turn the corner"}]},
   {d:.9,step:"Land",tori:xf(G.yokoshiho.tori,true,[0,1.0]),uke:xf(SUP(),true,[0,1.0])}]}),
 "singleleg":()=>({start:startStand(),cam:[60,14,4.6],tgt:[0,.6,0],keys:[
   {d:.9,step:"Shot",tori:{p:[.05,.6,.05],r:[0,25,0],ln:30,fr:W(-.1,.25),fl:W(.25,-.45),kp:[0,-.6,1],hl:"uke.kneeR",hr:"uke.ankleR"},lab:[{at:"tori.head",t:"Head inside, tight to the chest"}]},
   {d:.8,step:"Lift",tori:{p:[.1,.9,.1],r:[-30,0,0],ln:15,fr:W(-.05,.05),fl:W(.3,-.25),hl:"uke.kneeR",hr:"uke.ankleR"},uke:{fr:{l:[.15,-.55,.45]}},lab:[{at:"uke.kneeR",t:"Leg trapped between your knees"}]},
   {d:.8,step:"Finish",tori:{r:[-90,0,0],ln:30},uke:{p:[.5,.15,.6],r:[180,-90,0],fl:{l:[-.14,-.88,.1]},fr:{l:[.14,-.88,.1]}},lab:[{at:"tori.footL",t:"Run the pipe: turn the corner down"}]}]}),
 "osoto":()=>J["j-osotogari"](),
 "anklepick":()=>({start:startStand(),cam:[60,14,4.6],tgt:[0,.6,0],keys:[
   {d:.9,step:"Snap down",tori:{hr:"uke.neckBack"},uke:{p:[0,.95,.4],r:[180,25,0]},lab:[{at:"tori.handR",t:"Collar tie, snap the head down"}]},
   {d:.8,step:"Pick",tori:{p:[.1,.6,-.1],r:[-20,20,0],ln:30,hl:"uke.ankleR",fl:W(.2,-.4),fr:W(-.05,.05),kp:[0,-.6,1]},lab:[{at:"tori.handL",t:"Grab the loaded front ankle"}]},
   {d:.8,step:"Finish",uke:{p:[.15,.15,.95],r:[180,-90,0],fr:{l:[.14,-.5,.6]}},lab:[{at:"tori.handR",t:"Push the head back over it"}]}]}),
 "armdrag":()=>({start:startStand(),cam:[60,14,4.6],tgt:[0,.6,0],keys:[
   {d:.9,step:"Grip",tori:{hl:"uke.cuffR",hr:"uke.elbowR"},lab:[{at:"tori.handL",t:"Wrist and triceps"}]},
   {d:.8,step:"Drag",tori:{p:[.25,.95,-.1],r:[30,0,0]},uke:{p:[-.1,.95,.3],r:[150,20,0],hr:{c:[-.2,-.2,.5]}},lab:[{at:"tori.handR",t:"Pull across your body"}]},
   {d:.9,step:"Back",tori:{p:[.0,.95,.75],r:[180,0,0],fl:W(.2,.85),fr:W(-.2,.85),hl:"uke.waistL",hr:"uke.waistR"},lab:[{at:"tori.handR",t:"Step around, take the back"}]}]}),
 "closedguard":()=>staticAnim("guard"),"halfguard":()=>staticAnim("halfguard"),"butterflyguard":()=>staticAnim("butterfly"),
 "dlr":()=>staticAnim("dlr"),"mount":()=>staticAnim("tateshiho"),"sidecontrol":()=>staticAnim("yokoshiho"),"backcontrol":()=>staticAnim("back"),"kob":()=>staticAnim("knee"),
};

/* ---------- BJJ: step-by-step versions with role-correct grips ---------- */
const swS=x=>typeof x==="string"?x.replace(/^(tori|uke)\./,m=>m==="tori."?"uke.":"tori."):(x&&x.m?{...x,m:swS(x.m)}:x);
const sw=q=>{const o={...q};for(const k of["fl","fr","hl","hr"])if(o[k])o[k]=swS(o[k]);return o};
const GT=()=>({...G.guard.tori}),GU=()=>({...G.guard.uke});
const mountTop=()=>sw(G.tateshiho.tori);
Object.assign(B,{
 "armbar":()=>({start:{tori:GT(),uke:GU()},cam:[140,32,4],tgt:[0,.3,.3],keys:[
  {d:.9,step:"Closed guard",lab:[{at:"tori.footL",t:"Closed guard: ankles locked"},{at:"tori.handR",t:"Collar and sleeve"}]},
  {d:1,step:"Trap the arm",tori:{hl:"uke.cuffR",hr:"uke.elbowR"},uke:{hr:{c:[.1,-.2,.55]}},lab:[{at:"tori.handL",t:"Pin uke's wrist to your chest"},{at:"tori.handR",t:"Other hand controls the elbow"}]},
  {d:1,step:"Foot on the hip",tori:{fr:{m:"uke.hipL"},r:[20,-90,0]},lab:[{at:"tori.footR",t:"Open the guard, foot on the hip"}]},
  {d:1,step:"Cut the angle",tori:{r:[55,-90,0],p:[.1,.16,.02]},lab:[{at:"tori.pelvis",t:"Swing your hips out: body at an angle to uke"}]},
  {d:1,step:"Leg over the head",tori:{fl:{m:"uke.neckL",o:[0,.1,0]},fr:{m:"uke.chest",o:[0,.05,0]},hl:"uke.cuffR",hr:"uke.cuffR"},lab:[{at:"tori.footL",t:"Leg swings over the head"},{at:"tori.kneeL",t:"Knees pinch together"}]},
  {d:1.1,step:"Finish",cap:"p",tori:{r:[60,-90,0],p:[.1,.22,.02]},uke:{r:[180,28,0],ln:20},lab:[{at:"uke.handR",t:"Thumb up, arm straight"},{at:"tori.pelvis",t:"Lift the hips slowly"}]}]}),
 "triangle":()=>({start:{tori:GT(),uke:GU()},cam:[60,25,4],tgt:[0,.3,.3],keys:[
  {d:.9,step:"Closed guard",lab:G.guard.lab.slice(0,2)},
  {d:1,step:"Break posture",tori:{hl:"uke.headBack",hr:"uke.sleeveR",ln:0},uke:{ln:28,r:[180,30,0]},lab:[{at:"tori.handL",t:"Pull the head down"},{at:"tori.kneeR",t:"Knees pull uke in"}]},
  {d:1,step:"One arm in",uke:{hl:{c:[-.15,-.3,.4]}},tori:{fr:{m:"uke.hipL"}},lab:[{at:"uke.handL",t:"Push one arm to the mat, the other stays in"}]},
  {d:1,step:"Leg over the shoulder",tori:{fl:{m:"uke.neckR",o:[-.02,.08,.05]},r:[15,-90,0]},lab:[{at:"tori.footL",t:"Shoot the leg high over the shoulder"}]},
  {d:1,step:"Lock",tori:G.triangle.tori,uke:G.triangle.uke,lab:[{at:"tori.footR",t:"Figure-four: shin behind the neck, foot behind your knee"}]},
  {d:1.1,step:"Finish",cap:"p",tori:{r:[25,-90,0]},uke:{ln:32},lab:[{at:"tori.kneeL",t:"Cut the angle, pull the head, squeeze"}]}]}),
 "kimura":()=>({start:{tori:GT(),uke:GU()},cam:[60,25,4],tgt:[0,.3,.3],keys:[
  {d:.9,step:"Closed guard",lab:G.guard.lab.slice(0,2)},
  {d:1,step:"Uke posts a hand",uke:{hr:W(.28,.12,.02)},tori:{hl:"uke.cuffR"},lab:[{at:"uke.handR",t:"Uke puts a hand on the mat"},{at:"tori.handL",t:"Grab that wrist"}]},
  {d:1,step:"Sit up",tori:{fl:W(.3,.6),fr:W(-.3,.7),p:[0,.25,0],r:[-25,-40,0],hr:"uke.shoulderR"},lab:[{at:"tori.pelvis",t:"Open the guard and sit up"}]},
  {d:1,step:"Figure-four",tori:{hr:"uke.cuffR"},lab:[{at:"tori.handR",t:"Arm over the shoulder, grab your own wrist"}]},
  {d:1,step:"Fall back",tori:{p:[0,.16,0],r:[40,-75,0]},uke:{hr:{c:[.25,-.4,0]}},lab:[{at:"tori.footL",t:"Fall back, close the guard on the other side"}]},
  {d:1.1,step:"Finish",cap:"p",uke:{hr:{c:[.25,-.5,-.1]}},lab:[{at:"tori.handR",t:"Rotate the hand towards uke's head"}]}]}),
 "scissor":()=>({start:{tori:GT(),uke:GU()},cam:[60,25,4.2],tgt:[-.2,.3,.2],keys:[
  {d:.9,step:"Grips",tori:{hl:"uke.sleeveR",hr:"uke.collarL"},lab:[{at:"tori.handR",t:"Collar and sleeve"}]},
  {d:1,step:"Hips out",tori:{p:[.12,.16,0],r:[-35,-90,0],fl:W(.3,.75),fr:W(.1,.85)},lab:[{at:"tori.pelvis",t:"Open the guard, shrimp hips out to one side"}]},
  {d:1,step:"Shin across",tori:{r:[-50,-90,0],fr:{m:"uke.belly",o:[-.05,0,0]},fl:W(.35,.7)},lab:[{at:"tori.shinR",t:"Shin across the belly"},{at:"tori.footL",t:"Bottom leg flat on the mat"}]},
  {d:1,step:"Pull and chop",tori:{fl:W(-.25,.8,.12)},uke:{p:[-.22,.5,.45],r:[180,18,-30]},lab:[{at:"tori.handR",t:"Pull uke over your shin"},{at:"tori.footL",t:"Chop the knees with the bottom leg"}]},
  {d:1.1,step:"Uke rolls",uke:xf(SUP(),false,[-.62,.12]),tori:{p:[-.12,.2,.08],r:[-80,-45,0],fl:W(-.3,.45),fr:W(-.45,.6),hl:"uke.sleeveR",hr:"uke.collarL"},lab:[{at:"uke.pelvis",t:"Uke falls onto their back"}]},
  {d:1.1,step:"Mount",cap:"n",tori:xf(G.tateshiho.tori,false,[-.62,.12]),lab:[{at:"tori.pelvis",t:"Follow the roll and sit up in mount"}]}]}),
 "hipbump":()=>({start:{tori:GT(),uke:GU()},cam:[60,25,4.2],tgt:[-.2,.3,.2],keys:[
  {d:.9,step:"Closed guard",lab:G.guard.lab.slice(0,1)},
  {d:1,step:"Sit up",tori:{p:[0,.25,0],r:[-30,-35,0],hl:W(.25,-.35),fl:W(.3,.6),fr:W(-.3,.7),hr:"uke.shoulderR"},lab:[{at:"tori.handL",t:"Open the guard, post a hand behind you"},{at:"tori.handR",t:"Reach over the shoulder"}]},
  {d:1,step:"Hip up",tori:{p:[-.05,.4,.15],r:[-30,-15,0]},uke:{p:[-.05,.6,.48],r:[180,5,-15]},lab:[{at:"tori.hipR",t:"Drive the hip up into uke's chest"}]},
  {d:1.1,step:"Bump over",uke:{p:[-.35,.42,.45],r:[180,0,-55]},tori:{p:[-.12,.42,.25],r:[-60,10,0]},lab:[{at:"uke.pelvis",t:"Uke tips over to the side"}]},
  {d:1.1,step:"Uke lands",uke:xf(SUP(),false,[-.62,.12]),tori:{p:[-.3,.45,.2],r:[-80,30,0],fl:W(-.1,.35),fr:W(-.2,.65),hl:"uke.shoulderL",hr:"uke.shoulderR"},lab:[{at:"tori.kneeR",t:"Come up on your knees with them"}]},
  {d:1.1,step:"Mount",cap:"n",tori:xf(G.tateshiho.tori,false,[-.62,.12]),lab:[{at:"tori.pelvis",t:"Settle in mount"}]}]}),
 "upa":()=>({start:{tori:SUP({hl:"uke.sleeveR",hr:"uke.cuffR"}),uke:mountTop()},cam:[50,25,4.2],tgt:[.2,.3,0],keys:[
  {d:.9,step:"Mounted",lab:[{at:"uke.pelvis",t:"Uke mounted on you"}]},
  {d:1,step:"Trap the arm",tori:{hl:"uke.sleeveR",hr:"uke.cuffR"},uke:{hr:{c:[.15,-.2,.45]}},lab:[{at:"tori.handL",t:"Trap one arm tight to your chest"}]},
  {d:1,step:"Trap the foot",tori:{fr:{m:"uke.ankleR",o:[-.1,0,0]}},lab:[{at:"tori.footR",t:"Your foot outside uke's foot, same side"}]},
  {d:1.1,step:"Bridge",tori:{p:[0,.38,0],r:[0,-80,15]},uke:{p:[0,.62,-.18],r:[180,40,-10],hl:W(-.2,-.7,.05)},lab:[{at:"tori.pelvis",t:"Bridge high: uke falls forward onto the hand"}]},
  {d:1.1,step:"Roll",tori:{p:[.2,.3,0],r:[0,-60,55]},uke:{p:[.38,.4,-.1],r:[180,15,-60]},lab:[{at:"tori.shoulderR",t:"Turn over your shoulder to the trapped side"}]},
  {d:1.2,step:"Top in guard",cap:"n",uke:xf(sw(G.guard.tori),false,[.55,0]),tori:xf(sw(G.guard.uke),false,[.55,0]),lab:[{at:"tori.pelvis",t:"Land on top, in uke's guard; posture up"}]}]}),
 "elbowknee":()=>({start:{tori:SUP(),uke:mountTop()},cam:[50,25,4.2],tgt:[0,.3,.1],keys:[
  {d:.9,step:"Mounted",lab:[{at:"uke.pelvis",t:"Uke mounted on you"}]},
  {d:1,step:"Frame",tori:{hl:"uke.hipL",hr:"uke.hipR"},lab:[{at:"tori.handL",t:"Hands or elbows frame on the hips"}]},
  {d:1,step:"Bridge",tori:{p:[0,.3,0],r:[0,-82,0]},uke:{p:[0,.5,-.18]},lab:[{at:"tori.pelvis",t:"Small bridge to lift uke's weight"}]},
  {d:1.1,step:"Shrimp",tori:{p:[.25,.15,.1],r:[40,-90,0],fl:W(.2,.6,.3)},lab:[{at:"tori.pelvis",t:"Turn on your side, shrimp the hips out"}]},
  {d:1,step:"Knee in",tori:{fl:{m:"uke.kneeL"},fr:{m:"uke.ankleR"}},lab:[{at:"tori.kneeL",t:"Elbow and knee meet: slide the knee inside"}]},
  {d:1.2,step:"Recover guard",cap:"n",tori:{...GT(),fl:{m:"uke.beltBack",o:[.13,.02,.02]},fr:{m:"uke.beltBack",o:[-.13,.02,.02]}},uke:GU(),lab:[{at:"tori.footL",t:"Shrimp the other way, close your guard"}]}]}),
 "toreando":()=>({start:{tori:xf(sw(G.standOverGuard.uke),true,[0,0]),uke:xf(sw(G.standOverGuard.tori),true,[0,0])},cam:[50,25,4.6],tgt:[0,.4,0],keys:[
  {d:.9,step:"Standing",lab:[{at:"uke.footL",t:"Uke's feet on your hips"}]},
  {d:1,step:"Grip the knees",tori:{ln:28,p:[0,.85,-.6],hl:"uke.kneeR",hr:"uke.kneeL"},lab:[{at:"tori.handL",t:"Grip the pants at both knees"},{at:"tori.pelvis",t:"Hips back, out of reach"}]},
  {d:1.1,step:"Push the legs aside",uke:{fl:W(-.45,-.3,.12),fr:W(-.5,-.1,.12)},tori:{p:[-.05,.82,-.55]},lab:[{at:"uke.kneeL",t:"Push the knees down and to one side"}]},
  {d:1.1,step:"Step around",tori:{p:[.4,.85,-.25],r:[305,15,0],fl:W(.5,-.45),fr:W(.2,-.55),ln:25},lab:[{at:"tori.footR",t:"Step around the other side, legs still pinned"}]},
  {d:1.1,step:"Drop the hips",tori:{p:[.55,.6,.05],r:[270,30,0],fl:W(.95,.3),fr:W(.95,-.2),kp:[0,-.6,1],hl:"uke.beltL",hr:"uke.kneeL"},lab:[{at:"tori.kneeL",t:"Knees down beside uke's hip"}]},
  {d:1.2,step:"Side control",tori:xf(G.yokoshiho.tori,true,[0,0]),uke:xf(G.yokoshiho.uke,true,[0,0]),lab:[{at:"tori.chest",t:"Chest to chest: side control"}]}]}),
 "kneeslice":()=>({start:{tori:sw(G.halfguard.uke),uke:sw(G.halfguard.tori)},cam:[50,25,4.2],tgt:[0,.3,.2],keys:[
  {d:.9,step:"Half guard top",lab:[{at:"tori.footR",t:"Your leg trapped in uke's half guard"}]},
  {d:1,step:"Pin",tori:{hl:"uke.headBack",hr:"uke.waistL"},lab:[{at:"tori.handL",t:"Crossface"},{at:"tori.handR",t:"Underhook or grip the far hip"}]},
  {d:1,step:"Free the knee",tori:{fr:W(.0,.3,.12),p:[.05,.58,.35]},lab:[{at:"tori.kneeR",t:"Pull your knee free, point it across"}]},
  {d:1.1,step:"Slice",tori:{fr:W(-.35,.25,.1),p:[-.05,.55,.3],r:[150,40,0]},lab:[{at:"tori.kneeR",t:"Knee slices across uke's thigh"}]},
  {d:1.1,step:"Hips down",tori:{p:[-.3,.45,.1],r:[115,55,0],fr:W(-.6,.15,.08),fl:W(-.7,.6)},lab:[{at:"tori.pelvis",t:"Hips drop to the mat beside uke"}]},
  {d:1.2,step:"Side control",tori:xf(G.yokoshiho.tori,false,[0,0]),uke:xf(G.yokoshiho.uke,false,[0,0]),lab:[{at:"tori.chest",t:"Chest heavy: side control"}]}]}),
 "doubleleg":()=>({start:startStand(),cam:[60,14,4.6],tgt:[0,.6,0],keys:[
  {d:.9,step:"Stance",tori:{hl:{c:[-.25,-.35,.3]},hr:{c:[.25,-.35,.3]}},uke:{hl:{c:[-.25,-.35,.3]},hr:{c:[.25,-.35,.3]}},lab:[{at:"tori.pelvis",t:"Square stance, hands ready"}]},
  {d:1,step:"Level change",tori:{p:[0,.72,-.45],ln:20,kp:[0,-.4,1]},lab:[{at:"tori.pelvis",t:"Drop the hips, back straight"}]},
  {d:1.1,step:"Penetrate",tori:{p:[0,.6,.0],r:[0,25,0],ln:30,fl:W(.2,-.45),fr:W(-.1,.25),kp:[0,-.6,1],hl:"uke.kneeL",hr:"uke.kneeR"},lab:[{at:"tori.kneeR",t:"Step deep between their feet"},{at:"tori.head",t:"Head outside, on their chest"}]},
  {d:1.1,step:"Drive",tori:{p:[0,.7,.3],r:[0,30,0],fl:W(.25,.1)},uke:{p:[0,.85,.75],r:[180,-30,0],fl:{l:[-.12,-.88,.1]},fr:{l:[.12,-.88,.1]}},lab:[{at:"tori.footL",t:"Back foot steps up, drive forward"}]},
  {d:1.1,step:"Turn the corner",uke:{p:[.1,.4,1.0],r:[180,-65,0]},tori:{p:[.05,.55,.55],r:[0,45,0],fl:W(.3,.25),fr:W(-.1,.5)},lab:[{at:"tori.head",t:"Turn the corner, lift and drop"}]},
  {d:1.2,step:"Land in side control",tori:xf(G.yokoshiho.tori,true,[0,1.0]),uke:xf(SUP(),true,[0,1.0]),lab:[{at:"tori.chest",t:"Land chest to chest"}]}]}),
 "sideguard":()=>({start:{tori:SUP(),uke:sw(G.yokoshiho.tori)},cam:[50,25,4],tgt:[-.2,.3,0],keys:[
  {d:.9,step:"Under side control",lab:[{at:"uke.chest",t:"Uke in side control on you"}]},
  {d:1,step:"Frames",tori:{hl:"uke.neck",hr:"uke.hipR"},lab:[{at:"tori.handL",t:"Forearm frame on the neck"},{at:"tori.handR",t:"Hand on the hip"}]},
  {d:1,step:"Bridge",tori:{p:[0,.3,0],r:[0,-80,-12]},lab:[{at:"tori.pelvis",t:"Bridge into uke to make space"}]},
  {d:1.1,step:"Shrimp",tori:{p:[.3,.15,0],r:[-30,-90,0]},lab:[{at:"tori.pelvis",t:"Shrimp the hips away"}]},
  {d:1.1,step:"Recover",cap:"n",tori:{fr:{m:"uke.belly"},kp:[0,1,0]},lab:[{at:"tori.kneeR",t:"Pummel the knee into the gap"}]}]}),
 "kesaesc":()=>({start:{tori:SUP({hr:"uke.armpitL"}),uke:sw(G.kesa.tori)},cam:[50,25,4],tgt:[-.2,.3,0],keys:[
  {d:.9,step:"Held in kesa",lab:[{at:"uke.chest",t:"Uke holds you in kesa-gatame"}]},
  {d:1,step:"Free the arm",tori:{hr:{c:[.2,-.3,.4]}},lab:[{at:"tori.handR",t:"Free the trapped arm first"}]},
  {d:1,step:"Bridge",tori:{p:[0,.35,0]},lab:[{at:"tori.pelvis",t:"Bridge into uke"}]},
  {d:1.1,step:"Hip escape",tori:{p:[.3,.15,.1],r:[30,-90,0],fl:W(.1,.6,.3)},lab:[{at:"tori.kneeL",t:"Then shrimp away and recover guard"}]}]}),
 "hitchhiker":()=>({start:{tori:sw(G.juji.uke),uke:sw(G.juji.tori)},cam:[50,30,4],tgt:[-.2,.2,-.2],keys:[
  {d:.9,step:"Arm attacked",lab:[{at:"tori.handR",t:"Uke attacks your arm"}]},
  {d:1,step:"Thumb down",lab:[{at:"tori.handR",t:"Turn your thumb towards the mat"}]},
  {d:1.1,step:"Rotate",tori:{r:[-70,-80,30],p:[.1,.2,.2]},lab:[{at:"tori.pelvis",t:"Rotate towards uke's feet"}]},
  {d:1.1,step:"Up on top",tori:{p:[.2,.55,.4],r:[-90,40,0],fl:W(.2,.9),fr:W(.4,.85),kp:[0,-1,.5]},lab:[{at:"tori.head",t:"Come up on top"}]}]}),
});
window.MOTIONS=Object.assign({},J,B);
})();
