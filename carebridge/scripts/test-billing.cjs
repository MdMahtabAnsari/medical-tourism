const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
const D=require('../public/payment-demo/engine.js')
const server=require('./server.cjs')()
server.listen(0,'127.0.0.1',async()=>{
try{
 const origin='http://127.0.0.1:'+server.address().port
 for(const hosted of [false,true]){
 const dom={},ctx=vm.createContext({location:{hostname:hosted?'site':'127.0.0.1'},document:{querySelector:q=>dom[q]??={scrollIntoView(){}}},fetch:(url,opts)=>fetch(origin+url,opts)})
 const run=src=>vm.runInContext(src,ctx)
 for(const f of ['engine','demo'])await run(fs.readFileSync(__dirname+'/../public/payment-demo/'+f+'.js','utf8'))
 assert.equal(run('local'),!hosted)
 for(const full of [false,true]){
 run('s.full='+full)
 for(const k of ['accept','direct','issue','send','checkout','fail','checkout','paid',...full?[]:['checkout','paid'],'refund',...full?['reject']:['approve','returned']]){
 await run('act("'+k+'",0)')
 assert.equal(run('s.log[0].k'),k)
 }
 await run('replay()')
 assert.equal(run('s.paid'),300)
 assert.equal(run('s.step'),full?'done':'closed')
 assert.match(dom['#notice'].textContent,/Duplicate/)
 for(let i=0;i<4;i++){run('tab='+i+';show()');assert.ok(dom['#screen'].innerHTML.length>200)}
 await run("submit(null)")
 }
 }
 const s=D.start()
 assert.equal(D.apply(s,D.sample(s,'accept','Admin')),403)
 for(const k of ['accept','issue','send','checkout'])assert.equal(D.apply(s,D.sample(s,k,D.routes[k][0])),200)
 assert.equal(D.apply(s,{...D.sample(s,'paid',D.actors[3]),amountCents:10}),422)
 assert.equal(s.paid,0)
 console.log('Payment walkthrough passed in browser simulation and via HTTP')
}finally{server.close()}
})
