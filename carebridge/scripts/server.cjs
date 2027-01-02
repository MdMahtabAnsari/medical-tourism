const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')
const {makeRun, tick, stages, scenarios, profiles} = require('../public/automation/engine.js')
const root = path.resolve(__dirname,'../dist')
const mime = {html:'text/html',js:'text/javascript',css:'text/css',json:'application/json',txt:'text/plain',zip:'application/zip',woff2:'font/woff2',svg:'image/svg+xml'}
const active = r => ['Running','Failed','Review','Waiting','Paused'].includes(r?.status)
const integer = (i,list) => Number.isInteger(i) && i>=0 && i<list.length
const allowed = {
 Running:['pause','fast','stop'], Paused:['resume','fast','stop'],
 Review:['approve','reject','stop'], Waiting:['supply','stop'], Failed:['retry','stop']
}

function command(state,route,input) {
 const r=state.runs[0]
 if(route==='runs'){
  if(active(r))return 409
  const {profile,scenario,manual,channel}=input
  if(!integer(profile,profiles)||!integer(scenario,scenarios)||typeof manual!=='boolean'||!['Email','WhatsApp'].includes(channel))return 400
  const run=makeRun(++state.serial,profile,scenario,manual,channel,state.rules)
  state.runs.unshift(run)
  state.runs.splice(30)
  run.status='Running'
  tick(run)
 }else if(route==='workflows'){
  const {trigger,action}=input
  if(!stages.some(s=>s[3]===trigger)||!['Owner task','WhatsApp','Email'].includes(action))return 400
  if(state.rules.some(v=>v.trigger===trigger&&v.action===action))return 409
  state.rules.push({id:++state.ruleId,trigger,action,enabled:true})
 }else if(route==='workflows/toggle'||route==='workflows/remove'){
  const rule=state.rules.find(x=>x.id===input.id)
  if(!rule)return 404
  if(route.endsWith('toggle'))rule.enabled=!rule.enabled
  else state.rules=state.rules.filter(x=>x!==rule)
 }else if(route==='tasks/complete'){
  const item=state.runs.find(x=>x.id===input.id),key='Task '+input.key
  if(!item?.records[key])return 404
  item.done=[...new Set([...(item.done||[]),key])]
 }else if(route==='runs/action'){
  const {id,action}=input
  if(!r||r.id!==id||!allowed[r.status]?.includes(action))return 409
  if(action==='pause')r.status='Paused'
  else if(action==='resume')r.status='Running'
  else if(action==='stop')r.status='Stopped'
  else if(action==='fast'){
   r.status='Running'
   while(r.status==='Running')tick(r)
  }else tick(r,action)
 }else return 404
 return 200
}

module.exports = function createServer({dir=path.resolve(__dirname,'../.data'),interval=1150}={}){
 fs.mkdirSync(dir,{recursive:true})
 const file=path.join(dir,'journeys.json')
 let state=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):{serial:1000,ruleId:0,version:0,runs:[],rules:[]}
 function commit(next){
  next.version++
  const r=next.runs[0]
  if(r && r.status==='Failed'&&!r.retryAt)r.retryAt=Date.now()+6500
  fs.writeFileSync(file+'.tmp',JSON.stringify(next),{mode:0o600})
  fs.renameSync(file+'.tmp',file)
  state=next
 }
 const fees=require('../public/payment-demo/engine.js')
 let billing=fees.start()
 const timer=setInterval(()=>{
  const r=state.runs[0]
  if(!r||!(r.status==='Running'||r.status==='Failed'&&r.retryAt<=Date.now()))return
  const next=structuredClone(state)
  try{tick(next.runs[0],r.status==='Failed'?'retry':undefined);commit(next)}
  catch(error){console.error('Worker failed',error.message)}
 },interval)
 timer.unref()
 const server=http.createServer(async(req,res)=>{
  function send(code,body){
   res.writeHead(code,{'Content-Type':'application/json','Cache-Control':'no-store'})
   res.end(JSON.stringify(body))
  }
  try{
   const host='127.0.0.1:'+server.address().port
   if(req.headers.host!==host||req.headers.origin&&req.headers.origin!=='http://'+host)return send(403,{error:'Loopback only'})
   const url=new URL(req.url,'http://'+host)
   if(url.pathname.startsWith('/api/demo/')){
    const route=url.pathname.slice(10)
    if(req.method==='GET'&&route==='billing/state')return send(200,billing)
    if(req.method==='GET'&&route==='state')return send(200,state)
    if(req.method!=='POST'||req.headers['content-type']!=='application/json')return send(405,{error:'POST JSON required'})
    let body=''
    for await(const chunk of req){body+=chunk;if(body.length>4096)return send(413,{error:'Payload too large'})}
    const input=JSON.parse(body)
    if(!input||typeof input!=='object'||Array.isArray(input))return send(400,{error:'Expected an object'})
    if(route==='billing/reset'){billing=fees.start();return send(200,billing)}
    if(route.startsWith('billing/')){
     const op=Object.hasOwn(fees.routes,input.action)&&fees.routes[input.action]
     if(!op||route!=='billing/'+op[1])return send(404,{})
     return send(fees.apply(billing,input),billing)
    }
    if(input.version!==state.version&&!(route==='runs/action'&&['pause','fast','stop'].includes(input.action)&&input.expected==='Running'&&state.runs[0]?.status==='Running'))return send(409,{error:'Refresh and retry'})
    const next=structuredClone(state),code=command(next,route,input)
    if(code!==200)return send(code,{error:'Invalid command or state'})
    commit(next)
    return send(200,state)
   }
   if(!['GET','HEAD'].includes(req.method))return send(405,{error:'Read only'})
   const target=path.resolve(root,'.'+decodeURIComponent(url.pathname))
   if(target!==root&&!target.startsWith(root+path.sep))return send(404,{})
   let name=target
   if(fs.statSync(name).isDirectory()){
    if(!url.pathname.endsWith('/')){res.writeHead(308,{Location:url.pathname+'/'});return res.end()}
    name=path.join(name,'index.html')
   }
   const content=fs.readFileSync(name)
   res.writeHead(200,{'X-Content-Type-Options':'nosniff','Content-Type':mime[path.extname(name).slice(1)]||'application/octet-stream','Cache-Control':'no-cache'})
   res.end(content)
  }catch(error){
   send(error.code==='ENOENT'||error.code==='ENOTDIR'?404:error instanceof SyntaxError||error instanceof URIError?400:500,{error:'Request failed'})
  }
 })
 server.on('close',()=>clearInterval(timer))
 return server
}
