const fs=require('fs')
global.window={}
require('../dist/blueprint/data.js')
const {tables,endpoints}=window.CAREBRIDGE_DATABASE_BLUEPRINT
const sql=new Map(tables.map(t=>[t.name,t.sql]))
const split=s=>s?s.split(' '):[]
const auth='session user member organizationRole principals roleAssignments roles rolePermissions permissions'
const rules={}
function rule(key,read='',insert='',update='',conditional='',note=''){
 rules[key]={read,insert,update,conditional,note}
}
rule('principals.invite','organization member invitation team','invitation','','','Invite as neutral member. The requested role is only a proposal. Do not create an active principal yet.')
rule('principals.assign_role','organization organizationRole','roleAssignments','member principals','session','Require independent approval and recent MFA. Revoke the previous assignment, then insert or reactivate the approved one. Create an invited principal first if absent. Invalidate stale sessions.')
rule('principals.suspend','','','principals roleAssignments session','','Suspend the organization principal, revoke assignments and invalidate affected sessions. Preserve other memberships.')
rule('roles.grant_permission','','rolePermissions','','rolePermissions','Insert or update the scoped grant. The matching code policy must also allow it.')
rule('roles.revoke_permission','rolePermissions','','','','Remove the specified role permission and invalidate grant caches.')
rule('leads.public_intake','organization treatments leads','leads','','','Only a new, validated enquiry creates a row. Deduplicate before sending.')
rule('leads.assign','team teamMember member principals','','leads')
rule('leads.request_conversion','leads','approvalRequests','','','No patient or case until a separate approval succeeds.')
rule('patient_portal_links.create','patients','patientPortalLinks')
rule('consents.revoke','','','consents','caseShares documentGrants','Invalidate only the grants dependent on this consent.')
rule('cases.create','patients','cases caseStatusHistory')
rule('cases.assign','cases team','caseAssignments','','caseAssignments','End a previous assignment when replacing it.')
rule('cases.transition','approvalRequests','caseStatusHistory','cases')
rule('cases.request_share','cases consents partners','caseShares approvalRequests','','','Sharing stays pending until approved.')
rule('case_shares.revoke','','','caseShares','documentGrants')
rule('medical_reviews.submit_review','cases caseShares consents','','medicalReviews')
rule('documents.upload','cases consents','documents')
rule('documents.complete_upload','','documentVersions outboxEvents','documents','','Queue scanning. Never send a successful scan confirmation at upload time.')
rule('documents.download','documents documentVersions documentGrants caseShares consents','accessLogs','','','Log URL issuance separately from confirmed file access.')
rule('document_grants.request_document_grant','documents caseShares consents','documentGrants')
rule('care_plans.publish','cases careMilestones','','carePlans')
rule('quotes.create','cases hospitals','quotes quoteItems quoteEvents')
rule('quotes.request_release','','approvalRequests quoteEvents','quotes')
rule('quotes.revise','quotes quoteItems','quotes quoteItems quoteEvents')
for(const action of ['accept','decline'])rule('quotes.'+action,'patientPortalLinks','quoteEvents','quotes')
rule('invoices.create','quotes quoteItems','invoices invoiceItems')
rule('invoices.issue','invoiceItems paymentAllocations','','invoices')
rule('invoices.void','paymentAllocations','','invoices')
rule('payments.checkout','invoices paymentAllocations','payments','','','Pending provider intent only. Do not confirm payment yet.')
rule('payments.record','cases invoices','payments')
rule('payments.allocate','payments invoices paymentAllocations','paymentAllocations','','invoices','Recompute the outstanding balance and update invoice status only if needed.')
rule('refunds.create','payments paymentAllocations','refunds approvalRequests','','','Requested only. Approval and provider settlement are separate events.')
rule('commissions.calculate','invoices partnerContracts','commissions')
rule('commission_settlements.create','commissions partners','commissionSettlements settlementItems approvalRequests','','commissions')
rule('conversations.create','','conversations conversationMembers')
rule('messages.send','conversations conversationMembers documentGrants','messages','','messageAttachments')
rule('approval_requests.decide','approvalRequests','approvalDecisions outboxEvents','approvalRequests','leads patients cases caseStatusHistory quotes quoteEvents partners refunds commissionSettlements caseShares accessExceptions','Only the matching target changes. Approved conversion can create a patient and case. Release updates a quote. Rejection never activates access. Refund approval does not mean settlement.')
rule('approval_requests.request_provider','partners','approvalRequests')
rule('approval_requests.request_access','','accessExceptions approvalRequests','','','Exception stays inactive until separately evaluated.')
rule('export_jobs.create','','exportJobs outboxEvents','','','Queue only. Recheck permissions when generating and downloading.')
rule('webhook_events.ingest','webhookEvents organization','webhookEvents outboxEvents','','payments refunds refundAllocations invoices','Verify signature and deduplicate. A worker reconciles the matching event after commit. Never send on replay.')
const notices={}
function notice(keys,to,title,body,when='After the change commits',link='{{portal_url}}'){
 for(const key of keys.split(' '))notices[key]={to,when,subject:title,message:'{{organization}} • '+body+' '+link,email:'Hello {{recipient_name}},\n\n'+body+'\n\n'+link+'\n\nIf you did not expect this, contact {{support_contact}}.\n{{organization}}'}
}
notice('principals.invite','Invited email address','Join {{organization}}','You have been invited to join {{organization}}. Sign in with this email and accept by {{expires_at}}.','Once per valid invitation, by email. Use a verified private channel for a reminder only.','{{invitation_url}}')
notice('principals.assign_role','Affected member','Your access has changed','Your role at {{organization}} is now {{role_name}}. Sign in again to see your access.')
notice('principals.suspend','Affected member','Access suspended','Your access to {{organization}} has been suspended. Contact support if you need help.','After revocation, via verified contact','{{support_contact}}')
notice('roles.grant_permission roles.revoke_permission','Organization owner','Role permissions changed','Permissions for {{role_name}} changed. Review the access log.')
notice('leads.public_intake leads.create','Enquirer','We received your enquiry','Thank you for contacting us. Our team will follow up. Your reference is {{reference}}.','Once per new enquiry with a verified contact and approved channel','{{support_contact}}')
notice('leads.assign cases.assign tasks.create','Assigned team member','New assignment','You have a new assignment. Sign in to review it.','Only when an assignee is set')
notice('leads.request_conversion cases.request_share quotes.request_release commission_settlements.create approval_requests.request_provider approval_requests.request_access refunds.create','Eligible independent approver','Review requested','A request is waiting for your decision. Open the approval queue.')
notice('approval_requests.decide','Requester','Decision recorded','Your request was {{decision}}. Open your workspace for next steps.','After a final decision. Notify the affected party separately on actual fulfilment.')
notice('appointments.create','Patient','Appointment request received','We received your appointment request. Check the portal for confirmation.')
notice('appointments.transition','Patient','Appointment update','Your appointment status is now {{status}}. Check the portal for the time and location.','Only on a patient-visible change')
notice('visas.transition travel_bookings.transition hotel_bookings.transition transfers.transition interpreters.transition','Traveller','Travel update','Your travel arrangements have been updated. Check the latest status in your portal.','Only for a confirmed, changed or cancelled arrangement')
notice('consents.grant consents.revoke','Patient','Consent update','Your consent preference was {{status}}. Review your current choices in the portal.')
notice('patient_portal_links.create','Verified patient','Portal access ready','Your portal access is ready. Sign in to get started.')
notice('care_plans.publish','Patient','New portal update','A new update is available in your secure portal.')
notice('quotes.accept quotes.decline','Patient','Response recorded','Your response to the quotation was recorded as {{status}}. Sign in to review it.')
notice('invoices.issue invoices.void','Billing contact','Billing update','Your invoice was {{status}}. View your billing history securely.')
notice('payments.record webhook_events.ingest','Verified payer','Payment received','We received your payment. Your receipt is available in the portal.','Only after verified capture, once per payment across manual and provider events')
notice('refunds.create:receipt','Verified payer','Refund request received','Your refund request is under review. No refund has been issued yet.')
notice('webhook_events.ingest:refund','Verified payer','Refund processed','Your refund has been processed. Your bank may need time to post it.','Only after confirmed refund settlement, once per refund')
notice('approval_requests.decide:release','Patient','Quotation ready','Your quotation is ready. Sign in to review and respond.','Only after an approved quote release is committed')
notice('messages.send','Authorized conversation recipients','New secure message','You have a new message. Sign in to read it.','After commit, excluding the sender. Never include message content.')
notice('export_jobs.create','Requesting user','Export ready','Your export is ready. Sign in to retrieve it before {{expires_at}}.','Only when the job completes and access is still valid')
notice('followups.create','Patient','Follow-up scheduled','Your follow-up is scheduled. Check the portal for details.','Only after scheduling is confirmed')
notice('verify','Account holder','Verify your email','Verify your email by {{expires_at}} to continue.','After a verification request, email only','{{verification_url}}')
notice('reset','Account holder','Reset your password','Use the single-use link by {{expires_at}} to reset your password. Ignore this if you did not request it.','Only after a reset request, email only','{{reset_url}}')
notices['principals.invite'].message='{{organization}} • Check your invited email for a private invitation. It expires {{expires_at}}.'
delete notices.verify.message
delete notices.reset.message
const related={leads:'partners team teamMember',leadActivities:'leads',cases:'caseAssignments',patients:'patientPortalLinks',appointments:'cases doctors',consents:'patients',medicalReviews:'cases',followups:'cases',documents:'cases consents documentGrants',quotes:'cases',invoices:'cases',payments:'invoices',messages:'conversations conversationMembers',conversations:'conversationMembers',careMilestones:'carePlans',partnerContracts:'partners',doctors:'hospitals',tasks:'principals',visas:'cases',travelBookings:'cases',hotelBookings:'cases',transfers:'cases',interpreters:'cases',companions:'cases'}
const names=a=>[...new Set(a.flatMap(split))].map(n=>{if(!sql.has(n))throw Error(n);return sql.get(n)})
const catalog=endpoints.map(e=>{
 let k=e.permission,write=e.method!=='GET',r=rules[k],t=e.table
 if(e.native){
  const membership=t==='teamMember'
  return {method:e.method,path:e.path,guard:names(['user session organization member principals roles roleAssignments']),
    read:names([t,membership?'team member':'',t==='session'?'team teamMember':'']),
    insert:e.native==='insert'?names([t]):[],update:e.native==='update'?names([t]):[],
    remove:e.native==='remove'?names([t,t==='team'?'teamMember':'']):[],
    conditional:membership&&write?names(['team']):[],note:e.description,templates:[]}
 }
 const templates=Object.entries(notices).filter(([key])=>key.split(':')[0]===k).map(([,n])=>n)
 const insert=names([r?r.insert:e.method==='POST'&&!e.path.includes('/{id}/')?t:'',write?'auditEvents':'',e.idempotency?'idempotencyKeys':'',templates.length?'outboxEvents':''])
 const update=names([r?r.update:e.method==='PATCH'||e.path.includes('/{id}/')&&write?t:''])
 const read=names([!write||e.method==='PATCH'?t:'',r?.read,...(r?[]:update.length?update.map(x=>tables.find(t=>t.sql===x).name):[]),r?.update,k==='system.overview'?'leads cases appointments invoices payments tasks':'',!r&&t!=='principals'?related[t]:''])
 return {method:e.method,path:e.path,guard:e.roles.length?names([auth]):[],read,insert,update,remove:names([k==='roles.revoke_permission'?'rolePermissions':'']),conditional:names([r?.conditional,templates.length&&e.roles.length&&k!=='principals.invite'?'notifications':'']),note:r?.note||'',templates}
})
fs.writeFileSync('blueprint/impact.json',JSON.stringify({status:'Proposed effects on successful calls. Conditional and worker writes vary. No live SQL trace.',catalog,verification:notices.verify,reset:notices.reset},null,2))
fs.writeFileSync('impact-data.js','window.cbImpact='+fs.readFileSync('blueprint/impact.json')+';')
