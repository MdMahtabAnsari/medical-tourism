const fs=require('fs'),vm=require('vm')
const icons=fs.readFileSync('app.js','utf8').split('\n')[0]
fs.writeFileSync('automation/icons.js',icons+';')
const paths=vm.runInNewContext(fs.readFileSync('automation/catalog.js','utf8').split('const stack')[0]+'Object.keys(pages)')
paths.push('automation/workflows/new')
for(const path of paths){
 fs.mkdirSync(path,{recursive:true})
 fs.writeFileSync(path+'/index.html',`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>CareBridge · Solo founder</title><link rel="stylesheet" href="/automation/solo.css"><body><div id="solo"></div><dialog id="panel"></dialog>${['blueprint/data','impact-data','automation/icons','automation/engine','automation/catalog','automation/solo'].map(s=>'<script src="/'+s+'.js"></script>').join('')}</body></html>`)
}
const ctx={window:{}}
vm.createContext(ctx)
for(const file of ['blueprint/data','impact-data','automation/catalog']){
 vm.runInContext(fs.readFileSync(file+'.js','utf8'),ctx)
 ctx.cbImpact=ctx.window.cbImpact
}
fs.writeFileSync('automation/contracts.json',vm.runInContext('JSON.stringify(api,null,2)',ctx))
