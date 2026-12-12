'use strict';
// Structure informed by General Legal, PC (CC0). All text and rendering here are DataPass work.
const policyRefs={
 glEU:['General Legal · GDPR 扩展模板','https://github.com/General-Legal/legal-templates/blob/bac15c1ec456f813e806907bcbcb1d469ddab256/templates/privacy-policy-gdpr/template.md','CC0 1.0','逐项关联用途、数据和适用依据。核对主体、跨境和适用地域，勿沿用美国公司的预设。'],
 glUS:['General Legal · 美国模板','https://github.com/General-Legal/legal-templates/blob/bac15c1ec456f813e806907bcbcb1d469ddab256/templates/privacy-policy-us/template.md','CC0 1.0','按数据类别区分商业披露与出售或共享。模板开头有混用的地域说明，不能据标题判断适用范围。'],
 cnilForm:['法国 CNIL · 表单短告知','https://www.cnil.fr/fr/exemples-de-formulaire-de-collecte-de-donnees-caractere-personnel','监管示例','对照两种表单写法。提交前显示关键信息，完整政策与申请入口应能打开。'],
 cnilShop:['法国 CNIL · 电商与营销','https://www.cnil.fr/fr/exemple-dinformation-clients-dun-site-de-vente-en-ligne-prospection-par-courriel-et-transmission-de','监管示例','订单、营销及向合作伙伴提供资料分开核对。不要照搬案例中的处理依据和期限。'],
 auto:['Automattic · 公开隐私政策','https://github.com/Automattic/legalmattic/blob/79db26dbedd0d7fc61f55b0f730f9f06898fbc65/Privacy-Policy.md','CC BY-SA 4.0','参考主动提供、自动采集和其他来源的分法，区分公开内容与对外提供。'],
 base:['Basecamp · SaaS 隐私政策','https://github.com/basecamp/policies/blob/05fb1f9ddaaf604fc5816990fa66f3ffd7f0a462/privacy/index.md','CC BY 4.0','参考账号、付款、权限和删除后的备份安排。核实自己的实际做法。'],
 regEU:['欧盟 GDPR 第 12–14、21 条','https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/','法规','明确告知义务。适用第 21 条时，最迟首次联系时清楚、单独提示反对权。'],
 regUS:['加州 CCPA 规则 §§ 7011、7012','https://cppa.ca.gov/regulations/pdf/ccpa_statute_eff_20260101.pdf#page=21','州法规','先核适用性。区分隐私政策的过往实践与在收集时告知的处理计划。']
};
const policyCredit='结构参考 General Legal, PC（CC0 1.0）。另参照 CNIL 实例、Automattic 和 Basecamp 公共政策的栏目设计。正文由 DataPass 自行起草，未经上述机构审定。';
const policyIndex=()=>[policyCredit,...Object.values(policyRefs).map(([name,url,lic])=>name+'　'+lic+'　'+url)];
const policyLabels={
 zh:['用途与数据对照','用途','涉及数据','处理依据','接收方','保存期限'],
 en:['How we use each type of data','Purpose','Data used','Legal basis','Recipients','Retention'],
 fr:['Utilisation de vos données','Finalité','Données','Base légale','Destinataires','Conservation'],
 de:['Verarbeitung nach Zweck','Zweck','Daten','Rechtsgrundlage','Empfänger','Speicherdauer'],
 es:['Uso de los datos por finalidad','Finalidad','Datos','Base jurídica','Destinatarios','Conservación'],
 'us-en':['Information practices by category over the past 12 months','Purpose','Category','Business disclosures','Sale or sharing','Retention'],
 'us-es':['Prácticas por categoría en los últimos 12 meses','Finalidad','Categoría','Divulgación empresarial','Venta o intercambio','Conservación']
};
const purposeNames={
 quote:['回复询盘','Respond to enquiries','Répondre aux demandes','Anfragen beantworten','Responder a consultas'],
 order:['订单与配送','Fulfil orders','Traiter les commandes','Bestellungen abwickeln','Gestionar pedidos'],
 account:['账户管理','Manage accounts','Gérer les comptes','Konten verwalten','Gestionar cuentas'],
 help:['客户支持','Provide support','Fournir une assistance','Support leisten','Prestar asistencia'],
 analytics:['使用分析','Analyse usage','Analyser les usages','Nutzung analysieren','Analizar el uso'],
 promo:['营销推广','Direct marketing','Prospection commerciale','Direktwerbung','Marketing directo'],
 security:['防范欺诈','Prevent fraud','Prévenir la fraude','Betrug verhindern','Prevenir el fraude'],
 extra:['其他用途','Other use','Autre usage','Weiterer Zweck','Otro uso']
};
const policyColumns={
 eu:['目的','对应数据','依据','接收方','保留期限'],
 us:['目的','数据类别','商业披露明细','出售共享明细','保留期限']
};
const purposeKey=(branch,id,key)=>'清单.'+branch+'.'+id+'.'+key;
const policyBranch=ed=>ed?.code.startsWith('us-')?'us':'eu';
const policyRowKey=(branch,id,key)=>id==='main'?key:purposeKey(branch,id,key);
const purposeLabel=(id,code)=>purposeNames[id][['zh','en','fr','de','es'].indexOf(code.split('-').pop())];
const extraRows=(s,branch)=>s?.policyRows?.[branch]||[];
function cleanPolicyRows(obj){
 const result={};
 for(const branch of ['eu','us']){
  const list=obj?.[branch];
  if(!Array.isArray(list)||list.length>Object.keys(purposeNames).length||new Set(list).size!==list.length||list.some(x=>!has(purposeNames,x)))throw Error('隐私政策用途选项无效');
  result[branch]=[...list];
 }
 return result;
}
function registerPolicyFields(){
 for(const branch in policyColumns)for(const id of Object.keys(purposeNames))for(const col of policyColumns[branch]){
  const k=purposeKey(branch,id,col);
  allowedValues.add(keyFor('B01',k));
  for(const ed of editions.values())if(ed.id==='B01'&&policyBranch(ed)===branch)translationKeys.add(localKey(ed.code,templateById('B01'),k));
 }
}
registerPolicyFields();
function policyGrid(t,ed,s,missing,stale){
 if(t.id!=='B01')return null;
 const branch=policyBranch(ed),code=ed?.code||'zh';
 const [heading,...columns]=policyLabels[code];
 const rows=['main',...extraRows(s,branch)].map(id=>policyColumns[branch].map((col,i)=>{
  const key=policyRowKey(branch,id,col);
  const rowTitle=id==='main'?'':purposeLabel(id,code);
  const label=id==='main'?col:purposeNames[id][0]+' · '+col;
  const base=translationBase(t,s,key);
  const entry=ed&&s?.languages?.values[localKey(ed.code,t,key)];
  const outdated=entry&&!sameContext(entry,t,s,key);
  const value=ed?(entry&&!outdated?entry.text.trim():''):base;
  if(id!=='main'&&!value){
   missing.push(label);
   if(outdated)stale.push(label);
  }
  const fallback='【'+columns[i]+'】';
  return i===0&&rowTitle?rowTitle+'\n'+(value||fallback):value||fallback;
 }));
 return {heading,columns,rows};
}
function gridAsText(grid){
 if(!grid)return [];
 return [grid.heading,...grid.rows.map(row=>row.map((v,i)=>grid.columns[i]+' — '+v).join('\n'))];
}
