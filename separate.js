/* Keeps judo and BJJ content separate, and adds BJJ rolls & inversions.
   Loaded last, after foundations.js. */
(function(){
const bj=id=>BJJ.find(t=>t.id===id), jd=id=>JUDO.find(t=>t.id===id);
const set=(f,id,o)=>{const t=f(id);if(t)Object.assign(t,o)};

/* ---------- BJJ cards: BJJ wording only ---------- */
set(bj,"osoto",{name:"Outside trip",en:"Standing takedown",
 d:"From a collar tie or over-under clinch, put your partner's weight on one heel, step beside them and trip that leg from the outside.",
 p:["Collar and sleeve, or an over-under clinch","Pull and push so their weight lands on one heel","Step your support foot deep beside theirs","Swing your leg behind their thigh and sweep it back as your chest drives forward","Follow them down and land in side control or mount"],
 m:"Reaching for the trip from too far away: you end up on one leg and get countered.",
 c:"Outside trip ↔ inside trip; failed outside trip → body lock",n:"Land chest to chest and settle side control before you attack."});
set(bj,"wl-front",{c:"Front body lock → inside trip; front body lock → side drop to side control",
 r:"In IBJJF rules, slams are illegal at every level: lower your partner to the mat, don't drop them."});
set(bj,"kesaesc",{en:"Scarf hold bottom"});
set(bj,"heelhook",{en:"Inside leg entanglement (no-gi)"});
set(bj,"ashigarami",{name:"Single-leg X / outside entanglement",en:"Leg-lock position (often called ashi garami in BJJ)"});
set(bj,"saddle",{name:"Saddle",en:"Inside leg entanglement, also called the honey hole or 411"});

/* ---------- Judo cards: judo wording only ---------- */
set(jd,"j-kosen",{d:"Kosen judo is a groundwork-heavy tradition from Japanese high-school and university judo that allows entering ne-waza from the guard. It is a deep resource for judoka who want stronger katame-waza.",
 p:["Hikikomi entries and attacks from the bottom","Leg entanglements for passing and turning uke over","Sankaku-jime and juji-gatame systems from the bottom","Study Kosen-style randori to build ne-waza stamina"]});
const fix=(t,a,b)=>{if(!t)return;for(const k of Object.keys(t)){const v=t[k];if(typeof v==="string")t[k]=v.split(a).join(b);else if(Array.isArray(v))t[k]=v.map(x=>typeof x==="string"?x.split(a).join(b):x)}};
fix(jd("j-kamishiho"),"or from side control","or from yoko-shiho-gatame");
fix(jd("j-morotegari"),"Land in side control or yoko-shiho-gatame.","Land in yoko-shiho-gatame.");

set(jd,"j-tomoenage",{n:"Keep the sleeve, sit up and turn straight into yoko-shiho-gatame. Experienced players can roll through into tate-shiho-gatame or keep the arm for juji-gatame."});
set(jd,"j-sumigaeshi",{n:"Keep the grips, sit up and pin with yoko-shiho-gatame or kesa-gatame; experienced players roll through into tate-shiho-gatame."});
/* ---------- paths, competition tips, coach and links ---------- */
for(const s of PATHS.bjj){s.ids=s.ids.filter(i=>!i.startsWith("j-"))}
const p1=PATHS.bjj.find(s=>s.ids.includes("doubleleg"));if(p1)p1.ids.unshift("breakfall");
const p0=PATHS.bjj.find(s=>s.ids.includes("movement"));if(p0)p0.ids.splice(p0.ids.indexOf("movement")+1,0,"fwdroll","backroll");
const p5=PATHS.bjj.find(s=>s.lv===5);if(p5){p5.d="Designing your own game, refining details and teaching others.";p5.ids.push("c-blackbelt")}
PATHS.bjj.splice(PATHS.bjj.findIndex(s=>s.lv===4)+1,0,{lv:4,t:"Rolls and inversions",d:"Rolling entries and back takes: inverting safely, then the berimbolo, Kiss of the Dragon and Imanari roll.",ids:["inversion","granby","tornado","kimuraroll","turtleroll","rolldarce","berimbolo","kissdragon","imanari","rollkneebar"]});
for(const sec of COMP.bjj||[]){if(sec.p)sec.p=sec.p.map(x=>/judoka/i.test(x)?"Takedowns that land you on top: double leg, single leg, ankle pick and body-lock trips. Score the 2 and stabilise before you attack":x)}
for(const c of COACH_TOPICS){if(c.bjj&&c.bjj.ids)c.bjj.ids=c.bjj.ids.map(i=>i==="j-ukemi"?"breakfall":i).filter(i=>!i.startsWith("j-"));
 if(c.judo&&c.judo.ids)c.judo.ids=c.judo.ids.map(i=>i==="granby"?"j-tr-turtle":i).filter(i=>i.startsWith("j-"))}
for(const id in LINKS){const j=id.startsWith("j-");LINKS[id]=LINKS[id].filter(x=>x.startsWith("j-")===j)}

/* ---------- new BJJ cards ---------- */
BJJ_CATS.push({k:"roll",n:"Rolls & inversions"});
set(bj,"granby",{cat:"roll",lv:2,en:"Shoulder roll for guard recovery",
 d:"A sideways roll across the shoulders used to recover guard when your partner is passing or circling to your back from turtle. It keeps your legs between you and them.",
 p:["Use it when they circle behind your turtle or are about to pass your guard","Plant the shoulder, not the head: turn your head away from the roll","Keep your knees tight to your chest and walk your feet over the top","Roll across your upper back, not your neck","Come out on your back facing them with your legs between you","Drill: Granby rolls along the mat in both directions as a warm-up"],
 m:"Rolling over the top of the head. It loads the neck and is slow.",c:"Granby roll → recover guard; Granby → single leg as they chase"});
set(bj,"berimbolo",{cat:"roll"});
BJJ.push(
{id:"fwdroll",cat:"roll",lv:1,name:"Forward shoulder roll",en:"Movement drill",
 d:"Rolling diagonally across one shoulder to come back up. It protects you when you're pushed or swept, and it is the base for most other rolls.",
 p:["Learn it from your knees, then a squat, then standing","Curve your lead arm into a wheel and look back under the opposite armpit","Roll from the shoulder diagonally across your back to the opposite hip","Never roll over the top of your head or neck: chin tucked, back round","Come out on one knee or your feet, facing the way you rolled","Drill: 5 each side across the mat at the start of class"],
 m:"Rolling straight over the head. It loads the neck."},
{id:"backroll",cat:"roll",lv:1,name:"Backward shoulder roll",en:"Movement drill",
 d:"Rolling backwards over one shoulder. It's how you escape forward pressure, recover guard and get back to your knees.",
 p:["Sit down close to your heels and round your back","Turn your head to one side and roll over the opposite shoulder","Hands by your ears push the mat to take weight off the neck","Knees stay tucked until you're over","Land on your knees or feet, facing the same way you started","Drill from sitting first, 5 each side"],
 m:"Rolling straight back over the neck."},
{id:"breakfall",cat:"roll",lv:1,name:"Breakfalls",en:"Falling safely",
 d:"How to land when you're taken down or swept: protect your head and spread the impact across your back and arms.",
 p:["Back breakfall: chin tucked, back round, slap the mat with both arms at about 45° from your body","Side breakfall: land on your side, one arm slaps, legs apart and not crossed","Forward breakfall: land on your forearms and palms, head turned, knees off the mat","Never post a straight arm behind you: it's the commonest way to injure an elbow or shoulder","Practise from sitting, then squatting, then standing","Do 10 of each at the start of class until they're automatic"],
 m:"Reaching back with a straight arm to stop the fall."},
{id:"inversion",cat:"roll",lv:3,name:"Inverting",en:"Inverted guard retention",
 d:"Turning upside down on your shoulders to keep your legs between you and a passer. Done safely, it's a strong guard-retention tool and the entry to berimbolos and Kiss of the Dragon.",
 p:["Weight on the upper back and shoulders, never on the neck","Hips go over your head while your eyes stay on your partner","Keep the legs active: hooks, feet on the hips or knees",
 "Use it to re-guard when they get past your knees","Drill: shoulder-walk circles on the mat, both directions"],
 m:"Inverting with your partner stacking you: you end up on your neck.",
 r:"Inverting is legal in IBJJF adult divisions. Some kids' and novice rule sets restrict it, so check your event."},
{id:"tornado",cat:"roll",lv:3,name:"Tornado sweep",en:"Inverted guard sweep",
 d:"From open guard, you invert under a passer and use the spin to take their leg out and come up on top.",
 p:["Grip the near ankle or pants and keep a foot on the hip","Invert by rolling onto your shoulders towards their leg","Your legs scissor their leg as you rotate","Finish the roll so they fall and you land on top","Come up and settle before passing"],
 m:"Starting the roll without holding their leg: they step away."},
{id:"kimuraroll",cat:"roll",lv:3,name:"Kimura roll",en:"Rolling kimura from turtle",
 d:"When your partner is turtled or posts an arm, lock a kimura grip and roll underneath them. The trapped arm forces them to roll with you into the finish or a back take.",
 p:["Lock a figure-four grip on the near arm","Keep their elbow tight to your chest","Sit through and roll over your near shoulder beneath them","Their arm stays trapped, so they roll with you","Finish the kimura from the bottom or follow them to take the back"],
 m:"Letting the arm come loose during the roll."},
{id:"turtleroll",cat:"roll",lv:3,name:"Rolling back take",en:"From turtle",
 d:"From the side of a turtled partner, you insert a hook and roll underneath them, pulling them on top of you with both hooks in.",
 p:["Seatbelt grip or a grip on the far wrist","Insert the near hook first","Roll over your near shoulder, pulling them across you","Land on your back with them on top, both hooks in","Secure the seatbelt before chasing the choke"],
 m:"Rolling without a grip: they just stay turtled."},
{id:"rolldarce",cat:"roll",lv:3,name:"Rolling darce",en:"Darce from the front headlock",
 d:"Once the darce grip is locked from the front headlock, you roll underneath your partner to the far side to tighten the choke and land in a strong finishing position.",
 p:["Lock the darce: arm under the neck and through the armpit, grip your own biceps","Walk around to the side of the trapped arm","Roll over your shoulder underneath them, keeping the lock tight","Come out on your side with their head and arm trapped","Squeeze by expanding your chest and closing your elbows"],
 m:"Loosening the grip as you roll."},
{id:"kissdragon",cat:"roll",lv:4,name:"Kiss of the Dragon",en:"Inverted back take",
 d:"An inverting back take from reverse De La Riva or deep half guard. You spin under your partner, between their legs, and come up behind them.",
 p:["Start from reverse De La Riva with a hook behind their knee","Put your shoulders on the mat and drive your hips over your head","Spin underneath, between their legs, towards their back","Hook the far leg and come up behind them","Secure a seatbelt or both hooks before going for the choke"],
 m:"Inverting too far from your partner: you have nothing to pull on and land on your neck.",
 r:"Legal in IBJJF adult divisions; some kids' and novice rule sets restrict inverting."},
{id:"imanari",cat:"roll",lv:4,name:"Imanari roll",en:"Rolling leg-lock entry",
 d:"A rolling entry from standing into a leg entanglement, popularised by Masakazu Imanari. You dive across the front of your partner's legs and invert so your legs wrap one of theirs.",
 p:["Set it up with a grip or collar tie and a step to the side, not from a static stance","Drop and roll sideways across the front of their legs, shoulder first","Your hips invert and your legs wrap the near leg as you land","Hug the heel and control the knee line before you finish","Learn it slowly with a cooperative partner on a crash mat before using it live"],
 m:"Rolling parallel to their legs: you land beside them with nothing.",
 c:"Imanari roll → inside heel hook, straight ankle lock, or a back take if they turn away",
 r:"Heel hooks and knee reaping are illegal at every belt in IBJJF gi divisions; in IBJJF no-gi they're allowed only for adult brown and black belts. Many submission-only events allow them. Check your event."},
{id:"rollkneebar",cat:"roll",lv:4,name:"Rolling kneebar",en:"Rolling leg-lock entry",
 d:"From standing or the top of half guard, you roll across your partner's leg, trap it between your legs and finish a kneebar.",
 p:["Control the leg first: grip the ankle or pants","Roll over your shoulder across their leg, landing on your side","Their knee goes to your hips, your legs cross around the thigh","Hug the foot to your chest and extend your hips slowly"],
 m:"Rolling before you control the leg: they pull it out.",
 r:"IBJJF allows kneebars only for brown and black belts (gi and no-gi). Check your event."},
{id:"c-blackbelt",cat:"concept",lv:5,name:"Black belt and beyond",en:"Principle",
 d:"Past black belt, progress comes from refining details, teaching and understanding why techniques work rather than collecting new ones.",
 p:["Teach: explaining a technique shows you the gaps in your own understanding","Revisit fundamentals each year with fresh eyes","Study high-level matches for patterns, not just moves","Train with people of all sizes and styles","Keep a journal of what you change in your game and why"]}
);
Object.assign(LINKS,{fwdroll:["backroll","granby","breakfall"],backroll:["fwdroll","granby","inversion"],breakfall:["fwdroll","doubleleg"],
 inversion:["granby","berimbolo","kissdragon","tornado"],tornado:["inversion","butterfly"],kimuraroll:["kimura","backcontrol"],turtleroll:["crabride","backcontrol","rnc"],
 rolldarce:["darce","frontheadlock"],kissdragon:["inversion","berimbolo","backcontrol"],imanari:["heelhook","ashigarami","saddle","anklelock"],rollkneebar:["kneebar","imanari"],granby:["inversion","backroll","retention"]});

/* ---------- BJJ 3D: no judo demos ---------- */
const M=window.MOTIONS,AL=window.MOTION_ALIAS;
// same body movement, BJJ wording
const rl=(src,steps)=>()=>{const a=M[src]();a.keys=a.keys.map((k,i)=>{const s=steps[Math.min(i,steps.length-1)];const lab=(k.lab||[]).map((l,j)=>s[1]&&s[1][j]!=null?{...l,t:s[1][j]}:l).filter(l=>l.t);return{...k,step:s[0],lab}});return a};
M["americana"]=rl("j-udegarami",[["Position",["Figure-four grip on the wrist"]],["Finish",["Pin the wrist, elbow at 90°","Slide the wrist down, lift the elbow"]]]);
M["wristlock"]=rl("j-udegarami",[["Trap the hand",["Hold the hand against your chest"]],["Finish",["Keep the wrist pinned","Bend the hand towards the forearm, slowly"]]]);
M["ezekiel"]=rl("j-sodeguruma",[["Position",["Hand behind the head grips your own sleeve"]],["Finish",["Forearm blade across the throat"]]]);
M["armtriangle"]=rl("j-katagatame",[["Start",["Partner on their back"]],["Position",["Head beside their trapped arm","Hands clasped, walk to the side and drop the hip"]]]);
M["nschoke"]=rl("j-kamishiho",[["Start",["Partner on their back"]],["North-south",["Chest on chest from the head side","Arm around the neck, sprawl the hips"]]]);
M["clockchoke"]=rl("j-okurierijime",[["Grip",["Deep thumb-in grip on the far collar"]],["Walk the clock",["Other hand pulls the lapel; walk your legs around"]]]);
M["osoto"]=rl("j-osotogari",[["Clinch",["Sleeve grip","Collar grip"]],["Off-balance",["Pull them onto one heel","Weight on this heel"]],["Step",["Step deep beside their foot"]],["Swing",["Leg behind their thigh"]],["Trip",["Sweep the leg, chest drives forward"]],["Land",["They land on their back","Keep the sleeve: follow to side control"]]]);
M["breakfall"]=rl("j-ukemi",[["Back breakfall",["Tuck the chin"]],["Back breakfall",["Sit low, close to the heels"]],["Back breakfall",["Slap the mat at about 45°","Round the back"]],["Side breakfall",[]],["Side breakfall",["One arm slaps, side down","Legs apart, not crossed"]],["Forward breakfall",[]],["Forward breakfall",["Land on forearms and palms","Head turned, knees off the mat"]]]);

// judo cards get their own judo-worded demos instead of the BJJ ones
M["j-morotegari"]=rl("doubleleg",[["Kumikata",["Uke upright, square stance"]],["Lower the hips",["Drop the hips, back straight"]],["Entry",["Deep step between uke's feet","Head outside, on uke's chest"]],["Drive",["Back foot steps up, drive forward"]],["Reap",["Both hands reap behind uke's knees"]],["Into ne-waza",["Land in yoko-shiho-gatame"]]]);
M["j-kuchikitaoshi"]=rl("singleleg",[["Entry",["Head close to uke's chest"]],["Lift the leg",["One hand scoops behind uke's knee"]],["Finish",["Drive forward and down: uke falls back"]]]);
M["j-kibisugaeshi"]=rl("anklepick",[["Kuzushi",["Pull uke's head forward and down"]],["Heel grip",["Hand cups the heel of uke's front foot"]],["Finish",["Push uke back over the trapped heel"]]]);
for(const id of["j-morotegari","j-kuchikitaoshi","j-kibisugaeshi"])delete AL[id];
const W=(x,z,y)=>[x,y??.08,z];
const S0=()=>({p:[0,.98,0],r:[0,0,0],ln:6,sd:0,tw:0,hd:0,fl:W(.16,-.05),fr:W(-.16,.05),hl:{c:[-.25,-.55,.15]},hr:{c:[.25,-.55,.15]},kp:[0,0,1],epL:null,epR:null,fyl:null,fyr:null});
const solo=(keys,start,o)=>Object.assign({solo:true,start:{tori:Object.assign(S0(),start||{})},keys,cam:[75,18,4.4],tgt:[0,.5,.4]},o||{});
const TL={fl:{l:[.13,-.3,.32]},fr:{l:[-.13,-.3,.32]}},TH={hl:{l:[.2,.15,.3]},hr:{l:[-.2,.15,.3]}};
const KN={p:[0,.62,0],ln:20,fl:W(.15,-.42,.06),fr:W(-.15,-.42,.06),kp:[0,-.5,1]};
M["fwdroll"]=()=>solo([
 {d:1,step:"Kneel",lab:[{at:"tori.handR",t:"Lead arm curved like a wheel"}],tori:{hr:W(-.12,.45,.05),hl:W(.18,.4,.05)}},
 {d:1.1,step:"Tuck",tori:{p:[0,.62,.2],r:[0,70,-15],hd:-30,...TL,hr:W(-.1,.55,.05),hl:W(.2,.5,.05)},lab:[{at:"tori.head",t:"Chin tucked, look under the opposite armpit"}]},
 {d:1.2,step:"Shoulder down",tori:{p:[.02,.48,.5],r:[0,140,-20],ln:32,hd:-30,...TL,...TH},lab:[{at:"tori.shoulderR",t:"Shoulder touches first, never the head"}]},
 {d:1.2,step:"Across the back",tori:{p:[.04,.3,.85],r:[0,220,-20],ln:32,...TL,...TH},lab:[{at:"tori.back",t:"Roll diagonally across the back"}]},
 {d:1.1,step:"To the hip",tori:{p:[.04,.25,1.1],r:[0,290,-10],ln:25,...TL,...TH},lab:[{at:"tori.pelvis",t:"Finish on the opposite hip"}]},
 {d:1.1,step:"Come up",tori:{p:[0,.62,1.3],r:[0,375,0],ln:20,fl:W(.15,.88,.06),fr:W(-.15,.88,.06),kp:[0,-.5,1],hl:{c:[-.25,-.5,.25]},hr:{c:[.25,-.5,.25]},hd:0},lab:[{at:"tori.kneeL",t:"Up on the knees, facing forward"}]}],KN);
M["backroll"]=()=>solo([
 {d:1,step:"Squat",tori:{p:[0,.5,0],r:[0,20,0],ln:25,fl:W(.15,.15),fr:W(-.15,.15),kp:[0,.3,1]},lab:[{at:"tori.pelvis",t:"Sit down close to the heels"}]},
 {d:1.1,step:"Sit and round",tori:{p:[0,.2,-.15],r:[0,-40,0],hd:-25,...TL,...TH},lab:[{at:"tori.back",t:"Round the back, chin tucked"}]},
 {d:1.2,step:"Onto the back",tori:{p:[0,.25,-.45],r:[0,-110,12],ln:30,...TL,...TH},lab:[{at:"tori.head",t:"Turn the head to one side"}]},
 {d:1.2,step:"Over the shoulder",tori:{p:[-.03,.36,-.75],r:[0,-165,28],ln:32,...TL,...TH},lab:[{at:"tori.shoulderL",t:"Over the shoulder, hands push the mat"}]},
 {d:1.2,step:"Knees down",tori:{p:[0,.62,-1.05],r:[0,-340,0],ln:20,fl:W(.15,-1.47,.06),fr:W(-.15,-1.47,.06),kp:[0,-.5,1],hl:{c:[-.25,-.5,.25]},hr:{c:[.25,-.5,.25]},hd:0},lab:[{at:"tori.kneeL",t:"Land on the knees, facing the same way"}]}],
 {},{tgt:[0,.5,-.4]});
M["granby"]=()=>solo([
 {d:1,step:"Turtle",lab:[{at:"tori.back",t:"Turtle: elbows to knees"}]},
 {d:1.1,step:"Shoulder down",tori:{p:[.05,.55,.1],r:[0,110,-35],hd:-20,...TL},lab:[{at:"tori.shoulderR",t:"Plant the shoulder, head turned away"}]},
 {d:1.2,step:"Hips over",tori:{p:[.15,.42,.1],r:[-60,150,-40],ln:30,...TL,...TH},lab:[{at:"tori.pelvis",t:"Walk the hips over the top, knees tight"}]},
 {d:1.2,step:"Across the back",tori:{p:[.3,.3,.05],r:[-130,220,-20],ln:30,...TL,...TH},lab:[{at:"tori.back",t:"Across the upper back, not the neck"}]},
 {d:1.2,step:"Guard",tori:{p:[.35,.16,0],r:[-180,270,0],ln:0,hd:20,fl:{l:[.15,-.45,.35]},fr:{l:[-.15,-.45,.35]},hl:{c:[-.2,-.3,.3]},hr:{c:[.2,-.3,.3]}},lab:[{at:"tori.footL",t:"On your back, legs between you and them"}]}],
 {p:[0,.5,0],r:[0,80,0],ln:0,hd:-10,fl:W(.15,-.42,.06),fr:W(-.15,-.42,.06),kp:[0,0,1],hl:W(.12,.3,.04),hr:W(-.12,.35,.04)},{tgt:[.2,.35,.1],cam:[40,25,4]});
const T0=()=>({p:[0,.98,-.45],r:[0,0,0],ln:6,sd:0,tw:0,hd:0,fl:W(.16,-.53),fr:W(-.16,-.4),hl:"uke.sleeveR",hr:"uke.lapelL",kp:[0,0,1],epL:null,epR:null,fyl:null,fyr:null});
const U0=()=>({p:[0,.98,.45],r:[180,0,0],ln:6,sd:0,tw:0,hd:0,fl:W(-.16,.53),fr:W(.16,.4),hl:{c:[-.25,-.45,.25]},hr:{c:[.25,-.45,.25]},kp:[0,0,1],epL:null,epR:null,fyl:null,fyr:null});
M["imanari"]=()=>({start:{tori:T0(),uke:U0()},cam:[95,18,4.4],tgt:[0,.5,.2],keys:[
 {d:1,step:"Grip",tori:{hl:"uke.sleeveR",hr:"uke.neck"},lab:[{at:"tori.handR",t:"Collar tie or grip first"}]},
 {d:1.1,step:"Step to the side",tori:{p:[-.25,.9,-.3],r:[-35,0,0],fl:W(.0,-.38),fr:W(-.35,-.2),ln:14},lab:[{at:"tori.footR",t:"Step off to the side, not straight in"}]},
 {d:1.2,step:"Drop",tori:{p:[-.2,.5,-.05],r:[-70,70,-25],hd:-25,fl:W(.0,-.3),fr:{l:[-.13,-.3,.32]},hl:W(-.05,.15,.04),hr:"uke.kneeL"},lab:[{at:"tori.shoulderR",t:"Drop the shoulder to the mat in front of their feet"}]},
 {d:1.3,step:"Roll across",tori:{p:[0,.48,.15],r:[-90,150,-15],fl:{l:[.13,-.3,.32]},fr:{l:[-.13,-.3,.32]},hl:"uke.ankleR",hr:"uke.kneeR"},lab:[{at:"tori.pelvis",t:"Hips invert over your head, across their legs"}]},
 {d:1.3,step:"Entangle",tori:{p:[.1,.16,.2],r:[-90,270,0],fl:{m:"uke.hipR",o:[.08,0,-.05]},fr:{m:"uke.kneeR",o:[.1,-.08,.05]},kp:[0,1,0],hl:"uke.ankleR",hr:"uke.ankleR",hd:15},uke:{ln:14,r:[180,-6,0]},lab:[{at:"tori.footL",t:"Legs wrap the leg, knee line controlled"}]},
 {d:1.2,step:"Off-balance",uke:{p:[-.05,.55,.55],r:[180,-40,8],fl:W(-.25,.95),hl:W(-.4,.95,.04)},lab:[{at:"uke.handL",t:"They fall: hug the heel before any finish"}]}]});
for(const id of ["americana","wristlock","ezekiel","armtriangle","nschoke","clockchoke","granby"])delete AL[id];
Object.assign(AL,{inversion:"backroll",tornado:"butterfly",kimuraroll:"kimura",turtleroll:"backcontrol",rolldarce:"darce",kissdragon:"backcontrol",rollkneebar:"anklelock","c-blackbelt":"closedguard"});
})();
