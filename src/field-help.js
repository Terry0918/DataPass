'use strict';
// The interview questions are DataPass examples. Never use them to infer collection.
const fieldExamples={
 ticket_id:['工单编号','维修工单','查故障能否只用工单号？哪些人能反查住客？'],
 room_number:['房号','配送任务单','与入住时间、订单合并后能否识别住客？排障后还需要房号吗？'],
 camera_image:['摄像头画面','设备配置与上传日志','只在本机实时避障，还是会保存或上传？会拍到路人吗？'],
 device_id:['设备标识','设备清单和日志','标记的是共用机器人，还是某个人的手机？能否关联到订单或账号？'],
 screenshot:['截图','客服工单附件','谁会上传截图？能否遮住人脸、房号和聊天内容再提交？'],
 name:['姓名','联系表单','称呼就能办理吗？需要真实姓名吗？'],
 full_name:['姓名全称','收货单','是下单人还是收件人的姓名？'],
 email:['邮箱','联系表单或账户设置','用于回复、登录还是营销？不同用途分别核实。'],
 phone:['电话','联系表单或预约单','是否必须电话联系？只留邮箱能否办理？'],
 company:['单位名称','询价单','是否能与联系人、职位或个体经营者对应？'],
 country:['国家或地区','报价表','用于运费估算还是判断个人位置？'],
 product_type:['产品类型','询价表','能否通过询价单回查采购人？'],
 quantity:['数量','询价单','能否与具体联系人或订单关联？'],
 message:['留言','表单备注','用户可能主动填入哪些额外资料？能否提示不要写敏感内容？'],
 consent:['同意记录','同意管理后台','同意了什么用途？能否查到版本、时间和撤回记录？'],
 order_id:['订单编号','订单后台','谁能从订单号查到买家或收件人？'],
 shipping_address:['收货地址','配送单','承运商要看到哪些部分？签收后保留多久？'],
 payment_id:['支付流水号','支付回调说明','商家收到的是流水号还是完整付款资料？'],
 user_id:['用户编号','账户表','与实名资料分开存放吗？谁能关联？'],
 ip_address:['IP 地址','服务器访问日志','是否记录完整地址？排查后何时删除？'],
 diagnosis:['诊断信息','预约页面与病历系统','预约阶段是否必须看到诊断？谁有查看权限？'],
 appointment_id:['预约编号','预约系统','能否凭编号查到患者或科室？']
};
const studyPath=[
 ['先选一笔业务，写清谁为了什么目的处理谁的资料。','pluribus-one/gdpr-registry-app','按处理活动建档，一次只梳理一个目的。'],
 null,
 ['从一个字段出发，画出从收集到最后一次访问的路径。','ethyca/fides','按系统整理数据地图，逐个核对接收方和访问权限。'],
 ['向技术同事索取服务清单，查清拒绝追踪后还有哪些请求。','kiprotect/klaro','逐项看服务用途与开关。本页不会拦截网站脚本。'],
 ['问清规模、频率和对个人的影响，保留还不确定的情况。','LINCnil/pia','按处理背景识别风险。是否需要 DPIA 还要查当地规则。'],
 ['问运维同事，销户后主库和备份各多久清一次。','basecamp/policies','分开核对账户删除和备份清理，期限按实际配置填。'],
 ['每项写一条事实、一个可回查的证据编号和待办人。','yild/gdprropa','将系统资产与处理活动对应，便于找负责人核实。'],
 ['先查待补项，再写复核范围、依据和重新评估的条件。','LINCnil/pia','参考评估与验证分工，复核判断由项目人员完成。']
];
function studyTip(step){
 const [how,id,idea]=studyPath[step];
 return `<details class="study-tip"><summary>这步怎么填？　参考 ${esc(id.split('/')[1])}</summary><p>${how}</p><p>${anchor('https://github.com/'+id,id)}　${idea}</p>${btn('resources','查看全部项目和使用范围','link')}</details>`;
}
const datasetUrl='https://ethyca.github.io/fideslang/resources/dataset/';
function fieldTip(){
 const sample=s.scene==='custom'?'email':scenes[s.scene][4].split(',')[0];
 const [label,source,question]=fieldExamples[sample];
 return `<div class="field-intro">
 <b>只填列名，不填客户的答案。</b> 打开空白表单、表格第一行或系统字段清单，逐项对照。
 <div class="field-demo">${anchor(datasetUrl,'Fideslang 示例')} <code>email</code> → 邮箱 → <code>user.contact.email</code></div>
 <div class="field-demo"><strong>本场景示例</strong>　${source}里的「${label}」可写作 <code>${sample}</code>。${question}</div>
 <details><summary>看别人怎么写，跟着做一遍</summary>
 <p>在 Fideslang 的 Demo Users Dataset 里，先写字段名，再说明含义，最后标数据类别。以下是中文解读。</p>
 ${[['first_name','名字','user.name'],['email','邮箱','user.contact.email'],['phone','电话','user.contact.phone_number']].map(([n,label,k])=>`<div class="field-demo"><code>${n}</code> → ${label} → <code>${k}</code></div>`).join('')}
 <ol><li>找业务同事要空表，找技术同事要接口和日志字段名。只要名称，不要客户记录或原图。</li><li>比对下面的清单。删掉实际没有的示例，用「手动添加」补漏。中英文都可以，同一列只写一次。</li><li>点字段名看核对问题。下拉框可改分类，不确定选「待判读」。没查完先别勾选核验，后面可在底稿写证据编号。</li></ol>
 <p>${anchor(datasetUrl,'Fideslang')} 提供写法和内置分类词表。${anchor('https://github.com/mholt/PapaParse','Papa Parse')} 解析表头。${anchor('https://github.com/ethyca/fides','Fides')} 供数据地图设计参考。场景、中文解释和自动匹配由 DataPass 编写。</p>
 ${btn('resources','查看全部项目和许可','link')}</details></div>`;
}
function fieldExample(label){
 const key=label.toLowerCase();
 return Object.hasOwn(fieldExamples,key)?fieldExamples[key]:Object.values(fieldExamples).find(a=>a[0]===label);
}
function fieldRow(f){
 const [label,where,ask]=fieldExample(f.label)||['','表单、日志或数据字典','请系统负责人解释字段用途和关联对象，确认是否保存、上传或分享。'];
 const [,key]=categories[f.kind];
 return `<div class="field"><details><summary><b>${esc(label||f.label)}</b>${label&&label!==f.label?`<code>${esc(f.label)}</code>`:''}</summary><p>查${where}。${ask}</p><small>${key?'Fideslang · '+esc(key):'DataPass 本地分类'}</small></details>
 <select aria-label="${esc(f.label)} 分类" data-index="${f.i}" class="${['health','crime','bio','child','location','camera','msg','bill','other'].includes(f.kind)?'amber':''}">${optionsHtml(Object.fromEntries(Object.entries(categories).map(([k,v])=>[k,v[0]])),f.kind)}</select>
 <small>${esc(taxonomy[key]||'请结合用途判断')}</small><button aria-label="移除 ${esc(f.label)}" data-act="remove-${f.i}">移除</button></div>`;
}
function fieldDialog(action){
 const pool=Object.keys(fieldExamples);
 const preferred=scenes[s.scene][4].split(',').filter(Boolean);
 const keys=[...new Set([...preferred,'name','email','phone',...pool])];
 modal(action==='paste'?'添加字段':'替换为自己的字段',`<p>只写列名，例如「房号」或「room_number」。每行一项，也可以用逗号隔开。同一列只选一种写法。</p>
 <label>要加入的列名<textarea id="names" rows="4" placeholder="工单编号，房号，设备标识"></textarea></label>
 <details open class="field-picker"><summary>点选示例，确认后写入英文列名</summary>
 <div>${keys.map(k=>`<label><input type="checkbox" value="${k}" data-sample ${action==='paste'&&s.fields.some(f=>f.label===k)?'disabled checked':''}>${fieldExamples[k][0]} <code>${k}</code></label>`).join('')}</div></details>
 <p>${btn(action==='paste'?'merge':'overwrite','确认','primary')}　${btn('close','取消','border')}</p>`);
}
function inputFields(){
 const examples=[...document.querySelectorAll('[data-sample]:checked:enabled')].map(n=>n.value);
 const rows=parseNames([$('names').value,...examples].join(','),'manual');
 return checkHeaders(rows);
}
function checkHeaders(rows){
 if(rows.some(({label})=>/^\+?[\d ()-]+$/.test(label)))throw Error('这里需要列名。请写「电话」或「房号」，不要填实际号码。');
 return rows;
}
