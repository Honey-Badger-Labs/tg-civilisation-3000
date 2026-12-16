function discoveryCount(){return labs.filter((_,i)=>known(s,i)).length}
function researchEta(f){
 let turns=Math.ceil(remainder(s,f)/(2+Number(host===[3,2,0][f])))
 return 2000+50*(s.t+turns)
}
function labPanel(){
 const done=end(s),last=s.log.at(-1),state=researchState(s)
 let head='<div class=row><small>Age of Discovery</small><button onclick="openLab()">Research · '+discoveryCount()+'/9</button></div>'
 if(done){$('#lab').innerHTML=head+'<p>'+discoveryCount()+' discoveries recorded in the Chronicle.</p>';return}
 let cards=areas.map((name,f)=>{
 let i=topic(s,f),locked=!unlocked(s,i)
 return '<button class="'+(f===focus?'chosen':'')+'" style="--tint:'+accents[f]+'" aria-pressed="'+(focus===f)+'" onclick="pickFocus('+f+')"><b>'+name+'</b><span>'+ (i===-1?'Complete':locked?'Locked':state.points[i]+' / '+labs[i][1])+'</span><i style="width:'+(i<0?100:100*state.points[i]/labs[i][1])+'%"></i></button>'
 }).join('')
 let i=topic(s,focus),rd=discovery(s,focus,host)
 let desc=i<0?'All programmes complete':labs[i][0]+' · '+(researchEta(focus)>3000?'Beyond 3000':'Est. '+researchEta(focus))
 $('#lab').innerHTML=head+'<div class=programs>'+cards+'</div><p>'+desc+'</p>'
 $('#sciencePreview').innerHTML='<button onclick="openLab()">'+desc+' ›</button>'+(rd.found>=0?'<div class=good>Breakthrough this turn '+cost(labs[rd.found][3])+'</div>':'')
 if(last?.found>=0)$('#lab').innerHTML+='<p class=good>'+labs[last.found][4]+'</p>'
 if(hearing(s)>=0)$('#lab').innerHTML+='<p><em>Hearing · '+labs[hearing(s)][0]+'</em></p>'
}
function pickFocus(f){
 if(!unlocked(s,topic(s,f))){openLab(f);return}
 focus=f;if(dlg.open)dlg.close();forecast();save();tone([330,415,494][f])
}
function openLab(first=focus){
 const state=researchState(s),done=end(s),order=[...new Set([first,...areas.map((_,i)=>i)])].filter(i=>i>=0)
 let rows=order.map(f=>{
 let i=topic(s,f),partner=nations[[3,2,0][f]][0]
 return '<section class=research><div class=row><b style="color:'+accents[f]+'">'+areas[f]+' · '+partner+'</b>'+(!done&&unlocked(s,i)?'<button onclick="pickFocus('+f+')">'+(f===focus?'Selected':'Prioritise')+'</button>':'')+'</div>'+labs.map(([name,total,req,award,news],j)=>{
 if(Math.floor(j/3)!==f)return ''
 let missing=req.filter(k=>!known(s,k)),file=s.log.find(e=>e.found===j),next=state.queue.find(q=>q.id===j)
 return '<div class=milestone><div class=row><strong>'+name+'</strong><span class=muted>'+(file?'✓ '+file.year:state.points[j]+'/'+total)+'</span></div><div>'+cost(award)+(j%3===1?' · +1 '+names[[3,1,2][f]]+' each later turn':'')+'</div><p class=muted>'+(file?news:missing.length?'Requires '+missing.map(k=>labs[k][0]).join(' and '):done?'Incomplete':researchEta(f)>3000?'Too late this campaign':'Projected '+researchEta(f))+'</p>'+(next?'<em>Hearing in '+(2000+next.due*50)+'</em>':'')+'</div>'
 }).join('')+'</section>'
 }).join('')
 pop('Research programmes','<p>Fund one field per turn. Gain 2 points, or 3 if its partner nation hosts your project. You keep all progress when you switch. Dates assume the same host and focus.</p><p class=muted>Each discovery earns a one-time bonus. A new Council dilemma follows two turns after the research vote, if the campaign is still running. Completed or blocked fields switch to the first available programme.</p>'+rows+'<button onclick="dlg.close()">Back to Earth</button>')
 dlg.scrollTop=0
}
function newsFlash(id){
 const f=Math.floor(id/3),lab=labs[id],year=2000+50*s.t
 let waves=Array.from({length:76},(_,k)=>{
 const height=8+Math.abs(Math.cos(k*.24+id)*Math.sin(k*.91))*72
 return '<path d="M'+(6+k*5)+' '+(50-height/2)+'v'+height+'"/>'
 }).join('')
 pop('Breakthrough','<small>Tomorrow Gazette · '+year+'</small><svg class=signal viewBox="0 0 390 100" stroke="'+accents[f]+'" stroke-width="2">'+waves+'</svg><h2>'+lab[0]+'</h2><p>'+lab[4]+'</p>'+cost(lab[3])+(s.t<19?'<p>Vera has scheduled a follow-up for '+(year+50)+'. The Council will hear the consequences then.</p>':'<p>The Chronicle records your discovery.</p>')+'<button class=gold onclick="dlg.close()">Continue</button>')
 dlg.scrollTop=0
}
