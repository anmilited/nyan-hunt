'use strict';
const Hunt = (function createEngine(){
 const N=5,S=25,MIN=10, indices=Array.from({length:S},(_,i)=>i);
 const lines=[...Array.from({length:N},(_,r)=>Array.from({length:N},(_,c)=>r*N+c)),...Array.from({length:N},(_,c)=>Array.from({length:N},(_,r)=>r*N+c))];
 const clue=a=>{const o=[];let n=0;for(const x of [...a,0]){if(x)n++;else if(n){o.push(n);n=0;}}return o.length?o:[0]};
 const patterns=new Map();for(let m=0;m<32;m++){const a=Array.from({length:N},(_,i)=>(m>>i)&1),key=clue(a).join(',');if(!patterns.has(key))patterns.set(key,[]);patterns.get(key).push(a)}
 const clues=b=>lines.map(l=>clue(l.map(i=>b[i])));
 function solve(b,marks){const h=clues(b),a=marks.slice();let changed=true;while(changed){changed=false;for(let j=0;j<10;j++){const l=lines[j],p=patterns.get(h[j].join(',')).filter(p=>l.every((i,k)=>a[i]===-1||a[i]===p[k]));if(!p.length)return null;for(let k=0;k<N;k++)if(a[l[k]]===-1&&p.every(v=>v[k]===p[0][k])){a[l[k]]=p[0][k];changed=true}}}return a}
 const solvable=(b,m)=>solve(b,m)?.every((v,i)=>v===b[i])===true;
 const adjacent=i=>indices.filter(j=>Math.abs(j%5-i%5)+Math.abs(Math.floor(j/5)-Math.floor(i/5))===1);
 function shuffle(a,rng){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 function start(rng=Math.random){const m=indices.map(()=>-1);for(let t=0;t<1000;t++){const cat=[6,7,8,11,12,13,16,17,18][Math.floor(rng()*9)],b=indices.map(()=>rng()<.48?1:0);b[cat]=1;if(adjacent(cat).filter(i=>!b[i]).length>=2&&solvable(b,m))return {b,m,cat,steps:0,misses:0,escapes:0,passes:0,done:false}}throw Error('board generation failed')}
 function play(s,i,v,pass=false,rng=Math.random){
  if(s.done||!Number.isInteger(i)||i<0||i>=S||s.m[i]!==-1||![0,1].includes(v))return {kind:'ignored'};
  if(s.b[i]!==v){s.misses++;return {kind:'miss'}}
  const old=s.cat,hit=i===old;s.m[i]=v;s.steps++;
  if(hit&&s.steps>=MIN&&(!pass||s.steps===S)){s.done=true;return {kind:'caught'}}
  const remain=indices.filter(j=>s.m[j]===-1);
  // Only a successful, explicit pass can prevent a legal capture.
  if(hit&&pass&&s.steps>=MIN)s.passes++;
  const neighbors=shuffle(adjacent(old).filter(j=>s.m[j]===-1&&!s.b[j]),rng);
  const far=shuffle(remain.filter(j=>!s.b[j]&&!neighbors.includes(j)),rng);
  const candidates=hit?[...neighbors,...far]:neighbors;
  for(const j of candidates){const b=s.b.slice();if(!hit)b[old]=0;b[j]=1;if(solvable(b,s.m)){s.b=b;s.cat=j;s.escapes++;return {kind:'moved',hit,leap:!neighbors.includes(j)}}}
  if(hit){ // Emergency escape only after the player searched the cat's current tile.
   const ones=shuffle(remain.filter(j=>s.b[j]),rng);
   if(ones.length){s.cat=ones[0];s.escapes++;return {kind:'moved',hit,leap:true}}
   // At least one unmarked tile remains; a single new filled tile can always be deduced if all others were zero.
   for(const j of shuffle(remain,rng)){const b=s.b.slice();b[j]=1;if(solvable(b,s.m)){s.b=b;s.cat=j;s.escapes++;return {kind:'moved',hit,leap:true}}}
   // Guaranteed progress fallback: all remaining cells become filled; fixed cells are preserved.
   s.b=s.b.map((x,j)=>s.m[j]===-1?1:x);s.cat=remain[0];s.escapes++;return {kind:'moved',hit,leap:true};
  }
  return {kind:'fixed'};
 }
 function score(s,seconds){return Math.max(1000,1000+(25-s.steps)*200+Math.max(0,120-seconds)*20-s.misses*150)}
 return {start,play,clues,solve,solvable,score,MIN};
})();

const createHuntEngine = function factory(N=5,hop=1,bombCount=0){
 const S=N*N,MIN=Math.ceil(S*.4),indices=Array.from({length:S},(_,i)=>i);
 const lines=[...Array.from({length:N},(_,r)=>Array.from({length:N},(_,c)=>r*N+c)),...Array.from({length:N},(_,c)=>Array.from({length:N},(_,r)=>r*N+c))];
 const clue=a=>{const o=[];let n=0;for(const x of [...a,0]){if(x)n++;else if(n){o.push(n);n=0}}return o.length?o:[0]};
 const cache=new Map();
 function patterns(h){const key=h.join(',');if(cache.has(key))return cache.get(key);const out=[];if(h[0]===0)out.push(0);else{const suffix=h.map((_,i)=>h.slice(i).reduce((a,b)=>a+b,0)+h.length-i-1);function visit(k,from,mask){if(k===h.length){out.push(mask);return}for(let p=from;p<=N-suffix[k];p++)visit(k+1,p+h[k]+1,mask|(((1<<h[k])-1)<<p))}visit(0,0,0)}cache.set(key,out);return out}
 const clues=b=>lines.map(l=>clue(l.map(i=>b[i])));
 function solve(b,marks){const h=clues(b),a=marks.slice();let changed=true;while(changed){changed=false;for(let j=0;j<2*N;j++){const l=lines[j];let ones=0,zeros=0;for(let k=0;k<N;k++){if(a[l[k]]===1)ones|=1<<k;else if(a[l[k]]===0)zeros|=1<<k}let all=(1<<N)-1,any=0,count=0;for(const p of patterns(h[j]))if((p&ones)===ones&&!(p&zeros)){all&=p;any|=p;count++}if(!count)return null;for(let k=0;k<N;k++)if(a[l[k]]===-1){if(all&(1<<k)){a[l[k]]=1;changed=true}else if(!(any&(1<<k))){a[l[k]]=0;changed=true}}}}return a}
 const solvable=(b,m)=>solve(b,m)?.every((v,i)=>v===b[i])===true;
 const adjacent=i=>{const r=Math.floor(i/N),c=i%N;return [r>0?i-N:-1,r<N-1?i+N:-1,c>0?i-1:-1,c<N-1?i+1:-1].filter(j=>j>=0)};
 function shuffle(a,rng){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 function makeBoard(rng=Math.random){const m=indices.map(()=>-1),center=indices.filter(i=>i%N>0&&i%N<N-1&&Math.floor(i/N)>0&&Math.floor(i/N)<N-1);
  for(let t=0;t<350;t++){const cat=center[Math.floor(rng()*center.length)];let b;if(N<=8&&t<120)b=indices.map(()=>rng()<.48?1:0);else{b=Array(S).fill(0);const pivot=Math.floor(rng()*N);for(let r=0;r<N;r++){let l=Math.floor(rng()*(pivot+1)),rr=pivot+Math.floor(rng()*(N-pivot));if(rng()<.15){l=0;rr=N-1}for(let c=l;c<=rr;c++)b[r*N+c]=1}if(rng()<.5){b=indices.map(i=>b[(i%N)*N+Math.floor(i/N)])}}b[cat]=1;if(adjacent(cat).filter(i=>!b[i]).length>=2&&(!bombCount||b.filter(x=>x===0).length>=bombCount)&&solvable(b,m))return {b,m,cat,steps:0,misses:0,escapes:0,passes:0,done:false}}
  const cat=center[Math.floor(rng()*center.length)],b=Array(S).fill(0),row=Math.floor(cat/N);b[cat]=1;for(let r=0;r<N;r++)if(Math.abs(r-row)>1&&rng()<.6)for(let c=0;c<N;c++)b[r*N+c]=1;return {b,m,cat,steps:0,misses:0,escapes:0,passes:0,done:false}}
 function start(rng=Math.random){const s=makeBoard(rng);if(bombCount){const exits=new Set(adjacent(s.cat));const eligible=indices.filter(i=>s.b[i]===0&&!exits.has(i));const rest=indices.filter(i=>s.b[i]===0&&exits.has(i));s.bombs=[...shuffle(eligible,rng),...shuffle(rest,rng)].slice(0,bombCount);if(s.bombs.length!==bombCount)throw Error('bomb placement failed');}return s}
 function play(s,i,v,pass=false,rng=Math.random){
  if(s.done||!Number.isInteger(i)||i<0||i>=S||s.m[i]!==-1||![0,1].includes(v))return {kind:'ignored'};
  const bomb=i=>s.bombs?.includes(i)===true;
  if(v===1&&bomb(i)){s.misses++;s.done=true;s.failed=true;s.blast=i;return {kind:'bomb'}}
  if(s.b[i]!==v){s.misses++;return {kind:'miss'}}
  const old=s.cat,hit=i===old;s.m[i]=v;s.steps++;
  if(hit&&s.steps>=MIN&&(!pass||s.steps===S||!indices.some(j=>s.m[j]===-1&&!bomb(j)))){s.done=true;return {kind:'caught'}}
  const remain=indices.filter(j=>s.m[j]===-1&&!bomb(j));
  if(hit&&pass&&s.steps>=MIN)s.passes++;
  const neighbors=shuffle(adjacent(old).filter(j=>s.m[j]===-1&&!s.b[j]&&!bomb(j)),rng);
  const far=shuffle(remain.filter(j=>!s.b[j]&&!neighbors.includes(j)),rng);
  const candidates=hit?[...neighbors,...far]:neighbors;
  for(const j of candidates){const b=s.b.slice();if(!hit)b[old]=0;b[j]=1;if(solvable(b,s.m)){s.b=b;s.cat=j;s.escapes++;for(let k=1;k<hop;k++){let moved=false;for(const z of shuffle(adjacent(s.cat).filter(z=>z!==old&&s.m[z]===-1&&!s.b[z]&&!bomb(z)),rng)){const b2=s.b.slice();b2[s.cat]=0;b2[z]=1;if(solvable(b2,s.m)){s.b=b2;s.cat=z;s.escapes++;moved=true;break}}if(!moved)break}return {kind:'moved',hit,leap:!neighbors.includes(j)}}}
  if(hit){const ones=shuffle(remain.filter(j=>s.b[j]),rng);if(ones.length){s.cat=ones[0];s.escapes++;return {kind:'moved',hit,leap:true}}
   for(const j of shuffle(remain,rng)){const b=s.b.slice();b[j]=1;if(solvable(b,s.m)){s.b=b;s.cat=j;s.escapes++;return {kind:'moved',hit,leap:true}}}
   s.b=s.b.map((x,j)=>s.m[j]===-1&&!bomb(j)?1:x);s.cat=remain[0];s.escapes++;return {kind:'moved',hit,leap:true}}
  return {kind:'fixed'}
 }
 const budget=Math.round(120*S/25);
 function score(s,seconds){return Math.max(1000,1000+Math.round(3000*(S-s.steps)/(S-MIN))+Math.round(Math.max(0,budget-seconds)*2400/budget)-s.misses*150)}
 return {start,play,clues,solve,solvable,score,MIN,N,S,budget};
};
if(typeof module!=='undefined') module.exports={...Hunt,createHuntEngine};
