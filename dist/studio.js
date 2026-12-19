// Archive artwork from tomorrow-gazette-archive, telegraph desk portraits.
// The host chooses all strings. No save fields or timers are required.
class GazetteStudio extends HTMLElement {
 connectedCallback(){
  if(this.shadowRoot)return
  const root=this.attachShadow({mode:'open'})
  root.innerHTML=`<style>
  :host{display:block;margin:10px 0 14px;color:#fff3d9;font:16px/1.38 system-ui;text-align:left}
  *{box-sizing:border-box}
  section{overflow:hidden;border-radius:16px;background:linear-gradient(120deg,#172e39,#11192b);border:1px solid #c6a56f88}
  .film{position:relative;background:#162332}
  img{display:block;width:100%;max-height:212px;object-fit:cover;object-position:50% 30%}
  small{font:600 11px monospace;letter-spacing:.09em;text-transform:uppercase;color:#ffd694}
  .bug{position:absolute;top:9px;left:9px;padding:6px 9px;background:#071522eb;border-radius:6px;color:white}
  .bug:before{content:"● ";color:#ff826d}
  .copy{padding:12px 15px 6px}
  p{margin:5px 0;font:normal 18px/1.36 Georgia,serif}
  footer{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:3px 12px 12px}
  button{font:600 14px system-ui;cursor:pointer;min-height:44px;color:#8ef1de;border:1px solid #72c6bf77;background:#0c1625;padding:8px 12px;border-radius:12px}
  button:focus-visible{outline:3px solid #ffdd93}
  .bars{display:flex;align-items:center;gap:3px;height:24px}
  i{width:3px;background:#ffc875;height:var(--h);border-radius:4px}
  @media(prefers-reduced-motion:no-preference){i{animation:meter .45s alternate 4;animation-delay:var(--d)}@keyframes meter{to{transform:scaleY(.25)}}}
  @media(max-width:540px){img{max-height:152px}p{font-size:17px}}
  </style><section><div class="film"><img alt=""><small class="bug">On air</small></div>
  <div class="copy" aria-live="polite" aria-atomic="true"><small></small><p></p></div>
  <footer><div class="bars" aria-hidden="true"></div><button type="button"></button></footer></section>`
  const el=q=>root.querySelector(q),img=el('img'),button=el('button')
  const data=this.episode(),lines=data.lines
  let turn=0
  img.onerror=()=>{img.hidden=true;img.style.display='none';el('.bug').style.position='static'}
  function show(){
   const [isDot,line]=lines[turn]
   img.style.display='block';img.hidden=false
   img.src=data.path+(isDot?'dot':'vera')+'.webp'
   img.alt=isDot?'D.O.T. at the studio microphone':'Vera Tomorrow at the studio microphone'
   el('.copy small').textContent=(isDot?'D.O.T.':'Vera Tomorrow')+' · '+data.label+' · '+(turn+1)+'/'+lines.length
   el('p').textContent=line
   el('.bars').innerHTML=[6,12,18,9,21,14,5,11].map((h,i)=>'<i style="--h:'+h+'px;--d:'+(-i*.09)+'s"></i>').join('')
   button.textContent=turn===lines.length-1?'↻ Replay':lines[turn+1][0]?'D.O.T. replies →':'Vera replies →'
  }
  button.onclick=()=>{turn=(turn+1)%lines.length;show();data.cue(lines[turn][0])}
  show()
 }
}

function familyBroadcast(year,history){
 const place=['wetland','solar roofs','repair yard','food forest','flats'][bayBoard[0]]
 const keepsake=['a heron feather','a square of blue glass','a brass washer','a seed in a paper twist','a little red door key'][bayBoard[0]]
 const first=['I drew the first bird that landed. It stood still for me.','We made toast after sunset. Dad said I was eating sunshine.','Mum let me tighten the last bolt. She checked it twice.','I planted a pip. I keep digging it up to see if it’s awake.','I have a window of my own. I can see the whole market.'][bayBoard[0]]
 const opening=[0,'Coming to you from the future… allegedly. D.O.T., why is there a lunch tin in the archive?']
 if(year===2058)return [opening,[1,'Plot 1, Bay 7. Beside the '+place+'. Contents include '+keepsake+' and one letter. No lunch.'],[0,'“'+first+'” Signed, Naledi Ndlovu. Age eight.']]
 const at=history[year/50-41]
 if(year===2100)return [
  [0,'Naledi Ndlovu again. She’s fifty now. “I took my daughter to plot 1 today. She wanted to know why we kept '+keepsake+'.”'],
  [1,['The clinic opened in the market. Naledi was first in line.','The growers sent seeds. Naledi signed for them.','The relay came online. Naledi saw it pass overhead.','The charter failed. Naledi kept the empty visitor’s chair.'][bayChair]],
  [0,'“I told her it was the first thing we owned here. She put it back in the tin and wrote her name under mine.”']]
 if(year===2450)return [
  [0,'A letter from Amara Ndlovu. “The tin has been in our family for 392 years. Today my daughter asked me to open it.”'],
  [1,'I checked the inventory. One letter, '+keepsake+', and a second envelope marked “For whoever decides what happens next”.'],
  [0,at.v[0]>=60?'“We took it outside. A kingfisher sat on the fence. My daughter asked if she could keep its colour.”':'“We played the last recording of the kingfisher at Bay 7. My daughter asked which button brings the bird back.”'],
  [1,'Your project was '+at.build+'. The biosphere stood at '+at.v[0]+' out of 100 when Amara wrote.'],
  [0,'Vera here. I was going to ask what you’d build next. I think she just did.']]
 return [[0,'The last delivery from Bay 7. A schoolchild called Lindi Ndlovu has sent the tin back to the studio.'],
 [1,'942 years in transit. I found '+keepsake+' and a note addressed to me.'],
 [0,'Go on, then. Read it.'],
 [1,at.v[1]>=60?'“Dear D.O.T., we’ve packed you lunch. We know you’ve been waiting.”':'“Dear D.O.T., we had to share lunch today. I saved you half.”'],
 [0,'D.O.T.?'],[1,'I’m updating the inventory. Please give me a minute.']]
}
customElements.define('gazette-studio',class extends GazetteStudio{
 episode(){
  const year=Number(this.dataset.year)
  return {label:String(year),path:'studio/',lines:familyBroadcast(year,s.log),cue:dot=>{tone(dot?880:392);tone(dot?660:494,.12)}}
 }
})
function familyDesk(turn){
 if(!bayCode)return ''
 const years=[2058,2100,2450,3000].filter((_,i)=>turn>=[0,2,9,20][i])
 const latest=years.pop()
 const live=[0,2,9,20].includes(turn)
 if(!live)years.push(latest)
 const content=(live?'<gazette-studio data-year="'+latest+'"></gazette-studio>':'')+years.reverse().map(y=>'<details><summary style="cursor:pointer;padding:10px">Studio archive · '+y+'</summary><gazette-studio data-year="'+y+'"></gazette-studio></details>').join('')
 return live?content:'<details><summary style="cursor:pointer;padding:10px">Vera &amp; D.O.T. · Family broadcasts</summary>'+content+'</details>'
}
