const impactByRoute=new Map(window.cbImpact.catalog.map(x=>[x.method+' '+x.path,x]))
const impactOf=e=>impactByRoute.get(e.method+' '+e.path)
const flowTable=name=>bp.tables.find(t=>t.sql===name||t.name===name)
function tableLinks(names){
 return names.map(name=>{const t=flowTable(name);return `<button class="fx-table" onclick="bpOpenTable('${t.name}')">${esc(t.sql)}</button>`}).join(' ')
}
function notificationCards(items){
 return items.map(n=>`<div class="fx-notice"><b>${esc(n.subject)}</b><p>To ${esc(n.to)} · ${esc(n.when)}</p>${[['Short message',n.message],['Email','Subject: '+n.subject+'\n\n'+n.email]].filter(([,value])=>value).map(([label,value])=>`<details><summary>${label}</summary><pre>${esc(value)}</pre><button class="btn" onclick="copyNotice(this)">Copy ${label.toLowerCase()}</button></details>`).join('')}</div>`).join('')
}
async function copyNotice(button){
 try{await navigator.clipboard.writeText(button.previousElementSibling.textContent);toast('Template copied')}
 catch{toast('Select the template text to copy it')}
}
function impactPanel(e){
 const x=impactOf(e)
 const lines=[['Read',x.read],['Insert',x.insert],['Update',x.update],['Remove',x.remove],['Conditional',x.conditional]]
 return `<section class="fx-impact"><h3>Database impact</h3><p>Proposed success path · Select a table to inspect its schema.</p>
 ${lines.filter(([,v])=>v.length).map(([label,v])=>`<div class="fx-line"><b>${label}</b><div>${tableLinks(v)}</div></div>`).join('')}
 ${x.guard.length?`<details><summary>Session and organization checks · ${x.guard.length} tables</summary>${tableLinks(x.guard)}</details>`:''}
 ${e.method==='GET'?'<p>No business data changes. Access logging may apply separately.</p>':''}
 ${x.note?'<p>'+esc(x.note)+'</p>':''}
 <h3>Confirmation &amp; delivery</h3>
 ${x.templates.length?notificationCards(x.templates)+'<small>Queue a safe event in the transaction. Send after commit, once per recipient and event. Use approved channels and verified contacts only. Keep sensitive details inside the portal.</small>':'<p>No automatic confirmation for this operation. '+(e.method==='GET'?'Return the authorized response only.':'Show the result in the app. Do not announce an unconfirmed outcome.')+'</p>'}
 </section>`
}
const originalEndpointDetail=bpEndpointDetail
bpEndpointDetail=function(){
 const html=originalEndpointDetail(),marker='<h3>Request contract</h3>'
 return html.replace(marker,()=>impactPanel(bp.endpoints[bpEndpoint]||bp.endpoints[0])+marker)
}
const listOperations=bpEndpointItems
let noticeOnly=false
bpEndpointItems=function(){
 const q=bpQuery.trim().toLowerCase()
 const original=bpQuery
 bpQuery=''
 const candidates=listOperations()
 bpQuery=original
 return candidates.filter(([e])=>{
  const x=impactOf(e)
  return (!noticeOnly||x.templates.length)&&[e.method+' '+e.path,e.permission,e.description,...e.request.map(f=>f.name),...x.read,...x.insert,...x.update,...x.remove,...x.conditional,...x.templates.map(n=>n.subject)].join(' ').toLowerCase().includes(q)
 })
}
function showOperation(permission){
 const i=bp.endpoints.findIndex(e=>e.permission===permission)
 if(i<0)return
 noticeOnly=false;bpEndpoint=i;bpSwitch('api')
 document.getElementById('bp-detail')?.scrollIntoView({block:'start'})
}
function operationLink(permission){
 const e=bp.endpoints.find(e=>e.permission===permission)
 return `<button class="fx-route" onclick="showOperation('${permission}')">${esc(e.method+' '+e.path)} ↗</button>`
}
const steps=[
 ['Verify identity','Account holder','Register with an email and password, verify the address, then sign in. Better Auth checks the account and issues a session after any required second factor. A session identifies a user. Organization access is checked separately.',
 'user account verification session twoFactor',[], 'Sign-up creates a user and credential account. Verification marks the email verified. Sign-in creates a session. Configure verification and recovery email delivery before launch.'],
 ['Create organization','Trusted platform operator','A trusted operator verifies the organization and the first owner. Self-service organization creation is disabled. Create the organization and the verified user’s membership using a controlled setup job.',
 'organization member',[],'Create one membership per user and organization. Save legalName, displayName and company defaults directly on organization. Do not expose the setup job as an HTTP route.'],
 ['Activate first owner','Trusted platform operator','Run seedPolicy(orgId) to insert the default roles, permissions and grants. Run provision with bootstrapOwner enabled for the first verified owner. Record the operator and approval references.',
 'roles permissions rolePermissions principals roleAssignments member auditEvents',[],'The job activates the principal, assigns OWNER and sets member.role to owner. A second bootstrap is rejected. Owner transfer requires separate review.'],
 ['Invite a teammate','Owner or delegated admin','Select the organization, confirm the delegation limit and invite the intended email. Store the invitation with a neutral member role. The requested job role is a proposal until approved.',
 'invitation organization member',['principals.invite'],'An invitation creates no active access. Send its private acceptance link only to the intended recipient.'],
 ['Accept invitation','Invited user','Sign in with the verified invited address. Check the invitation’s organization, email, pending state and expiry before acceptance. Reject used or mismatched links.',
 'user session invitation member',[],'Accepting creates the neutral membership and marks the invitation accepted. Resolve or create an invited principal in a controlled service before assigning a role.'],
 ['Assign role','Owner or delegated admin','Obtain independent approval, verify recent MFA and check the target membership. The controlled service validates the requested role and organization. An admin cannot promote themselves or grant owner.',
 'member principals roles roleAssignments auditEvents',['principals.assign_role','roles.grant_permission','roles.revoke_permission'],'For example, set member.role to coordinator and activate COORDINATOR for that principal in this organization. Revoke the old assignment. Only the owner can create roles or change role permissions. A grant specifies an action, record scope and visible fields. Custom grants require matching code permissions. Refresh sessions and cached access.'],
 ['Create a custom role','Active owner','Create an intake role with leads.read. The approved provisioning job binds its ID to the sales template and sets member.role.',
 'organizationRole member roleAssignments roles',['ac.create','ac.update','principals.assign_role'],'Custom permissions can only narrow the approved CRM template.'],
 ['Choose a team','Active owner','Create a team and add active staff. Assign leads to this team and explicitly approve TEAM scope for team-based reads.',
 'team teamMember leads session',['team.create','member.update','session.select_team'],'Selecting a team changes the session. The lead query checks actual membership.'],
 ['Check each request','NestJS guard and service','The frontend selects an organization and sends its ID with the session. The server verifies the user, matching membership, active principal and valid assignment. Both policies must grant the same action on the same role.',
 'session user member organizationRole team teamMember principals roles roleAssignments rolePermissions permissions',['system.context','leads.read'],'Apply record scope and allowed fields before returning data. Missing authentication gives 401. A missing grant gives 403. Hide out-of-scope records where required. Recheck on every organization switch.'],
 ['Revoke access','Owner or delegated admin','Suspend the target principal and revoke their assignments in the selected organization. Audit the change, invalidate sessions and cached permissions, and refuse subsequent requests.',
 'principals roleAssignments auditEvents session',['principals.suspend'],'Keep historical membership and unrelated organization assignments. Require a fresh access check before returning any data.']
]
let flowIndex=0,flowOrg=0,flowAssigned=true
function flowStep(n){flowIndex=n;render();document.getElementById('flow-body')?.scrollIntoView({block:'nearest'})}
function flowExample(){
 const role=['SALES_EXECUTIVE','CRM_MANAGER',null][flowOrg]
 const grant=bp.grants.find(g=>g.role===role&&g.permission==='leads.read')
 const ok=grant&&(grant.scope==='ORGANIZATION'||(grant.scope==='ASSIGNED'&&flowAssigned))
 return `<section class="bp-setup-card fx-example"><div class="bp-kicker">Try an access check</div><h2>One user, three organizations</h2><p>Alex opens a lead in the selected organization. This example assumes a verified session and a matching role assignment wherever Alex is a member.</p>
 <div class="fx-options">${['CareBridge India','CareBridge UK','CareBridge Canada'].map((v,i)=>`<button class="btn ${flowOrg===i?'primary':''}" aria-pressed="${flowOrg===i}" onclick="flowOrg=${i};render()">${v}</button>`).join('')}</div>
 <label><input type="checkbox" ${flowAssigned?'checked':''} onchange="flowAssigned=this.checked;render()"> Lead assigned to Alex</label>
 <p class="fx-verdict ${ok?'':'fx-denied'}" role="status"><strong>${ok?'Allowed':'Denied'}</strong> · ${grant?esc(bp.roles[role])+' · '+grant.scope:'No membership'}<br>${!grant?'An organization header alone grants no access.':grant.scope==='ORGANIZATION'?'Alex can read leads within this organization, subject to field restrictions.':ok?'The lead belongs to Alex’s assigned records.':'Only assigned leads are visible to this role.'}</p>
 ${operationLink('leads.read')} <button class="btn" onclick="bpSwitch('better')">Test other permissions</button></section>`
}
function flowPage(){
 const [title,actor,body,names,ops,note]=steps[flowIndex]
 const extra=flowIndex===0?`<code>POST /api/auth/sign-up/email</code><br><code>POST /api/auth/sign-in/email</code><h3>Account emails</h3>${notificationCards([cbImpact.verification,cbImpact.reset])}`:flowIndex===4?'<code>POST /api/auth/organization/accept-invitation</code>':flowIndex===8?'<code>X-Organization-Id: &lt;selected organization ID&gt;</code>':''
 return head('Auth & organization access','Follow one account from sign-up to revocation. This walkthrough does not change accounts or send messages.', '<button class="btn primary" onclick="showOperation(\'principals.invite\')">Explore API effects</button>')+
 `<div class="bp-tabs">${bpTabs.map(([k,v])=>`<button class="${bpTab===k?'active':''}" onclick="bpSwitch('${k}')">${esc(v)}</button>`).join('')}</div>
 <div class="bp-workspace"><nav aria-label="Organization setup" class="bp-rail">${steps.map(([label,who],i)=>`<button class="bp-list-item ${i===flowIndex?'active':''}" onclick="flowStep(${i})"><b>${i+1}. ${label}</b><small>${who}</small></button>`).join('')}</nav>
 <section class="bp-detail" id="flow-body"><div class="bp-kicker">Step ${flowIndex+1} of ${steps.length} · ${actor}</div><h2>${title}</h2><p>${body}</p><div class="bp-note">${note}</div>
 <h3>Tables involved</h3>${tableLinks(names.split(' '))}<div class="fx-extra">${ops.map(operationLink).join(' ')}${extra}</div>
 <div class="fx-options"><button class="btn" ${!flowIndex?'disabled':''} onclick="flowStep(${flowIndex-1})">Previous</button><button class="btn primary" onclick="flowStep(${(flowIndex+1)%steps.length})">${flowIndex===steps.length-1?'Start again':'Next step'}</button></div></section></div>${flowExample()}`
}
bpTabs.splice(1,0,['flow','Auth flow'])
const impactPrior=roleArchitecture
roleArchitecture=function(){
 if(bpTab==='flow')return flowPage()
 const html=impactPrior()
 if(bpTab!=='api')return html
 return html.replaceAll('Find a route or permission','Route, table or permission').replace('<div class="bp-workspace">',()=>`<div class="fx-options"><label><input type="checkbox" ${noticeOnly?'checked':''} onchange="noticeOnly=this.checked;bpEndpoint=bpEndpointItems()[0]?.[1]??0;render()"> With confirmations</label>${bpDownload('impact.json','Effects & templates JSON')}<button class="btn" onclick="bpSwitch('flow')">Auth flow</button></div><div class="bp-workspace">`)
}
window.addEventListener('hashchange',()=>{
 if(!can('architecture'))return
 if(location.hash==='#auth-flow'){flowIndex=0;bpTab='flow';goto('architecture')}
 if(location.hash==='#api-effects')showImpactDirectory()
})
if(location.hash==='#auth-flow'&&can('architecture')){bpTab='flow';goto('architecture')}
else if(location.hash==='#api-effects'&&can('architecture'))showImpactDirectory()
else render()
function showImpactDirectory(){noticeOnly=false;bpQuery='';bpGroup='All domains';bpMethod='All methods';bpRole='All roles';bpTab='api';bpEndpoint=bp.endpoints.findIndex(e=>e.permission==='principals.invite');goto('architecture')}

// Browser-only preview. No request is sent and no real memberships are edited.
const identityDemo={name:'intake',team:'UK enquiries',membership:true,active:true,allowed:true,assigned:false,scope:'TEAM',org:true}
function openIdentity(){bpTab='identity';goto('architecture')}
function identityRoute(i){noticeOnly=false;bpEndpoint=i;bpSwitch('api');document.getElementById('bp-detail')?.scrollIntoView({block:'nearest'})}
function identityGuide(){
 const v=identityDemo
 const failure=!v.org?'This lead belongs to a different organisation.':!v.active?'The approved role assignment is inactive.':!v.allowed?'The custom role does not allow leads.read.':v.scope==='TEAM'&&!v.membership?'Alex is outside the team assigned to this enquiry.':v.scope==='ASSIGNED'&&!v.assigned?'The lead is not assigned directly to Alex.':''
 const check=(field,label)=>`<label><input type="checkbox" ${v[field]?'checked':''} onchange="identityDemo.${field}=this.checked;render()"> ${esc(label)}</label>`
 const link=(e,i)=>`<button class="bp-list-item" onclick="identityRoute(${i})"><small>${esc(e.method)} · ${esc(e.permission)}</small><b>${esc(e.path.split('/').pop())}</b></button>`
 return `<div class="bp-setup-grid"><section class="bp-setup-card">
 <div class="bp-kicker">Access simulator · CareBridge India</div>
 <h2>Can Alex open Olivia’s enquiry?</h2>
 <p>You are previewing a custom role based on Sales executive. Change the role or remove Alex from the team to check the result.</p>
 <form class="auth-inputs" onsubmit="event.preventDefault();identityDemo.name=this.elements.namedItem('roleName').value;identityDemo.team=this.elements.namedItem('teamName').value;render()">
 <label>Custom role<input name="roleName" pattern="[a-z][a-z0-9_]{0,40}" maxlength="41" required value="${esc(v.name)}"></label>
 <label>Team assigned to the lead<input name="teamName" maxlength="45" required value="${esc(v.team)}"></label>
 <button class="btn">Update example</button></form>
 <h3>1. Company and role</h3><div class="fx-options">${check('org','Same active company')}${check('active','Active staff assignment')}${check('allowed',v.name+' can read leads')}</div>
 <h3>2. Which leads can Alex see?</h3><div class="fx-options">
 <select aria-label="Sales lead scope" onchange="identityDemo.scope=this.value;render()"><option value="ASSIGNED" ${v.scope==='ASSIGNED'?'selected':''}>Directly assigned · default</option><option value="TEAM" ${v.scope==='TEAM'?'selected':''}>Assigned to a team · optional</option></select>
 ${check('membership','Member of '+v.team)}${check('assigned','Assigned directly to Alex')}</div>
 <p class="fx-verdict ${failure?'fx-denied':''}" role="status"><strong>${failure?'Denied':'Allowed'}</strong> · ${esc(failure||'Alex has permission and the lead matches the approved scope.')}</p>
 <p>This preview starts with optional team access. Selecting an active team alone grants no access. Changes last until you reload.</p>
 <h3>Role request preview</h3><pre style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(JSON.stringify({role:v.name,permission:v.allowed?{leads:['read']}:{}},null,2))}</pre>
 <p>After approval, bind the new role ID to an active staff template. A custom role cannot exceed that template.</p>
 ${tableLinks(['organization','organization_role','member','role_assignments','team','team_member','session','leads'])}
 <div class="fx-options">${bpDownload('CareBridge-Access-Configuration.zip','Download configuration')}${bpDownload('openapi.json','OpenAPI JSON')}</div></section>
 <section class="bp-setup-card"><div class="bp-kicker">API directory</div><h2>Manage roles and teams</h2>
 <p>Only an active owner manages teams and custom roles in this setup. Staff may select their own team. Choose an operation to see its inputs, required access and affected tables.</p>
 ${bp.endpoints.map((e,i)=>e.native||['principals.assign_role','leads.assign','leads.read'].includes(e.permission)&&!e.path.endsWith('{id}')?link(e,i):'').join('')}
 </section></div>`
}
window.addEventListener('hashchange',()=>{if(location.hash==='#teams-roles'&&can('architecture'))openIdentity()})
if(location.hash==='#teams-roles'&&can('architecture'))openIdentity()

