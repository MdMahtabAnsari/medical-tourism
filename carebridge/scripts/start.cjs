const path=require('node:path'),{execSync}=require('node:child_process')
if(process.argv.includes('--full')){
 const cwd=path.resolve(__dirname,'../ui')
 for(const command of ['npm ci','npm run typecheck','npm run bridge','npm run build','node tests/routes.mjs']){
  execSync(command,{cwd,stdio:'inherit',env:{...process.env,NEXT_PUBLIC_BASE_PATH:'/frontend',NEXT_TELEMETRY_DISABLED:'1'}})
 }
}
require('./build.cjs')
if(!process.argv.includes('--build')){
 const port=Number(process.env.CRM_PORT||4173)
 require('./server.cjs')().listen(port,'127.0.0.1',()=>console.log('CareBridge at http://127.0.0.1:'+port+'/automation/'))
}
