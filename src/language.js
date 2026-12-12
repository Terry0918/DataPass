'use strict';
const languageSources={
 gd:['GDPR 第 12 至 14 条','https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/'],
 wp:['透明度指南 WP260 rev.01 第 10 页','https://www.edpb.europa.eu/documents/guideline/transparency_en'],
 cr:['消费者权利指令第 6(7) 条','https://eur-lex.europa.eu/eli/dir/2011/83/oj/eng'],
 unfair:['消费者合同条款指令第 5 条','https://eur-lex.europa.eu/legal-content/en/TXT/?uri=CELEX%3A31993L0013'],
 fr:['法国 94-665 号法第 2 条','https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006421210'],
 de:['德国民法施行法第 246c 条第 4 项','https://www.gesetze-im-internet.de/bgbeg/BJNR006049896.html'],
 store:['德国民法典第 312i 条','https://www.gesetze-im-internet.de/bgb/__312i.html'],
 es:['西班牙消费者法第 60、98 条','https://www.boe.es/buscar/act.php?id=BOE-A-2007-20555#a98'],
 ca:['加州 CCPA 规则 §§ 7003、7011、7012','https://cppa.ca.gov/regulations/pdf/ccpa_statute_eff_20260101.pdf#page=16'],
 negotiation:['加州民法 § 1632（2025 汇编，签约前核现行条文）','https://www.dre.ca.gov/files/pdf/relaw/2025/excerpts.pdf#page=108'],
 ftc:['美国 FTC 隐私承诺','https://consumer.ftc.gov/business-guidance/privacy-security'],
 scc:references.clauses
};
const destinations={auto:'跟随项目市场',us:'美国 · 州别另核',ca:'美国 · 含加州',fr:'法国',de:'德国',es:'西班牙',eu:'其他欧盟 / EEA',unknown:'暂未确定'};
const readership={consumer:'面向消费者',business:'只面向企业客户',mixed:'两类都有或尚未确定'};
const tongues={en:'英语',fr:'法语',de:'德语',es:'西班牙语',zh:'中文',it:'意大利语',pt:'葡萄牙语',nl:'荷兰语',pl:'波兰语',other:'其他语言'};
const descriptions={
 en:['DRAFT · Check the facts, applicable law and language before use.','Open items','en-GB'],
 fr:['PROJET · Vérifier les faits, le droit applicable et la langue avant utilisation.','À compléter','fr-FR'],
 de:['ENTWURF · Vor Gebrauch Angaben, geltendes Recht und Sprache prüfen.','Offene Angaben','de-DE'],
 es:['BORRADOR · Revise los hechos, la legislación aplicable y el idioma antes de usarlo.','Datos pendientes','es-ES']
};
const editions=new Map();
const localKey=(code,t,k)=>code+'/'+keyFor(t.id,k);
const fieldTags=x=>Array.from(x.matchAll(/【([^】]+)】/g),m=>m[1]);
const translationKeys=new Set();
function edition(code,id,name,raw,usRows){
 const original=templateById(id),slug=code+'/'+id,lang=code.split('-').pop();
 const rows=raw.trim().split('\n'),slots=new Map();
 if(editions.has(slug)||rows.length!==(usRows||original.lines).length)throw Error('Paragraph mismatch '+slug);
 const lines=rows.map((r,i)=>{
  const at=r.indexOf('|'),h=r.slice(0,at),body=r.slice(at+1);
  const keys=usRows?usRows[i].split(' '):fieldTags(original.lines[i][1]);
  const labels=fieldTags(body);
  if(at<1||keys.length!==labels.length)throw Error('Translation field mismatch '+slug+' '+i);
  keys.forEach((k,j)=>{slots.set(k,labels[j]);translationKeys.add(localKey(code,original,k))});
  return {h,body,keys};
 });
 const [warning,count,standard]=descriptions[lang];
 editions.set(slug,{code,id,name,lang,lines,slots,warning,count,standard:usRows?lang+'-US':standard});
}
const draftLanguages=()=>({market:'auto',audience:'mixed',channels:[],other:'',values:{}});
function cleanLanguages(x){
 const invalid=()=>{throw Error('语言和译稿格式不正确')};
 if(!x||!has(destinations,x.market)||!has(readership,x.audience)||!Array.isArray(x.channels)||x.channels.length>10||x.channels.some(k=>!has(tongues,k))||
 typeof x.other!=='string'||x.other.length>40||typeof x.values!=='object'||!x.values||Array.isArray(x.values))invalid();
 const v={...draftLanguages(),market:x.market,audience:x.audience,channels:[...new Set(x.channels)],other:x.other};
 for(const [k,row] of Object.entries(x.values)){
  if(!translationKeys.has(k)||typeof row?.source!=='string'||row.source.length>1500||typeof row?.text!=='string'||row.text.length>800||!has(destinations,row.market)||!has(readership,row.audience))invalid();
  v.values[k]={source:row.source,text:row.text,market:row.market,audience:row.audience};
 }
 return v;
}
function homeMarket(s){
 if(['de','fr'].includes(s.market))return s.market;
 const country=s.country?.trim().toLowerCase();
 if(['美国','us','usa','united states','united states of america'].includes(country))return 'us';
 if(['美国加州','美国加利福尼亚州','加州','california'].includes(country))return 'ca';
 if(['西班牙','es','spain','españa'].includes(country))return 'es';
 return ['eu','other'].includes(s.market)?'eu':'unknown';
}
function languagePlan(s){
 const settings=s.languages||draftLanguages(),base=homeMarket(s);
 const market=settings.market==='auto'?base:settings.market;
 const us=['us','ca'].includes(market),b2b=settings.audience==='business';
 const suggested=us?'en':({de:'de',fr:'fr',es:'es'})[market];
 const targets=[...new Set([...(suggested?[suggested]:[]),...settings.channels])];
 const label=k=>k==='other'?(settings.other.trim()||'其他语言（请注明）'):tongues[k];
 const region=destinations[market];
 const refs=us?['ftc','ca','negotiation']:['gd','wp','cr','unfair',...({de:['store','de'],es:['es'],fr:['fr']}[market]||[])];
 const advice={
  ca:'适用 CCPA 时，加州实施规则 Article 2 的披露须提供日常向加州消费者发合同、免责声明、促销等信息所用的各语言。另查特定合同的谈判语种与翻译义务。',
  us:'英语是英语业务的起点。先核实覆盖哪些州和人群。若涉及加州，请切换「含加州」，逐项核对日常对客语言。',
  fr:'适用法国法时，商品或服务的名称、要约、介绍、使用说明、保证范围与条件等法定信息须提供法语。另核例外。不要把该要求直接扩大到所有合同全文。',
  de:'面向德语公众优先德语。适用德国电子商务规则时，订购前清楚告知可用于订约的语言，另查个别通信等例外。这一条没有规定所有合同只能用德语。',
  es:b2b?'针对西班牙语读者准备西语。另查合同适用法与自治地区规则。':'适用西班牙远程消费合同规则时，法定信息按要约所用或选定的订约语言提供，至少含卡斯蒂利亚语。另查共同官方语言及地区要求。',
  eu:'选具体国家核对当地语言要求。覆盖多个国家时按市场分别保存。英语只在目标读者确实理解且满足当地要求时考虑。',
  unknown:'市场未确认。先查实际销售地区和适用法，本页暂不给出当地发布版本。'
 }[market];
 const privacy=us?'先确认适用州法。隐私承诺须与实际做法一致，尤其核对销售、共享、广告和退出机制。':'适用 GDPR 时，按目标人群实际使用并能理解的语言提供告知。B2B 联系人也可能是个人。';
 const terms=b2b?'企业合同可先核双方约定语言、理解能力和强制要求，签署时明确冲突版本。消费者条款需改写为企业版。':'面向消费者的合同条款须核对适用法、交易语言、强制信息和救济，不宜只替换词语。';
 const notes=[privacy,advice,terms];
 if(!settings.channels.length)notes.push('尚未填写实际对客语言。当前只列市场起始建议。');
 if(settings.market!=='auto'&&market!==base)notes.push('此处只切换语言和外文底本，原业务市场未改变。请核对项目市场。');
 if(us)notes.push('美国底本仅覆盖 B01 至 B03。中文原库和 GDPR 报告仅供内部对照，不能作美国州法结论。');
 return {market,region,targets,label,us,refs,notes,code:k=>us?'us-'+k:k,summary:targets.map(label).join('、')||'待确认目标语言'};
}
function translationBase(t,s,key){
 return String(s?.materials?.values[keyFor(t.id,key)]??(s?materialValues(s)[key]:null)??'').trim();
}
function sameContext(row,t,s,k){
 return row.market===languagePlan(s).market&&row.audience===s.languages.audience&&row.source===translationBase(t,s,k);
}
function renderEdition(t,ed,s){
 const missing=new Set(),stale=new Set();
 const lines=ed.lines.map(({h,body,keys})=>{
  let i=0;
  return [h,body.replace(/【([^】]+)】/g,(token,label)=>{
   const k=keys[i++],entry=s?.languages?.values[localKey(ed.code,t,k)];
   if(entry?.text.trim()){
    if(sameContext(entry,t,s,k))return entry.text.trim();
    stale.add(k);
   }
   missing.add(k);return token;
  })];
 });
 const doc={id:t.id,name:ed.name,local:ed,lines,missing:[...missing],stale:[...stale],links:[]};
 doc.grid=policyGrid(t,ed,s,doc.missing,doc.stale);
 return doc;
}
function editionFor(t,s,k){
 const plan=languagePlan(s);
 if(!plan.targets.includes(k)||plan.market==='unknown')return;
 return editions.get(plan.code(k)+'/'+t.id);
}
function documentPurpose(t){
 if(/^B/.test(t.id)||['F01','F05'].includes(t.id))return '个人告知或用户条款，按实际读者语言准备。外发前删除内部记录。';
 if(/^E0[3-9]$|^E10$/.test(t.id))return 'SCC 工作单只供核对。签署时另取欧委会官方版本，核对模块、选项、附件和版本一致性。';
 if(/^C/.test(t.id)||['F08','E12','A02'].includes(t.id))return '与交易方核对沟通及签署语言、解释顺序、适用法和强制要求。';
 if(['F04','D05','G01','G02'].includes(t.id))return '提交前向主管机关或当地顾问核实受理语言、表格和翻译要求。';
 return '内部底稿可先中文。对外交付、当地复核或提交监管机关前另核语言和格式。';
}
function translationSheet(t,s,lang){
 const p=languagePlan(s);
 const source=p.us&&editions.get('us-en/'+t.id);
 const base=source?renderEdition(t,source,s):compose(t,s);
 const rows=[...base.lines];
 if(base.grid)rows.push([base.grid.heading,gridAsText(base.grid).slice(1).join('\n\n')]);
 const note=source?'以美国英语工作稿为参考，先补全当地事实。':p.us?'本库没有该文件的美国底本。下列中文仅供梳理事实，先按适用州法重新起草。':'中文工作底稿仅供核对。先按当地要求修改文本。';
 return {...t,name:'翻译核对单 · '+t.name,lines:[['交接范围',p.region+' / '+p.label(lang)+'。'+note+documentPurpose(t)],...rows.map(([h,body],i)=>[(i+1)+'　'+h,body+'\n译文　【译文】\n核对　【偏差及理由】']),['复核与交付','请逐项核对主体、目的、期限、撤回与救济、链接、金额及强制条款。记录【源版日期】、【译者】、【复核人】和【上线位置】。']],when:'内部翻译任务，含项目事实。',how:'不可直接发布。提交外部译者前先脱敏。',law:'本表仅用于交接。',links:[],handoff:true};
}
