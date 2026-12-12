'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
process.chdir(require('node:path').join(__dirname,'..'));
const fflate=require('../vendor/fflate.js');
const ctx=vm.createContext({fflate,assert,console,Uint8Array,Papa:require('../vendor/papaparse.min.js'),taxonomy:{},Date});
const files=['model','hints','rules','kit','output','assessment','library','agreements','transfers','operations','template-engine','language','local-en','local-fr','local-de','local-es','local-us','privacy','policy-table','word','lang-pack'];
vm.runInContext(files.map(n=>fs.readFileSync('src/'+n+'.js','utf8')).join('\n')+String.raw`
const s=blank('custom');s.materials=materialDraft();
const t=templateById('B01'),p=()=>languagePlan(s),ed=k=>editionFor(t,s,k);
assert.equal(restore(JSON.stringify(s)).languages,undefined);
assert.equal(ed('en'),undefined);
s.market='fr';assert.equal(ed('fr').code,'fr');
s.market='other';s.country='西班牙';assert.equal(ed('es').code,'es');
s.market='de';s.languages=draftLanguages();const cfg=s.languages;
cfg.channels=['en','de','it'];assert.deepEqual(p().targets,['de','en','it']);
assert.equal(ed('it'),undefined);
assert.equal(ed('en').code,'en');
cfg.market='ca';cfg.channels=['es','fr'];
assert.equal(ed('en').code,'us-en');assert.equal(ed('es').code,'us-es');assert.equal(ed('fr'),undefined);
assert.equal(editionFor(templateById('B05'),s,'en'),undefined);
assert(p().notes.some(x=>x.includes('CCPA')));
assert(!p().notes.some(x=>x.includes('德语')));
cfg.market='unknown';assert.equal(ed('es'),undefined);
cfg.market='eu';cfg.channels=[];assert.equal(p().targets.length,0);
cfg.market='ca';cfg.channels=['es'];s.materials.values['通用/产品']='中文产品';
const en=ed('en'),k='us-en/通用/产品';
cfg.values[k]={source:'中文产品',text:'New <Name> & Co',market:'ca',audience:'mixed'};
s.guide.reviewer='Hidden Reviewer';
assert.deepEqual(restore(JSON.stringify(s)).languages,cfg);
assert(brief(s).includes('加州'));
const extract=zip=>fflate.strFromU8(fflate.unzipSync(zip)['word/document.xml']);
const doc=()=>extract(wordDoc(renderEdition(t,ed('en'),s),s));
assert(doc().includes('New &lt;Name&gt; &amp; Co'));
assert(!doc().includes('Hidden Reviewer')&&!doc().includes('中文产品'));
assert(!externalText(renderEdition(t,ed('es'),s)).includes('New <Name>'));
cfg.audience='business';assert(!doc().includes('New &lt;Name&gt;'));cfg.audience='mixed';
cfg.market='us';assert(!doc().includes('New &lt;Name&gt;'));
cfg.market='fr';cfg.channels=['en'];assert(!doc().includes('New &lt;Name&gt;'));
cfg.market='ca';cfg.channels=['es'];s.materials.values['通用/产品']='另一产品';
assert(!doc().includes('New &lt;Name&gt;'));
assert.deepEqual(renderEdition(t,en,s).stale,['产品']);
const pack=marketPack([t,templateById('E05')],s);
assert.equal(pack.count,2);assert.equal(pack.open,2);
for(const bad of [{channels:['fake']},{market:'calif'},{values:{oops:{source:'',text:'bad'}}},{values:{[k]:{source:'',text:'a'.repeat(801)}}}]){
 assert.throws(()=>restore(JSON.stringify({...s,languages:{...cfg,...bad}})));
}
assert.equal(editions.size,42);
for(const rows of [{eu:['unknown'],us:[]},{eu:[],us:['promo','promo']},{eu:'order',us:[]},{eu:['constructor'],us:[]}]){
 assert.throws(()=>restore(JSON.stringify({...s,policyRows:rows})));
}
const pair=fflate.unzipSync(privacyPack());
assert.equal(Object.keys(pair).length,15);
assert.equal(Object.keys(pair).filter(k=>k.endsWith('.docx')&&k.includes('B01')).length,7);
const z=fflate.unzipSync(starterPack());assert.equal(Object.keys(z).length,43);
for(const ed of editions.values()){
 const t=templateById(ed.id),draft=renderEdition(t,ed,null),xml=extract(wordDoc(draft,null));
 assert.equal(ed.slots.size,draft.missing.length);
 assert(!/[\u4e00-\u9fff]/.test(xml),ed.code+' '+t.id);
 assert(!xml.includes('undefined'));
 if(ed.code.startsWith('us-'))assert(!/GDPR|EEA|EEE/.test(xml));
 if(!ed.code.startsWith('us-'))assert.deepEqual([...ed.slots.keys()].sort(),fieldsIn(t).sort());
 const sample=blank('custom');sample.languages=draftLanguages();
 for(const field of ed.slots.keys()){
  const key=localKey(ed.code,t,field);
  sample.languages.values[key]={source:translationBase(t,sample,field),text:'value',market:languagePlan(sample).market,audience:'mixed'};
 }
 assert.equal(renderEdition(t,ed,sample).missing.length,0);
}
console.log('PASS 42 editions, slot mappings, missing translations, market isolation, stale values, restore and language packs');
`,ctx);
