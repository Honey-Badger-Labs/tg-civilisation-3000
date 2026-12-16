// Population in millions. Output is an abstract production index.
const nations=[
 ['Kopano','Johannesburg',28,-26,'Restores watersheds and exports food.','#92e599'],
 ['Pacifica','Jakarta',107,-6,'Builds housing and connects island economies.','#ffc098'],
 ['Borealis','Helsinki',25,60,'Develops public computing and robotics.','#b7b9ff'],
 ['Meridian','Quito',-78,0,'Runs orbital launches and the power grid.','#7bdef8']]
const origins=()=>[[1540,89,59],[2330,128,52],[930,108,55],[1300,95,56]]
const ledger=s=>s.nations||origins()
const sumCol=(rows,i)=>rows.reduce((n,r)=>n+r[i],0)
const cap=(v,min,max)=>Math.min(max,Math.max(min,Math.round(v)))
function benefits(s,p,h){
 const rows=ledger(s),d=[0,0,0,0]
 if(h>=0){
 let [,g,r]=rows[h]
 d[h]+= (p===h?6:3)+(g>=150?2:0)+(r>=70?1:0)
 d[2]-=2
 }else if(h===-1){d[2]+=2;d[3]-=2}
 if(h!==null){
 d[2]-=rows.filter((r,i)=>r[2]<30&&i!==h).length*3
 if(sumCol(rows,0)>8500)d[0]-=2
 if(sumCol(rows,1)>=680)d[1]+=2
 }
 return d
}
function economy(s,p,h,v){
 let rows=ledger(s),shared=h===-1
 let next=rows.map(([pop,g,r],i)=>{
 const winner=i===h,fits=i===p
 const rel=cap(r+(shared?5:winner?12:fits?-10:-5)+(v[2]<25?-3:0),0,100)
 const growth=(v[1]-45)*.001+(v[0]-50)*.00055+(r-50)*.0005+.083-s.t*.005-pop/40000
 const output=g*(1+(v[3]-46)*.0018+(v[2]-50)*.001+(r<30?-.07:0))+(winner?14:shared?4:0)+(fits?4:0)
 return [cap(pop*(1+growth),180,6000),cap(output,25,400),rel]
 })
 const appeal=next.map(([pop,g,r])=>g*1000/pop+r*.55)
 const from=appeal.indexOf(Math.min(...appeal)),to=appeal.indexOf(Math.max(...appeal))
 const moved=cap((appeal[to]-appeal[from])*.65,0,Math.min(90,Math.floor(next[from][0]*.055)))
 next[from][0]-=moved;next[to][0]+=moved
 return {nations:next,flow:[from,to,moved]}
}
function billions(r){return (sumCol(r,0)/1000).toFixed(2)+'B'}
function route([a,b,m]){return m?m+'M moved from '+nations[a][0]+' to '+nations[b][0]+'.':'No net migration.'}
