/* Advanced content, levels, learning paths, competition hub and technique links. Original write-ups. */
(function(){
const LV=["","Beginner","Intermediate","Advanced","Expert","Beyond black belt"];
window.LEVEL_NAMES=LV;
window.LEVEL_BELTS={judo:["","6th–5th kyu (white–yellow)","4th–3rd kyu (orange–green)","2nd–1st kyu (blue–brown)","Shodan–Sandan (1st–3rd dan)","Yondan+ (4th dan and above)"],
 bjj:["","White belt","Blue belt","Purple belt","Brown–black belt","Black belt degrees"]};

/* ---------- extra judo cards ---------- */
JUDO.push(
{id:"j-dropseoi",cat:"te",lv:3,name:"Drop seoi-nage",en:"Seoi-nage onto the knees",
 k:"Mae: forward and down",s:"Back-step turn while dropping straight onto both knees between uke's feet",g:"Standard, or sleeve plus lapel with the elbow under the armpit",
 p:["Drop vertically. Don't fall forward first, or you give uke your back","Knees land inside uke's feet so your hips are right under uke's centre","The hikite pulls around in a circle, not just down","Lift slightly with the hips as you turn so uke rolls over, not onto you"],
 m:"Dropping in front of uke with no kuzushi. It reads as a false attack and can earn a shido.",
 c:"Drop seoi-nage → ko-uchi-gari when uke steps back; feint drop seoi → o-uchi-gari",
 n:"If uke sprawls, turn straight into turtle attacks: sankaku or okuri-eri-jime.",
 r:"Competition note: an attack with no real kuzushi or commitment can be judged a false attack (shido)."},
{id:"j-kouchimakikomi",cat:"ashi",lv:3,name:"Ko-uchi-makikomi",en:"Minor inner reap with wrap",
 k:"Migi-ushiro-sumi: uke's right-back corner",s:"Step in tight, wrap uke's right arm under your armpit and fall forward onto it",g:"Sleeve grip plus your arm wrapped over uke's right arm",
 p:["Trap uke's arm tightly in your armpit","Reap the heel as in ko-uchi-gari while driving your body forward","Fall to the mat with uke, chest on chest","Great against a stiff-armed, upright uke"],
 m:"Letting go of the arm. Uke turns out and lands on their front.",c:"Seoi-nage → ko-uchi-makikomi when uke leans back",n:"You land on top: go straight to kesa-gatame or yoko-shiho-gatame."},
{id:"j-osotogaeshi",cat:"ashi",lv:3,name:"O-soto-gaeshi",en:"Major outer counter",
 k:"Back onto uke's own reaping side",s:"Absorb uke's o-soto-gari, then turn your hips into them",g:"Keep both grips and stay upright",
 p:["Bend the supporting knee slightly to absorb the reap","Lift uke's reaping leg with your own leg as they come in","Turn your chest into uke and reap them back","Timing: you counter as uke commits, not before"],
 m:"Leaning away. You give uke the back-corner kuzushi they want.",c:"Counter to o-soto-gari and o-soto-guruma",n:"Follow straight into kesa-gatame."},
{id:"j-tsubamegaeshi",cat:"ashi",lv:4,name:"Tsubame-gaeshi",en:"Swallow counter",
 k:"Sideways, in the direction of uke's sweep",s:"Lift your foot over uke's sweeping foot, then sweep it back",g:"Standard",
 p:["Read uke's de-ashi-harai or okuri-ashi-harai","Lift your foot just over the sweep","Immediately sweep uke's sweeping foot in the same direction","Lift with the hands as you sweep"],
 m:"Lifting the foot too high, which makes you too slow to counter.",c:"Counter to foot sweeps",n:"Uke drops beside you: kesa-gatame."},
{id:"j-renraku",cat:"fund",lv:3,name:"Renraku-waza",en:"Combinations",
 d:"Combinations link one attack to the next so uke's reaction to the first throw sets up the second. Different directions are the key: forward ↔ backward.",
 p:["Ko-uchi-gari → seoi-nage: uke lifts the foot and steps forward, so you turn in","O-uchi-gari → uchi-mata: uke pushes back against the reap, so you go forward","Seoi-nage → ko-uchi-gari: uke pulls back from the turn-in, so you take the heel","Tai-otoshi ↔ o-uchi-gari: side-to-back changes","Sasae-tsurikomi-ashi → harai-goshi: the block makes uke step around","Drill each pair 10–20 times a session until the second attack is automatic","Build 2–3 personal chains around your tokui-waza"]},
{id:"j-kaeshi",cat:"fund",lv:3,name:"Kaeshi-waza",en:"Counter systems",
 d:"Counters use uke's committed attack. Learn the main counters to the common throws, and the counters to your own favourite throws.",
 p:["Uchi-mata → uchi-mata-sukashi (slip) or a hip lift (utsuri-goshi)","O-soto-gari → o-soto-gaeshi","Seoi-nage → ura-nage, ushiro-goshi or a sumi-gaeshi drop-back","Harai-goshi → harai-goshi-gaeshi or tani-otoshi","Foot sweeps → tsubame-gaeshi","Stay balanced and upright: posture is what makes counters possible","Drill counters at 30–50% speed with a cooperative partner first"]},
{id:"j-gripseq",cat:"fund",lv:3,name:"Competition grip sequences",en:"Kumi-kata for shiai",
 d:"At competition level the grip fight is a battle for first and dominant grips, usually decided in seconds.",
 p:["Plan your first grip: most players go hikite first to control uke's lapel hand","Kenka-yotsu: fight for the inside lapel position and attack the side uke can't block","Grip and attack within a few seconds: holding a grip without attacking draws penalties","Break grips one-handed and re-grip immediately; repeated breaking just to avoid judo is penalised","Use tempo changes: a fast grip-and-attack, then a pause to draw a reaction","Have one attack ready for every grip you're likely to get: standard, high collar, one-sided"]},
{id:"j-newazasys",cat:"trans",lv:3,name:"Ne-waza turtle systems",en:"Attacking the defensive judoka",
 d:"Most judo ne-waza happens against a turtled opponent who wants the referee to call matte. You need fast, rehearsed entries.",
 p:["Break the turtle with the belt and collar: drag uke onto their side","Sankaku turnover: the most reliable pin entry against the turtle","Okuri-eri-jime with a leg hooked over the arm for control","Juji-gatame roll (the 'Kosen roll' family) against a tight turtle","Work for 10–20 seconds max: show progress or the referee stops it","Drill each entry from the turtle 50 times a week"]},
{id:"j-kosen",cat:"trans",lv:4,name:"Kosen-style ne-waza",en:"Guard-based judo groundwork",
 d:"Kosen judo is a groundwork-heavy tradition that allows entering ne-waza by pulling guard. It shares a lot with modern BJJ and is a deep resource for judoka.",
 p:["Guard pulling and sweeping from the bottom","Leg entanglements for passing and turning","Triangle and armlock systems from the guard","Great cross-training with BJJ: study both"],
 r:"Pulling guard to enter ne-waza is penalised in standard IJF rules; use Kosen ideas once you're legally on the ground."},
{id:"j-nagenokata",cat:"fund",lv:4,name:"Nage-no-kata",en:"Forms of throwing",
 d:"The first formal kata: 15 throws in 5 sets of 3 (te-waza, koshi-waza, ashi-waza, ma-sutemi, yoko-sutemi), each thrown right then left. Usually needed for shodan grading.",
 p:["Te-waza: uki-otoshi, seoi-nage, kata-guruma","Koshi-waza: uki-goshi, harai-goshi, tsurikomi-goshi","Ashi-waza: okuri-ashi-harai, sasae-tsurikomi-ashi, uchi-mata","Ma-sutemi-waza: tomoe-nage, ura-nage, sumi-gaeshi","Yoko-sutemi-waza: yoko-gake, yoko-guruma, uki-waza","Focus on correct kuzushi, distance and rhythm, not speed","Practise with the same partner; uke's role is as important as tori's"]},
{id:"j-katamenokata",cat:"fund",lv:4,name:"Katame-no-kata",en:"Forms of grappling",
 d:"15 groundwork techniques in 3 groups of 5: holds, chokes and joint locks. Usually needed around nidan.",
 p:["Osaekomi-waza: kesa-gatame, kata-gatame, kami-shiho-gatame, yoko-shiho-gatame, kuzure-kami-shiho-gatame","Shime-waza: kata-juji-jime, hadaka-jime, okuri-eri-jime, kata-ha-jime, gyaku-juji-jime","Kansetsu-waza: ude-garami, ude-hishigi-juji-gatame, ude-hishigi-ude-gatame, ude-hishigi-hiza-gatame, ashi-garami","Uke tries to escape each hold, and tori adjusts: a lesson in pin control"]},
{id:"j-kimenokata",cat:"fund",lv:5,name:"Kime-no-kata",en:"Forms of decision",
 d:"An older kata of self-defence situations, kneeling and standing, including defences against strikes and weapons. Typically studied at higher dan grades.",
 p:["Idori: 8 kneeling techniques","Tachiai: 12 standing techniques","Teaches distance, timing and decisive control","Study with a qualified kata coach"]},
{id:"j-junokata",cat:"fund",lv:5,name:"Ju-no-kata",en:"Forms of gentleness",
 d:"A flowing kata of 15 techniques in 3 sets showing the principle of yielding to and redirecting force.",
 p:["Performed without falls, at a slow, continuous pace","Shows ju (gentleness, giving way) in pure form","Excellent for balance, posture and feel"]},
{id:"j-goshin",cat:"fund",lv:5,name:"Kodokan Goshin-jutsu & Itsutsu-no-kata",en:"Modern self-defence and the forms of five",
 d:"Goshin-jutsu is a modern self-defence kata of 21 techniques. Itsutsu-no-kata is a short, abstract kata about the principles of motion.",
 p:["Goshin-jutsu covers unarmed and armed attacks","Itsutsu-no-kata expresses force, circular motion and yielding","Both are usually studied at 4th dan and above","Kata competitions run at national and world level"]},
{id:"j-sensei",cat:"fund",lv:5,name:"Teaching & coaching judo",en:"Beyond your own judo",
 d:"At high dan grades, growth comes from teaching, refereeing, kata and building others.",
 p:["Teach basics: you'll discover gaps in your own understanding","Take referee and coaching courses through your national federation","Study judo history and Kano's principles: seiryoku-zenyo (best use of energy) and jita-kyoei (mutual welfare and benefit)","Analyse elite competition footage to see grip and tactical trends","Keep training: randori with juniors refines timing and control"]}
);

/* ---------- extra BJJ cards ---------- */
BJJ.push(
{id:"armtriangle",cat:"sub",lv:2,name:"Arm triangle",en:"Mount, side control",d:"A head-and-arm choke: their own shoulder presses into their neck while your arms lock around both.",p:["Push their arm across their face","Head on the same side as their trapped arm","Walk off to the side, hips low, and squeeze"]},
{id:"nschoke",cat:"sub",lv:3,name:"North-south choke",en:"North-south",d:"From north-south, your arm wraps the neck while your chest drops onto the far side.",p:["Arm deep under the neck","Drop your weight and turn your hips","Squeeze your arm against your own chest"]},
{id:"loopchoke",cat:"sub",lv:3,name:"Loop choke",en:"Front headlock, guard (gi)",d:"A collar choke catching an opponent who drives their head down into you.",p:["Deep collar grip, thumb in","Head goes under your arm","Roll or sit to the side and pull through"]},
{id:"baseballbat",cat:"sub",lv:3,name:"Baseball bat choke",en:"Knee on belly, side control (gi)",d:"Two collar grips like holding a bat, finished by rotating around their head.",p:["Both grips on the same side of the collar","Hands stacked like a bat","Spin around their head to finish"]},
{id:"wristlock",cat:"sub",lv:4,name:"Wristlock",en:"Many positions",d:"A fast joint lock on the wrist; legal from blue belt in IBJJF gi.",p:["Bend the wrist toward the forearm","Control the elbow so they can't straighten","Apply slowly: wrists tap quickly"]},
{id:"heelhook",cat:"sub",lv:4,name:"Inside heel hook",en:"Ashi-garami, inside sankaku (no-gi)",d:"A rotational leg lock on the knee. Very effective and very dangerous: control the position before the finish.",p:["Control the knee line with your legs first","Heel trapped in your elbow crease","Rotate with your body, slowly. The knee is damaged before the pain arrives"],r:"Rules vary: IBJJF allows heel hooks only in adult no-gi brown and black belt divisions; many sub-only events allow them at all levels. Always check your event."},
{id:"ashigarami",cat:"pos",lv:3,name:"Ashi-garami / single-leg X",en:"Leg entanglement",d:"A leg entanglement controlling one leg from underneath. The base position for sweeps, stand-ups and leg locks.",p:["Outside leg on the hip, inside leg hooks behind","Hug the leg at your chest","Off-balance them backward to sweep, or attack the foot"]},
{id:"saddle",cat:"pos",lv:4,name:"Saddle (inside sankaku)",en:"Leg entanglement",d:"A dominant leg position where your legs triangle around one of their legs between their thighs.",p:["Triangle your legs around their thigh","Control the far leg with your free hand","Expose the heel for inside heel hooks"],r:"Check your rule set: heel hooks and reaping are restricted in many gi and lower-belt divisions."},
{id:"xguard",cat:"pos",lv:3,name:"X-guard",en:"Bottom",d:"Underneath a standing opponent, your legs form an X around one of their legs.",p:["Get under their centre of gravity","Hook behind the knee and in front of the hip","Extend the legs to off-balance"]},
{id:"spider",cat:"pos",lv:2,name:"Spider guard",en:"Bottom (gi)",d:"Sleeve grips with feet on the biceps, controlling distance.",p:["Feet push the biceps, sleeves pulled","Keep the knees close","Sweep or triangle as they react"]},
{id:"lasso",cat:"pos",lv:2,name:"Lasso guard",en:"Bottom (gi)",d:"Your leg wraps around their arm with a sleeve grip, killing their posture on that side.",p:["Leg over the arm, foot on the back or hip","Pull the sleeve tight","Use for sweeps and omoplata"]},
{id:"wormguard",cat:"pos",lv:4,name:"Lapel guards (worm guard)",en:"Bottom (gi)",d:"Guards that wrap the opponent's own lapel around their leg for powerful control.",p:["Pull out their lapel and feed it around their leg","Grip the lapel to anchor them","Best for sweeps and back takes"]},
{id:"kneeshield",cat:"pos",lv:2,name:"Knee shield half guard",en:"Bottom",d:"Half guard with your top knee across their chest to keep distance.",p:["Shin across their torso","Frame on the collar or shoulder","Use the space to recover guard or sweep"]},
{id:"berimbolo",cat:"sweep",lv:4,name:"Berimbolo",en:"De La Riva guard",d:"An inverting roll from De La Riva guard to take the back.",p:["Hook in, grip the far pant leg or belt","Invert under them, spinning on your shoulders","Come up behind them and take the back"]},
{id:"crabride",cat:"pos",lv:4,name:"Crab ride",en:"Back attack system",d:"Hooks in from behind a seated or turtled opponent, steering them for the back take.",p:["Hooks behind the knees","Control the hips with your legs","Chase the back as they move"]},
{id:"backtake",cat:"pos",lv:3,name:"Back-take systems",en:"Many positions",d:"Methods for getting to the back: arm drags, turtle attacks, crab rides and seatbelt chains.",p:["Seatbelt grip first, then hooks","Chest tight to their back","Body triangle (only an advantage in IBJJF, not points) for a tighter ride"]},
{id:"frontheadlock",cat:"pos",lv:3,name:"Front headlock system",en:"Top",d:"Control of the head and arm from the front: guillotine, D'Arce, anaconda and go-behinds.",p:["Chin strap or arm-in grip","Hips back, weight on their head","Snap down then attack"]},
{id:"bodylock",cat:"pass",lv:3,name:"Body lock pass",en:"Closed or open guard",d:"Lock your hands around their waist and pressure through the legs.",p:["Hands locked low, behind the hips","Chest heavy, hips low","Walk around, staying tight"]},
{id:"wrestleup",cat:"sweep",lv:3,name:"Wrestle-up",en:"Seated guard, butterfly",d:"Coming up from guard onto a single or double leg to score with a takedown.",p:["Underhook and come up on the elbow","Grab a leg","Finish like a wrestler"]},
{id:"gameplan",cat:"pos",lv:5,name:"Building a game: systems and A-game",en:"Strategy",d:"At black belt, learning becomes designing a personal system: a small number of positions with chains for every reaction.",p:["Choose 2–3 'A-game' positions","For each: entries, controls, attacks, and what to do if they defend","Study elite matches for trends","Teach: explaining exposes gaps"]}
);

/* ---------- levels for existing items ---------- */
const L={"j-kuzushi":1,"j-taisabaki":1,"j-kumikata":1,"j-ukemi":1,"j-shisei":1,"j-tsukuri":1,"j-training":1,
"j-deashiharai":1,"j-hizaguruma":1,"j-sasae":1,"j-ukigoshi":1,"j-osotogari":1,"j-ogoshi":1,"j-ouchigari":1,"j-seoinage":1,
"j-kosotogari":2,"j-kouchigari":2,"j-koshiguruma":2,"j-tsurikomigoshi":2,"j-okuriashi":2,"j-taiotoshi":2,"j-haraigoshi":2,"j-uchimata":2,"j-ipponseoi":2,
"j-kosotogake":3,"j-tsurigoshi":3,"j-yokootoshi":3,"j-ashiguruma":3,"j-hanegoshi":3,"j-haraitsurikomi":3,"j-tomoenage":3,"j-kataguruma":3,"j-sodetsurikomigoshi":3,
"j-sumigaeshi":3,"j-taniotoshi":3,"j-hanemakikomi":3,"j-sukuinage":4,"j-utsurigoshi":4,"j-oguruma":3,"j-sotomakikomi":3,"j-ukiotoshi":3,
"j-osotoguruma":4,"j-ukiwaza":4,"j-yokowakare":4,"j-yokoguruma":4,"j-ushirogoshi":4,"j-uranage":4,"j-sumiotoshi":4,"j-yokogake":4,"j-uchimatasukashi":4,
"j-kesa":1,"j-kuzurekesa":1,"j-katagatame":1,"j-kamishiho":1,"j-yokoshiho":1,"j-tateshiho":1,"j-kuzurekamishiho":2,"j-ushirokesa":2,"j-ukigatame":3,"j-uragatame":4,
"j-namijuji":2,"j-gyakujuji":2,"j-katajuji":2,"j-hadakajime":2,"j-okurierijime":2,"j-katahajime":3,"j-katatejime":3,"j-ryotejime":3,"j-sodeguruma":3,"j-tsukkomijime":3,"j-sankakujime":3,"j-dojime":4,
"j-udegarami":2,"j-juji":2,"j-udegatame":3,"j-hizagatame":3,"j-wakigatame":3,"j-haragatame":3,"j-ashigatame":4,"j-tegatame":4,"j-sankakugatame":4,"j-ashigarami":4,
"j-tr-principles":1,"j-tr-kesa":1,"j-tr-juji":2,"j-tr-turtle":2,"j-tr-sankaku":3,"j-tr-defend":1,"j-tr-sacrifice":3,
rnc:1,armbar:1,triangle:1,kimura:1,americana:1,guillotine:2,crosscollar:1,bowarrow:2,anklelock:2,darce:2,omoplata:2,ezekiel:2,
scissor:1,hipbump:1,flower:1,butterfly:2,tripod:2,upa:1,elbowknee:1,sideguard:1,backescape:1,kesaesc:1,hitchhiker:2,
toreando:2,kneeslice:2,doubleunder:2,overunder:3,legdrag:3,doubleleg:1,singleleg:2,osoto:1,anklepick:2,armdrag:2,
closedguard:1,halfguard:1,butterflyguard:2,dlr:3,mount:1,sidecontrol:1,backcontrol:1,kob:2};
for(const t of[...BJJ,...JUDO])if(!t.lv)t.lv=L[t.id]||3;

/* ---------- 3D for new cards: closest existing scene ---------- */
const M=window.MOTIONS;const alias={"j-dropseoi":"j-seoinage","j-kouchimakikomi":"j-kouchigari","j-osotogaeshi":"j-osotogari","j-tsubamegaeshi":"j-deashiharai",
 "j-renraku":"j-ouchigari","j-kaeshi":"j-uranage","j-gripseq":"j-kumikata","j-newazasys":"j-tr-turtle","j-kosen":"j-sankakujime","j-nagenokata":"j-ukiotoshi","j-katamenokata":"j-kesa",
 "j-kimenokata":"j-taisabaki","j-junokata":"j-taisabaki","j-goshin":"j-kumikata","j-sensei":"j-training",
 armtriangle:"j-katagatame",nschoke:"j-kamishiho",loopchoke:"guillotine",baseballbat:"kob",wristlock:"j-udegarami",heelhook:"anklelock",ashigarami:"anklelock",saddle:"anklelock",
 xguard:"dlr",spider:"closedguard",lasso:"closedguard",wormguard:"dlr",kneeshield:"halfguard",berimbolo:"dlr",crabride:"backcontrol",backtake:"backcontrol",frontheadlock:"darce",
 bodylock:"kneeslice",wrestleup:"singleleg",gameplan:"closedguard"};
window.MOTION_ALIAS=alias;
/* note: when a scene is borrowed, the app says so */

/* ---------- learning paths (structured sets, Submeta-style) ---------- */
window.PATHS={
 judo:[
  {lv:1,t:"Foundations",d:"Breakfalls, posture, gripping, footwork and kuzushi. Learn these before anything else.",ids:["j-ukemi","j-shisei","j-kumikata","j-taisabaki","j-kuzushi","j-tsukuri","j-training"]},
  {lv:1,t:"First throws (Dai-ikkyo)",d:"The first group of the Gokyo: foot sweeps, the basic hip throws and the main reaps.",ids:["j-deashiharai","j-hizaguruma","j-sasae","j-ukigoshi","j-osotogari","j-ogoshi","j-ouchigari","j-seoinage"]},
  {lv:1,t:"First groundwork",d:"The main pins and how to get there straight from a throw.",ids:["j-kesa","j-kuzurekesa","j-katagatame","j-yokoshiho","j-kamishiho","j-tateshiho","j-tr-principles","j-tr-kesa","j-tr-defend"]},
  {lv:2,t:"Dai-nikyo and your first special throw",d:"Second Gokyo group, plus the chokes and armlocks that open up the ground game.",ids:["j-kosotogari","j-kouchigari","j-koshiguruma","j-tsurikomigoshi","j-okuriashi","j-taiotoshi","j-haraigoshi","j-uchimata","j-ipponseoi"]},
  {lv:2,t:"Chokes, armlocks and turtle attacks",d:"Shime-waza and kansetsu-waza basics, and how to attack a turtled opponent.",ids:["j-namijuji","j-katajuji","j-hadakajime","j-okurierijime","j-juji","j-udegarami","j-tr-turtle","j-tr-juji","j-kuzurekamishiho","j-ushirokesa"]},
  {lv:3,t:"Dai-sankyo, sacrifice throws and combinations",d:"Third Gokyo group, sacrifice throws and linking attacks.",ids:["j-kosotogake","j-tsurigoshi","j-yokootoshi","j-ashiguruma","j-hanegoshi","j-haraitsurikomi","j-tomoenage","j-kataguruma","j-renraku","j-kaeshi","j-gripseq"]},
  {lv:3,t:"Competition judo",d:"High-percentage competition variations, counters and ne-waza systems.",ids:["j-dropseoi","j-kouchimakikomi","j-osotogaeshi","j-sodetsurikomigoshi","j-sumigaeshi","j-newazasys","j-tr-sankaku","j-sankakujime","j-katahajime"]},
  {lv:4,t:"Yonkyo, gokyo and shodan preparation",d:"The remaining Gokyo throws, nage-no-kata and katame-no-kata.",ids:["j-sumigaeshi","j-taniotoshi","j-hanemakikomi","j-sukuinage","j-utsurigoshi","j-oguruma","j-sotomakikomi","j-ukiotoshi","j-osotoguruma","j-ukiwaza","j-yokowakare","j-yokoguruma","j-ushirogoshi","j-uranage","j-sumiotoshi","j-yokogake","j-uchimatasukashi","j-tsubamegaeshi","j-nagenokata","j-katamenokata"]},
  {lv:4,t:"Complete katame-waza",d:"Every Kodokan hold, choke and armlock.",ids:["j-ukigatame","j-uragatame","j-gyakujuji","j-katatejime","j-ryotejime","j-sodeguruma","j-tsukkomijime","j-dojime","j-udegatame","j-hizagatame","j-wakigatame","j-haragatame","j-ashigatame","j-tegatame","j-sankakugatame","j-ashigarami","j-kosen"]},
  {lv:5,t:"Beyond black belt",d:"Higher kata, teaching, refereeing and the principles of judo.",ids:["j-kimenokata","j-junokata","j-goshin","j-sensei","j-tr-sacrifice"]}],
 bjj:[
  {lv:1,t:"Survival and positions",d:"The positional hierarchy and how to escape bad positions.",ids:["closedguard","halfguard","mount","sidecontrol","backcontrol","upa","elbowknee","sideguard","backescape","kesaesc"]},
  {lv:1,t:"First attacks",d:"The fundamental submissions and sweeps from closed guard and top positions.",ids:["armbar","triangle","kimura","americana","crosscollar","rnc","scissor","hipbump","flower"]},
  {lv:1,t:"Standing",d:"Basic takedowns so you can start on your feet.",ids:["doubleleg","osoto","j-ukemi","j-osotogari"]},
  {lv:2,t:"Open guard and passing",d:"Open guards, the main passes and chokes from top.",ids:["butterflyguard","spider","lasso","kneeshield","butterfly","tripod","toreando","kneeslice","doubleunder","kob","armtriangle"]},
  {lv:2,t:"Submission chains",d:"Front headlock chokes, omoplata and collar chokes.",ids:["guillotine","darce","omoplata","ezekiel","bowarrow","anklelock","hitchhiker","singleleg","anklepick","armdrag"]},
  {lv:3,t:"Modern guard and back attacks",d:"De La Riva, X-guard, leg entanglements and back-take systems.",ids:["dlr","xguard","ashigarami","backtake","frontheadlock","overunder","legdrag","bodylock","wrestleup","nschoke","loopchoke","baseballbat"]},
  {lv:4,t:"Advanced systems",d:"Inverted guards, lapel guards, the crab ride and leg locks.",ids:["berimbolo","wormguard","crabride","saddle","heelhook","wristlock"]},
  {lv:5,t:"Black belt and beyond",d:"Designing your own game, teaching and learning from judo.",ids:["gameplan","j-renraku","j-kosen","j-newazasys"]}]};

/* ---------- technique connections (FlowRoll-style map) ---------- */
window.LINKS={closedguard:["armbar","triangle","kimura","omoplata","scissor","hipbump","flower","crosscollar"],armbar:["triangle","omoplata","hitchhiker"],triangle:["armbar","omoplata"],
 kimura:["hipbump","americana"],hipbump:["kimura","guillotine","mount"],mount:["americana","armbar","ezekiel","armtriangle","crosscollar"],sidecontrol:["americana","kimura","kob","armtriangle","nschoke","mount"],
 kob:["baseballbat","armbar","mount"],backcontrol:["rnc","bowarrow"],halfguard:["kneeshield","kimura","wrestleup"],butterflyguard:["butterfly","wrestleup","armdrag"],dlr:["berimbolo","xguard","tripod"],
 xguard:["ashigarami","tripod"],ashigarami:["anklelock","heelhook","saddle"],saddle:["heelhook"],frontheadlock:["guillotine","darce","backtake"],backtake:["rnc","bowarrow","crabride"],
 toreando:["sidecontrol","kob"],kneeslice:["sidecontrol","kob"],bodylock:["sidecontrol","mount"],doubleleg:["sidecontrol"],singleleg:["sidecontrol"],
 "j-seoinage":["j-kouchigari","j-ouchigari","j-tr-kesa","j-tr-turtle","j-dropseoi"],"j-ouchigari":["j-seoinage","j-uchimata","j-haraigoshi","j-osotogari"],"j-kouchigari":["j-seoinage","j-taiotoshi","j-kouchimakikomi","j-ouchigari"],
 "j-osotogari":["j-osotoguruma","j-ouchigari","j-tr-juji","j-kesa"],"j-uchimata":["j-ouchigari","j-uchimatasukashi","j-tr-turtle"],"j-haraigoshi":["j-taiotoshi","j-sotomakikomi","j-taniotoshi"],
 "j-taiotoshi":["j-ouchigari","j-kouchigari"],"j-tomoenage":["j-juji","j-tateshiho","j-kouchigari"],"j-tr-turtle":["j-okurierijime","j-tr-sankaku","j-juji","j-katahajime"],"j-tr-sankaku":["j-sankakujime","j-sankakugatame"],
 "j-kesa":["j-kuzurekesa","j-ushirokesa","j-udegarami","j-katagatame"],"j-yokoshiho":["j-kamishiho","j-tateshiho","j-udegarami"],"j-tateshiho":["j-namijuji","j-katajuji","j-juji","j-sodeguruma"]};

/* ---------- competition hub ---------- */
window.COMP={
 judo:[
  {t:"Know the current rules",p:["Scores: ippon wins outright; two waza-ari make ippon; yuko (back since 2025) never adds up to a waza-ari. The IJF has kept refining these rules, so check the latest version before an event","Three shido = hansoku-make (you lose the match, but can usually still compete in later rounds)","A pistol grip on the sleeve end is allowed only if you attack straight away","Repeatedly breaking grips just to avoid fighting draws a shido; two-hand grip breaks are judged strictly","National and club events often amend the IJF rules (especially for juniors and veterans), so read the event's own rules"]},
  {t:"Grip fight to attack, not to stall",p:["Win your first grip: usually the sleeve (hikite) to control their lapel hand","Grip and attack within a few seconds: passivity and long non-standard grips are penalised","In kenka-yotsu (right vs left), win the inside lapel position before anything else","Have one ready attack for every grip you commonly end up with"]},
  {t:"Build a competition set",p:["One forward throw (e.g. uchi-mata, seoi-nage), one backward throw (o-uchi-gari, ko-uchi-gari) and one foot sweep","Uchi-mata is popular at elite level partly because it works from many grip set-ups","Drop seoi-nage and sode-tsurikomi-goshi punish upright, stiff-armed opponents, but must be real attacks","One reliable counter to the throw you face most (e.g. o-soto-gaeshi, uchi-mata-sukashi)"]},
  {t:"Win the transition to ne-waza",p:["After every partial score, attack the ground immediately: referees only allow ne-waza to continue while there's progress","Drill 2–3 turtle entries (sankaku turnover, okuri-eri-jime, juji roll) until they're automatic","Pins (IJF 2025+): 5–9 seconds yuko, 10–19 seconds waza-ari, 20 seconds ippon. In golden score a pin ends the match at 5 seconds. Hold on and adjust"]},
  {t:"Match management",p:["Score first: it forces your opponent to take risks","When ahead, keep attacking. Passivity penalties can still lose you the match","Use the edge of the mat: opponents often step back near the line, setting up forward throws","Golden score: the first score or penalty wins, so fitness and grip endurance matter"]},
  {t:"Competition preparation",p:["Make weight comfortably: plan any weight cut weeks ahead, not days","Simulate matches: 4-minute randori with a referee calling shido","Taper the final week: lighter volume, sharp uchikomi, plenty of sleep","Warm up properly on the day: breakfalls, uchikomi, a light grip fight"]}],
 bjj:[
  {t:"Know the points (IBJJF)",p:["Takedown 2, sweep 2, knee on belly 2, guard pass 3, mount 4, back control 4","Positions must be held for 3 seconds to score","Back control with hooks uncrossed scores 4; a body triangle or crossed feet counts only as an advantage","Advantages decide tied scores, then penalties, then the referee's decision","Legal submissions depend on belt and age (e.g. heel hooks only in no-gi brown and black adult divisions): check before you register"]},
  {t:"Have a simple game plan",p:["Decide before the match: takedown or pull guard. If you pull, sweep straight away","An A-game route plus a backup when the A-game is shut down","Plan your answer to their likely guard or pass","Keep it simple at lower belts: 3–4 positions you know well"]},
  {t:"Position before submission",p:["Points win matches: stabilise each position before attacking","Don't give up top position to chase a low-percentage finish","Score early to make your opponent take risks","Behind with little time left? Take calculated risks and hunt the finish"]},
  {t:"Competition-proven techniques",p:["Guard: knee shield half guard, butterfly and De La Riva to sweep or wrestle up","Passing: knee slice, body lock and toreando chains","Top: knee on belly scores 2 and sets up the far-side armbar","Back: seatbelt plus hooks (not body triangle for points), finish with the RNC or bow and arrow","For judoka: osoto-gari, ko-uchi-gari and o-uchi-gari to land in top position, and seoi-nage only when the back is protected"]},
  {t:"Competition preparation",p:["Simulate matches: 5–6 minutes with someone keeping score","Practise starting from standing: many gyms don't","Make weight in your gi (IBJJF weighs you in your gi before your first match)","Have a warm-up routine and arrive early for the gi check"]}]};
})();
