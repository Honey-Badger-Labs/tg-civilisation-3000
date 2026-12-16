const plates={
 earth0:['Vaal wetlands','Cranes cross the river above the restored wetlands.'],
 earth1:['Port of tomorrow','The last shift walks home beneath the harbour cranes.'],
 earth2:['A city at sea','Water taxis weave between floating gardens.'],
 earth3:['The Karoo sun','A ring of plasma burns inside the new power station.'],
 life0:['Low water','A distant factory runs beside a dry riverbed.'],
 life1:['Jacaranda season','Families gather beneath the purple canopy.'],
 life2:['After the grid','Rain falls through the roof of the abandoned conservatory.'],
 life3:['The great return','Whales pass above the coral nursery.'],
 space0:['A mind of its own','A machine listens to the rain on the glass.'],
 space1:['The quiet side','Lunar telescopes turn their ears to the stars.'],
 space2:['Red dawn','The first light of morning reaches the Martian greenhouses.'],
 space3:['First contact','A signal moves across the ice beneath the aurora.'],
 win:['Midnight in Johannesburg','A thousand years of decisions bring us home.']
}
function gallery(i=0){
 const ids=Object.keys(plates),n=ids.length,id=ids[(i+n)%n],j=ids.indexOf(id)
 showScene('Gazette picture desk · '+(j+1)+' / '+n,illustration(id)+'<div class=pad><h2>'+plates[id][0]+'</h2><p>'+plates[id][1]+'</p><div class=tools><button onclick="gallery('+(j-1)+')">Previous</button><button onclick="journal()">Chronicle</button><button class=next onclick="gallery('+(j+1)+')">Next</button></div></div>')
}
const reducedScenes=matchMedia('(prefers-reduced-motion: reduce)')
let motionOn=!reducedScenes.matches
try{motionOn=motionOn&&localStorage.civMotion!=='off'}catch{}
function setMotion(on){
 motionOn=on
 document.querySelectorAll('tg-scene').forEach(el=>el.sync())
}
reducedScenes.addEventListener?.('change',e=>{if(e.matches)setMotion(false)})
customElements.define('tg-scene',class extends HTMLElement{
 connectedCallback(){
  const id=this.dataset.scene
  this.insertAdjacentHTML('beforeend','<canvas aria-hidden="true" width="900" height="500"></canvas><button class=motion type=button></button>')
  const img=this.querySelector('img'),button=this.querySelector('button')
  if(!img)return
  const fine=new Image()
  fine.onload=()=>{if(this.isConnected){img.hidden=false;img.src=fine.src}}
  const requestFine=()=>{fine.src='art/'+(id==='win'?'win6':id)+'.webp'}
  const fold=this.closest('details')
  if(fold&&!fold.open)fold.addEventListener('toggle',requestFine,{once:true})
  else requestFine()
  this.g=this.querySelector('canvas').getContext('2d')
  this.time=0
  button.onclick=()=>{
   setMotion(!motionOn)
   try{localStorage.civMotion=motionOn?'on':'off'}catch{}
  }
  this.observer=new IntersectionObserver(entries=>{this.visible=entries[0].isIntersecting;this.sync()})
  this.observer.observe(this)
  this.sync()
 }
 disconnectedCallback(){this.observer?.disconnect();cancelAnimationFrame(this.frame)}
 sync(){
  cancelAnimationFrame(this.frame)
  const b=this.querySelector('button')
  b.innerHTML=motionOn?'<span class=bars></span>':'<span class=triangle></span>'
  b.title=motionOn?'Pause scene':'Animate scene'
  b.setAttribute('aria-label',b.title)
  if(!this.visible||!motionOn||!this.isConnected)return
  let prior=0
  const draw=now=>{
   if(now-prior>=33){
    this.time+=Math.min(65,now-prior)/1000
    prior=now
    paintScene(this.g,this.dataset.scene,this.time)
   }
   this.frame=requestAnimationFrame(draw)
  }
  this.frame=requestAnimationFrame(draw)
 }
})
function paintScene(g,id,t){
 const {sin,cos,PI}=Math,tau=2*PI
 g.clearRect(0,0,900,500)
 const dot=(x,y,r,col,a=1)=>{
  g.globalAlpha=a;g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,tau);g.fill()
 }
 const line=(x,y,u,v,w,col,a)=>{
  g.globalAlpha=a;g.beginPath();g.strokeStyle=col;g.lineWidth=w;g.moveTo(x,y);g.lineTo(u,v);g.stroke()
 }
 const glow=(x,y,r,c,a)=>{
  let f=g.createRadialGradient(x,y,0,x,y,r);f.addColorStop(0,c);f.addColorStop(1,'transparent')
  g.globalCompositeOperation='lighter';dot(x,y,r,f,a);g.globalCompositeOperation='source-over'
 }
 const sparks=(n,speed,col)=>{
  for(let i=0;i<n;i++){
   let p=(t*(1+i%5*.08)*speed+i*17.31)%1
   let x=(i*173+40*sin(p*5+i)+950)%900
   dot(x,500-p*500,1+i%3,col,.75*sin(PI*p))
  }
 }
 if(['earth0','life1','win'].includes(id)){
  const flower=id!=='earth0'
  for(let i=0;i<32;i++){
   let p=(t*(.061+.009*(i%6))+i*.318)%1
   let x=(i*127+220*p+38*sin(9*p+i))%1000-50,y=550*p-30+12*sin(i+p*14)
   g.save();g.translate(x,y);g.rotate(i+p*8);g.fillStyle=flower?['#b078ed','#ffb8e9','#e2baff'][i%3]:'#ffbe52'
   g.globalAlpha=.85*sin(PI*p);g.beginPath();g.ellipse(0,0,4+i%7,2+4*Math.abs(cos(16*p+i)),0,0,tau);g.fill();g.restore()
  }
  if(!flower)for(let i=0;i<6;i++){
   let x=(t*48+1100-i*23)%1100-100,y=140+i*7+12*sin(x*.012),h=6*sin(7*t+i)
   line(x-8,y-h,x,y,2,'#341e14',.83);line(x,y,x+8,y-h,2,'#341e14',.83)
  }
 }
 if(id==='earth1'||id==='earth2'){
  let sea=id==='earth2'
  for(let i=0;i<100;i++){
   let x=(i*159.6+14*t)%900,y=sea?160+(i*77)%340:228+(i*47)%220
   if(sea?x<540+.6*(500-y):x>205)continue
   line(x,y,x+3+i%15,y-1,1.8,'#fff7bb',.38+.36*sin(t*4+i))
  }
  if(sea){
   let x=570+(t*42)%525,y=509-.56*(x-570)
   for(let i=1;i<30;i++)for(let sign of [-1,1])dot(x-i*2,y+i*(1.1+sign*.31)+sin(t*6+i),2,'#edffff',.7-i*.022)
   line(x-10,y+6,x+6,y-3,6,'white',.95);line(x-5,y+3,x+2,y,3,'#123253',1)
  }else{
   sparks(46,.15,'#ffbd4f')
   for(let x of [114,236,312])glow(x,179,13,'#ff7532',.52+.46*sin(t*4+x))
  }
 }
 if(id==='earth3'){
  for(let i=0;i<4;i++){
   let a=t*1.9+i*1.57
   for(let j=0;j<27;j++)dot(446+295*cos(a-j*.018),223+99*sin(a-j*.018),3,'#baffff',.85-j*.031)
   glow(446+295*cos(a),223+99*sin(a),36,'#438cff',.94)
  }
  glow(450,234,226,'#307aff',.31+.15*cos(4*t))
 }
 if(id==='life0'||id==='space2'){
  for(let i=0;i<85;i++){
   let x=((t*(51+i%7*21)+i*131)%1050)-75,y=180+(i*69)%310+12*sin(t+i)
   line(x,y,x+i%11,y-1,1+i%3,'#ffd39d',.33)
  }
  for(let i=0;i<10;i++)glow((t*54+i*231)%1300-180,300+i*19,165,'#ffb65c',.12)
 }
 if(id==='life2'||id==='space0'){
  let rain=id==='life2'
  for(let i=0;i<(rain?210:65);i++){
   let x=i*137%920,y=(i*173+(rain?610:81)*t*(1+i%4*.3))%530
   if(!rain&&x<580&&y<340)continue
   line(x-y*.04,y,x-y*.04-1,y+(rain?21:9),1.5,'#c4ebff',.32)
  }
  if(rain)glow(575,95,450,'#e4eaff',.6*Math.pow(Math.max(0,cos(t*1.39)),95))
  else sparks(29,.08,'#ffce75')
 }
 if(id==='life3'){
  for(let i=0;i<43;i++){
   let p=(i*.173+t*(.08+i%4*.021))%1,x=(i*191+25*sin(8*p+i)+900)%900,y=510-p*520
   g.lineWidth=1.3;g.strokeStyle='#c8ffff';g.globalAlpha=.58*sin(p*PI);g.beginPath();g.arc(x,y,2+i%7,0,tau);g.stroke()
   dot(x-1,y-1-i%4,1,'white',g.globalAlpha)
  }
  for(let i=0;i<15;i++){
   let x=955-((t*69+i*24+230)%1340),y=305+25*sin(t*.9+i)+i%4*14
   g.fillStyle='#062c40';g.globalAlpha=.86;g.beginPath();g.ellipse(x,y,12,4,-.07,0,tau);g.fill()
   let tail=6+2*sin(t*14+i)
   line(x+7,y,x+14,y-tail,2,g.fillStyle,.8);line(x+7,y,x+14,y+tail,2,g.fillStyle,.8)
  }
 }
 if(id==='space1'||id==='space3'){
  for(let i=0;i<55;i++)dot(i*141.7%900,i*39%166,1+i%2,'#deffff',.5+.45*sin(t*3+i))
  if(id==='space1'){
   let x=(t*220)%1800-200,y=12+x*.22
   for(let j=0;j<60;j++)dot(x-j*2,y-j*.44,1.7,'#dffaff',.94-j*.0155)
   glow(x,y,12,'#cffaff',.94)
  }else{
   for(let i=0;i<5;i++){
    let r=(t*70+i*65)%325
    g.globalAlpha=.85*(1-r/325);g.strokeStyle='#adfaff';g.lineWidth=3;g.beginPath();g.ellipse(435,344,r,r*.19,0,0,tau);g.stroke()
   }
   glow(435,261,142,'#82f8ff',.38+.26*cos(t*3))
  }
 }
 g.globalAlpha=1
}
