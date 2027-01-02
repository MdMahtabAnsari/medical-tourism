bpTabs.splice(0,0,['ui','UI guide'])
const priorBlueprint=roleArchitecture,previousModule=roleModule,priorDashboard=roleDashboard
let guideState='Ready',guideFile='ui/packages/ui/src/organisms/record-grid.tsx'
const guideFiles=Object.keys(bp.files).filter(x=>x.startsWith('ui/')).sort()
const guideLink='<button class="btn" onclick="bpTab=\'ui\';goto(\'architecture\')">'+I('code')+' UI guide</button>'
roleDashboard=function(){return (role==='Owner'?'<a class="btn primary" style="text-decoration:none;margin-bottom:10px" href="/automation/">Run solo founder demo →</a>':'')+(can('architecture')?'<div class="actionrow" style="justify-content:flex-end;margin-bottom:8px">'+guideLink+button('Frontend routes',null,"bpTab='routes';goto('architecture')",'primary')+'</div>':'')+priorDashboard()}
function viewText(c,r,k){
 if(c==='name')return String(safeRecord(k,r).name||r.id)
 if(['status','priority','consent','id'].includes(c))return String(r[c]??'')
 const tmp=document.createElement('template');tmp.innerHTML=display(c,r[c],r);return tmp.content.textContent.trim()
}
document.addEventListener('grid-ready',e=>{
 const host=e.target,k=host.dataset.module
 if(k==='sample'){
 const rows=[['LD-201','Emma Wilson','Canada','Qualified'],['LD-202','Oliver Grant','UK','Contacted'],['LD-203','Maya Reed','USA','New']].map(([id,name,country,status])=>({id,name,country,status}))
 host.config={label:'Example enquiries',columns:[{key:'name',label:'Enquiry'},{key:'country',label:'Country'},{key:'status',label:'Stage',kind:'status'}],rows:guideState==='Empty'?[]:rows,pageSize:2,loading:guideState==='Loading',error:guideState==='Error'?'Could not load enquiries.':'',onRetry:()=>{guideState='Ready';render()},onOpen:id=>{let r=rows.find(x=>x.id===id);modal('Sample enquiry','<p>'+esc(r.name)+' · '+esc(r.country)+'</p><p>'+esc(r.id)+' · '+esc(r.status)+'</p>')}}
 return
 }
 if(k!==page||!can(k))return
 const columns=roleColumns(k).map(key=>({key,label:labelMap[key]||key,kind:['priority','status','consent'].includes(key)?'status':['amount','balance','total','paid','base','price','commissionAmount'].includes(key)?'number':undefined}))
 const rows=rowsFor(k).map(r=>Object.fromEntries([['id',r.id],...columns.map(c=>[c.key,viewText(c.key,r,k)])]))
 host.config={label:conf[k].title,columns,rows,onOpen:id=>{if(page===k&&can(k)&&rowsFor(k).some(r=>r.id===id))setDetail(k,id)}}
})
roleModule=function(){
 if(!customElements.get('care-grid')||view==='board'||view==='calendar')return previousModule()
 const old=previousModule(),at=old.indexOf('<section class="card table-card">')
 if(at<0)return old
 const actions=(page==='leads'?button('Pipeline','kanban',"view='board';render()"):'')+(page==='appointments'?button('Calendar','calendar',"view='calendar';render()"):'')+(can(page,'X')?button('Export all permitted rows','download',"filter='';search='';exportCsv(page)"):'')
 return old.slice(0,at)+(actions?'<div class="actionrow" style="margin:12px 0;justify-content:flex-end">'+actions+'</div>':'')+'<care-grid style="display:block;min-width:0" data-module="'+esc(page)+'"></care-grid>'
}
function guideSource(file){guideFile=file;document.getElementById('ui-code').textContent=bp.files[file]}
roleArchitecture=function(){
 if(bpTab!=='ui')return priorBlueprint()
 const nav='<div class="bp-tabs">'+bpTabs.map(([k,v])=>'<button class="'+(bpTab===k?'active':'')+'" onclick="bpSwitch(\''+k+'\')">'+esc(v)+'</button>').join('')+'</div>'
 const parts=(bp.files['ui/ATOMIC-DESIGN.md']+'\n'+bp.files['ui/README.md']).split('## ').slice(1)
 return head('UI guide','Next.js App Router · shadcn/ui · Tailwind CSS · TypeScript',bpDownload('CareBridge-Atomic-UI.zip','Download UI workspace'))+nav+
 '<section class="bp-setup-card"><div class="bp-kicker">Component playground</div><div class="bp-detail-header"><div><h2>RecordGrid</h2><p>Try sorting, filtering, pagination and opening a sample enquiry. The CRM list views use this same component.</p></div><div class="actionrow">'+['Ready','Loading','Empty','Error'].map(s=>button(s,null,"guideState='"+s+"';render()",guideState===s?'primary':'')).join('')+'</div></div><care-grid style="display:block;margin-top:14px" data-module="sample"></care-grid></section>'+
 '<section class="bp-setup-card" style="margin:16px 0"><h2>Workspace and source</h2><p>Choose a file to see its implementation. Explore shared components and pages across 21 modules using fictional records.</p><select style="width:100%;max-width:100%;padding:10px" aria-label="UI source file" onchange="guideSource(this.value)">'+guideFiles.map(f=>'<option '+(f===guideFile?'selected':'')+'>'+esc(f)+'</option>').join('')+'</select><pre class="bp-code" style="max-height:340px"><code id="ui-code">'+esc(bp.files[guideFile])+'</code></pre></section>'+
 parts.map(part=>{const [title,...lines]=part.trim().split('\n');return '<details class="bp-setup-card" style="margin:10px 0"><summary style="cursor:pointer;font-weight:650">'+esc(title)+'</summary>'+lines.filter(Boolean).map(l=>'<p style="overflow-wrap:anywhere">'+esc(l)+'</p>').join('')+'</details>'}).join('')
}
render()
