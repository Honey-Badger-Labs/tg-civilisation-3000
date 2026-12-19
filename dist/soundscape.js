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
function editionSound(k){
 if(Math.min(...k.v)<25)return phrase([220,196,147,110],.22,'triangle')
 if(k.found>=0)return phrase([294,440,587,740,880],.12)
 if(k.ally===0)return phrase([262,330,392,523,392],.18)
 if(k.ally===1)return phrase([196,294,440,659],.16,'triangle')
 phrase([[220,330,440],[262,392,330],[294,440,554],[330,494,659]][k.v.indexOf(Math.max(...k.v))])
}
function embassyPanel(){
 const e=embassy(s)
 if(!e)return ''
 return '<section class=treaty><small>Diplomacy · Optional</small><h3>'+e.title+'</h3><p>'+e.intro+'</p>'+e.offers.map((o,i)=>'<button class="'+(s.envoy===i?'chosen':'')+'" aria-pressed="'+(s.envoy===i)+'" onclick="negotiate('+i+')">'+o.label+cost(o.delta)+'</button>').join('')+'<p class=muted>'+(s.envoy==null?'Each previous deal with the same ally adds 2 Unity.':'Tap again to remain neutral. Unity bonus included · +'+2*e.offers[s.envoy].loyal)+'</p></section>'
}
function negotiate(i){
 s.envoy=s.envoy===i?null:i;$('#treaties').innerHTML=embassyPanel()
 forecast();save();phrase(i?[247,370]:[330,494])
}
function transmission(k){
 if(k.ally==null)return ''
 return '<aside><small>Vera aboard the '+(k.ally?'Sun Fleet':'Tidal League flagship')+'</small><p>'+embassies[Math.floor((k.year-2050)/250)][2+k.ally][2]+'</p></aside>'
}
