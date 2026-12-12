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
const code=['model','hints','rules','kit','output','assessment','library','agreements','transfers','operations','template-engine','language','local-en','local-fr','local-de','local-es','local-us','privacy','policy-table','word','lang-pack','ui','guide','navigation','material-ui','lang-ui','privacy-ui','controller'].map(k=>read('src/'+k+'.js')).join('\n');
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
if(/<\/script/i.test(js))throw Error('Inline script contains an end tag');
fs.writeFileSync('index.html',read('src/shell.html').replace('/*STYLE*/',()=>read('src/style.css')+'\n'+read('src/guide.css')+'\n'+read('src/material.css')+'\n'+read('src/lang.css')+'\n'+read('src/privacy.css')).replace('/*SCRIPT*/',()=>js));
console.log('DataPass 1.3.0 | '+Object.keys(taxonomy).length+' Fideslang entries | '+fs.statSync('index.html').size+' bytes');
