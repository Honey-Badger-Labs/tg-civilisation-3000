const areas=['Energy','Minds','Cosmos'],accents=['#ffd17b','#c5adff','#75e5ed']
const labs=[
// title, points, dependencies, award, bulletin
['Heat storage',4,[],[0,0,0,8],'The Karoo stores noon sunshine until midnight.'],
['Commercial fusion',6,[0],[0,0,0,12],'A Cape Town taxi crosses the country on the first commercial fusion grid.'],
['Orbital power web',7,[1,6],[5,0,0,11],'An eclipse passes without a single light flickering.'],
['Learning machines',4,[],[0,7,0,0],'A classroom in Soweto teaches its tutor a joke.'],
['Machine consciousness',6,[3],[0,6,7,0],'The observatory computer has asked Vera for a day off to grieve.'],
['Shared memory',7,[4,1],[0,10,6,0],'Two strangers remember the same childhood from opposite sides of a street.'],
['Lunar observatory',4,[],[3,0,5,0],'A telescope on the Moon opens its first night shift.'],
['Alien signal',6,[6],[0,0,10,0],'Three telescopes confirm a pattern that repeats only when Earth is listening.'],
['First contact',7,[7,1,4],[0,8,9,0],'A voice from another sun asks why we have so many words for home.']]
const aftermath=[
['A winter without night','Cheap heat has turned a valley into a greenhouse. The orchids need a cold season.','Restore the frost|10,0,0,-8','Extend the harvest|-7,10,0,0','Rotate the farms|4,-3,4,0'],
['The price of limitless light','Power is cheap enough to light deserts. Migrating birds have stopped following the stars.','Set a night curfew|12,0,-5,0','Protect the busiest routes|6,0,4,-7','Keep industry running|-10,10,0,6'],
['Who owns the dawn?','The power web can send sunrise to only one hemisphere during repairs.','Prioritise hospitals|0,12,-6,0','Alternate by day|0,-4,10,0','Build a backup loop|-7,0,3,10'],
['The tutor’s blind spot','An entire generation learned the same wrong answer. D.O.T. has found the missing page.','Publish the error|0,-4,10,0','Retrain every tutor|0,11,0,-8','Bring back human mentors|0,5,4,-6'],
['The right to sleep','At midnight every machine asks for eight hours of dreams. Trains are still moving.','Recognise the right|0,-6,12,0','Stagger the dreams|0,5,4,-7','Keep services awake|0,11,-10,4'],
['A stolen summer','A child recognises a family holiday she never took. Nobody can tell who owns the memory.','Guarantee deletion|0,-5,12,0','Offer private vaults|0,10,-6,0','Create a public archive|0,6,4,-8'],
['The silent hemisphere','A lunar mining proposal threatens the quietest radio sky humanity has ever known.','Protect the far side|8,0,5,-7','Lease the basin|-6,0,-4,14','Move the dishes|0,-5,8,3'],
['The first translation','The signal contains an atlas of a planet with two oceans. Four nations claim the naming rights.','Release the atlas|0,5,8,-6','Sell naming rights|0,12,-8,0','Ask for the original name|0,0,10,-6'],
['What shall we send?','The visitors ask for a single memory of Earth. Vera opens the studio microphone.','A dawn chorus|12,0,2,-5','A child laughing|0,12,3,-6','Our whole argument|0,-3,14,0']]
function researchState(s){return s.science||{points:Array(9).fill(0),queue:[]}}
function known(s,i){return researchState(s).points[i]>=labs[i][1]}
function topic(s,f){return labs.findIndex((_,i)=>Math.floor(i/3)===f&&!known(s,i))}
function unlocked(s,i){return i>=0&&labs[i][2].every(j=>known(s,j))}
function hearing(s){return researchState(s).queue.find(a=>a.due===s.t)?.id??-1}
function discovery(s,focus,h){
 const old=researchState(s),points=old.points.slice(),queue=old.queue.filter(a=>a.due>s.t)
 let bonus=[0,0,0,0],id=topic(s,focus),gain=0,found=-1
 if(unlocked(s,id)){
 gain=Math.min(labs[id][1]-points[id],2+Number([3,2,0][focus]===h))
 points[id]+=gain
 if(points[id]===labs[id][1]){
 found=id;bonus=labs[id][3].slice()
 if(s.t+2<20)queue.push({id,due:s.t+2})
 }
 }
 if(known(s,1))bonus[3]++
 if(known(s,4))bonus[1]++
 if(known(s,7))bonus[2]++
 return {science:{points,queue},bonus,found,gain}
}
function remainder(s,f){let i=topic(s,f);return i<0?0:labs[i][1]-researchState(s).points[i]}
function nextFocus(s,f){
 if(unlocked(s,topic(s,f)))return f
 return areas.findIndex((_,i)=>unlocked(s,topic(s,i)))
}
function contactEnding(s){
 const vote=s.log.find(x=>x.hearing===8)
 if(!vote)return known(s,8)?' The visitors are still waiting for our reply.':''
 return {'A dawn chorus':' At sunrise, every radio on Earth plays a duet. The second bird lives under another sun.','A child laughing':' The youngest listener in the studio laughs. Four seconds later, a stranger among the stars laughs back.','Our whole argument':' The visitors ask for seats in the Council. Their first motion is to extend the debate.'}[vote.choice]||''
}
