'use strict';
const prompts=[
 [['scope','这次核哪项功能','产品、版本、地点、处理目的、启用日期及不在范围内的功能'],['actors','谁作决定，谁按指令办','控制者、处理者、合作方和项目责任人'],['law','适用哪套规则，为什么','法条、有效日期、主体、行业、属地或域外联系与例外']],
 [['flow','从哪里到哪里','谁的信息、来源、字段、数量、频率、系统、接收方、国家、远程访问'],['life','保存、备份和销毁','期限依据、删除动作、备份轮换、受托方和跨境安排'],['flowProof','核对了什么','流程图编号、配置版本或字段表、核对日期及仍未确认的路径']],
 [['rule','筛查结论与理由','写出当地清单名称、版本与证据。做、暂缓或不做分别说明，不能用勾选取代论证'],['officer','负责人或 DPO 怎么安排','任命条件、资格、利益冲突、公开联系及通知。无需任命也写依据']],
 [['basis','为什么可以处理','逐个目的对应依据，特殊条件另列。说明告知、权利、委托和传输安排'],['less','能否少用一点数据','比较至少一种替代方案，记录效果、必要性和对人的影响是否相称'],['voices','听过谁的意见','DPO、受影响的人或代表。写出采纳情况、分歧和未征求时的理由']],
 [],[],
 [['consult','有没有主管机关程序','咨询、备案、批准或无需办理的依据，负责人、期限及回执编号'],['limit','决定与限制','明确停用、整改或拟允许的范围，说明谁承担哪些后续任务。未决事项不得写成通过'],['signed','谁复核了哪一版','控制者决策人、日期、版本及意见索引。这里只登记，不能代签']],
 [['review','何时重评','定期复查日期、负责人及新用途、范围扩大、供应商变化、投诉等触发点'],['proof','客户可以看到什么','脱敏范围、控制措施及证据编号。需要证书时列标准、对象、机构与有效期'],['partner','还要委托谁','未决问题、所需当地资格、交付件、预算、期限及可分享范围。无需外部合作时写理由']]
];
const checks={
 listed:'当地规则或行业清单明确要求评估？',overall:'考虑整体情境，处理可能导致高风险？',localDpo:'当地任命规则另有要求且已触发？'
};
const signals=['评估或打分','重大自动决定','系统监控','高度私人或敏感数据','大规模处理','合并不同数据集','儿童、雇员等弱势群体','创新技术或组织方式','限制权利、服务或合同机会'];
const hotkeys=['scoring','publicArea','special','scale','core','gov','monitor'];
const riskPrompts=[
 [['harm','谁会怎样受伤害','风险来源、会发生的事、对人的后果和现有保护'],['likelihood','发生机会'],['severity','后果程度'],['before','初始风险依据','频率、暴露范围、最坏后果、不确定性']],
 [['measure','改什么','预防、检测与补救措施'],['owner','谁负责、何时完成','责任人及期限'],['retest','复测证据','日期、版本、步骤、预期和实际结果、证据编号'],['test','复测结果'],['afterChance','措施后发生机会'],['afterHarm','措施后后果程度'],['residual','剩余风险判断'],['why','判断理由','措施改变了什么，还有什么影响及不确定性']]
];
const tri={u:'待核实',yes:'是',no:'否'},levels={u:'待判断',low:'低',medium:'中',high:'高'};
const riskOpts={likelihood:levels,severity:levels,afterChance:levels,afterHarm:levels,residual:levels,test:{u:'待复测',pass:'复测通过',fail:'未通过'}};
const newRisk=()=>Object.fromEntries(riskPrompts.flat().map(([k])=>[k,riskOpts[k]?'u':'']));
const draftLab=()=>({market:'',stage:0,notes:Object.fromEntries(prompts.flat().map(([k])=>[k,''])),answers:Object.fromEntries(Object.keys(checks).map(k=>[k,'u'])),signals:[],quiz:{},risks:[newRisk()],stale:false});
function cleanStudio(x){
 const out=draftLab();
 const fail=()=>{throw Error('DPIA 项目字段无效，原项目保留')};
 if(!x||typeof x.market!=='string'||x.market&&!has(markets,x.market)||!Number.isInteger(x.stage)||!course[x.stage]||typeof x.stale!=='boolean')fail();
 for(const k of ['market','stage','stale'])out[k]=x[k];
 const copy=(dest,src,opts={})=>{
  for(const k in dest){
   const v=src?.[k];if(typeof v!=='string'||v.length>1200||(opts[k]&&!has(opts[k],v)))fail();
   dest[k]=v;
  }return dest;
 };
 copy(out.notes,x.notes);copy(out.answers,x.answers,Object.fromEntries(Object.keys(checks).map(k=>[k,tri])));
 if(!Array.isArray(x.signals)||new Set(x.signals).size!==x.signals.length||x.signals.some(i=>!Number.isInteger(i)||!signals[i]))fail();
 out.signals=x.signals;
 if(!Array.isArray(x.risks)||x.risks.length<1||x.risks.length>20)fail();
 out.risks=x.risks.map(r=>copy(newRisk(),r,riskOpts));
 if(!x.quiz||typeof x.quiz!=='object')fail();
 for(const [k,v] of Object.entries(x.quiz)){
  if(!/^[0-7]$/.test(k)||![0,1].includes(v))fail();
  out.quiz[k]=v;
 }
 return out;
}
function countryQuestions(m){
 const eu=m.tier==='EEA';
 return [
 ['一　刚进入市场就要交报告吗',eu?'先核 GDPR 第3条联系与行业，再看实际处理。销售地本身不足以决定。':'先核当地适用范围、主体、行业、生效与过渡期。另判是否也适用 GDPR。'],
 ['二　先看哪些依据',m.authority+'。'+(eu?'GDPR 第35–39条，另核当地法律。查找词　'+m.keyword:'打开下方原件，区分法规、指南与检索线索。')],
 ['三　何时启动影响评估',m.assessment],
 ['四　怎样查事实',m.action],
 ['五　如何整改复测','用模拟样本测最少数据、权限、留存和删除。逐条记影响、负责人、截止日、复测及剩余风险。'],
 ['六　谁负责，DPO 怎么安排',m.dpo],
 ['七　最晚何时处理',eu?'在相关处理开始前评估。缓解后仍高风险时先向主管机关咨询。风险改变时复审。':'试点前先查本地起算事件、期限、例外、过渡及后续更新。按上列本地说明核对，不套用欧盟时点。'],
 ['八　要盖章、认证或报送吗',eu?'控制者负责并留档。通常无需例行提交，另查事前咨询、特定许可和行业要求。自愿认证不能代替评估。':'先核当地提交、登记、咨询或授权程序及回执。律师意见和自愿证书不能替代法定程序。']
 ];
}
function diagnose(d,project){return assessLab(d,project||s)}
function assessLab(d,s){
 const m=markets[d.market],a=d.answers,eu=m?.tier==='EEA',high=s.scoring==='yes'||s.publicArea==='yes'||s.special==='yes'&&s.scale==='yes';
 const dpo=s.gov==='yes'||s.monitor==='yes'||s.special==='yes'&&s.scale==='yes'&&s.core==='yes';
 const unanswered=hotkeys.filter(k=>!(s.special==='no'&&['core','scale'].includes(k))&&s[k]==='u');
 const direct=high?'命中 GDPR 第35条第3款的典型情形。若适用且无例外，处理前开展 DPIA。':'未识别到三类典型情形，仍核总体高风险与当地清单。';
 const line=!m?'先选项目市场并核适用法。':a.listed==='yes'?'填报显示当地规则要求评估，立即按当地规定办理。':a.overall==='yes'?'可能高风险，启动评估并核当地程序。':eu&&high?direct:d.signals.length>=2?'已有多项风险线索，优先完整评估。':a.listed==='u'||a.overall==='u'||eu&&unanswered.length?'仍有待核问题，暂不作免评估判断。':'请记录筛查理由及例外，交当地负责人复核。';
 const role=m?.code==='DE'&&high?'如属德国 BDSG 第38条范围且活动须做 DPIA，任命另有触发条件，不只看人数。':a.localDpo==='yes'?'已填报当地任命条件触发，核任命及通知。':eu&&dpo?'若 GDPR 适用，优先办理 DPO 任命并核例外。':eu?'复核第37条与当地扩展条件，不能只看评估结果。':m?.dpo||'按当地规则核实岗位。';
 const issues=[];
 const add=(i,k)=>issues.push({i,k});
 if(!m)add(0,'确定项目市场');
 if(m?.code==='DE'&&high&&a.localDpo==='no')add(2,'德国另核 BDSG 第38条，不以人数单独排除任命');
 if(eu&&high&&a.overall==='no')add(2,'典型情形与整体风险回答不一致，请复核');
 if(eu&&s.special==='no'&&(s.core==='yes'||s.scale==='yes'))add(2,'特殊数据与规模或核心活动回答矛盾，请更正');
 if(m?.tier==='待核')add(0,'该市场仅有检索线索，请附现行规则及属地意见');
 prompts.forEach((rows,i)=>rows.forEach(([k,v])=>{if(!d.notes[k].trim())add(i,v)}));
 if(eu)unanswered.forEach(k=>add(2,questionsAll[k]));
 for(const k of Object.keys(a))if(a[k]==='u')add(2,checks[k]);
 d.risks.forEach((r,j)=>riskPrompts.forEach((sect,z)=>sect.forEach(([k,n])=>{
  if(!r[k].trim()||riskOpts[k]&&r[k]==='u')add(4+z,'风险 '+(j+1)+' · '+n);
 })));
 const remaining=d.risks.some(r=>r.residual==='high');
 const failed=d.risks.some(r=>r.test==='fail');
 if(d.stale)add(6,'内容变更，请重新记录复核');
 if(failed)add(5,'复测未通过，先整改再验证');
 if(remaining)add(6,'剩余高风险，核事前咨询或停止该处理');
 const verdict=remaining?(eu?'暂缓相关处理。若 GDPR 适用且仍有高风险，按第36条事前咨询。':'暂缓相关处理，按当地规则核咨询、报送或变更方案。'):failed?'复测未通过，先整改。':issues.length?'资料待补或待核，不作放行结论。':'已记录，交控制者核实并决定。';
 return {line,role,issues,verdict,direct};
}
function labLines(d,s){
 const m=markets[d.market],r=diagnose(d,s),rows=[['范围',(s.name||'未命名项目')+'　/　'+(m?.name||'市场待核')+'　/　内部工作稿，未核实的记录不能视为合规证明。'],['当前处理建议',[r.line,r.role,r.verdict,d.stale?'原复核已失效':''].filter(Boolean).join('\n')]];
 const pair=(items,obj,opts={})=>items.map(([k,n])=>n+'　'+(opts[k]?.[obj[k]]||obj[k].trim()||'【待填】')).join('\n');
 for(let i=0;i<course.length;i++){
  if(i===4||i===5){d.risks.forEach((risk,j)=>rows.push([course[i][0]+' · 风险 '+(j+1),pair(riskPrompts[i-4],risk,riskOpts)]));continue}
  let body=pair(prompts[i],d.notes);
  if(i===2)body+='\n'+Object.entries(checks).map(([k,q])=>q+'　'+tri[d.answers[k]]).join('\n')+'\n已选线索　'+(d.signals.map(i=>signals[i]).join('、')||'暂无记录')+(m?.tier==='EEA'?'\n'+hotkeys.filter(k=>!(['core','scale'].includes(k)&&s.special==='no')).map(k=>questionsAll[k]+'　'+tri[s[k]]).join('\n'):'');
  rows.push([(i+1)+'　'+course[i][0],body]);
 }
 if(m)rows.push(...countryQuestions(m),['参考入口 · 2026-12-13',m.keys.map(k=>authorities[k].join('　')).join('\n')]);
 rows.push(['待办与未决事项',r.issues.map(x=>(x.i+1)+'　'+x.k).join('\n')||'请核原件、版本、职责和签署。']);
 return rows;
}
function assessmentDoc(project,short=false){
 const d=project.studio;
 let lines=labLines(d,project);
 if(short)lines=[...lines.slice(0,5),['筛查边界','本表仅供判断是否启动。确认适用法、例外、DPO 安排和重新筛查条件，未核清时不得凭本表免评估。'],...lines.filter(([k])=>k.startsWith('参考入口'))];
 return {id:short?'D01':'D02',group:templateById('D02').group,name:short?'影响评估与岗位筛查记录':'个人数据影响评估及行动记录',handoff:true,lines,links:[],when:'内部使用。',how:'请核适用法、事实和复测记录。',law:'按当地制度复核，不能替代法定程序。'};
}
function reportDPIA(short=false){
 const t=assessmentDoc(s,short);
 download(wordDoc(t,s),t.name+'.docx','application/vnd.openxmlformats-officedocument.wordprocessingml.document',true);
}
