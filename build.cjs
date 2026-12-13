'use strict';
const fs=require('node:fs'),crypto=require('node:crypto'),vm=require('node:vm');
process.chdir(__dirname);
const read=f=>{
 const src=fs.readFileSync(f,'utf8');
 return (f.startsWith('src/')||f==='LICENSE')?src.replace(/\r\n?/g,'\n'):src;
};
for(const row of JSON.parse(read('vendor/sources.json'))){
 if(crypto.createHash('sha256').update(fs.readFileSync('vendor/'+row.file)).digest('hex')!==row.sha256)throw Error(row.file+' hash mismatch');
}
const taxonomy=Object.fromEntries(JSON.parse(read('vendor/data_categories.json')).data_category.map(x=>[x.fides_key,x.name]));
const licenses=read('LICENSE')+'\n\n'+read('vendor/PapaParse.LICENSE')+'\n\n'+read('vendor/Fideslang.LICENSE')+'\n\n'+read('vendor/fflate.LICENSE');
const code=['model','hints','rules','kit','output','assessment','library','agreements','transfers','operations','template-engine','language','local-en','local-fr','local-de','local-es','local-us','privacy','policy-table','word','lang-pack','ui','field-help','guide','navigation','material-ui','lang-ui','privacy-ui','atlas','lessons','answers','studio','casebook','academy','practice','return','controller'].map(k=>read('src/'+k+'.js')).join('\n');
const unsupported=vm.runInNewContext(read('src/model.js')+'\nObject.values(categories).filter(a=>a[1]&&!taxonomy[a[1]])',{taxonomy});
if(unsupported.length)throw Error('Invalid classification '+unsupported);
const config=Object.entries({taxonomy,licenses,mapArt:read('src/map.svg')}).map(([k,v])=>'const '+k+'='+JSON.stringify(v)+';').join('\n');
const js=read('vendor/fflate.js')+'\n;'+read('vendor/papaparse.min.js')+'\n;(()=>{\n'+config+'\n'+code+'\n})();';
new vm.Script(js);
const generator=['model','rules','library','agreements','transfers','operations','template-engine','language','local-en','local-fr','local-de','local-es','local-us','privacy','policy-table','word','lang-pack'].map(k=>read('src/'+k+'.js')).join('\n');
const archive=vm.runInNewContext(generator+'\nwordPack(library,null)',{fflate:require('./vendor/fflate.js'),Uint8Array,Date});
fs.writeFileSync('DataPass-50-Word.zip',archive);
const local=vm.runInNewContext(generator+'\nstarterPack()',{fflate:require('./vendor/fflate.js'),Uint8Array,Date});
fs.writeFileSync('DataPass-42-Languages.zip',local);
const privacy=vm.runInNewContext(generator+'\nprivacyPack()',{fflate:require('./vendor/fflate.js'),Uint8Array,Date});
fs.writeFileSync('DataPass-Privacy.zip',privacy);
const education=['atlas','lessons','answers','studio','casebook'].map(k=>read('src/'+k+'.js')).join('\n');
const casebook=vm.runInNewContext(generator+'\n'+education+'\nstudioBundle()',{fflate:require('./vendor/fflate.js'),Uint8Array,Date});
fs.writeFileSync('DataPass-DPIA.zip',casebook);
const {cards,refs}=vm.runInNewContext(read('src/atlas.js')+'\n;({cards:Object.values(markets),refs:authorities})');
const guide=['# DPIA 与岗位要求速查','[学习与交付步骤](dpia.md) · [工作台入口](../README.md)','2026-12-13 核对。按国家、地区或美国州检索。EEA 采用共同规则，另列本地核查问题。专项仅覆盖所列事项。待核行中的草案、历史资料、二手来源仅供检索，需向当地机构确认。不能把未找到依据写为无义务。'];
for(const region of new Set(cards.map(x=>x.region))){
 guide.push('## '+region);
 for(const m of cards.filter(x=>x.region===region)){
  guide.push('### '+m.name+' · '+m.tier,m.authority+'　/　'+m.keyword,'**评估**　'+m.assessment,'**岗位**　'+m.dpo,'**下一步**　'+m.action,m.keys.map(k=>'['+refs[k][0]+'](<'+refs[k][1]+'>)').join(' · '));
 }
}
fs.writeFileSync('docs/markets.md',guide.join('\n\n')+'\n');
if(/<\/script/i.test(js))throw Error('Inline script contains an end tag');
fs.writeFileSync('index.html',read('src/shell.html').replace('/*STYLE*/',()=>read('src/style.css')+'\n'+read('src/guide.css')+'\n'+read('src/material.css')+'\n'+read('src/lang.css')+'\n'+read('src/privacy.css')+'\n'+read('src/academy.css')).replace('/*SCRIPT*/',()=>js));
console.log('DataPass 1.4.0 | '+Object.keys(taxonomy).length+' Fideslang entries | '+fs.statSync('index.html').size+' bytes');
