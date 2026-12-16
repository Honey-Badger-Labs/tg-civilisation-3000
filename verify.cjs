const assert=require('node:assert')
let r=271828,random=()=>((r=Math.imul(r,1664525)+1013904223>>>0)/4294967296),s,stats=[0,0,0,0],found=new Set(),turns=0
for(let k=0;k<2000;k++){
 s=newGame(k%2===1)
 while(!end(s)){
 let all=Array.from({length:12},(_,i)=>simulate(s,Math.floor(i/3),i%3))
 let score=s=>Math.min(...s.v)+s.v.reduce((a,b)=>a+b)*.14
 let ix=k%4<2?random()*12|0:all.map((x,i)=>[score(x),i]).sort((a,b)=>b[0]-a[0])[random()*2|0][1]
 let next=all[ix],item=next.log.at(-1)
 assert.deepEqual(next.v,simulate(s,Math.floor(ix/3),ix%3).v)
 assert(next.v.every(x=>Number.isFinite(x)&&x>=0&&x<=100))
 assert.equal(tracks.findIndex((_,j)=>project(s,j)===item.build),Math.floor(ix/3))
 assert.equal(event(s).slice(2).findIndex(x=>x.split('|')[0]===item.choice),ix%3)
 s=next;assert(dispatch(item));found.add(item.title);turns++
 }
 if(Math.min(...s.v)>0)stats[k%4]++
}
console.log(stats,found.size,turns)
