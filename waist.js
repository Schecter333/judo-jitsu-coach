/* Waist locks and guard passes. Original write-ups based on widely taught wrestling, BJJ and judo fundamentals. */
(function(){
BJJ_CATS.push({k:"wl",n:"Waist locks"});
const W=(x,z,y)=>[x,y??.08,z];
BJJ.push(
{id:"wl-rear",cat:"wl",lv:2,name:"Rear waist lock",en:"Standing back control",
 d:"You are behind your partner with both arms locked around their waist. It's one of the strongest standing positions: they can't attack you, and you can lift, trip or take them down to the back.",
 p:["Lock your hands low, at belt level or just above: a gable grip (palm to palm) or S-grip","Keep your arms below their elbows so they can't trap your arms","Chest glued to their back, head tight against their spine or to one side, never centred where they can headbutt","Hips close and lower than theirs; walk your feet in a wide base, never cross them","Squeeze your elbows in to stop them turning to face you"],
 m:"Hands locked high on the chest: they peel them easily and can roll or sit through.",c:"Arm drag → rear waist lock; single leg → rear waist lock when they turn away",
 n:"Take them down with a mat return or back trip, then go straight to the seatbelt and hooks."},
{id:"wl-matreturn",cat:"wl",lv:2,name:"Mat return",en:"Rear waist lock takedown",
 d:"Lift your partner off their feet from the rear waist lock and return them to the mat on their knees or front, landing behind them in control.",
 p:["Step one foot between their feet and drop your hips below theirs","Lift by driving your hips forward and standing up, not by bending your back","Turn them slightly sideways in the air so they can't land on their feet","Bring them down onto their knees and stay glued to their back with your weight on their hips"],
 m:"Lifting with the back while your hips are behind you: tiring and risky for your lower back.",c:"Mat return → back trip if they post a leg",n:"Land in a turtle ride: break them down to the side, then seatbelt and hooks."},
{id:"wl-backtrip",cat:"wl",lv:3,name:"Back trip",en:"Rear waist lock takedown",
 d:"From the rear waist lock, step your leg behind theirs and pull them backward over it.",
 p:["Shift their weight onto the leg you're going to block","Step your leg deep behind theirs, calf to calf","Turn your chest and pull them back and down over the leg","Keep your grip and follow them down: land beside them, not under them"],
 m:"Tripping before their weight is on that leg.",c:"Mat return attempt → back trip when they widen their stance",n:"You land beside them: take side control or the back."},
{id:"wl-kneeblock",cat:"wl",lv:3,name:"Sit-down (knee block)",en:"Rear waist lock takedown",
 d:"From behind, drop your level and block the back of one knee so your partner sits down in front of you.",
 p:["Drop your hips while keeping the lock","Your knee or shin blocks the back of their knee","Pull them down and back onto their seat","Insert your hooks as they land"],
 m:"Letting go of the lock as you drop.",c:"Knee block ↔ mat return",n:"Seated back control: seatbelt and hooks."},
{id:"wl-seatbelt",cat:"wl",lv:2,name:"Waist lock to seatbelt",en:"Back take",
 d:"Moving from a waist lock to the seatbelt grip (one arm over the shoulder, one under the arm) so you can finish from the back.",
 p:["One hand stays on the hip while the other moves up","Over-arm goes across the chest, under-arm under their armpit","Clasp your hands at their chest, your head on the under-arm side","Then put in your hooks or a body triangle"],
 m:"Letting go of both hands at once: they turn into you.",c:"Rear waist lock → seatbelt → rear naked choke",n:"Finish with the rear naked choke or bow and arrow."},
{id:"wl-front",cat:"wl",lv:2,name:"Front body lock takedown",en:"Standing clinch",
 d:"Arms locked around your partner's waist from the front, chest to chest, then trip or drive them down.",
 p:["Get both underhooks first, then lock your hands behind their lower back","Pull their hips into you while your head pushes their chin up","Step in and hook their leg with an inside trip, or pivot and drop to the side","Land chest to chest and pass straight to side control"],
 m:"Locking your hands with your hips back: they sprawl or stuff it.",c:"Front body lock ↔ inside trip; body lock → o-uchi-gari style trip",
 n:"Land on top: body-lock pass or straight to side control.",
 r:"In judo competition, wrapping both arms around your opponent (a 'bear hug') without first holding a grip is penalised. Check the current rules."},
{id:"wl-defence",cat:"wl",lv:2,name:"Rear waist lock defence",en:"Escapes",
 d:"How to stop a partner who has your back standing from taking you down, and how to break their lock.",
 p:["Hips low and wide: don't let them get their hips under yours","Hand fight first: two hands on one of their wrists, peel the top hand and pull it away","Once a hand comes free, turn into them to face them (or keep hold for a wrist control throw)","If they lift, hook a leg around theirs so they can't return you to the mat","Never sit straight down: give them the knee block and the back"],
 m:"Reaching back for their head while they lift you.",c:"Wrist peel → turn in; wrist control → switch to their back",n:"If you end up on your knees, follow the turtle defence: protect the neck, then sit out or Granby roll."},
/* guard passing */
{id:"xpass",cat:"pass",lv:3,name:"X-pass",en:"Open guard (standing)",d:"A fast pass against open guard: you step diagonally across their legs and around to side control.",
 p:["Grip the knees or pants, their feet on your hips","Step your back leg diagonally across, in an X-shape past their legs","Drive their knees to the mat as you circle","Drop to side control before they turn in"],m:"Stepping without controlling their legs first.",c:"Toreando ↔ X-pass; X-pass → leg drag"},
{id:"longstep",cat:"pass",lv:3,name:"Long step",en:"Half guard, knee shield",d:"Swing your leg back and around to free it, flattening your partner with your chest.",
 p:["Chest heavy across their chest, hips low","Swing your trapped leg back and away in a big step","Turn your hips to face their legs as you step","Settle to side control or mount"],m:"Lifting your chest off them as you step.",c:"Knee slice → long step when they block the knee"},
{id:"legweave",cat:"pass",lv:3,name:"Leg weave",en:"Open guard, half guard",d:"Weave your arm under one of their legs and stack it onto the other to pin both legs together.",
 p:["Push one knee to the mat","Slide your near arm under the other leg and hug it","Stack both legs together and pin them with your weight","Walk around to side control or the back"],m:"Leaving space between your chest and their legs.",c:"Leg weave → leg drag; leg weave → back take"},
{id:"smash",cat:"pass",lv:3,name:"Smash pass",en:"Half guard",d:"Pin their knees together to one side and drive your weight through.",
 p:["Push both of their knees to the mat on one side","Chest down on their hips","Walk your hips around and free your leg","Finish in side control"],m:"Staying upright where they can re-guard.",c:"Toreando → smash pass when they turn their knees"},
{id:"float",cat:"pass",lv:4,name:"Float pass",en:"Half guard",d:"From a strong top half guard, balance your weight on your chest and float your legs free.",
 p:["Crossface and underhook first","Weight on their chest, not your knees","Walk your feet away and turn your hips","Free the leg and settle"],m:"Floating without upper-body control.",c:"Smash pass → float pass"},
{id:"backstep",cat:"pass",lv:4,name:"Backstep pass",en:"Half guard, leg entanglements",d:"Step backwards over your trapped leg to free it and turn the corner.",
 p:["Control the far hip","Step back and spin your hips away","Keep your knee line safe from leg locks","Come up behind their legs and settle"],m:"Turning without hip control: they follow you.",c:"Knee slice → backstep"},
{id:"legpin",cat:"pass",lv:3,name:"Leg pin pass",en:"Open guard",d:"Pin one of their legs to the mat with your knee or shin and pass to that side.",
 p:["Push one leg down and pin it with your shin","Control the other knee","Walk your hips around while keeping the pin","Drop into side control"],m:"Pinning loosely so they pull the leg free.",c:"Leg pin → knee slice"},
{id:"kneecutshield",cat:"pass",lv:3,name:"Knee cut vs knee shield",en:"Half guard",d:"A knee-slice variation against a knee shield: flatten the shield first, then cut through.",
 p:["Push their top knee down with your hand","Cut your knee across their thigh","Crossface to flatten them","Free your foot and settle"],m:"Cutting while their shield is still up: you get stuck.",c:"Knee shield → knee cut → long step"},
{id:"c-passing",cat:"concept",lv:2,name:"Passing principles",en:"Principle",d:"Every pass follows the same logic: control the legs, beat the frames, settle the position.",
 p:["Control the legs or hips before moving around","Separate the knees, or pin them together, so they can't defend with both","Head and hips win the fight: keep your head lower than your hips when pressure passing","Combine speed passes (toreando, X-pass) with pressure passes (smash, knee cut, body lock)","After passing, stabilise for 3 seconds before attacking (that's what scores in IBJJF)"]}
);
/* judo link card */
JUDO.push({id:"j-waistlock",cat:"te",lv:3,name:"Waist-lock throws in judo",en:"Rear and body grips",
 d:"Judo has its own waist-lock throws: lifting counters from behind or beside your opponent, and trips using a body grip.",
 k:"Backward or upward, depending on the throw",s:"Step behind or beside uke as they attack or turn away",g:"Arms around the waist, or one arm around the waist plus a sleeve",
 p:["Ura-nage: from beside or behind, lift and throw back over your shoulder","Ushiro-goshi and utsuri-goshi: lift uke off their attack, then drop or switch hips","Tani-otoshi: a waist lock plus a leg behind theirs","Keep your hips lower than uke's before lifting"],
 m:"Grabbing round the body with no grip first: penalised in competition.",c:"Uchi-mata attempt → ura-nage; seoi-nage attempt → ushiro-goshi",n:"Land on top and pin.",
 r:"Under IJF rules a 'bear hug' (both arms round the opponent) is only allowed if you already hold at least one grip. Check the latest rules."});

/* levels default */
for(const t of[...BJJ,...JUDO])if(!t.lv)t.lv=3;

/* ---------- 3D motions for the waist-lock family ---------- */
const M=window.MOTIONS;
const back0=()=>({tori:{p:[0,.96,.34],r:[180,0,0],ln:12,sd:0,tw:0,hd:0,fl:W(-.2,.5),fr:W(.2,.44),hl:{m:"uke.belt",o:[0,0,0]},hr:{m:"uke.belt",o:[0,0,0]},kp:[0,0,1],epL:null,epR:null,fyl:null,fyr:null},
 uke:{p:[0,.98,0],r:[180,0,0],ln:8,sd:0,tw:0,hd:0,fl:W(-.17,.05),fr:W(.17,-.05),hl:{c:[-.24,-.45,.25]},hr:{c:[.24,-.45,.25]},kp:[0,0,1],epL:null,epR:null,fyl:null,fyr:null}});
const lockLab=[{at:"tori.handR",t:"Hands locked low at the belt line"},{at:"tori.head",t:"Head tight to their back, off-centre"},{at:"tori.footL",t:"Wide base, never cross your feet"}];
function waist(fin){const st=back0();const k=[
 {d:1,step:"Lock",cap:"g",lab:lockLab},
 {d:.8,step:"Hips in",cap:"p",tori:{p:[0,.82,.22],ln:6,fr:W(.08,.12)},lab:[{at:"tori.pelvis",t:"Hips lower than theirs, step one foot in"}]}];
 return{start:st,keys:k.concat(fin),cam:[60,14,4.4],tgt:[0,.6,.1]}}
M["wl-rear"]=()=>waist([{d:1,step:"Control",cap:"p",tori:{p:[0,.9,.28],ln:14},uke:{hl:"tori.handR",hr:"tori.handL"},lab:[{at:"tori.elbowR",t:"Elbows squeeze, below their elbows"},{at:"uke.handL",t:"They will fight your hands: keep the lock"}]}]);
M["wl-matreturn"]=()=>waist([
 {d:.8,step:"Lift",cap:"p",tori:{p:[0,.92,.2],ln:-12},uke:{p:[0,1.32,.02],r:[160,0,0],fl:{l:[-.1,-.86,.08]},fr:{l:[.1,-.86,.12]}},arr:[{p:"uke.pelvis",v:[0,.3,0]}],lab:[{at:"tori.pelvis",t:"Hips forward: lift with the legs"}]},
 {d:.8,step:"Return",cap:"p",tori:{p:[0,.62,.42],r:[180,35,0],ln:12,fl:W(-.25,.85),fr:W(.25,.8),hl:"uke.waistL",hr:"uke.waistR",kp:[0,-.5,1]},uke:{p:[0,.5,.05],r:[180,72,0],ln:5,hd:20,fl:W(-.16,.42),fr:W(.16,.42),hl:W(-.15,-.42,.1),hr:W(.15,-.42,.1),kp:[0,0,1]},
  lab:[{at:"uke.kneeL",t:"Return them to their knees"},{at:"tori.chest",t:"Stay glued to their back"}]},
 {d:1,step:"Ride",cap:"n",tori:{ln:20},lab:[{at:"tori.handL",t:"Break them down, then seatbelt and hooks"}]}]);
M["wl-backtrip"]=()=>waist([
 {d:.8,step:"Block",cap:"p",tori:{p:[.12,.86,.2],fr:W(.36,-.12),tw:15},uke:{r:[180,-8,10]},lab:[{at:"tori.footR",t:"Your leg deep behind theirs"}]},
 {d:.7,step:"Trip",cap:"p",tori:{tw:40,ln:20},uke:{p:[.5,.8,.22],r:[180,-40,65],fl:{l:[-.1,-.85,.2]},fr:{l:[.1,-.85,.25]}},arr:[{p:"uke.pelvis",v:[.35,-.3,.25]}],lab:[{at:"tori.chest",t:"Turn and pull them back over the leg"}]},
 {d:.9,step:"Land",cap:"n",uke:{p:[.55,.15,.25],r:[100,-90,0],fl:{l:[-.14,-.88,.1]},fr:{l:[.14,-.88,.1]},hl:{c:[-.45,-.1,0]},hr:{c:[.4,-.2,.1]}},tori:{p:[.35,.45,.55],r:[100,65,0],ln:10,tw:0,fl:W(-.05,.95),fr:W(.2,1.0),hl:"uke.headBack",hr:"uke.beltL",kp:[0,0,1]},lab:[{at:"tori.chest",t:"Follow them down: side control or the back"}]}]);
M["wl-kneeblock"]=()=>waist([
 {d:.8,step:"Drop",cap:"p",tori:{p:[0,.62,.3],ln:20,fr:{m:"uke.kneeR",o:[0,-.05,.12]},kp:[0,-.3,1]},lab:[{at:"tori.kneeR",t:"Block the back of their knee"}]},
 {d:1,step:"Sit down",cap:"p",tori:G3Dback("tori"),uke:G3Dback("uke"),lab:[{at:"tori.footL",t:"Hooks in as they land"},{at:"tori.handR",t:"Keep the lock, then seatbelt"}]}]);
M["wl-seatbelt"]=()=>waist([
 {d:.9,step:"Sit down",cap:"p",tori:G3Dback("tori",{hr:"uke.belt",hl:"uke.belt"}),uke:G3Dback("uke"),lab:[{at:"tori.handL",t:"One hand keeps the hip"}]},
 {d:1,step:"Seatbelt",cap:"p",tori:{hr:"uke.neckL",hl:"uke.armpitL"},lab:[{at:"tori.handR",t:"Over-arm across the chest"},{at:"tori.handL",t:"Under-arm, hands clasped"}]},
 {d:1,step:"Finish",cap:"n",tori:{hl:"uke.headBack",ln:26},lab:[{at:"tori.elbowR",t:"Rear naked choke"}]}]);
M["wl-defence"]=()=>{const a=waist([{d:.9,step:"Hand fight",cap:"p",uke:{hl:"tori.handR",hr:"tori.handR",p:[0,.86,0],ln:20,fl:W(-.3,.05),fr:W(.3,-.05)},lab:[{at:"uke.handL",t:"Two hands on one wrist: peel it"},{at:"uke.pelvis",t:"Hips low and wide"}]},
 {d:.9,step:"Turn in",cap:"p",tori:{hr:{c:[.25,-.4,.25]}},uke:{p:[0,.9,.05],r:[0,0,0],hl:"tori.lapelR",hr:"tori.sleeveL",ln:5},lab:[{at:"uke.chest",t:"Turn in to face them"}]}]);a.keys[0].lab=[{at:"uke.head",t:"White gi: you, defending"},...lockLab.slice(0,1)];return a};
M["wl-front"]=()=>({start:{tori:{p:[0,.98,-.45],r:[0,0,0],ln:6,sd:0,tw:0,hd:0,fl:W(.16,-.53),fr:W(-.16,-.4),hl:"uke.back",hr:"uke.back",kp:[0,0,1]},uke:{p:[0,.98,.45],r:[180,0,0],ln:6,sd:0,tw:0,hd:0,fl:W(-.16,.53),fr:W(.16,.4),hl:"tori.shoulderR",hr:"tori.shoulderL",kp:[0,0,1]}},cam:[60,14,4.6],tgt:[0,.6,.2],keys:[
 {d:.9,step:"Clinch",cap:"g",tori:{p:[0,.92,.02],ln:5,fl:W(.18,-.1),fr:W(-.16,.08)},uke:{p:[0,.95,.38]},lab:[{at:"tori.handR",t:"Underhooks, hands locked low on the back"},{at:"tori.head",t:"Chest to chest, head pushes the chin"}]},
 {d:.8,step:"Trip",cap:"p",tori:{fr:{m:"uke.ankleL",o:[.05,.12,.06]},ln:18,kp:[-.5,0,1]},uke:{r:[180,-15,-8]},lab:[{at:"tori.footR",t:"Inside trip: hook the leg"}]},
 {d:.8,step:"Takedown",cap:"p",uke:{p:[-.15,.15,1.0],r:[180,-90,0],fl:{l:[-.14,-.88,.1]},fr:{l:[.14,-.88,.12]},hl:{c:[-.4,-.1,.1]},hr:{c:[.4,-.1,.1]}},tori:{p:[-.1,.45,.62],r:[0,70,0],ln:10,fl:W(.1,.05),fr:W(-.3,.1),hl:"uke.waistL",hr:"uke.waistR",kp:[0,0,1]},lab:[{at:"tori.chest",t:"Land chest to chest"}]}]});
M["j-waistlock"]=M["j-uranage"];
function G3Dback(who,extra){const b={tori:{p:[0,.22,.28],r:[180,-15,0],ln:22,fl:W(.22,-.25,.15),fr:W(-.22,-.25,.15),hl:"uke.headBack",hr:"uke.neckL",kp:[0,.3,1]},uke:{p:[0,.22,0],r:[180,8,0],ln:10,hd:-5,fl:W(-.22,-.85),fr:W(.22,-.85),hl:{c:[-.25,-.45,.25]},hr:{c:[.25,-.45,.25]},kp:[0,.4,1]}};
 return Object.assign({},b[who],who==="tori"?{hl:"uke.belt",hr:"uke.belt"}:{},extra||{})}
Object.assign(window.MOTION_ALIAS,{xpass:"toreando",longstep:"kneeslice",legweave:"legdrag",smash:"kneeslice",float:"kneeslice",backstep:"legdrag",legpin:"toreando",kneecutshield:"kneeslice","c-passing":"toreando"});

/* links, paths, coaching */
Object.assign(LINKS,{"wl-rear":["wl-matreturn","wl-backtrip","wl-kneeblock","wl-seatbelt","wl-defence","armdrag"],"wl-seatbelt":["rnc","bowarrow","backcontrol"],"wl-front":["bodylock","j-ouchigari","j-waistlock"],
 "j-waistlock":["j-uranage","j-ushirogoshi","j-utsurigoshi","j-taniotoshi"],toreando:[...(LINKS.toreando||[]),"xpass","legpin","smash"],kneeslice:[...(LINKS.kneeslice||[]),"longstep","kneecutshield","backstep"],
 legdrag:[...(LINKS.legdrag||[]),"legweave"],halfguard:[...(LINKS.halfguard||[]),"smash","float","longstep"]});
const B=PATHS.bjj;
B.find(s=>s.t.startsWith("Standing")).ids.push("wl-rear","wl-matreturn","wl-defence","wl-front");
B.find(s=>s.t.startsWith("Open guard")).ids.push("c-passing","legpin","smash");
B.splice(B.findIndex(s=>s.lv===4),0,{lv:3,t:"Waist locks and passing systems",d:"Rear and front waist locks, back takes from standing, and a full set of guard passes to chain together.",
 ids:["wl-rear","wl-matreturn","wl-backtrip","wl-kneeblock","wl-seatbelt","wl-front","wl-defence","xpass","longstep","legweave","kneecutshield","legpin","smash"]});
B.find(s=>s.lv===4).ids.push("float","backstep");
J_add();function J_add(){const J=PATHS.judo;const s=J.find(x=>x.t.startsWith("Competition judo"));if(s)s.ids.push("j-waistlock")}
})();
