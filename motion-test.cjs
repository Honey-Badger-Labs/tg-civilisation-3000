const assert=require('node:assert/strict'),fs=require('node:fs')
let calls=[],g=new Proxy({createRadialGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]||((...args)=>{assert(args.every(Number.isFinite));calls.push(args)})})
assert.equal(Object.keys(plates).length,13)
for(const id of Object.keys(plates)){
 assert(fs.existsSync('dist/art/'+(id==='win'?'win6':id)+'.webp'))
 const backup=Buffer.from(stills[id].split(',')[1],'base64')
 assert.equal(backup.readUInt16BE(0),0xffd8)
 assert.equal(backup.readUInt16BE(backup.length-2),0xffd9)
 const frame=t=>{calls=[];paintScene(g,id,t);return calls}
 assert.notDeepEqual(frame(.2),frame(.5))
}
console.log('13 motion layers and 13 fallback files passed')
