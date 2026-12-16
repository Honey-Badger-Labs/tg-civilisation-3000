const assert=require('node:assert/strict')
let rng=9,random=()=>((rng=Math.imul(rng,1664525)+1013904223>>>0)/4294967296)
let turns=0,news=new Set(),stories=new Set(),reached=0,wins=0
for(let n=0;n<1000;n++){
 let s=newGame(n%2===1),history=[],f=n%3
 while(!end(s)){
 let old=s.t<n%6
 if(random()<.4)f=Math.floor(random()*3)
 f=nextFocus(s,f)
 let h=Math.floor(random()*5)-1
 let bid=available(s)&&random()<.65?Math.floor(random()*4):-1
 let c=bid>=0?vote(s,bid):Math.floor(random()*3)
 let a=[0,1,2,3].map(p=>simulate(s,p,c,bid,h,old?null:f))
 let best=a.sort((a,b)=>Math.min(...b.v)-Math.min(...a.v))[0]
 assert(best.v.every(x=>Number.isFinite(x)&&x>=0&&x<=100))
 let item=best.log.at(-1)
 if(item.found>=0){
  assert(!known(s,item.found)&&known(best,item.found))
  assert(unlocked(s,item.found));news.add(item.found)
 }
 if(item.hearing>=0){
  assert.equal(s.log.at(-2).found,item.hearing)
  assert.equal(item.title,aftermath[item.hearing][0]);stories.add(item.hearing)
 }
 history.push(s);s=JSON.parse(JSON.stringify(best));turns++
 }
 if(!s.v.includes(0)){wins++;if(known(s,8))reached++}
 let back=newGame(s.hard)
 for(let x of s.log){
 assert.deepEqual(back,history.shift())
 back=simulate(back,tracks.findIndex((_,j)=>project(back,j)===x.build),event(back).slice(2).findIndex(e=>e.split('|')[0]===x.choice),x.signed,x.host,x.focus??null)
 }
 assert.deepEqual(back,s)
}
console.log({turns,wins,reached,discoveries:news.size,hearings:stories.size})
assert.equal(news.size,9);assert.equal(stories.size,9)
let endings=new Set()
for(let reply=0;reply<3;reply++){
 let s=newGame()
 while(!end(s)){
 let f
 f=[0,1,2].find(i=>!known(s,i*3+1))??nextFocus(s,2)
 let h=[3,2,0][f]??-1
 let plans=[]
 for(let i=0;i<12;i++){
 if(hearing(s)===8&&i%3!==reply)continue
 plans.push(simulate(s,Math.floor(i/3),i%3,-1,h,f))
 }
 let score=o=>Math.min(...o.v)+o.v.reduce((a,b)=>a+b)*.1
 s=plans.sort((a,b)=>score(b)-score(a))[0]
 }
 assert(!s.v.includes(0)&&s.t===20)
 assert(s.log.some(x=>x.hearing===8))
 endings.add(contactEnding(s))
}
assert.equal(endings.size,3)
