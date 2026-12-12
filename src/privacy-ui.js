'use strict';
function referenceReader(t,ed){
 if(!['B01','B03'].includes(t.id))return '';
 const us=policyBranch(ed)==='us';
 const keys=us?['glUS','regUS','auto','base','glEU','cnilForm','cnilShop','regEU']:['glEU','cnilForm','cnilShop','regEU','auto','base','glUS','regUS'];
 return `<div class="purpose-picks">${t.id==='B01'?btn('mat-go-B03','对照收集时短告知 →','link'):btn('mat-go-B01','查看完整隐私政策 →','link')}${btn('policy-pack','下载空白稿 · 7 份政策和 7 份短告知','border')}</div>
 <details class="policy-sources"><summary>对照公开范本与法规 · 8 项</summary>
 <p>${policyCredit} 点击链接联网查看原件。</p>
 ${keys.map(k=>{const [name,url,lic,note]=policyRefs[k];return `<div class="source-entry">${anchor(url,name)} <small>${lic}</small><p>${note}</p></div>`}).join('')}</details>`;
}
function policyEditor(t,ed){
 const refs=referenceReader(t,ed);
 if(t.id!=='B01')return refs;
 const branch=policyBranch(ed),active=extraRows(s,branch),us=branch==='us';
 const fields=policyColumns[branch],headers=policyLabels[ed?.code||'zh'].slice(1);
 const rows=active.map(id=>{
  const cells=fields.map((col,i)=>{
   const k=purposeKey(branch,id,col),base=translationBase(t,s,k);
   if(!ed)return `<label>${col}<textarea maxlength="800" rows="2" data-fill="${keyFor(t.id,k)}" placeholder="${i?'填写本用途的实际情况':'具体用来做什么'}">${esc(base)}</textarea></label>`;
   const key=localKey(ed.code,t,k),row=s.languages?.values[key];
   const old=row&&!sameContext(row,t,s,k);
   return `<label class="translation-row">${col} · ${headers[i]}${base?'<small>中文参考　'+esc(base)+'</small>':''}
    <textarea lang="${ed.standard}" maxlength="800" rows="2" data-local="${key}" data-field="${k}">${esc(old?'':row?.text||'')}</textarea>
    ${old?'<small class="old-text">待重译，旧译　'+esc(row.text)+'</small>':''}</label>`;
  });
  return `<fieldset><legend>${purposeNames[id][0]}</legend><div class="purpose-fields">${cells.join('')}</div></fieldset>`;
 });
 return refs+`<details class="policy-editor" ${desk.policyOpen?'open':''}><summary>按用途补充明细表 · 已有 ${1+active.length} 行</summary>
 <p>第一行来自下方「${ed?'核译项目事实':'补全这份材料'}」。点选其他实际用途，每个用途单独填一行。再次点击可从导出中隐藏，已填内容仍保存在项目文件。</p>
 <p>${us?'美国版按过去十二个月的实践填写。区分商业目的披露与出售或共享，按适用的法定分类逐项说明。':'本表可汇总已分别核查的处理目的。新增一行不会自动评估合法依据，新的目的和传输仍需另建底稿。'}</p>
 <div class="purpose-picks">${Object.entries(purposeNames).map(([id,[label]])=>`<button data-act="policy-${id}" aria-pressed="${active.includes(id)}" class="${active.includes(id)?'primary':'border'}">${active.includes(id)?'✓ ':'＋ '}${label}</button>`).join('')}</div>
 ${rows.join('')}</details>`;
}
function policyAction(a){
 if(!a.startsWith('policy-'))return false;
 if(a==='policy-pack'){download(privacyPack(),'DataPass-Privacy.zip','application/zip',true);return true}
 const id=a.slice(7);
 if(!has(purposeNames,id)||desk.current!=='B01')return true;
 const ed=desk.lang&&desk.lang!=='source'?editionFor(templateById('B01'),s,desk.lang):null;
 const branch=policyBranch(ed);
 s.policyRows??={eu:[],us:[]};
 const arr=s.policyRows[branch];
 s.policyRows[branch]=arr.includes(id)?arr.filter(x=>x!==id):arr.concat(id);
 desk.policyOpen=true;dirty=true;invalidate(s,'material');
 const y=$('mat-list').scrollTop;
 paintCatalog();$('mat-list').scrollTop=y;
 document.querySelector('[data-act="policy-'+id+'"]')?.focus({preventScroll:true});
 return true;
}
function policyTableHtml(grid){
 if(!grid)return '';
 const markup=v=>esc(v).replace(/【[^】]+】/g,m=>'<mark>'+m+'</mark>');
 return `<h3>${esc(grid.heading)}</h3><div class="policy-scroll" tabindex="0"><table><thead><tr>${grid.columns.map(v=>'<th scope="col">'+esc(v)+'</th>').join('')}</tr></thead>
 <tbody>${grid.rows.map(row=>'<tr>'+row.map(v=>'<td>'+markup(v)+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`;
}
