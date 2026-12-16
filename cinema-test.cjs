const assert=require('node:assert/strict')
let rng=2468,random=()=>((rng=Math.imul(rng,1664525)+1013904223>>>0)/4294967296)
let turns=0,flights=0,success=0,art=new Set(),best=0
for(let k=0;k<500;k++){
 let s=newGame(k%2===1),f=k%3
 while(!end(s)){
 let port=[0,1,2].filter(i=>access(s,i)).at(-1)
 let flight=ready(s)?{port,units:1+Math.floor(random()*3)}:null
 let h=Math.floor(random()*5)-1
 f=nextFocus(s,random()<.25?Math.floor(random()*3):f)
 const c=Math.floor(random()*3)
 let options=[0,1,2,3].map(i=>simulate(s,i,c,-1,h,f,flight))
 let n=k%3?options.sort((a,b)=>Math.min(...b.v)-Math.min(...a.v))[0]:options[0]
 let entry=n.log.at(-1)
 assert.deepEqual(n.v,s.v.map((v,i)=>cap(v+entry.sources.reduce((a,r)=>a+r[i],0),0,100)))
 if(flight){flights++;assert.equal(orbit(n).loads[port],orbit(s).loads[port]+flight.units)}
 s=n;turns++
 }
 let n=newGame(s.hard)
 for(let [i,item] of s.log.entries()){
 let story=storyAt(s,i)
 assert(story.headline&&story.body&&story.art);art.add(story.art)
 n=simulate(n,tracks.findIndex((_,j)=>project(n,j)===item.build),event(n).slice(2).findIndex(x=>x.split('|')[0]===item.choice),item.signed,item.host,item.focus,item.flight??null)
 }
 assert.deepEqual(n,s)
 if(!s.v.includes(0)){success++;best=Math.max(best,s.v.reduce((a,b)=>a+b,0))}
}
console.log({turns,flights,success,best,scenes:art.size})
