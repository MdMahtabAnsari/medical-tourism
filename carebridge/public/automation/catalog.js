const pages={
 automation:['Command centre','dashboard'], 'automation/workflows':['Workflow builder','kanban'],'automation/runs':['Run history','clock'],'automation/failures':['Exceptions','flag'],approvals:['Approvals','shield'],agents:['AI agents','users'],inbox:['Inbox','message'],templates:['Templates','mail'],integrations:['Integrations','link'],usage:['Usage','chart'],'automation/api':['API explorer','code'],'automation/guide':['System guide','file']
}
const stack=[
 ['Next.js','CRM screens and patient portal','Render the workspace and typed forms. Fetch scoped data through the backend.','Presentation'],
 ['NestJS','Business API','Validate commands, enforce access and commit domain changes and outbox events together.','Application'],
 ['Better Auth','Identity and tenancy','Verify session, selected organization, member, active principal and permission scope.','Application'],
 ['Drizzle ORM','Typed database access','Run transactions and map tables to application records.','Data'],
 ['PostgreSQL','Source of truth','Store cases, approvals, audit entries and durable workflow state.','Data'],
 ['Vercel AI SDK','Agent interface','Extract structured intent and propose allowlisted tools. Validate each call in NestJS.','Intelligence'],
 ['LangGraph.js','Multi-step reasoning','Route ambiguous requests and hand off between agents. Add only when a simple rule is insufficient.','Optional'],
 ['BullMQ','Job workers','Process retries, reminders and delivery events with stable job IDs.','Automation'],
 ['Redis','Queue infrastructure','Back BullMQ and temporary locks. Keep durable outcomes in PostgreSQL.','Automation'],
 ['n8n','External connectors','Connect approved provider or calendar services through narrowly scoped webhooks.','Optional'],
 ['WhatsApp Cloud API','Patient messaging','Use approved templates, recorded preferences and delivery callbacks.','Delivery'],
 ['Resend / AWS SES','Email delivery','Choose one email transport. Queue receipts and verification links and handle bounces.','Delivery'],
 ['Cloudflare R2','Private documents','Issue short-lived scoped upload instructions. Scan objects before granting access.','Data'],
 ['Temporal','Long-running orchestration','At scale, move multi-day waits and compensations into durable workflows. Avoid running the same workflow in two schedulers.','Optional']
]
const autoSpecs=[
 ['GET','automation/workflows','List organization rules','automation_workflows automation_triggers',''],
 ['POST','automation/workflows','Save an owner notification rule','automation_workflows automation_triggers','trigger action enabled'],
 ['PATCH','automation/workflows/{id}','Change a rule for future runs','automation_workflows automation_triggers','enabled'],
 ['POST','automation/runs','Start a fictional journey','automation_runs automation_steps','profile scenario manual channel'],
 ['GET','automation/runs','List run history','automation_runs',''],
 ['GET','automation/runs/{id}','Inspect steps and exceptions','automation_runs automation_steps',''],
 ['POST','automation/runs/{id}/pause','Pause scheduling','automation_runs','version'],
 ['POST','automation/runs/{id}/resume','Resume the next pending step','automation_runs','version'],
 ['POST','automation/runs/{id}/retry','Retry one failed attempt','automation_steps automation_runs','stepId expectedVersion'],
 ['GET','automation/failures','Find failed steps','automation_steps',''],
 ['POST','automation/dispatch','Dispatch an allowed owner action','scheduled_actions communication_logs','eventId ruleId'],
 ['GET','agents','List agent policies','ai_agents ai_tool_permissions',''],
 ['GET','agents/{id}/runs','List agent executions','ai_agent_runs',''],
 ['GET','inbox','List scoped deliveries','communication_logs',''],
 ['GET','templates','List approved templates','message_templates',''],
 ['GET','integrations','Read connector status without keys','integration_connections',''],
 ['GET','usage','Aggregate model and delivery usage','ai_usage_logs communication_logs','']
]
const api=window.CAREBRIDGE_DATABASE_BLUEPRINT.endpoints.map((e,i)=>({...e,fx:cbImpact.catalog[i]}))
for(const [method,route,description,fields,args] of autoSpecs){
 const read=method==='GET',tables=fields.split(' ')
 api.push({method,path:'/api/v1/'+route,description,permission:route==='automation/dispatch'?'automation.dispatch':route.split('/')[0]+(read?'.read':'.manage'),roles:[route==='automation/dispatch'?'SERVICE':'OWNER'],workflow:'Proposed automation extension. Resolve organization and check access. '+(read?'Return only scoped data.':'Validate version and deduplicate by action key. Audit on success.'),request:args?args.split(' ').map(name=>({name,required:true})):[],response:read?'200 · Scoped results':'200 or 202 · Saved or queued',fx:{read:tables,insert:read?[]:[...(method==='POST'&&!route.includes('{id}')?tables:[]),'audit_events'],update:read||!route.includes('{id}')?[]:tables,templates:[]},extra:true})
}
const byKey=key=>api.find(e=>e.permission===key)
const routes=Object.keys(pages)
const playbook=[
 ['Try the demo','Select a fictional patient, channel and scenario. Start the run. Each tick advances the scenario clock. Select any event to inspect its planned API and database effects. Fast-forward stops at a required decision.'],
 ['Compare approval modes','Hands-free acts out prewritten decisions from the patient, provider and separate reviewers. Review mode pauses for conversion, data sharing and quote release. Use Approvals to accept or reject. Real approvals require separate authorized people.'],
 ['Test failure handling','Try Missing document and supply the sample referral. Provider timeout retries after a virtual delay. Duplicate payment event keeps one receipt. A refusal ends the journey before subsequent work.'],
 ['Create an automation','In Workflow builder select a trigger and an owner action. Save the rule before starting a new run. The engine snapshots enabled rules at intake. Inspect Inbox, case records and the trace to see the result.'],
 ['Trace a production request','Next.js → NestJS → Better Auth and organization guard → Drizzle transaction → PostgreSQL outbox → BullMQ and Redis → authorized worker → delivery callback. Workers recheck consent and scope. Reuse idempotency keys on retries.'],
 ['Set up a real deployment','Provision the owner and organization. Implement the planned NestJS handlers and migrations. Add private storage, isolated service credentials, approved templates and verified provider callbacks. Test tenant isolation, retention, consent withdrawal and replay protection with fictional records first.'],
 ['What the demo stores','The local Node worker stores up to 30 fictional runs in .data/journeys.json. It continues when the tab closes and resumes after restarting the server. Existing CRM sample records stay separate. No external connections, model calls, patient data, purchases or outbound deliveries.']
]
const extensionTables={
 automation_workflows:'id, organization_id, name, enabled, version',
 automation_triggers:'id, workflow_id, event_type, condition_json',
 automation_runs:'id, organization_id, workflow_id, workflow_version, case_id, status, started_at, ended_at',
 automation_steps:'id, run_id, position, action_key, status, attempt, retry_at, error_code',
 ai_agents:'id, organization_id, role, policy_version, enabled',
 ai_agent_runs:'id, agent_id, step_id, model, status, duration_ms',
 ai_tool_permissions:'agent_id, permission_id, scope, approval_required',
 message_templates:'id, organization_id, event_type, channel, locale, version, approved_at',
 communication_logs:'id, organization_id, step_id, template_id, channel, delivery_status, provider_reference',
 scheduled_actions:'id, organization_id, run_id, due_at, action_key, status',
 ai_usage_logs:'id, agent_run_id, input_tokens, output_tokens, estimated_cost, currency',
 integration_connections:'id, organization_id, provider, secret_reference, status, last_verified_at'
}
