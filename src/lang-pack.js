'use strict';
function localFile(t,code){
 return t.id+'-'+code+'.docx';
}
function externalText(doc){
 return [doc.name,doc.local.warning,...doc.lines.map(x=>x.join('\n')),...gridAsText(doc.grid)].join('\n\n');
}
function starterPack(){
 const files={},guide=['DataPass 1.4.0　/　42 份外文文稿　/　内部草稿','EU 为欧洲工作稿，US 为美国工作稿。同语种的两套文本适用场景不同。请先核对处理事实、适用法及当地语言。','【】为待补字段。核对实际页面与用户路径，完成当地复核后删除草稿提示。','美国 B01、B03 含州法待核项。按适用性删改，勿凭模板承诺已实现的权利机制。',''];
 for(const ed of editions.values()){
  const t=templateById(ed.id),doc=renderEdition(t,ed,null);
  const path=(ed.code.startsWith('us-')?'US':'EU')+'/'+ed.lang+'/'+localFile(t,ed.code);
  files[path]=wordDoc(doc,null);guide.push(path+'　'+t.name+'　'+ed.name);
 }
 guide.push('',...Object.values(languageSources).map(x=>x.join('　')));
 guide.push('',...policyIndex());
 files['00 阅读说明.txt']=fflate.strToU8('\uFEFF'+guide.join('\r\n'));
 return archiveDocs(files,0,null);
}
function privacyPack(){
 const files={},guide=['DataPass 1.4.0　/　隐私政策与收集时告知　/　空白工作稿',
  '先按市场选择文件夹。B01 为完整隐私政策，B03 为收集时使用的短告知。两者的主体、数据用途和权利入口应一致。',
  '中文用于内部梳理。欧洲和美国的英语、西语文件应分开使用。美国涉及加州的部分先核适用性。',
  '按实际处理活动填【】。有多项用途时，在 Word 中加行或到工作台点选用途。核查全文及页面入口，由熟悉当地实践的人员复核后再发布。',
  '这 14 份文稿选自中文包和外文包，未包含任何项目填写内容。',''];
 for(const id of ['B01','B03']){
  const t=templateById(id);
  files['中文/'+localFile(t,'zh')]=wordDoc(t,null);
  guide.push('中文/'+localFile(t,'zh')+'　'+t.name);
  for(const ed of editions.values())if(ed.id===id){
   const path=(ed.code.startsWith('us-')?'US':'EU')+'/'+ed.lang+'/'+localFile(t,ed.code);
   files[path]=wordDoc(renderEdition(t,ed,null),null);
   guide.push(path+'　'+ed.name);
  }
 }
 guide.push('',...policyIndex());
 files['00 阅读说明.txt']=fflate.strToU8('\uFEFF'+guide.join('\r\n'));
 return archiveDocs(files,0,null);
}
function marketPack(list,s){
 const p=languagePlan(s),files={};
 const guide=['DataPass　/　语言交付清单　/　内部使用',p.region+'　'+readership[(s.languages||draftLanguages()).audience]+'　'+p.summary,...p.notes,
 '本包不含中文底稿。目标语言没有内置文本的，会列为翻译任务。请在工作台中按需下载含源文的核对单。外文稿仅包含单独填入的外文值。',''];
 let count=0,open=0;
 for(const t of list){
  guide.push(t.id+'　'+t.name,documentPurpose(t));
  for(const k of p.targets){
   const ed=editionFor(t,s,k);
   if(!ed){
    guide.push('  '+p.label(k)+'　'+(k==='zh'&&!p.us?'见另存的中文底稿，按市场重审':'未内置。需本地起草或人工翻译核对'));open++;continue;
   }
   const doc=renderEdition(t,ed,s),path=localFile(t,ed.code);
   files[path]=wordDoc(doc,s);count++;
   guide.push(path+'　'+ed.name,'  待填　'+(doc.missing.join('、')||'请复核全文'));
   if(doc.stale.length)guide.push('  原稿、受众或市场改变，需重译　'+doc.stale.join('、'));
  }
 }
 guide.splice(2,0,'已生成 '+count+' 份外文工作稿，另有 '+open+' 项待单独处理。');
 guide.push('','核对正确语言、经营主体、权利入口、退款规则、跟踪开关及实际响应。删除内部提示后交当地人员复核。',...p.refs.map(k=>languageSources[k].join('　')));
 if(list.some(t=>['B01','B03'].includes(t.id)))guide.push('',...policyIndex());
 files['00 语言交付清单.txt']=fflate.strToU8('\uFEFF'+guide.join('\r\n'));
 return {count,open,data:archiveDocs(files,0,s)};
}
