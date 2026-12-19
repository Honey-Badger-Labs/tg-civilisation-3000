const assert=require('node:assert/strict')
let state=newGame(),history=[state]
for(let i=0;i<20;i++){
 state=simulate(state,i%4,i%3,-1,-1,0,null)
 history.push(state)
}
for(let [i,world] of history.entries()){
 let snapshot=earthAt(state,i)
 assert.deepEqual(snapshot.v,world.v)
 assert.deepEqual(snapshot.l,world.l)
}
console.log('21 historical globe states passed')
for(let [i,world] of history.entries())assert.deepEqual(replayTo(state,i),world)
for(let n=3;n<=5;n++)for(let j=0;j<100;j++){
 const board=district(n)
 assert.equal(wired(board,n).size,n*n)
 for(let x of board)assert.equal(turnWire(turnWire(turnWire(turnWire(x)))),x)
}
console.log('21 timeline reconstructions and 300 district layouts passed')
