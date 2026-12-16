function cabinet(title,body){
 stopYears()
 dlg.onkeydown=null;dlg.className='arc'
 dlg.innerHTML='<div class=row>'+(title?'<button onclick="arcade()">Arcade</button>':'<small>Tomorrow Gazette</small>')+audioSwitch()+'<button onclick="dlg.close()">Back to Earth</button></div><h2>'+(title||'The Arcade')+'</h2>'+body
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
}
function arcade(){
 cabinet('',premieres()+'<button class=cab onclick="orbitRun()"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="none" stroke="#83ece8"/><circle cx="50" cy="50" r="31" stroke="#83ece8" fill="none"/><circle cx="50" cy="50" r="21" fill="#198ea4"/><path d="M29 50Q36 22 66 38L47 44L54 56L38 60Z" fill="#94ecba"/><circle cx="94" cy="50" r="6" fill="#ffcf7d"/></svg><small>Reflex · One tap</small><b>Orbit Rescue</b>Catch the escape pods.</button><button class=cab onclick="powerGrid()"><svg viewBox="0 0 100 100" fill="none" stroke="#72efcf" stroke-width="7"><path d="M10 10H50V90H90M50 50H90V10M10 90V50H50"/><circle cx="50" cy="50" r="11" fill="#ffca72"/></svg><small>Puzzle · Three districts</small><b>Blackout</b>Bring the city back online.</button><small>More from the shelf</small><br><a href="https://tg-the-last-editor-2089.peppylace32.chatgpt.site" target="_blank" rel="noopener">The Last Editor</a><a href="https://tg-signal-drift-2089.peppylace32.chatgpt.site" target="_blank" rel="noopener">Signal Drift</a>')
}
function high(key,value,lower=false){
 try{let old=+localStorage[key]||0;if(value&&(!old||(lower?value<old:value>old)))localStorage[key]=value;return +localStorage[key]||0}catch{return value}
}
function orbitRun(){
 cabinet('Orbit Rescue','<div id=readout></div><canvas width=720 height=720 aria-label="Rescue ship on two orbital lanes"></canvas><button id=jump class=gold>Launch</button><button id=hold hidden>Pause</button><p id=guide>Tap to switch rings. Meet each gold pod before it passes. Three misses end the flight.</p>')
 const canvas=dlg.querySelector('canvas'),g=canvas.getContext('2d'),btn=$('#jump'),msg=$('#readout'),hold=$('#hold')
 let lane=0,theta=-Math.PI/2,target=theta+2.8,ring=1,last=0,playing=false,done=false,miss=0,hit=0,streak=0,score=0
 const stars=Array.from({length:105},()=>[Math.random()*720,Math.random()*720,Math.random()*2+1])
 const pos=(a,r)=>[360+Math.cos(a)*r,360+Math.sin(a)*r]
 function disk(x,y,r,col){g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=col;g.fill()}
 function paint(){
  g.fillStyle='#050d1b';g.fillRect(0,0,720,720)
  stars.forEach(v=>disk(...v,'#aacfff88'))
  for(let r of [211,302]){g.beginPath();g.arc(360,360,r,0,Math.PI*2);g.strokeStyle='#315873';g.lineWidth=4;g.stroke()}
  let grad=g.createRadialGradient(290,275,0,350,340,145)
  grad.addColorStop(0,'#40cbc4');grad.addColorStop(.55,'#196891');grad.addColorStop(1,'#071123')
  disk(360,360,134,grad)
  g.fillStyle='white';g.textAlign='center';g.font='bold 68px monospace';g.fillText(score,360,375);g.font='26px monospace';g.fillText('×'+Math.min(5,streak+1),360,421)
  let [x,y]=pos(target,ring?302:211)
  disk(x,y,34,'#ffd27230');disk(x,y,20,'#ffcd76');disk(x,y,9,'#6b411c')
  for(let i=16;i>0;i--)disk(...pos(theta-i*.022,lane?302:211),16-i,'#68ffdd88')
  g.save();g.translate(...pos(theta,lane?302:211));g.rotate(theta);g.fillStyle='#aaffed';g.beginPath();g.moveTo(0,31);g.lineTo(-22,-20);g.lineTo(0,-11);g.lineTo(22,-20);g.fill();g.restore()
  msg.textContent=hit+' / 20 pods · '+(3-miss)+' lives'
 }
 function frame(t){
  if(!canvas.isConnected||!dlg.open||!playing)return
  if(document.hidden){pauseRun();return}
  if(last)theta+=Math.min(.06,(t-last)/1000)*(1.55+hit*.105)
  last=t
  if(theta>=target){
   if(lane===ring){hit++;score+=10*Math.min(5,++streak);tone(450+streak*20)}
   else{miss++;streak=0;tone(140)}
   if(hit===20||miss===3){
    done=true;playing=false;hold.hidden=true;paint()
    msg.textContent=(hit===20?'All safe! ':'Flight over · ')+hit+' pods'
    $('#guide').textContent='Score '+score+' · Best '+high('tgRescue',score)
    btn.textContent='Fly again';return
   }
   target+=2.25+Math.random()*.95;ring=Math.random()<.5?0:1
  }
  paint();requestAnimationFrame(frame)
 }
 function pauseRun(){playing=false;hold.hidden=true;btn.textContent='Resume'}
 hold.onclick=pauseRun
 canvas.onclick=btn.onclick=()=>{
  if(done)return orbitRun()
  if(playing){lane=1-lane;paint();return}
  playing=true;last=0;hold.hidden=false;btn.textContent='Switch ring';requestAnimationFrame(frame)
 }
 paint();btn.focus({preventScroll:true})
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
