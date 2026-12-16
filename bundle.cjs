const fs=require('node:fs'),read=f=>fs.readFileSync(f,'utf8')
const html=read('shell.html').replace('<link rel=stylesheet href="cinema.css">',()=>'<style>'+read('dist/cinema.css')+'</style>').replace(/<script src=([\w.-]+)><\/script>/g,(_,f)=>'<script>\n'+read('dist/'+f)+'\n</script>')
fs.writeFileSync('dist/index.html',html)
