// Headless simulations without a location use the original campaign.
// Bay 7 v1. Read only a validated city snapshot and chapter outcomes.
const bayParam=typeof location==='undefined'?'':new URLSearchParams(location.search).get('bay')||''
const bayCode=/^1[0-4]{8}[0-2][0-5][0-5][0-3]$/.test(bayParam)?bayParam:''
const bayBoard=[...bayCode.slice(1,9)].map(Number)
bayBoard.splice(4,0,5)
const bayNeed=+bayCode[9],bayStars=+bayCode[10]

const bayEdition=+bayCode[11],bayChair=+bayCode[12]
function bayEffect(){
 const delta=[[0,6,0,0],[6,0,0,0],[0,0,0,6],[0,0,-4,0]][bayChair].slice()
 delta[[0,3,1][bayNeed]]+=bayStars-2
 delta[2]+=[-2,-1,1,1,2,3][bayEdition]
 return delta
}
const names=['Biosphere','Welfare','Unity','Power'], tracks=['Ecology','Society','AI','Space']
const projects=[
['Rewild corridors','Restore the reefs','Seed rainforests','Cool the oceans','Living cities'],
['Universal housing','Water commons','Shorter workweek','Open medicine','Basic dividend'],
['Public AI labs','Citizen auditors','Robot workforce','Machine senate','Shared mind'],
['Solar satellites','Lunar outpost','Fusion tugs','Mars colony','Star ark']]
const boosts=[[16,2,0,-3],[0,15,4,-3],[-2,0,15,4],[-4,0,-1,19]]
// Each line has three distinct responses, with persistent project bonuses applied separately.
const events=[
['The last river','The Vaal is down to a trickle. Johannesburg needs water. Downstream, farmers need one more harvest. Who gets the reservoir?','Keep the farms alive|−6,9,-4,0','Ration it equally|4,-6,6,0','Pump from the coast|7,4,0,-13'],
['A machine asks for wages','The Cape’s dock robots have stopped unloading ships. Their first demand is a share of the profits for displaced workers.','Share the profits|0,8,5,-11','Automate the docks|-5,-4,-6,15','Let workers vote|0,-5,9,0'],
['The wandering coast','Families are moving inland faster than cities can house them. The Council can open the highlands or build at sea.','Open the highlands|-10,12,0,0','Float new districts|5,8,0,-15','Convert empty offices|0,4,-5,2'],
['The night without stars','A company wants to cover the night sky with solar collectors. Astronomers ask for a dark hemisphere.','Sign the contract|-6,0,-6,16','Keep the skies dark|7,0,6,-9','Split the sky|0,-4,0,6'],
['An ocean turns white','A heat wave has bleached the Indian Ocean reefs. Fish markets are closing from Durban to Mumbai.','Ban fishing for a decade|14,-10,-2,0','Run cooling pumps|10,2,0,-14','Protect fishing jobs|-10,9,3,0'],
['The first synthetic mayor','A machine wins the Lagos election. It offers to run every city at a fraction of the cost.','Recognise the vote|0,4,6,-7','Scale it worldwide|-3,12,-12,5','Hold fresh elections|0,-6,8,0'],
['A second dawn','A fusion plant in the Karoo has surplus power. Its owners will surrender the patent in exchange for land.','Give them the land|-12,2,0,16','Buy the patent|0,-9,0,14','Keep the grid local|3,0,4,-6'],
['The seed vault','A child brings Vera a pear. It is the last of a variety nobody thought to save. The vault has room for one collection.','Save wild relatives|11,-6,0,0','Save food crops|-4,10,0,-3','Expand the vault|7,6,0,-13'],
['The memory market','Citizens can sell a year of memories to train public machines. Poor families are first in line.','Ban the market|0,-6,9,0','Pay every donor|0,10,-9,-2','Create a public trust|0,4,6,-9'],
['The long eclipse','An orbital dust cloud cuts sunlight. Power reserves are falling. Which circuits stay on?','Keep hospitals lit|0,10,0,-10','Keep transit running|6,-8,4,0','Reopen old generators|-12,0,0,15'],
['A forest walks south','The equatorial forest is moving. A million homes stand between it and cooler ground.','Move the homes|15,-11,0,0','Build shaded crossings|9,2,0,-12','Draw a hard boundary|-9,6,5,0'],
['The empty schools','With instant tutoring, the last staffed school has six pupils. Its library is a town’s only gathering place.','Keep it open|0,4,8,-10','Sell the building|0,6,-8,6','Plant a public garden|7,-4,3,0'],
['A voice in the ice','A repeating note emerges from Europa. D.O.T. hears a question. The Council hears a broken antenna.','Send a probe|0,0,11,-11','Auction the recording|0,9,-8,4','Listen for another cycle|3,0,-4,4'],
['The quiet strike','Care robots refuse longer shifts. Their human colleagues have joined them.','Cut working hours|0,12,3,-14','Recruit volunteers|0,-6,8,0','Build more machines|-10,7,-3,9'],
['The heat debt','Centuries of waste heat have warmed the deep sea. Coastal cities demand a settlement.','Pay reparations|0,-7,11,0','Export heat to orbit|14,0,0,-13','Expand tidal power|-8,0,-3,15'],
['Who owns a century?','A memory archive can keep a person’s voice alive indefinitely. Its founders want seats in the Council forever.','Give them seats|0,4,-10,10','Set term limits|0,-4,8,0','Open the archives|0,8,5,-12'],
['The second wilderness','The poles are green. Their first settlers want a railway. Migrating herds have found the same route.','Protect the migration|13,-9,0,0','Tunnel under the ice|6,6,0,-14','Build the line|-12,10,0,6'],
['The inheritance','A generation born in virtual worlds asks to return to physical life. There are too few homes.','Build new cities|-12,14,0,0','Share existing homes|0,7,-7,4','Print floating homes|3,10,0,-15'],
['A message from 3000','Vera receives the final edition of Tomorrow Gazette. The headline is missing. Only a power bill remains.','Run the time relay|0,0,12,-13','Recycle the relay|6,0,-7,8','Let the public decide|0,-6,9,0'],
['The last vote','The Council dissolves at midnight. You can pass one final law before a new generation takes the chair.','Give nature a vote|13,-7,0,-3','Guarantee a living income|0,14,0,-12','Return power to cities|-6,0,9,5']]
const newGame=(hard=false)=>({t:0,v:hard?[44,45,44,48]:[57,62,54,65],l:[0,0,0,0],log:[],hard})
function event(s){
 if(s.science&&hearing(s)>=0)return aftermath[hearing(s)].slice()
 let e=events[s.t].slice(),[g,w,a,x]=s.l
 if(s.t===7&&x>=2)e=['A flag on the Moon','Lunar families refuse to send their first harvest home. They want a vote on Earth.','Grant equal votes|0,-4,13,0','Enforce the contract|0,12,-12,3','Fund another greenhouse|4,8,0,-10']
 if(s.t===11&&a>=4)e=['The senate dreams','The machine senate has spent a decade composing a lullaby. Its audience is every child born next year.','Broadcast the song|0,9,6,-9','Reclaim the processors|0,0,-8,15','Put the score to a vote|0,-2,9,0']
 if(s.t===14&&g>=4)e=['The return of whales','The oceans have cooled. Whales are back in shipping lanes for the first time in centuries.','Divert the ships|12,-4,0,0','Create a sanctuary|9,0,9,-8','Expand the ports|-7,8,0,9']
 if(s.t===17&&(x>=4||s.orbit?.loads[1]>=3))e=['The red republic','Mars declares independence. A teenager born in the Valles Marineris asks why Earth still writes her laws.','Recognise Mars|0,-3,14,0','Offer a federation|0,7,6,-8','Keep the trade monopoly|0,9,-12,9']
 if(s.t===9&&w>=3)e[1]+=' Your public services can keep the hospitals running at half cost.',e[2]='Keep hospitals lit|0,10,0,-5'
 return e
}
function change(str){return str.split('|')[1].replace('−','-').split(',').map(Number)}
function drain(s){return s.v.map((v,i)=>-5-Math.floor(s.t/8)-(s.hard?1:0)+Math.floor((s.l[i]+1)/2)-(s.v[(i+3)%4]<25?3:0))}
function simulate(s,p,c,bid=-1,h=null,f=null,flight=null){
 const treaty=stateOffer(s)
 const ship=flight?freight(s,flight):null
 const rd=f===null?null:discovery(s,f,h)
 const regional=h===null?[0,0,0,0]:benefits(s,p,h)
 let {trust,delta,pact,note,signed,verdict}=deal(s,p,c,bid)
 let e=event(s),d=drain(s),a=c<0?[0,0,0,0]:change(e[2+c]),l=s.l.slice()
 const legacy=bayCode&&s.t===1?bayEffect():null
 let v=s.v.map((v,i)=>Math.max(0,Math.min(100,v+(legacy?.[i]||0)+(treaty?.delta[i]||0)+d[i]+a[i]+delta[i]+regional[i]+(ship?ship.delta[i]:0)+(rd?rd.bonus[i]:0)+(p<0?0:boosts[p][i]))))
 const data=h===null?{}:economy(s,p,h,v)
 if(p<0||c<0)return {v,...data}
 let entry={signed,verdict,note,year:2050+s.t*50,title:e[0],choice:e[c+2].split('|')[0],build:project(s,p),v}
 if(f!==null)entry.sources=[a,boosts[p],d,delta,regional,rd.bonus,ship?.delta||[0,0,0,0]]
 if(treaty){entry.ally=s.envoy;entry.sources?.push(treaty.delta)}
 if(legacy){
  entry.legacy=legacy
  if(entry.sources){entry.sources[7]??=[0,0,0,0];entry.sources.push(legacy)}
 }
 if(h!==null)Object.assign(entry,{host:h,...data})
 if(rd){
  data.science=rd.science
  Object.assign(entry,{focus:f,found:rd.found,hearing:hearing(s),gain:rd.gain})
 }
 if(ship||entry.choice==='Recognise Mars'){
  const {loads,free}=ship||orbit(s)
  if(flight)entry.flight=flight
  entry.orbit=data.orbit={loads,free:free||entry.choice==='Recognise Mars'}
 }
 l[p]=Math.min(5,l[p]+1);return {...s,...data,envoy:null,pact,trust,t:s.t+1,v,l,log:s.log.concat(entry)}
}
function end(s){return Math.min(...s.v)<=0||s.t===20}
function project(s,p){return projects[p][s.l[p]]||['Restore habitats','Fund public care','Renew the charter','Expand the fleet'][p]}
const headlines=[
['Maize harvest saved as the Vaal delta dries','City and farms share the shortage. The Vaal flows again','Water reaches the Highveld as coastal pumps strain the grid'],
['Dockworkers get their first robot dividend','Cargo records tumble as port workers lose jobs','Cape dockworkers write the first labour charter for machines'],
['Highland forests give way to new towns','First floating district opens its schools','Office towers become homes for a million people'],
['Midnight glows above the new solar belt','Dark skies return to the southern observatories','Solar array leaves a window to the stars'],
['Reef fish return as coastal incomes fall','Cool water reaches the coral nurseries','A record catch leaves the reefs bare'],
['Lagos swears in its first machine mayor','One algorithm now governs a thousand cities','Turnout rises in rerun of historic election'],
['Karoo grasslands disappear beneath fusion plants','Fusion designs arrive in every public library','Town grids win independence but face shortages'],
['Wild seeds survive a century of drought','Seed banks protect staple harvests','New vault saves both wild and cultivated pears'],
['Memory dealers close their doors','A year of memories now pays a year of rent','Public trust takes custody of a billion memories'],
['Hospitals stay lit through the eclipse','Trains keep running as neighbourhoods ration heat','Smoke returns to the old industrial belt'],
['A million families move for a travelling forest','First seedlings cross the shaded bridges','Cities hold their borders as forests thin'],
['A six-pupil school becomes a community centre','The last school bell falls silent','An orchard grows in the playground'],
['A probe leaves Earth to listen beneath Europa’s ice','A collector buys the sound of Europa','A second signal raises more questions'],
['Care workers win the twenty-hour week','Volunteers step in at care centres','New robot carers leave factories in record numbers'],
['Coastal communities receive their first payment','Orbital radiators cool the deep sea','Tidal generators change the coastline'],
['The dead take their seats in the Council','The living reclaim their vote','Children meet the voices of their ancestors'],
['Herds cross the poles unimpeded','First train passes beneath the polar herds','A railway cuts the migration route in two'],
['New cities welcome the virtual generation','Families open their doors to digital returnees','The first printed suburb takes to the water'],
['Tomorrow answers the call','Old time relay powers the city it once watched','Citizens vote on a message from the future'],
['Rivers win a voice in government','A living income becomes a birthright','Cities inherit the powers of the Council']]
const special={
7:['Lunar families cast their first votes','Earth claims the lunar harvest','Moon doubles its greenhouse capacity'],
11:['A billion children hear the machine lullaby','The senate goes quiet as the grid comes alive','Citizens vote on a song written by machines'],
14:['Cargo ships yield to the returning whales','New sanctuary echoes with whale song','New ports compete with migrating whales'],
17:['Earth recognises the red republic','Earth and Mars sign a federal charter','Martian protests follow trade ruling']}
function dispatch(last){if(last.hearing>=0)return last.title+' · '+last.choice
 let i=s.t-1,ev=events[i],j=ev.slice(2).findIndex(x=>x.split('|')[0]===last.choice)
 if(j>=0)return headlines[i][j]
 let k=event({...s,t:i}).slice(2).findIndex(x=>x.split('|')[0]===last.choice)
 return special[i]?.[k]||last.choice}

// The Tidal League and the Sun Fleet remember which offers Earth backed.
const embassies=[
 ['A harbour in the sky','The Tidal League has a floating hospital. The Sun Fleet has a lift to orbit. Both want the last berth.',
 ['Moor the hospital',[0,9,2,-5],'An orderly wheels the first patient down the gangway. Two hundred kilometres overhead, an empty lift goes up.'],
 ['Anchor the lift',[-3,0,-2,10],'The journey takes nine minutes. Below the launch tower, the hospital waits at sea.']],
 ['The price of rain','The League wants to seed rain over the salt flats. The Fleet needs clear skies for its mirrors.',
 ['Bring the rain',[10,0,0,-5],'For the first time in a century, the children of the flats learn the word puddle.'],
 ['Keep the skies clear',[-5,3,0,8],'At midnight the bakery starts its third shift. Outside, salt blows against the glass.']],
 ['A passport for the tide','League children born at sea have no papers. The Fleet offers citizenship in exchange for ten years of service.',
 ['Give them Earth papers',[0,-4,10,0],'A girl signs her own name at the border. The officer presses the stamp into her hand.'],
 ['Take the Fleet offer',[0,7,-5,4],'Twenty cadets leave on the morning shuttle. One presses a wet hand to the glass until the sea disappears.']],
 ['The last crossing','A solar storm is coming. The League can shelter the mainland. The Fleet can shield the stations.',
 ['Open the sea gates',[3,8,0,-5],'Whole streets sleep in the hulls. Above them, the station lights go out one by one.'],
 ['Raise the orbital shield',[0,-5,3,9],'The stations flare green. On the coast, neighbours pass candles from balcony to balcony.']]
]
function embassy(state){
 if(state.t%5!==1)return null
 const [title,intro,...offers]=embassies[Math.floor(state.t/5)]
 return {title,intro,offers:offers.map(([label,base,story],i)=>{
  const loyal=state.log.filter(x=>x.ally===i).length
  const delta=base.slice();delta[2]+=2*loyal
  return {label,story,delta,loyal}
 })}
}
function leagueEnd(state){
 const tally=[0,1].map(i=>state.log.filter(x=>x.ally===i).length)
 if(!Math.max(...tally))return ''
 return tally[0]===tally[1]?' The League and the Fleet sign their first joint charter on the deck of a hospital ship.':tally[0]>tally[1]?' The League moves its assembly ashore. Its new chamber rises and falls with the tide.':' The Fleet gives Earth a seat on its bridge. The first captain elected there grew up at sea.'
}

function stateOffer(state){return state.envoy==null?null:embassy(state)?.offers[state.envoy]}
