function bayMap(board,selected=-1,latest=-1,festival=false){
 let svg='<svg style="width:100%;height:auto;display:block;border-radius:12px" viewBox="0 0 720 450" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#302855"/><stop offset=".43" stop-color="#b46884"/><stop offset=".66" stop-color="#f9a577"/><stop offset="1" stop-color="#193e5c"/></linearGradient><linearGradient id="bay" x2="0" y2="1"><stop stop-color="#547e92"/><stop offset="1" stop-color="#09273f"/></linearGradient></defs>'
 const path=(d,c,s='none',w=1)=>'<path d="'+d+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>'
 const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
 const group=(x,y,body,cls='')=>'<g transform="translate('+x+' '+y+')"><g class="'+cls+'">'+body+'</g></g>'
 function block(x,y,w,d,h,top,left,right){
  return group(x,y,path('M-'+w+' 0L0 '+d+'V'+(d-h)+'L-'+w+' -'+h+'Z',left)+path('M'+w+' 0L0 '+d+'V'+(d-h)+'L'+w+' -'+h+'Z',right)+path('M-'+w+' -'+h+'l'+w+' -'+d+' '+w+' '+d+' -'+w+' '+d+'Z',top))
 }
 const tree=(x,y,s=1)=>group(x,y,'<g transform="scale('+s+')">'+path('M0 0V-18','none','#4c3744',4)+dot(0,-19,11,'#176866')+dot(-3,-23,9,'#40b589')+dot(-6,-25,5,'#a5df8a')+'</g>')
 function tower(x,y,h,w=19){
  let b=block(x,y,w,w/2,h,'#ffdea2','#bf7972','#493e65')
  for(let j=7;j<h-3;j+=10)for(let i=4;i<w-1;i+=6)b+=dot(i,w/2-i/2-j,1.9,(i+j)%7?'#ffdb85':'#76639b')+dot(-i,w/2-i/2-j,1.8,'#ffe8bb')
  return b+block(x,y-h,w*.55,w*.28,4,'#fff0bb','#e39e72','#74536a')
 }
 svg+='<rect width="720" height="450" fill="url(#sky)"/>'
 for(let i=0;i<66;i++)svg+=dot(i*137%720,i*i*13%107,1,'#ffefda99')
 svg+=dot(560,94,65,'#ffca7744')+dot(560,94,49,'#ffe0a4')
 for(let i=0;i<2;i++){
  let ridge='M0 185'
  for(let j=0;j<=720;j+=20)ridge+='L'+j+' '+(115+i*21+17*Math.sin(j*.026+i)+6*Math.sin(j*.11))
  svg+=path(ridge+'V200H0Z',i?'#49385d':'#774c70')
 }
 for(let i=0;i<53;i++){
  let x=i*14,h=12+i*i*7%54
  svg+=path('M'+x+' 193v-'+h+'h13v'+h,'#302e51')
  for(let j=6;j<h-4;j+=9)svg+=dot(x+4,193-j,1.2,'#ffc786')
 }
 svg+='<rect y="185" width="720" height="265" fill="url(#bay)"/>'
 for(let i=0;i<170;i++)svg+=path('M'+(i*173%720)+' '+(191+i*i*3%258)+'h'+(4+i%28),'none','#9eeaff44',1.6)
 svg+=group(0,351,path('M0 0h32l-7 7H6Z','#ffd582')+path('M14 -3v-23L28 -3Z','#fff2c6'),'ferry')
 for(const p of [0,1,3,2,4,6,5,7,8]){
  const x=360+(p%3-Math.floor(p/3))*111,y=139+(p%3+Math.floor(p/3))*55,k=board[p]
  let b=block(0,0,108,54,16,p===selected?'#f6cc75':k<0?'#668774':k===0?'#51c0bd':'#83b777','#295667','#18354f')
  b+=path('M-96 -16L0 -64 96 -16 0 32Z','none',p===selected?'#fff5be':'#e7edb877',3)
  if(k<0)b+=tree(-47,-12,.68)+tree(44,-20,.8)
  if(k===0){
   for(let i=0;i<4;i++)b+=path('M-42 '+(-22+i*8)+'q12 6 24 0t24 0t24 0','none','#b9ffe5',3)
   b+=tree(-48,-25)+tree(35,-32)+tree(49,-18,.76)+tree(5,13,.68)
  }
  if(k===1){
   for(let j=0;j<3;j++)for(let i=0;i<3;i++)b+=block((i-j)*25,-39+(i+j)*12,23,11,8,'#445da8','#213c70','#162440')+path('M'+((i-j)*25-11)+' '+(-52+(i+j)*12)+'l22 11m0 -11l-22 11','none','#88dcff',1.6)
  }
  if(k===2)b+=block(-12,-13,46,23,25,'#e87b56','#fff2bc','#85435c')+block(15,-24,11,5,48,'#ffe0a2','#d39163','#80455b')+block(23,1,17,8,13,'#ffce69','#97475b','#452e50')+tree(-58,-8)
  if(k===3)for(let i=0;i<4;i++)for(let j=0;j<4;j++)b+=tree((j-i)*20,-44+(j+i)*10,.8+(i+j)%3*.19)+dot((j-i)*20,-62+(j+i)*10,3,'#ffab52')
  if(k===4)b+=tower(-22,-20,63)+tower(17,-16,85)+tree(-47,-4)+tree(33,4)
  if(k===5)b+=tower(-18,-20,76,25)+tower(20,-15,45)+block(-4,0,34,16,15,'#feaa61','#fbe4aa','#ac5962')+tree(-52,-12)+tree(42,-11)+dot(-18,-107,4,'#fff5b7')
  svg+=group(x,y,b,p===latest?'rise':'')
 }
 if(festival)for(let j=0;j<5;j++){
  let sparks=''
  for(let i=0;i<20;i++)sparks+=dot(Math.sin(i*.314)*46,Math.cos(i*.314)*46,3,['#ffdf73','#acffee','#ff89cb'][i%3])
  svg+=group(75+j*143,55+j%2*50,sparks,'fire f'+j)
 }
 return svg+'</svg>'
}

const baySave=bayCode?'civ3000.bay.'+bayCode:'civ3000'
function bayRecord(){
 const arrived=s.t>=2
 const who=['The medics open a clinic in the market.','The growers bring seed from the domes.','The pilots fly a new power relay into orbit.','The domes fall silent. The charter failed.'][bayChair]
 const edition=['The correction','The empty studio','The white edition','The accidental festival','The record keeper','The last editor'][bayEdition]
 const tag=s.t===20?'3000 · The city that started it':arrived?'2100 · Bay 7 archive':'Bay 7 · Due in 2100'
 return '<details style="margin:12px 0;padding:12px;border:1px solid #83ead966;border-radius:14px" '+(s.t===0||s.t===20?'open':'')+'><summary style="color:#93ebda;cursor:pointer">'+tag+'</summary>'+bayMap(bayBoard,-1,-1,s.t===20)+'<p>2058 · '+bayStars+'/5 stars · '+['Water','Power','Jobs'][bayNeed]+' set the score.<br>2089 · '+edition+'<br>2100 · '+who+'</p><p>Bay 7 contribution before limits</p>'+cost(bayEffect())+'<p>'+(s.t===20?'A schoolchild traces the old market square on a map. Nine hundred and forty-two years later, the streets still bear your handwriting.':'This timeline has a separate save. Bookmark the page to return.')+'</p></details>'
}
const $=q=>document.querySelector(q),dlg=$('dialog'),colors=['#82dc94','#ff9d88','#a3b5ff','#ffd17b']
let original=null,focus=0,host=-1,bid=-1,s=newGame(),p=-1,c=-1,records=[],sound=false,audio
try{({original=null,s,p,c,records,cargo=null,focus=0,host=-1,bid=-1}=JSON.parse(localStorage[baySave])||{s,p,c,records})}catch{}
const icons=['M20 3C18 7 2 2 4 15Q7 23 16 18Q22 14 20 3ZM3 21L15 10','M12 21L4 13C-3 5 8 0 12 7C16 0 27 5 20 13Z','M5 20L12 5L19 20ZM9 5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0 M2 19h6 M16 19h6','M14 2L4 14H11L10 22L20 9H13Z']
function icon(i){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="'+colors[i]+'" stroke-linejoin="round" stroke-linecap="round" stroke-width="2"><path d="'+icons[i]+'"/></svg>'}
function save(){try{localStorage[baySave]=JSON.stringify({original,s,p,c,records,cargo,focus,host,bid})}catch{}}
function tone(f,t=0){if(!sound)return;let o=audio.createOscillator(),g=audio.createGain(),start=audio.currentTime+t;o.connect(g);g.connect(audio.destination);o.frequency.value=f;g.gain.setValueAtTime(.08,start);g.gain.exponentialRampToValueAtTime(.0001,start+.8);o.start(start);o.stop(start+.8)}
function sign(v){return v>0?'+'+v:String(v)}
function cost(d){return '<span class=cost>'+d.map((v,i)=>v?'<span title="'+names[i]+' '+sign(v)+'" aria-label="'+names[i]+' '+sign(v)+'" class="'+(v<0?'bad':'good')+'">'+icon(i)+sign(v)+'</span>':'').join('')+'</span>'}
function forecast(){
 councilPanel();nationalPanel();labPanel();orbitButton()
 let v=end(s)?s.v:simulate(s,p,c,bid,host,focus,cargo).v
 $('#stats').innerHTML=s.v.map((x,i)=>'<div class=metric><div class=row><label>'+icon(i)+names[i]+'</label><strong>'+x+'</strong><b class="'+(v[i]<x?'bad':'good')+'">'+(end(s)?'':sign(v[i]-x))+'</b></div><div class=meter><div style="background:'+colors[i]+';width:'+x+'%"></div></div></div>').join('')
 if(end(s))return
 $('#forecast').innerHTML='<div class=row><span class=muted>By '+(2050+s.t*50)+'</span>'+v.map((x,i)=>'<b class="'+(x<25?'bad':'')+'">'+icon(i)+' '+x+'</b>').join('')+'</div>'+(v.includes(0)?'<div class=bad>Zero means collapse. Revise your plan.</div>':'')
 $('#go').disabled=p<0||c<0
 $('#go').textContent=p<0&&c<0?'Choose a response and a project':p<0?'Choose a project':c<0?'Choose a response':'Advance to '+(2050+s.t*50)
}
function render(){
 resetTimeline();compareTime()
 if(!end(s))focus=nextFocus(s,focus)
 let t=s.t,year=2000+t*50,finished=end(s)
 $('#year').innerHTML='<small>Earth • Sol system</small><h1>'+year+'</h1>'
 $('#era').innerHTML='<small>'+['The industrial age','The solar age','The machine age','The frontier age','The new millennium'][Math.floor(t/5)]+'</small><div class=muted>'+(s.hard?'Hard · ':'')+(finished?'Final edition':'Turn '+(t+1)+' of 20')+'</div>'
 $('.rail').innerHTML=Array.from({length:20},(_,i)=>'<i class="'+(i<t?'done':i===t?'now':'')+'"></i>').join('')
 let last=s.log.at(-1)
 $('#wire').innerHTML='<em>Tomorrow Gazette &nbsp; / &nbsp; </em>'+(last?last.build+' funded. '+(s.v.includes(0)?names[s.v.indexOf(0)]+' collapses.':s.v.some(x=>x<25)?names[s.v.indexOf(Math.min(...s.v))]+' in crisis. Open the forecast for details.':dispatch(last)+'.'):'Keep all four systems above zero until 3000. Your first vote decides who gets the water.')
 if(finished)finish()
 else{
 let e=event(s)
 $('#brief').innerHTML='<div class=row><span class=tag>◆ '+(hearing(s)>=0?'Discovery hearing':'Council session')+'</span><button class=muted style="padding:5px 9px" onclick="details()">Forecast</button></div><h2>'+e[0]+'</h2><p>'+e[1]+'</p><div class=label><b>1 &nbsp; Choose a response</b></div>'+e.slice(2).map((x,i)=>'<button aria-pressed="'+(c===i)+'" class="action '+(c===i?'chosen':'')+'" onclick="selectMove(false,'+i+',this)">'+x.split('|')[0]+cost(change(x))+'</button>').join('')+'<div class="row label"><b>2 &nbsp; Fund one project</b><button class=muted style="padding:4px 8px" onclick="tree()">Tech tree</button></div><div class=grid>'+tracks.map((x,i)=>'<button aria-pressed="'+(p===i)+'" class="'+(p===i?'chosen':'')+'" onclick="selectMove(true,'+i+',this)"><small style="color:'+colors[i]+'">'+x+' · '+s.l[i]+'/5</small>'+project(s,i)+'</button>').join('')+'</div><div id=hosts></div><div id=sciencePreview></div><div id=pledge></div><div id=treaties>'+embassyPanel()+'</div><div id=forecast></div><button class=gold id=go onclick="advance()"></button>'
 }
 if(s.flow&&s.flow[2])$('#wire').innerHTML+=' <span class="muted">'+route(s.flow)+'</span>'
 if(bayCode){
  $('#brief').insertAdjacentHTML('afterbegin',familyDesk(t)+bayRecord())
  if(t===1)$('#wire').insertAdjacentHTML('afterbegin','<p>Bay 7 is included in the 2100 forecast. '+cost(bayEffect())+'</p>')
 }
 forecast();save();draw()
}
function selectMove(proj,i,btn){
 if(pastEarth)toggleHistory()
 if(proj)p=i;else {c=i;if(bid>=0&&vote(s,bid)!==c)bid=-1}
 document.querySelectorAll(proj?'.grid button':'.action').forEach(b=>{b.classList.toggle('chosen',b===btn);b.setAttribute('aria-pressed',b===btn)})
 forecast();tone(300+i*60);save()
}
function advance(force=false){
 if(pastEarth)toggleHistory()
 if(end(s)||c<0||p<0)return
 if(!force&&simulate(s,p,c,bid,host,focus,cargo).v.includes(0))return pop('Collapse imminent','<p>This plan will end your civilisation. Close this window to revise your vote.</p><button onclick="dlg.close();advance(true)">Accept collapse</button>')
 s=simulate(s,p,c,bid,host,focus,cargo);cargo=null;host=bid=p=c=-1;editionSound(s.log.at(-1));angle+=.24;render();window.scrollTo(0,0)
 if(end(s))celebrate()
 else if(!quick)report()
 else if(s.log.at(-1).found>=0)newsFlash(s.log.at(-1).found)
}
function achievements(){
 let [g,w,a,x]=s.l,[b,h,u,e]=s.v
 return [g===5&&b>=80,w===5&&h>=80,a===5&&u>=80,x===5&&e>=80,Math.min(...s.v)>=65]
}
const badges=['Garden Earth','Common wealth','Shared minds','Starfarers','Golden age']
function finish(){
 let lost=s.v.includes(0),awards=badges.filter((_,i)=>achievements()[i]),score=0
 if(!lost&&s.nations&&s.nations.every(r=>r[2]>=70))awards.push('United Earth')
 if(!lost&&s.nations&&s.nations.every(r=>r[1]>=180))awards.push('Shared prosperity')
 if(!lost&&known(s,8))awards.push("First contact")
 score=s.t*50+s.v.reduce((x,y)=>x+y)+100*(!lost?awards.length:0)
 if(!lost)records=[...new Set([...records,...awards])]
 showFinal(score,lost?[]:awards,lost)
}
function rewind(){let l=s.log.slice(0,-1),n=newGame(s.hard);for(let item of l){let i=tracks.findIndex((_,j)=>project(n,j)===item.build),k=event(n).slice(2).findIndex(x=>x.split('|')[0]===item.choice);n.envoy=item.ally??null;n=simulate(n,i,k,item.signed??-1,item.host??null,item.focus??null,item.flight??null)}cargo=s.log.at(-1)?.flight||null;focus=s.log.at(-1)?.focus??0;n.envoy=s.log.at(-1)?.ally??null;s=n;host=-1;render()}
function pop(title,html){dlg.className="";dlg.innerHTML='<div class=row><h2>'+title+'</h2><button onclick="dlg.close()">Close</button></div>'+html;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
function help(){pop('Your mandate','<p>Guide Earth from 2000 to 3000 in twenty 50-year turns. If any system reaches zero, civilisation falls.</p><p>Vote on the crisis, then fund one project. Green numbers add points and red numbers spend them. The forecast includes both choices and the cost of keeping society running.</p><p>Every odd project level permanently reduces pressure on its matching system by one, starting next turn. Below 25, a struggling system drains its neighbour. Values cap at 100.</p><p>Every third turn, a delegate can back your response. Their grant arrives immediately. Fund their sector in either of the next two turns to earn Unity and trust. You can also govern independently.</p><p>Choose a research field below the globe. Research runs alongside construction. Each partner host accelerates one field. Open Research for prerequisites and benefits.</p><p>Pick a host or keep the shared project. Specialist nations offer larger bonuses. Open Nations to see the next census and boycott risk.</p><p>Look for a launch window above Earth every third turn from 2050. Deliver cargo by docking or use autopilot. Open Chronicle to replay the illustrated scenes.</p><p>Victory requires all four systems above zero in 3000. Earn 50 points per turn, one per remaining system point and 100 per distinction. Two stars require 1,250, three 1,450, four 1,650 and five 1,850.</p><p>Open the tech tree for projects and victory goals. Drag Earth to explore. Your game saves in this browser.</p><p class=muted>This is speculative fiction. The numbers are game rules, not scientific predictions.</p>')}
function details(){
 let e=event(s)
 pop('50-year forecast','<p>Ongoing pressure '+cost(drain(s))+'</p><p>Base cost is '+(5+Math.floor(s.t/8)+(s.hard?1:0))+' per system. Projects offset this by up to three points.</p>'+s.v.map((x,i)=>x<25?'<p class=bad>'+names[i]+' below 25 costs '+names[(i+1)%4]+' another 3 points.</p>':'').join('')+'<hr><p>Response '+(c<0?'pending':cost(change(e[c+2])))+'</p><p>Project '+(p<0?'pending':cost(boosts[p]))+'</p><p>Council '+(cost(deal(s,p,c,bid).delta).includes('aria-label')?cost(deal(s,p,c,bid).delta):'No change')+'</p><p>Host and economy '+cost(benefits(s,p,host))+'</p><p>Research '+(discovery(s,focus,host).bonus.some(Boolean)?cost(discovery(s,focus,host).bonus):'No change')+'</p><p>Cargo '+(cargo?cost(freight(s,cargo).delta):'None')+'</p>'+ (stateOffer(s)?'<p>Diplomacy '+cost(stateOffer(s).delta)+'</p>':'')+'<p>Projected levels</p>'+simulate(s,p,c,bid,host,focus,cargo).v.map((x,i)=>'<p>'+icon(i)+' '+names[i]+' &nbsp; '+s.v[i]+' → '+x+'</p>').join(''))
}
function tree(){pop('Tech tree',tracks.map((x,i)=>'<div class=entry><div class=row><b>'+x+'</b>'+cost(boosts[i])+'</div><p>'+projects[i].map((a,k)=>k<s.l[i]?'<span class=good>✓ '+a+'</span>':a).join(' › ')+'</p><span class=muted>Levels 1, 3 and 5 reduce '+names[i].toLowerCase()+' costs. At level 5, funding repeats the immediate effect.</span></div>').join('')+'<h2>Distinctions</h2><p>Reach 3000 with the following goals. Each earns 100 extra points.</p>'+[...badges,'United Earth','Shared prosperity','First contact'].map((x,i)=>'<p>'+(records.includes(x)?'★ ':'◇ ')+x+' · '+(i===7?'Complete the Cosmos programme':i===6?'Every nation at 180+ output':i===5?'Every nation at 70+ relations':i===4?'Every system at 65+':tracks[i]+' level 5 and '+names[i]+' at 80+')+'</p>').join(''))}
function journal(){pop('Chronicle','<button onclick="gallery()">Explore animated scenes</button>'+(s.log.length?chart()+[...s.log].reverse().map(k=>'<div class=entry><small>'+k.year+'</small><h3>'+k.title+'</h3><button onclick="report('+((k.year-2050)/50)+',true)">Replay scene</button><p>'+k.choice+' · '+k.build+'</p>'+(k.found>=0?'<p><em>'+labs[k.found][0]+'</em> · '+labs[k.found][4]+'</p>':k.focus>=0?'<p class=muted>'+areas[k.focus]+' +'+k.gain+'</p>':'')+(k.note?'<p class=good>'+k.note+'</p>':'')+(k.nations?'<p>'+hostName(k.host)+' · '+billions(k.nations)+' · Output '+sumCol(k.nations,1)+'<br>'+route(k.flow)+'</p>':'')+k.v.map((x,i)=>icon(i)+' '+x).join(' &nbsp; ')+'</div>').join(''):'<p>Vera will file the first dispatch when you advance to 2050.</p>'))}
function settings(){pop('Game options','<p><button onclick="toggleScenes(this)">'+(quick?'Enable illustrated scenes':'Skip illustrated scenes')+'</button></p>'+audioSwitch()+'<h3>Start a new campaign</h3><p>This replaces your current timeline. Collected distinctions are kept.</p><div class=tools><button onclick="start(false)">Standard</button><button onclick="start(true)">Hard · lower reserves</button></div><hr><p><a href="https://honey-badger-labs.github.io/tg-signal-drift/">Signal Drift</a> &nbsp; <a href="https://honey-badger-labs.github.io/tg-the-last-editor/">The Last Editor</a></p>')}
function start(hard){if(original&&!confirm("Delete both timelines and start over?"))return;original=null;s=newGame(hard);cargo=null;focus=0;host=bid=c=p=-1;dlg.close();render();window.scrollTo(0,0)}
function pause(){spin=!spin;$('#rotate').textContent=spin?'II':'▶'}
$('nav').insertAdjacentHTML('afterbegin',audioSwitch());render();if(matchMedia('(prefers-reduced-motion: reduce)').matches)pause();requestAnimationFrame(animate)

function chart(){
 let history=[newGame(s.hard).v,...s.log.map(item=>item.v)]
 return '<svg style="width:100%;background:#08111c" viewBox="0 0 460 176" role="img" aria-label="History of your four systems"><path d="M10 112H450" stroke="#cf7369" stroke-dasharray="4 4"/>'+colors.map((color,i)=>'<polyline stroke="'+color+'" stroke-width="2.5" fill="none" points="'+history.map((v,k)=>(10+440*k/s.t)+','+(147-1.4*v[i])).join(' ')+'"/>').join('')+'<g fill="#bdd4ea" font-size="14"><text x="10" y="167">2000</text><text x="410" y="167">'+(2000+s.t*50)+'</text></g></svg><p class=muted>'+names.map((x,i)=>icon(i)+x).join(' ')+'</p>'
}
function seal(i){return '<span class="seal '+(bid===i||s.pact?.i===i?'active':'')+'" style="color:'+colors[i]+'">'+seats[i][0]+'</span>'}
function councilPanel(){
 let done=end(s),d=done?{}:deal(s,p,c,bid),active=s.pact?.i??bid
 let prompt=done?'Council record':s.pact?'Pledge due '+(2000+s.pact.due*50):bid>=0?'Offer selected':available(s)?'4 offers':'Council'
 let msg=done?summary():d.note|| (s.pact?'Fund '+tracks[active]+' by '+(2000+s.pact.due*50)+' to keep your word to '+seats[active]+'.':available(s)?'Hear the delegates before voting. Their support is optional.':'The delegates have filed their recommendations.')
 $('#delegates').innerHTML='<div class=row><div class=seals>'+seats.map((_,i)=>seal(i)).join('')+'</div><button onclick="chamber()">'+prompt+' · View</button></div><p>'+msg+'</p>'
 if(s.log.at(-1)?.verdict)$('#delegates').innerHTML+='<p class='+ (s.log.at(-1).verdict==='kept'?'good':'bad') +'>'+s.log.at(-1).note+'</p>'
 if(!done)$('#pledge').innerHTML=d.note||(s.pact?'Pledge to '+seats[active]+' · '+tracks[active]+' due '+(2000+s.pact.due*50):available(s)?'<button style="padding:5px 10px;font-size:14px" onclick="chamber()">Review Council offers</button>':'')
}
function summary(){
 let n=x=>s.log.filter(v=>v.verdict===x).length
 return n('kept')+' kept · '+n('broken')+' broken'+(s.pact?' · 1 open':'')
}
function speech(i,k){
 if(s.t===0)return ['“If we drain the river, what will the next generation drink?”','“An empty silo hurts the families least able to pay.”','“A smaller share for everyone is a rule we can defend.”','“Pump seawater only when we have power to spare. Today, we ration.”'][i]
 let gain=change(event(s)[2+k])[i]
 return ['“I speak for the ecosystems that cannot vote.”','“Our test is what a household can afford tomorrow.”','“People need a reason to stay at this table.”','“Without a working grid, none of our plans survive.”'][i]+' '+names[i]+' '+sign(gain)+' from this response.'
}
function chamber(){
 let done=end(s),open=available(s)
 pop('Council chamber','<small>'+summary()+'</small><p>'+(done?'Final standings':open?'Choose one sponsor or vote independently. Taking an offer selects their response. Changing that vote cancels the offer. The pledge starts after this turn. Break it and lose 12 Unity and 6 points from the sponsored system.':s.pact?'Your pledge to '+seats[s.pact.i]+' is due in '+(2000+s.pact.due*50)+'. Fund '+tracks[s.pact.i]+' to earn 5 Unity. Breaking it costs 12 Unity and 6 '+names[s.pact.i]+'.':'Advice only this turn. '+(s.t<15?'New offers in '+(2000+50*(s.t+3-s.t%3))+'.':'No further offers this campaign.'))+'</p>'+(bid>=0?'<button onclick="sponsor(-1)">Withdraw offer</button>':'')+seats.map((name,i)=>{
 let k=done?-1:vote(s,i),t=trustOf(s)[i]
 return '<div class=speaker><div class=row><b>'+seal(i)+' '+name+'</b><span class=muted>'+titles[i]+' · Trust '+sign(t)+'</span></div>'+(done?'':'<p>'+speech(i,k)+'</p><p><em>'+event(s)[2+k].split('|')[0]+'</em></p>'+(open?'<p>+'+(8+2*t)+' '+names[i]+' now. Fund '+tracks[i]+' in '+(2050+50*s.t)+' or '+(2100+50*s.t)+' for +5 Unity.</p><button class="'+(bid===i?'chosen':'')+'" onclick="sponsor('+i+')">'+(bid===i?'Selected':'Take '+name+'’s offer')+'</button>':''))+'</div>'
 }).join('')+'<button onclick="dlg.close()">Return to vote</button>')
}
function sponsor(i){bid=i;if(i>=0)c=vote(s,i);dlg.close();render();tone(520);$('#brief').scrollIntoView({block:'nearest'})}
function hostName(h){return h===-1?'Shared':nations[h][0]}
function nationalPanel(){
 let rows=ledger(s),done=end(s),next=done?s:simulate(s,p,c,bid,host,focus,cargo)
 let boycotts=rows.filter(r=>r[2]<30).length
 $('#census').innerHTML='<button onclick="summit()"><span>Population <b>'+billions(rows)+'</b></span><span>Output <b>'+sumCol(rows,1)+'</b></span><em>'+(boycotts?boycotts+' boycott'+(boycotts>1?'s':''):'Nations')+' ›</em></button>'
 if(done)return
 $('#hosts').innerHTML='<div class="row label"><b>3 &nbsp; Choose a host</b><button class=muted style="padding:4px 8px" onclick="summit()">Nations</button></div><div class=hostgrid>'+[-1,0,1,2,3].map(h=>'<button aria-pressed="'+(host===h)+'" class="'+(host===h?'chosen':'')+'" onclick="chooseHost('+h+')">'+hostName(h)+'<span style="color:'+(h<0?'#addbd6':nations[h][5])+'">'+(h<0?'Joint':tracks[h])+'</span></button>').join('')+'</div><div class="row regional"><span>'+billions(next.nations)+' · Output '+sumCol(next.nations,1)+'</span>'+cost(benefits(s,p,host))+'</div>'
 const threatened=next.nations.map((r,i)=>r[2]<30?nations[i][0]:'').filter(Boolean)
 if(threatened.length&&s.t<19)$('#hosts').innerHTML+='<p class="bad muted">Boycott next turn · '+threatened.join(', ')+'. Each costs 3 Unity unless chosen to host.</p>'
}
function chooseHost(h){
 if(pastEarth)toggleHistory()
 host=h
 if(dlg.open)dlg.close()
 if(h>=0){angle=nations[h][2]*pi/180;tilt=nations[h][3]*pi/225}
 if(s.flow&&s.flow[2])$('#wire').innerHTML+=' <span class="muted">'+route(s.flow)+'</span>'
 forecast();save();draw();tone(300+50*h)
}
function summit(){
 const rows=ledger(s),done=end(s),next=done?s:simulate(s,p,c,bid,host,focus,cargo)
 const top=rows.findIndex(r=>r[1]===Math.max(...rows.map(a=>a[1])))
 let notes=done?'Final census':(p<0||c<0?'Provisional forecast. Select a response and project for exact figures.':'Forecast for '+(2050+50*s.t)+'.')+' '+next.flow[2]+'M projected to move from '+nations[next.flow[0]][0]+' to '+nations[next.flow[1]][0]+'.'
 if(done&&s.flow)notes+='. '+route(s.flow)
 if(!s.nations&&s.t)notes+=' National records start with this update. The opening figures are a new baseline.'
 pop('Nations','<small>'+nations[top][0]+' leads in output</small><p>'+notes+'</p>'+nations.map(([name,city,,,about,col],i)=>{
 let [pop,g,r]=rows[i],future=ledger(next)[i],isHost=host===i
 let status=r<30?'Boycott':r>=70?'Ally':'Partner'
 return '<section class=country><div class=row><b style="color:'+col+'">'+name+' · '+city+'</b><small class="'+(r<30?'bad':'good')+'">'+status+'</small></div><p class=muted>'+about+'</p><div class=numbers>'+['People (M)','Output','Relations'].map((n,j)=>'<div>'+n+'<br><b>'+rows[i][j]+(done?'':' → '+future[j])+'</b></div>').join('')+'</div>'+(done?'':'<div class="row offer">'+cost(benefits(s,p,i))+'<button class="'+(isHost?'chosen':'')+'" onclick="chooseHost('+i+')">'+(isHost?'Selected':'Host here')+'</button></div>')+'</section>'
 }).join('')+(done?'':'<div class="row offer">'+cost(benefits(s,p,-1))+'<button onclick="chooseHost(-1)">Share project</button></div>')+'<details><summary>How the economy works</summary><p>Figures are fictional. The arrows show your current plan. Each offer shows the net effect if you pick that host.</p><p>A host earns 12 relations. Rivals lose 5, or 10 when their speciality goes elsewhere. A shared project adds 5 for all. Low Unity costs everyone 3 more.</p><p>Below 30 relations, a nation boycotts the next turn, costing 3 Unity unless selected. At 70 or more, it adds one extra point as host. Output of 150 adds two more.</p><p>Power, stability and contracts drive output. At 680 total output, Welfare gains 2. Above 8.5 billion people, the Biosphere loses 2. These effects start the following turn. Migration follows output per person and relations.</p></details>')
}

