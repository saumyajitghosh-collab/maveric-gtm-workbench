const {test}=require('node:test'),assert=require('node:assert/strict'),G=require('./engine');
test('capital markets maps to three core offerings; not AML',()=>{const a=G.analyze(G.sample());for(const id of ['pulse','prism','context'])assert(a.fit.some(p=>p.id===id));assert(!a.fit.some(p=>p.id==='trex'));});
test('portfolio cases span four domains',()=>{assert.equal(new Set(G.demos.map(x=>x.domain)).size,4);assert.equal(G.analyze(G.sample(2)).fit[0].id,'trex');});
test('unknown requirement is not falsely mapped',()=>assert.equal(G.mapReq({text:'Install office furniture'}).route,'Bespoke / discovery'));
test('value arithmetic and zero baseline',()=>{const o=G.sample();assert.equal(G.analyze(o).annual,840000);o.volume=0;assert.equal(G.analyze(o).payback,null);});
test('qualification blocks approval without evidence',()=>{const o=G.sample();o.stage=1;assert(G.canApprove(o,1));Object.assign(o,{sponsor:'A',budget:'B',timeline:'C',owner:'D',next:'E',evidence:'Workshop minutes'});assert.equal(G.canApprove(o,1),'');});
test('reconciliation detects duplicate, missing, break, matched and tolerance',()=>{const r=G.reconcile(G.tradeRows);assert.deepEqual(r.map(x=>x.status),['Matched','Amount break','Missing feed','Duplicate','Duplicate','Matched']);assert.equal(G.reconcile(G.tradeRows,5000)[1].status,'Matched');});
test('exports each requirement and governance section',()=>{const o=G.sample();const r=G.report(o);for(const q of o.requirements)assert(r.includes(q.id));assert(r.includes('Engineering handover'));});
