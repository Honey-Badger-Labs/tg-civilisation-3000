function series(n,f){return Array.from({length:n},(_,i)=>f(i)).join('')}
function skyline(v,fleet){
 let [bio,wealth,unity,energy]=v
 let towers=series(28,i=>{
  let h=12+(i*71%53)*(.6+wealth/150),x=i*22
  return '<g transform="translate('+x+' '+(123-h)+')"><path fill="#0c1c32" d="M0 0h18v'+h+'H0Z"/><path stroke="#132740" stroke-width="2" d="M9 0v-14"/>'+series(Math.floor(h/9),j=>'<path stroke="'+((j*23+i*37)%100<energy?'#ffdd9a':'#264264')+'" stroke-width="3" stroke-dasharray="4 2" d="M3 '+(6+j*9)+'h12"/>')+'</g>'
 })
 return '<svg class=pan viewBox="0 0 600 162" role="img" aria-label="Harbour skyline with lights powered by your grid"><defs><linearGradient id=horizon x2="0" y2="1"><stop stop-color="#121939"/><stop offset=".66" stop-color="'+(fleet?'#f88959':'#41c4c0')+'"/><stop offset="1" stop-color="#fde19f"/></linearGradient></defs><path fill="url(#horizon)" d="M0 0H600V130H0Z"/><circle cx="403" cy="79" r="53" fill="#ffdfac"/>'+series(42,i=>'<circle fill="white" cx="'+(i*113%600)+'" cy="'+(i*17%55)+'" r=".9"/>')+'<path fill="#242b50" d="M0 78L80 39L166 95L260 71L413 114L562 43L600 60V126H0Z"/>'+towers+'<path fill="#112e45" d="M0 123H600V162H0Z"/>'+series(35,i=>'<path stroke="#75d5d5" opacity=".48" d="M'+(i*137%590)+' '+(127+i*19%35)+'h19"/>')+series(Math.floor(bio/4),i=>'<circle cx="'+(i*47%600)+'" cy="120" r="7" fill="#17645c"/>')+'<g class=transit transform="translate(240 0)">'+(fleet?'<path fill="#e0fcff" d="M0 27l44 -12 29 10 -39 5Z"/><path stroke="#ffbd69" stroke-width="3" d="M0 26h-26"/>':'<path fill="#f8d499" d="M0 134h86l-13 10H12Z"/><path fill="white" d="M18 134v-11h40v11Z"/><path stroke="#ff695b" stroke-width="4" d="M27 129h9m-4 -5v9"/>')+'</g></svg>'
}
function premieres(){
 return [['quantum','Quantum Escape','Move two particles through mirrored mazes.','#8c84ff','<ellipse rx="40" ry="15"/><ellipse rx="40" ry="15" transform="rotate(60)"/><ellipse rx="40" ry="15" transform="rotate(-60)"/><circle r="6" fill="white"/>'],['assembly','The Council','Keep three factions at the table.','#fa936d','<path d="M-32 28V-10L0 -32L32 -10V28ZM-15 28V0H15V28"/><circle cy="-14" r="5"/>'],['timeLost','D.O.T. Lost in Time','Follow the echoes to bring D.O.T. home.','#48d7cb','<circle r="39" stroke-dasharray="4 6"/>'+bot()]].map(([fn,title,copy,color,art])=>'<button class=cab style="background:radial-gradient(circle at 87% 50%,'+color+'55,transparent 55%),#091528" onclick="'+fn+'()"><svg viewBox="-50 -50 100 100" stroke="'+color+'" fill="none" stroke-width="3">'+art+'</svg><b>'+title+'</b>'+copy+'</button>').join('')
}
function bot(){return '<g class=hoverbot><rect x="-28" y="-20" width="56" height="40" rx="16" fill="#ccfff7"/><rect x="-22" y="-14" width="44" height="28" rx="11" fill="#101d39"/><path d="M-9 -4v8M9 -4v8" stroke="#4df4dd" stroke-width="6" stroke-linecap="round"/></g>'}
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
 dlg.onkeydown=e=>{let i=['ArrowUp','ArrowLeft','ArrowDown','ArrowRight'].indexOf(e.key);if(board.isConnected&&i>=0){e.preventDefault();keys[i].click()}}
 drawPair()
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
  if(!play.isConnected||!dlg.open||document.hidden){play.disabled=false;return}
  if(count===pattern.length){busy=true;count=0;play.disabled=false;play.textContent='Replay sequence';msg.textContent='Your turn · 0/'+pattern.length;return}
  msg.textContent='Watch · '+(count+1)+'/'+pattern.length;flash(pattern[count++]);setTimeout(watch,620)
 }
 play.onclick=()=>{busy=false;count=0;play.disabled=true;watch()}
 pads.forEach((b,i)=>b.onclick=()=>{
  if(!busy)return
  flash(i)
  if(pattern[count]!==i){
   busy=false;play.disabled=true;msg.textContent='Time slip! Needed pad '+(pattern[count]+1)
   setTimeout(()=>{if(!play.isConnected||!dlg.open)return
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
