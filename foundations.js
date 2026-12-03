/* Judo foundations: expanded fundamentals. Original write-ups based on widely taught Kodokan
   and club-coaching fundamentals. Loaded after the other content files. */
(function(){
const byId=id=>JUDO.find(t=>t.id===id);
const add=(id,o)=>{const t=byId(id);if(!t)return;const p=o.p;delete o.p;Object.assign(t,o);if(p)t.p=[...t.p,...p]};

/* ---------- richer versions of the original seven foundation cards ---------- */
add("j-ukemi",{
 m:"Reaching back with a straight arm to catch yourself. Slap the mat instead and let your back take the fall.",
 p:["Progression: learn each fall from lying, then sitting, then squatting, then standing, then walking, and only then from a partner's throw",
 "Slap at the moment your back or side touches, not before: early slaps hit nothing and late slaps leave the shoulder to take the impact",
 "Keep your chin tucked through the whole fall, even when you're tired at the end of randori",
 "Rolling falls (mae-mawari) go over the shoulder blade, never over the head or the point of the shoulder",
 "Daily practice: 10 of each fall at the start of every session keeps them automatic",
 "When you're thrown in randori, a good breakfall is a skill, not a defeat: tense the neck, slap and turn to face your partner"]});
add("j-shisei",{
 m:"Bending forward at the waist with stiff arms. It feels safe but gives away your forward balance and slows every attack.",
 p:["Check: you should be able to step in any direction without first shifting your weight",
 "Head up and eyes on uke's chest or shoulders, not the feet: you'll see the whole body move",
 "Bend at the knees to lower yourself, never at the waist",
 "Relaxed shoulders and elbows close to the body make you harder to read and harder to throw",
 "Square stance (feet level) suits ai-yotsu; a staggered stance suits kenka-yotsu and protects against the inside reaps"]});
add("j-kumikata",{
 m:"Holding on tightly with straight arms. You tire quickly, can't feel uke's movement and can't attack.",
 p:["Grip order: get your grip, deny uke's grip, attack, then re-grip. Four phases, repeated all match",
 "Grip the gi, not the arm: take cloth deep in the hand so it can't be snapped away",
 "Under the current IJF rules you can grip inside the sleeve in tachi-waza; holding it for long without attacking still risks a shido",
 "Learn one dominant grip and two backups instead of a little of everything",
 "Grip-fighting drill: 30-second rounds where you only fight for your grip and score a point each time you get it"]});
add("j-taisabaki",{
 m:"Turning on flat feet with straight legs. Turns are slow, the hips stay high and uke's weight never comes onto you.",
 p:["Arrive in the turn with your knees bent below uke's belt; the lower your hips, the easier the lift",
 "Feet end parallel and inside uke's feet for koshi-waza and seoi-nage",
 "The head turns first, the hips follow and the feet finish: lead with the eyes",
 "Practise the same turn on both sides; it pays off when uke goes left-handed"]});
add("j-kuzushi",{
 m:"Pulling uke towards you with the arms only. Uke just steps forward and stays balanced.",
 p:["Uke is only broken when they can't recover by taking one normal step",
 "Best moment: when uke is about to step or has just put weight on a foot",
 "Uke's weight goes the way their head goes: control the head and you control the balance",
 "Drill: in pairs, take turns breaking balance in all eight directions without throwing, 3 reps each"]});
add("j-tsukuri",{
 m:"Entering first and breaking balance second. Uke has time to block with the hips.",
 p:["Test: freeze at the end of tsukuri. If uke can stand up straight, your kuzushi was lost on the way in",
 "Close the gap completely: your belt knot against uke's body for koshi-waza",
 "Ten slow, perfect entries are worth more than fifty sloppy fast ones"]});
add("j-training",{
 m:"Doing uchikomi fast from the first rep. You repeat your mistakes at speed.",
 p:["Uchikomi quality check: correct kuzushi, feet in the right spot, hips lower than uke's, head up, uke on their toes",
 "Use speed uchikomi (as many good reps as you can in 20 seconds) only once the shape is right",
 "Three-person uchikomi: a third partner holds uke from behind so you can load fully without throwing",
 "Keep a training journal: write down one thing that worked and one thing that didn't after every session"]});

/* ---------- new foundation cards ---------- */
JUDO.push(
{id:"j-principles",cat:"fund",lv:1,name:"Seiryoku-zenyo & jita-kyoei",en:"Judo's two core principles",
 d:"Jigoro Kano built judo on two ideas. Seiryoku-zenyo means maximum efficiency with minimum effort. Jita-kyoei means mutual welfare and benefit. The first shapes how you throw; the second shapes how you train.",
 p:["Ju (gentleness, giving way): when uke pushes, don't push back. Step aside and let their force carry them past you",
 "Action and reaction: push, and uke pushes back; pull with their push and they lose balance using their own strength",
 "Efficiency check: if a throw takes a lot of strength, the kuzushi or the timing is wrong",
 "Jita-kyoei on the mat: be a good uke, control your partner as you throw them and match your intensity to theirs",
 "Off the mat: judo's moral code includes courtesy, courage, honesty, honour, modesty, respect, self-control and friendship",
 "Kano described the aim of judo as perfecting yourself and contributing to society, not just winning"],
 m:"Meeting force with force. Two strong pushes just cancel out, and the stronger player wins.",
 c:"Uke pushes → step back with ushiro-sabaki → uki-otoshi, tai-otoshi or tomoe-nage. Uke pulls → go with it → o-uchi-gari or o-soto-gari"},
{id:"j-rei",cat:"fund",lv:1,name:"Rei-ho",en:"Etiquette and bowing",
 d:"Judo starts and ends with a bow. Rei shows respect to your partner, your teacher and the dojo, and the routines also keep training safe and orderly.",
 p:["Ritsurei (standing bow): heels together, bend about 30° at the hips, hands slide to the front of the thighs, pause, then rise",
 "Zarei (kneeling bow): from seiza, place both hands on the mat in front of the knees, bow until your head is about a fist above the mat, then rise",
 "Kneeling down: left knee down first, then the right. Standing up: right knee up first, then the left (sa-za u-ki)",
 "Bow when you enter and leave the dojo, to your teacher at the start and end of class, and to each partner before and after practice",
 "Clean, dry gi; short fingernails and toenails; no jewellery; long hair tied back with something soft",
 "Wear sandals off the mat and never on it, so the mat stays clean",
 "If you need to adjust your gi during practice, turn away from the teacher or front of the dojo",
 "Wait for a gap before stepping onto a busy mat, and always keep watch for other pairs being thrown towards you"],
 m:"A rushed, nodding bow with eyes down. Bow properly, and in shiai keep your eyes on your opponent."},
{id:"j-shintai",cat:"fund",lv:1,name:"Shintai",en:"Moving with a partner",
 d:"Shintai is how you move around the mat while gripping. Good movement keeps your posture and balance, and it also creates the moments when uke's feet are light enough to sweep.",
 p:["Tsugi-ashi: the lead foot moves, the trailing foot follows and never passes it. Use it forwards, backwards and sideways",
 "Feet slide close to the mat (suri-ashi); don't hop or bounce",
 "Never cross your feet or bring them together: that's when foot sweeps land",
 "Keep the same distance and posture while moving. Your hips should travel level, not bob up and down",
 "Move in circles as well as lines: turning uke round sets up most throws",
 "Ayumi-ashi (normal walking) covers distance; tsugi-ashi keeps you safe close up",
 "Drill: one partner leads and the other follows for a minute without losing posture, then swap"],
 m:"Bringing the feet together when you step sideways. It's the exact moment okuri-ashi-harai and de-ashi-harai are waiting for."},
{id:"j-hands",cat:"fund",lv:1,name:"Hikite & tsurite",en:"What each hand does",
 d:"Most throws use the same two-hand action. Hikite (the pulling hand on the sleeve) steers uke's upper body. Tsurite (the lifting hand on the lapel) lifts uke and pins them to the direction you've chosen.",
 p:["Hikite pulls up and out, as if checking a wristwatch, with the elbow leading. It opens uke's side and stops them turning away",
 "Keep the hikite pull going until uke lands: letting go is the most common reason a throw scores less than ippon",
 "Tsurite lifts and pushes: the forearm stays upright like a lever and drives into uke's chest or armpit",
 "Both hands work together in the same direction; if they pull in different directions, uke just straightens up",
 "Between attacks: elbows down, wrists firm, arms relaxed",
 "Partner drill: without stepping, use only the hands to put uke on their toes in each front direction, 5 reps a side"],
 m:"Pulling the sleeve down towards your hip too early. Uke's shoulder drops, and the throw turns into a drop rather than a lift."},
{id:"j-defence",cat:"fund",lv:1,name:"Defending throws",en:"Staying on your feet safely",
 d:"Good defence is mostly posture and movement, not strength. Stop the throw before it starts, and if you do go over, land safely.",
 p:["Win the grips: most throws start with a grip, and if uke can't hold you they can't throw you",
 "Hip block: as uke turns in, drop your hips and push your hip forward into their lower back",
 "Step around: walk around the attacking leg or hip so uke turns into empty space",
 "Keep your feet apart and moving; stiff legs and crossed feet make you easy to sweep",
 "Use your hand on uke's hip or belt as a frame to keep a gap for koshi-waza",
 "Never post a hand on the mat or land on your head to avoid a score: take the breakfall",
 "Defence becomes attack: a blocked throw often leaves uke off balance for ura-nage, ushiro-goshi or a counter sweep"],
 m:"Bending over in a stiff, low stance all the time. It stops some throws, but you can't attack and you'll pick up shidos for negative judo.",
 n:"If uke turns in and fails, follow them to the mat and attack immediately before they cover up."},
{id:"j-newazamove",cat:"fund",lv:1,name:"Ne-waza movement",en:"Bridge, shrimp and turning",
 d:"The basic ground movements behind every escape and attack in ne-waza. Drill them solo until they need no thought.",
 p:["Bridge (upa): drive off both feet, lift the hips and turn over one shoulder, not straight up",
 "Shrimp (ebi): turn onto your side, push off the bottom foot and drive your hips back, away from your partner",
 "Combine them: bridge to create space, then shrimp to fill it with a knee or a leg",
 "Turning to the knees: from your side, tuck the near knee under and come up to all fours",
 "Forward and backward rolls on the shoulder help you recover position after a throw",
 "Drill: lengths of the mat doing shrimps, then bridge and shrimp, 3 to 5 rounds as a warm-up"],
 m:"Pushing on uke's chest with straight arms while flat on your back. Frame, bridge and move your hips instead.",
 c:"Bridge and roll → escape kesa-gatame. Shrimp → recover guard from yoko-shiho-gatame"},
{id:"j-timing",cat:"fund",lv:2,name:"Timing & reading the step",en:"Debana and the moving foot",
 d:"The same throw that fails against a still opponent works easily at the right moment. Timing means attacking as uke's weight moves, not after it has settled.",
 p:["Debana: catch uke as they start to move or step, before their foot carries weight",
 "A foot that's moving can be swept with almost no effort; once it's weighted it can't be moved",
 "Sen-no-sen: attack as uke begins their own attack. Go-no-sen: let it fail, then counter",
 "Watch uke's hips and chest, not the feet: the hips move first",
 "Rhythm: two steps in a pattern, then attack on the third when uke expects the same step",
 "Use your own movement to set uke's timing: step back, and they step forward into your sweep",
 "Drill: moving uchikomi where you only attack as uke's foot lands, then only as it lifts"],
 m:"Waiting for a perfect, still position. Throws work best on a moving opponent.",
 c:"De-ashi-harai, okuri-ashi-harai and ko-uchi-gari are pure timing throws: train them to build the sense"},
{id:"j-rules",cat:"fund",lv:1,name:"Match rules & referee calls",en:"How a shiai works",
 d:"The basics of an IJF-rules match, so you know what the referee is saying and how scores work. Local clubs and age groups often use modified rules, and the IJF reviews the rules regularly, so check the current version before you compete.",
 p:["Rei: bow onto the mat, then to each other. Hajime: start. Matte: stop. Sore-made: the match is over",
 "Osaekomi: the hold-down has started. Toketa: the hold is broken",
 "Ippon wins outright: a clean throw to the back with force, speed and control, a submission or a 20-second hold-down",
 "Waza-ari: a throw missing one ippon element, or a 10 to 19-second hold. Two waza-ari make ippon",
 "Yuko (back since 2025): side landings and some rear landings, or a 5 to 9-second hold. Yuko never adds up to a waza-ari",
 "Shido: a minor penalty, for example passivity, false attacks or illegal grips. Three shido lose the match (hansoku-make)",
 "Golden score: if scores are level when time runs out, the first score or penalty decides the match",
 "Leg grabs, dangerous techniques (like diving head-first) and certain grips are penalised; joint locks are only allowed on the elbow"],
 m:"Not knowing the penalties. Many close matches are lost on shidos rather than throws."},
{id:"j-solodrills",cat:"fund",lv:1,name:"Solo training",en:"Drills you can do anywhere",
 d:"You can keep your judo sharp without a partner or a mat. Useful when travelling, between classes or recovering from a small injury.",
 p:["Shadow uchikomi: your tokui-waza entries in the air, slowly, then at speed, 3 × 20 a side",
 "Band uchikomi: tie a resistance band or belt to a post and pull it as hikite and tsurite while turning in, 3 × 15",
 "Footwork lines: tsugi-ashi forward, back and sideways, and mae- and ushiro-mawari turns, 2 minutes each",
 "Ukemi on grass, a bed or a soft mat: back and side falls from sitting, 10 each",
 "Grip strength: towel or gi pull-ups and hangs, wringing out a towel, farmer's carries",
 "Ne-waza movement: shrimps, bridges and turning to the knees, 3 rounds",
 "Visualisation: picture your throw step by step, with the correct kuzushi, for 5 minutes",
 "Watch your own randori footage or high-level matches and note when throws actually land"],
 m:"Fast, sloppy shadow uchikomi. Solo work only helps if each rep has the right shape."}
);

/* ---------- 3D scenes ---------- */
const W=(x,z,y)=>[x,y??.08,z];
const T0=()=>({p:[0,.98,-.45],r:[0,0,0],ln:6,sd:0,tw:0,hd:0,fl:W(.16,-.53),fr:W(-.16,-.4),hl:"uke.sleeveR",hr:"uke.lapelL",kp:[0,0,1],epL:null,epR:null,fyl:null,fyr:null});
const U0=()=>({p:[0,.98,.45],r:[180,0,0],ln:6,sd:0,tw:0,hd:0,fl:W(-.16,.53),fr:W(.16,.4),hl:"tori.sleeveR",hr:"tori.lapelL",kp:[0,0,1],epL:null,epR:null,fyl:null,fyr:null});
const pair=(keys,o)=>Object.assign({start:{tori:T0(),uke:U0()},keys,cam:[55,14,4.2],tgt:[0,.7,0]},o||{});
const GRIP={d:.9,step:"Grip",lab:[{at:"tori.handL",t:"Hikite: uke's sleeve"},{at:"tori.handR",t:"Tsurite: uke's lapel"}]};
const S0=()=>({p:[0,.98,0],r:[0,0,0],ln:6,sd:0,tw:0,hd:0,fl:W(.16,-.05),fr:W(-.16,.05),hl:{c:[-.25,-.55,.15]},hr:{c:[.25,-.55,.15]},kp:[0,0,1],epL:null,epR:null,fyl:null,fyr:null});
const soloS=(keys,start,o)=>Object.assign({solo:true,start:{tori:Object.assign(S0(),start||{})},keys,cam:[40,22,4.2],tgt:[0,.6,0]},o||{});
const M=window.MOTIONS;

M["j-shintai"]=()=>pair([GRIP,
 {d:.7,step:"Tsugi-ashi forward",tori:{p:[0,.96,-.32],fr:W(-.16,-.15)},uke:{p:[0,.96,.58],fl:W(-.16,.78)},lab:[{at:"tori.footR",t:"Lead foot slides forward"},{at:"uke.footL",t:"Uke's back foot retreats"}]},
 {d:.7,step:"Tsugi-ashi forward",tori:{p:[0,.97,-.22],fl:W(.16,-.28)},uke:{p:[0,.97,.68],fr:W(.16,.65)},lab:[{at:"tori.footL",t:"Back foot follows, never passes"},{at:"tori.head",t:"Same distance, same posture"}]},
 {d:.7,step:"Sideways",tori:{p:[.1,.96,-.22],fl:W(.38,-.28)},uke:{p:[.1,.96,.68],fr:W(.38,.65)},lab:[{at:"tori.footL",t:"Step to the side with the near foot first"}]},
 {d:.7,step:"Sideways",tori:{p:[.2,.97,-.22],fr:W(.04,-.15)},uke:{p:[.2,.97,.68],fl:W(.04,.78)},lab:[{at:"tori.footR",t:"Feet never come together or cross"}]},
 {d:.8,step:"Tsugi-ashi back",tori:{p:[.2,.96,-.34],fl:W(.36,-.53)},uke:{p:[.2,.96,.56],fr:W(.36,.4)},lab:[{at:"tori.footL",t:"Moving back: rear foot first"}]},
 {d:.8,step:"Tsugi-ashi back",tori:{p:[.2,.98,-.45],fr:W(.04,-.4)},uke:{p:[.2,.98,.45],fl:W(.04,.53)},lab:[{at:"tori.pelvis",t:"Hips level: no bobbing up and down"}]}],
 {tgt:[.1,.7,0]});

M["j-principles"]=()=>pair([GRIP,
 {d:1,step:"Uke pushes",uke:{p:[0,.96,.3],ln:16,fr:W(.16,.16)},tori:{p:[0,.98,-.52],ln:0,fr:W(-.16,-.48),fl:W(.16,-.6)},arr:[{p:"uke.chest",v:[0,0,-.5]}],lab:[{at:"uke.chest",t:"Uke pushes forward"}]},
 {d:1,step:"Give way",tori:{p:[-.04,.95,-.6],r:[55,0,0],ln:4,fr:W(-.06,-.86),fyr:55},uke:{p:[-.04,.95,.12],r:[180,16,0],ln:18,fr:W(.12,-.06),fl:W(-.16,.36)},arr:[{p:"uke.chest",v:[-.15,-.05,-.5]}],
  lab:[{at:"tori.footR",t:"Don't push back: step back and turn (ushiro-sabaki)"},{at:"uke.head",t:"Uke's own push carries them forward"}]},
 {d:1,step:"Opportunity",tori:{ln:10,tw:-15},uke:{p:[-.06,.97,.08],r:[180,22,6]},lab:[{at:"uke.footR",t:"Uke on the toes: a throw now needs little strength"},{at:"tori.handL",t:"Keep steering with the sleeve"}]},
 {d:1,step:"Reset",tori:T0(),uke:U0(),lab:[{at:"tori.head",t:"Seiryoku-zenyo: best use of energy"}]}]);

M["j-hands"]=()=>pair([GRIP,
 {d:1,step:"Hikite",tori:{tw:-12,ln:2},uke:{hr:[.42,1.38,-.12],r:[180,6,-6],ln:12},arr:[{p:"tori.handL",v:[.25,.25,-.2]}],lab:[{at:"tori.handL",t:"Hikite: up and out, like checking a watch"},{at:"tori.elbowL",t:"Elbow leads the pull"}]},
 {d:1,step:"Tsurite",tori:{tw:-6},uke:{p:[0,1.03,.4],r:[180,12,-4],ln:16,fl:W(-.16,.53,.12),fr:W(.16,.4,.12)},arr:[{p:"tori.handR",v:[0,.3,.05]}],lab:[{at:"tori.handR",t:"Tsurite lifts: forearm upright like a lever"},{at:"uke.footR",t:"Uke rises onto the toes"}]},
 {d:1,step:"Together",tori:{tw:-14},uke:{p:[.1,1.02,.34],r:[180,14,-10],ln:18},arr:[{p:"uke.chest",v:[.3,0,-.3]}],lab:[{at:"uke.chest",t:"Both hands steer uke to the same corner"}]},
 {d:1,step:"Elbows down",tori:T0(),uke:U0(),lab:[{at:"tori.elbowR",t:"Between attacks: elbows down, arms relaxed"}]}]);

M["j-rei"]=()=>soloS([
 {d:.9,step:"Ritsurei",lab:[{at:"tori.footL",t:"Heels together"},{at:"tori.head",t:"Stand tall"}]},
 {d:1,step:"Ritsurei",tori:{r:[0,24,0],ln:20,hd:6,hl:{c:[-.12,-.5,.32]},hr:{c:[.12,-.5,.32]}},lab:[{at:"tori.handL",t:"Bow about 30°, hands slide down the thighs"}]},
 {d:.8,step:"Ritsurei",tori:{r:[0,0,0],ln:4,hd:0,hl:{c:[-.25,-.55,.15]},hr:{c:[.25,-.55,.15]}}},
 {d:1,step:"Kneel",tori:{p:[0,.62,.02],ln:4,fl:W(.12,-.42,.06),fr:W(-.12,.32),kp:[0,-.3,1]},lab:[{at:"tori.kneeL",t:"Left knee down first"}]},
 {d:1,step:"Seiza",tori:{p:[0,.52,-.08],ln:0,fl:W(.1,-.4,.05),fr:W(-.1,-.4,.05),kp:[0,-.25,1],hl:{c:[-.14,-.45,.32]},hr:{c:[.14,-.45,.32]}},lab:[{at:"tori.pelvis",t:"Seiza: sit on the heels, back straight"}]},
 {d:1.1,step:"Zarei",tori:{ln:48,hd:8,hl:W(.1,.42,.05),hr:W(-.1,.42,.05)},lab:[{at:"tori.handL",t:"Hands on the mat, bow from the hips"}]},
 {d:.9,step:"Seiza",tori:{ln:0,hd:0,hl:{c:[-.14,-.45,.32]},hr:{c:[.14,-.45,.32]}}},
 {d:1,step:"Stand",tori:{p:[0,.62,.02],fr:W(-.12,.32),fl:W(.12,-.42,.06)},lab:[{at:"tori.kneeR",t:"Right knee up first"}]},
 {d:.9,step:"Stand",tori:S0()}],{fl:W(.08,0),fr:W(-.08,0),ln:2},{cam:[70,14,3.8],tgt:[0,.55,0]});

const SUP={p:[0,.13,0],r:[0,-88,0],ln:0,hd:15,fl:W(.16,.42),fr:W(-.16,.42),kp:[0,1,.3],hl:{c:[-.2,-.25,.15]},hr:{c:[.2,-.25,.15]}};
M["j-newazamove"]=()=>soloS([
 {d:.9,step:"Start",lab:[{at:"tori.footL",t:"Feet flat, close to the hips"}]},
 {d:1,step:"Bridge",tori:{p:[0,.36,.02],r:[0,-112,12],hd:25},arr:[{p:"tori.pelvis",v:[0,.35,0]}],lab:[{at:"tori.pelvis",t:"Drive the hips up off both feet"},{at:"tori.head",t:"Turn over one shoulder"}]},
 {d:.8,step:"Down",tori:SUP},
 {d:1,step:"Shrimp",tori:{p:[.02,.16,-.25],r:[0,-88,62],hd:20,fl:W(.08,.3),fr:W(-.12,.18),hl:{c:[-.05,-.3,.35]},hr:{c:[.12,-.25,.38]}},arr:[{p:"tori.pelvis",v:[0,0,-.35]}],lab:[{at:"tori.pelvis",t:"On your side, hips drive back"},{at:"tori.handR",t:"Hands frame in front"}]},
 {d:.8,step:"Down",tori:SUP}],
 SUP,{cam:[80,30,3.6],tgt:[0,.25,0]});

Object.assign(window.MOTION_ALIAS,{"j-defence":"j-shisei","j-timing":"j-deashiharai","j-solodrills":"j-taisabaki"});

/* ---------- links and learning paths ---------- */
Object.assign(LINKS,{"j-principles":["j-kuzushi","j-ukiotoshi","j-taiotoshi"],"j-rei":["j-shisei"],"j-shintai":["j-taisabaki","j-okuriashi","j-deashiharai"],
 "j-hands":["j-kumikata","j-kuzushi","j-seoinage"],"j-defence":["j-shisei","j-uranage","j-ushirogoshi","j-ukemi"],"j-newazamove":["j-kesa","j-yokoshiho","j-tr-defend"],
 "j-timing":["j-deashiharai","j-okuriashi","j-kouchigari","j-shintai"],"j-rules":["j-ukemi"],"j-solodrills":["j-training","j-taisabaki","j-ukemi"]});
const P=PATHS.judo;const f=P.find(s=>s.lv===1);
if(f){f.d="Etiquette, breakfalls, posture, movement, gripping, the two hands, kuzushi and ground movement. Learn these before anything else, then keep coming back to them.";
 f.ids=["j-rei","j-principles","j-ukemi","j-shisei","j-shintai","j-taisabaki","j-kumikata","j-hands","j-kuzushi","j-tsukuri","j-defence","j-newazamove","j-rules","j-solodrills","j-training"]}
const two=P.find(s=>s.lv===2);if(two)two.ids.unshift("j-timing");
})();

/* ---------- BJJ pacing: slower moves and a pause on every position ---------- */
window.paceBJJ=function(a){if(!a||a._paced)return a;a._paced=true;
 const tx=x=>typeof x!=="string"?x:x.replace(/\bUke's\b/g,"Partner's").replace(/\buke's\b/g,"partner's").replace(/\bUke\b/g,"Partner").replace(/\buke\b/g,"partner").replace(/\btori\b/gi,"you");
 a.who=["You","Partner"];
 a.keys=a.keys.map(k=>Object.assign({},k,{d:Math.max(1.2,(k.d??1.1)*1.6),hold:k.hold??.8,step:tx(k.step),lab:(k.lab||[]).map(l=>Object.assign({},l,{t:tx(l.t)}))}));return a};
