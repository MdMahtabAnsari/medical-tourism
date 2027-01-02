import {readFileSync,existsSync} from "node:fs"
import assert from "node:assert/strict"
const modules=JSON.parse(readFileSync("apps/web/features/records/catalog.json","utf8"))
const paths=new Set()
function verify(path,content){
 assert(!paths.has(path),path)
 paths.add(path)
 const file="apps/web/out/"+path+"index.html"
 assert(existsSync(file),file)
 const html=readFileSync(file,"utf8")
 assert(html.includes(content),path+" missing "+content)
 assert(!html.includes('NEXT_HTTP_ERROR_FALLBACK;404</'),path)
}
verify("","Operations overview")
verify("crm/","Enquiry pipeline")
verify("leads/new/","New enquiry")
for(const m of modules){
 assert(m.api.startsWith("/api/v1/")&&m.permission&&m.roles.length)
 verify(m.slug+"/",m.title.replaceAll("&","&amp;"))
 for(const row of m.rows){
  for(const col of m.columns)assert.equal(typeof row[col.key],"string",m.slug+" "+col.key)
  verify(m.slug+"/"+row.id+"/",row.id)
 }
}
console.log(paths.size,"unique HTML pages checked")
const home=readFileSync("apps/web/out/index.html","utf8")
const prefix=home.includes('href="/frontend/crm/')?"/frontend":""
for(const p of paths){
 const html=readFileSync("apps/web/out/"+p+"index.html","utf8")
 for(const [,href] of html.matchAll(/<a [^>]*href="([^"]+)"/g)){
  if(href.startsWith("#")||href==="/")continue
  assert(href.startsWith(prefix+"/") && paths.has(href.slice(prefix.length+1)),p+" -> "+href)
 }
}
console.log("All static navigation targets resolved")
