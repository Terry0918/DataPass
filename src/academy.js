'use strict';
const labInitial=()=>({tab:'home',stage:0,lesson:0,country:'',query:'',region:'',example:0,lookup:''});
let lab=labInitial();
const labTabs={home:'从零学习',map:'查国家',work:'做评估',search:'搜索 / 提问',trust:'认证与合作'};
const citeList=keys=>'<div class="lab-links">'+[...new Set(typeof keys==='string'?keys.split(' '):keys)].map(k=>anchor(authorities[k][1],authorities[k][0])).join('')+'</div>';
const labButton=(a,n,c='border')=>btn('lab-'+a,n,c);
const num=i=>String(i+1).padStart(2,'0');
function syncLab(){
 s.studio??=draftLab();
 if(lab.tab==='work')s.studio.stage=lab.stage;
}
function tour(d){
 const n=course.filter((x,i)=>d.quiz[i]===x[10]).length;
 return `<div class="lesson-grid"><aside class="lab-menu"><strong>已答对 ${n} / 8 题</strong><progress value="${n}" max="8"></progress>
 ${course.map(([title],i)=>labButton('lesson-'+i,(d.quiz[i]===course[i][10]?'✓ ':num(i)+'　')+title,lab.lesson===i?'active':'')).join('')}</aside><div>
 ${lesson(d,lab.lesson)}
 <section><h2>换个场景看一遍</h2><p>下面是虚构的访谈示范。选一个场景查看，填写前请用实际情况替换。</p>
 <div class="lab-actions">${examples.map(([title],i)=>labButton('example-'+i,title,lab.example===i?'active':'border')).join('')}</div>
 <div class="lab-soft">${examples[lab.example].slice(1).map((v,i)=>`<p><b>${['先问','影响谁','数据流','具体风险','怎么验证'][i]}　</b>${v}</p>`).join('')}</div>
 ${labButton('sample','用这个场景练习','primary')}<small>会新建带演示标记的练习。已有工作可先保存。</small></section></div></div>`;
}
function lesson(d,i){
 const [title,q,answer,company,lawyer,story,result,test,a,b,right,why,links,id]=course[i],choice=d.quiz[i];
 return `<section class="lesson-content"><div class="kicker">第 ${num(i)} 课　 /　${title}</div><h2>${q}</h2><p>${answer}</p>
 <div class="lab-soft"><strong>举个例子</strong><p>${story}</p></div>
 <div class="two-tips"><div><b>企业先做</b><p>${company}</p></div><div><b>律师再核</b><p>${lawyer}</p></div></div>
 <p><b>这一步要交出　</b>${result}</p>
 <div class="practice"><b>随堂练习　${test}</b><div class="lab-actions">${[a,b].map((v,j)=>labButton('answer-'+j,v,choice===j?'active':'border')).join('')}</div>
 ${choice===undefined?'':`<p role="status"><strong>${choice===right?'回答正确':'再想一想'}</strong>　${why}</p>`}</div>
 <div class="between">${labButton('stage-'+i,'去填这一步') }${labButton('form-'+id,'看 '+id+' 模板','link')}${labButton(i<7?'lesson-'+(i+1):'work',i<7?'下一课 →':'回到评估','primary')}</div>
 ${citeList(links)}</section>`;
}
const normalize=x=>x.toLowerCase().replace(/[\s?？。，､、!！/·-]/g,'');
function marketHits(q,filter=''){
 const v=normalize(q);
 return Object.values(markets).filter(m=>(!filter||m.region===filter)&&(!v||[m.name,m.code,m.keyword,m.authority,m.region].some(x=>normalize(x).includes(v))));
}
function marketList(){
 const list=marketHits(lab.lookup,lab.region);
 return `<p>找到 ${list.length} 个入口</p><div class="market-grid">${list.map(m=>labButton('country-'+m.code,`<b>${m.name}</b><small>${m.region} · ${m.tier==='EEA'?'共同规则':m.tier}</small>`)).join('')||'没有匹配。请换用国家全名、州名或重置区域。'}</div>`;
}
function mapPage(d){
 const m=markets[lab.country];
 if(m)return `<section><div class="between">${labButton('map','← 全部市场','link')}<small>2026-12-13　/　${m.region}</small></div><h2>${m.name} · 逐国八问</h2>
 <p>${m.authority}</p><div class="lab-actions">${labButton('apply-'+m.code,d.market===m.code?'继续本地评估':'选作评估市场','primary')}${labButton('export','下载这张国家卡')}</div>
 ${m.tier==='待核'?'<p class="lab-warn">检索入口，尚缺完整现行法核验。请向属地人员取得适用条文、例外、生效日和办理要求。</p>':m.tier==='EEA'?'<p class="lab-soft">共同规则加本地核查提示。主管机关名录与历史清单仅作定位，须再查当地最新版。</p>':'<p class="lab-soft">按下列专项核查，另查最新修订、行业和主体例外。</p>'}
 ${countryQuestions(m).map(([q,a])=>`<div class="qa"><b>${q}</b><p>${a}</p></div>`).join('')}
 <h3>查原件</h3>${citeList(m.keys)}<small>外部资料点击后联网打开。域名、有效版本及主管机关受理范围须复核。</small></section>`;
 return `<section><div class="between"><h2>按落地市场查要求</h2>${labButton('all','下载全部国家卡')}</div>
 <p>先选市场，再核实际业务。美国按州分列。EEA 使用共同规则与本地检索提示，待核市场保留需问当地律师的问题。</p>
 <div class="grid"><label>国家、州或代码<input type="search" id="country-q" value="${esc(lab.lookup)}" placeholder="例如 德国、加州、越南、SG"></label>
 <label>区域<select id="region">${optionsHtml(Object.fromEntries(['',...new Set(Object.values(markets).map(m=>m.region))].map(k=>[k,k||'所有区域'])),lab.region)}</select></label></div>
 <div id="market-results">${marketList()}</div></section>`;
}
function matches(){
 const v=normalize(lab.query);
 if(!v)return `<p>试着问</p><div class="lab-actions">${['法国什么时候做 DPIA','DPO 和律师有什么区别','越南要备案吗','客户要认证怎么办','风险怎么写','谁签字'].map((q,i)=>labButton('ask-'+i,q)).join('')}</div><p>知识目录</p>`+glossary.map(answerRow).join('');
 const country=Object.values(markets).filter(m=>[m.name,m.name.split(' · ').pop(),...m.keyword.split(' ').filter(t=>['加州','印尼','德州','迪拜','得州'].includes(t))].some(x=>v.includes(normalize(x)))||v===m.code.toLowerCase()||v===normalize(m.keyword)||m.keyword.toLowerCase().split(' ').includes(v));
 const str=v.replace(/请问|如何|怎么|需要|什么|企业|可以|要求|是否|这个|我们|应该|的|吗|做|了/g,'');
 const rank=glossary.map(([q,t],i)=>{
  const full=normalize(q+t),parts=t.toLowerCase().split(' ');
  let pts=parts.reduce((r,x)=>r+(v.includes(x)?x.length*2:0),0)+(v.includes(normalize(q))?50:0);
  if(str.length>1&&full.includes(str))pts+=12;
  for(let j=1;j<str.length;j++)if(full.includes(str.slice(j-1,j+1)))pts+=1;
  return {i,pts};
 }).filter(o=>o.pts>=2).sort((a,b)=>b.pts-a.pts).slice(0,5);
 const countries=country.slice(0,8).map(m=>`<div class="qa"><b>${m.name} · ${m.authority}</b><p>${/dpo|任命|保护官/.test(v)?m.dpo:m.assessment}</p><p>${m.action}</p>${labButton('country-'+m.code,'看完整八问和来源')}</div>`).join('');
 const body=rank.map(({i})=>answerRow(glossary[i],i)).join('');
 return countries+(countries&&body?'<h3>通用知识 · 先核适用法</h3>':'')+body||'<p class="lab-warn">知识库暂未收录这个问题。试试国家名或关键词。需要属地复核时，可在第 8 步记录问题。</p>'+labButton('stage-7','登记待核问题');
}
function answerRow([q,t,a,i,keys]){
 return `<div class="qa"><b>${q}</b><p>${a}</p><div class="between">${labButton('lesson-'+i,'学第 '+(i+1)+' 课','link')}${labButton('stage-'+i,'去写底稿','link')}</div>${citeList(keys)}</div>`;
}
function searchPage(){
 return `<section><h2>想先弄清什么？</h2><p>离线匹配已核对的问答和市场资料。输入问题就能查，不发送你的底稿。通用法律问答以 GDPR 为主。</p><label>问题或关键词<input id="ask" autocomplete="off" type="search" value="${esc(lab.query)}" placeholder="例如　越南要备案吗？DPO 是谁？"></label>
 <div class="between">${labButton('clear','清空','link')}${labButton('find','查找答案','primary')}</div><div id="answers" aria-live="polite">${matches()}</div></section>`;
}
function trust(){
 return `<section><h2>先确定客户接受什么证明</h2><p>向客户索取招标条款、适用主体和接受的证据形式。按对象选路径，避免承诺“通过 DPIA 认证”。</p>
 ${badges.map(([q,a,k])=>`<div class="qa"><b>${q}</b><p>${a}</p>${citeList(k)}</div>`).join('')}
 <div class="lab-actions">${labButton('stage-7','起草交付与合作范围','primary')}${labButton('partner','下载合作询问清单')}</div></section>`;
}
function labRender(){
 const d=s.studio;
 return `<div class="lab"><div class="between lab-heading"><div><div class="kicker">数据保护影响评估　 /　${esc(s.name||'当前项目')}</div><h1>${labTabs[lab.tab]}</h1></div>
 <div class="lab-actions">${labButton('bundle','下载案例与空白表')}${labButton('role',lawyer()?'律师视角 · 切至企业':'企业视角 · 切至律师')}${labButton('report','导出评估 Word','primary')}</div></div>
 <div class="lab-tabs">${Object.entries(labTabs).map(([k,v])=>labButton(k,v,lab.tab===k?'active':'')).join('')}</div>
 ${{home:()=>tour(d),map:()=>mapPage(d),work:()=>assessmentPage(d),search:searchPage,trust}[lab.tab]()}</div>`;
}
function renderLab(){syncLab();$('app').innerHTML=labRender()}
