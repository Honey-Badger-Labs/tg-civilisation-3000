const assert=require('node:assert/strict')
let seed=311,r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
let turns=0,boycotts=0,survivors=0
for(let k=0;k<1000;k++){
 let s=newGame(k%2===0),migrateAt=k%10,prior=[]
 while(!end(s)){
 const host=s.t<migrateAt?null:Math.floor(r()*5)-1,bid=available(s)?Math.floor(r()*4):-1
 let c=bid>=0?vote(s,bid):Math.floor(r()*3)
 let plans=[0,1,2,3].map(p=>simulate(s,p,c,bid,host))
 const p=k%3===0?Math.floor(r()*4):plans.map(o=>Math.min(...o.v)).indexOf(Math.max(...plans.map(o=>Math.min(...o.v))))
 let n=plans[p]
 if(host!==null){
 assert.equal(n.nations.length,4)
 assert.deepEqual(n.nations,economy(s,p,host,n.v).nations)
 let base=s.v.map((v,i)=>v+change(event(s)[c+2])[i]+drain(s)[i]+boosts[p][i]+deal(s,p,c,bid).delta[i])
 assert.deepEqual(n.v,base.map((v,i)=>cap(v+benefits(s,p,host)[i],0,100)))
 for(let [pop,g,rel] of n.nations){assert(pop>0&&g>=25&&rel>=0&&rel<=100);if(rel<30)boycotts++}
 }
 prior.push(s);s=JSON.parse(JSON.stringify(n));turns++
 }
 if(!s.v.includes(0))survivors++
 let n=newGame(s.hard)
 for(let item of s.log){
 assert.deepEqual(n,prior.shift())
 n=simulate(n,tracks.findIndex((_,i)=>project(n,i)===item.build),event(n).slice(2).findIndex(x=>x.split('|')[0]===item.choice),item.signed,item.host??null)
 }
 assert.deepEqual(s,n)
}
assert(survivors&&boycotts)
console.log({turns,boycotts,survivors})
