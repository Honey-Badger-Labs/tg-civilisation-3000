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
function bot(){return '<g class=hoverbot><rect x="-28" y="-20" width="56" height="40" rx="16" fill="#ccfff7"/><rect x="-22" y="-14" width="44" height="28" rx="11" fill="#101d39"/><path d="M-9 -4v8M9 -4v8" stroke="#4df4dd" stroke-width="6" stroke-linecap="round"/></g>'}
function result(title,copy,fn,win){
 phrase(win?[262,330,392,523,659,784]:[247,220,165,123],.16)
 cabinet(title,'<div class="endart '+(win?'win':'')+'">'+(win?'✦ ✦ ✦':'◌')+'</div><h3>'+copy+'</h3><button class=gold onclick="'+fn+'()">Play again</button><button onclick="arcade()">More games</button>')
}
const epochs=[
 ['66 million years ago','Ferns brush my antenna. Something enormous has just sneezed on me.','#236753','<path fill="#102e36" d="M0 140Q57 96 129 142L240 200H0ZM412 200L565 90L600 117V200Z"/>'+series(9,i=>'<path transform="translate('+(i*69)+' '+(80+i*41%80)+')" fill="#102e30" d="M-5 130Q10 35 0 0Q-38 -13 -48 29Q-15 18 0 0Q-18 -53 -48 -30L0 0Q45 -52 52 -7L0 0Q50 -4 45 30L0 0L4 130Z"/>')],
 ['Giza · 2500 BCE','I left a tiny square footprint in the wet clay. Please tell Vera to keep that out of the paper.','#c97244','<path fill="#eeae62" d="M0 163L125 38L248 163ZM352 166L460 61L598 166Z"/><path fill="#733e43" d="M125 38L160 163H248ZM460 61L493 166H598Z"/><path fill="#512e45" d="M0 146Q170 188 600 144V200H0Z"/>'],
 ['Highveld · 1896','I followed a whistle through the dust. The station clock is running backwards.','#915354','<path fill="#2a1c37" d="M0 154H600V200H0ZM42 154V91H130V154ZM30 91L85 54L142 91ZM401 153V110H503V82H523V110H551V153Z"/><g fill="#efd28a"><circle cx="85" cy="87" r="17"/><path d="M60 120h18v28H60ZM90 120h18v28H90Z"/></g><path stroke="#351b31" stroke-width="3" d="M85 74V87L97 90"/>'],
 ['Luna · 2400','There’s a recording of Vera in the greenhouse. She’s been calling my name for four hundred years.','#41468c','<circle cx="88" cy="58" r="43" fill="#53d8ea"/><path fill="#6580df" d="M46 55L78 40L89 15Q147 25 127 76L85 86Z"/><path fill="#9394bb" d="M0 156L136 120L228 167L480 129L600 145V200H0Z"/><path fill="#6df2bd55" stroke="#95ffed" stroke-width="3" d="M390 162a74 74 0 0 1 148 0Z M416 162a48 74 0 0 1 96 0M464 90V162M402 125H526"/>'],
 ['Studio · 3000','That’s our red recording light! One last echo and I can get back on air.','#2a587f','<path stroke="#88eced" stroke-width="4" fill="#101828" d="M34 46H178V147H34ZM422 46H566V147H422Z"/><circle cx="494" cy="96" r="27" fill="#ff6677"/><path fill="none" stroke="#7bfcdc" stroke-width="5" d="M48 96H82L92 70L112 120L123 86L130 96H162"/>']
]
function timeLost(level=0,lives=3,sequence=[]){
 let [era,story,tint,scene]=epochs[level]
 let pattern=sequence.concat(Math.floor(Math.random()*4))
 if(!level)pattern.push(Math.floor(Math.random()*4),Math.floor(Math.random()*4))
 cabinet('D.O.T. Lost in Time','<svg class=pan viewBox="0 0 600 200" aria-label="D.O.T. in '+era+'"><defs><linearGradient id=portal x2="0" y2="1"><stop stop-color="#100c28"/><stop offset="1" stop-color="'+tint+'"/></linearGradient></defs><rect width="600" height="200" fill="url(#portal)"/>'+series(45,i=>'<circle cx="'+(i*137%600)+'" cy="'+(i*23%140)+'" r="1.2" fill="white"/>')+scene+'<g transform="translate(300 96) scale(1.85)" stroke="#87fcff" stroke-width="2"><circle r="44" stroke-dasharray="2 5" fill="#142846aa"/>'+bot()+'</g></svg><small>'+era+' · '+lives+' lives</small><p>'+story+'</p><div id=readout aria-live=polite>Watch the lights, then repeat.</div><div class=echoes>'+['●','▲','◆','■'].map((x,i)=>'<button aria-label="Pad '+(i+1)+'" style="--glow:'+['#80ffdb','#ffaf77','#bda3ff','#90c6ff'][i]+'">'+x+'</button>').join('')+'</div><button class=gold id=listen>Play sequence</button>')
 const pads=[...dlg.querySelectorAll('.echoes button')],msg=$('#readout'),play=$('#listen')
 let count=0,busy=false
 function flash(j){
  pads[j].classList.add('flash');tone([262,330,392,523][j])
  setTimeout(()=>pads[j].classList.remove('flash'),330)
 }
 function watch(){
  if(!play.isConnected||!dlg.isConnected||document.hidden){play.disabled=false;return}
  if(count===pattern.length){busy=true;count=0;play.disabled=false;play.textContent='Replay sequence';msg.textContent='Your turn · 0/'+pattern.length;return}
  msg.textContent='Watch · '+(count+1)+'/'+pattern.length;flash(pattern[count++]);setTimeout(watch,620)
 }
 play.onclick=()=>{busy=false;count=0;play.disabled=true;watch()}
 pads.forEach((b,i)=>b.onclick=()=>{
  if(!busy)return
  flash(i)
  if(pattern[count]!==i){
   busy=false;play.disabled=true;msg.textContent='Time slip! Needed pad '+(pattern[count]+1)
   setTimeout(()=>{if(!play.isConnected||!dlg.isConnected)return
    if(lives===1)return result('Lost in Time','Vera keeps the studio frequency open. Try again from the fern forest.','timeLost',false)
    lives--;dlg.querySelector('small').textContent=era+' · '+lives+' '+(lives===1?'life':'lives');play.disabled=false;play.textContent='Replay sequence'
   },650);return
  }
  count++;msg.textContent='Your turn · '+count+'/'+pattern.length
  if(count===pattern.length){
   busy=false;phrase([523,659,784])
   msg.textContent='Time lock open';play.textContent=level===4?'Return to Vera':'Jump through time'
   play.onclick=()=>level===4?result('Back on air','“You’re seven seconds late,” says Vera. D.O.T. shakes a fern out of his microphone. “Long story.”','timeLost',true):timeLost(level+1,lives,pattern)
  }
 })
}
timeLost()
