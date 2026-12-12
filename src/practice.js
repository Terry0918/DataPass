'use strict';
function stepFields(pairs,values,j){
 return pairs.map(([k,n,h])=>{
  const attr=`data-note="${k}" ${j==null?'':'data-risk="'+j+'"'}`;
  return `<label>${n}${riskOpts[k]?`<select ${attr}>${optionsHtml(riskOpts[k],values[k])}</select>`:`<textarea rows="2" ${attr} maxlength="1200" placeholder="${h}">${esc(values[k])}</textarea>`}</label>`;
 }).join('');
}
function labRisk(d,i){
 return d.risks.map((r,j)=>`<fieldset><legend>风险 ${j+1}</legend>${i===5?`<p>${esc(r.harm||'先回到第 5 步描述对人的损害。')}</p>`:''}
 ${stepFields(riskPrompts[i-4],r,j)}${d.risks.length>1?labButton('remove-'+j,'删除这一条','link'):''}</fieldset>`).join('')+labButton('add','＋ 再记一条风险');
}
function screenFields(d,m){
 return `<div class="screen">
 ${m?.tier==='EEA'?`<p>以下问题和「分步填报」共用答案，请按同一项活动填写。第35、37条分别筛查。</p>${hotkeys.map(k=>`<label>${questionsAll[k]}<select data-base="${k}">${optionsHtml(tri,s[k])}</select></label>`).join('')}`:'<p>按市场原文核对问题。此处不会把欧盟触发规则直接套到其他市场。</p>'}
 ${Object.entries(checks).map(([k,v])=>`<label>${v}<select data-local-rule="${k}">${optionsHtml(tri,d.answers[k])}</select></label>`).join('')}</div>
 <h3>高风险线索</h3><p>以下九项用于访谈。欧盟指引下两项常提示需要评估，单项也可能触发。没勾选只代表尚未记入。</p>
 <div class="signal-list">${signals.map((n,i)=>`<label><input type="checkbox" data-signal="${i}" ${d.signals.includes(i)?'checked':''}>${n}</label>`).join('')}</div>
 <div id="diagnosis" class="lab-soft">${diagnosisText(d)}</div>${labButton('screen','只导出筛查 Word')}`;
}
function diagnosisText(d){
 const r=diagnose(d);
 return `<b>是否启动评估</b><p>${r.line}</p><b>DPO 单独判断</b><p>${r.role}</p>`;
}
function statusPane(d){
 const r=diagnose(d);
 return `<b>${r.verdict}</b><p>待处理 ${r.issues.length} 项。仅检查填报情况与明确的风险信号，不评判证据真伪。</p>
 ${d.stale?'<p class="lab-warn">原复核已失效。内容有变化，旧记录仅供追溯。请复核后在第 7 步更新复核人、日期和版本。</p>':''}
 <details><summary>查看全部缺口并跳转</summary>${r.issues.map(x=>labButton('stage-'+x.i,(x.i+1)+'　'+x.k,'link')).join('<br>')||'未发现空项，仍需核实。'}</details>`;
}
function assessmentPage(d){
 const i=lab.stage,c=course[i],m=markets[d.market];
 return `<div class="lesson-grid"><aside class="lab-menu"><strong>一项活动 · 一个市场</strong>
 ${course.map(([title],j)=>labButton('stage-'+j,num(j)+'　'+title,i===j?'active':'')).join('')}
 ${labButton('report','导出评估 Word','border')}${labButton('todo','下载待办清单','border')}</aside><div>
 <section class="lab-fields"><div class="between"><div class="kicker">第 ${i+1} / 8 步　·　${lawyer()?'律师复核':'企业填报'}</div>${labButton('lesson-'+i,'不会填？看本课','link')}</div>
 <h2>${c[0]}</h2><p>${c[lawyer()?4:3]}</p><div class="lab-soft"><b>本步交付　</b>${c[5]}</div>
 ${i===0?`<label>项目名<input data-key="name" maxlength="300" value="${esc(s.name)}" placeholder="如 试点项目 · 版本 1"></label>
 <label>评估市场（单独选择，不改变原有 GDPR 初筛市场）<select id="select-market">${optionsHtml({'':'请选择',...Object.fromEntries(Object.entries(markets).map(([k,v])=>[k,v.name]))},d.market)}</select></label>`:''}
 <div class="between"><b>${m?.name||'评估市场待选'}</b>${labButton(m?'country-'+m.code:'map',m?'对照当地八问和原文':'查看市场','link')}</div>
 ${m&&[0,2,6].includes(i)?`<p class="lab-warn">${m.tier==='待核'?'当地结论待核。':''}${i===0?m.action:i===2?m.assessment:m.dpo}</p>`:''}
 ${i===1?`<details><summary>查看原项目的字段和路径</summary><p>${esc(s.origin)}　${esc(s.from)} → ${esc(s.to)}</p><p>${esc(s.fields.map(v=>v.label).join('、')||'暂无字段')}</p>${btn('jump-1','回项目核对字段','link')}</details>`:''}
 ${i===2?screenFields(d,m):''}
 ${i===4||i===5?labRisk(d,i):stepFields(prompts[i],d.notes)}
 ${i===6?'<p>第 7 步仅记录人工意见。仍有高风险时，应核实当地咨询程序，先暂缓相关处理。</p>':''}
 ${i===7?`<div class="lab-actions">${labButton('trust','查看认证和合作')}${labButton('partner','导出合作询问清单')}</div>`:''}
 <div class="between">${i?labButton('stage-'+(i-1),'← 上一步'):labButton('home','先学一遍')}${labButton('form-'+c[13],'参考模板 '+c[13],'link')}${i<7?labButton('stage-'+(i+1),'下一步 →','primary'):labButton('report','导出评估 Word','primary')}</div></section>
 <section><div id="lab-status" role="status">${statusPane(d)}</div><div class="between">${btn('save','保存可续填项目','border')}${labButton('stage-0','重新核对范围 ↺','link')}</div></section></div></div>`;
}
function markLab(k){
 const d=s.studio;
 if(k==='signed')d.stale=false;
 else if(d.notes.signed.trim())d.stale=true;
 dirty=true;invalidate(s,'lab');
}
function chooseRegion(code){
 const d=s.studio;
 if(d.market===code)return true;
 if(d.market&&(!confirm('切换市场会清空本项目的当地筛查、意见和决定，保留技术事实与风险供重新核查。建议先另存项目。继续？')))return false;
 if(d.market){
  for(const k of ['law','rule','officer','basis','voices','consult','limit','signed','review','partner','proof'])d.notes[k]='';
  d.answers=draftLab().answers;d.stale=false;
 }
 d.market=code;markLab();return true;
}
function exportCards(list){
 download('\uFEFF'+marketText(list),(list.length===1?list[0].name:'全部市场')+'-八问.txt','text/plain',true);
}
function labAction(a){
 if(!a.startsWith('lab-'))return false;
 const action=a.slice(4);
 if(!s.studio&&view==='home'&&!s.name&&!dirty&&!s.materials&&s.origin.startsWith('预设示例'))s=blank('custom');
 const d=s.studio??=draftLab();
 if(view!=='lab')lab=labInitial();
 const [op,x]=action.split('-'),j=Number(x);
 if(has(labTabs,action)){
  lab.tab=action;
  if(action==='map')lab.country='';
  if(action==='work')lab.stage=d.stage;
 }else if(op==='lesson'){lab.tab='home';lab.lesson=j}
 else if(op==='example'){lab.example=j}
 else if(op==='answer'){d.quiz[lab.lesson]=j;dirty=true}
 else if(op==='stage'){lab.tab='work';lab.stage=j}
 else if(op==='role'){s.guide.audience=lawyer()?'company':'lawyer';dirty=true}
 else if(op==='country'){lab.tab='map';lab.country=x}
 else if(op==='apply'){
  if(!chooseRegion(x))return true;
  lab.tab='work';lab.stage=d.stage;
 }else if(op==='form'){
  openDesk();desk.current=x;desk.lang='source';paintCatalog();$('preview').scrollIntoView();return true;
 }else if(op==='sample'){
  if(!replaceOK())return true;
  const row=examples[lab.example];
  const learning={...d.quiz},audience=s.guide.audience;
  s=Object.assign(blank('custom'),{name:'虚构练习 · '+row[0],purpose:row[1],people:row[2],origin:'仅供教学 · 模拟数据',studio:draftLab()});
  s.guide.audience=audience;s.studio.quiz=learning;s.studio.notes.scope=row[1];s.studio.notes.flow=row[3];s.studio.risks[0].harm=row[4];s.studio.risks[0].measure=row[5];
  dirty=true;lab.tab='work';lab.stage=0;
 }else if(op==='report'||op==='screen'){reportDPIA(op==='screen');return true}
 else if(op==='bundle'){download(studioBundle(),'DPIA.zip','application/zip',true);return true}
 else if(op==='todo'){
  const r=diagnose(d);
  download('\uFEFF'+['DPIA 待办清单',s.name,markets[d.market]?.name||'待选',r.verdict,...r.issues.map(x=>'□ '+course[x.i][0]+' · '+x.k+'　负责人____　期限____　证据____')].join('\r\n'),'待办.txt','text/plain',true);return true;
 }else if(op==='partner'){
  download('\uFEFF'+['合作询问清单 · 对外发送前审阅',markets[d.market]?.name||'【市场】','业务与技术边界　【填写脱敏摘要】','需要确认的问题　【填写，不附原始日志】','请引用当地有效原文、实施日期和例外，明确评估、岗位、认证和报送路径。','请说明资质、独立性、语言、交付样本、收费、工期、信息保护和删除安排。',...badges.map(x=>x[0]+'　'+x[1])].join('\r\n\r\n'),'合作询问清单.txt','text/plain',true);return true;
 }else if(op==='export'){exportCards([markets[lab.country]]);return true}
 else if(op==='all'){exportCards(Object.values(markets));return true}
 else if(op==='add'){
  if(d.risks.length===20){hint('当前最多登记 20 项，超出部分请另分项目。');return true}
  d.risks.push(newRisk());markLab();
 }else if(op==='remove'){
  if(d.risks.length>1&&confirm('删除这条风险及对应复测内容？')){d.risks.splice(j,1);markLab()}
 }else if(['ask','clear','find'].includes(op)){
  if(op==='ask')lab.query=document.querySelectorAll('#answers button[data-act^="lab-ask-"]')[j].textContent;
  if(op==='clear')lab.query='';
  $('ask').value=lab.query;$('answers').innerHTML=matches();return true;
 }
 view='lab';render(!['answer','role','add','remove','example'].includes(op));
 if(op==='example')$('app').querySelector('[data-act="'+a+'"]')?.scrollIntoView({block:'center'});
 return true;
}
document.addEventListener('input',e=>{
 if(view!=='lab')return;
 const el=e.target,d=s.studio,k=el.dataset.note;
 if(el.id==='ask'){lab.query=el.value;$('answers').innerHTML=matches();return}
 if(el.id==='country-q'){lab.lookup=el.value;$('market-results').innerHTML=marketList();return}
 if(k){
  const j=el.dataset.risk;
  const obj=j===undefined?d.notes:d.risks[Number(j)];
  obj[k]=el.value;
  if(j!==undefined&&['harm','measure','before','severity','likelihood'].includes(k)){
   obj.test='u';obj.residual='u';
   for(const field of ['test','residual']){const found=document.querySelector(`[data-risk="${j}"][data-note="${field}"]`);if(found)found.value='u'}
  }
  markLab(k);
 }
 if($('lab-status'))$('lab-status').innerHTML=statusPane(d);
});
document.addEventListener('change',e=>{
 if(view!=='lab')return;
 const el=e.target,d=s.studio,a=el.dataset;
 if(el.id==='region'){lab.region=el.value;$('market-results').innerHTML=marketList();return}
 if(el.id==='select-market'){chooseRegion(el.value);render();return}
 if(a.localRule)d.answers[a.localRule]=el.value;
 else if(a.base){s[a.base]=el.value;changed()}
 else if(a.signal!==undefined){d.signals=el.checked?[...d.signals,Number(a.signal)]:d.signals.filter(k=>k!==Number(a.signal))}
 else return;
 markLab();$('diagnosis').innerHTML=diagnosisText(d);$('lab-status').innerHTML=statusPane(d);
});
