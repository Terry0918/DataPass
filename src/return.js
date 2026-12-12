'use strict';
// Browser history carries only an opaque position. Keep drafts and routes in this tab.
let navToken=String(Math.random()),sandbox=null,practiceMode=false;
let trail=[],cursor=0,resumable=null;
function position(){
 const g=s.guide;
 return {practiceMode,view,page,filter,mode,step:g.step,screen:g.screen,sheet:g.sheet,y:scrollY,desk:{...desk},lab:{...lab},
 list:$('mat-list')?.scrollTop||0,open:[...document.querySelectorAll('#app details[open]')].map(x=>[...document.querySelectorAll('#app details')].indexOf(x))};
}
function identity(x){
 if(x.view==='lab')return [x.view,x.lab.tab,x.lab.stage,x.lab.country,x.lab.lesson,x.lab.example].join('/');
 if(x.view==='materials')return [x.view,x.desk.group,x.desk.current,x.desk.lang||'source'].join('/');
 if(x.view==='guide')return [x.view,x.step,x.step===6?x.sheet:0].join('/');
 return x.view+(x.view==='classic'?x.page:'');
}
function pathButtons(){
 const hide=view==='home';
 $('routebar').hidden=hide;
 const label={guide:'分步填报',classic:page===3?'初筛报告':'快捷填表',materials:'模板库',lab:'DPIA 实务',home:'首页'};
 $('place').textContent=(practiceMode?'虚构演练 · ':'')+label[view];
 $('routeback').textContent=cursor?'← 返回上一页':'← 返回首页';
}
function stamp(){return {dp:navToken,pos:cursor}}
function resetPath(){
 navToken=String(Math.random());practiceMode=false;sandbox=null;
 trail=[position()];cursor=0;resumable=null;
 history.replaceState(stamp(),'');pathButtons();
}
function remember(before){
 const after=position();
 if(identity(before)===identity(after))return;
 trail[cursor]=before;trail.splice(++cursor);trail.push(after);
 history.pushState(stamp(),'');pathButtons();
}
function returnTo(x){
 if(!x)return;
 if(sandbox&&!!x.practiceMode!==practiceMode){
  const prior=sandbox;sandbox={s,dirty,resumable};s=prior.s;dirty=prior.dirty;resumable=prior.resumable;practiceMode=!!x.practiceMode;
 }
 view=x.view;page=x.page;mode=x.mode;filter=x.filter;desk={...x.desk};lab={...x.lab};
 Object.assign(s.guide,{step:x.step,screen:x.screen,sheet:x.sheet});
 if(view==='lab')syncLab();
 render();pathButtons();
 if($('mat-list'))$('mat-list').scrollTop=x.list;
 document.querySelectorAll('#app details').forEach((d,i)=>{d.open=x.open.includes(i)});
 window.scrollTo(0,x.y);
}
function toHomepage(){
 if(view==='home')return;
 if(practiceMode&&sandbox){
  const main=sandbox;const example={s,dirty,resumable};
  practiceMode=false;s=main.s;dirty=main.dirty;resumable=main.resumable;sandbox=example;
 }else resumable=position();
 view='home';render(true);
}
function dispatch(a){
 if(a==='route-back'){
  if(cursor>0){history.back();return}
  const here=position();toHomepage();remember(here);return;
 }
 const before=position(),old=s,wasDirty=dirty,previous=resumable;
 const example=a==='demo'||a==='lab-sample';
 if(example&&!practiceMode){sandbox={s,dirty,resumable};practiceMode=true;dirty=false;resumable=null}
 if(a==='route-home')toHomepage();
 else if(a==='route-continue'&&resumable)returnTo(resumable);
 else if(!labAction(a))act(a);
 if(a==='new'&&old!==s){resetPath();return}
 if(example&&old===s&&!before.practiceMode){dirty=wasDirty;resumable=previous;practiceMode=false;sandbox=null}
 if(old!==s&&(a==='company'||a==='lawyer')){
  resumable=null;navToken=String(Math.random());trail=[before];cursor=0;history.replaceState(stamp(),'');
 }
 if(view==='home'&&before.view!=='home'&&before.practiceMode) {
  if(practiceMode){view=before.view;toHomepage()}
 }else if(view==='home'&&before.view!=='home')resumable=before;
 remember(before);
}
window.addEventListener('popstate',e=>{
 if(e.state?.dp!==navToken||!trail[e.state.pos]){
  if(view!=='home')toHomepage();
  const last=resumable;resetPath();resumable=last;render();return;
 }
 const here=position();
 trail[cursor]=here;
 cursor=e.state.pos;
 if(trail[cursor].view==='home'&&view!=='home'&&!practiceMode)resumable=here;
 returnTo(trail[cursor]);
});
