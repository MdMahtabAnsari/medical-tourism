const assert=require('node:assert/strict')
global.window??={}
require('../dist/blueprint/data.js')
const {tables,endpoints}=window.CAREBRIDGE_DATABASE_BLUEPRINT
const {catalog}=require('../dist/blueprint/impact.json')
const effects=new Map(catalog.map(x=>[x.method+' '+x.path,x]))
assert.equal(effects.size,endpoints.length)
for(const e of endpoints){
 const x=effects.get(e.method+' '+e.path)
 assert(x)
 const writes=[...x.insert,...x.update,...x.remove,...x.conditional]
 if(e.method==='GET')assert.equal(writes.length+x.templates.length,0)
 else if(e.native)assert(writes.includes(tables.find(t=>t.name===e.table).sql));else assert(writes.includes('audit_events'))
 for(const name of [...writes,...x.read,...x.guard])assert(tables.some(t=>t.sql===name),name)
 for(const n of x.templates)assert(n.email&&n.subject&&n.to&&n.when&&n.message&&x.insert.includes('outbox_events'))
}
assert(!effects.get('POST /api/v1/team/invitations').insert.includes('principals'))
assert(!effects.get('POST /api/v1/payments/checkout').templates.length)
console.log(effects.size,'checked',catalog.filter(x=>x.templates.length).length,'with notices',catalog.flatMap(x=>x.templates).length,'pairs')
