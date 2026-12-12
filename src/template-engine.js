'use strict';
const packs={
 start:['立项分标','A01 A02 A03 A06 A07'],site:['网站上线','B01 B02 B03 B05 B06 F01 F02'],
 supply:['委托处理','A05 C01 C02 C03 C04 F08'],risk:['影响评估','D01 D02 D04'],
 transfer:['传输调查','E01 E02 E12'],incident:['泄露应对','F03 F04 F05 F08'],tax:['销售税务','G01 G02']
};
const choices={
 exporter:['出口方本次处理受 GDPR 约束吗？',{u:'待核实',yes:'是',no:'否'}],
 adequate:['充分性决定覆盖本次接收者和数据吗？',{u:'待核实',yes:'覆盖',no:'不覆盖'}],
 tool:['准备用哪种传输依据？',{u:'尚未选定',scc:'欧委会 2021/914 SCC',other:'其他第 46 条保障',exception:'拟审查第 49 条例外'}],
 importer:['进口方本次处理直接受 GDPR 约束吗？',{u:'待核实',yes:'是',no:'否'}],
 outRole:['谁把数据交出去？',{u:'身份待核',c:'控制者',p:'处理者'}],
 inRole:['对方以什么身份接收？',{u:'身份待核',c:'控制者',p:'处理者'}],
 principal:['接收方是委托该处理者的控制者吗？',{u:'待核实',yes:'是',no:'否'}],
 returned:['区内处理者此次交还哪些资料？',{u:'来源或处理地待查',only:'仅返还该区外控制者提供的数据',mixed:'混入处理者在欧洲收集的个人数据'}],
 auth:['第 9 条选择哪种分包授权？',{u:'尚未选择',specific:'事先特定书面授权',general:'一般书面授权'}],
 risk:['根据属地清单和风险筛查，是否可能高风险？',{u:'尚未筛查',yes:'是',no:'有依据认为不属于高风险'}]
};
const templateById=id=>library.find(t=>t.id===id);
const fieldsIn=t=>[...new Set(Array.from(t.lines.flat().join('\n').matchAll(/【([^】]+)】/g),x=>x[1]))];
const sharedNames='产品 市场 目的 人群 数据类别 来源 接收方 控制者 处理者 隐私联系 运营主体 隐私政策链接 链路编号 出口方 进口方 目的地 传输保障 保留期限 存储地点 依据 安全措施 代表及DPO 处理操作'.split(' ');
const keyFor=(id,k)=>(sharedNames.includes(k)?'通用':id)+'/'+k;
const autoNames=['模块建议','TIA建议','出口适用','进口适用','出口角色','进口角色','充分性','工具选择'];
const allowedValues=new Set(library.flatMap(t=>fieldsIn(t).filter(k=>!autoNames.includes(k)).map(k=>keyFor(t.id,k))));
const materialDraft=()=>({picked:[],answers:Object.fromEntries(Object.keys(choices).map(k=>[k,'u'])),values:{}});
function cleanMaterials(raw){
 const fail=()=>{throw Error('模板选择或补填内容无效')};
 if(!Array.isArray(raw?.picked)||raw.picked.length>library.length||raw.picked.some(id=>!templateById(id))||
 !raw.answers||!raw.values||typeof raw.values!=='object'||Array.isArray(raw.values))fail();
 const b=materialDraft();b.picked=[...new Set(raw.picked)];
 for(const [k,[,opts]] of Object.entries(choices)){
  if(!has(opts,raw.answers[k]))fail();
  b.answers[k]=raw.answers[k];
 }
 for(const [k,v] of Object.entries(raw.values)){
  if(!allowedValues.has(k)||typeof v!=='string'||v.length>800)fail();
  b.values[k]=v;
 }
 return b;
}
function transferPlan(s){
 const a=s.materials?.answers||materialDraft().answers;
 const ask=[],ids=['E01'],facts={};
 function add(k,key){
  ask.push(k);
  if(key&&a[k]!=='u')facts[key]=choices[k][1][a[k]];
  return a[k];
 }
 const finish=(reason,tia='暂不作 TIA 判断。先补齐本段传输条件。',mod=0)=>{
  const moduleName=mod?'候选模块'+modules[mod-1][0]+'（'+modules[mod-1][1]+'）':'尚未选用 2021/914 模块';
  return {ids,ask,reason,tia,mod,moduleName,facts:{...facts,模块建议:moduleName+'。'+reason,TIA建议:tia}};
 };
 if(s.route!=='third')return finish(routes[s.route],s.route==='u'?undefined:'本段通常无需按第五章做 TIA。若另有接收方或后续转交，另开一条路径核查。');
 if(add('exporter','出口适用')!=='yes')return a.exporter==='no'?finish('确认出口方本次不适用 GDPR 时，缺少第五章传输条件。','本段通常不触发第五章 TIA。另查适用法律和后续提供。'):finish('先核实出口方本次处理是否受 GDPR 约束。不能仅凭服务器位置选 SCC。');
 ids.push('E02');
 if(add('adequate','充分性')!=='no')return a.adequate==='yes'?finish('核实充分性决定完整覆盖及有效期，可据第 45 条传输。','仅依有效且覆盖本次的充分性决定时，通常无需另做第 46 条 TIA。'):finish('先核对充分性决定有效期、地区、行业、认证和接收者。');
 const tool=add('tool','工具选择');
 if(tool==='u')return finish('优先核实可用的第 46 条保障。未选定工具，暂不套用模块。');
 if(tool==='exception')return finish('第 49 条例外应从严、逐项论证，不作日常传输的默认依据。','先验证例外条件并记录风险。改用第 46 条保障时再评估 TIA。');
 if(tool==='other'){
  ids.push('E11','E12');
  return finish('核对其他第 46 条保障的范围和正式文本。','传输前评估目的地法律、实践、保障有效性和补充措施，记录 TIA。');
 }
 if(add('importer','进口适用')!=='no')return a.importer==='yes'?finish('进口方本次处理直接适用 GDPR。不能直接套用 2021/914，另查现行可用工具。','第五章仍须考虑。改用其他第 46 条工具时再按工具评估 TIA。'):finish('先查进口方本次处理的地域适用性，再确定能否使用 2021/914。');
 const pair=add('outRole','出口角色')+add('inRole','进口角色');
 const mod=['','cc','cp','pp','pc'].indexOf(pair);
 if(mod<1)return finish('按这次传输分别确认双方角色，不能只看合同名称。');
 if(mod===4&&add('principal')!=='yes')return finish('模块四限处理者向其控制者传输。核实指令关系，其他情形单独分析。');
 ids.push('E03','E0'+(mod+3),'E08');
 let reason='核定主体、附件和补充措施后，另用官方原文。';
 let tia='实际传输前，按第 14 条评估目的地法律与实践并记录 TIA，保障不足时暂停传输。';
 if(mod!==4)ids.push('E09');
 if(mod===2||mod===3){
  const auth=add('auth');
  if(auth==='specific')ids.push('E10');
  reason+='模块可覆盖相应第 28 条义务。'+(auth==='u'?'选定特定授权时补附件 III。':auth==='specific'?'附上附件 III。':'一般授权仍需约定清单和变更通知。');
 }
 if(mod===4){
  const r=add('returned');
  if(r==='only')return finish('确认区内处理者只返还原区外控制者提供的数据，并留存来源证明。','符合欧委会问答第 44 问所述情形时，第 III 节不适用，不要求该项 TIA。仍落实安全措施。',mod);
  if(r==='u')return finish('先核实处理地与是否混入欧洲来源数据。','待核。不能仅凭模块四免做 TIA。若混入欧洲收集的数据，须对整组传输评估。',mod);
  tia='混入欧洲收集的数据，传输前按第 14 条对整组传输记录 TIA。';
 }
 ids.push('E11','E12');return finish(reason,tia,mod);
}
function recommend(s){
 const cross=transferPlan(s),set=new Set(['A01','A06','A07','D01','F02',...cross.ids]);
 const add=(...ids)=>ids.forEach(id=>set.add(id));
 const high=assess(s).some(x=>x.id==='DPIA'&&x.phase===0);
 const processor=s.role==='p',delegated=processor||s.vendor==='yes'||[2,3,4].includes(cross.mod);
 if(high)add('D02');
 if(s.special==='yes')add('D04');
 if(processor)add('A05','F08');
 if(['c','j'].includes(s.role))add('A04','B01','F01');
 if(s.role==='j')add('C05');
 if(delegated){
  add('C02','C03');
  if(![2,3].includes(cross.mod))add('C01');
  if((processor&&s.vendor==='yes')||cross.mod===3)add('C04');
 }
 if(s.scene==='web'&&!processor)add('B03');
 if(s.scene==='shop')add('B02','G01','G02');
 if(s.scene==='app')add('B02','B09');
 if(s.scene==='robot')add('B08');
 if(s.track==='yes')add('B05','B06');
 if(s.china==='yes')add('E13');
 if(['target','watch'].includes(s.scope))add('F07');
 if(['monitor','gov'].some(k=>s[k]==='yes')||(s.core==='yes'&&s.special==='yes'&&s.scale==='yes')||s.market==='de')add('F06');
 return {ids:[...set],cross,dpia:high?'优先做 DPIA。处理前由控制者评估，处理者协助。采取措施后仍有高风险，处理前咨询主管机关。':'先做 D01 筛查。查属地清单、规模、脆弱人群及自动决策等。可能高风险时，处理前做 DPIA。',dpa:delegated?([2,3].includes(cross.mod)?'本段模块可覆盖相应第 28 条义务，先核对附件和指令，避免冲突。其他受托关系另查。':'委托开始前核对第 28 条合同，确认指令、安全、分包、审计和退出。再委托须传递义务。'):s.role==='j'?'共同决定目的和方式，先按第 26 条分工。另有受托环节时再签 DPA。':'先查有无代表他人处理数据的关系。单纯购买或独立共享不当然需要 DPA。'};
}
function materialValues(s){
 const val={'目的':s.purpose,'人群':s.people,'来源':s.from,'接收方':s.to,'存储地点':s.storage,'依据':s.basis,'安全措施':s.security,'保留期限':s.retention,'代表及DPO':s.contact,
 市场:['fr','de'].includes(s.market)?options.market[s.market]:s.country};
 if(s.guide.verified&&s.fields.length&&!s.fields.some(f=>f.kind==='other')){
  val.数据类别=[...new Set(s.fields.filter(f=>!['sys','trade'].includes(f.kind)).map(f=>categories[f.kind][0]))].join('、');
 }
 if(s.scoring!=='u')val.重大决定=options.scoring[s.scoring];
 if(s.publicArea!=='u')val.公共监控=options.publicArea[s.publicArea];
 if(s.special==='no')val.特殊规模='未报告特殊类别或犯罪数据';
 if(s.special==='yes'&&s.scale!=='u')val.特殊规模=s.scale==='yes'?'达到大规模':'未达到大规模';
 return {...val,...transferPlan(s).facts};
}
function compose(t,s){
 const vars=s?materialValues(s):{},values=s?.materials?.values||{};
 const get=k=>(values[keyFor(t.id,k)]??vars[k]??'').trim();
 const missing=fieldsIn(t).filter(k=>!get(k));
 const lines=t.lines.map(([h,p])=>[h,p.replace(/【([^】]+)】/g,(m,k)=>get(k)||m)]);
 return {lines,missing,grid:policyGrid(t,null,s,missing,[])};
}
