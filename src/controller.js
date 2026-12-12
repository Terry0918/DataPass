'use strict';
let savedView=null;
const go=n=>{view='classic';s.guide.screen=n===3?'report':'classic';s.guide.step=n===3?7:n;page=n;filter='all';mode='all';render(true)};
function download(data,name,type,anonymous=false){
 const url=URL.createObjectURL(new Blob([data],{type:type+';charset=utf-8'}));
 const a=document.createElement('a');a.download='DataPass-'+(anonymous?'Draft':title(s)).replace(/[^\p{L}\p{N} _-]/gu,'_').slice(0,45)+'-'+name;a.href=url;
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
}
function changed(kind){
 dirty=true;
 const records=Object.values(s.checks);
 const wasReviewed=s.guide.decision!=='pending'||records.some(x=>x.done)||Object.values(s.guide.answers).some(filled);
 invalidate(s,kind);
 if(wasReviewed){
  for(const x of records)x.done=false;
  hint('输入已变更。证据索引保留，完成状态已重置，请重新复核。');
 }
}
const replaceOK=()=>!dirty||confirm('当前修改没有另存。继续将替换当前项目，是否继续？');
function setFields(rows,origin,signals={dynamic:[],tags:[]}){
 if(s.fields.length&&!confirm('替换当前字段清单？已有的分类调整也会被替换。'))return;
 s.fields=rows;s.origin=origin;Object.assign(s,signals);changed('fields');filter='all';render();
}
function fieldDialog(action){
 modal(action==='paste'?'添加字段':'替换为自己的字段',`<p>一行一个字段名，也可用逗号分隔。不要粘贴用户资料。</p><textarea id="names" rows="6" placeholder="姓名，工作邮箱，订单号"></textarea><p>${btn(action==='paste'?'merge':'overwrite','确认','primary')}</p>`);
}
function save(){
 const payload=JSON.stringify({...s,studioOpen:view==='lab',checks:Object.fromEntries(assess(s).filter(t=>s.checks[t.id]).map(t=>[t.id,s.checks[t.id]]))},null,2);
 if(new Blob([payload]).size>4*1024*1024)throw Error('超过项目文件容量，请缩短长段说明。');
 restore(payload);download(payload,'项目.json','application/json');dirty=false;hint('已请求下载项目文件，关闭前请确认文件已保存。');
}
function demo(){
 s=blank();Object.assign(s,{name:'德国经销商询价 · 模拟',market:'de',role:'c',scope:'target',route:'direct',track:'yes',vendor:'yes',origin:'虚构演练 · 含广告归因，答案均为假设',from:'外贸网站',to:'中国供应商自营销售团队',fields:parseNames('name,email,phone,company,country,product_type,quantity,message,attribution_consent,device_id','manual'),publicArea:'no',scoring:'no',monitor:'no',special:'no',gov:'no'});
 s.guide.answers['00A-目标']={state:'recorded',note:'模拟企业面向德国采购联系人报价。首期仅回复主动询盘。',evidence:'演示需求单 A01（虚构）',review:'后续营销用途需另外核对。'};
 s.guide.answers['05D-拒绝']={state:'todo',note:'准备测试拒绝归因后能否继续提交。',evidence:'',review:''};
 dirty=true;go(3);
}
function act(a){
 if(policyAction(a)||languageAction(a)||materialAction(a))return;
 if(navigate(a))return;
 if(a.startsWith('step-')){go(Number(a.slice(5)));return}
 if(a.startsWith('scene-')){
  const k=a.slice(6);if(s.scene===k)return;
  if(!replaceOK())return;
  const {market,name,country,role}=s;s=Object.assign(blank(k),{market,name,country,role});dirty=true;render();return;
 }
 if(a.startsWith('remove-')){s.fields.splice(Number(a.slice(7)),1);changed('fields');refreshFields();return}
 switch(a){
 case 'next': go(page+1);break;
 case 'prev': go(page-1);break;
 case 'demo':if(replaceOK())demo();break;
 case 'new':if((!sandbox||!sandbox.dirty||confirm('新建会离开练习并替换未保存的原项目。继续？'))&&replaceOK()){s=blank();dirty=false;view='home';render(true)}break;
 case 'resources':resources();break;
 case 'close':$('dialog').close();break;
 case 'load':$('projectfile').click();break;
 case 'save':save();break;
 case 'import':$('datafile').click();break;
 case 'paste':case 'replace':fieldDialog(a);break;
 case 'merge':case 'overwrite':{
  const f=parseNames($('names').value,'manual');
  if(a==='merge'){
   const all=s.fields.concat(f.filter(n=>!s.fields.some(x=>x.label===n.label)));
   if(all.length>250)throw Error('最多支持 250 个字段');
   s.fields=all;s.dynamic=s.dynamic.filter(n=>!all.some(f=>f.label===n));s.origin='手动补充 · '+s.origin.replace(/^手动补充 · /,'').slice(0,270);changed('fields');filter='all';render();
  }else setFields(f,'手动录入');
  $('dialog').close();break;
 }
 case 'brief':download(brief(s),'初筛报告.md','text/markdown');break;
 case 'kit':case 'fields':case 'tasks':case 'ropa':download(csv(s,a),({kit:'执行底稿',fields:'字段表',tasks:'行动清单',ropa:'处理活动记录草稿'})[a]+'.csv','text/csv');break;
 case 'print':window.print();break;
 }
}
document.addEventListener('click',e=>{
 const button=e.target.closest('button[data-act]');if(!button)return;
 try{dispatch(button.dataset.act)}catch(err){if($('dialog').open)alert(err.message);else hint(err.message)}
});
document.addEventListener('input',e=>{
 const el=e.target,k=el.dataset.key;
 if(k&&el.tagName==='INPUT'&&el.type!=='radio'){s[k]=el.value;changed()}
 if(!el.dataset.entry)return;
 const root=el.closest('.task'),id=root.dataset.task;
 const item=s.checks[id]??={owner:'',proof:'',done:false};
 const kind=el.dataset.entry;
 if(kind==='done'){
  if(el.checked&&!item.proof.trim()){el.checked=false;hint('请先填写可回查的证据索引。');root.querySelector('[data-entry="proof"]').focus();return}
  item.done=el.checked;
 }else{
  item[kind]=el.value;item.done=false;root.querySelector('[data-entry="done"]').checked=false;
 }
 dirty=true;
 const tasks=assess(s);
 root.querySelector('.responsible').textContent=item.owner||tasks.find(x=>x.id===id).owner;
 root.querySelector('.badge').textContent=item.done?'已登记':'待做';
 $('done').textContent=tasks.filter(t=>s.checks[t.id]?.done).length+' / '+tasks.length+' 项已登记';
 if(mode==='pending'&&item.done)render();
});
document.addEventListener('change',async e=>{
 const el=e.target,k=el.dataset.key;
 if(k&&(el.type==='radio'||el.tagName==='SELECT')){
  s[k]=el.value;changed();
  if(k==='market'){if(!['other','outside'].includes(s.market))s.country='';render()}
  if(k==='route'&&s.materials)for(const field of Object.keys(choices))if(field!=='risk')s.materials.answers[field]='u';
  if(k==='route'&&$('pathhint'))$('pathhint').textContent=routes[s.route];
  if(k==='special'){$('sensitivity').hidden=s.special==='no';if(s.special==='no')s.core=s.scale='u'}
 }
 if(el.dataset.index!==undefined){s.fields[Number(el.dataset.index)].kind=el.value;changed('fields');refreshFields()}
 if(el.id==='filter'){filter=el.value;refreshFields()}
 if(el.id==='mode'){mode=el.value;render()}
 if(el.type!=='file')return;
 const file=el.files[0];el.value='';if(!file)return;
 try{
  if(el.id==='projectfile'){
   if(file.size>4*1024*1024)throw Error('项目文件超过 4 MB');
   const b=restore(await file.text());
   if((!practiceMode||!sandbox?.dirty||confirm('打开文件将替换未保存的原项目，是否继续？'))&&replaceOK())resume(b);
   return;
  }
  const html=/\.html?$/i.test(file.name);
  if(!html&&!/\.(csv|tsv)$/i.test(file.name))throw Error('请选择 UTF-8 编码的 CSV、TSV 或 HTML');
  if(html&&file.size>5*1024*1024)throw Error('HTML 超过 5 MB，请使用精简的表头');
  const bytes=await file.slice(0,html?file.size:65536).arrayBuffer();
  const arr=new Uint8Array(bytes);
  const cut=html?-1:arr.findIndex(n=>n===10||n===13);
  if(!html&&cut===-1&&file.size>65536)throw Error('表头过长，请使用单行表头');
  const raw=new TextDecoder('utf-8',{fatal:true}).decode(cut<0?arr:arr.subarray(0,cut));
  const f=parseNames(raw,html?'html':/\.tsv$/i.test(file.name)?'tsv':'csv');
  setFields(f,html?'本地网页表单 · 静态 name 属性':'本地表格 · 仅解析第一行',html?htmlHints(raw,f):undefined);
 }catch(err){hint('未导入，原项目保留。'+err.message)}
});
window.addEventListener('beforeprint',()=>{
 if(view!=='classic'||page!==3)return;
 savedView={mode,opened:[...document.querySelectorAll('.task[open]')].map(d=>d.dataset.task)};mode='all';render();document.querySelectorAll('.task').forEach(d=>d.open=true);
});
window.addEventListener('afterprint',()=>{
 if(!savedView)return;
 mode=savedView.mode;render();document.querySelectorAll('.task').forEach(d=>d.open=savedView.opened.includes(d.dataset.task));savedView=null;
});
window.addEventListener('beforeunload',e=>{if(dirty||practiceMode&&sandbox?.dirty){e.preventDefault();e.returnValue=''}});
render();resetPath();
if(['#dpia','#markets'].includes(location.hash))dispatch(location.hash==='#markets'?'lab-map':'lab-home');
