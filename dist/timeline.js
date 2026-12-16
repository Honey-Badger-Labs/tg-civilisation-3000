let pastEarth=null,nightMode=false,yearTimer=null
function earthAt(state,t){
 const l=[0,0,0,0]
 for(let row of state.log.slice(0,t)){
  let i=projects.findIndex(list=>list.includes(row.build))
  if(i>=0)l[i]=Math.min(5,l[i]+1)
 }
 return t?{...state.log[t-1],l,t}:newGame(state.hard)
}
function climateText(world){
 let [bio,welfare,unity,power]=world.v
 return nightMode?(power<25?'Blackouts':power>=75&&welfare>=65?'Bright cities':'City lights'):(bio<25?'Dust belt':bio<50?'Drylands':bio<75?'Mixed forests':'Green Earth')
}
function nightView(){
 nightMode=!nightMode
 $('#lights').setAttribute('aria-pressed',nightMode)
 $('#lights').textContent=nightMode?'Day':'Night'
 $('#climate').textContent=climateText(pastEarth||s)
 draw()
}
function stopYears(){
 clearInterval(yearTimer);yearTimer=null
 $('#playYearsBtn').textContent='Play'
}
function resetTimeline(){
 stopYears();pastEarth=null
 $('#historyBtn').setAttribute('aria-expanded','false')
 $('#historyPanel').hidden=true
 $('#climate').textContent=climateText(s)
 $('#years').max=s.t
 $('#playYearsBtn').disabled=!s.t
}
function toggleHistory(){
 if(pastEarth){resetTimeline();draw();return}
 $('#historyPanel').hidden=false
 $('#historyBtn').setAttribute('aria-expanded','true')
 seekYear(s.t)
}
function seekYear(t,playing=false){
 if(!playing)stopYears()
 $('#fork').hidden=!!original||t>=s.t
 $('#fork').textContent='Replay from '+(2000+t*50)
 pastEarth=earthAt(s,t)
 $('#years').value=t
 $('#epoch').textContent='Earth · '+(2000+t*50)
 $('#climate').textContent=climateText(pastEarth)
 $('#memory').textContent=t?storyAt(s,t-1).headline+' · '+pastEarth.build:'The Vaal runs low. The first vote is still ahead.'
 $('#pastValues').innerHTML=pastEarth.v.map((v,i)=>'<span>'+icon(i)+names[i]+' '+v+'</span>').join('')
 draw()
}
function playYears(){
 if(yearTimer)return stopYears()
 if(+$('#years').value===s.t)seekYear(0)
 $('#playYearsBtn').textContent='Pause'
 yearTimer=setInterval(()=>{
  if(document.hidden||dlg.open)return
  let t=+$('#years').value+1
  seekYear(t,true)
  if(t>=s.t)stopYears()
 },1700)
}
function replayTo(state,t){
 let n=newGame(state.hard)
 for(const item of state.log.slice(0,t)){
  const i=tracks.findIndex((_,j)=>project(n,j)===item.build)
  const k=event(n).slice(2).findIndex(x=>x.split('|')[0]===item.choice)
  if(i<0||k<0)throw Error('Unrecognised decision')
  n.envoy=item.ally??null;n=simulate(n,i,k,item.signed??-1,item.host??null,item.focus??null,item.flight??null)
 }
 return n
}
function forkTime(){
 stopYears()
 const t=+$('#years').value
 if(original||t>=s.t)return
 let n
 try{n=replayTo(s,t)}catch{return pop('Replay unavailable','<p>This save uses an earlier set of choices. Your history is intact.</p>')}
 original={s,p,c,cargo,focus,host,bid,t}
 s=n;p=c=host=bid=-1;cargo=null;focus=0
 render();$('#brief').scrollIntoView({block:'start'})
}
function resolveTime(restore){
 if(!original||!confirm(restore?'Return to the original and discard your replay?':'Keep this timeline and discard the original?'))return
 if(restore)({s,p,c,cargo,focus,host,bid}=original)
 original=null;render();window.scrollTo(0,0)
}
function difference(i){
 if(!original||i<original.t||i>=original.s.t)return ''
 const a=original.s.log[i],b=s.log[i]
 return '<aside><small>Other Earth · '+a.year+'</small><p>'+a.choice+' · '+a.build+'</p><div class=twins>'+a.v.map((v,j)=>'<span>'+names[j]+'<br>'+v+' vs <b>'+b.v[j]+'</b> <em class="'+(b.v[j]<v?'bad':'good')+'">'+sign(b.v[j]-v)+'</em></span>').join('')+'</div><small>Original vs replay</small></aside>'
}
function compareTime(){
 $('#compare').innerHTML=original?'<div class=split><small>Split timeline · '+(2000+50*original.t)+'</small>'+(difference(s.t-1)||'<p>'+(s.t>original.s.t?'You’ve passed the end of the original timeline.':'Your original Earth is saved. Cast a vote to compare outcomes.')+'</p>')+'<button onclick="resolveTime(true)">Restore original</button> <button onclick="resolveTime(false)">Keep replay</button></div>':''
}
