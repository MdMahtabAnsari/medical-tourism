import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {organizationRoles,memberRoleByCode,hasMatchingGrant,matchesKind} from '../packages/auth/src/permissions.ts'
const {roles,grants}=JSON.parse(readFileSync(new URL('../docs/role-policy.json',import.meta.url)))
let count=0
for(const role of Object.keys(roles)){
 const key=memberRoleByCode[role]
 for(const permission of new Set(grants.map(g=>g.permission))){
  const [resource,action]=permission.split('.')
  const expected=grants.some(g=>g.role===role&&g.permission===permission)
  assert.equal(organizationRoles[key].authorize({[resource]:[action]}).success,expected)
  assert.equal(hasMatchingGrant(key,role,permission),expected)
  assert.equal(hasMatchingGrant('member',role,permission),false)
  count++
 }
 assert.equal(organizationRoles[key].authorize({member:['update']}).success,role==='OWNER')
}
assert(!matchesKind('PATIENT','OWNER'))
assert(!matchesKind('STAFF','PATIENT'))
assert(!hasMatchingGrant('owner','OWNER','payments.record'))
assert(!hasMatchingGrant('admin','ADMIN','patients.read'))
assert(!hasMatchingGrant('patient','OWNER','roles.create'))
console.log(count,'role/action pairs passed')

import {allowsBoundGrant as check} from '../packages/auth/src/permissions.ts'
const bind=(json,permission='leads.read',name='intake',member='intake')=>check(member,'SALES_EXECUTIVE',permission,'r1',name,json)
assert(bind('{"leads":["read"]}'))
assert(!bind('{"leads":["read"]}','payments.record'))
assert(!bind('{"payments":["record"]}','payments.record'))
assert(!bind('{"leads":["update"]}'))
assert(!bind('broken'))
assert(!bind('{"leads":["read"]}','leads.read','intake','other'))
assert(!bind('{"leads":["read"]}','leads.read','owner','owner'))
assert(!check('intake','OWNER','leads.read','r1','intake','{"leads":["read"]}'))
assert(check('sales_executive','SALES_EXECUTIVE','leads.read',null,null,null))
console.log("Dynamic binding checks passed")
