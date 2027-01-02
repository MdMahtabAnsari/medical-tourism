const {actors,routes,money,vendors,start,amount,choices,apply,sample,base}=FeeDemo
const $=q=>document.querySelector(q)
let s=start(),actor=actors[0],tab=0,local=false
const tabs=['Walkthrough','API & tables','Roles & access','Messages']
const roles=[
'Olivia can accept her own quote, open checkout and view her own bills and receipts.',
'Create and issue company invoices, check provider confirmations and request refunds. Cannot approve a refund.',
'Review a refund requested by someone else. Cannot enter a receipt or request a refund in this exercise.',
'Simulates the payment provider. Only this actor can confirm success, failure or a completed refund.',
'Review company totals and activity. Cannot mark an invoice paid or impersonate the gateway.',
'Review the history of decisions without changing payment records.',
'Manage company membership. No payment actions or routine billing access.']
function info(k,b){
 let [a,path,title,permission,tables,why]=routes[k]
 return '<p>'+why+'</p><code>POST '+base+path+'</code><p><b>'+a+'</b> · '+permission+'</p><p>Tables written in the proposed database<br><code>'+tables+', audit_events</code></p>'+(b?'<pre>'+JSON.stringify(b,null,2).replaceAll('&','&amp;').replaceAll('<','&lt;')+'</pre>':'')
}
function guide(){
 return '<section><h2>Payment API</h2><p>The hosted demo runs the same actions in memory. The local Node project serves these test routes locally. Only use sample data. The role field is a simulator control, not authentication.</p><p><code>GET '+base+'state</code> reads the whole training scenario. <code>POST '+base+'reset</code> resets it. No production equivalent.</p><p>For the proposed production routes replace /api/demo/billing/ with /api/v1/ and use real IDs. Check company membership, record ownership and permission on every request. Verify gateway signatures on the server before changing the ledger.</p>'+Object.keys(routes).map(k=>'<details><summary>'+routes[k][2]+'</summary>'+info(k,sample(s,k,routes[k][0]))+'<small>Example payload. Use the walkthrough history for the exact request at each step.</small></details>').join('')+'</section><section><h2>How the records fit together</h2><p>Read the accepted quote and its items to create the company invoice. Read the open invoice before checkout. Match incoming events to the pending payment, then allocate each confirmed payment only once.</p><p><b>New proposed table · provider_bills</b></p><pre>id, organization_id, quote_id, provider_id, amount_minor, currency, status, receipt_reference, verified_by, verified_at</pre><p>Keep provider bills out of company payments. Require a unique provider reference within the organisation. The remaining tables are in the CRM blueprint.</p><a href="/#api-effects">Browse the main API directory →</a></section>'
}
function show(){
 $('nav').innerHTML=tabs.map((t,i)=>'<button class="'+(i===tab?'on':'')+'" onclick="tab='+i+';show()">'+t+'</button>').join('')
 $('#notice').textContent=''
 $('#screen').innerHTML=[walk,guide,()=>'<section><h2>Who can do what?</h2><p>Each job applies within one organisation. The walkthrough lets you play each part using fictional identities. The gateway is a system, not a staff account.</p>'+actors.map((a,i)=>'<article><b>'+a+'</b><span>'+roles[i]+'</span></article>').join('')+'<p>Other staff and partners cannot collect the company fee in this demo. In a live system the requester and approver must be different users, even when one user has multiple roles.</p></section>',messages][tab]()
}
function messages(){
 return '<section><h2>Message and email previews</h2><p>Nothing is sent. Issue an invoice or confirm a payment to see the resulting messages.</p>'+s.log.filter(e=>e.msg).map(e=>'<details open><summary>'+e.summary+'</summary><p>Short message</p><pre>'+e.msg+'</pre><p>Email</p><pre>Subject: CareBridge · INV-41 update\n\nHello Olivia,\n\n'+e.msg+'\n\nOpen your CareBridge portal for details.\nCareBridge India</pre></details>').join('')+'</section>'
}
function btn(k,title='',v=0){
 return '<button class="'+(['reject','fail','direct'].includes(k)?'':'primary')+'" onclick="act(\''+k+'\','+v+')" '+(actor===routes[k][0]?'':'disabled')+'>'+(title||routes[k][2])+'</button>'
}
function walk(){
 let k=s.step, r=routes[k],due=k==='closed'?0:300-s.paid
 let hint={accept:'Choose how to pay the $300 coordination fee. Pay each provider separately.',issue:'Create a $300 invoice for coordination only.',send:'Send the first request for '+money(amount(s))+'.',checkout:'Olivia opens the request for '+money(amount(s))+'. Cashfree checkout is simulated. The balance changes only after confirmation.',paid:'Try success or failure for '+money(amount(s))+'. A failed attempt can be retried.',refund:'Service fee paid. You can now simulate a cancellation, or finish here.',approve:'A different person checks the $300 cancellation refund.',returned:'The manager approved the refund. Wait for the gateway to confirm it.',closed:'The fee was returned. The invoice is closed.',done:'Refund declined. The original payment remains in place.'}[k]
 let last=s.log.find(x=>x.k==='paid')
 return '<div class="pair"><div><section class="highlight"><div class="over">'+(r?'NEXT · '+r[0].toUpperCase():'COMPLETE')+'</div><h2>'+(r?r[2]:'Review the result')+'</h2><p>'+hint+'</p>'+
 (k==='accept'?'<label for="plan">Payment plan</label><select id="plan" onchange="s.full=this.value===\'full\';show()"><option value="split">30% now · $90 + $210 later</option><option value="full" '+(s.full?'selected':'')+'>Full payment · $300</option></select>':'')+
 '<label for="actor">Play the part of</label><select id="actor" onchange="actor=this.value;show()">'+actors.map(a=>'<option '+(actor===a?'selected':'')+'>'+a+'</option>').join('')+'</select><p>'+roles[actors.indexOf(actor)]+'</p><div class="actions">'+(r&&r[0]!==actor?'<button onclick="actor=routes[s.step][0];show()">Switch to '+r[0]+'</button>':'')+choices(s).filter(x=>x!=='direct').map(x=>btn(x)).join('')+'</div>'+(r?'<details><summary>What will this action change?</summary>'+info(k,sample(s,k,r[0]))+'</details>':'')+'</section>'+
 '<section><h2>Activity history</h2><p>Expand a step for its API request and affected tables.</p>'+(last?'<button onclick="replay()">Replay payment confirmation</button>':'')+s.log.map(e=>'<details><summary>'+e.summary+'<small>'+e.actor+'</small></summary>'+info(e.k,e.body)+(e.msg?'<p>'+e.msg+'</p>':'')+'</details>').join('')+'</section></div>'+
 '<div><section><div class="over">YOUR COMPANY · '+(k==='accept'||k==='issue'?'QUOTED':'INV-41')+'</div><strong>'+money(k==='closed'?0:s.paid)+'</strong> net received<p>Coordination fee · $300</p><article>Remaining fee <b>'+money(due)+'</b></article><article>Payment plan <b>'+(s.full?'Full payment':'30% then 70%')+'</b></article>'+(k==='closed'?'<article>Returned <b>$300</b></article>':'')+'</section>'+
 '<section><div class="over">PAID DIRECTLY TO PROVIDERS</div><h2>$5,600 outside your company</h2><p>After acceptance, use Finance officer to verify a hospital bank transfer or a provider’s own receipt.</p>'+vendors.map(([name,n],i)=>'<article><div><b>'+name+' · '+money(n)+'</b><small>'+(s.direct.includes(i)?'Verified directly':'Awaiting confirmation')+'</small></div>'+(k!=='accept'&&!s.direct.includes(i)?btn('direct','Verify receipt',i):'')+'</article>').join('')+'<article><b>Total trip estimate</b><b>$5,900</b></article></section></div></div>'
}
async function submit(b){
 let code
 if(local){
 const res=await fetch(base+(b?routes[b.action][1]:'reset'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b||{})})
 code=res.status;s=await res.json()
 }else if(!b){s=start();code=200}else code=apply(s,b)
 if(code===200&&b?.action!=='direct')actor=routes[s.step]?.[0]||'Owner'
 show()
 if(code!==200){$('#notice').textContent=code===208?'Duplicate ignored. No extra charge or receipt.':'Action blocked ('+code+'). Review the latest step.';$('#notice').scrollIntoView({block:'nearest'})}
}
function act(k,v){return submit(sample(s,k,actor,v))}
function replay(){return submit(s.log.find(x=>x.k==='paid').body)}
$('#reset').onclick=()=>{tab=0;submit(null)}
async function init(){
 if(location.hostname==='127.0.0.1'){
 try{let response=await fetch(base+'state');if(response.ok&&response.headers.get('content-type')?.includes('application/json')){s=await response.json();local=true;actor=routes[s.step]?.[0]||'Owner'}}catch{}
 }
 show()
}
init()
