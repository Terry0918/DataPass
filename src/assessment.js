'use strict';
// Only the current answers generate conclusions. No saved conclusion is trusted on import.
const opinions={pending:'尚未复核',more:'退回补充材料',hold:'建议暂缓相关功能',limited:'建议限定范围试点'};
const recordStates={todo:'待核实',recorded:'已记录',na:'不适用'};
const reviewKeys=['reviewer','reason','limit','date'];
function draft(){
 return {audience:'company',step:0,screen:'guide',sheet:0,verified:false,answers:{},decision:'pending',reviewer:'',reason:'',limit:'',date:'',stale:false};
}
function cleanDraft(a){
 const g=draft();
 if(!a||!['company','lawyer'].includes(a.audience)||!['guide','classic','report'].includes(a.screen)||!Number.isInteger(a.step)||a.step<0||a.step>7||!Number.isInteger(a.sheet)||a.sheet<0||a.sheet>100||!has(opinions,a.decision)||typeof a.verified!=='boolean'||typeof a.stale!=='boolean')throw Error('引导进度无效');
 const str=(x,n)=>{if(typeof x!=='string'||x.length>n)throw Error('底稿文本格式无效');return x};
 for(const k of ['audience','screen','step','sheet','verified','stale','decision'])g[k]=a[k];
 for(const k of reviewKeys)g[k]=str(a[k],k==='date'?10:800);
 if(g.date&&!/^\d{4}-\d{2}-\d{2}$/.test(g.date))throw Error('复核日期无效');
 if(!a.answers||typeof a.answers!=='object'||Array.isArray(a.answers)||Object.keys(a.answers).length>100)throw Error('底稿条目不完整');
 for(const [k,r] of Object.entries(a.answers)){
  if(!/^\d\d[A-Z]?-[\u4e00-\u9fa5A-Za-z0-9]{1,24}$/.test(k)||!has(recordStates,r?.state))throw Error('底稿编号无效');
  g.answers[k]={state:r.state,note:str(r.note,800),evidence:str(r.evidence,240),review:str(r.review,800)};
 }
 return g;
}
function paperId(row){return row[0].split(' ')[0]+'-'+row[1]}
function entry(g,key){return g.answers[key]||{state:'todo',note:'',evidence:'',review:''}}
function filled(row){return !!row.note.trim()&&(row.state==='na'||(row.state==='recorded'&&!!row.evidence.trim()))}
function papers(s){
 return workpapers(s).slice(1).map(row=>{
  const key=paperId(row),a=entry(s.guide,key);
  return {key,row,a,done:filled(a)};
 });
}
function activeOpinion(g){return !g.stale&&g.decision!=='pending'&&reviewKeys.every(k=>g[k].trim())}
function opinionText(g){
 if(g.stale)return '事实或底稿已变更，原意见待重审';
 if(g.decision==='pending')return '尚无复核意见';
 if(!activeOpinion(g))return '意见草稿未填齐，暂不作为复核结果';
 return opinions[g.decision]+'（填写人自报）';
}
function invalidate(s,scope='facts'){
 if(scope==='fields')s.guide.verified=false;
 if(s.studio&&scope!=='lab'&&scope!=='material'&&s.studio.notes.signed)s.studio.stale=true;
 if(s.guide.decision!=='pending')s.guide.stale=true;
 if(scope==='facts'||scope==='fields'){
  for(const x of Object.values(s.guide.answers))x.state='todo';
 }
 for(const x of Object.values(s.checks))x.done=false;
}
function analyse(s){
 const g=s.guide,items=assess(s),ids=new Set(items.map(t=>t.id)),sheets=papers(s);
 const missing=[],flags=[];
 const gap=(step,what)=>missing.push({step,what});
 if(!s.purpose.trim()||!s.people.trim())gap(0,'说明处理目的和涉及的人群');
 if(s.market==='eu'||(s.market==='other'&&!s.country.trim()))gap(0,'明确具体销售国家');
 if(!g.verified||!s.fields.length)gap(1,'核实实际字段，确认示例已替换或与实际一致');
 if(s.fields.some(f=>f.kind==='other'))gap(1,'判读未识别的字段');
 if(!s.from.trim()||!s.to.trim())gap(2,'补充数据来源、接收主体与所在国');
 for(const k of openQuestions(s))gap(['scope','route','role'].includes(k)?2:['vendor','track','china'].includes(k)?3:4,questionsAll[k]);
 if(s.special==='no'&&ids.has('SENSITIVE'))gap(4,'核对字段与特殊数据回答不一致的原因');
 const need=['controller','storage','retention','security',...(s.role==='p'?[]:['basis']),...(s.route==='third'?['guard']:[])];
 for(const k of need)if(!s[k].trim())gap(5,notes[k]);
 const flag=(id,label,action)=>{if(ids.has(id))flags.push({id,label,action})};
 if(s.market==='outside')flag('OUT','超出主要覆盖地区','另行核查目的国法律及欧洲业务联系。');
 if(['none','u'].includes(s.scope))flag('SCOPE','尚不能确定 GDPR 是否适用','先核业务定向、当地机构和监测行为。');
 if(items.some(t=>t.id==='DPIA'&&t.phase===0))flag('DPIA','可能需要处理前影响评估','先核高风险条件，暂缓相关监控、评估或大规模敏感处理。');
 flag('SENSITIVE','特殊或犯罪数据线索','核对处理目的、法律依据和必要保障，未确认前不启用相关采集。');
 flag('TRANSFER','区外另一主体可能接收数据','核对第三国接收方与传输工具，暂不开通未评估的访问。');
 flag('CN','另有中国境内向境外提供','单独核查中国出境规则与适用豁免。');
 flag('COOKIE','追踪与归因待验证','在首次访问、拒绝、接受与撤回后分别查请求和存储。');
 if(items.some(t=>t.id==='DPO'&&t.phase===0))flag('DPO','出现 DPO 指定线索','由管理层核实法定条件、独立性和任命安排。');
 if(s.role==='p')flag('DPA','受托处理','核对客户书面指令、授权边界和分包商。');
 flag('REP','区内代表待判断','核对书面指定要求和例外。');
 const open=sheets.filter(x=>!x.done),pending=items.filter(t=>!s.checks[t.id]?.done);
 const headline=activeOpinion(g)&&g.decision==='hold'?'复核人建议暂缓相关功能':activeOpinion(g)&&g.decision==='more'?'复核人要求补充材料':missing.length?'先补事实，再决定启用范围':open.length?'继续补齐底稿与证据':!activeOpinion(g)?'底稿已填写，等待人工复核':pending.length?'已有复核意见，仍有任务待验收':'已登记复核结果，请核对适用条件';
 return {missing,flags,sheets,open,pending,headline,opinion:opinionText(g)};
}
function annotatedKit(s){
 const cols=workpapers(s)[0].slice(0,6).concat('状态','事实或不适用理由','证据索引','逐项复核意见');
 return [cols,...papers(s).map(({row,a,done})=>[...row.slice(0,6),done?recordStates[a.state]:'待核实',a.note,a.evidence,a.review])];
}
function analysisLines(s,text){
 const r=analyse(s),g=s.guide;
 return ['## 系统初筛',r.headline,'尚有 '+r.missing.length+' 项资料待核、'+r.open.length+' 项底稿待填、'+r.pending.length+' 项行动待登记。',
 ...r.flags.map(f=>'- '+f.label+'　'+f.action),...r.missing.map(x=>'- 待核　'+x.what),
 '## 人工复核（未验证身份）',r.opinion,'复核人及日期　'+text(value(g.reviewer))+' / '+text(value(g.date)),
 '理由　'+text(value(g.reason)),'适用范围与限制　'+text(value(g.limit)),
 '## 底稿记录',...r.sheets.map(({key,a,done})=>'- '+key+'　'+(done?recordStates[a.state]:'待核实')+'　'+text(value(a.note))+'　证据 '+text(value(a.evidence))+'　复核 '+text(value(a.review)))];
}
