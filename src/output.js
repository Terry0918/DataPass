'use strict';
const repos=[
 ['ethyca/fideslang','分类词表','CC BY 4.0','已内置','按字段查分层标识，保留原始英文名和键。中文匹配规则独立编写。标签仅用于盘点。'],
 ['mholt/PapaParse','表格读写','MIT','已内置','解析带引号的表头，输出带 UTF-8 BOM 的表格。在写入前另做公式前缀防护。'],
 ['101arrowz/fflate','Word 与 ZIP 打包','MIT','已内置','在本机生成可编辑的 Word 与批量材料包。'],
 ['General-Legal/legal-templates','美欧隐私政策模板','CC0 1.0','结构参考','参考用途与依据对照及美国分类披露的组织方式。没有复制原始法律文本。'],
 ['Automattic/legalmattic','隐私政策实例','CC BY-SA 4.0','栏目参考','关注自动采集、第三方来源、公开内容及地域区分。'],
 ['basecamp/policies','SaaS 政策实例','CC BY 4.0','栏目参考','关注账号、付款、应用权限、账户关闭和备份生命周期。'],
 ['LINCnil/pia','影响评估','GPL-3.0','配合使用','高风险场景单独去做完整 DPIA。将本工具的处理描述、范围和问题手动带入 PIA，再把结论编号登记回来。'],
 ['kiprotect/klaro','网站同意管理','BSD-3-Clause','配合使用','按服务列出用途与默认开关，工程师在真实站点接入脚本拦截。用首次、拒绝、接受、撤回四次网络记录验收。'],
 ['data-privacy-stack/presidio','内容识别','MIT','可选扩展','原 microsoft/presidio。若必须分析正文，可在受控环境另做识别器和误报漏报测试。本页仅看字段名。'],
 ['pluribus-one/gdpr-registry-app','活动记录','AGPL-3.0-or-later','设计参考','学习按层级登记处理活动、生成报告的思路。仅参考信息组织，未复制或嵌入服务代码。'],
 ['yild/gdprropa','资产与处理活动','GPL-3.0','设计参考','已有 GLPI 资产台账的企业可评估其插件，将系统负责人同处理活动对应。先验证目标版本适配。'],
 ['ethyca/fides','隐私工程平台','Apache-2.0（根目录）','归档参考','GitHub 显示 2026-08-28 归档。参考按数据类别、处理目的、对象组织的数据地图。运行时不依赖该服务。']
];
const disclaimer='本页用于项目初筛。清单状态由填写人自报，不能替代属地意见、实测、签署或产品上市许可。';
const attribution='分类词表 © Ethyca / Fideslang（CC BY 4.0，保留原键，中文映射由 DataPass 添加）。表格组件 Papa Parse 5.5.3 © Matthew Holt（MIT）。压缩组件 fflate 0.8.2 © Arjun Barrett（MIT）。';
const value=x=>String(x||'').trim()||'待核实';
const title=s=>s.name.trim()||scenes[s.scene][0];
const categorize=k=>categories[kindKey(k)][0];
const kindKey=k=>has(categories,k)?k:'other';
function plan(s){
 const first={
  web:'先用无追踪的产品目录和模拟询盘测试报价流程。真实询盘启用前核对必要联系方式、告知和接收方。',
  shop:'先准备商品与配送说明，用虚构订单核查支付和物流链。真实下单前确认支付及物流角色与数据去向。',
  app:'先用隔离租户和虚构账号演示核心功能，暂缓非必要 SDK 与真实客户数据导入。',
  robot:'先演示离线配送，用虚构订单和点位。关闭录像回传、远程看屏和未核实的境外运维。',
  clinic:'演示预约界面只用虚构人员和数据。真实健康信息采集及共享需先明确法定条件。',
  custom:'先用虚构数据演示业务流程。给每个新用途、接收方或国家单独建档。'
 }[s.scene];
 const hold=[];
 if(s.track!=='no'||s.tags.length)hold.push('非必要追踪');
 if(['u','third'].includes(s.route))hold.push('未核实的境外访问');
 if(s.special!=='no'||s.fields.some(f=>['bio','health','crime'].includes(f.kind)))hold.push('未确认依据的特殊或犯罪数据处理');
 if(s.china!=='no')hold.push('尚未核清的中国数据出境');
 if(s.publicArea==='yes'||s.scoring==='yes')hold.push('可能高风险的监控或自动化评估');
 return {first,hold:hold.length?'建议暂缓以下处理，直至查清条件。'+hold.join('、')+'。':'继续核对必要处理的依据、权限及留存。新增用途或接收方时重新筛查。'};
}
function rows(s,mode){
 if(mode==='kit')return annotatedKit(s);
 if(mode==='fields')return [['字段','建议或人工分类','Fideslang 键','原始类别','来源','必要性（待填）','保留或删除（待填）'],...s.fields.map(f=>[f.label,categorize(f.kind),categories[f.kind][1],taxonomy[categories[f.kind][1]]||'',s.origin,'',''])];
 if(mode==='tasks')return [['编号','阶段','任务','触发原因','牵头','实施步骤','验收件','依据','来源','自报状态','证据索引'],...assess(s).map(t=>[t.id,phases[t.phase],t.title,t.why,s.checks[t.id]?.owner||t.owner,t.how,t.proof,t.law,t.links.map(k=>sources[k][1]).join(' '),s.checks[t.id]?.done?'已登记':'待做',s.checks[t.id]?.proof||''])];
 const head=['草稿名称','活动','角色','市场',...Object.values(notes).slice(1,-1),'处理类别','字段','路径','是否使用受托方','中国向境外','第49条例外证明（如适用）','备注'];
 return [head,[title(s),scenes[s.scene][0],options.role[s.role],options.market[s.market],...Object.keys(notes).slice(1,-1).map(k=>k==='country'&&['fr','de'].includes(s.market)?options.market[s.market]:value(s[k])),[...new Set(s.fields.map(f=>categorize(f.kind)))].join('、')||'待核实',s.fields.map(f=>f.label).join('、')||'待核实',options.route[s.route],options.vendor[s.vendor],options.china[s.china],'待核实',s.role==='p'?'每个控制者单列，补充受托操作类别和联络资料':'按目的拆分，确认主体与联系方式后签认']];
}
function csv(s,mode){
 const safe=x=>/^[\s\uFEFF]*[=+\-@＝＋－＠\t\r\n]/u.test(String(x))?"'"+x:x;
 return '\uFEFF'+Papa.unparse(rows(s,mode).map(r=>r.map(safe)),{quotes:true,newline:'\r\n'});
}
function brief(s){
 const q=plan(s),todo=assess(s);
 const text=x=>String(x).replace(/[<>\r\n]/g,' ').replace(/([\\*_\[\]\x60#|!])/g,'\\$1');
 const out=['# '+text(title(s))+' · 数据出海初筛','生成于 '+new Date().toISOString()+'  |  DataPass 1.3.0  |  规则复核 2026-12-12',disclaimer,...analysisLines(s,text),'## 销售准备',q.first,q.hold,'## 处理活动底稿',...rows(s,'ropa')[0].map((v,i)=>'- '+v+'　'+text(rows(s,'ropa')[1][i])),'## 筛查答案',...Object.keys(options).filter(k=>!['core','scale'].includes(k)||s.special!=='no').map(k=>'- '+(questionsAll[k]||'市场')+'　'+options[k][s[k]]),'## 字段来源　'+text(s.origin),hintSummary(s)?text(hintSummary(s))+'。源码线索，未验证触发或提交。':'',...s.fields.map(f=>'- '+text(f.label)+' → '+categorize(f.kind)+'　'+(categories[f.kind][1]||'未映射')),'## 向团队收件','- 销售提供目标市场、产品功能、对方合同和禁止外传要求。','- 产品提供注册、询盘、拒绝追踪、撤回和删除的操作录像，使用虚构数据。','- 运维列出主机、备份、接收公司与远程席位。采购提供分包清单与合同。','## 工作清单'];
 for(const t of todo){
  const item=s.checks[t.id];
  out.push('### '+t.id+' · '+t.title+'　'+phases[t.phase],'- 触发　'+t.why,'- 牵头　'+text(item?.owner||t.owner),'- 做法　'+t.how,'- 验收　'+t.proof,'- 登记　'+(item?.done?'自报已做':'待做')+' / '+text(value(item?.proof)),'- 依据　'+t.law+'　'+t.links.map(k=>'['+sources[k][0]+']('+sources[k][1]+')').join(' '));
 }
 if(s.materials){
  const r=recommend(s);
  out.push('## 材料选择与待核路径',r.dpa,r.dpia,r.cross.moduleName+'。'+r.cross.reason,r.cross.tia,
   ...['risk',...r.cross.ask].map(k=>'- '+choices[k][0]+'　'+choices[k][1][s.materials.answers[k]]),
   '已选草稿（含手动选择，需另核适用性）　'+(s.materials.picked.map(id=>id+' '+templateById(id).name).join('、')||'尚未选择'));
 }
 if(s.languages){
  const l=languagePlan(s);
  out.push('## 外文版本与复核',l.region+'　'+readership[s.languages.audience], '实际对客语言　'+(s.languages.channels.map(k=>text(l.label(k))).join('、')||'待核'), '候选版本　'+text(l.summary),...l.notes,...l.refs.map(k=>languageSources[k].join('　')));
 }
 out.push('## 复核与决定','待补项目负责人、复核人、版本、允许启用的功能、保持关闭的功能、适用市场、复查日与依据。',attribution,'https://github.com/ethyca/fideslang · https://creativecommons.org/licenses/by/4.0/');
 return out.join('\n\n');
}
