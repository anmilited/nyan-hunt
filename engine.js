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
if(typeof module!=='undefined') module.exports=Hunt;
