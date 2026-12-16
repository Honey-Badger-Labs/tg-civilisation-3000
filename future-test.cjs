const assert=require('node:assert/strict')
for(const [i,moves] of ['2222','1222211212','22122322','221212111'].entries()){
 const map=chambers[i],pair=[...moves].reduce((p,d)=>quantumStep(map,p,+d),[0,4])
 assert.equal(pair.map(j=>map.join('')[j]).join(''),'xy')
}
let wins=0
function paths(i,t){
 if(t.some(x=>x<=0))return
 if(i===5){wins++;return}
 for(let [,d] of debates[i].slice(2))paths(i+1,t.map((x,j)=>Math.min(7,x+d[j])))
}
paths(0,[4,4,4]);assert(wins>0&&wins<243)
for(let side of [0,1]){
 let n=newGame()
 for(let j=0;j<20;j++){
  if(embassy(n)){
   n.envoy=side
   assert.equal(stateOffer(n).loyal,Math.floor(j/5))
  }
  n=simulate(n,j%4,j%3,-1,-1,0)
  assert.deepEqual(replayTo(n,n.t),n)
 }
 assert(leagueEnd(n).length>0)
}
console.log('4 chambers solved,',wins,'of 243 Council paths survive without recess, 40 treaty replays passed')
