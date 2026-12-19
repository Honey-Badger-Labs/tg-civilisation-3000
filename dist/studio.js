// Archive artwork from tomorrow-gazette-archive, telegraph desk portraits.
// A broadcast owns its playback only while visible. Keep manual reading available.
class GazetteStudio extends HTMLElement {
 static active=null
 disconnectedCallback(){this.stop?.();this.cleanup?.()}
 connectedCallback(){
  if(this.shadowRoot){this.listen();return}
  const root=this.attachShadow({mode:'open'})
  root.innerHTML=`<style>
  :host{display:block;margin:10px 0 14px;color:#fff3d9;font:16px/1.38 system-ui;text-align:left}
  *{box-sizing:border-box}
  section{overflow:hidden;border-radius:16px;background:linear-gradient(120deg,#172e39,#11192b);border:1px solid #c6a56f88}
  .film{position:relative;background:#162332;overflow:hidden}
  img{display:block;width:100%;max-height:215px;object-fit:cover;object-position:50% 30%}
  small{font:600 11px monospace;letter-spacing:.09em;text-transform:uppercase;color:#ffd694}
  .bug{position:absolute;top:8px;left:8px;padding:5px 7px;background:#071522eb;border-radius:6px;color:white}
  .bug:before{content:"● ";color:#ff826d}
  .copy{padding:12px 14px 6px}
  p{margin:5px 0;font:normal 18px/1.36 Georgia,serif}
  footer{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:4px 12px 12px;flex-wrap:wrap}
  button{font:600 14px system-ui;cursor:pointer;min-height:44px;color:#8ef1de;border:1px solid #72c6bf77;background:#0c1625;padding:8px 11px;border-radius:12px}
  button:focus-visible{outline:3px solid #ffdd93}
  button[hidden]{display:none}
  #next{background:#fed695;color:#152435;flex:1}
  #listen[aria-pressed=true]{background:#9defd9;color:#162436}
  #status{font:13px/1.4 system-ui;color:#bad2dc;flex-basis:100%}
  #status:empty{display:none}
  .cut{position:absolute;bottom:8px;right:9px;width:22%;max-width:94px;aspect-ratio:1;border:2px solid #efd4a5;border-radius:50%;box-shadow:0 2px 12px #0009;overflow:hidden;background:#11212f}
  .cut img,.cut svg{position:absolute;inset:0;width:100%;height:100%}
  .cut svg{display:none}
  .cut.robot svg{display:block}
  .strip{height:3px;background:#ffffff24}
  .strip div{height:100%;background:#6de6cd}
  @media(prefers-reduced-motion:no-preference){
   .cut.robot path{transform-origin:240px 212px;animation:blink 4.1s 2 ease-in-out}
   .cut.robot circle{animation:beam 2s 4 ease-in-out}
   @keyframes blink{0%,26%,34%,100%{transform:scaleY(0)}30%{transform:scaleY(1)}}
   @keyframes beam{50%{opacity:.16}}
   .strip div{transition:width .3s}
  }
  @media(max-width:540px){img{max-height:150px}p{font-size:17px}button{font-size:13px;padding:7px 9px}}
  </style><section><div class="film"><img alt=""><small class="bug">On air</small>
  <div class="cut" aria-hidden="true"><img alt=""><svg viewBox="0 0 480 480" fill="none"><path d="M147 224 Q230 199 333 224 C325 316 162 316 147 224" fill="#496174" stroke="#161e2d" stroke-width="5" style="transform:scaleY(0)"/><circle cx="241" cy="58" r="15" fill="#fff8b9"/></svg></div>
  </div><div class="strip"><div></div></div>
  <div class="copy" aria-live="polite" aria-atomic="true"><small></small><p></p></div>
  <footer><button id="next" type="button"></button><button type="button" id="listen" aria-pressed="false">▶ Listen</button><button type="button" id="ask" hidden>Ask D.O.T.</button><span id="status" role="status"></span></footer></section>`
  const el=q=>root.querySelector(q),img=el('img'),button=el('#next'),cut=el('.cut'),listener=el('.cut img')
  const data=this.episode(),lines=data.lines,listen=el('#listen'),status=el('#status'),ask=el('#ask')
  let turn=0,aside=null,utterance=null,timer,voiceList=[]
  const current=()=>aside||lines[turn]
  img.onerror=()=>{img.hidden=true;img.style.display='none';el('.bug').style.position='static';cut.hidden=true}
  listener.onerror=()=>{cut.hidden=true}
  function show(){
   const [dot,line]=current()
   img.style.display='block';img.hidden=false;cut.hidden=false;el('.bug').style.position=''
   img.src=data.path+(dot?'dot':'vera')+'.webp'
   img.alt=dot?'D.O.T. at the studio microphone':'Vera Tomorrow at the studio microphone'
   listener.src=data.path+(dot?'vera':'dot')+'-close.webp'
   cut.classList.toggle('robot',!dot)
   el('.copy small').textContent=(dot?'D.O.T.':'Vera Tomorrow')+' · '+data.label+' · '+(aside?'Forecast':(turn+1)+'/'+lines.length)
   el('p').textContent=line
   el('.strip div').style.width=(turn+1)*100/lines.length+'%'
   button.textContent=aside?'Back to studio':turn===lines.length-1?'↻ Replay':lines[turn+1][0]?'D.O.T. replies →':'Vera replies →'
   ask.hidden=!data.advice||!!aside
  }
  const stop=(msg='')=>{
   if(GazetteStudio.active===this)GazetteStudio.active=null
   clearTimeout(timer)
   if(utterance){utterance.onend=utterance.onerror=null;utterance=null;window.speechSynthesis.cancel()}
   listen.textContent='▶ Listen';listen.setAttribute('aria-pressed','false')
   status.textContent=msg
  }
  this.stop=stop
  const play=()=>{
   const [dot,line]=current()
   const fallback=()=>stop('No local English voice available. Use the gold button to read along.')
   try{
    const synth=window.speechSynthesis
    if(!synth||!window.SpeechSynthesisUtterance)return fallback()
    voiceList=synth.getVoices().filter(v=>v.localService&&/^en([-_]|$)/i.test(v.lang))
    if(!voiceList.length)return fallback()
    const u=new SpeechSynthesisUtterance(line.replaceAll('D.O.T.','Dot').replaceAll(' · ','. ').replace(/−/g,' minus '))
    u.voice=voiceList[dot&&voiceList.length>1?1:0];u.lang=u.voice.lang
    u.rate=dot?1.02:.94;u.pitch=dot?1.16:1
    u.onerror=()=>{if(utterance===u)fallback()}
    u.onend=()=>{
     if(utterance!==u)return
     clearTimeout(timer);utterance=null
     if(aside||turn===lines.length-1)return stop()
     timer=setTimeout(()=>{turn++;show();play()},340)
    }
    utterance=u
    timer=setTimeout(()=>stop('Playback paused. Tap Listen to try again.'),45000)
    synth.speak(u)
   }catch{fallback()}
  }
  listen.onclick=()=>{
   if(GazetteStudio.active===this)return stop()
   GazetteStudio.active?.stop()
   GazetteStudio.active=this
   listen.textContent='■ Stop';listen.setAttribute('aria-pressed','true')
   status.textContent='Device narration · Local English voices'
   play()
  }
  button.onclick=()=>{stop();if(aside)aside=null;else turn=(turn+1)%lines.length;show();data.cue(current()[0])}
  ask.onclick=()=>{stop();aside=[1,data.advice()];show();data.cue(true);button.focus({preventScroll:true})}
  const hide=()=>{if(document.hidden)stop()}
  const close=()=>stop()
  this.listen=()=>{
   const dialog=this.closest('dialog'),details=this.closest('details')
   document.addEventListener('visibilitychange',hide)
   dialog?.addEventListener('close',close)
   details?.addEventListener('toggle',close)
   this.cleanup=()=>{document.removeEventListener('visibilitychange',hide);dialog?.removeEventListener('close',close);details?.removeEventListener('toggle',close)}
  }
  this.listen()
  try{window.speechSynthesis?.getVoices()}catch{}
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
  function advice(){
   if(year===2058)return 'Plot 1 holds the '+['wetland','solar roofs','repair yard','food forest','flats'][bayBoard[0]]+'. '+['Water','Power','Jobs'][bayNeed]+' set your score of '+bayStars+' out of five stars. Look for the city’s contribution in 2100.'
   if(year===2100)return 'Bay 7’s contribution before limits. '+bayEffect().map((v,i)=>names[i]+' '+sign(v)).join(', ')+'. That includes the city, the newspaper and the vote on Mars.'
   const entry=s.log[year/50-41],low=Math.min(...entry.v)
   return 'From the archive, '+year+'. You chose “'+entry.choice+'” and funded '+entry.build+'. Your weakest system was '+names[entry.v.indexOf(low)]+' at '+low+' out of 100.'
  }
  return {advice,label:String(year),path:'studio/',lines:familyBroadcast(year,s.log),cue:dot=>{tone(dot?880:392);tone(dot?660:494,.12)}}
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
