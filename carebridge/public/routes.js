bpTabs.splice(1,0,['routes','Frontend routes'])
const beforeRoutes=roleArchitecture
const routeModules=JSON.parse(bp.files['ui/apps/web/features/records/catalog.json'])
const routeLayers=[
 ['Atoms','Button, Input, Label','packages/ui/src/atoms/index.tsx'],
 ['Molecules','TextField','packages/ui/src/molecules/text-field.tsx'],
 ['Organisms','RecordGrid','packages/ui/src/organisms/record-grid.tsx'],
 ['Templates','WorkspacePage','packages/ui/src/templates/workspace.tsx'],
 ['Pages','Module list','apps/web/app/[module]/page.tsx']
]
function routeSource(f){guideFile='ui/'+f;bpSwitch('ui');document.getElementById('ui-code').scrollIntoView({block:'center'})}
function routeEntry(type,title,path,sample,file,method,api){
 const i=bp.endpoints.findIndex(e=>e.path===api&&e.method===method)
 return {type,title,path,sample,file:'apps/web/app/'+file+'page.tsx',i,ep:bp.endpoints[i]}
}
const routeEntries=[
 routeEntry('Overview','Operations','/','/',''),
 routeEntry('Overview','Enquiry pipeline','/crm','/crm/','crm/','GET','/api/v1/leads'),
 routeEntry('Create','New enquiry','/leads/new','/leads/new/','leads/new/','POST','/api/v1/leads'),
 ...routeModules.flatMap(m=>[
 routeEntry('List',m.title,'/'+m.slug,'/'+m.slug+'/','[module]/','GET',m.api),
 routeEntry('Detail',m.title,'/'+m.slug+'/[id]','/'+m.slug+'/'+m.rows[0].id+'/','[module]/[id]/','GET',m.api+'/{id}')
 ])]
function routeFilter(){
 const val=id=>document.getElementById(id).value
 const q=val('fr-query').toLowerCase().trim(),role=val('fr-role'),type=val('fr-type')
 const rows=routeEntries.filter(r=>(!role||r.ep?.roles.includes(role))&&(!type||type===r.type)&&[r.path,r.title,r.file,r.ep?.permission,r.ep?.path].join(' ').toLowerCase().includes(q))
 document.getElementById('fr-count').textContent=rows.length+' of '+routeEntries.length+' routes'
 document.getElementById('fr-body').innerHTML=rows.map(({type,title,path,sample,file,i,ep})=>`<tr>
 <td><strong>${esc(title)}</strong><br>${type}</td>
 <td><a href="/frontend${sample}"><code>${esc(path)}</code> ↗</a><br><button class="bp-route" onclick="routeSource('${file}')">${file.slice(13)}</button></td>
 <td>${ep?`<button class="bp-route" onclick="bpEndpoint=${i};bpSwitch('api')">${ep.method} ${esc(ep.path)}</button><br><code>${esc(ep.permission)}</code>`:'Fixture counts'}</td>
 <td>${ep?ep.roles.filter(x=>!role||x===role).map(x=>esc(bp.roles[x]||x)+(ep.scopes?.[x]?' · '+esc(ep.scopes[x]):'')).join('<br>'):'Demo only'}</td></tr>`).join('')||'<tr><td colspan="4">No matching routes. Clear your search or change filters.</td></tr>'
}
roleArchitecture=function(){
 if(bpTab!=='routes')return beforeRoutes()
 setTimeout(()=>{if(document.getElementById('fr-body'))routeFilter()},0)
 return head('Frontend routes','Next.js App Router · 21 modules · Shared list, detail and pipeline pages','<a class="btn primary" href="/frontend/">Open Next.js workspace ↗</a>'+bpDownload('CareBridge-Atomic-UI.zip','Download source'))+
 `<div class="bp-tabs">${bpTabs.map(([k,v])=>`<button class="${bpTab===k?'active':''}" onclick="bpSwitch('${k}')">${esc(v)}</button>`).join('')}</div>
 <section class="bp-setup-card"><h2>Atomic design</h2><p>Choose a layer to inspect its source in the UI guide.</p>
 <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px">${routeLayers.map(([label,example,file])=>`<button class="btn" style="display:block;height:auto;text-align:left;padding:12px" onclick="routeSource('${file}')"><strong>${label}</strong><br><small>${example}</small></button>`).join('')}</div>
 </section><section class="bp-setup-card" style="margin-top:16px"><h2>Page directory</h2>
 <p>Open a route to try it under /frontend. Detail links use the first sample record. Select a file to inspect the page or an endpoint to review its contract. Permissions describe the planned API. These public previews use fictional data and have no session checks.</p>
 <div class="actionrow" style="flex-wrap:wrap;margin:16px 0"><input class="btn" type="search" placeholder="Search pages or permissions" aria-label="Search routes" id="fr-query" oninput="routeFilter()">
 <select class="btn" aria-label="Page type" id="fr-type" onchange="routeFilter()"><option value="">All page types</option>${['Overview','List','Detail','Create'].map(v=>'<option>'+v+'</option>').join('')}</select>
 <select class="btn" aria-label="Role" id="fr-role" onchange="routeFilter()"><option value="">All roles</option>${Object.entries(bp.roles).map(([k,v])=>`<option value="${esc(k)}">${esc(v)}</option>`).join('')}</select><span id="fr-count"></span></div>
 <div class="bp-table-scroll"><table class="bp-table"><thead><tr><th>Page</th><th>Route &amp; source</th><th>API &amp; permission</th><th>Role &amp; scope</th></tr></thead><tbody id="fr-body"></tbody></table></div></section>`
}
render()
