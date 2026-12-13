'use strict';
const chapters=['业务与市场','收集的字段','谁能看数据','服务与追踪','特殊情形','保存与保护','填写底稿','确认与复核'];
const plain={
 role:['谁决定收什么资料、用来做什么？','核对签约各方实际决定权。同一公司在不同用途下可能承担不同角色。',{u:'还要问同事',c:'我们自己决定',p:'只按客户指示',j:'我们和对方共同决定'}],
 scope:['这笔业务和欧洲经济区有什么联系？','欧洲经济区包括欧盟各国以及挪威、冰岛、列支敦士登。只看网页能否打开还不够。',{u:'还不确定',local:'与区内机构的活动有关',target:'无区内机构，定向向区内个人销售或提供服务',watch:'无区内机构，监测区内个人在区内的行为',none:'仅网页可访问，未发现其他联系'}],
 route:['资料怎样到达下一方？','如果既有个人直接提交，又有后续外包，请分别评估。区外子公司和本公司员工要分开判断。',{u:'还不知道',local:'只在欧洲经济区内处理',direct:'个人直接提交给区外企业',employee:'同一法人的员工从区外访问',third:'区外另一家公司或机构能查看或接收'}],
 vendor:['是否有外部公司替你处理资料？','比如云服务商、客服外包或客户管理系统。'],
 track:['是否启用广告追踪、非必要 Cookie 或跟踪组件？','例如广告归因、再营销。网页代码里出现标签，还需要检查是否实际运行。'],
 china:['有没有从中国境内向境外提供数据？','单看欧洲用户向中国提交信息，并不能回答这个问题。还要看中国系统有没有再传到其他地区。'],
 monitor:['核心业务是否需要定期、系统地大规模监测个人？','例如长期追踪大量用户的位置或行为。'],
 publicArea:['是否在公众可进入的地方进行大规模系统监控？','例如在多个商场持续跟踪访客。单有摄像头不足以判断。'],
 special:['是否处理健康、用于唯一识别的生物特征等特殊数据，或犯罪记录？','还包括种族或族裔、政治观点、宗教或哲学信仰、工会成员身份、基因、性生活或性取向。'],
 scale:['这类数据的处理是否达到大规模？','结合人数、信息量、持续时间和覆盖地区判断，不能只看一项。'],
 core:['处理这类信息是否属于核心业务？','例如医疗机构为诊疗而管理患者资料。'],
 scoring:['是否广泛、系统地自动评估个人并据此作出重大决定？','例如自动评估后决定是否提供贷款，或产生类似重大影响。'],
 gov:['你方是否属于公共机关或公共机构？','普通商业公司通常选否。法院行使审判职能除外。']
};
let view='home';
const lawyer=()=>s.guide.audience==='lawyer';
const roleName=()=>lawyer()?'律师复核':'企业填报';
function home(){
 return `<div class="hero intro">${mapArt}<div><div class="kicker">DATA PASS　 /　 GDPR 合规初筛</div><h1>先说清一笔业务，再判断怎么做</h1><p>从销售场景开始填底稿，答不上来的问题留给同事或律师。</p></div></div>
 ${resumable?'<section class="resume between"><strong>'+esc(s.name||'本次项目')+'</strong>'+btn('route-continue','回到刚才的位置','primary')+'</section>':''}
 <div class="academy"><div><div class="kicker">DPIA　/　从零开始</div><h2>第一次做数据保护影响评估？</h2><p>先看一个场景，查当地要求，再逐项写出风险和整改措施。</p></div>
 <div class="lab-actions">${btn('lab-home','开始学习','primary')}${btn('lab-map','查各国要求','border')}${btn('lab-work','直接做评估','border')}</div></div>
 <div class="entry-title between"><h2>这次由谁填写？</h2>${btn('demo','看一个虚构报价案例 '+icon('arrow'),'link')}</div>
 <div class="entry-grid">
 <button class="entry" data-act="company"><span class="pic">${icon('shop')}</span><strong>我是企业负责人或经办人</strong><span>选业务、核字段、说清谁能看到数据。导出待补清单，交给同事或律师继续。</span><b>开始填报 ${icon('arrow')}</b></button>
 <button class="entry" data-act="lawyer"><span class="pic">${icon('file')}</span><strong>我是律师或合规人员</strong><span>边访谈边记录事实，逐项核对证据，写下处理依据、复核意见和启用限制。</span><b>开始访谈 ${icon('arrow')}</b></button></div>
 <section class="between resume"><div><strong>要起草隐私政策、用户协议或跨境文件？</strong><small>50 份中文模板，42 份外文稿。先看目标市场，再选语言。</small></div>${btn('materials','选模板与生成 Word','primary')}</section>
 <section class="between resume"><div><strong>手上已有项目文件？</strong><small>打开上次保存的 JSON，从原进度继续。支持旧版项目。</small></div>${btn('load',icon('up')+' 打开已有底稿','border')}</section>
 <div class="between"><span class="private">${icon('lock')}填写内容留在本机。关闭前请保存项目。</span>${btn('classic','熟悉旧版？使用快捷填表','link')}</div>`;
}
function question(k){
 const [caption,help,choices]=plain[k];
 return `<fieldset class="choice-set"><legend>${esc(caption)}</legend><p>${esc(help)}</p><div class="radio-list ${choices?'long':''}">${Object.entries(choices||{yes:'是',no:'否',u:'还不清楚'}).map(([v,t])=>`<label><input type="radio" name="${k}" value="${v}" data-key="${k}" ${s[k]===v?'checked':''}><span>${t}</span></label>`).join('')}</div>${lawyer()?`<small>复核项　${esc(questionsAll[k])}</small>`:''}</fieldset>`;
}
function sceneStep(){
 return block('先选一笔要核查的业务',`<div class="scenes">${Object.entries(scenes).map(([k,v])=>`<button data-act="choose-${k}" aria-pressed="${s.scene===k}" class="scene ${s.scene===k?'picked':''}"><span class="pic">${icon(k)}</span><span><strong>${v[0]}</strong><small>${v[1]}</small></span><i></i></button>`).join('')}</div>
 <div class="grid">${input('name','给这次核查起个名字')}${select('market','卖到哪里？')}${['other','outside'].includes(s.market)?input('country','例如：荷兰'):''}${input('purpose','例如：给询价人回复报价')}${input('people','例如：采购联系人')}</div>
 <div class="callout">${lawyer()?'访谈提示　确认签约主体、产品版本、交付地点和真实使用人。合同中是否禁止数据离开当地？':'选择场景可以带入示例，也可用自定义业务从空白填写。报价和广告营销有不同目的，建议分别建档。'}</div>`,'一次核对一个目的、一段数据流。切换场景会替换示例字段。');
}
function guideContent(step){
 if(step===0)return sceneStep();
 if(step===1)return inventory()+`<section><label class="verify"><input id="verifyFields" type="checkbox" ${s.guide.verified?'checked':''}>我已对照实际表单或数据字典核过以上字段</label><small>没核完也可以继续，系统会把这项列为待补资料。</small></section>`;
 if(step===2)return block('顺着数据走一遍',`<div class="grid">${input('from','例如：产品询价页')}${input('to','例如：德国销售公司')}</div>${question('role')}${question('scope')}${question('route')}<div id="pathhint" class="callout">${esc(routes[s.route])}</div>`);
 if(step===3)return block('再看看第三方和追踪工具',`${hintSummary(s)?`<p class="callout">${esc(hintSummary(s))}。请让技术人员核实。</p>`:''}${['vendor','track','china'].map(question).join('')}`,'不知道就保留“还不清楚”，不必猜测。');
 if(step===4)return block('这些情况与你的业务有关吗？',`${['monitor','publicArea','scoring','gov','special'].map(question).join('')}<div id="sensitivity" ${s.special==='no'?'hidden':''}>${question('scale')}${question('core')}</div>`,'选项只用于筛查。是否要做影响评估、是否要任命数据保护官，会分别判断。');
 if(step===5)return block('资料由谁管，什么时候删除？',`<div class="grid">${input('controller','例如：签约公司及隐私联络岗位')}${input('storage','例：德国主库，备份地点待查')}${input('retention','例：订单结束后按保留政策删除')}${input('security','例：限制下载，按岗位授权')}${input('basis','待法务确认，可留空')}${input('contact','尚未确定可留空')}${s.route==='third'?input('guard','例：传输机制与评估文件编号'):''}</div><p class="callout">${lawyer()?'按目的记录实际依据和适用条件。选用正当利益时核对必要性与权衡，受托处理时记录客户书面指令。':'不会填处理依据时，请留空交律师确认。不需要把合同、客户资料或密码放进项目。'}</p>`,'只填已核实的情况。暂时留空的关键事实会进入待补清单。');
 if(step===6)return worksheet();
 return reviewPage();
}
function worksheet(){
 const r=analyse(s),g=s.guide;g.sheet=Math.min(g.sheet,r.sheets.length-1);
 const {row,key,a}=r.sheets[g.sheet];
 const form=(k,t,placeholder,n=800)=>`<label>${t}<textarea data-paper="${k}" maxlength="${n}" rows="${n===240?1:3}" placeholder="${esc(placeholder)}">${esc(a[k])}</textarea></label>`;
 return block('逐项填写执行底稿',`<div class="between paperbar"><strong id="paperCount">已记录或排除 ${r.sheets.length-r.open.length} / ${r.sheets.length}</strong>${btn('materials','选模板与生成 Word','border')}${btn('next-open','找下一项待核实','link')}</div>
 <select id="sheet" aria-label="跳转底稿">${r.sheets.map((p,i)=>`<option value="${i}" ${i===g.sheet?'selected':''}>${p.done?'✓ ':''}${i+1}. ${esc(p.row[0])} · ${esc(p.row[1])}</option>`).join('')}</select>
 <div class="paper" data-paper-key="${esc(key)}"><div class="kicker">${esc(row[0])}　 /　 建议由${esc(row[2])}提供</div><h2>${esc(row[1])}</h2><p>${esc(row[4])}</p><small>已有信息　${esc(row[3])}</small><small>建议凭据　${esc(row[5])}</small></div>
 <label>核对结果<select data-paper="state">${optionsHtml(recordStates,a.state)}</select></label>
 ${form('note','实际情况或不适用的理由','例：对照测试站，只留必要的联系方式后仍能提交询盘。')}
 ${form('evidence','证据索引','填文件编号或复测记录，不要放原始客户数据。',240)}
 ${lawyer()?form('review','律师逐项复核','说明依据、差距及补件要求。'):a.review?`<p class="callout">已有复核批注　${esc(a.review)}</p>`:''}
 <p id="paperHint" class="sub" role="status">${paperMessage(a)}</p>
 <div class="between paperbar">${g.sheet?btn('paper-prev','上一条底稿','border'):'<span></span>'}${btn('paper-next',g.sheet===r.sheets.length-1?'核对整份底稿':'下一条底稿 →','primary')}</div>`,'只填写你掌握的部分。可以随时保存项目，交给下一位经办人。');
}
function paperMessage(a){
 return filled(a)?'本项已记入当前项目。关闭前请保存项目。':a.state==='todo'?'仍标为待核实。确认后请修改核对结果。':a.state==='na'?'请填写不适用理由。':'请补齐实际情况和证据索引。';
}
function reviewPage(){
 const g=s.guide,r=analyse(s);
 const summary=`<div class="recap">${[['业务',title(s)+' · '+options.market[s.market]],['用途',value(s.purpose)],['路径',options.route[s.route]],['字段',s.fields.length+' 项'+(g.verified?'，填写人已核对':'，待核对')],['底稿',(r.sheets.length-r.open.length)+' / '+r.sheets.length+' 项已记录或排除']].map(([k,v])=>`<div><b>${k}</b>${esc(v)}</div>`).join('')}</div>`;
 const review=lawyer()?`<div class="grid"><label>复核人或编号<input maxlength="80" data-op="reviewer" value="${esc(g.reviewer)}"></label><label>复核日期<input type="date" data-op="date" value="${esc(g.date)}"></label></div>
 <label>建议如何处理？<select data-op="decision">${optionsHtml(opinions,g.decision)}</select></label>
 <label>判断依据与理由<textarea rows="3" data-op="reason" maxlength="800" placeholder="列明适用规则、关键证据和仍缺的事实。">${esc(g.reason)}</textarea></label>
 <label>适用范围和限制<textarea rows="3" maxlength="800" data-op="limit" placeholder="写清允许试点的范围、禁用功能和复查条件。">${esc(g.limit)}</textarea></label>
 <p class="sub" id="opStatus">${esc(opinionText(g))}</p>${g.stale?btn('reaffirm','已重审本次变更，更新意见','border'):''}`:`<p class="callout">如需专业复核，点击「保存项目」，把 JSON 通过获准的渠道交给律师。律师打开后可接着填写。</p>`;
 return block('生成分析前，核对这份底稿',summary+`<div class="between paperbar">${btn('jump-6','回到底稿','border')}${btn('switch',lawyer()?'切回企业填报':'切换律师复核','link')}</div>`+gaps(r)+review,'尚未确认的内容会保留为待核实，允许先生成阶段性分析。');
}
function gaps(r){
 return r.missing.length?`<details class="gaps"><summary>${r.missing.length} 项事实需要补充，展开逐项修改</summary>${r.missing.map(m=>btn('jump-'+m.step,esc(m.what)+' ↗','link')).join('')}</details>`:'<p class="callout">基础问题均有回答，请继续核对证据与复核条件。</p>';
}
function guide(){
 const step=s.guide.step;
 return `<div class="between guide-top"><div><div class="kicker">${roleName()}　 /　 第 ${step+1} 步，共 8 步</div><h1>${esc(s.name.trim()||chapters[step])}</h1></div>${btn('switch',lawyer()?'切换企业填报':'切换律师复核','border')}</div>
 <div class="layout"><aside><progress max="8" value="${step+1}"></progress>${chapters.map((c,i)=>btn('jump-'+i,`<i>${i+1}</i>${c}`,i===step?'current':'')).join('')}<div class="aside-tip">${icon('lock')}<p>无需登录，数据只在本机处理。中途离开请保存项目。</p></div></aside>
 <div class="chapter">${step===1?'':studyTip(step)}${guideContent(step)}<div class="between foot-nav">${btn('back-guide',step?'← 上一步':'← 选择身份','border')}${btn('forward',step===7?'生成分析报告':step===6?'去确认与复核':'下一步 '+icon('arrow'),'primary')}</div></div></div>`;
}
function finding(){
 const r=analyse(s),g=s.guide;
 return `<section class="finding"><div class="kicker">系统初筛　 /　 ${r.missing.length} 项待补事实　·　${r.open.length} 项底稿待填</div><h2>${esc(r.headline)}</h2>
 ${r.flags.map(f=>`<div class="flag"><strong>${esc(f.label)}</strong><span>${esc(f.action)}</span>${btn('focus-'+f.id,'看依据 ↘','link')}</div>`).join('')||'<p>请按下方清单逐项验证基本义务。没有额外提示也需要人工复核。</p>'}
 ${gaps(r)}
 <div class="print-papers"><h3>待补事实</h3><p>${esc(r.missing.map(m=>m.what).join(' / ')||'基础项目已回答')}</p><h3>底稿摘录</h3>${r.sheets.filter(x=>x.a.note||x.a.review||x.a.evidence).map(({key,a,done})=>`<div><b>${esc(key)} · ${done?recordStates[a.state]:'待核实'}</b><p>${esc(a.note)}</p><small>证据　${esc(value(a.evidence))}　复核　${esc(value(a.review))}</small></div>`).join('')||'暂无填写记录'}</div>
 <div class="opinion"><b>人工复核　${esc(r.opinion)}</b><p>${esc([g.reviewer,g.date].filter(Boolean).join(' · '))}</p><p>${esc(g.reason)}</p><p>${esc(g.limit)}</p><small>填写身份未经认证。系统不会替企业签发上线许可。</small></div>
 <div class="toolbar">${btn('jump-1','核对字段','border')}${btn('jump-2','修改数据流','border')}${btn('jump-6','继续填写底稿','border')}${btn('law-review','进入律师复核','border')}${btn('save','保存交接文件','primary')}</div></section>`;
}
