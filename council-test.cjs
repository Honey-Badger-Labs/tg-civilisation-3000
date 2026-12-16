const assert=require('node:assert/strict')
for(let i=0;i<4;i++){
 let initial=newGame(),voteID=vote(initial,i),other=(i+1)%4
 let sponsor=simulate(initial,i,voteID,i),solo=simulate(initial,i,voteID)
 assert.equal(sponsor.v[i]-solo.v[i],8)
 assert.equal(sponsor.pact.due,3)
 let next=simulate(sponsor,other,0)
 assert(next.pact)
 let broken=simulate(next,other,1),kept=simulate(next,i,1)
 assert.equal(broken.log.at(-1).verdict,'broken')
 assert.equal(kept.log.at(-1).verdict,'kept')
 assert.equal(broken.trust[i],-2)
 assert.equal(kept.trust[i],1)
 assert(!kept.pact&&!broken.pact)
 assert.equal(deal(kept,0,vote(kept,i),i).delta[i],10)
 assert.equal(deal(broken,0,vote(broken,i),i).delta[i],4)
}
let rand=21,random=()=>((rand=Math.imul(rand,1664525)+1013904223>>>0)/4294967296)
let turns=0
for(let k=0;k<500;k++){
 let s=newGame(!!(k%2))
 while(!end(s)){
 let i=available(s)?Math.floor(random()*4):-1
 let c=i>=0?vote(s,i):Math.floor(random()*3),p=Math.floor(random()*4)
 let d=deal(s,p,c,i),n=simulate(s,p,c,i)
 assert.deepEqual(n.v,s.v.map((v,j)=>Math.max(0,Math.min(100,v+drain(s)[j]+change(event(s)[c+2])[j]+boosts[p][j]+d.delta[j]))))
 assert.deepEqual(n,JSON.parse(JSON.stringify(n)))
 s=n;turns++
 }
 let n=newGame(s.hard)
 for(let l of s.log)n=simulate(n,tracks.findIndex((_,i)=>project(n,i)===l.build),event(n).slice(2).findIndex(x=>x.split('|')[0]===l.choice),l.signed)
 assert.deepEqual(s,n)
}
console.log('Council simulation and replay passed',turns)
