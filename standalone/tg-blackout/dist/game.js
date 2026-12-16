const $=q=>document.querySelector(q),dlg=$('main'),colors=['#82dc94','#ff9d88','#a3b5ff']
let sound=false,audio
function tone(f,t=0){if(sound)phrase([f])}
function sign(x){return x>0?'+'+x:String(x)}
function arcade(){location.href='https://tg-arcade.peppylace32.chatgpt.site'}
function cabinet(title,body){
 dlg.innerHTML='<div class=row><h1>'+title+'</h1>'+audioSwitch()+'</div>'+body
 window.scrollTo(0,0)
}
function audioSwitch(){
 return '<button data-sound aria-pressed="'+sound+'" onclick="changeAudio()">'+(sound?'Sound on':'Sound off')+'</button>'
}
function changeAudio(){
 try{
  audio??=new (window.AudioContext||window.webkitAudioContext)()
  sound=!sound
  if(sound){audio.resume();phrase([330,494,660])}else {audio.close();audio=null}
  document.querySelectorAll('[data-sound]').forEach(b=>{b.textContent=sound?'Sound on':'Sound off';b.setAttribute('aria-pressed',sound)})
 }catch{sound=false;document.querySelectorAll('[data-sound]').forEach(b=>b.textContent='Audio unavailable')}
}
function phrase(notes,pace=.14,type='sine'){
 if(!sound)return
 notes.forEach((hz,i)=>{
  let o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+i*pace
  o.type=type;o.frequency.value=hz;o.connect(g);g.connect(audio.destination)
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.054,t+.025);g.gain.exponentialRampToValueAtTime(.0001,t+.72)
  o.start(t);o.stop(t+.74)
 })
}
function high(key,value,lower=false){
 try{let old=+localStorage[key]||0;if(value&&(!old||(lower?value<old:value>old)))localStorage[key]=value;return +localStorage[key]||0}catch{return value}
}
// N E S W are bits 1 2 4 8. A spanning tree guarantees a solution.
function turnWire(x){return (x<<1&15)|(x>>3)}
function neighbour(i,d,n){
 if((d===1&&i%n===n-1)||(d===3&&i%n===0))return -1
 const j=i+[-n,1,n,-1][d]
 return j<0||j>=n*n?-1:j
}
function wired(board,n){
 let live=new Set([Math.floor(n*n/2)])
 for(let i of live)for(let d=0;d<4;d++){
  let j=neighbour(i,d,n)
  if(j>=0&&(board[i]&(1<<d))&&(board[j]&(1<<((d+2)%4))))live.add(j)
 }
 return live
}
function district(n){
 let a=Array(n*n).fill(0),path=[0]
 while(path.length){
  let i=path.at(-1),opts=[0,1,2,3].filter(d=>{let j=neighbour(i,d,n);return j>0&&!a[j]})
  if(!opts.length){path.pop();continue}
  let d=opts[Math.floor(Math.random()*opts.length)],j=neighbour(i,d,n)
  a[i]|=1<<d;a[j]|=1<<((d+2)%4);path.push(j)
 }
 return a
}
function powerGrid(n=3,total=0){
 let a=district(n),moves=0,won=false
 a=a.map(x=>{for(let j=Math.floor(Math.random()*4);j;j--)x=turnWire(x);return x})
 if(wired(a,n).size===a.length)a[0]=turnWire(a[0])
 cabinet('Blackout','<div id=readout aria-live=polite></div><div class=power style="grid-template-columns:repeat('+n+',1fr)"></div><p id=guide>Tap a tile to rotate it clockwise. Connect every home to the gold generator, which also rotates.</p><button id=fresh>New layout</button>')
 const board=$('.power'),fresh=$('#fresh')
 fresh.onclick=()=>powerGrid(n,total)
 function paint(){
  let live=wired(a,n)
  $('#readout').textContent=live.size+'/'+a.length+' lit · '+moves+(moves===1?' turn':' turns')
  a.forEach((v,i)=>{
   let b=board.children[i]||board.appendChild(document.createElement('button')),on=live.has(i),source=i===Math.floor(a.length/2)
   b.className=on?'lit':''
   b.setAttribute('aria-label',(source?'Generator':'Home '+(i+1))+(on?' powered ':' dark ')+['north','east','south','west'].filter((_,d)=>v&(1<<d)).join(' '))
   b.innerHTML='<svg viewBox="0 0 60 60"><path stroke="'+(on?'#72fce0':'#8396b5')+'" stroke-width="6" d="'+['M30 30V0','M30 30H60','M30 30V60','M30 30H0'].filter((_,d)=>v&(1<<d)).join(' ')+'"/><circle cx="30" cy="30" r="'+(source?12:7)+'" fill="'+(source?'#ffd17b':on?'white':'#8292ae')+'"/></svg>'
   b.onclick=()=>{if(won||v===15)return;a[i]=turnWire(v);moves++;paint()}
  })
  if(live.size===a.length){
   won=true;tone(520);tone(780,.18);fresh.className='gold'
   let sum=moves+total
   $('#guide').textContent=['The clinic lights up. A baby takes her first breath under the warming lamp.','The pumps restart. At the end of the line, a tap sputters into life.','Johannesburg shines again. The last train takes the night shift home.'][n-3]+(n===5?' Total '+sum+' turns · Best '+high('tgGrid',sum,true):'')
   fresh.textContent=n===5?'Play again':'Next district'
   fresh.onclick=()=>n===5?powerGrid():powerGrid(n+1,sum)
  }
 }
 paint()
}

const oldBest=Number(location.hash.slice(1))
if(Number.isSafeInteger(oldBest)&&oldBest>0){high('tgGrid',oldBest,true);history.replaceState(null,'',location.pathname)}
powerGrid()
