const root=document.getElementById('solo'),panel=document.getElementById('panel')
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+icons[k]+'</svg>'
const button=(label,action,cls='')=>`<button class="${cls}" onclick="${action}">${label}</button>`
const link=(path,label,cls='')=>`<a class="${cls}" href="/${path}/" onclick="if(!event.ctrlKey&&!event.metaKey){event.preventDefault();go('${path}')}">${label}</a>`
const badge=(v)=>`<span class="badge ${['Running','Complete','Done','Allowed'].includes(v)?'good':['Failed','Blocked','Rejected','Declined'].includes(v)?'bad':['Waiting','Review'].includes(v)?'warn':''}">${esc(v)}</span>`
const stamp=t=>t>=1440?'Day '+(1+Math.floor(t/1440))+' · '+Math.floor(t%1440/60)+'h':t>=60?'+'+Math.floor(t/60)+'h '+t%60+'m':'+'+t+'m'
const blank=msg=>'<p class="empty">'+msg+'</p>'
const header=(title,sub,actions='')=>`<div class="heading"><div><h1>${title}</h1><p>${sub}</p></div><div class="actions">${actions}</div></div>`
const card=(title,body,right='')=>`<section><div class="top"><h2>${title}</h2>${right}</div>${body}</section>`
const details=values=>Object.entries(values).map(([k,v])=>`<div class="pair"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')
const options=(list,value)=>list.map((x,i)=>`<option value="${i}" ${i===value?'selected':''}>${esc(x)}</option>`).join('')
let state={runs:[],rules:[],serial:1000,version:-1},busy=false,volatile=false
let draft=false
async function sync(route='state',body){
 if(busy){if(body)setTimeout(()=>sync(route,body),100);return}
 busy=true
 try{
  const response=await fetch('/api/demo/'+route,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...body,version:state.version})}:{cache:'no-store'})
  if(!response.ok){
   if(response.status===409){modal('State changed','<p>The worker advanced or this rule already exists. Check the latest state and try again.</p>');return}
   throw Error('Worker unavailable')
  }
  const next=await response.json()
  const changed=volatile||next.version!==state.version
  volatile=false
  if(!changed)return
  const first=state.version<0
  state=next
  if(route==='runs'||['Running','Review','Waiting','Failed','Paused'].includes(state.runs[0]?.status))draft=false
  if(first||body||['automation','approvals','automation/failures','inbox','usage','automation/runs','agents'].includes(page))draw()
 }catch{
  if(!volatile){volatile=true;draw()}
 }finally{busy=false}
}
function readPath(){return location.pathname.replace(/^\//,'').replace(/\/$/,'')}
let page=readPath(),preview=makeRun(1001),query='',type='All'
const current=()=>draft?preview:state.runs[0]||preview
const active=()=>['Running','Review','Waiting','Failed','Paused'].includes(current().status)
function go(path,push=true){
 if(panel.open)panel.close()
 if(push)history.pushState({},'','/'+path+'/')
 root.querySelector('aside')?.classList.remove('open');page=path;query='';type='All';draw();scrollTo(0,0)
}
onpopstate=()=>go(readPath(),false)
function modal(title,content){
 panel.innerHTML=`<div class="top"><h2>${esc(title)}</h2>${button(icon('close')+'Close','panel.close()')}</div>${content}`
 if(!panel.open)panel.showModal()
 panel.scrollTop=0
}
function start(){
 if(active())return
 const {profile,scenario,manual,channel}=preview
 sync('runs',{profile,scenario,manual,channel})
}
function act(action){sync('runs/action',{id:current().id,expected:current().status,action})}
function fresh(){
 if(active())return
 preview=makeRun(state.serial+1)
 draft=true
 go('automation')
}
function change(field,value){preview[field]=value;draw()}
function controls(r){
 const s=r.status
 if(s==='Ready')return button('▶ &nbsp; Start demo','start()','primary')
 if(!active())return button(icon('plus')+'New journey','fresh()','primary')
 return (s==='Running'?button('Pause',"act('pause')"):s==='Paused'?button('Resume',"act('resume')",'primary'):'')+
 (['Running','Paused'].includes(s)?button('Finish now',"act('fast')"):'')+button('Stop',"act('stop')",'quiet')
}
function intervention(r){
 const s=r.status
 const actions={Review:button('Approve',"act('approve')",'primary')+button('Reject',"act('reject')"),Waiting:button('Supply sample referral',"act('supply')",'primary'),Failed:button('Retry now',"act('retry')",'primary')}
 if(!actions[s])return ''
 return `<div class="attention"><div><b>${stages[r.i][2]}</b><p>${esc(r.log.at(-1).msg)} ${s==='Failed'?'Automatic retry in a few seconds.':''}</p></div><div class="actions">${actions[s]}</div></div>`
}
function setup(r){
 return `<div class="setup"><label>Fictional enquiry<select onchange="change('profile',+this.value)">${options(profiles.map(p=>p[0]+' · '+p[2]),r.profile)}</select></label><label>Scenario<select onchange="change('scenario',+this.value)">${options(scenarios,r.scenario)}</select></label><label>Decisions<select onchange="change('manual',this.value==='1')">${options(['Hands-free','Review approvals'],+r.manual)}</select></label><label>Channel<select onchange="change('channel',this.value)"><option>WhatsApp</option><option ${r.channel==='Email'?'selected':''}>Email</option></select></label></div>`
}
function journey(r){
 return phases.map((p,j)=>{
  const steps=stages.map((s,i)=>s[0]===j?i:-1).filter(i=>i>=0),done=steps.filter(i=>i<r.i).length
  const now=steps.includes(r.i),full=steps.length===done
  return `<button class="phase ${full?'finished':now?'now':''}" onclick="phaseInfo(${j})"><span class="num">${full?icon('check'):j+1}</span><div><b>${p}</b><small>${full?'Completed':now?stages[r.i][2]:stages[steps[0]][2]}</small></div><small>${done}/${steps.length}</small></button>`
 }).join('')
}
function phaseInfo(j){
 modal(phases[j],stages.map(([p,a,t,ev,key,desc],i)=>p!==j?'':`<div class="item"><b>${i+1}. ${t}</b><p>${agents[a][0]} · ${desc}</p>${apiLink(key)}</div>`).join(''))
}
function apiLink(key){
 const e=byKey(key)
 return e?button(esc(e.method+' '+e.path)+' ↗',"inspect("+api.indexOf(e)+")",'route'):''
}
function logList(r,all=false){
 return r.log.length?[...r.log].reverse().slice(0,all?1000:5).map((l,j)=>`<button class="event" onclick="eventInfo(${r.id},${r.log.length-1-j})"><span class="agent">${icon(agents[stages[l.i][1]][1])}</span><div><b>${esc(l.action)}</b><small>${agents[stages[l.i][1]][0]} · ${esc(l.msg)}</small></div><small>${stamp(l.time)}</small></button>`).join(''):blank('When you start, each action appears here with its API contract.')
}
const findRun=id=>state.runs.find(r=>r.id===id)
function eventInfo(id,j){
 const r=findRun(id),l=r.log[j],e=byKey(l.key)
 modal(l.action,`<p>${esc(l.msg)}</p>${details({'Run':id,'Demo time':stamp(l.time),Agent:agents[stages[l.i][1]][0],Result:l.status,'Action key':id+'-'+l.i+'-'+l.key})}<h3>Related API contract</h3><p>A simulated event. The demo worker ran locally. The production endpoint was not called.</p>${contract(e)}`)
}
function inspect(i){modal('API contract',contract(api[i]))}
function contract(e){
 const x=e.fx
 return `<div class="code">${e.method} ${esc(e.path)}</div><p>${esc(e.description)}</p>${details({'Permission':e.permission,'Actor':e.roles.join(', ')||'Dedicated public or webhook guard','Body':e.request.map(f=>f.name+(f.required?' *':'')).join(', ')||'None','Response':e.response})}<p>${esc(e.workflow)} ${esc(x.note)}</p><h3>Request guide</h3><p>${e.roles.includes('SERVICE')?'Internal worker identity only.':e.roles.length?'Use the session cookie and X-Organization-Id. Validate membership before reading records.':e.path.includes('webhooks')?'Verify the provider signature against the raw body.':'Resolve the organization from the trusted intake domain.'} ${e.idempotency||e.extra&&e.method!=='GET'?'Reuse the same Idempotency-Key for retries.':''}</p>${e.request.length?details(Object.fromEntries(e.request.map(f=>[f.name,(f.type||'Action input')+(f.required?' · required':' · optional')]))):''}<p>${esc(e.errors||'Reject invalid input, missing permissions and stale versions.')}</p><h3>Proposed table effects</h3>${details(Object.fromEntries(['guard','read','insert','update','remove','conditional'].filter(k=>x[k]?.length).map(k=>[k,x[k].join(', ')])))}<h3>Confirmation</h3>${x.templates.map(templateView).join('')||'<p>No automatic external confirmation.</p>'}`
}
function templateView(n){return `<details><summary>${esc(n.subject)} · ${esc(n.to)}</summary><p>${esc(n.when)}</p><h4>Short message</h4><pre>${esc(n.message||'Email only')}</pre><h4>Email</h4><pre>${esc(n.email)}</pre></details>`}
function ownerSummary(r){
 const all=state.runs.filter(x=>x.status!=='Ready'&&new Date(x.started).toDateString()===new Date().toDateString())
 if(!all.length)return ''
 const tasks=all.flatMap(v=>Object.keys(v.records).filter(k=>k.startsWith('Task ')).map(k=>[v,k]))
 return card('Today’s owner summary',details({'Enquiries':all.length,'Closed journeys':all.filter(x=>x.status==='Complete').length,'Steps awaiting you':all.filter(x=>['Review','Waiting'].includes(x.status)).length,'Simulated receipts':money(all.reduce((sum,x)=>sum+(x.records.Payment?.startsWith('Captured')?profiles[x.profile][3]:0),0)),'Open tasks':tasks.filter(([v,k])=>!v.done?.includes(k)).length})+
 tasks.map(([v,k])=>`<div class="item spread"><span>#${v.id} · ${esc(v.records[k])}</span>${v.done?.includes(k)?badge('Done'):button('Mark done','completeTask('+v.id+','+Number(k.slice(5))+')')}</div>`).join(''),link('usage','Usage →','text'))
}
function completeTask(id,key){sync('tasks/complete',{id,key})}
function dashboard(){
 const r=current(),ready=r.status==='Ready',person=profiles[r.profile]
 return header('Solo command centre','Follow one enquiry from first contact to post-visit support.',link('automation/guide',icon('file')+'How it works','btn'))+
 `<div class="hero"><div class="heading"><div><div class="eyebrow">JOURNEY ${r.id} &nbsp; / &nbsp; ${r.manual?'REVIEW MODE':'HANDS-FREE'}</div><h2>${person[0]} <span>· ${person[1]}</span></h2><p>${person[2]} · ${scenarios[r.scenario]}</p></div><div class="actions">${controls(r)}</div></div>
 ${ready?setup(r):`<div class="track"><div style="width:${r.i/stages.length*100}%"></div></div><div class="spread">${badge(r.status)} <span>${r.i} of ${stages.length} steps · ${stamp(r.offset)}</span></div>`}
 </div>${intervention(r)}
 <div class="metrics">${[['Steps complete',r.i+' / 30','tasks'],['Messages',r.messages.length,'message'],['Provider replies',r.records['Maple Centre']?2:0,'building'],['Balance',r.records.Balance||'—','wallet']].map(([a,b,c])=>`<div><small>${icon(c)}${a}</small><strong>${b}</strong></div>`).join('')}</div>
 <div class="columns">${card('Patient journey',journey(r),badge(r.status))}
 <div>${card('Activity stream',ready?`<div class="intro"><h3>Try a 35-second walkthrough</h3><p>Choose a scenario and start the demo. The clock skips waiting time. Open any stage to see its workflow and API calls.</p><p>Hands-free mode uses scripted decisions for patients, providers and independent reviewers.</p>${link('automation/workflows','Explore all 30 steps →','text')}</div>`:logList(r),r.log.length?button('Full trace','trace('+r.id+')','text'):'')}
 ${card('Case record',Object.keys(r.records).length?details(Object.fromEntries(Object.entries(r.records).filter(([key])=>!key.startsWith('Task ')))):details({Source:r.channel,Language:person[4],Service:person[2],Destination:'India'}),link('inbox','Inbox →','text'))}</div></div>${ownerSummary(r)}`
}
function trace(id){const r=findRun(id);modal('Journey '+id,details(r.records)+logList(r,true))}
function historyView(){
 return header('Run history','The last 30 journeys on this local server.',link('automation','Command centre','btn'))+card('Journeys',state.runs.filter(r=>r.status!=='Ready').map(r=>`<div class="item spread"><div><b>#${r.id} · ${profiles[r.profile][0]}</b><small>${scenarios[r.scenario]} · ${r.i}/30 steps · ${new Date(r.started).toLocaleString()}</small></div>${badge(r.status)}${button('Inspect','trace('+r.id+')')}</div>`).join('')||blank('Start a journey to create your first trace.'))
}
function oversight(approval){
 const r=current(),logs=state.runs.flatMap(v=>v.log.filter(l=>approval?stages[l.i][6]&&l.key==='approval_requests.decide':['Failed','Waiting','Blocked','Ignored','Declined'].includes(l.status)).map(l=>[v,l])).sort((a,b)=>b[0].id-a[0].id||b[1].time-a[1].time)
 return header(approval?'Approvals':'Exceptions',approval?'Review mode pauses at conversion, provider sharing and quotation release.':'A missing referral pauses work. A timeout retries once. Consent refusal stops sharing.',link('automation','Back to journey','btn'))+(approval===(r.status==='Review')?intervention(r):'')+card('Decision log',logs.map(([v,l])=>`<div class="item"><b>#${v.id} · ${stages[l.i][2]}</b> ${badge(l.status)}<p>${esc(l.msg)}</p>${apiLink(l.key)}</div>`).join('')||blank('No events yet. Choose a scenario on the command centre.'))
}
function workflows(){
 return header('Workflow builder','Add optional owner actions. Core checks stay in place.',link('automation','Test a run','btn'))+
 card('When an event occurs',`<form class="setup" onsubmit="addRule(event)"><label>Trigger<select name="trigger">${options(stages.map(s=>s[3]),0)}</select></label><label>Action<select name="action"><option>Owner task</option><option>Email</option><option>WhatsApp</option></select></label><button class="primary">Save rule</button></form><p>Applies to future journeys. All messages go to a simulated owner inbox.</p>${state.rules.map(r=>`<div class="item spread"><b>${esc(r.trigger)} → ${esc(r.action)}</b>${badge(r.enabled?'Enabled':'Off')}${button(r.enabled?'Disable':'Enable','toggleRule('+r.id+')')}${button('Remove','removeRule('+r.id+')','quiet')}</div>`).join('')}`)+
 card('Core journey · 30 steps',stages.map(([p,a,t,event,key,description,gate],i)=>`<div class="item"><small>${phases[p]} / ${agents[a][0]} · ${event}</small><b>${i+1}. ${t}</b> ${gate?badge('Review'):''}<p>${description}</p>${apiLink(key)}</div>`).join(''))
}
function addRule(e){
 e.preventDefault()
 const data=new FormData(e.target),trigger=stages[+data.get('trigger')][3],action=data.get('action')
 if(state.rules.some(r=>r.trigger===trigger&&r.action===action))return modal('Already configured','<p>This action already exists for the selected event.</p>')
 sync('workflows',{trigger,action})
}
function toggleRule(id){sync('workflows/toggle',{id})}
function removeRule(id){sync('workflows/remove',{id})}
function apiRows(){
 const list=api.filter(e=>(type==='All'||type===e.method||type==='Automation'&&e.extra)&&[e.path,e.permission,e.description,...['read','insert','update','conditional','remove'].flatMap(k=>e.fx[k]||[])].join(' ').toLowerCase().includes(query.toLowerCase().trim()))
 return `<p>${list.length} contracts · Select an operation for permissions, fields and database effects.</p>`+list.map(e=>`<button class="operation" onclick="inspect(${api.indexOf(e)})">${badge(e.method)}<div><b>${esc(e.path)}</b><small>${esc(e.permission)} · ${e.extra?'Proposed extension':esc(e.group)}</small></div>${icon('chevron')}</button>`).join('')
}
function filterApi(){document.getElementById('results').innerHTML=apiRows()}
function explorer(){
 return header('API explorer','202 existing contracts and 17 proposed automation operations. These contracts describe planned endpoints. The local worker uses /api/demo.', '<a class="btn" href="/#api-effects">CRM blueprint ↗</a>')+card('Route directory',`<div class="actions"><input type="search" placeholder="Route, table or permission" aria-label="Filter API routes" value="${esc(query)}" oninput="query=this.value;filterApi()"><select aria-label="Method" onchange="type=this.value;filterApi()">${['All','GET','POST','PATCH','Automation'].map(s=>'<option '+(type===s?'selected':'')+'>'+s+'</option>').join('')}</select></div><div id="results">${apiRows()}</div>`,'<a href="/automation/contracts.json" download class="text">Download JSON ↓</a>')
}
function guide(){
 return header('System guide','How the simulator works and how the proposed production stack fits together.',link('automation','Start demo','btn primary'))+
 card('Operator handbook',playbook.map(([t,d],i)=>`<details ${i===0?'open':''}><summary>${i+1}. ${t}</summary><p>${d}</p></details>`).join(''))+
 card('Workflow map',phases.map((v,i)=>button((i+1)+'. '+v+' ↗','phaseInfo('+i+')','map')).join(''),link('automation/workflows','Step-by-step →','text'))+
 card('Architecture & technologies',stack.map(([t,job,d,g])=>`<div class="item"><b>${t}</b> ${badge(g)}<p>${job} · ${d}</p></div>`).join(''),link('integrations','Connectors →','text'))+
 card('Proposed automation tables','<p>Suggested columns for the extension. These tables have no live database connection. Scope children through their parent and enforce one action key per run and step.</p>'+details(extensionTables))+
 card('Frontend routes',routes.concat('automation/workflows/new').map(p=>`<div class="pair">${link(p,'/'+p,'text')}<b>${pages[p]?.[0]||'Add an automation'}</b></div>`).join(''))+
 card('CRM reference',`<div class="actions"><a class="btn" href="/#auth-flow">Organization & roles ↗</a><a class="btn" href="/#api-effects">Table effects ↗</a>${link('automation/api','API explorer','btn')}<a class="btn" href="/frontend/">Next.js pages ↗</a></div>`)
}
function widgets(){
 const r=current()
 switch(page){
 case 'automation':return dashboard()
 case 'automation/runs':return historyView()
 case 'automation/workflows':case 'automation/workflows/new':return workflows()
 case 'automation/failures':return oversight(false)
 case 'approvals':return oversight(true)
 case 'automation/api':return explorer()
 case 'automation/guide':return guide()
 case 'agents':return header('AI agents','Seven scripted roles. Expand a role to inspect its actions and proposed permissions.')+agents.map(([name,ic,job,limit],a)=>card(icon(ic)+name, '<p>'+job+'</p><details><summary>Tools and limits</summary><p>'+limit+'</p>'+[...new Set(stages.filter(s=>s[1]===a).map(s=>s[4]))].map(apiLink).join(' ')+'</details>',badge(r.log.filter(l=>stages[l.i][1]===a).length+' events'))).join('')
 case 'inbox':return header('Inbox','Simulated outgoing messages across all runs. No external delivery.',link('templates','Message templates','btn'))+card('Outbox',state.runs.flatMap(v=>[...v.messages].reverse().map(m=>`<div class="item"><small>#${v.id} · ${stamp(m.time)} · ${agents[stages[m.i][1]][0]}</small><b>${esc(m.to)}</b> ${badge(m.channel)}<p>${esc(m.body)}</p></div>`)).join('')||blank('Start the demo to see simulated deliveries.'))
 case 'templates':return header('Templates','Production examples with placeholders. The simulator uses short fixture messages.')+card('Account emails',templateView(cbImpact.verification)+templateView(cbImpact.reset))+api.filter(e=>e.fx.templates.length).map(e=>card(esc(e.permission),e.fx.templates.map(templateView).join(''),button('Contract','inspect('+api.indexOf(e)+')','text'))).join('')
 case 'integrations':return header('Integrations','Offline demo. No keys required. These production components are documented only.',link('automation/guide','System guide','btn'))+card('Technology map',stack.map(([name,job,d,group])=>`<div class="item"><b>${name}</b> ${badge(group==='Optional'?'Optional':'Disconnected')}<p>${job} · ${d}</p></div>`).join(''))
 case 'usage':return header('Usage','Counts from retained local runs. No provider or model charges.')+card('Activity',details({Journeys:state.runs.filter(v=>v.status!=='Ready').length,Completed:state.runs.filter(v=>v.status==='Complete').length,Events:state.runs.flatMap(v=>v.log).length,Retries:state.runs.reduce((n,v)=>n+v.retry,0),'Model tokens':0,'External spend':'$0.00'}))+card('Simulated delivery volume',details(Object.fromEntries(['WhatsApp','Email','Portal'].map(c=>[c,state.runs.flatMap(v=>v.messages).filter(m=>m.channel===c).length]))))
 default:return dashboard()
 }
}
function draw(){
 const menuOpen=!!root.querySelector('aside.open')
 const name=pages[page]?.[0]||'Workflow builder'
 document.title=name+' · CareBridge'
 root.innerHTML=`<aside><a href="/" class="brand">${icon('bridge')}CareBridge</a><small class="group">SOLO FOUNDER</small><nav>${routes.map((p,i)=>(i===5?'<small class="group">OPERATIONS</small>':i===10?'<small class="group">DEVELOPER</small>':'')+link(p,icon(pages[p][1])+pages[p][0],p===page?'chosen':'')).join('')}</nav><a class="return" href="/">${icon('back')}Main CRM</a></aside>
 <main><div class="bar"><button class="menu" aria-label="Toggle navigation" onclick="document.querySelector('aside').classList.toggle('open')">${icon('menu')}</button><b>CareBridge India</b> / ${name}<span>● &nbsp; Demo only</span></div>
 <div class="content">${volatile?'<p>Local worker offline. Run node carebridge/scripts/start.cjs on your computer.</p>':''}${widgets()}<footer>Fictional records · Scripted decisions · No live payments or messages</footer></div></main>`
 if(menuOpen)root.querySelector('aside')?.classList.add('open')

}
sync()
setInterval(()=>sync(),900)
