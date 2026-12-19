const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const state={HTMLElement:class{},customElements:{define(){}},bayCode:'1',bayBoard:[0],bayChair:0}
vm.runInNewContext(fs.readFileSync('dist/studio.js','utf8'),state)
const stories=new Set()
for(let plot=0;plot<5;plot++){
 state.bayBoard[0]=plot
 stories.add(state.familyBroadcast(2058,[])[1][1])
 for(let vote=0;vote<4;vote++){
  state.bayChair=vote
  for(const year of [2100,2450,3000]){
   const play=v=>state.familyBroadcast(year,Array.from({length:(year-2000)/50},()=>({v:[v,v],build:'X'}))).map(x=>x[1]).join(' ')
   assert(!play(42).includes('undefined'))
   if(year!==2100)assert.notEqual(play(59),play(60))
  }
 }
}
assert.equal(stories.size,5)
assert(!state.familyDesk(8).includes('2450'))
assert(state.familyDesk(9).includes('2450'))
state.bayCode=''
assert.equal(state.familyDesk(20),'')
console.log('Studio, archive and family branches passed')
