const assert=require('node:assert/strict')
const {makeRun,tick,stages}=require('../dist/automation/engine')
const api=require('../dist/automation/contracts.json')
assert.equal(api.length,228)
for(const s of stages)assert(api.some(e=>e.permission===s[4]),s[4])
for(let p=0;p<4;p++)for(let scenario=0;scenario<6;scenario++)for(const manual of [false,true]){
 const r=makeRun(55,p,scenario,manual,'Email',[{enabled:true,trigger:'lead.created',action:'Owner task',id:42}])
 r.status='Running'
 for(let i=0;i<50;i++)tick(r,{Review:'approve',Waiting:'supply',Failed:'retry'}[r.status])
 assert.equal(r.status,scenario===4?'Blocked':scenario===3?'Declined':'Complete')
 assert(r.records['Task 42'])
 if(scenario===4)assert(!r.records.Sharing)
 if(scenario===3)assert(!r.records.Invoice)
 if(scenario===2)assert.equal(r.retry,1)
 if(scenario===5)assert.equal(r.messages.filter(m=>m.i===21).length,1)
 if(r.status==='Complete')assert.equal(r.records.Balance,'$0')
}
const r=makeRun(1,0,0,true);r.status='Running';while(r.status==='Running')tick(r);tick(r,'reject');assert.equal(r.status,'Rejected');assert(!r.records.Patient)
console.log('48 scenario combinations and reviewer rejection passed')
