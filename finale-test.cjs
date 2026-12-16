const assert=require('node:assert/strict'),localStorage={},brief={},dlg={showModal(){this.open=true}},$=()=>brief,matchMedia=()=>({matches:true}),tone=()=>{},cancelAnimationFrame=()=>{}
let s=newGame()
for(let i=0;i<20;i++) s=simulate(s,0,0,-1,-1,0,null)
s.v=[90,90,90,90]
for(let [t,[score,name]] of ranks.entries()){
 showFinal(score,[],false)
 celebrate()
 assert(dlg.innerHTML.includes(name)&&dlg.innerHTML.includes((t+1)+' out of 5 stars'))
 assert(dlg.innerHTML.includes('first loaf'))
 assert(brief.innerHTML.includes('Replay finale'))
}
s.v[0]=0
showFinal(1100,[],true)
celebrate()
assert(dlg.innerHTML.includes('Biosphere reached zero'))
for(let [i,a] of aftermath.entries()) for(let c of a.slice(2)){
 let story=storyAt({log:[{choice:c.split('|')[0],hearing:i}]},0)
 assert(story.body&&story.body!==a[1])
}
console.log('All five ranks, replay, defeat, river callback and 27 hearing outcomes passed')
