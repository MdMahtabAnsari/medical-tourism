// All identifiers, authorizations and payment events here are fictional.
const FeeDemo=(()=>{
const patient='Patient',finance='Finance officer',manager='Finance manager',gateway='Gateway simulator'
const actors=[patient,finance,manager,gateway,'Owner','Compliance auditor','Admin']
const vendors=[['Hospital',5000],['Hotel',500],['Transport',100]]
const money=n=>'$'+n.toLocaleString('en-US')
const routes={
 accept:[patient,'quotes/Q-41/accept','Accept the quote','quotes.accept','quotes, quote_events, provider_bills','Olivia accepts the split between four recipients.'],
 issue:[finance,'invoices','Create invoice','invoices.create','invoices, invoice_items','Bill only the $300 coordination fee.'],
 send:[finance,'invoices/INV-41/issue','Send payment request','invoices.issue','invoices, notifications, outbox_events','Ask for the agreed amount. No medical information goes in the message.'],
 checkout:[patient,'payments/checkout','Open secure checkout','payments.checkout','payments','Start a pending attempt against Olivia’s own invoice.'],
 paid:[gateway,'webhooks/payments/cashfree','Confirm payment','webhook_events.ingest','webhook_events, payments, payment_allocations, invoices, notifications, outbox_events','Match the amount, currency and payment ID before issuing a receipt.'],
 fail:[gateway,'webhooks/payments/cashfree','Simulate failure','webhook_events.ingest','webhook_events, payments, notifications, outbox_events','Leave the balance unchanged and offer a retry.'],
 direct:[finance,'provider-bills/confirm','Verify provider receipt','provider_bills.verify','provider_bills','Check the provider’s own confirmation. Never count this in company receipts.'],
 refund:[finance,'refunds','Request refund','refunds.create','refunds, approval_requests','Request a full refund of the service fee for cancellation.'],
 approve:[manager,'approvals/AP-41/decide','Approve refund','approvals.decide','approval_requests, approval_decisions, refunds, outbox_events','A different person reviews the request. Approval alone does not return money.'],
 reject:[manager,'approvals/AP-41/decide','Decline refund','approvals.decide','approval_requests, approval_decisions, refunds, notifications, outbox_events','Close the request without moving money.'],
 returned:[gateway,'webhooks/payments/cashfree','Confirm refund','webhook_events.ingest','webhook_events, refunds, refund_allocations, invoices, notifications, outbox_events','Record the confirmed return and close the cancelled invoice.']
}
const start=()=>({step:'accept',paid:0,attempt:0,direct:[],log:[],events:[],version:0})
const amount=s=>s.full?300-s.paid:s.paid?210:90
const choices=s=>[...({checkout:['checkout'],paid:['paid','fail'],approve:['approve','reject'],done:[],closed:[]}[s.step]||[s.step]),...(s.step!=='accept'&&s.direct.length<3?['direct']:[])]
const base='/api/demo/billing/'
function sample(s,k,actor,vendor=0){
 const body={actor,action:k,version:s.version}
 if(k==='accept')body.plan=s.full?'full':'split'
 if(k==='direct')body.vendor=vendor
 if(['fail','paid','returned'].includes(k))Object.assign(body,{eventId:'evt-'+s.attempt+'-'+k,paymentId:'pay-'+s.attempt,currency:'USD',amountCents:(k==='returned'?300:amount(s))*100})
 return body
}
function apply(s,b){
 const k=b.action,r=Object.hasOwn(routes,k)&&routes[k]
 if(!r)return 404
 if(b.actor!==r[0])return 403
 if(r[0]===gateway&&s.events.includes(b.eventId))return 208
 if(b.version!==s.version||!choices(s).includes(k))return 409
 if(r[0]===gateway){
 const expected=sample(s,k,b.actor)
 if(['paymentId','currency','amountCents','eventId'].some(f=>expected[f]!==b[f]))return 422
 s.events.push(b.eventId)
 }
 let msg='',summary=r[2],next
 switch(k){
 case 'accept':
 if(!['full','split'].includes(b.plan))return 422
 s.full=b.plan==='full'; next='issue';break
 case 'issue':next='send';break
 case 'send':msg='Please pay '+money(amount(s))+' for INV-41 in your patient portal. Your total service fee is $300.';next='checkout';break
 case 'checkout':s.attempt++;next='paid';break
 case 'fail':next='checkout';msg='Payment for INV-41 failed. Please retry in your portal.';break
 case 'paid':{
 const n=amount(s);s.paid+=n;summary='Receipt R-'+s.attempt+' · '+money(n)
 msg='We received '+money(n)+' for INV-41. Your remaining fee is '+money(300-s.paid)+'.'
 next=s.paid===300?'refund':'checkout';break}
 case 'direct':
 if(!Number.isInteger(b.vendor)||!vendors[b.vendor]||s.direct.includes(b.vendor))return 422
 s.direct.push(b.vendor);summary=vendors[b.vendor][0]+' receipt verified';next=s.step;break
 case 'refund':next='approve';break
 case 'approve':next='returned';break
 case 'reject':next='done';msg='The refund request for INV-41 was declined. Contact support for details.';break
 case 'returned':next='closed';msg='Your $300 refund for INV-41 is confirmed.';break
 }
 s.step=next;s.version++
 s.log.unshift({summary,msg,k,actor:b.actor,body:b})
 return 200
}
return {actors,routes,money,vendors,start,amount,choices,apply,sample,base}
})()
if(typeof module!=='undefined')module.exports=FeeDemo
