// Delegates negotiate under public rules. No network or generative service.
const seats=['Nandi','Sol','Imani','Kepler']
const titles=['River Assembly','Workers’ Union','Civic Forum','Orbital Guild']
const weights=[[5,1,0,-1],[0,5,1,0],[1,0,5,0],[0,0,1,5]]
function trustOf(s){return s.trust||[0,0,0,0]}
function available(s){return !s.pact&&s.t<=17&&!end(s)&&s.t%3===0}
function vote(s,i){
 let scores=event(s).slice(2).map(x=>change(x).reduce((a,v,k)=>a+v*weights[i][k],0))
 return scores.indexOf(Math.max(...scores))
}
function deal(s,p,c,bid=-1){
 const trust=trustOf(s).slice(),delta=[0,0,0,0]
 let pact=s.pact||null,note='',signed=-1,verdict=''
 if(pact){
 let {i,due}=pact
 if(p===i){
 delta[2]=5;trust[i]=Math.min(3,trust[i]+1);pact=null;verdict='kept'
 note=seats[i]+' confirms the pledge was kept. +5 Unity.'
 }else if(s.t+1>=due&&p>=0){
 delta[2]=-12;delta[i]-=6;trust[i]=Math.max(-2,trust[i]-2);pact=null;verdict='broken'
 note=seats[i]+' withdraws support. −12 Unity and −6 '+names[i]+'.'
 }
 }else if(available(s)&&bid>=0&&bid<4&&vote(s,bid)===c){
 signed=bid;delta[bid]=8+2*trust[bid];pact={i:bid,due:s.t+3}
 note=seats[bid]+' grants +'+delta[bid]+' '+names[bid]+'. Fund '+tracks[bid]+' in one of the next two turns by '+(2000+pact.due*50)+'.'
 }
 return {trust,delta,pact,note,signed,verdict}
}
