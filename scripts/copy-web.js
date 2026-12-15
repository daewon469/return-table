const fs=require('fs');
fs.rmSync('www',{recursive:true,force:true});fs.mkdirSync('www',{recursive:true});
for(const f of ['index.html','sw.js','manifest.webmanifest'])fs.copyFileSync(f,'www/'+f);
fs.cpSync('icons','www/icons',{recursive:true});
console.log('www ready');
