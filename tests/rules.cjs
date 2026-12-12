'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
process.chdir(require('node:path').join(__dirname,'..'));
const Papa=require('../vendor/papaparse.min.js');
const taxonomy=Object.fromEntries(require('../vendor/data_categories.json').data_category.map(t=>[t.fides_key,t.name]));
const {assess,blank,parseNames,restore,csv,brief,sources,scenes,options,openQuestions,analyse,invalidate,activeOpinion,papers,entry}=vm.runInNewContext(['model','hints','rules','kit','output','assessment'].map(k=>fs.readFileSync('src/'+k+'.js','utf8')).join('\n')+'\n;({assess,blank,parseNames,restore,csv,brief,sources,scenes,options,openQuestions,analyse,invalidate,activeOpinion,papers,entry})',{Papa,taxonomy});
let n=0;
function test(name,run){run();console.log('OK',++n,name)}
const input=(updates={})=>Object.assign(blank(),updates);
const task=(updates,id)=>assess(input(updates)).find(t=>t.id===id);
test('regional scope and representative',()=>{
 for(const scope of Object.keys(options.scope))assert.equal(!!task({scope},'REP'),['target','watch'].includes(scope));
 assert.ok(task({market:'outside'},'OUT'));
});
test('direct and same legal entity do not trigger SCC selection',()=>{
 for(const route of Object.keys(options.route))assert.equal(!!task({route},'TRANSFER'),route==='third');
 assert.match(task({route:'employee'},'ROUTE').how,/同一主体/);
});
test('EU and China directions are independent',()=>{
 for(const route of Object.keys(options.route))for(const china of ['u','yes','no'])assert.equal(!!task({route,china},'CN'),china==='yes');
});
test('DPO and DPIA differentiated',()=>{
 assert.equal(task({publicArea:'yes'},'DPIA').phase,0);assert.equal(task({publicArea:'yes'},'DPO').phase,1);
 assert.equal(task({gov:'yes'},'DPO').phase,0);assert.equal(task({monitor:'yes'},'DPO').phase,0);
 assert.equal(task({scoring:'yes'},'DPIA').phase,0);
 for(const core of ['u','yes','no']){
  const q={special:'yes',scale:'yes',core};
  assert.equal(task(q,'DPIA').phase,0);assert.equal(task(q,'DPO').phase,core==='yes'?0:1);
 }
 assert.equal(task({special:'yes',scale:'no'},'DPIA').phase,1);
});
test('separate roles and records',()=>{
 assert.ok(task({role:'j'},'JOINT'));assert.ok(!task({role:'p'},'BASIS'));assert.match(task({role:'p'},'INC').how,/控制者/);
 assert.ok(task({role:'p',vendor:'no'},'DPA'));assert.ok(!task({role:'c',vendor:'no'},'DPA'));
});
test('country overlays',()=>{
 assert.ok(task({market:'de'},'DE'));assert.ok(task({market:'fr'},'FR'));assert.ok(!task({market:'fr'},'DE'));
 assert.ok(task({market:'fr',track:'yes'},'COOKIE').links.includes('frCookie'));
});
test('field suggestions and contradictory claims',()=>{
 const fields=parseNames('姓名，诊断,人脸模板,订单号,儿童年龄,未知项','manual');
 assert.equal(fields.map(f=>f.kind).join(','),'name,health,bio,id,child,other');
 assert.match(task({fields,special:'no'},'SENSITIVE').why,/冲突/);
 assert.ok(task({fields},'CHILD'));assert.ok(!task({fields:parseNames('camera','manual')},'SENSITIVE'));
});
test('unknown is retained, no release implied',()=>{
 assert.ok(openQuestions(blank()).length>5);assert.ok(task({},'GAPS'));assert.match(brief(blank()),/待核实/);
 assert.ok(!brief(blank()).includes('可以上线'));
});
test('CSV quoted names, TSV, no values',()=>{
 const fields=parseNames('"billing, address",email,phone\r\nsecret,a@b.com,+123','csv');
 assert.equal(fields[0].label,'billing, address');assert.equal(fields.length,3);
 assert.ok(!JSON.stringify(fields).includes('secret'));
 assert.equal(parseNames('邮箱\t电话\t未知项','tsv').length,3);
});
test('static HTML names only',()=>{
 const a=parseNames('<script>let x="<input name=fake>"</script><!-- <input name=foo> --><input name=email value="secret"><input name=email><select name=phone></select><textarea name="message">secret</textarea>','html');
 assert.equal(a.map(f=>f.label).join(','),'email,phone,message');assert.ok(!JSON.stringify(a).includes('secret'));
});
test('dynamic names are candidates, not confirmed collection',()=>{
 const fields=parseNames('<script>var t=\'<input name="late">\'</script>','html');
 assert.equal(fields.length,0);
 const state=input({dynamic:['late'],tags:['Google tag']});
 assert.ok(task(state,'DYNAMIC'));assert.ok(task(state,'COOKIE'));
 assert.equal(restore(JSON.stringify(state)).dynamic[0],'late');
});
test('formula escaping and invalid headers',()=>{
 const t=csv(input({fields:parseNames('=2+2,＋test','manual')}),'fields');
 assert.ok(t.includes("'=2+2"));assert.ok(t.includes("'＋test"));
 for(const invalid of ['', 'abc@test.com', 'a'.repeat(91),Array.from({length:251},(_,i)=>i).join(',')])assert.throws(()=>parseNames(invalid,'manual'));
});
test('project validator and evidence handling',()=>{
 const s=blank();s.checks.SCOPE={proof:'',owner:'测试',done:true};
 assert.equal(restore(JSON.stringify(s)).checks.SCOPE.done,false);
 for(const x of [{v:3},{scene:'constructor'},{fields:[{label:'x',kind:'__proto__'}]},{role:'unknown'}])assert.throws(()=>restore(JSON.stringify(input(x))));
});
test('execution kit adapts to recipient and role',()=>{
 const d=csv(input({route:'direct',track:'no',role:'p'}),'kit');
 assert.ok(!d.includes('07A')&&!d.includes('05D')&&!d.includes('05A'));
 const rows=Papa.parse(csv(input({route:'third',track:'yes',role:'c',china:'yes'}),'kit')).data;
 assert.equal(rows.filter(r=>r[0].startsWith('05D')).length,4);
 assert.ok(rows.some(r=>r[0].startsWith('07A'))&&rows.every(r=>r.length===10));
});
test('old projects migrate without verification claims',()=>{
 const x=blank();x.v=1;delete x.guide;
 const b=restore(JSON.stringify(x));assert.equal(b.v,2);assert.equal(b.guide.screen,'report');assert.equal(b.guide.verified,false);
});
test('worksheet identity, evidence and inactive rows',()=>{
 const s=input({route:'third',track:'yes',china:'yes',role:'p'});
 const all=papers(s);assert.equal(new Set(all.map(x=>x.key)).size,all.length);
 for(const row of all)s.guide.answers[row.key]={...entry(s.guide,row.key),state:'recorded',note:'模拟',evidence:'K-1'};
 assert.equal(analyse(restore(JSON.stringify(s))).open.length,0);
 s.route='local';invalidate(s);
 assert.ok(!brief(s).includes('07A-接收地'));
 assert.ok(analyse(s).open.length>0);
});
test('a stale review cannot be treated as current',()=>{
 const s=blank();
 Object.assign(s.guide,{decision:'limited',reason:'模拟',date:'2026-12-12',reviewer:'A',limit:'示例'});
 assert.ok(activeOpinion(s.guide));invalidate(s,'fields');assert.ok(!activeOpinion(s.guide));
 assert.match(analyse(restore(JSON.stringify(s))).opinion,/重审/);
 for(const extra of [{step:60},{decision:'confirmed'},{answers:{bad:{state:'na'}}}])assert.throws(()=>restore(JSON.stringify({...s,guide:{...s.guide,...extra}})));
});
test('cross product, citations, exports, reversible state',()=>{
 let runs=0;
 for(const scene of Object.keys(scenes))for(const market of Object.keys(options.market))for(const role of Object.keys(options.role))for(const route of Object.keys(options.route)){
  const s=Object.assign(blank(scene),{market,role,route}),a=assess(s);
  assert.equal(new Set(a.map(t=>t.id)).size,a.length);assert.ok(a.every(t=>t.owner&&t.proof&&t.how&&t.links.every(k=>sources[k][1].startsWith('https://'))));
  assert.equal(JSON.stringify(restore(JSON.stringify(s))),JSON.stringify(s));
  for(const mode of ['tasks','fields','ropa']){
   const data=Papa.parse(csv(s,mode)).data;
   assert.equal(data.length,mode==='tasks'?a.length+1:mode==='fields'?s.fields.length+1:2);
   assert.ok(data.every(row=>row.length===data[0].length));
  }
  runs++;
 }
 assert.equal(runs,600);
});
console.log('PASS',n,'groups');
