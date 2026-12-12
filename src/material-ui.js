'use strict';
let desk={};
function materialSummary(){
 const r=recommend(s),c=r.cross;
 return block('材料选择与待核路径',`<p>${r.dpa}</p><p>${r.dpia}</p><p>${c.moduleName}。${c.reason}</p><p>${c.tia}</p><p>${esc(languagePlan(s).region)} · 候选语言　${esc(languagePlan(s).summary)}</p><p class="sub">已选 ${s.materials.picked.length} 份草稿，需另核适用性。可从「生成 Word 材料」修改。</p>`);
}
function openDesk(){
 if(view==='materials')return;
 desk={back:view,y:window.scrollY,group:'all',q:'',current:'B01'};
 if(view==='home'&&!dirty&&!s.studio&&!s.materials&&!s.name&&s.origin.startsWith('预设示例'))s=blank('custom');
 s.materials??=materialDraft();
 view='materials';render(true);
}
function renderMaterials(){
 const r=recommend(s),a=s.materials.answers;
 const q=(k,label,opts,v)=>`<label>${label}<select data-decision="${k}">${optionsHtml(opts,v)}</select></label>`;
 const basic=(k,label)=>q(k,label,options[k],s[k]);
 const extra=k=>q(k,choices[k][0],choices[k][1],a[k]);
 $('app').innerHTML=`<div class="desk">
 <div class="between heading"><div><div class="kicker">文件起草　/　${esc(s.name||scenes[s.scene][0])}</div><h1>合规模板库</h1></div>${btn('mat-back','← 返回'+(desk.back==='home'?'首页':'项目'),'border')}</div>
 ${languagePanel()}
 <section class="advisor">
 <div class="between"><div><h2>先判断需要哪些材料</h2><p>以下按 GDPR 适用的情形筛查。一条路径填一次，选择会同步到底稿。</p><a class="catalog-link" href="#catalog">直接选模板或下载空白包 ↓</a></div>${btn('mat-recommend','一键选推荐 · '+r.ids.length+' 份','primary')}</div>
 <div class="pair"><div>${basic('role','本企业在本次处理中做什么？')}${basic('vendor','委托了云服务或客服等供应商吗？')}<p><b>DPA　</b>${r.dpa}</p></div>
 <div>${extra('risk')}<details id="risk-help" ${desk.riskOpen?'open':''}><summary>拿不准？先核对三类典型情况</summary>${['scoring','publicArea','special',...(s.special==='yes'?['scale']:[])].map(k=>basic(k,questions[k])).join('')}<p>例如依据画像决定能否获贷。规模结合人数、资料量、持续时间和地域判断。三项之外仍需查当地清单。</p></details><p><b>DPIA　</b>${r.dpia}</p>${btn('mat-go-D01','查看筛查表 →','link')}</div></div>
 <details class="route-help"><summary>不清楚什么是出口方、进口方或充分性决定？</summary><p>这里看谁向另一家机构开放个人数据。比如德国商家允许区外客服公司查看工单，德国商家是出口方，客服公司是进口方。自己决定用途的一方通常是控制者，只按指示提供服务的一方通常是处理者。要看实际分工。</p><p>充分性决定由欧委会作出。打开下方清单，查接收地、行业和接收者是否属于覆盖范围。证据不足时选「待核实」，先用 E01、E02 调查。</p></details>
 <div class="decision-grid">${basic('route','数据怎样到达接收方？')}${r.cross.ask.map(extra).join('')}</div>
 <div class="verdict"><b>SCC　${r.cross.moduleName}</b><p>${r.cross.reason}</p><p><b>TIA　</b>${r.cross.tia}</p>
 <small>${['flow','adequacy','clauses','qa','tia'].map(k=>anchor(references[k][1],references[k][0])).join('　')}</small></div>
 <p class="sub">推荐随底稿变化，用于准备材料，不代表全部必须签署。2021/915 用于委托处理，2021/914 用于符合条件的跨境传输。${btn('mat-intake','继续填写项目底稿 →','link')}</p>
 </section>
 <section class="shop" id="catalog">
 <div class="between"><h2>选一套，或逐份挑选</h2><div>${btn('mat-recommend','一键选推荐 · '+r.ids.length+' 份','link')}${btn('mat-blank','全部空白 Word · 50 份','border')}</div></div>
 <p>点击套装或推荐会替换已选清单，已填文字保留。也可以按分类勾选。</p><div class="pack-buttons">${Object.entries(packs).map(([k,v])=>btn('mat-pack-'+k,v[0],'border')).join('')}</div>
 <div class="search-row"><input id="mat-search" type="search" autocomplete="off" aria-label="搜索模板" placeholder="搜隐私协议、用户政策、分标、DPIA、DPA、SCC、TIA…" value="${esc(desk.q)}"><select id="mat-group" aria-label="模板分类">${optionsHtml({all:'全部分类',picked:'只看已选',suggest:'只看推荐',...groups},desk.group)}</select></div>
 <div class="between tray"><b id="mat-count"></b><div>${btn('mat-clear','清空选择','link')}${btn('mat-export','生成所选中文包','primary')}</div></div>
 <div id="lang-tray">${languageTray()}</div>
 <div class="binder"><div id="mat-list"></div><div id="preview"></div></div>
 </section></div>`;
 paintCatalog();
}
function visibleForms(){
 const q=desk.q.trim().toLowerCase().replace(/^acc$/,'scc').replace(/^隐私协议$/,'隐私政策').replace(/^用户政策$/,'用户协议').replace(/^dpi$/,'dpia');
 const suggested=recommend(s).ids;
 return library.filter(t=>(desk.group==='all'||desk.group===t.group||(desk.group==='suggest'&&suggested.includes(t.id))||(desk.group==='picked'&&s.materials.picked.includes(t.id)))&&
 [t.id,t.name,t.when,t.how,t.law,groups[t.group]].join(' ').toLowerCase().includes(q));
}
function paintCatalog(){
 const list=visibleForms(),ids=s.materials.picked,r=recommend(s);
 if(!list.some(t=>t.id===desk.current))desk.current=list[0]?.id;
 $('lang-tray').innerHTML=languageTray();
 $('mat-count').textContent='找到 '+list.length+' 份　·　已选 '+ids.length+' 份';
 $('mat-list').innerHTML=(/^acc$/i.test(desk.q.trim())?'<p>按 SCC 标准合同条款查找，请核对缩写。</p>':'')+list.map(t=>`<div class="mat-row ${desk.current===t.id?'active':''}"><input aria-label="选择${t.name}" type="checkbox" data-pick="${t.id}" ${ids.includes(t.id)?'checked':''}><button data-act="mat-open-${t.id}"><small>${t.id}　${groups[t.group]}${r.ids.includes(t.id)?'　· 推荐':''}</small>${t.name}</button></div>`).join('')+(list.length?'':'<p>没有匹配项。试试其他分类或关键词。</p>'+btn('mat-reset','显示全部','border'));
 $('preview').innerHTML=desk.current?formPreview(templateById(desk.current)):'';
 if(desk.current)paintBody();
}
function formPreview(t){
 const vars=materialValues(s),vals=s.materials.values,keys=fieldsIn(t).filter(k=>!autoNames.includes(k));
 const pick=s.materials.picked.includes(t.id);
 if(desk.lang&&desk.lang!=='source')return foreignPreview(t,pick);
 return `<div class="between"><h2>${t.name}</h2>${btn('mat-single','下载中文 Word','primary')}</div>
 ${languageTabs(t)}
 <p><b>什么时候用　</b>${t.when}</p><p><b>怎么写　</b>${t.how}</p>
 <p class="mat-links">${t.law}　${t.links.map(k=>anchor(references[k][1],references[k][0])).join('　')}</p>
 ${mismatch(t)?'<p class="conflict">本份与当前路径尚未匹配，仅作参考。请先回到上方确认适用条件。</p>':''}
 <div class="between">${btn('mat-toggle',pick?'移出已选':'＋ 加入已选','border')}${btn('mat-copy','复制全文','link')}${btn('mat-empty','单份空白版','link')}</div>
 ${policyEditor(t,null)}
 <details class="fill"><summary>补全这份材料　<span id="missing"></span></summary>
 <p>标有「共用」的内容用于本项目多份材料，其余仅改本份。灰字来自底稿，补填优先。清空补填可恢复底稿值。传输判断请在上方修改。</p>
 <div class="fill-grid">${keys.map(k=>{const id=keyFor(t.id,k);return `<label>${esc(k)}${sharedNames.includes(k)?' <small>共用</small>':''}<textarea rows="2" maxlength="800" data-fill="${esc(id)}" placeholder="${esc(vars[k]||'待补')}">${esc(vals[id]||'')}</textarea></label>`}).join('')}</div>
 </details>
 <div class="sheet-preview"><small>正文预览　/　内部草稿</small><p class="sub">请核实预设内容，删除内部说明。避免填写真实用户数据、密钥或与对外告知无关的内部细节。</p><div id="mat-body"></div></div>`;
}
function paintBody(){
 if(desk.lang&&desk.lang!=='source'){paintLocalBody(templateById(desk.current));return}
 const {lines,missing,grid}=compose(templateById(desk.current),s);
 $('missing').textContent=missing.length?'还有 '+missing.length+' 项待补':'请复核全文';
 $('mat-body').innerHTML=lines.map(([h,p])=>'<h3>'+esc(h)+'</h3><p>'+esc(p).replace(/【[^】]+】/g,v=>'<mark>'+v+'</mark>')+'</p>').join('')+policyTableHtml(grid);
}
function mismatch(t){
 return /^E(0[3-9]|1[01])$/.test(t.id)&&!transferPlan(s).ids.includes(t.id);
}
function selectGroup(ids,group){
 s.materials.picked=[...new Set(ids)];dirty=true;
 desk.riskOpen=$('risk-help').open;desk.group=group;desk.q='';desk.current=ids[0]||'B01';
 renderMaterials();$('catalog').scrollIntoView();
}
function swapPick(id){
 const picked=s.materials.picked;
 s.materials.picked=picked.includes(id)?picked.filter(x=>x!==id):[...picked,id];
 dirty=true;
 const y=$('mat-list').scrollTop,opened=document.querySelector('.fill')?.open,old=desk.current;
 paintCatalog();$('mat-list').scrollTop=y;
 if(old===desk.current&&opened)document.querySelector('.fill').open=true;
}
function exportForms(list,blank,batch){
 if(!list.length){hint('先勾选材料，或选择上方的一套。');return}
 if(!blank&&list.some(mismatch)&&!confirm('所选 SCC 或 TIA 材料中有与当前路径尚未匹配的项目。仅作参考，继续生成草稿？'))return;
 const project=blank?null:s;
 const data=batch?wordPack(list,project):wordDoc(list[0],project);
 download(data,batch?(blank?'空白模板':'项目草稿')+'-'+list.length+'份.zip':docLabel(list[0])+'.docx',batch?'application/zip':'application/vnd.openxmlformats-officedocument.wordprocessingml.document',blank);
 hint('已请求下载。黄色方括号需补全，项目修改请另存 JSON。');
}
function materialAction(a){
 if(a==='materials'){openDesk();return true}
 if(!a.startsWith('mat-'))return false;
 const t=templateById(desk.current);
 if(a.startsWith('mat-pack-'))selectGroup(packs[a.slice(9)][1].split(' '),'picked');
 else if(a.startsWith('mat-open-')||a.startsWith('mat-go-')){
  const y=$('mat-list').scrollTop;
  if(a.startsWith('mat-go-')){desk.q='';desk.group='all';$('mat-search').value='';$('mat-group').value='all'}
  desk.current=a.slice(-3);paintCatalog();$('mat-list').scrollTop=y;$('preview').scrollIntoView({block:'start'});
 }else switch(a){
  case 'mat-back':view=desk.back;render();window.scrollTo(0,desk.y);break;
  case 'mat-intake':jump(s.guide.screen==='guide'?s.guide.step:0);break;
  case 'mat-recommend':selectGroup(recommend(s).ids,'picked');break;
  case 'mat-reset':desk.q='';desk.group='all';renderMaterials();break;
  case 'mat-clear':selectGroup([],'all');break;
  case 'mat-toggle':swapPick(t.id);break;
  case 'mat-blank':exportForms(library,true,true);break;
  case 'mat-export':exportForms(s.materials.picked.map(templateById),false,true);break;
  case 'mat-single':case 'mat-empty':exportForms([t],a==='mat-empty',false);break;
  case 'mat-copy':{
   const str=docText(t,s);
   const manual=()=>{modal('全选后复制',`<textarea rows="16" id="copy-text" readonly>${esc(str)}</textarea>`);$('copy-text').select()};
   if(!navigator.clipboard)manual();else navigator.clipboard.writeText(str).then(()=>hint('已复制草稿全文。'),manual);break;
  }
 }
 return true;
}
document.addEventListener('input',e=>{
 const el=e.target;
 if(el.id==='mat-search'){desk.q=el.value;if(desk.q&&desk.group==='picked'){desk.group='all';$('mat-group').value='all'}paintCatalog()}
 if(el.dataset.fill){
  const key=el.dataset.fill;
  if(el.value.trim())s.materials.values[key]=el.value;else delete s.materials.values[key];
  dirty=true;invalidate(s,'material');paintBody();
 }
});
document.addEventListener('change',e=>{
 const el=e.target,k=el.dataset.decision;
 if(el.id==='mat-group'){desk.group=el.value;paintCatalog()}
 if(el.dataset.pick)swapPick(el.dataset.pick);
 if(k){
  const a=s.materials.answers;
  if(has(choices,k))a[k]=el.value;else s[k]=el.value;
  desk.riskOpen=$('risk-help').open;
  if(k==='special'&&el.value!=='yes')s.scale=s.core='u';
  if(k!=='risk'){
   const order=['route','exporter','adequate','tool','importer','outRole','inRole','principal','returned','auth'];
   if(order.includes(k))for(const next of order.slice(order.indexOf(k)+1))a[next]='u';
  }
  changed();renderMaterials();if(s.materials.picked.length)hint('条件已更新，原选单保留。可点「一键选推荐」重选。');
 }
});
