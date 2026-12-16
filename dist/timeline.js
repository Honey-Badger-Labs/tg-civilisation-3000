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
