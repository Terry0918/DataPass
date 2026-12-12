'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
process.chdir(require('node:path').join(__dirname,'..'));
const fflate=require('../vendor/fflate.js');
const ctx=vm.createContext({fflate,assert,console,Uint8Array,Papa:require('../vendor/papaparse.min.js'),taxonomy:{}});
const files=['model','hints','rules','kit','output','assessment','library','agreements','transfers','operations','template-engine','language','local-en','local-fr','local-de','local-es','local-us','privacy','policy-table','word'];
vm.runInContext(files.map(n=>fs.readFileSync('src/'+n+'.js','utf8')).join('\n')+String.raw`
const s=blank('custom');s.materials=materialDraft();
const a=s.materials.answers,ids=()=>recommend(s).ids;
assert.equal(new Set(library.map(t=>t.id)).size,50);
assert.equal(library.length,50);
for(const t of library){
 assert.match(t.id,/^[A-G]\d{2}$/);
 assert(t.lines.length>=3&&t.lines.every(l=>l.length===2&&l.every(Boolean)),t.id);
 assert(t.links.every(k=>references[k][1].startsWith('https://')));
 assert(fieldsIn(t).length>0);
 const z=fflate.unzipSync(wordDoc(t,null));
 assert(fflate.strFromU8(z['word/document.xml']).includes('内部草稿'));
}
for(const [,bundle] of Object.values(packs))assert(bundle.split(' ').every(templateById));
assert(!ids().includes('C01')&&!ids().includes('D02'));
s.vendor='yes';assert(ids().includes('C01'));
s.vendor='no';s.role='p';assert(ids().includes('C01')&&ids().includes('A05')&&!ids().includes('A04'));
s.role='j';assert(ids().includes('C05')&&!ids().includes('C01'));
a.risk='yes';assert(ids().includes('D02')&&assess(s).some(t=>t.id==='DPIA'&&t.phase===0));
a.risk='no';s.publicArea='yes';assert(ids().includes('D02'));
Object.assign(a,{exporter:'yes',adequate:'no',tool:'scc',importer:'no',outRole:'c',inRole:'c',principal:'yes',returned:'mixed',auth:'specific'});
const cross=()=>transferPlan(s);
for(const route of ['u','local','direct','employee']){
 s.route=route;assert.equal(cross().mod,0);assert(!ids().includes('E11'));
}
s.route='third';
for(const [k,vs] of Object.entries({exporter:['u','no'],adequate:['u','yes'],tool:['u','exception'],importer:['u','yes'],outRole:['u'],inRole:['u']})){
 const was=a[k];
 for(const value of vs){
  a[k]=value;assert.equal(cross().mod,0);assert(!ids().includes('E03')&&!ids().includes('E11'));
 }
 a[k]=was;
}
a.tool='other';assert(ids().includes('E11')&&!ids().includes('E03'));a.tool='scc';
for(const [i,pair] of ['cc','cp','pp','pc'].entries()){
 a.outRole=pair[0];a.inRole=pair[1];
 assert.equal(cross().mod,i+1);
 assert.deepEqual(ids().filter(x=>/^E0[4-7]$/.test(x)),['E0'+(i+4)]);
 assert.equal(ids().includes('E09'),i!==3);
 assert.equal(ids().includes('E10'),i===1||i===2);
 assert(ids().includes('E11'));
 a.auth='general';assert(!ids().includes('E10'));a.auth='specific';
}
assert(cross().tia.includes('整组'));
a.returned='only';assert(!ids().includes('E11')&&cross().tia.includes('不要求'));
a.returned='u';assert(cross().tia.includes('待核')&&!ids().includes('E11'));
a.principal='no';assert.equal(cross().mod,0);
s.fields=fieldsOf(['email','quantity','action']);assert(!materialValues(s).数据类别);
s.guide.verified=true;assert.equal(materialValues(s).数据类别,'邮箱');
s.fields.push({kind:'other',label:'misc'});assert(!materialValues(s).数据类别);
s.materials.picked=['A03','B01'];s.materials.values['通用/产品']='One & <two> 【控制者】';
s.materials.values['通用/控制者']='Third';s.guide.reviewer='Never publish this string';
const publicDoc=docText(templateById('B01'),s);
assert(publicDoc.includes('One & <two> 【控制者】')&&!publicDoc.includes(s.guide.reviewer));
assert(!docText(templateById('B01'),null).includes('One &'));
const b=restore(JSON.stringify(s));assert.deepEqual(b.materials,s.materials);
assert(brief(b).includes('项目分标与交付验收表'));
for(const invalid of [{picked:['C99']},{answers:{}},{values:{'通用/产品':'a'.repeat(801)}},{values:{'E03/模块建议':'tamper'}}]){
 assert.throws(()=>restore(JSON.stringify({...s,materials:{...s.materials,...invalid}})));
}
console.log('PASS 50 Word files, library references, 4 modules, scope gates, TIA, DPIA, role, restore and draft isolation');
`,ctx);
