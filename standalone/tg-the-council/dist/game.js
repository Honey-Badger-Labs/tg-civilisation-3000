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
function skyline(v,fleet){
 let [bio,wealth,unity,energy]=v
 let towers=series(28,i=>{
  let h=12+(i*71%53)*(.6+wealth/150),x=i*22
  return '<g transform="translate('+x+' '+(123-h)+')"><path fill="#0c1c32" d="M0 0h18v'+h+'H0Z"/><path stroke="#132740" stroke-width="2" d="M9 0v-14"/>'+series(Math.floor(h/9),j=>'<path stroke="'+((j*23+i*37)%100<energy?'#ffdd9a':'#264264')+'" stroke-width="3" stroke-dasharray="4 2" d="M3 '+(6+j*9)+'h12"/>')+'</g>'
 })
 return '<svg class=pan viewBox="0 0 600 162" role="img" aria-label="Harbour skyline with lights powered by your grid"><defs><linearGradient id=horizon x2="0" y2="1"><stop stop-color="#121939"/><stop offset=".66" stop-color="'+(fleet?'#f88959':'#41c4c0')+'"/><stop offset="1" stop-color="#fde19f"/></linearGradient></defs><path fill="url(#horizon)" d="M0 0H600V130H0Z"/><circle cx="403" cy="79" r="53" fill="#ffdfac"/>'+series(42,i=>'<circle fill="white" cx="'+(i*113%600)+'" cy="'+(i*17%55)+'" r=".9"/>')+'<path fill="#242b50" d="M0 78L80 39L166 95L260 71L413 114L562 43L600 60V126H0Z"/>'+towers+'<path fill="#112e45" d="M0 123H600V162H0Z"/>'+series(35,i=>'<path stroke="#75d5d5" opacity=".48" d="M'+(i*137%590)+' '+(127+i*19%35)+'h19"/>')+series(Math.floor(bio/4),i=>'<circle cx="'+(i*47%600)+'" cy="120" r="7" fill="#17645c"/>')+'<g class=transit transform="translate(240 0)">'+(fleet?'<path fill="#e0fcff" d="M0 27l44 -12 29 10 -39 5Z"/><path stroke="#ffbd69" stroke-width="3" d="M0 26h-26"/>':'<path fill="#f8d499" d="M0 134h86l-13 10H12Z"/><path fill="white" d="M18 134v-11h40v11Z"/><path stroke="#ff695b" stroke-width="4" d="M27 129h9m-4 -5v9"/>')+'</g></svg>'
}
function result(title,copy,fn,win){
 phrase(win?[262,330,392,523,659,784]:[247,220,165,123],.16)
 cabinet(title,'<div class="endart '+(win?'win':'')+'">'+(win?'✦ ✦ ✦':'◌')+'</div><h3>'+copy+'</h3><button class=gold onclick="'+fn+'()">Play again</button><button onclick="arcade()">More games</button>')
}
const debates=[
 ['One night of oxygen','The dome has six hours of air. A clinic, a nursery and a relay station share the line.',
 ['Run the clinic',[2,-1,-1],'The last patient wakes to the smell of wet soil. The nursery has opened its doors.'],
 ['Save the seedlings',[-1,2,-1],'The first green shoot breaks through. At the clinic, nurses work the bellows by hand.'],
 ['Call for a tug',[-1,-1,2],'A pilot answers. She has enough fuel for a single landing.']],
 ['The empty berth','A tug brings oxygen. Its pilot asks for asylum. The governor wants her ship.',
 ['Give her sanctuary',[2,0,-2],'The pilot leaves her boots by the door. She sleeps for fourteen hours.'],
 ['Turn the hold into a farm',[-1,2,0],'The children name the first two potatoes after the moons.'],
 ['Hand over the keys',[0,-2,2],'The governor takes off before the pilot can collect her coat.']],
 ['A crack in the roof','Frost creeps across the dormitory. A new seal needs copper.',
 ['Strip the transmitters',[2,0,-2],'The beds are warm again. The evening broadcast goes silent.'],
 ['Close the dormitory',[-2,1,1],'The children sleep under tomato vines. Nobody gets much rest.'],
 ['Melt the ploughs',[0,-2,2],'The roof holds. Eighty volunteers dig the fields with spoons.']],
 ['Someone is listening','A buried antenna receives a distress call from another dome.',
 ['Send the medics',[2,-2,0],'A medic radios home. “They have children too.”'],
 ['Share the harvest',[-1,2,-1],'The first sack comes back full of handwritten thank-you notes.'],
 ['Trade coordinates for fuel',[-2,0,2],'A tanker arrives. The caller refuses to speak to you again.']],
 ['Who gets a vote?','The other dome wants a joint charter. A single chair remains.',
 ['Seat a nurse',[2,-1,-1],'The first bill guarantees air to both domes.'],
 ['Seat a grower',[-1,2,-1],'The first bill makes seeds a public trust.'],
 ['Seat a pilot',[-1,-1,2],'The first bill opens the route between domes.']]
]
function assembly(i=0,trust=[4,4,4],echo='',veto=true){
 const factions=['Medics','Growers','Pilots'],lost=trust.findIndex(x=>x<=0)
 if(lost>=0||i===5)return result('The Council',echo+' '+(lost>=0?factions[lost]+' walk out. The charter fails.':'Both domes sign. Your weakest alliance finished at '+Math.min(...trust)+'/7.'),'assembly',lost<0)
 const [title,story,...votes]=debates[i]
 cabinet('The Council',skyline([trust[1]*13,trust[0]*13,50,trust[2]*13],i%2)+'<div class=delegation>'+series(3,j=>'<div>'+factions[j]+' '+trust[j]+'/7<div class=meter><div style="background:'+colors[j]+';width:'+100*trust[j]/7+'%"></div></div></div>')+'</div><p class=echo>'+ (echo||'Keep all three factions above zero for five votes. You can call one recess to skip a vote.')+'</p><small>Vote '+(i+1)+' of 5</small><h3>'+title+'</h3><p>'+story+'</p>'+votes.map(([label,d])=>'<button class=ballot>'+label+'<span>'+d.map((v,k)=>v?factions[k]+' '+sign(v):'').filter(Boolean).join(' · ')+'</span></button>').join('')+(veto?'<button id=recess>Call recess</button>':''))
 dlg.querySelectorAll('.ballot').forEach((b,j)=>b.onclick=()=>{phrase([165,220+j*55],.1,'triangle');assembly(i+1,trust.map((x,k)=>Math.min(7,x+votes[j][1][k])),votes[j][2],veto)})
 if(veto)$('#recess').onclick=()=>assembly(i+1,trust,i===4?'The factions agree to rotate the chair after a final recess.':'The chair postpones the vote. Your one recess is spent.',false)
}
assembly()
