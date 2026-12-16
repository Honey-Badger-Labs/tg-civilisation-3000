const sky=document.querySelector('canvas'),ctx=sky.getContext('2d'),pi=Math.PI,sin=Math.sin,cos=Math.cos
let seed=1827,rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
const W=1024,H=512,tex=document.createElement('canvas');tex.width=W;tex.height=H
let m=tex.getContext('2d')
function polygon(str){m.beginPath();str.split(' ').forEach(p=>{let [x,y]=p.split(',').map(Number);m.lineTo((x+180)*W/360,(90-y)*H/180)});m.closePath();m.fill()}
polygon('-17,15 -16,24 -6,36 10,37 11,33 20,32 32,31 39,15 44,11 52,12 50,4 42,-3 40,-14 35,-20 33,-28 26,-34 18,-35 13,-25 12,-17 14,-11 9,3 2,6 -8,4 -15,10')
polygon('43,-25 44,-16 50,-12 50,-20 46,-26')
polygon('-9,36 -10,44 -2,44 -5,49 9,54 15,56 8,60 12,66 25,71 39,68 40,61 53,70 80,74 110,76 139,71 172,67 180,69 180,62 161,59 157,51 143,56 141,46 130,40 120,32 122,24 108,20 105,10 101,4 97,16 90,22 79,7 70,21 60,25 49,31 55,23 52,16 42,13 34,29 36,37 28,36 22,40 19,45 14,46 17,38 11,43 5,43 0,38')
polygon('-8,50 -4,59 0,56 2,51');polygon('112,-22 119,-18 131,-12 138,-17 145,-11 154,-28 151,-36 145,-39 132,-32 114,-35')
polygon('95,5 108,-7 120,-8 109,-3 111,5 120,7 117,-4 105,-5')
polygon('130,31 144,45 142,38 134,32')
polygon('-168,66 -155,71 -128,70 -109,75 -83,70 -61,54 -52,47 -68,45 -75,35 -81,25 -85,30 -97,27 -96,19 -88,21 -83,10 -77,8 -89,11 -106,20 -117,31 -125,42 -123,50 -147,61 -166,55')
polygon('-80,9 -70,12 -57,6 -48,-1 -35,-7 -40,-20 -51,-30 -62,-40 -66,-55 -74,-51 -74,-35 -71,-19 -82,-5')
polygon('-73,78 -35,84 -15,78 -21,68 -46,60 -55,70')
polygon('-180,-71 -130,-72 -60,-68 -12,-73 25,-69 80,-66 140,-70 180,-72 180,-90 -180,-90')
let mask=m.getImageData(0,0,W,H).data,field=Float32Array.from({length:65536},rand)
function noise(x,y){
 let a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,i=(a+256*b)&65535
 u=u*u*(3-2*u);v=v*v*(3-2*v)
 return (field[i]*(1-u)+field[i+1&65535]*u)*(1-v)+(field[i+256&65535]*(1-u)+field[i+257&65535]*u)*v
}
function fb(x,y){return noise(x,y)*.44+noise(x*2,y*2)*.25+noise(x*4,y*4)*.16+noise(x*8,y*8)*.1+noise(x*16,y*16)*.05}
let cities=new Float32Array(W*H),land=new Uint8Array(W*H),cloud=new Float32Array(W*H),rock=new Float32Array(W*H),light=new Float32Array(W*H)
for(let j=0;j<H;j++)for(let i=0;i<W;i++){
 let k=j*W+i,x=i/34,y=j/28,q=fb(x,y),h=fb(x+75,y+81)
 land[k]=mask[((Math.round(j+32*(q-.5))*W+Math.round(i+42*(h-.5)))&524287)*4+3]>100
 rock[k]=h*.63+.37*rand()
 cloud[k]=Math.min(1,Math.max(0,(fb(x+q*1.8,y*1.65+h*2)-.55)*5))
 light[k]=land[k]&&q>.42&&rand()<.13?rand():0
}
// Stable population centres and radial suburbs, projected onto the surface.
for(const [lon,lat] of [[28,-26],[107,-6],[25,60],[-78,0],[31,30],[3,6],[18,-33],[37,-1],[15,-4],[-74,41],[-118,34],[-46,-23],[2,49],[38,56],[78,22],[116,40],[140,36],[151,-34],[-99,20],[90,24],[45,28],[35,32],[10,44],[121,31]]){
 let u=Math.round((lon+180)*W/360),v=Math.round((90-lat)*H/180)
 for(let y=-42;y<=42;y++)for(let x=-42;x<=42;x++){
  let k=(y+v)*W+u+x,r=Math.hypot(x*.78,y)
  if(land[k]||r<3)cities[k]=Math.max(cities[k],Math.max(0,1-r/40)*(.4+rand()*.6))
 }
}
let stars=Array.from({length:530},()=>[rand()*900,rand()*700,rand()**4*1.65+.28,rand()])
let angle=.39,tilt=.12,drag=null,spin=true,last=0
sky.onpointerdown=e=>{drag=[e.clientX,e.clientY];sky.setPointerCapture(e.pointerId)}
sky.onpointermove=e=>{if(drag){angle-=(e.clientX-drag[0])*.008;tilt=Math.max(-1,Math.min(1,tilt+(e.clientY-drag[1])*.006));drag=[e.clientX,e.clientY];draw()}}
sky.onpointerup=sky.onpointercancel=()=>drag=null
const D=460,R=D/2,buf=document.createElement('canvas');buf.width=buf.height=D
const pen=buf.getContext('2d'),img=pen.createImageData(D,D),data=img.data
let sphere=[]
for(let j=0;j<D;j++)for(let i=0;i<D;i++){
 let x=(i+.5-R)/R,y=(R-j-.5)/R,z=Math.sqrt(1-x*x-y*y)
 if(z>0)sphere.push((j*D+i)*4,x,y,z,Math.max(0,Math.min(1,.27-.88*x+.56*y+.31*z)),(1-z)**3)
}
function disk(x,y,r,col){ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,r,0,2*pi);ctx.fill()}
function glow(x,y,r,c){let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,'transparent');disk(x,y,r,g)}
function drawOrbit(r,t,col,front){ctx.beginPath();ctx.ellipse(450,345,r,r*.32,t,front?0:pi,front?pi:2*pi);ctx.strokeStyle=col;ctx.lineWidth=1.6;ctx.stroke()}
function draw(){
 const world=pastEarth||s
 let [bio,welfare,unity,power]=world.v,[green,civic,ai,space]=world.l,ct=cos(tilt),st=sin(tilt)
 ctx.clearRect(0,0,900,700)
 for(let [x,y,r,o] of stars)disk(x,y,r,'rgba(209,235,255,'+(.25+o*.65)+')')
 glow(450,345,351,'#0c7fbf');glow(280,207,195,'#378db3')
 drawOrbit(409,-.31,'#70b9d77a',false);drawOrbit(360,.44,'#efbf7277',false)
 for(let a=0;a<sphere.length;a+=6){
 let idx=sphere[a],x=sphere[a+1],y=sphere[a+2],z=sphere[a+3],l=nightMode?.095:sphere[a+4],rim=sphere[a+5]
 let v=256-Math.asin(y*ct+z*st)*H/pi|0,u=(512+(angle+Math.atan2(x,z*ct-y*st))*H/pi)&1023,k=v*W+u
 let q=rock[k],f=land[k],arid=Math.max(0,1-Math.abs(v-192)/43)*(1-green*.13)+Math.max(0,(61-bio)/45),ice=Math.max(0,Math.min(1,(Math.abs(v-256)+q*46+bio*.48-238)/14))
 let c=Math.max(ice,cloud[k]*(nightMode?.28:.76)),b=l*(1-c)
 let urban=Math.max(0,cities[k]-.53+welfare*.0036+civic*.021)
 let city=(light[k]*.48+urban*2.8)*(1-l)**3*(power/64)*(1-c*.6)
 let forest=Math.max(0,Math.min(1,(bio-39+green*4+q*64-35)*.027))
 let aqua=f?0:Math.max(0,q-.62)*3*bio/66
 data[idx]=7+b*(f?87+q*64+arid*80-forest*81:4+q*12)+c*l*244+rim*69+city*255
 data[idx+1]=15+b*(f?57+bio*.56+q*68+arid*16+forest*18:34+q*44+aqua*85)+c*l*238+rim*163+city*185
 data[idx+2]=35+b*(f?32+q*53:68+q*77+aqua*70)+c*l*226+rim*233+city*86
 data[idx+3]=255
 }
 pen.putImageData(img,0,0);ctx.drawImage(buf,186,81,528,528)
 drawOrbit(409,-.31,'#93d7ee88',true);drawOrbit(360,.44,'#f8bd7177',true)
 for(let i=0;i<=space;i++){
 let a=angle*2.2+i*2.42+.1,r=i%2?360:409,t=i%2?.44:-.31,x=450+r*(cos(a)*cos(t)-sin(a)*.32*sin(t)),y=345+r*(cos(a)*sin(t)+sin(a)*.32*cos(t))
 if(sin(a)<0&&Math.hypot(x-450,y-345)<264)continue
 glow(x,y,24,'#ffc769');disk(x,y,5,'#fff3ad')
 }
 for(let [x,y,r,active,col] of [[760,119,34,space>=2,'#b7c5d0'],[108,511,43,space>=4,'#f08155']]){
 let g=ctx.createRadialGradient(x-r*.56,y-r*.45,0,x,y,r);g.addColorStop(0,col);g.addColorStop(.83,'#1b2330');g.addColorStop(1,'#0d1420');disk(x,y,r,g)
 if(active){glow(x,y,60,'#ffc86355');ctx.fillStyle='#ffe2a5';ctx.font='bold 21px monospace';ctx.fillText(r===34?'LUNA':'MARS',x-26,y+r+29)}
 }
 if(ai>=4){ctx.strokeStyle='#6ae9ee70';ctx.beginPath();ctx.arc(450,345,274,0,2*pi);ctx.stroke()}
 drawCapitals(world)
}
function animate(t){if(!pastEarth&&!drag&&spin&&!document.hidden&&t-last>90){angle+=.003;draw();last=t}requestAnimationFrame(animate)}
function drawCapitals(world){
 function vector(i){
 let lon=nations[i][2]*pi/180-angle,lat=nations[i][3]*pi/180
 return [sin(lon)*cos(lat),sin(lat),cos(lon)*cos(lat)]
 }
 function screen([x,y,z],r=264){
 let h=Math.hypot(x,y,z)
 return [450+r*x/h,345-r*(y*cos(tilt)-z*sin(tilt))/h,(z*cos(tilt)+y*sin(tilt))/h]
 }
 ctx.save()
 if(world.v[2]>=55){
  for(let a=0;a<4;a++)for(let b=a+1;b<4;b++){
   if(world.v[2]<75&&b!==a+1)continue
   let A=vector(a),B=vector(b),visible=false
   ctx.beginPath();ctx.strokeStyle=world.v[2]>=75?'#69ffe5ae':'#90ffff60';ctx.lineWidth=2
   for(let k=0;k<=48;k++){
    let t=k/48,[x,y,z]=screen(A.map((n,j)=>n*(1-t)+B[j]*t),264+24*sin(pi*t))
    if(z>0){if(visible)ctx.lineTo(x,y);else ctx.moveTo(x,y)}
    visible=z>0
   }
   ctx.stroke()
  }
 }
 if(world.flow&&world.flow[2]){
 let [a,b]=world.flow,A=vector(a),B=vector(b)
 ctx.beginPath();ctx.strokeStyle='#ffd891';ctx.lineWidth=2.8;ctx.setLineDash([7,7]);ctx.lineDashOffset=-angle*70
 let visible=false
 for(let k=0;k<=60;k++){
 let t=k/60,[x,y,z]=screen(A.map((n,j)=>n*(1-t)+B[j]*t),264+40*sin(t*pi))
 if(z>0){if(visible)ctx.lineTo(x,y);else ctx.moveTo(x,y)}
 visible=z>0
 }
 ctx.stroke();ctx.setLineDash([])
 }
 ctx.font='bold 21px system-ui'
 const occupied=[]
 for(let i of [host,...[0,1,2,3].filter(j=>j!==host)]){
 if(i<0)continue
 let [x,y,z]=screen(vector(i)),col=nations[i][5]
 if(z<.08)continue
 if(host===i){glow(x,y,32,col);ctx.strokeStyle=col;ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,14,0,pi*2);ctx.stroke()}
 disk(x,y,9,'#07101a');disk(x,y,6,col)
 let name=nations[i][1],w=ctx.measureText(name).width+20,X=x>525?x-w-17:x+17,Y=y-18
 if((z<.3&&host!==i)||occupied.some(([a,b,c])=>Math.abs(Y-b)<36&&X<a+c&&X+w>a))continue
 occupied.push([X,Y,w]);ctx.fillStyle='#07101adc';ctx.beginPath();ctx.roundRect(X,Y,w,34,7);ctx.fill();ctx.fillStyle=col;ctx.fillText(name,X+10,Y+24)
 }
 ctx.restore()
}
