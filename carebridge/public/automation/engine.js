// Deliberately offline. All decisions are scripted fixtures. The timer is a UI clock.
const profiles=[
 ['Olivia Brooks','United Kingdom','Dental consultation',1750,'English'],
 ['Ethan Miller','United States','Orthopaedic consultation',3200,'English'],
 ['Sofia Roy','Canada','Eye consultation',1250,'French'],
 ['Lena Hoffmann','Germany','Cardiology consultation',2900,'German']
]
const scenarios=['Complete journey','Missing document','Provider timeout','Quote declined','Consent withheld','Duplicate payment event']
const agents=[
 ['Receptionist','message','Acknowledge enquiries and select a language.','May create an enquiry and send a receipt. No clinical advice.'],
 ['Sales','chart','Check required intake fields and follow up.','May qualify a lead and request conversion. Cannot approve its own work.'],
 ['Documents','folder','Request missing files and check upload status.','Metadata and scan state only. No interpretation or external sharing.'],
 ['Hospital','building','Find service matches and compare provider replies.','May prepare sharing requests and quotes. No independent release.'],
 ['Finance','wallet','Prepare invoices and reconcile verified payment events.','No payment capture authority, refunds or card data.'],
 ['Travel','plane','Draft an itinerary and send appointment reminders.','No non-refundable purchases. Wait for provider confirmation.'],
 ['Manager','shield','Track approvals, exceptions and closing summaries.','Escalate to a person. No power to approve on their behalf.']
]
const phases=['Intake','Documents','Providers','Quotation','Payment','Travel','Follow-up']
const stages=[
 [0,0,'Enquiry received','lead.created','leads.public_intake','Capture a fictional enquiry and assign a unique lead reference.'],
 [0,0,'Send acknowledgement','receipt.queued','messages.send','Deliver a receipt in the selected channel.'],
 [0,1,'Qualify enquiry','lead.qualified','leads.transition','Check destination, requested service and contact details.'],
 [0,1,'Request conversion','conversion.requested','leads.request_conversion','Submit a conversion request to a separate reviewer.'],
 [0,6,'Convert lead to case','case.created','approval_requests.decide','A different reviewer confirms the conversion. Create a patient and case.','Conversion'],
 [1,2,'Request document checklist','documents.requested','messages.send','Request the referral and identification through the secure portal.'],
 [1,2,'Receive files','upload.started','documents.upload','The simulated patient uploads two files. No actual files are transferred.'],
 [1,2,'Verify upload status','documents.ready','documents.complete_upload','A simulated scanner reports both files clear. This checks completeness only.'],
 [2,3,'Find matching providers','providers.matched','hospitals.read','Compare two fictional providers by service and availability.'],
 [2,3,'Create consent request','consent.requested','consents.create','Request a time-limited purpose for each named recipient.'],
 [2,3,'Record patient consent','consent.granted','consents.grant','The simulated patient consents to both specified recipients.'],
 [2,3,'Request limited sharing','sharing.requested','cases.request_share','Prepare one request per provider for the approved summary only.'],
 [2,6,'Approve provider access','sharing.approved','approval_requests.decide','A separate reviewer checks consent, recipient scope and expiry. No original files are shared.','Provider access'],
 [2,3,'Collect hospital replies','providers.replied','messages.send','Send scoped requests. Simulate two replies and compare them.'],
 [3,3,'Draft quotation','quote.created','quotes.create','Use the lower fictional estimate for comparison. A provider must verify the actual scope.'],
 [3,3,'Request quotation release','quote.submitted','quotes.request_release','Lock the draft version for independent review.'],
 [3,6,'Release quotation','quote.released','approval_requests.decide','A simulated manager approves this version and sends a secure portal notice.','Quote release'],
 [3,1,'Receive patient decision','quote.accepted','quotes.accept','The simulated patient accepts the current unexpired quote.'],
 [4,4,'Prepare invoice','invoice.created','invoices.create','Create an invoice snapshot from the accepted quote.'],
 [4,4,'Issue invoice','invoice.issued','invoices.issue','Validate totals and deliver a secure billing notice.'],
 [4,4,'Open test checkout','checkout.pending','payments.checkout','Create a pending payment intent. No funds move.'],
 [4,4,'Verify provider event','payment.captured','webhook_events.ingest','Simulate signature verification and deduplication. Record a single receipt.'],
 [4,4,'Allocate receipt','payment.allocated','payments.allocate','Match invoice, currency and outstanding balance.'],
 [5,5,'Schedule appointment','appointment.requested','appointments.create','Request a provider slot in the local time zone.'],
 [5,5,'Confirm appointment','appointment.confirmed','appointments.transition','Receive a simulated provider confirmation and notify the patient.'],
 [5,5,'Prepare travel plan','travel.drafted','travel_bookings.create','Create a provisional airport transfer plan. Nothing is purchased.'],
 [6,6,'Receive provider update','visit.completed','cases.transition','The fictional provider reports the visit completed. No medical decision is inferred.'],
 [6,0,'Schedule check-in','followup.scheduled','followups.create','Create a non-clinical follow-up and advance the demo clock by 48 hours.'],
 [6,0,'Send follow-up','followup.sent','messages.send','Ask whether coordination support is needed.'],
 [6,6,'Close and summarize','case.closed','cases.transition','The simulated patient needs no further assistance. Archive the journey and prepare the owner summary.']
]
const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n)
function makeRun(id,profile=0,scenario=0,manual=false,channel='WhatsApp',rules=[]){
 return {id,profile,scenario,manual,channel,rules:rules.map(v=>({...v})),i:0,status:'Ready',log:[],messages:[],records:{},retry:0,offset:0,started:new Date().toISOString()}
}
function tick(r,decision){
 if(!['Running','Review','Waiting','Failed'].includes(r.status))return
 const i=r.i,[phase,agent,title,event,permission,description,gate]=stages[i]
 const [name,country,service,price,language]=profiles[r.profile],d=r.records
 const send=(body,to=name,channel=r.channel)=>r.messages.push({i,body,to,channel,time:r.offset})
 const record=(msg,key=permission,status='Done',action=event)=>r.log.push({i,time:r.offset,msg,key,status,action})
 const stop=(state,msg)=>{r.status=state;record(msg,permission,state,'step.'+state.toLowerCase())}
 if(r.status==='Review'){
  if(decision==='reject'){stop('Rejected',gate+' declined. Downstream jobs cancelled.');return}
  if(decision!=='approve')return
 }else if(r.status==='Waiting'){
  if(decision!=='supply')return
  d.Files='2 received';record('Patient supplied the missing referral.','documents.upload','Done','file.received')
 }else if(r.status==='Failed'){
  if(decision!=='retry')return
  r.retry++;r.offset+=15
 }else{
  if(gate&&r.manual){stop('Review',gate+' awaits your demo decision.');return}
  if(i===7&&r.scenario===1){send('One document is missing. Upload the referral through the secure portal.');stop('Waiting','Missing referral. Reminder queued.');return}
  if(i===13&&r.scenario===2){stop('Failed','Provider timed out. Retry with the same request key.');return}
 }
 r.status='Running'
 r.offset+=[13,17,21,24,26,28].includes(i)?({13:240,17:60,21:5,24:120,26:4320,28:2880}[i]):1
 let msg=description
 switch(i){
 case 0:d.Lead='LD-'+r.id;d.Service=service;d.Origin=country;d.Language=language;d.Status='New';break
 case 1:send(({English:'We received your enquiry.',German:'Wir haben Ihre Anfrage erhalten.',French:'Nous avons reçu votre demande.'})[language]+' '+d.Lead);break
 case 2:d.Status='Qualified';break
 case 4:d.Patient='PT-'+r.id;d.Case='CS-'+r.id;d.Status='Converted';break
 case 5:send('Please open your secure checklist and upload the two requested files.');break
 case 6:d.Files=r.scenario===1?'1 of 2 received':'2 received';break
 case 7:d.Files='2 of 2 cleared • simulation';break
 case 8:d.Providers='Maple Centre · Harbour Clinic';break
 case 9:d.Consent='Pending';send('Please review the two named recipients and sharing period in your portal.');break
 case 10:if(r.scenario===4){d.Consent='Withheld';stop('Blocked','Patient declined sharing. No provider contacted.');return}d.Consent='Granted • summary only';break
 case 12:d.Sharing='2 approved summaries';break
 case 13:d['Maple Centre']=money(price);d['Harbour Clinic']=money(price+350);send('Scoped estimate requested. Review the approved summary in the portal.','Maple Centre','Portal');send('Scoped estimate requested. Review the approved summary in the portal.','Harbour Clinic','Portal');break
 case 14:d.Quote='Q-'+r.id+' · '+money(price);msg='Drafted '+d.Quote+' for Maple Centre.';break
 case 16:d.Decision='Awaiting response';send('Your quotation is ready. Sign in to review it.');break
 case 17:if(r.scenario===3){d.Decision='Declined';send('Your decision has been recorded. Contact us if you want alternatives.');r.status='Declined';record('Patient declined. Invoicing and travel cancelled.','quotes.decline','Declined','quote.declined');return}d.Decision='Accepted';break
 case 18:d.Invoice='INV-'+r.id;d.Balance=money(price);break
 case 19:send('A new invoice is available in your secure portal.',name,'Email');break
 case 20:d.Payment='Pending';break
 case 21:d.Payment='Captured · '+money(price);send('Payment received. Your receipt is ready in the portal.',name,'Email');break
 case 22:d.Balance=money(0);break
 case 23:d.Appointment='Requested';break
 case 24:d.Appointment='Confirmed · Day 4, 10:00 IST';send('Your appointment is confirmed. Check your portal for local time and location.');break
 case 25:d.Travel='Delhi airport → hotel · draft only';send('Your draft itinerary is ready. No bookings have been made.');break
 case 26:d.Visit='Complete • provider update';break
 case 27:d['Follow-up']='Scheduled in 48h';break
 case 28:send('Do you need any more help with your arrangements? Reply in the portal.');d['Follow-up']='Delivered';break
 case 29:d.Status='Closed';r.status='Complete';break
 }
 if(gate)msg=(decision==='approve'?'Reviewed in demo. ':'Scripted approval. ')+msg
 record(msg)
 if(i===21&&r.scenario===5)record('Duplicate provider ID ignored. No second receipt.',permission,'Ignored','payment.duplicate')
 for(const rule of r.rules.filter(x=>x.trigger===event&&x.enabled)){
   if(rule.action==='Owner task')d['Task '+rule.id]='Review '+event
   else send('Run '+r.id+' reached '+event+'. Review the case in your workspace.','Owner',rule.action)
   record(rule.action+' created.','automation.dispatch','Done','rule.triggered')
 }
 r.i++
}
if(typeof module!=='undefined')module.exports={makeRun,tick,stages,profiles,scenarios}
