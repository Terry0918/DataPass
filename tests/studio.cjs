'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
process.chdir(require('node:path').join(__dirname,'..'));
const fflate=require('../vendor/fflate.js');
const files=['model','rules','library','agreements','transfers','operations','template-engine','language','local-en','local-fr','local-de','local-es','local-us','privacy','policy-table','word','lang-pack','assessment','atlas','lessons','answers','studio','casebook'];
vm.runInNewContext(files.map(n=>fs.readFileSync('src/'+n+'.js','utf8')).join('\n')+String.raw`
const cards=Object.values(markets);
assert.equal(cards.length,83);
assert.equal(cards.filter(m=>m.tier==='EEA').length,30);
assert.equal(cards.filter(m=>m.region==='东南亚').length,11);
assert.equal(new Set(cards.map(m=>m.name)).size,83);
const validate=k=>{assert(authorities[k]?.[0],k);assert.equal(new URL(authorities[k][1]).protocol,'https:')};
for(const m of cards){
 assert.equal(countryQuestions(m).length,8);
 assert(m.keys.length>0);m.keys.forEach(validate);
 assert(!marketText([m]).includes('undefined'));
}
for(const x of course){
 assert(templateById(x[13]));assert([0,1].includes(x[10]));
 x[12].split(' ').forEach(validate);
}
for(const x of glossary){assert(course[x[3]]);x[4].split(' ').forEach(validate)}
const s=blank('custom');s.studio=draftLab();
const d=s.studio;d.market='FR';s.publicArea='yes';s.gov='no';s.monitor='no';s.special='no';
assert.match(diagnose(d).line,/第35条/);assert(!diagnose(d).role.includes('优先办理'));
s.publicArea='no';s.monitor='yes';assert.match(diagnose(d).role,/任命/);
s.publicArea='yes';d.market='DE';assert.match(diagnose(d).role,/BDSG/);
d.market='VN';assert(!diagnose(d).line.includes('第35条'));assert(!diagnose(d).role.includes('GDPR'));
for(const dirty of [{market:'x'},{market:'__proto__'},{stage:8},{risks:[]},{signals:[0,0]},{quiz:{z:1}},{quiz:{1:8}},{signals:[9]},{notes:{}}]){
 assert.throws(()=>cleanStudio({...d,...dirty}));
}
assert.equal(cleanStudio(workedExample()).risks.length,2);
assert.equal(course.length,8);assert.equal(glossary.length,25);assert.equal(examples.length,8);
const zip=fflate.unzipSync(studioBundle());assert.equal(Object.keys(zip).length,7);
const inner=fflate.unzipSync(zip['01 教学案例 法国酒店排障.docx']);
const text=fflate.strFromU8(inner['word/document.xml']);
for(const word of ['EX-T03','EX-T04','未通过','第36条','法国','暂缓'])assert(text.includes(word),word);
assert(!text.includes('undefined'));
console.log('PASS 83 market records, source references, course, screening, validation, worked Word example');
`,{fflate,assert,console,Uint8Array,Date,URL});
