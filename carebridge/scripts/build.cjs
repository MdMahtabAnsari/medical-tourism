const fs=require('node:fs'),path=require('node:path'),zip=require('./zip.cjs')
const root=path.resolve(__dirname,'..'),dist=path.join(root,'dist')
const files=require('./sources.json')
function source(folder){
  return Object.fromEntries(files.filter(k=>k.startsWith(folder+'/')).map(k=>[k.slice(folder.length+1),fs.readFileSync(path.join(root,k),'utf8')]))
}
const access=source('access'),ui=source('ui')
const write=(k,v)=>fs.writeFileSync(path.join(dist,k),v)
fs.rmSync(dist,{recursive:true,force:true})
fs.cpSync(path.join(root,'public'),dist,{recursive:true})
fs.mkdirSync(path.join(dist,'blueprint'))
const docs={}
for(const key of ['api-catalog','schema-catalog','role-policy','openapi']){
 const data=access['docs/'+key+'.json']
 docs[key]=JSON.parse(data)
 write('blueprint/'+key+'.json',data)
}
const blueprint={...docs['schema-catalog'],...docs['role-policy'],endpoints:docs['api-catalog'],files:Object.fromEntries(Object.entries(access).filter(([k])=>!k.startsWith('docs/')||k.endsWith('.md')))}
write('blueprint/data.js','window.CAREBRIDGE_DATABASE_BLUEPRINT='+JSON.stringify(blueprint)+';')
write('ui-files.js','Object.assign(bp.files,'+JSON.stringify(Object.fromEntries(Object.entries(ui).map(([k,v])=>['ui/'+k,v])))+');')
write('blueprint/CareBridge-Atomic-UI.zip',zip(ui))
write('blueprint/CareBridge-Access-Configuration.zip',zip(access))
const out=path.join(root,'ui/apps/web/out'),grid=path.join(root,'ui/build/grid.js')
if(fs.existsSync(path.join(out,'crm/index.html'))&&fs.readFileSync(path.join(out,'index.html'),'utf8').includes('/frontend/_next/')){
 fs.cpSync(out,path.join(dist,'frontend'),{recursive:true})
}else{
 const catalog=JSON.parse(ui['apps/web/features/records/catalog.json'])
 const entries=['','crm','leads/new',...catalog.flatMap(m=>[m.slug,...m.rows.map(r=>m.slug+'/'+r.id)])]
 for(const route of entries){
  fs.mkdirSync(path.join(dist,'frontend',route),{recursive:true})
  write('frontend/'+route+'/index.html','<!doctype html><meta name="viewport" content="width=device-width"><title>Build the Next.js frontend</title><link rel="stylesheet" href="/styles.css"><main style="padding:32px"><h1>Next.js frontend</h1><p>Stop this server and run <code>node carebridge/scripts/start.cjs --full</code> from the repository root to build these optional pages.</p><a href="/">Return to CRM</a> · <a href="/automation/">Run automation</a></main>')
 }
}
if(fs.existsSync(grid))fs.copyFileSync(grid,path.join(dist,'grid.js'))
else{
 write('grid.js','// Native CRM tables are used until the optional React build.')
 write('ui-guide.js',fs.readFileSync(path.join(dist,'ui-guide.js'),'utf8').replace('<care-grid','<p>Build the React grid with pnpm crm:full.</p><care-grid'))
}
const cwd=process.cwd()
try{
 process.chdir(dist)
 require('./impact.cjs')
 require('./build-solo.cjs')
}finally{process.chdir(cwd)}
module.exports=dist
