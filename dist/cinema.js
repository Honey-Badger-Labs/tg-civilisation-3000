let effects=0,quick=false,finalData
try{quick=localStorage.quickCiv==='1'}catch{}
const ranks=[[0,'Survivor'],[1250,'Established'],[1450,'Flourishing'],[1650,'Golden civilisation'],[1850,'Legendary']]
function showScene(title,html,style='cinema'){
 cancelAnimationFrame(effects)
 dlg.className=style
 dlg.innerHTML='<div class=row><small>'+title+'</small><button aria-label="Close" onclick="dlg.close()">✕</button></div>'+html
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
}
function deltas(i){
 const before=i?s.log[i-1].v:newGame(s.hard).v,k=s.log[i]
 return '<div class=impact>'+k.v.map((v,j)=>'<div>'+icon(j)+' '+names[j]+'<strong>'+before[j]+' → '+v+'</strong><b class="'+(v<before[j]?'bad':'good')+'">'+sign(v-before[j])+'</b></div>').join('')+'</div>'
}
function explanation(i){
 const k=s.log[i],a=i?s.log[i-1].v:newGame(s.hard).v
 let ds=k.v.map((x,j)=>x-a[j]),up=ds.indexOf(Math.max(...ds)),down=ds.indexOf(Math.min(...ds)),low=k.v.indexOf(Math.min(...k.v))
 return (ds[up]>0?names[up]+' gained '+ds[up]+'. ':'')+(ds[down]<0?names[down]+' lost '+(-ds[down])+'. ':'')+(k.v[low]<25&&k.v[low]>0?'At '+k.v[low]+', '+names[low]+' costs '+names[(low+1)%4]+' another 3 next turn.':'')
}
function report(i=s.t-1,replay=false){
 const k=s.log[i],scene=storyAt(s,i),lab=k.found>=0?labs[k.found]:null
 const art=scene.art
 const feature=i===0||i===4||i===9||i===14||i===19||k.found===8
 const credit=scene.headline===k.title?'Vera reports':'Vera reports · '+k.title
 let buttons=replay?'<div class=tools>'+(i?'<button onclick="report('+(i-1)+',true)">Previous</button>':'')+'<button onclick="journal()">Chronicle</button>'+(i+1<s.t?'<button onclick="report('+(i+1)+',true)">Next scene</button>':end(s)?'<button onclick="celebrate()">Finale</button>':'')+'</div>':(ready(s)?'<button class=gold onclick="flightMap()">Fly a cargo mission</button>':'')+'<button class="'+(ready(s)?'skip':'gold')+'" onclick="dlg.close()">Return to Council</button>'
 let extra=(k.sources?'<details><summary>Why the numbers changed</summary>'+k.sources.map((row,j)=>row.some(Boolean)?'<div class="row cause"><span>'+['Your vote','Project','Upkeep','Council','Host & economy','Research','Cargo','Diplomacy','Bay 7'][j]+'</span>'+cost(row)+'</div>':'').join('')+'<p class=muted>Each system stays between 0 and 100.</p></details>':'')+(k.note?'<p>'+k.note+'</p>':'')+(k.flight?'<p>'+ports[k.flight.port][0]+' delivered '+k.flight.units+' units '+cost(freight({orbit:s.log[i-1]?.orbit},k.flight).delta)+'</p>':'')
 let science=lab?'<aside><small>Breakthrough · '+lab[0]+'</small><p>'+lab[4]+' '+(i<18?'Council hearing in '+(k.year+50)+'.':'')+'</p></aside>':''
 showScene('Tomorrow Gazette · '+k.year,(bayCode&&[2100,2450].includes(k.year)?'<gazette-studio data-year="'+k.year+'"></gazette-studio>':feature?illustration(art):k.ally!=null?skyline(k.v,k.ally):'')+'<div class="pad story"><small>'+credit+'</small><h2>'+scene.headline+'</h2><p>'+scene.body+'</p>'+transmission(k)+science+'<div class=muted>'+k.choice+' · '+k.build+(k.host>=0?' in '+nations[k.host][1]:'')+'</div>'+deltas(i)+difference(i)+(Math.min(...k.v)<25&&Math.min(...k.v)>0&&i<19?'<p class=bad>'+explanation(i)+'</p>':'')+extra+(!feature?'<details class=photo ontoggle="if(this.open)this.scrollIntoView({block:\x27center\x27})"><summary>View illustration</summary>'+illustration(art)+'</details>':'')+'</div><div class=actions>'+buttons+'</div>')
}
function showFinal(score,awards,lost){
 let tier=lost?-1:ranks.reduce((a,r,i)=>score>=r[0]?i:a,0),title=lost?'Civilisation fell in '+(2000+50*s.t):ranks[tier][1]
 let key='civ5best'+Number(s.hard)+(bayCode?'.bay.'+bayCode:''),best=0
 try{best=Number(localStorage[key]||0);if(!lost&&score>best)localStorage[key]=score}catch{}
 let low=s.v.indexOf(Math.min(...s.v)),high=s.v.indexOf(Math.max(...s.v)),total=s.v.reduce((x,y)=>x+y)
 let recap=lost?names[low]+' reached zero. '+explanation(s.t-1)+'Rewind and protect '+names[low]+' first.':'You carried humanity through 1,000 years. '+names[high]+' led at '+s.v[high]+'. '+(s.v[low]===s.v[high]?'All four systems finished level.':names[low]+' finished at '+s.v[low]+'.')+contactEnding(s)+leagueEnd(s)
 const next=lost?'A campaign victory requires all four systems above zero in 3000.':tier===4?'Highest rank achieved.':(ranks[tier+1][0]-score)+' more points for '+ranks[tier+1][1]+' ('+ranks[tier+1][0]+').'
 let history=lost?'':(best?score>best?'New best · +'+(score-best):'Personal best · '+best:'First recorded victory')+' · '+(s.hard?'Hard':'Standard')
 let highlight=s.log.reduce((a,b)=>{let change=x=>{let i=(x.year-2050)/50;return x.v.reduce((n,v,j)=>n+v-(i?s.log[i-1].v:newGame(s.hard).v)[j],0)};return change(b)>change(a)?b:a})
 const hi=(highlight.year-2050)/50
 let legacy=lost?'': '<p>'+riverEcho(s)+'</p><p class=muted>Best combined change · '+highlight.year+' · '+storyAt(s,hi).headline+'</p>'
 let marks=awards.map(a=>'<span>✦ '+a+'</span>').join('')
 let message=lost?'The broadcast ends':tier>=3?'A millennium to remember':tier===2?'Humanity flourishes':'You made it to 3000'
 const body='<div class="pad outcome"><small>'+message+'</small><h2>'+title+'</h2>'+(lost?'':'<div class=rating aria-label="'+(tier+1)+' out of 5 stars">'+Array.from({length:5},(_,j)=>'<span style="animation-delay:'+(.15+j*.17)+'s">'+(j<=tier?'★':'☆')+'</span>').join('')+'</div>')+'<strong class=score>'+score+' points</strong><div class=muted>'+history+'</div><p>'+next+'</p><div class=scoreline>'+s.t*50+' years + '+total+' system points + '+(lost?0:100*awards.length)+' distinction points</div><div class=medals>'+marks+'</div><p>'+recap+'</p>'+legacy
 finalData={body,lost,tier,title}
 $('#brief').innerHTML=illustration(lost?'life2':'win')+body+'<button class=gold onclick="celebrate()">Replay finale</button><div class=tools><button onclick="report(0,true)">Your story</button><button onclick="journal()">Chronicle</button><button onclick="tree()">Distinctions</button>'+(lost?'<button onclick="rewind()">Rewind 50 years</button>':'')+'<button onclick="settings()">New campaign</button></div></div>'
}
function celebrate(){
 const {body,lost,tier}=finalData
 showScene('Final edition · '+(2000+s.t*50),'<div class=stage>'+illustration(lost?'life2':'win')+'<canvas id=sparks></canvas></div>'+(bayCode&&!lost?'<gazette-studio data-year="3000"></gazette-studio>':'')+body+'<button class=gold onclick="report('+(s.t-1)+',true)">See your final decision</button><button class=skip onclick="dlg.close()">View results</button></div>','cinema finale')
 if(lost){tone(196);tone(130,.4);return}
 ;[262,330,392,523,659,784,1047].slice(0,4+Math.min(tier,3)).forEach((f,i)=>tone(f,i*.16))
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const canvas=$('#sparks'),g=canvas.getContext('2d');canvas.width=960;canvas.height=540
 let start=performance.now(),parts=[],count=0
 function sparkle(now){
 if(!dlg.open||!canvas.isConnected||now-start>6500)return
 g.clearRect(0,0,960,540)
 if(count<4+tier*3&&now-start>count*295){
 let x=70+Math.random()*820,y=45+Math.random()*170,col=['#fff5bd','#ffb556','#90fff5','#ff96ac'][count++%4]
 for(let i=0;i<72;i++){let a=i*Math.PI/36,v=45+Math.random()*140;parts.push({x,y,u:v*Math.cos(a),v:v*Math.sin(a),col,t:now})}
 }
 for(let p of parts){
 let t=(now-p.t)/1000;if(t>1.45)continue
 g.fillStyle=p.col;g.globalAlpha=1-t/1.45;g.fillRect(p.x+p.u*t,p.y+p.v*t+78*t*t,3,4)
 }
 effects=requestAnimationFrame(sparkle)
 }
 effects=requestAnimationFrame(sparkle)
}
function toggleScenes(btn){quick=!quick;try{localStorage.quickCiv=quick?'1':'0'}catch{}btn.textContent=quick?'Enable illustrated scenes':'Skip illustrated scenes'}
