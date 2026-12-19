function series(n,f){return Array.from({length:n},(_,i)=>f(i)).join('')}
function skyline(v,fleet){
 let [bio,wealth,unity,energy]=v
 let towers=series(28,i=>{
  let h=12+(i*71%53)*(.6+wealth/150),x=i*22
  return '<g transform="translate('+x+' '+(123-h)+')"><path fill="#0c1c32" d="M0 0h18v'+h+'H0Z"/><path stroke="#132740" stroke-width="2" d="M9 0v-14"/>'+series(Math.floor(h/9),j=>'<path stroke="'+((j*23+i*37)%100<energy?'#ffdd9a':'#264264')+'" stroke-width="3" stroke-dasharray="4 2" d="M3 '+(6+j*9)+'h12"/>')+'</g>'
 })
 return '<svg class=pan viewBox="0 0 600 162" role="img" aria-label="Harbour skyline with lights powered by your grid"><defs><linearGradient id=horizon x2="0" y2="1"><stop stop-color="#121939"/><stop offset=".66" stop-color="'+(fleet?'#f88959':'#41c4c0')+'"/><stop offset="1" stop-color="#fde19f"/></linearGradient></defs><path fill="url(#horizon)" d="M0 0H600V130H0Z"/><circle cx="403" cy="79" r="53" fill="#ffdfac"/>'+series(42,i=>'<circle fill="white" cx="'+(i*113%600)+'" cy="'+(i*17%55)+'" r=".9"/>')+'<path fill="#242b50" d="M0 78L80 39L166 95L260 71L413 114L562 43L600 60V126H0Z"/>'+towers+'<path fill="#112e45" d="M0 123H600V162H0Z"/>'+series(35,i=>'<path stroke="#75d5d5" opacity=".48" d="M'+(i*137%590)+' '+(127+i*19%35)+'h19"/>')+series(Math.floor(bio/4),i=>'<circle cx="'+(i*47%600)+'" cy="120" r="7" fill="#17645c"/>')+'<g class=transit transform="translate(240 0)">'+(fleet?'<path fill="#e0fcff" d="M0 27l44 -12 29 10 -39 5Z"/><path stroke="#ffbd69" stroke-width="3" d="M0 26h-26"/>':'<path fill="#f8d499" d="M0 134h86l-13 10H12Z"/><path fill="white" d="M18 134v-11h40v11Z"/><path stroke="#ff695b" stroke-width="4" d="M27 129h9m-4 -5v9"/>')+'</g></svg>'
}
