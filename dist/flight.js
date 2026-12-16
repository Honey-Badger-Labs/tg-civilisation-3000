const ports=[
 ['Luna','Ice harvest','space1',0,'Water from polar ice supplies dry river valleys.'],
 ['Mars','Greenhouse exchange','space2',1,'Martian growers share their closed-loop farming systems.'],
 ['Ceres','Mineral convoy','earth3',3,'Asteroid minerals expand battery storage on Earth.']]
function orbit(s){return s.orbit||{loads:[0,0,0],free:false}}
function ready(s){return !end(s)&&s.t%3===1}
function access(s,i){return i===0||s.l[3]>=(i===1?2:3)||orbit(s).loads[i-1]>=3}
function freight(s,mission){
 let delta=[0,0,0,0],{loads,free}=orbit(s)
 loads=loads.slice()
 if(mission){
 const {port,units}=mission
 loads[port]+=units
 delta[ports[port][3]]+=units*2
 if(port===1&&free)delta[2]+=2
 }
 return {delta,loads,free}
}
let cargo=null,frame=0,routeId=0,progress=0,launching=false
function orbitButton(){
 let caption=ready(s)?cargo?ports[cargo.port][0]+' · '+cargo.units+' cargo':'Launch window':'Solar system'
 $('#orbits').innerHTML='<button onclick="flightMap()">'+caption+'</button>'
}
function flightMap(i=routeId){
 routeId=i;cancelAnimationFrame(frame);launching=false
 let q=orbit(s),open=ready(s)&&!cargo,port=ports[i],can=access(s,i)
 let map='<div class=system><svg viewBox="0 0 460 180"><g stroke="#6683a1" opacity=".6" fill="none"><ellipse cx="20" cy="90" rx="139" ry="55"/><ellipse cx="20" cy="90" rx="270" ry="73"/><ellipse cx="20" cy="90" rx="416" ry="85" stroke-dasharray="2 6"/></g><circle cx="0" cy="90" r="41" fill="#ffd493"/><circle cx="135" cy="59" r="16" fill="#4cb4de"/><text x="110" y="33">Earth</text></svg>'+ports.map(([label],j)=>'<button class="planet p'+j+(i===j?' lit':'')+'" onclick="flightMap('+j+')">'+label+'</button>').join('')+'</div>'
 let next=Array.from({length:20},(_,j)=>j).find(j=>j>s.t&&j%3===1)
 let status=cargo?'Manifest locked · '+ports[cargo.port][0]+' · '+cargo.units+' units '+cost(freight(s,cargo).delta):open?'One flight available. Choose a destination.':end(s)||next===undefined?'Launch season closed.':'Next launch window · '+(2000+50*next)
 let html='<small>Trade routes · schematic</small>'+map+'<p>'+status+'</p><h3>'+port[0]+' · '+port[1]+'</h3><p>'+port[4]+'</p><p class=muted>'+q.loads[i]+' units traded · '+(i===1&&q.free?'Independent republic':q.loads[i]>=3?'Established trade route':'Exploration')+'</p>'
 if(!can)html+='<p>Requires Space level '+(i+1)+' or 3 units traded with '+ports[i-1][0]+'.</p>'
 else if(open)html+='<p>Tap <b>Dock</b> inside the gold band for 3 units. Outside it you deliver 1. Autopilot guarantees 2. Each adds 2 '+names[port[3]]+' next turn.</p><div class=runway><i id=ship></i></div><div class=tools><button id=dock onclick="dock(false)">Start approach</button><button onclick="dock(true)">Autopilot</button></div>'
 else if(cargo)html+='<button class=gold onclick="dlg.close()">Return to Earth</button>'
 showScene('Solar system',html,'mapview')
}
function dock(auto){
 if(!ready(s)||cargo||!access(s,routeId))return
 if(!auto&&!launching){
 launching=true;$('#dock').textContent='Dock';let start=performance.now()
 function fly(now){if(!dlg.open||!$('#ship'))return;progress=50-49*Math.cos((now-start)/580);$('#ship').style.left=progress+'%';frame=requestAnimationFrame(fly)}
 frame=requestAnimationFrame(fly);return
 }
 cancelAnimationFrame(frame);cargo={port:routeId,units:auto?2:Math.abs(progress-65)<=11?3:1}
 save();forecast();tone(550);tone(825,.16)
 showScene('Docking complete','<div class=pad><small>'+ports[routeId][0]+' · '+cargo.units+' units secured</small><h2>'+ports[routeId][1]+'</h2><p>'+ports[routeId][4]+'</p><p>Applies on advance '+cost(freight(s,cargo).delta)+'</p><button class=gold onclick="dlg.close()">Return to Earth</button></div>','cinema')
}
