'use strict';
const $=id=>document.getElementById(id),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons={
 web:'M3 5h18v14H3zM3 6l9 7 9-7',shop:'M3 4h3l3 12h10l2-9H7M11 20h.1M18 20h.1',app:'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2M11 18h2',robot:'M12 3v4M10 3h4M6 7h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2M8 12v2m8-2v2M2 12v3m20-3v3M10 17h4',clinic:'M4 6h16v14H4zM9 6V3h6v3m-3 4v6m-3-3h6',custom:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 17h6m-3-3v6',lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 4v3',arrow:'M4 12h16m-6-6 6 6-6 6',up:'M12 16V3m-5 5 5-5 5 5M4 14v6h16v-6',ok:'m5 12 4 4L19 6',file:'M6 3h8l5 5v13H6zM14 3v6h5M9 13h6m-6 4h4'
};
const icon=k=>`<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="${icons[k]}"/></svg>`;
let s=blank(),page=0,filter='all',mode='all',timer,dirty=false;
const steps=['选择业务','核对字段','确认数据流','行动清单'];
const btn=(act,label,cls='')=>`<button data-act="${act}" class="${cls}">${label}</button>`;
const anchor=(url,label)=>`<a href="${esc(url)}" rel="noopener noreferrer" target="_blank">${esc(label)} ↗</a>`;
const optionsHtml=(items,current)=>Object.entries(items).map(([k,v])=>`<option value="${k}" ${current===k?'selected':''}>${esc(v)}</option>`).join('');
const select=(k,label='')=>`<label>${label||questionsAll[k]||'目标市场'}<select data-key="${k}">${optionsHtml(options[k],s[k])}</select></label>`;
const input=(k,ph='待核实')=>`<label>${notes[k]}<input data-key="${k}" value="${esc(s[k])}" placeholder="${esc(ph)}" maxlength="300"></label>`;
const block=(heading,body,sub='')=>`<section><h2>${heading}</h2>${sub?`<p class="muted">${sub}</p>`:''}${body}</section>`;
function hint(msg){$('notice').textContent=msg;$('notice').hidden=false;clearTimeout(timer);timer=setTimeout(()=>$('notice').hidden=true,3900)}
function modal(header,body){
 $('panel').innerHTML=`<div class="between"><h2>${header}</h2>${btn('close','关闭 ×','border')}</div>${body}`;$('dialog').showModal();$('dialog').scrollTop=0;
}
function render(top=false){
 pathButtons();
 if(view==='lab'){renderLab();if(top)window.scrollTo(0,0);return}
 if(view==='materials'){renderMaterials();if(top)window.scrollTo(0,0);return}
 if(view!=='classic'){
  $('app').innerHTML=view==='home'?home():guide();
  if($('fields'))refreshFields();
  if(top)window.scrollTo(0,0);
  return;
 }
 const heading=page===0?`<div class="hero">${mapArt}<div><div class="kicker">GDPR　 /　 欧洲市场</div><h1>数据出海，从一笔业务开始</h1><p>选一个业务场景，找出涉及的个人数据和上线前要做的事。</p>${btn('demo','查看虚构询盘案例 '+icon('arrow'),'lime')}</div></div>`:`<div class="between heading"><div><div class="kicker">${esc(options.market[s.market])}　 /　 ${scenes[s.scene][0]}</div><h1>${esc(title(s))}</h1></div><span class="private">${icon('lock')}本机处理</span></div>`;
 const nav=`<div class="steps">${steps.map((label,i)=>btn('step-'+i,`<i>${'0'+(i+1)}</i>${label}`,i===page?'on':i<page?'past':'')).join('')}</div>`;
 const actions=page<3?`<div class="bar">${page?btn('prev','← 上一步','border'):'<span class="private">'+icon('lock')+' 无需登录，数据仅在本机处理</span>'}${btn('next',steps[page+1]+icon('arrow'),'primary')}</div>`:'';
 $('app').innerHTML=heading+nav+[start,inventory,flow,result][page]()+actions;
 if(page===1)refreshFields();
 if(top)window.scrollTo(0,0);
}
function start(){
 return block('你要开展哪项业务？',`<div class="scenes">${Object.entries(scenes).map(([k,v])=>`<button data-act="scene-${k}" aria-pressed="${s.scene===k}" class="scene ${k===s.scene?'picked':''}"><span class="pic">${icon(k)}</span><span><strong>${v[0]}</strong><small>${v[1]}</small></span><i></i></button>`).join('')}</div>
 <div class="grid three">${input('name','例如：德国经销商询价')}${select('market')}${select('role','本方角色')}</div>
 <div class="grid">${input('purpose','每次只评估一个目的')}${input('people','如采购联系人、访客')}${s.market==='other'?input('country','请填国家名称'):''}</div>
 <p class="sub">一个项目记录一种处理目的和一段传输。其他用途或接收方请另存项目，逐项核查。</p>`);
}
function inventory(){
 return block('核对业务涉及的数据',`<div class="toolbar">${btn('import',icon('up')+' 导入表头或网页','primary')}${btn('paste','手动添加','border')}${btn('replace','全部替换','border')}</div>
 <p class="sub">仅需 UTF-8 CSV / TSV 首行，或本地 HTML 的表单名称。请勿导入客户记录。导入会替换下表，技术字段也需核对。</p>
 ${hintSummary(s)?`<div class="callout">${esc(hintSummary(s))}。未执行脚本，不计入静态字段。实测确认后请手动添加。</div>`:""}
 <div class="between"><strong id="count"></strong><select id="filter" aria-label="筛选字段">${optionsHtml({all:'全部字段',unknown:'待判读',risk:'重点复核',contact:'联系方式'},filter)}</select></div>
 <div class="fields" id="fields"></div>
 <p class="sub">字段来源　${esc(s.origin)}。预设和词表只给出建议，可逐列改选。业务参数与技术字段和个人关联后也可能属于个人数据。</p>`,'先看实际收集的字段，再删去不存在的示例。系统不会把字段名当成已经采集的证据。');
}
function refreshFields(){
 if($('verifyFields'))$('verifyFields').checked=s.guide.verified;
 const risk=['health','crime','bio','child','location','camera','msg','bill'];
 const shown=s.fields.map((f,i)=>({...f,i})).filter(f=>filter==='all'||(filter==='unknown'?f.kind==='other':filter==='risk'?risk.includes(f.kind):['mail','tel','address','name'].includes(f.kind)));
 $('count').textContent='显示 '+shown.length+' / '+s.fields.length+' 项　·　待判读 '+s.fields.filter(f=>f.kind==='other').length+' 项';
 $('fields').innerHTML=shown.map(f=>`<div class="field"><code>${esc(f.label)}</code><select aria-label="${esc(f.label)} 分类" data-index="${f.i}" class="${risk.includes(f.kind)||f.kind==='other'?'amber':''}">${optionsHtml(Object.fromEntries(Object.entries(categories).map(([k,v])=>[k,v[0]])),f.kind)}</select><small>${esc(taxonomy[categories[f.kind][1]]||'请结合用途判断')}</small><button aria-label="移除 ${esc(f.label)}" data-act="remove-${f.i}">移除</button></div>`).join('')||'<p class="empty">此处暂无字段。可以切换筛选、手动添加，或导入自己的表头。</p>';
}
function flow(){
 return block('谁在处理，谁能看到？',`<div class="grid">${select('scope','与欧洲经济区的联系')}${select('route','这一步怎样接收或访问数据？')}${input('from','如网站询盘页')}${input('to','如法国经销商 / 中国客服公司')}</div><div class="callout" id="pathhint">${routes[s.route]}</div>`,'有多段传输时逐段判断。即使服务器在欧洲，也要查远程席位、日志和分包。')+
 block('逐项核实处理方式',`<div class="questions">${Object.keys(questions).filter(k=>k!=='scale').map(k=>radio(k)).join('')}<div id="sensitivity" ${s.special==='no'?'hidden':''}>${radio('scale')}${radio('core')}</div></div>`,'没把握的保留“待查”，系统会列到待收件清单。')+
 `<details class="card"><summary>补充处理活动记录（可稍后填写）</summary><div class="grid">${['controller','contact','storage','retention','basis','guard','security'].map(k=>input(k)).join('')}</div></details>`;
}
function radio(k){return `<div class="q"><strong>${questionsAll[k]}</strong><div class="choices">${Object.entries(options[k]).map(([v,label])=>`<label><input type="radio" name="${k}" data-key="${k}" value="${v}" ${s[k]===v?'checked':''}><span>${label}</span></label>`).join('')}</div></div>`}
function result(){
 const items=assess(s),p=plan(s),count=items.filter(t=>s.checks[t.id]?.done).length;
 const tasks=items.filter(t=>mode==='all'||mode==='pending'&&!s.checks[t.id]?.done||String(t.phase)===mode);
 return finding()+`<div class="summary"><div class="kicker">销售准备建议　 /　 初筛</div><h2>${p.first}</h2><p>${p.hold}</p><div class="metrics"><span>${s.fields.length} 个字段</span><span>${openQuestions(s).length} 个待答选项</span><span id="done">${count} / ${items.length} 项已登记</span></div></div>
 <div class="downloads">${btn('lab-work','按步骤做 DPIA','border')}${btn('materials','生成 Word 材料','primary')}${btn('brief','下载项目报告','border')}${btn('kit','执行底稿 CSV','border')}${btn('tasks','任务表 CSV','border')}${btn('ropa','活动记录 CSV','border')}${btn('fields','字段表 CSV','border')}${btn('print','打印 / PDF','border')}</div>
 <p class="sub">${esc(s.origin)}　·　${esc(options.role[s.role])}　·　${esc(options.route[s.route])}</p>
 ${hintSummary(s)?`<div class="callout">${esc(hintSummary(s))}。仅为源码线索，未验证触发或提交。</div>`:""}
 ${s.materials?materialSummary():''}
 <p class="sub">执行底稿按本次答案预填访谈、配置测试、影响评估和供应商等表项。按需填写，另行复核。</p><div class="taskbar between"><h2>行动清单</h2><select id="mode" aria-label="筛选任务">${optionsHtml({all:'全部阶段',0:'先核实',1:'启用前',2:'持续管理',pending:'未登记'},mode)}</select></div>
 <p class="sub">展开查看触发原因和验收方法。填写证据编号再勾选，关闭前点「保存项目」下载可续填的文件。</p>
 ${tasks.map((t,i)=>taskCard(t,i===0)).join('')||'<section>此阶段暂无待办。</section>'}
 <div class="bar">${btn('jump-0','← 引导填写','border')}${btn('save','保存项目','primary')}</div><p class="sub">${disclaimer}</p>`;
}
function taskCard(t,open){
 const record=s.checks[t.id]||{};
 return `<details class="task" data-task="${t.id}" ${open?'open':''}>
 <summary><span class="pill p${t.phase}">${phases[t.phase]}</span><strong>${esc(t.title)}</strong><span class="responsible">${esc(record.owner||t.owner)}</span><span class="badge">${record.done?'已登记':'待做'}</span></summary>
 <div class="inside"><div class="reason">${esc(t.why)}</div><p>${esc(t.how)}</p><div class="expected"><b>验收件</b>${esc(t.proof)}</div>
 <p class="sub">${esc(t.law)}　${t.links.map(k=>anchor(sources[k][1],sources[k][0])).join('　')}</p>
 <p class="printProof">证据索引　${esc(record.proof||"未登记")}</p><div class="record"><label>责任人<input data-entry="owner" maxlength="80" placeholder="${esc(t.owner)}" value="${esc(record.owner)}"></label><label>证据索引<input data-entry="proof" maxlength="300" placeholder="如评估报告编号、复测日期" value="${esc(record.proof)}"></label><label class="check"><input type="checkbox" data-entry="done" ${record.done?'checked':''}>已登记</label></div></div></details>`;
}
function resources(){
 modal('开源项目与法律依据',`<p>2026-12-12 核对　·　外部资料点击后联网打开。</p>${repos.map(([name,area,lic,state,desc])=>`<article><b>${area}　${anchor('https://github.com/'+name,name)}</b><small>${state}　 /　${lic}</small><p>${desc}</p></article>`).join('')}<h3>法源与实务指南</h3><p>以 GDPR 初筛为主，加入法国、德国的部分规则与中国出境提示。认证按 GDPR 第 42 条属自愿机制，特定行业、采购及产品准入另查。</p>${Object.values(references).map(([name,url])=>anchor(url,name)).join('　')}<p class="sub">${attribution} ${anchor('https://creativecommons.org/licenses/by/4.0/','许可文本')}</p><details><summary>第三方许可原文</summary><pre>${esc(licenses)}</pre></details>`);
}
