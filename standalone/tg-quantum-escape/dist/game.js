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
function series(n,f){return Array.from({length:n},(_,i)=>f(i)).join('')}
function result(title,copy,fn,win){
 phrase(win?[262,330,392,523,659,784]:[247,220,165,123],.16)
 cabinet(title,'<div class="endart '+(win?'win':'')+'">'+(win?'✦ ✦ ✦':'◌')+'</div><h3>'+copy+'</h3><button class=gold onclick="'+fn+'()">Play again</button><button onclick="arcade()">More games</button>')
}
// Each side obeys horizontal mirror symmetry. A wall holds one particle in place.
const chambers=[
 ['A...B','.#.#.','.....','.#.#.','x...y'],
 ['A.#.B','..#..','#...#','..##.','y...x'],
 ['A...B','.#..#','..#..','#..#.','x...y'],
 ['A#..B','...#.','.#...','..#.#','y...x']
]
function quantumStep(board,pair,d){
 return pair.map((k,i)=>{
  let x=k%5+(i?-1:1)*[0,1,0,-1][d],y=Math.floor(k/5)+[-1,0,1,0][d]
  return x<0||x>=5||y<0||y>=5||board[y][x]==='#'?k:y*5+x
 })
}
function quantum(level=0,total=0){
 let map=chambers[level],str=map.join(''),pair=[0,4],history=[],solved=false
 cabinet('Quantum Escape','<div id=readout></div><div class=phase></div><div class=steer>'+['Up','Left','Down','Right','Undo','Reset'].map(x=>'<button>'+x+'</button>').join('')+'</div><p id=guide>Steer cyan onto its ring. Gold mirrors left and right. Use walls to hold one still. Land both together.</p><button class=gold id=more hidden></button>')
 const board=$('.phase'),keys=[...dlg.querySelectorAll('.steer button')],more=$('#more')
 function drawPair(){
  board.innerHTML=series(25,i=>'<div class="'+(str[i]==='#'?'wall':'')+'">'+['x','y'].map((x,j)=>(str[i]===x?'<i style="color:'+['#68fff0','#ffbd65'][j]+'"></i>':'')+(pair[j]===i?'<b class="orb o'+j+(pair[0]===pair[1]?' dual':'')+'"></b>':'')).join('')+'</div>')
  $('#readout').textContent='Chamber '+(level+1)+'/4 · Moves '+history.length
  if(pair[0]===str.indexOf('x')&&pair[1]===str.indexOf('y')){
   solved=true;phrase([330,494,659]);$('.steer').hidden=true;more.hidden=false
   $('#guide').textContent=['The lock recognises two particles. It remembers admitting only one.','A message appears in your handwriting. “I’m still on the other side.”','You hear your own voice counting down, one second ahead.','For a moment you have two shadows. Then one waves goodbye.'][level]
   more.textContent=level===3?'Leave the lab':'Next chamber'
   more.onclick=()=>level===3?result('Quantum Escape','Both particles escaped in '+(total+history.length)+' moves.','quantum',true):quantum(level+1,total+history.length)
  }
 }
 keys.forEach((b,i)=>b.onclick=()=>{
  if(solved)return
  if(i===5){pair=[0,4];history=[]}
  else if(i===4)pair=history.pop()||pair
  else{let next=quantumStep(map,pair,[0,3,2,1][i]);if(String(next)===String(pair))return tone(110);history.push(pair);pair=next}
  phrase([294,440],.06);drawPair()
 })
 document.onkeydown=e=>{let i=['ArrowUp','ArrowLeft','ArrowDown','ArrowRight'].indexOf(e.key);if(board.isConnected&&i>=0){e.preventDefault();keys[i].click()}}
 drawPair()
}
quantum()
