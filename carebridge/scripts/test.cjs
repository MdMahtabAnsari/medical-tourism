const assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path'),os=require('node:os')
const {once}=require('node:events')
const dist=require('./build.cjs')
require('./check-impact.cjs')
require('./test-solo.cjs')
const createServer=require('./server.cjs')
async function run(){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'cb-demo-'))
 let server,url
 async function start(interval){
  server=createServer({dir,interval}).listen(0,'127.0.0.1')
  await once(server,'listening')
  url='http://127.0.0.1:'+server.address().port
 }
 const get=async()=> (await fetch(url+'/api/demo/state')).json()
 async function post(route,data,status=200){
  const res=await fetch(url+'/api/demo/'+route,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
  assert.equal(res.status,status,route)
  return res.json()
 }
 try{
  await start(60000)
  for(const name of ['','automation/','automation/runs/','automation/api/','automation/guide/','templates/','frontend/crm/','automation/contracts.json','blueprint/data.js','grid.js','automation/solo.js','agents/','inbox/']){
   const response=await fetch(url+'/'+name)
   assert.equal(response.status,200,name)
   assert((await response.text()).length>10)
  }
  assert.equal((await fetch(url+'/.data/journeys.json')).status,404)
  await post('runs',{version:0,profile:9},400)
  const request={version:0,trigger:'lead.created',action:'Owner task'}
  await post('workflows',request)
  await post('workflows',request,409)
  const input={version:1,profile:0,channel:'Email',scenario:1,manual:true}
  let state=await post('runs',input)
  assert.equal(state.runs[0].records['Task 1'],'Review lead.created')
  async function action(action,status){
   state=await post('runs/action',{version:state.version,id:state.runs[0].id,action})
   assert.equal(state.runs[0].status,status)
  }
  await action('pause','Paused')
  await action('resume','Running')
  await action('fast','Review')
  await action('approve','Running')
  await action('fast','Waiting')
  await action('supply','Running')
  await action('fast','Review')
  await action('approve','Running')
  await action('fast','Review')
  await action('approve','Running')
  await action('fast','Complete')
  await post('runs',{...input,version:state.version,scenario:5,manual:false})
  await new Promise(resolve=>server.close(resolve))
  await start(15)
  for(let i=0;i<80;i++){
   state=await get()
   if(state.runs[0].status==='Complete')break
   await new Promise(resolve=>setTimeout(resolve,40))
  }
  assert.equal(state.runs[0].status,'Complete')
  assert.equal(state.runs[0].messages.filter(m=>m.i===21).length,1)
  assert.equal(state.runs.length,2)
  console.log('HTTP routes, review gates, version conflicts, restart and background processing passed')
 }finally{
  server?.close()
  fs.rmSync(dir,{recursive:true,force:true})
 }
}
run().catch(error=>{console.error(error);process.exitCode=1})
