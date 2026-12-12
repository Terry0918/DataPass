'use strict';
function jump(step){
 view='guide';s.guide.screen='guide';s.guide.step=step;filter='all';render(true);
}
function enter(audience){
 if(!replaceOK())return;
 s=blank('custom');s.guide.audience=audience;dirty=false;jump(0);
}
function turnSheet(i){
 const count=papers(s).length;
 if(i>=count){jump(7);return}
 s.guide.sheet=Math.max(0,i);render(true);
}
function resume(b){
 s=b;dirty=false;mode='all';filter='all';
 if(s.studioOpen&&s.studio){lab=labInitial();lab.tab='work';lab.stage=s.studio.stage;lab.country=s.studio.market;view='lab';render(true)}
 else if(s.guide.screen==='guide')jump(s.guide.step);
 else go(s.guide.screen==='report'?3:s.guide.step);
 resetPath();hint('已打开项目。登记与复核信息来自文件，请核对来源。');
}
function navigate(a){
 const g=s.guide;
 if(a.startsWith('jump-')){jump(Number(a.slice(5)));return true}
 if(a.startsWith('focus-')){
  mode='all';render();
  const el=document.querySelector('[data-task="'+a.slice(6)+'"]');
  if(el){el.open=true;el.scrollIntoView({block:'start'});el.querySelector('summary').focus({preventScroll:true})}
  return true;
 }
 if(a.startsWith('choose-')){
  const k=a.slice(7);if(k===s.scene)return true;
  if(dirty||Object.keys(g.answers).length||g.verified||g.decision!=='pending'||(!s.origin.startsWith('预设示例')&&s.origin!=='暂无字段')){
   if(!confirm('切换场景会重新生成字段和底稿。请先保存需保留的旧项目。继续切换？'))return true;
  }
  const {name,market,country}=s;
  s=Object.assign(blank(k),{name,market,country});
  s.guide.audience=g.audience;dirty=true;render();return true;
 }
 switch(a){
 case 'company':case 'lawyer':enter(a);break;
 case 'classic':go(0);break;
 case 'switch':g.audience=lawyer()?'company':'lawyer';render();hint('已切换填报视图，原有内容保留。');break;
 case 'law-review':g.audience='lawyer';jump(7);break;
 case 'back-guide':if(g.step)jump(g.step-1);else{view='home';render(true)}break;
 case 'forward':if(g.step===7)go(3);else jump(g.step+1);break;
 case 'paper-prev':turnSheet(g.sheet-1);break;
 case 'paper-next':turnSheet(g.sheet+1);break;
 case 'next-open':{
  const list=papers(s);const next=list.findIndex((x,i)=>!x.done&&i>g.sheet);
  const first=list.findIndex(x=>!x.done);
  if(first<0)hint('所有条目均已记录或排除。');else turnSheet(next<0?first:next);
  break;
 }
 case 'reaffirm':
  if(g.decision==='pending'||!reviewKeys.every(k=>g[k].trim())){hint('请先补齐复核人、日期、意见、理由和范围。');break}
  g.stale=false;dirty=true;render();hint('已记录重审意见。请保存最新项目。');break;
 default:return false;
 }
 return true;
}
document.addEventListener('input',e=>{
 const el=e.target,g=s.guide;
 if(el.dataset.paper){
  const key=el.closest('.chapter').querySelector('[data-paper-key]').dataset.paperKey;
  const a=g.answers[key]??=entry(g,key);
  a[el.dataset.paper]=el.value;dirty=true;invalidate(s,'paper');
  const list=papers(s);
  $('paperCount').textContent='已记录或排除 '+list.filter(p=>p.done).length+' / '+list.length;
  $('paperHint').textContent=paperMessage(a);
  const opt=$('sheet').options[g.sheet];
  opt.textContent=(filled(a)?'✓ ':'')+opt.textContent.replace(/^✓ /,'');
 }
 if(el.dataset.op){
  g[el.dataset.op]=el.value;dirty=true;
  $('opStatus').textContent=opinionText(g);
 }
});
document.addEventListener('change',e=>{
 const el=e.target;
 if(el.id==='sheet'){const before=position();turnSheet(Number(el.value));remember(before)}
 if(el.id==='verifyFields'){
  if(el.checked&&!s.fields.length){el.checked=false;hint('请先添加字段。');return}
  s.guide.verified=el.checked;changed();
 }
});
