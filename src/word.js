'use strict';
const docLabel=t=>t.id+' '+t.name.replace(/[\\/:*?"<>|]/g,'-');
const docWarning='内部草稿 · 使用前请核实事实、适用法、语言与签署主体。';
const draftNotice=t=>docWarning+(/^E0[3-9]$|^E10$/.test(t.id)?' 本页不构成正式 SCC 文本。':'');
function docText(t,s){
 const {lines,missing,grid}=compose(t,s);
 return [docLabel(t),draftNotice(t),...lines.map(l=>l.join('\n')),...gridAsText(grid),'起草提示（对外前删除）',t.when,t.how,'待补项目　'+(missing.join('、')||'请人工复核全文'),t.law,...t.links.map(k=>references[k].join('　'))].join('\n\n');
}
// The blank pack must reproduce byte-for-byte across time zones.
const archiveDocs=(files,level,project)=>fflate.zipSync(files,project?{level}:{level,mtime:new Date(2026,11,12)});
function wordDoc(t,s){
 const {lines,missing,grid}=t.local?t:t.handoff?{lines:t.lines,missing:fieldsIn(t)}:compose(t,s);
 const xml=x=>String(x).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
 const header='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
 const ns='http://schemas.openxmlformats.org/wordprocessingml/2006/main',rels='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
 const relationships=rows=>'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+rows.map(([type,target],i)=>'<Relationship Id="rId'+(i+1)+'" Type="'+rels+'/'+type+'" Target="'+xml(target)+'"'+(type==='hyperlink'?' TargetMode="External"':'')+'/>').join('')+'</Relationships>';
 const files={};
 const put=(name,body)=>{files[name]=fflate.strToU8(header+body)};
 put('[Content_Types].xml','<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>');
 put('_rels/.rels',relationships([['officeDocument','word/document.xml']]));
 put('word/_rels/document.xml.rels',relationships([['styles','styles.xml'],...t.links.map(k=>['hyperlink',references[k][1]])]));
 const compact=/^(C01|E0[3-7])$/.test(t.id);
 const style=(id,label,size,color,bold,before,keep=false)=>`<w:style w:type="paragraph" w:styleId="${id}" ${id==='Normal'?'w:default="1"':''}><w:name w:val="${label}"/>${id==='Normal'?'':'<w:basedOn w:val="Normal"/>'}<w:pPr>${keep?'<w:keepNext/><w:keepLines/>':''}<w:widowControl/><w:spacing w:before="${before}" w:after="${compact?60:90}" w:line="${compact?285:340}" w:lineRule="auto"/>${id==='Heading1'?'<w:outlineLvl w:val="0"/>':''}</w:pPr><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:eastAsia="Microsoft YaHei"/>${bold?'<w:b/>':''}<w:color w:val="${color}"/><w:sz w:val="${size}"/><w:lang w:val="${t.local?.standard||'en-US'}" w:eastAsia="zh-CN"/></w:rPr></w:style>`;
 put('word/styles.xml',`<w:styles xmlns:w="${ns}">`+style('Normal','Normal',22,'203630',false,0)+style('Title','Title',36,'123F39',true,0,true)+style('Heading1','heading 1',25,'12594B',true,compact?90:135,true)+style('Meta','Draft note',19,'785122',false,30)+style('Guide','Instructions',20,'435954',false,0)+(grid?style('TableLabel','Column label',19,'12594B',true,0,true)+style('TableValue','Value',19,'203630',false,0):'')+'</w:styles>');
 const para=(id,value,br=false)=>'<w:p><w:pPr><w:pStyle w:val="'+id+'"/>'+(id==='Guide'?'<w:keepNext/>':'')+(br?'<w:pageBreakBefore/>':'')+'</w:pPr>'+value.split(/(【[^】]+】)/g).map(x=>'<w:r>'+(/^【.*】$/.test(x)?'<w:rPr><w:color w:val="965615"/><w:shd w:fill="FFF1CE"/></w:rPr>':'')+'<w:t xml:space="preserve">'+xml(x).replace(/\r?\n/g,'</w:t><w:br/><w:t xml:space="preserve">')+'</w:t></w:r>').join('')+'</w:p>';
 const body=t.local?para('Meta','DataPass    /    '+t.id+'    /    '+t.local.standard+'    /    '+t.local.count+'    '+missing.length)+para('Title',t.name)+para('Meta',t.local.warning)+lines.map(([h,p])=>para('Heading1',h)+para('Normal',p)).join('')+wordGrid(grid,para):para('Meta','DataPass    /    '+t.id+'    /    '+groups[t.group]+'    /    待补 '+missing.length+' 项')+para('Title',t.name)+para('Meta',draftNotice(t))+
  lines.map(([h,p],i)=>para('Heading1',h,!s&&t.id==='E11'&&i===4)+para('Normal',p)).join('')+wordGrid(grid,para)+para('Heading1','起草提示（对外前删除）')+para('Guide',t.when+' '+t.how)+
  para('Guide',t.law+'　·　规则核对日 2026-12-12')+
  '<w:p>'+t.links.map((k,i)=>`<w:hyperlink r:id="rId${i+2}"><w:r><w:rPr><w:color w:val="12594B"/><w:sz w:val="19"/><w:u w:val="single"/></w:rPr><w:t>${xml(references[k][0])}</w:t></w:r></w:hyperlink><w:r><w:t>　</w:t></w:r>`).join('')+'</w:p>';
 put('word/document.xml',`<w:document xmlns:w="${ns}" xmlns:r="${rels}"><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1190" w:bottom="1134" w:left="1190" w:header="560" w:footer="560" w:gutter="0"/></w:sectPr></w:body></w:document>`);
 return archiveDocs(files,6,s);
}
function wordPack(list,s){
 const files={},index=['渡数 DataPass 1.4.0　·　'+(s?'项目草稿':'空白模板')+'　·　'+list.length+' 份',docWarning,
 '分工示例见模板库 A03。SCC 工作单不能代替正式文本。每个处理目的、接收主体与传输路径单独建档。查找 Word 中的【】补全，删除不适用段落、内部提示和草稿标记，核对实际产品行为。各类备选文件不应全部签署。','正式条款下载　'+references.clauses[1]];
 if(s){
  const r=recommend(s);
  index.push('',r.dpa,r.dpia,r.cross.moduleName,r.cross.reason,r.cross.tia,'手动选择的文件可能不适用，以核实后的路径为准。');
 }
 for(const t of list){
  const missing=compose(t,s).missing;
  files[docLabel(t)+'.docx']=wordDoc(t,s);
  index.push('',docLabel(t),t.when,t.how,'待补　'+(missing.join('、')||'请人工复核全文'),t.law,...t.links.map(k=>references[k].join('　')));
 }
 if(list.some(t=>['B01','B03'].includes(t.id)))index.push('','隐私政策范本对照',...policyIndex());
 files['00 使用说明与材料目录.txt']=fflate.strToU8('\uFEFF'+index.join('\r\n'));
 return archiveDocs(files,0,s);
}
