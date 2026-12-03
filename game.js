import {makePuzzleSync} from './cloud-puzzle-preview.mjs';
const $=id=>document.getElementById(id), PORTAL='https://anmilited.github.io/nyan-portal/portal-sdk.js';
const svg=(inside)=>'<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+inside+'</svg>';
const art=[
 svg('<ellipse cx="32" cy="52" rx="25" ry="7" fill="#6d9d50"/><path d="M10 47Q5 25 24 39Q19 12 32 8Q46 21 38 39Q58 18 54 47Z" fill="#619c50" stroke="#477f3d" stroke-width="2"/><path d="M32 47V19M32 42L21 30M32 42L46 28" stroke="#b0d78a" stroke-width="3" stroke-linecap="round"/>'),
 svg('<ellipse cx="32" cy="54" rx="24" ry="6" fill="#78a357"/><rect x="16" y="22" width="32" height="30" rx="5" fill="#64a879" stroke="#3d7954" stroke-width="2"/><path d="M23 26V49" stroke="#a3d2a1" stroke-width="5" stroke-linecap="round"/><rect x="10" y="13" width="44" height="15" rx="5" fill="#78bd89" stroke="#3d7954" stroke-width="2"/><ellipse cx="32" cy="14" rx="20" ry="8" fill="#98d0a0" stroke="#3d7954" stroke-width="2"/><ellipse cx="32" cy="14" rx="13" ry="4.5" fill="#38664b"/>'),
 svg('<ellipse cx="32" cy="52" rx="25" ry="7" fill="#79a65a"/><path d="M7 46L11 31 23 17 39 14 52 27 58 44 48 53 17 53Z" fill="#a4a9a0" stroke="#777e75" stroke-width="2" stroke-linejoin="round"/><path d="M11 31L23 17 39 14 46 29 27 34Z" fill="#ccd0c3"/><path d="M27 34L46 29 52 27 58 44 48 53 35 48Z" fill="#8e968b"/>'),
 svg('<ellipse cx="32" cy="53" rx="25" ry="6" fill="#75a35a"/><path d="M32 52V20M17 48V33M48 48V31" stroke="#46814c" stroke-width="4" stroke-linecap="round"/><path d="M32 42Q15 29 18 42Q23 48 32 47M32 39Q49 28 48 39Q41 47 32 46" fill="#518c4d"/><g fill="#f5a1ad" stroke="#db778a" stroke-width="1"><circle cx="25" cy="17" r="7"/><circle cx="39" cy="17" r="7"/><circle cx="32" cy="9" r="7"/><circle cx="32" cy="25" r="7"/></g><circle cx="32" cy="17" r="5" fill="#f9dc70"/><circle cx="17" cy="31" r="6" fill="#f6e294"/><circle cx="48" cy="29" r="6" fill="#f6f1dc"/>')
];
const cat=svg('<ellipse cx="32" cy="56" rx="23" ry="5" fill="#d7b779"/><path d="M13 26L11 8Q12 4 16 8L26 18Q32 16 38 18L48 8Q53 4 53 10L51 27Q58 50 32 55Q6 50 13 26Z" fill="#f6cd8e" stroke="#a76e45" stroke-width="2.5"/><path d="M16 13L18 24 24 20M48 13L46 24 40 20" fill="#e4a2a0"/><path d="M25 19L28 26M39 19L36 26M32 18V24" stroke="#c68c57" stroke-width="3" stroke-linecap="round"/><ellipse cx="23" cy="35" rx="3" ry="4" fill="#594438"/><ellipse cx="41" cy="35" rx="3" ry="4" fill="#594438"/><ellipse cx="17" cy="42" rx="5" ry="2.5" fill="#e9a2a0"/><ellipse cx="47" cy="42" rx="5" ry="2.5" fill="#e9a2a0"/><path d="M29 40Q32 38 35 40L32 43Z" fill="#a76e6d"/><path d="M32 43Q28 48 25 44M32 43Q36 48 39 44" fill="none" stroke="#785444" stroke-width="1.8" stroke-linecap="round"/>');
const paw='<g fill="currentColor"><ellipse cx="15" cy="25" rx="5" ry="7" transform="rotate(-25 15 25)"/><ellipse cx="26" cy="18" rx="5" ry="7"/><ellipse cx="38" cy="18" rx="5" ry="7"/><ellipse cx="49" cy="25" rx="5" ry="7" transform="rotate(25 49 25)"/><path d="M32 29C25 29 24 36 18 41C10 52 25 54 32 49C39 54 54 52 46 41C40 36 39 29 32 29Z"/></g>';
const parkDefs=[
 {id:'gold',condition:'5,000点以上で捕獲',name:'公園の支配者',color:'#e8b749',rank:'金',test:(d,r)=>r.score>=5000},
 {id:'silver',condition:'3,000〜4,999点で捕獲',name:'草むらの名探偵',color:'#a9b9c8',rank:'銀',test:(d,r)=>r.score>=3000&&r.score<5000},
 {id:'bronze',condition:'2,999点以下で捕獲',name:'公園の常連さん',color:'#c38a61',rank:'銅',test:(d,r)=>r.score<3000},
 {id:'complete',condition:'金・銀・銅の肉球をすべて獲得',name:'ひだまり公園の絶対君主',color:'#b693cf',test:d=>['gold','silver','bronze'].every(k=>d.medals.includes(k))},
 {id:'regular',condition:'ひだまり公園で累計50回捕獲',name:'公園の不審者',color:'#9abfa0',test:d=>d.clears>=50},
 {id:'resident',condition:'ひだまり公園で累計100回捕獲',name:'公園に住み着きし者',color:'#c6a0d6',test:d=>d.clears>=100},
 {id:'last',condition:'25マス目で捕獲',name:'にゃんこに遊ばれし者',color:'#df9db4',test:(d,r)=>r.steps===25},
 {id:'perfect',condition:'ミスなしで累計10回捕獲',name:'肉球の申し子',color:'#83b8cc',test:d=>d.perfect>=10},
 {id:'speed',condition:'15秒以内に捕獲',name:'猫より素早い何か',color:'#e9ae77',test:(d,r)=>r.seconds<=15}
];

const crystal=svg('<ellipse cx="32" cy="54" rx="25" ry="6" fill="#8794b7"/><path d="M10 46L9 26 20 15 29 28 30 48Z" fill="#83b6dd" stroke="#5f81b3" stroke-width="2"/><path d="M26 48L25 17 36 4 47 18 45 49Z" fill="#b4a1ef" stroke="#8473c3" stroke-width="2"/><path d="M42 50L43 29 53 21 59 33 55 50Z" fill="#8ed9d6" stroke="#5bacae" stroke-width="2"/><path d="M36 7V44M20 18V41M53 24V44" stroke="#f1e8ff" stroke-width="2.5" opacity=".85"/>');
const mushroom=svg('<ellipse cx="32" cy="55" rx="24" ry="6" fill="#8993ae"/><path d="M27 27Q27 42 22 49Q25 55 39 53Q44 50 37 45L37 27Z" fill="#f4e5c9" stroke="#a59180" stroke-width="2"/><path d="M7 29Q7 7 32 6Q57 7 57 29Q55 39 32 38Q9 39 7 29Z" fill="#c790d5" stroke="#8c6cb0" stroke-width="2"/><g fill="#f6e5fa"><circle cx="22" cy="18" r="5"/><circle cx="39" cy="15" r="4"/><circle cx="45" cy="27" r="5"/></g>');
const tree=svg('<ellipse cx="32" cy="55" rx="24" ry="6" fill="#8caf76"/><path d="M27 33L25 54H39L37 31Z" fill="#a97750" stroke="#805a3e" stroke-width="2"/><g fill="#6ca36c" stroke="#4b855b" stroke-width="2"><circle cx="20" cy="30" r="13"/><circle cx="43" cy="30" r="13"/><circle cx="32" cy="17" r="15"/></g><path d="M22 16Q26 10 32 10" stroke="#acd495" fill="none" stroke-width="3" stroke-linecap="round"/>');
const stump=svg('<ellipse cx="32" cy="55" rx="24" ry="6" fill="#8caf76"/><path d="M15 22L12 50Q32 60 51 50L47 22Z" fill="#bd946b" stroke="#896342" stroke-width="2"/><ellipse cx="31" cy="22" rx="17" ry="9" fill="#efd1a0" stroke="#896342" stroke-width="2"/><ellipse cx="31" cy="22" rx="10" ry="5" fill="none" stroke="#c29668" stroke-width="2"/><path d="M19 32V48M40 33L43 48" stroke="#98704e" stroke-width="3"/>');
const boxArt=svg('<ellipse cx="32" cy="55" rx="26" ry="5" fill="#79849e"/><path d="M10 22L32 12 54 22V49L32 58 10 49Z" fill="#c89e76" stroke="#8c6a54" stroke-width="2"/><path d="M10 22L32 32 54 22L32 12Z" fill="#f2d0a2"/><path d="M32 32V58" stroke="#8c6a54" stroke-width="2"/><path d="M22 17L43 27V39L36 42V30L15 20Z" fill="#f6e8c6" opacity=".8"/>');
const lamp=svg('<ellipse cx="32" cy="56" rx="24" ry="5" fill="#79849e"/><path d="M32 25V54M22 54H42" stroke="#756e84" stroke-width="5" stroke-linecap="round"/><path d="M20 13L32 5 44 13Z" fill="#746e84"/><rect x="22" y="13" width="20" height="20" rx="4" fill="#ffdf93" stroke="#9b8490" stroke-width="2"/><path d="M32 14V32" stroke="#fff4c7" stroke-width="3"/>');
const building=svg('<ellipse cx="32" cy="55" rx="25" ry="6" fill="#79849e"/><rect x="12" y="19" width="40" height="35" rx="3" fill="#b4a3c5" stroke="#77748b" stroke-width="2"/><path d="M8 20L32 5 56 20Z" fill="#82758f" stroke="#69627a" stroke-width="2"/><g fill="#ffe1a0"><rect x="20" y="26" width="9" height="10" rx="2"/><rect x="36" y="26" width="9" height="10" rx="2"/></g><rect x="28" y="40" width="10" height="14" rx="2" fill="#84768b"/>');
const planter=svg('<ellipse cx="32" cy="55" rx="24" ry="5" fill="#79849e"/><path d="M15 32L20 54H44L49 32Z" fill="#d59d85" stroke="#a7766c" stroke-width="2"/><path d="M32 35Q9 25 16 13Q31 14 32 32Q32 5 43 9Q54 19 32 35" fill="#75a98d" stroke="#528b77" stroke-width="2"/>');
const stages=[
{id:'park',name:'ひだまり公園',icon:'🌳',level:'初級',n:5,hop:1,engine:{...Hunt,N:5,S:25},art,colors:['#d7e8b5','#c4dc9c','#aac385','#e5efc6','#a9ca79','#f2dfb1','#f9f8db','#547746','#ad9871'],titles:null},
{id:'cave',name:'きらきら洞窟',icon:'💎',level:'中級',n:8,hop:1,art:[crystal,mushroom,art[2]],colors:['#cbd5ed','#a9bbd9','#8498b8','#e2e8f6','#b1badf','#d4ccdf','#f1effb','#4f577d','#756f8a'],titles:['地底の覇者','水晶の探索者','洞窟の迷子','きらきら洞窟の絶対君主','洞窟の常駐警備員','地底に住み着きし者','水晶のかくれんぼ','洞窟の肉球博士','閃光の探検家']},
{id:'forest',name:'迷いの森',icon:'🌲',level:'上級',n:10,hop:2,art:[tree,stump,mushroom,art[0]],colors:['#c5dfc0','#a0c3a2','#83a689','#dfedd9','#92bc91','#e1d9b4','#f0f7e6','#406b4e','#8b8867'],titles:['森羅万象の王','森林の追跡者','森のお散歩係','迷いの森の絶対君主','森の見回り隊長','森に住み着きし者','木漏れ日の迷子','森の肉球博士','疾風の森林探偵']},
{id:'town',name:'真夜中の街',icon:'🌙',level:'超上級',n:15,hop:2,art:[boxArt,lamp,building,planter],colors:['#c5cce6','#a6accb','#8b94b4','#e1e3f0','#b3bad6','#d5cbd8','#f1eef8','#535778','#82788a'],titles:['夜の街の黒幕','路地裏の探偵','夜更かしさん','真夜中の街の絶対君主','路地裏の常連','夜の街に住み着きし者','夜明けまで追跡','夜の肉球博士','月光の追跡者']}
];

const demonCat=svg('<path d="M13 23L7 3Q21 2 25 17M51 23L57 3Q43 2 39 17" fill="#c493e5" stroke="#79569c" stroke-width="2"/><path d="M13 26L11 13L26 20Q32 17 38 20L53 13L51 26Q60 51 32 56Q4 51 13 26Z" fill="#816499" stroke="#513d6d" stroke-width="2.5"/><path d="M16 18L18 26 24 22M48 18L46 26 40 22" fill="#e1a9df"/><path d="M19 34L27 37M45 34L37 37" stroke="#ffdd83" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="17" cy="43" rx="5" ry="2.5" fill="#bf83b5"/><ellipse cx="47" cy="43" rx="5" ry="2.5" fill="#bf83b5"/><path d="M29 40Q32 38 35 40L32 43Z" fill="#f4b7d8"/><path d="M25 45Q32 51 39 45" stroke="#f4d2ff" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M26 46L28 50 30 46M34 46L36 50 38 46" fill="#fff4e8"/>');
const demonStone=svg('<ellipse cx="32" cy="54" rx="25" ry="6" fill="#514064"/><path d="M8 48L13 29 25 17 44 16 55 33 57 49 40 55 19 54Z" fill="#76618c" stroke="#453751" stroke-width="2"/><path d="M13 29L25 17 44 16 44 30 24 36Z" fill="#a48abb"/><path d="M32 28L26 40 34 43 30 50" stroke="#e2a2ec" stroke-width="2" fill="none"/>');
const demonFlame=svg('<ellipse cx="32" cy="54" rx="24" ry="6" fill="#514064"/><path d="M15 48Q3 30 26 17Q25 8 38 4Q36 20 48 25Q60 49 38 54Q23 57 15 48Z" fill="#b37ad8" stroke="#75538e" stroke-width="2"/><path d="M24 47Q17 36 31 26Q31 36 40 38Q47 50 32 53Z" fill="#f5b3ed"/>');
const demonGate=svg('<ellipse cx="32" cy="55" rx="27" ry="5" fill="#514064"/><path d="M12 54V23L32 7 52 23V54Z" fill="#826b9b" stroke="#4e3b68" stroke-width="2"/><path d="M22 54V33Q32 19 42 33V54Z" fill="#34283f"/><path d="M9 25L32 4 55 25" stroke="#bf95d8" stroke-width="4" fill="none" stroke-linejoin="round"/><circle cx="36" cy="43" r="2" fill="#ffd78b"/>');
const demonStage={id:'demon',name:'魔王にゃんこの居城',icon:'😈',level:'魔王級',n:15,hop:3,bombCount:15,art:[demonStone,demonFlame,demonGate,crystal],colors:['#46354f','#31263f','#79628b','#564363','#846797','#3a3048','#4c3b5c','#f3dcff','#b8a4c8']};
const demonDefs=[
{id:'gold',name:'神に選ばれし猫狩り',rank:'金',color:'#e8b749',condition:'5,000点以上で討伐',test:(d,r)=>r.win&&r.score>=5000},
{id:'silver',name:'魔王討伐者',rank:'銀',color:'#a9b9c8',condition:'3,000〜4,999点で討伐',test:(d,r)=>r.win&&r.score>=3000&&r.score<5000},
{id:'bronze',name:'魔界の生還者',rank:'銅',color:'#c38a61',condition:'2,999点以下で討伐',test:(d,r)=>r.win&&r.score<3000},
{id:'complete',name:'肉球の破壊神',color:'#b693cf',condition:'魔王の金・銀・銅をすべて獲得',test:d=>['gold','silver','bronze'].every(k=>d.medals.includes(k))},
{id:'boom10',name:'魔界の爆発芸人',color:'#db8c9c',condition:'爆弾で累計10回ゲームオーバー',test:d=>d.failures>=10},
{id:'boom50',name:'不屈の肉球',color:'#b78bd4',condition:'爆弾で累計50回ゲームオーバー',test:d=>d.failures>=50},
{id:'attempt100',name:'魔界の住人',color:'#8e9bd3',condition:'魔王モードで100回挑戦を完了（討伐または爆発）',test:d=>d.clears+d.failures>=100},
{id:'perfect',name:'魔王より悪魔',color:'#c65b78',condition:'ノーミスで魔王を討伐',test:(d,r)=>r.win&&r.misses===0},
{id:'last',name:'魔界の最終決戦',color:'#a4a0d3',condition:'225マス目で魔王を討伐',test:(d,r)=>r.win&&r.steps===225},
{id:'speed',name:'閃光の魔王狩り',color:'#dba66e',condition:'135秒以内に魔王を討伐',test:(d,r)=>r.win&&r.seconds<=135},
{id:'boomLate',name:'最後の最後で大爆発',color:'#d27b90',condition:'200マス以上確定してから爆発',test:(d,r)=>!r.win&&r.steps>=200},
{id:'clear10',name:'魔界の絶対君主',color:'#a275bf',condition:'魔王を累計10回討伐',test:d=>d.clears>=10}
];
const isDemon=()=>stage.id==='demon';

let stage=stages[0],E=stage.engine;
function stageDefs(st){if(st.id==='demon')return demonDefs;if(st.id==='park')return parkDefs;return parkDefs.map((m,i)=>{const x={...m,name:st.titles[i]};if(i===3)x.condition='金・銀・銅の肉球をすべて獲得';if(i===4)x.condition=st.name+'で累計50回捕獲';if(i===5)x.condition=st.name+'で累計100回捕獲';if(i===6){x.condition=st.n*st.n+'マス目で捕獲';x.test=(d,r)=>r.steps===st.n*st.n}if(i===8){const t=Math.round(15*st.n*st.n/25);x.condition=t+'秒以内に捕獲';x.test=(d,r)=>r.seconds<=t}return x})}
let defs=stageDefs(stage);
function setStage(st){stage=st;E=st.engine||(st.engine=createHuntEngine(st.n,st.hop,st.bombCount||0));defs=stageDefs(st);const n=st.n;
$('stageIcon').textContent=st.icon;$('stageIcon').style.background=st.colors[3];$('stageLabel').textContent=isDemon()?'DEMON MODE　/　魔王級':'STAGE 0'+(stages.indexOf(st)+1)+'　/　'+st.level;$('stageName').textContent=st.name;$('stageInfo').textContent=n+' × '+n+'　・　にゃんこ 1 匹'+(st.hop>1?'　・　すばやい逃走':'');$('collectionNote').textContent=st.name+'の秘密を見つけよう。';$('captureRule').textContent=E.MIN+'手目';$('demonWarning').hidden=!isDemon();$('demonRecords').hidden=!isDemon();$('startHeading').textContent=isDemon()?'魔王に挑む覚悟はある？':'にゃんこを探しに行こう！';
$('park').style.cssText='';$('park').classList.toggle('demon-scene',isDemon());['bg1','bg2','edge','unknown','filled','empty','clue','sceneink','groundink'].forEach((k,i)=>$('park').style.setProperty('--'+k,st.colors[i]));const b=$('board').style;b.setProperty('--n',n);b.setProperty('--boardmin',n===5?'0px':n===8?'340px':n===10?'430px':'640px');b.setProperty('--boardmax',n===5?'392px':n===8?'440px':n===10?'510px':'720px');b.setProperty('--hintwidth',n===5?'34px':n===8?'54px':n===10?'67px':'95px');b.setProperty('--cluefont',n===5?'clamp(13px,3.7vw,19px)':n===8?'14px':'12px');b.setProperty('--clueheight',n===5?'62px':n===8?'76px':n===10?'86px':'110px');b.setProperty('--cluegap',n===5?'4px':'2px');b.setProperty('--boardgap',n===5?'4px':'3px');b.setProperty('--cellfont',n===5?'clamp(16px,6vw,28px)':'20px');$('board').setAttribute('aria-label',n+'かけ'+n+'のパズル盤面')}
function renderStageChoices(){const nav=$('stageSelect');nav.replaceChildren();let total=0;for(const st of stages){const d=readProfileFor(profileUid,st),count=Array.isArray(d.medals)?stageDefs(st).filter(m=>d.medals.includes(m.id)).length:0;total+=count;const b=document.createElement('button');b.type='button';b.className='stage-choice';b.style.setProperty('--accent',st.colors[2]);b.style.setProperty('--tint',st.colors[3]);b.setAttribute('aria-pressed',String(st===stage));const icon=document.createElement('span');icon.className='stage-emoji';icon.textContent=st.icon;const name=document.createElement('b');name.textContent=st.name;const level=document.createElement('small');level.textContent=st.n+'×'+st.n+'・'+st.level;const c=document.createElement('span');c.className='mini-count';c.textContent='肉球 '+count+'/9';b.append(icon,name,level,c);b.onclick=()=>{if(st===stage)return;if(begun&&!s.done&&!confirm('今の探索を終了して、別のステージに移動しますか？'))return;setStage(st);newGame()};nav.append(b)}$('totalCollection').textContent='通常ステージの肉球 '+total+' / '+stages.length*9;const d=readProfileFor(profileUid,demonStage),count=Array.isArray(d.medals)?demonDefs.filter(m=>d.medals.includes(m.id)).length:0;const button=document.createElement('button');button.type='button';button.className='demon-choice';button.setAttribute('aria-pressed',String(isDemon()));const icon=document.createElement('span');icon.className='demon-icon';icon.textContent='😈';const desc=document.createElement('span');const title=document.createElement('b');title.textContent='魔王モード';const sub=document.createElement('small');sub.textContent='15×15・爆弾15個・一撃終了';desc.append(title,sub);const c=document.createElement('span');c.className='mini-count';c.textContent='肉球 '+count+'/'+demonDefs.length;button.append(icon,desc,c);button.onclick=()=>{if(isDemon())return;if(begun&&!s.done&&!confirm('今の探索を終了して魔王に挑みますか？'))return;setStage(demonStage);newGame()};$('demonSelect').replaceChildren(button)}

function medalSvg(m,got){return svg('<circle cx="32" cy="34" r="28" fill="'+(got?m.color:'#c5c1b7')+'"/><circle cx="32" cy="31" r="27" fill="'+(got?m.color:'#ddd9ce')+'" stroke="'+(got?'#fff6d5':'#c9c4b7')+'" stroke-width="2"/><circle cx="32" cy="31" r="22" fill="none" stroke="#fff" opacity=".65" stroke-dasharray="2 3"/><g color="'+(got?'#fff9e9':'#bcb8af')+'">'+paw+'</g>'+(got?'':'<text x="32" y="43" font-size="26" font-weight="bold" text-anchor="middle" fill="#89877d">?</text>'))}
const blankData=()=>({medals:[],clears:0,best:0,minMoves:null,minTime:null,perfect:0,failures:0,title:''});
function read(k,fallback){try{return JSON.parse(localStorage.getItem(k))??fallback}catch{return fallback}}
function write(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}
const key=(uid,st=stage)=>'nyan-hunt-v02:'+ (uid||'guest')+(st.id==='park'?'':':'+st.id);
let player=null,sdk=null,profile=blankData(),sessionUid=null,profileUid=null,resultId=null,begun=false,started=0,finishedSeconds=0,s,mode=1,decor=[],previous=[],sending=false,accountRequest=0,gameSerial=0;

let cloud=null;
const stageList=[...stages,demonStage];
const uint=(n,max=1000000000)=>Number.isSafeInteger(n)&&n>=0&&n<=max;
function huntBase(v){
 const out={};
 for(const st of stageList){
  const x=v?.[st.id]??blankData(),ids=stageDefs(st).map(m=>m.id),medals=ids.filter(id=>Array.isArray(x.medals)&&x.medals.includes(id));
  out[st.id]={medals,clears:uint(x.clears)?x.clears:0,best:uint(x.best,6400)?x.best:0,minMoves:uint(x.minMoves,st.n*st.n)&&x.minMoves>0?x.minMoves:null,minTime:uint(x.minTime)&&x.minTime>0?x.minTime:null,perfect:uint(x.perfect)?x.perfect:0,failures:uint(x.failures)?x.failures:0,title:medals.includes(x.title)?x.title:''};
 }
 return out;
}
function huntRecordsNorm(v){
 const base=huntBase(v?.ledger?.base??v),events={};
 for(const [id,e] of Object.entries(v?.ledger?.events??{}).sort(([a],[b])=>a.localeCompare(b))){
  const st=stageList.find(x=>x.id===e?.stage);
  if(!/^[A-Za-z0-9_-]{8,100}$/.test(id)||!st||typeof e.win!=='boolean'||!uint(e.score,6400)||!uint(e.steps,st.n*st.n)||!uint(e.seconds)||!uint(e.misses))throw Error('INVALID_HUNT_EVENT');
  events[id]={stage:st.id,win:e.win,score:e.score,steps:e.steps,seconds:e.seconds,misses:e.misses};
 }
 const out=huntBase(base);
 for(const e of Object.values(events)){
  const st=stageList.find(x=>x.id===e.stage),d=out[e.stage];
  if(e.win){d.clears++;d.best=Math.max(d.best,e.score);d.minMoves=Math.min(d.minMoves??Infinity,e.steps);d.minTime=Math.min(d.minTime??Infinity,e.seconds);if(!e.misses)d.perfect++}else d.failures++;
  for(const m of stageDefs(st))if(!d.medals.includes(m.id)&&m.test(d,e))d.medals.push(m.id);
 }
 for(const st of stageList){const d=out[st.id];d.medals=stageDefs(st).map(m=>m.id).filter(id=>d.medals.includes(id));const title=v?.[st.id]?.title??base[st.id].title;d.title=d.medals.includes(title)?title:''}
 return {...out,ledger:{base,events}};
}
function mergeHuntRecords(a,b){
 a=huntRecordsNorm(a);b=huntRecordsNorm(b);
 const strip=x=>Object.fromEntries(stageList.map(st=>[st.id,{...x[st.id],title:''}]));
 if(JSON.stringify(strip(a.ledger.base))!==JSON.stringify(strip(b.ledger.base)))throw Error('LEGACY_BASE_CONFLICT');
 const events={...b.ledger.events};for(const [id,e] of Object.entries(a.ledger.events)){if(events[id]&&JSON.stringify(events[id])!==JSON.stringify(e))throw Error('RESULT_CONFLICT');events[id]=e}
 return huntRecordsNorm({...a,ledger:{base:a.ledger.base,events}});
}
function commitHuntEvent(uid,r){
 const records=cloud.get('records',uid),id=resultId;if(!id)return false;
 const e={stage:stage.id,win:r.win,score:r.score,steps:r.steps,seconds:r.seconds,misses:r.misses};
 const old=records.ledger.events[id];if(old&&JSON.stringify(old)!==JSON.stringify(e))return false;
 const next=huntRecordsNorm({...records,ledger:{base:records.ledger.base,events:{...records.ledger.events,[id]:e}}});
 if(!cloud.set('records',uid,next))return false;
 profile=next[stage.id];return true;
}
function huntRunNorm(v){
 if(v===null)return null;
 const st=stageList.find(x=>x.id===v?.stage),b=v?.board;
 if(!st||!b||b.done!==false||!Array.isArray(b.b)||!Array.isArray(b.m))throw Error('INVALID_HUNT_RUN');
 const n=st.n*st.n;
 if(b.b.length!==n||b.m.length!==n||!b.b.every(x=>x===0||x===1)||!b.m.every((x,i)=>x===-1||x===b.b[i])||!uint(b.cat,n-1)||b.b[b.cat]!==1||b.m[b.cat]!==-1||!uint(b.steps,n)||b.steps!==b.m.filter(x=>x!==-1).length||!uint(b.misses)||!uint(b.escapes)||!uint(b.passes)||!uint(v.elapsed,Number.MAX_SAFE_INTEGER)||!Array.isArray(v.decor)||v.decor.length!==n||!v.decor.every(x=>uint(x,st.art.length-1)))throw Error('INVALID_HUNT_BOARD');
 if(st.bombCount&&(!Array.isArray(b.bombs)||b.bombs.length!==st.bombCount||new Set(b.bombs).size!==st.bombCount||!b.bombs.every(x=>uint(x,n-1)&&b.b[x]===0)))throw Error('INVALID_HUNT_BOMBS');
 if(v.resultId!==null&&(typeof v.resultId!=='string'||!/^[A-Za-z0-9_-]{8,100}$/.test(v.resultId)))throw Error('INVALID_HUNT_ID');
 return {stage:st.id,board:{b:b.b,m:b.m,cat:b.cat,steps:b.steps,misses:b.misses,escapes:b.escapes,passes:b.passes,done:false,...(st.bombCount?{bombs:b.bombs}:{})},elapsed:v.elapsed,decor:v.decor,resultId:v.resultId};
}
function readProfileFor(uid,st=stage){return cloud&&uid?cloud.get('records',uid)[st.id]:read(key(uid,st),{})}
function writeProfileFor(uid,v,st=stage){if(cloud&&uid){const records=cloud.get('records',uid);return cloud.set('records',uid,{...records,[st.id]:{...records[st.id],title:v.title}})}return write(key(uid,st),v)}
function persistHuntRun(){if(!cloud||!sessionUid||!begun||!s||s.done)return;cloud.set('run',sessionUid,{stage:stage.id,board:s,elapsed:Math.max(0,Date.now()-started),decor,resultId})}
function closeHuntRun(){if(cloud&&sessionUid)cloud.set('run',sessionUid,null)}
let resumeButton=null;
function refreshResume(){if(resumeButton){const v=cloud?.uid?cloud.get('run'):null;resumeButton.hidden=!v||begun&&!s?.done||!cloud.ready('run')||!cloud.ready('records')||!!cloud.get('records').ledger.events[v.resultId]}}
function resumeHunt(){
 if(!cloud?.uid||begun&&!s.done||!cloud.ready('run')||!cloud.ready('records'))return;
 const v=cloud.get('run');if(!v||cloud.get('records').ledger.events[v.resultId])return;
 const st=stageList.find(x=>x.id===v.stage);if(!st)return;
 setStage(st);gameSerial++;s=JSON.parse(JSON.stringify(v.board));decor=v.decor.slice();previous=[];sessionUid=cloud.uid;resultId=v.resultId??crypto.randomUUID();begun=true;finishedSeconds=0;
 profile=loadProfile(sessionUid);renderCollection();$('overlay').hidden=true;$('pass').checked=false;setMode(1);$('start').disabled=true;$('startCover').hidden=true;buildBoard();started=Date.now()-v.elapsed;$('board').hidden=false;$('boardViewport').hidden=false;$('playZoom').hidden=false;boardZoom.setBase(E.N);$('fill').disabled=false;$('blank').disabled=false;renderBoard();$('message').textContent='保存された探索を再開しました。';refreshResume();
}

const qKey='nyan-hunt-v02:pending';
let queue=read(qKey,[]);
if(!Array.isArray(queue))queue=[];
function loadProfile(uid){profileUid=uid??null;const x=readProfileFor(uid);return {...blankData(),...x,medals:Array.isArray(x.medals)?x.medals:[]}}
function updateAccount(){const el=$('account');el.replaceChildren();if(player){el.textContent='🐾 '+player.nickname+'　';const a=document.createElement('a');a.href='https://anmilited.github.io/nyan-portal/';a.textContent='ポータル';el.append(a)}else{el.textContent='ゲスト • ';const a=document.createElement('a');a.href='https://anmilited.github.io/nyan-portal/';a.textContent='共通IDで遊ぶ';el.append(a)}}
async function refreshPlayer(){const request=++accountRequest;try{sdk=await import(PORTAL);const p=await sdk.getPortalPlayer();if(request!==accountRequest)return;player=p;updateAccount();if(cloud){cloud.bind(p?.uid||null);refreshResume()}if(!begun||s.done){profile=loadProfile(player?.uid);renderCollection()}void flush()}catch{if(request!==accountRequest)return;player=null;updateAccount();if(!begun||s.done){profile=loadProfile(null);renderCollection()}$('sync').textContent='共通認証に接続できません。ゲストで遊べます。'}}
async function flush(){if(sending||!sdk||!player)return;sending=true;const uid=player.uid;let error=false;try{for(const item of queue.filter(x=>x.uid===uid)){if(player?.uid!==uid)break;for(const [metric,value] of Object.entries(item.metrics)){if(item.sent.includes(metric))continue;try{const r=await sdk.submitResult({game:'hunt',metric,value,resultId:item.id,playerUid:uid});if(r.status==='saved'||r.status==='duplicate'){item.sent.push(metric);write(qKey,queue)}else{error=true;break}}catch{error=true;continue}}if(Object.keys(item.metrics).every(k=>item.sent.includes(k))){queue=queue.filter(x=>x.id!==item.id||x.uid!==uid);write(qKey,queue)}}}finally{sending=false;const n=queue.filter(x=>x.uid===player?.uid).length;$('sync').textContent=n?'ランキング未送信 '+n+' 件（ポータル側の対応・接続後に再送）':player?'共通ID接続中・図鑑は端末保存':'ゲストの記録は端末保存'}}
function renderCollection(){const el=$('medals');el.replaceChildren();for(const [i,m] of defs.entries()){const got=profile.medals.includes(m.id),d=document.createElement('div');d.className='medal';d.innerHTML=medalSvg(m,got);const title=document.createElement('b');title.textContent=got?m.name:i<3?m.rank+'の肉球':'？？？？？';const note=document.createElement('small');note.textContent=got?'獲得済み':i<3?'未獲得':'条件不明';d.append(title,note);if(got){const condition=document.createElement('span');condition.className='medal-condition';condition.textContent=m.condition;d.append(condition)}el.append(d)}const n=defs.filter(m=>profile.medals.includes(m.id)).length;$('count').textContent=n+' / '+defs.length;$('medalProgress').style.width=100*n/defs.length+'%';$('best').textContent=profile.best.toLocaleString();$('clears').textContent='捕獲 '+profile.clears+' 回';$('demonRecords').textContent='挑戦完了 '+(profile.clears+profile.failures)+'回　/　爆発 '+profile.failures+'回';$('records').textContent='最短 '+(profile.minMoves??'−')+'手 / 最速 '+(profile.minTime??'−')+'秒';const select=$('title');select.replaceChildren(new Option('称号なし',''));for(const m of defs.filter(m=>profile.medals.includes(m.id)))select.add(new Option(m.name,m.id));select.value=profile.title||'';renderStageChoices()}
function seconds(){return s.done?finishedSeconds:begun?Math.max(0,Math.floor((Date.now()-started)/1000)):0}
function renderStats(){const t=seconds();$('moves').textContent=s.steps;$('misses').textContent=s.misses;$('time').textContent=String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');$('progress').style.width=100*s.steps/E.S+'%';$('pass').disabled=!begun||s.done||s.steps<E.MIN-1||s.steps>=E.S-1;if($('pass').disabled)$('pass').checked=false}
function buildBoard(){const b=$('board');b.replaceChildren();const corner=document.createElement('div');corner.className='corner';corner.textContent='🐾';b.append(corner);for(let c=0;c<E.N;c++)b.append(makeClue(E.N+c,'col'));for(let r=0;r<E.N;r++){b.append(makeClue(r,'row'));for(let c=0;c<E.N;c++){const i=r*E.N+c,btn=document.createElement('button');btn.type='button';btn.className='cell';btn.id='cell'+i;btn.addEventListener('click',()=>turn(i,mode));btn.addEventListener('contextmenu',e=>{e.preventDefault();turn(i,0)});b.append(btn)}}}
function makeClue(i,kind){const el=document.createElement('div');el.id='clue'+i;el.className='clue '+kind;return el}
function renderBoard(){const h=E.clues(s.b);for(let i=0;i<2*E.N;i++){const el=$('clue'+i),str=h[i].join(' ');const changed=previous.length&&previous[i]!==str;el.replaceChildren(...h[i].map(x=>{const t=document.createElement('span');t.textContent=x;return t}));const complete=Array.from({length:E.N},(_,j)=>i<E.N?i*E.N+j:j*E.N+i-E.N).every(j=>s.m[j]!==-1);el.classList.toggle('complete',complete);el.classList.remove('changed');if(changed){void el.offsetWidth;el.classList.add('changed')}}previous=h.map(x=>x.join(' '));for(let i=0;i<E.S;i++){const el=$('cell'+i),m=s.m[i],caught=s.done&&!s.failed&&i===s.cat,blast=s.failed&&i===s.blast,reveal=s.failed&&s.bombs.includes(i);el.className='cell'+(m===1?' filled':m===0?' empty':'')+(caught?' caught':'')+(blast?' blast':reveal?' bomb-reveal':'')+(E.N>=10&&(i%E.N+1)%5===0?' major-r':'')+(E.N>=10&&(Math.floor(i/E.N)+1)%5===0?' major-b':'');el.disabled=!begun||s.done||m!==-1;el.innerHTML=blast?'💥':reveal?'💣':caught?(isDemon()?demonCat:cat):m===1?stage.art[decor[i]]:m===0?'×':'·';el.setAttribute('aria-label',(Math.floor(i/E.N)+1)+'行 '+(i%E.N+1)+'列 '+(blast?'爆発':reveal?'爆弾':caught?'にゃんこ捕獲':m===1?'塗り確定':m===0?'空白確定':'未確定'))}renderStats()}
function setMode(v){mode=v;$('fill').classList.toggle('active',v===1);$('blank').classList.toggle('active',v===0);$('fill').setAttribute('aria-pressed',String(v===1));$('blank').setAttribute('aria-pressed',String(v===0))}

function zoomLimits(base,w,h){
 const fit=Math.min(1,Math.max(.025,Math.min((w-2)/base.width,(h-2)/base.height)));
 return {fit,max:3};
}
function createHuntZoom(board,viewport,controls){
 let base=null,scale=1,fitMode=false,points=new Map(),gesture=false,prev=null,suppressUntil=0;
 const buttons=Object.fromEntries([...controls.querySelectorAll('[data-zoom]')].map(b=>[b.dataset.zoom,b]));
 const dims=()=>({w:Math.max(40,viewport.clientWidth),h:Math.max(100,Math.min(window.innerHeight*.65,720))});
 const limits=()=>{const {w,h}=dims();return zoomLimits(base,w,h)};
 const pt=e=>({x:e.clientX,y:e.clientY});
 const pair=()=>{const [a,b]=[...points.values()];return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))}};
 function apply(request,from=null,to=from,fit=false){
  if(!base)return;const {fit:min,max}=limits(),next=Math.max(min,Math.min(max,request)),old=scale,rect=viewport.getBoundingClientRect();
  const f=from||{x:rect.left+viewport.clientWidth/2,y:rect.top+viewport.clientHeight/2},t=to||f;
  const offsetX=board.getBoundingClientRect().left-rect.left+viewport.scrollLeft;
  const x=(viewport.scrollLeft+f.x-rect.left-offsetX)*next/old-(t.x-rect.left),y=(viewport.scrollTop+f.y-rect.top)*next/old-(t.y-rect.top);
  scale=next;fitMode=fit;
  const values={zoomWidth:base.width,zoomHint:base.left,clueheight:base.top,cluefont:base.font,cellfont:base.cellFont,boardgap:base.gap,cluegap:base.clueGap,zoomBorder:1.2,zoomRadius:6,zoomPad:2,majorBorder:2.5};
  for(const [k,v] of Object.entries(values))board.style.setProperty('--'+k,Math.max(k==='zoomBorder'?.5:0,v*next)+'px');
  // Keep horizontal anchoring when a smaller board is centered in the viewport.
  const offsetNew=Math.max(0,(viewport.clientWidth-base.width*next)/2);
  viewport.scrollLeft=fit?0:Math.max(0,x+offsetNew);viewport.scrollTop=fit?0:Math.max(0,y);
  $('zoomLabel').textContent=Math.round(next*100)+'%'+(fit?' · 全体':'');buttons.out.disabled=next<=min+.001;buttons.in.disabled=next>=max-.001;buttons.fit.setAttribute('aria-pressed',String(fit));
 }
 function setBase(n){
  points.clear();gesture=false;prev=null;suppressUntil=0;const {w}=dims();
  const font=n===5?17:n===8?14:12, gap=n===5?4:3, clueGap=n===5?3:2;
  // Reserve enough room for all possible runs, even after a cat changes clues.
  const runs=Math.ceil(n/2),left=n===5?Math.max(48,runs*(font*.72+clueGap)+6):Math.max(54,runs*(font*.72+clueGap)+6);
  const top=Math.max(50,runs*(font*1.05+clueGap)+6),cell=n===5?Math.max(28,Math.min(63,(Math.min(w,392)-left-n*gap)/n)):Math.max(32,(Math.min(w,720)-left-n*gap)/n);
  base={width:left+n*(cell+gap),height:top+n*(cell+gap),left,top,font,cellFont:Math.min(28,cell*.6),gap,clueGap};scale=1;fitMode=false;apply(1);viewport.scrollLeft=0;viewport.scrollTop=0;
 }
 controls.addEventListener('click',e=>{const b=e.target.closest('[data-zoom]');if(!b||!base)return;const k=b.dataset.zoom;if(k==='fit')apply(limits().fit,null,null,true);else if(k==='normal'){apply(1);viewport.scrollLeft=0;viewport.scrollTop=0}else apply(scale*(k==='in'?1.25:.8))});
 viewport.addEventListener('wheel',e=>{if(!base||!e.ctrlKey)return;e.preventDefault();const p=pt(e);apply(scale*Math.exp(-e.deltaY*.008),p,p)},{passive:false});
 function eat(e){e.preventDefault();e.stopImmediatePropagation()}
 viewport.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch'||!base)return;const p=pt(e);points.set(e.pointerId,{...p,sx:p.x,sy:p.y});if(points.size>=2){gesture=true;prev=pair();eat(e)}else{gesture=false;prev=null}},true);
 viewport.addEventListener('pointermove',e=>{const old=points.get(e.pointerId);if(!old)return;const p=pt(e);points.set(e.pointerId,{...old,...p});
  if(points.size>=2){gesture=true;const cur=pair();if(prev)apply(scale*cur.d/prev.d,prev,cur);prev=cur;eat(e)}
  else if(gesture||Math.hypot(p.x-old.sx,p.y-old.sy)>7){gesture=true;viewport.scrollLeft+=old.x-p.x;viewport.scrollTop+=old.y-p.y;eat(e)}
 },true);
 function release(e){if(!points.has(e.pointerId))return;points.delete(e.pointerId);if(gesture||e.type!=='pointerup'){suppressUntil=performance.now()+500;eat(e)}if(points.size<2)prev=null;if(!points.size)gesture=false}
 for(const name of ['pointerup','pointercancel','lostpointercapture'])viewport.addEventListener(name,release,true);
 // A pinch or pan must never trigger the game's irreversible cell click.
 for(const name of ['click','contextmenu'])viewport.addEventListener(name,e=>{if(gesture||points.size>=2||(performance.now()<suppressUntil&&e.detail!==0)|| (name==='contextmenu'&&performance.now()<suppressUntil))eat(e)},true);
 return {setBase,resize(){if(base&&!points.size)apply(fitMode?limits().fit:scale,null,null,fitMode)},reset(){base=null;points.clear();gesture=false;prev=null;suppressUntil=0},state:()=>({scale,fitMode})};
}
const boardZoom=createHuntZoom($('board'),$('boardViewport'),$('playZoom'));
window.addEventListener('resize',()=>{if(!$('boardViewport').hidden)boardZoom.resize()});

function newGame(){if(cloud&&begun&&s&&!s.done)closeHuntRun();gameSerial++;s=E.start();started=0;begun=false;finishedSeconds=0;sessionUid=null;resultId=null;decor=Array.from({length:E.S},()=>Math.floor(Math.random()*stage.art.length));previous=[];profile=loadProfile(player?.uid);$('overlay').hidden=true;$('pass').checked=false;setMode(1);$('board').hidden=true;$('boardViewport').hidden=true;$('playZoom').hidden=true;boardZoom.reset();$('board').replaceChildren();$('startCover').hidden=false;$('startCat').innerHTML=isDemon()?demonCat:cat;$('resultTitle').textContent='つかまえた！';$('again').textContent='もう一度！';$('start').disabled=false;$('fill').disabled=true;$('blank').disabled=true;renderStats();renderCollection();$('message').textContent='🐾 準備ができたらスタート！';refreshResume()}
function startGame(){if(begun||s.done)return;if(cloud?.uid){if(!cloud.ready('run')||!cloud.ready('records')){$('sync').textContent='保存データを確認してから開始してください。';return}if(cloud.get('run')){if(!confirm('保存中の探索を終了して、新しい問題を始めますか？'))return;if(!cloud.set('run',cloud.uid,null))return;}}begun=true;sessionUid=player?.uid??null;try{resultId=sessionUid?(sdk?.newResultId?.()??crypto.randomUUID()):null}catch{resultId=null}profile=loadProfile(sessionUid);renderCollection();$('start').disabled=true;$('startCover').hidden=true;buildBoard();started=Date.now();$('board').hidden=false;$('boardViewport').hidden=false;$('playZoom').hidden=false;boardZoom.setBase(E.N);$('fill').disabled=false;$('blank').disabled=false;renderBoard();$('message').textContent='🐾 どこに隠れているかな？ 数字から探してみよう。';$('cell0').focus();persistHuntRun();refreshResume()}
function turn(i,v){if(!begun||s.done||s.m[i]!==-1)return;const pass=$('pass').checked,r=E.play(s,i,v,pass);if(r.kind==='ignored')return;if(r.kind==='bomb'){finishedSeconds=Math.max(1,Math.floor((Date.now()-started)/1000));renderBoard();finishFailure();return}if(r.kind==='miss'){const el=$('cell'+i);el.classList.remove('wrong');void el.offsetWidth;el.classList.add('wrong');$('message').textContent='ちがうみたい！ 今の数字をもう一度見てね。';renderStats();persistHuntRun();return} $('pass').checked=false;if(r.kind==='caught')finishedSeconds=Math.max(1,Math.floor((Date.now()-started)/1000));renderBoard();if(r.kind==='caught'){finish();return}persistHuntRun();if(r.kind==='moved')$('message').textContent=r.hit?'🐾 にゃにゃっ！ 逃げられた！': '🐾 にゃんこが移動！ 数字を確認してね。';else $('message').textContent='探索成功！ にゃんこは静かに隠れている…';if(s.steps===E.MIN-1)$('message').textContent+=' 次の手から捕獲できるよ！'}
function renderUnlocks(unlock){const el=$('unlocks');el.replaceChildren();if(!unlock.length){el.textContent='次の記録に挑戦しよう！';return}const heading=document.createElement('strong');heading.textContent='🐾 新しい肉球・称号を獲得！';el.append(heading);for(const m of unlock){const item=document.createElement('div');item.className='unlock-item';const title=document.createElement('b');title.textContent=m.name;const reason=document.createElement('span');reason.textContent='獲得条件：'+m.condition;item.append(title,reason);el.append(item)}}
function finish(){const r={win:true,score:E.score(s,finishedSeconds),steps:s.steps,seconds:finishedSeconds,misses:s.misses};const d=loadProfile(sessionUid);d.clears++;d.best=Math.max(d.best,r.score);d.minMoves=Math.min(d.minMoves??Infinity,r.steps);d.minTime=Math.min(d.minTime??Infinity,r.seconds);if(!r.misses)d.perfect++;const unlock=[];for(const m of defs)if(!d.medals.includes(m.id)&&m.test(d,r)){d.medals.push(m.id);unlock.push(m)}profile=d;const saved=cloud&&sessionUid?commitHuntEvent(sessionUid,r):writeProfileFor(sessionUid,d);if(saved)closeHuntRun();refreshResume();renderCollection();$('message').textContent='🐾 にゃんこ捕獲成功！';$('resultCat').innerHTML=isDemon()?demonCat:cat;$('resultTitle').textContent=isDemon()?'魔王討伐成功！':'つかまえた！';$('overlay').children[0].classList.toggle('demon-result',isDemon());$('again').textContent='もう一度！';$('resultRank').textContent=(r.score>=5000?'金':r.score>=3000?'銀':'銅')+'の肉球';$('resultScore').textContent=r.score.toLocaleString()+' 点';$('resultStats').textContent=r.steps+'手 / '+r.seconds+'秒 / ミス '+r.misses+'回';renderUnlocks(unlock);$('overlay').hidden=false;$('close').focus();if(!saved)$('sync').textContent='端末保存に失敗しました。';if(sessionUid&&resultId&&player?.uid===sessionUid){const metrics=isDemon()?{demon_clears:1}:{clears:1};if(stage.id==='park')metrics.high_score=r.score;else metrics[stage.id+'_score']=r.score;metrics[stage.id+'_moves']=r.steps;if(r.seconds<=86400)metrics[stage.id+'_time']=r.seconds;queue.push({uid:sessionUid,id:resultId,metrics,sent:[]});write(qKey,queue);void flush()}else if(sessionUid&&player?.uid!==sessionUid)$('sync').textContent='アカウントが変わったためランキング送信なし。'}

function finishFailure(){const r={win:false,score:0,steps:s.steps,seconds:finishedSeconds,misses:s.misses},d=loadProfile(sessionUid);d.failures++;const unlock=[];for(const m of defs)if(!d.medals.includes(m.id)&&m.test(d,r)){d.medals.push(m.id);unlock.push(m)}profile=d;const saved=cloud&&sessionUid?commitHuntEvent(sessionUid,r):writeProfileFor(sessionUid,d);if(saved)closeHuntRun();refreshResume();renderCollection();$('message').textContent='💥 爆弾発動！ 魔王に逃げられた…';$('resultCat').innerHTML=demonCat;$('resultTitle').textContent='GAME OVER';$('resultRank').textContent='爆弾にやられた！';$('resultScore').textContent='討伐失敗';$('resultStats').textContent=r.steps+'手 / '+r.seconds+'秒 / 次は新しい盤面で挑戦';$('overlay').children[0].classList.add('demon-result');$('again').textContent='新しい盤面で再挑戦';renderUnlocks(unlock);$('overlay').hidden=false;$('again').focus();if(!saved)$('sync').textContent='端末保存に失敗しました。'}

$('start').onclick=startGame;$('fill').onclick=()=>setMode(1);$('blank').onclick=()=>setMode(0);$('restart').onclick=()=>{if(!begun||s.done||confirm('今の探索を終了して、新しい問題にしますか？'))newGame()};$('again').onclick=newGame;$('close').onclick=()=>{$('overlay').hidden=true;$('restart').focus()};$('help').onclick=()=>{$('rules').open=!$('rules').open;if($('rules').open)$('rules').scrollIntoView({behavior:'smooth',block:'nearest'})};$('title').onchange=()=>{profile.title=$('title').value;writeProfileFor(profileUid,profile)};document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('overlay').hidden)$('close').click()});document.addEventListener('visibilitychange',()=>{if(!document.hidden)void refreshPlayer()});window.addEventListener('pageshow',e=>{if(e.persisted)void refreshPlayer()});window.addEventListener('online',()=>void refreshPlayer());setInterval(()=>{if(!s.done)renderStats()},250);cloud=makePuzzleSync({game:'hunt',anchor:$('account'),canApply:()=>!begun||s?.done===true,onChange:()=>{if(!begun||s?.done){profile=loadProfile(player?.uid);renderCollection();refreshResume()}},slots:{
 records:{defaults:()=>huntRecordsNorm(null),normalize:huntRecordsNorm,merge:mergeHuntRecords,legacy:()=>{const uid=cloud?.uid;if(!uid)return null;const values=stageList.map(st=>[st.id,read(key(uid,st),null)]);return values.every(([,v])=>v===null)?null:Object.fromEntries(values)}},
 run:{defaults:()=>null,normalize:huntRunNorm,legacy:()=>null,beforeStage:async({value,owner})=>{if(value!==null)return true;if(cloud.uid!==owner)return false;await cloud.syncSlot('records',true);return cloud.confirmed('records',owner)}}
 }});if(cloud){resumeButton=document.createElement('button');resumeButton.type='button';resumeButton.textContent='前の探索をつづける';resumeButton.hidden=true;resumeButton.onclick=resumeHunt;$('start').after(resumeButton);window.addEventListener('pagehide',persistHuntRun);window.addEventListener('online',()=>{if(!begun||s?.done)cloud.sync(true)})}setStage(stage);newGame();void refreshPlayer();
