'use strict';
function languagePanel(){
 const config=s.languages||draftLanguages(),p=languagePlan(s);
 return `<section class="locale" id="language">
 <div class="between"><div><h2>这份文件给谁看？</h2><p>中文底稿留给团队。对外版本按销售地区和读者选择。</p></div>${btn('ling-all','下载 42 份外文空白稿','border')}</div>
 <div class="lang-grid">
 <div><div class="lang-pair"><label>销售地区<select id="ling-market">${optionsHtml(destinations,config.market)}</select></label>
 <label>主要读者<select id="ling-audience">${optionsHtml(readership,config.audience)}</select></label></div>
 <fieldset><legend>广告、网站、报价、合同或服务实际使用哪些语言？</legend>
 <div class="tongues">${Object.entries(tongues).map(([k,v])=>`<label><input type="checkbox" data-tongue="${k}" ${config.channels.includes(k)?'checked':''}>${v}</label>`).join('')}</div>
 ${config.channels.includes('other')?`<input id="ling-other" aria-label="其他语言名称" maxlength="40" placeholder="例如加泰罗尼亚语" value="${esc(config.other)}">`:''}
 </fieldset><div class="quick-langs">${btn('ling-open-B01','隐私政策 →','link')}${btn('ling-open-B02','用户协议 →','link')}${btn('ling-open-B03','询盘告知 →','link')}</div>
 <div class="quick-download">${btn('ling-core','生成隐私政策、用户协议和询盘告知','primary')}<small>使用已填外文生成。未填项保留标记，不改变当前选单。</small></div>
 </div>
 <div class="lang-advice"><div class="kicker">${esc(p.region)}　/　建议准备</div><h3>${esc(p.summary)}</h3>
 <p>${esc(p.notes[0])}</p><p>${esc(p.notes[1])}</p>
 <p>${esc(p.notes[2])}</p>${p.notes.slice(3).map(x=>'<p class="lang-alert">'+esc(x)+'</p>').join('')}
 <details><summary>依据与适用条件</summary><p>语言建议需结合受众、交易和当地强制要求。按国家建议的起始语种不代表法律要求翻译所有文件。</p>${p.refs.map(k=>anchor(languageSources[k][1],languageSources[k][0])).join('<br>')}</details></div>
 </div></section>`;
}
function languageTabs(t){
 const p=languagePlan(s),current=desk.lang||'source';
 return `<div class="lang-tabs">${btn('ling-set-source','中文底稿',current==='source'?'primary':'border')}${p.targets.map(k=>btn('ling-set-'+k,esc(p.label(k))+(editionFor(t,s,k)?'稿':' · 待核'),current===k?'primary':'border')).join('')}${btn('ling-settings','调整市场与语言','link')}</div>
 <p class="edition-note">${esc(p.region)}　·　${esc(documentPurpose(t))}${p.us&&current==='source'?' 中文仅供参考，美国版本限 B01–B03 英语和西班牙语。':''}</p>`;
}
function languageTray(){
 const p=languagePlan(s);
 const n=s.materials.picked.reduce((acc,id)=>acc+p.targets.filter(k=>editionFor(templateById(id),s,k)).length,0);
 const pending=s.materials.picked.length*p.targets.length-n;
 return `<div class="between ling-tray"><div><b>外文包　${esc(p.summary)}</b><p>${n} 份可生成，${pending} 项需另行处理。包内附中文交付清单。</p></div><div>${btn('ling-settings','改语言','link')}${btn('ling-batch','生成所选外文包','primary')}</div></div>`;
}
function foreignPreview(t,pick){
 const k=desk.lang,p=languagePlan(s),ed=editionFor(t,s,k);
 const top=`<div class="between"><h2>${t.name}</h2>${btn('mat-toggle',pick?'移出已选':'＋ 加入已选','border')}</div>${languageTabs(t)}`;
 if(!ed)return top+`<div class="lang-fallback"><h3>${esc(p.label(k))} · ${p.market==='unknown'?'请先确认销售地区':'需要单独核对'}</h3>
 <p>${k==='zh'&&!p.us?'请查看中文底稿，按当地法律复核。':'本地区和语种组合未内置这份对外稿。可下载含源文和逐段译文栏的内部核对单。'} 不会自动换成其他国家的文件。</p>
 ${t.id.startsWith('E')?anchor(references.clauses[1],'查阅欧委会正式版本'):''}
 ${btn('ling-sheet','下载翻译核对单','border')}</div>`;
 const vals=s.languages?.values||{};
 const rows=[...ed.slots].map(([field,label])=>{
  const key=localKey(ed.code,t,field),row=vals[key],base=translationBase(t,s,field);
  const old=row&&!sameContext(row,t,s,field);
  return `<div class="translation-row"><div><b>${esc(field)}</b><p>${esc(base||'中文未填，可直接填写外文')}</p></div>
   <label>${esc(label)}<textarea lang="${ed.standard}" rows="2" maxlength="800" data-local="${esc(key)}" data-field="${esc(field)}" placeholder="填写${esc(p.label(k))}版本">${esc(old?'':row?.text||'')}</textarea></label>
   ${old?`<small class="old-text">市场、受众或底稿已改，请重译。旧译仅供核对　${esc(row.text)}</small>`:''}</div>`;
 }).join('');
 return top+`<div class="between local-title"><h3 lang="${ed.standard}">${ed.name}</h3>${btn('ling-doc','下载'+esc(p.label(k))+' Word','primary')}</div>
 <p>${p.us?'美国底本。先核州法覆盖和业务实际。':'欧洲底本。按当地受众和强制规则复核。'}网站条款和隐私告知请分开。自填的中文不会自动混入译稿。</p>
 <div class="between">${btn('ling-copy','复制外文全文','link')}${btn('ling-sheet','下载翻译核对单','link')}${btn('ling-empty','空白外文版','link')}</div>
 ${policyEditor(t,ed)}
 <details class="fill"><summary>核译项目事实　<span id="missing"></span></summary>
 <p>左侧是中文底稿参考，右侧直接写给读者。名称、链接也请逐项确认。相同市场、受众和语种的共用值会复用。原字段改动后，未经更新的译文从导出中排除。</p>${rows}</details>
 <div class="sheet-preview"><small>外文工作稿　/　${esc(p.label(k))}　/　${ed.standard}</small><div id="mat-body" lang="${ed.standard}"></div></div>`;
}
function paintLocalBody(t){
 const ed=editionFor(t,s,desk.lang);
 if(!ed)return;
 const doc=renderEdition(t,ed,s);
 $('missing').textContent=doc.missing.length+' 项待补'+(doc.stale.length?'，含 '+doc.stale.length+' 项待重译':'，请复核');
 $('mat-body').innerHTML=doc.lines.map(([h,p])=>'<h3>'+esc(h)+'</h3><p>'+esc(p).replace(/【[^】]+】/g,v=>'<mark>'+v+'</mark>')+'</p>').join('')+policyTableHtml(doc.grid);
}
function selectLanguage(k){
 desk.policyOpen=document.querySelector('.policy-editor')?.open??desk.policyOpen;
 desk.lang=k;const y=$('mat-list').scrollTop;paintCatalog();$('mat-list').scrollTop=y;
 $('preview').scrollIntoView({block:'start'});
}
function languageAction(a){
 if(!a.startsWith('ling-'))return false;
 const t=templateById(desk.current),p=languagePlan(s),lang=desk.lang;
 const docMime='application/vnd.openxmlformats-officedocument.wordprocessingml.document';
 if(a==='ling-settings'){$('language').scrollIntoView();return true}
 if(a.startsWith('ling-open-')){
  desk.current=a.slice(-3);desk.q='';desk.group='all';$('mat-group').value='all';$('mat-search').value='';
  selectLanguage(p.targets.find(k=>editionFor(templateById(desk.current),s,k))||p.targets[0]||'source');return true;
 }
 if(a.startsWith('ling-set-')){selectLanguage(a.slice(9));return true}
 if(a==='ling-all'){download(starterPack(),'42份外文空白稿.zip','application/zip',true);return true}
 if(a==='ling-batch'||a==='ling-core'){
  const list=a==='ling-core'?['B01','B02','B03']:s.materials.picked;
  if(!list.length){hint('先在清单中勾选文件。');return true}
  if(!p.targets.length||p.market==='unknown'){hint('先选销售地区和实际对客语言。');$('language').scrollIntoView();return true}
  const pack=marketPack(list.map(templateById),s);
  if(!pack.count){hint('所选组合没有内置外文稿。请预览相应语种，下载翻译核对单。');return true}
  download(pack.data,'外文工作稿-'+pack.count+'份.zip','application/zip',true);hint('已生成 '+pack.count+' 份外文稿，另有 '+pack.open+' 项见中文交付清单。');return true;
 }
 if(a==='ling-sheet'){
  const sheet=translationSheet(t,s,lang);
  download(wordDoc(sheet,s),t.id+'-'+lang+'-内部翻译核对单.docx',docMime);
  hint('核对单含内部资料。交译前请脱敏。');return true;
 }
 const ed=editionFor(t,s,lang);if(!ed)return true;
 const blank=a==='ling-empty',doc=renderEdition(t,ed,blank?null:s);
 if(a==='ling-copy'){
  const value=externalText(doc);
  const manual=()=>{modal('全选后复制',`<textarea rows="16" id="copy-text" readonly>${esc(value)}</textarea>`);$('copy-text').select()};
  if(!navigator.clipboard)manual();else navigator.clipboard.writeText(value).then(()=>hint('已复制外文草稿。'),manual);
 }else{
  download(wordDoc(doc,blank?null:s),localFile(t,ed.code),docMime,true);
  hint('已生成草稿。'+(doc.missing.length?doc.missing.length+' 项尚待填写。':'请核对内容与用户界面。'));
 }
 return true;
}
function redrawLanguages(){
 const y=window.scrollY;
 desk.lang='source';desk.riskOpen=$('risk-help').open;renderMaterials();window.scrollTo(0,y);
}
document.addEventListener('change',e=>{
 const el=e.target;
 if(!['ling-market','ling-audience'].includes(el.id)&&!el.dataset.tongue)return;
 const cfg=s.languages??=draftLanguages();
 if(el.id==='ling-market')cfg.market=el.value;
 if(el.id==='ling-audience')cfg.audience=el.value;
 if(el.dataset.tongue)cfg.channels=[...document.querySelectorAll('[data-tongue]:checked')].map(x=>x.dataset.tongue);
 dirty=true;invalidate(s,'material');redrawLanguages();
});
document.addEventListener('input',e=>{
 const el=e.target,key=el.dataset.local;
 if(el.id==='ling-other'){
  const cfg=s.languages??=draftLanguages();cfg.other=el.value;dirty=true;invalidate(s,'material');
  document.querySelector('.lang-advice h3').textContent=languagePlan(s).summary;
  $('lang-tray').innerHTML=languageTray();
  if(desk.current)paintCatalog();
  return;
 }
 if(!key)return;
 const cfg=s.languages??=draftLanguages(),t=templateById(desk.current);
 if(el.value.trim())cfg.values[key]={source:translationBase(t,s,el.dataset.field),text:el.value,market:languagePlan(s).market,audience:cfg.audience};
 else delete cfg.values[key];
 el.closest('.translation-row').querySelector('.old-text')?.remove();
 dirty=true;invalidate(s,'material');paintLocalBody(t);
});
