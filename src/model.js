'use strict';
// Neutral field labels. Automatic matches remain suggestions, even when exact.
const categories={
 name:['姓名','user.name',/^(full_?name|contact_?name|user_?name|first_?name|last_?name|name|姓名全称|姓名|联系人|名字|客户姓名)$/],
 mail:['邮箱','user.contact.email',/e_?mail|邮箱|电子邮件/],
 tel:['电话','user.contact.phone_number',/phone|mobile|whats_?app|^tel$|电话|手机/],
 org:['单位信息','user.contact.organization',/company|organisation|organization|单位|公司/],
 address:['地址或国家','user.contact.address',/country|address|postal|地区|地址|国家|邮编/],
 location:['位置轨迹','user.location',/latitude|longitude|geo|^gps|location|轨迹|定位|经纬|位置/],
 online:['在线标识','user.device',/cookie|gclid|device_?id|^ip$|ip_?address|设备标识|广告标识|ip_?地址/],
 pref:['同意记录','user.privacy_preferences',/consent|opt_in|同意/],
 msg:['备注或附件','user.content',/message|notes?|attachment|screenshot|comment|留言|附件|备注|截图/],
 health:['健康信息','user.health_and_medical',/diagnos|patient|disease|health|medical|过敏|病历|诊断|健康/],
 bio:['生物特征线索','user.biometric',/fingerprint|face_?(id|template)|voiceprint|biometric|指纹|声纹|人脸模板/],
 camera:['图像或声音','user.sensor',/camera|video|photo|audio|image|voice|摄像|图像|视频|音频|录音/],
 child:['儿童信息','user.childrens',/child|minor_|儿童|未成年/],
 crime:['犯罪记录','user.criminal_history',/conviction|criminal|犯罪|前科/],
 bill:['支付信息','user.payment',/payment|credit_?card|bank|支付|银行卡/],
 id:['关联编号','user.unique_id',/user_?id|customer_?id|order_?id|ticket_?id|room|account_?id|房号|账号|工单号|工单编号|订单号|订单编号|预约编号|用户编号|appointment_?id/],
 sys:['技术字段','system',/nonce|submit_token|^action$|^redirect_to$|referer|_page$/],
 trade:['业务参数','',/^(product_type|specification|quantity(_unit)?|purchase_use|destination_port|needed_by|target_price|application|certifications|sku|产品类型|产品|规格|数量|单价)$/],
 other:['待判读','',/.*/]
};
const scenes={
 web:['外贸询盘','官网表单、报价与跟进','向采购联系人回复报价','采购联系人','name,email,phone,company,country,product_type,quantity,message,consent'],
 shop:['跨境电商','下单、收货与支付','处理订单与配送','购买人、收货人','order_id,full_name,email,phone,shipping_address,payment_id'],
 app:['应用与 SaaS','账号、设备与技术支持','账号开通与故障排查','终端用户','user_id,email,device_id,ip_address,screenshot'],
 robot:['酒店机器人','配送、影像与远程运维','排查配送故障','住客、员工及访客','ticket_id,room_number,camera_image,device_id,screenshot'],
 clinic:['健康服务','诊疗信息与预约','预约管理','患者及联系人','name,phone,diagnosis,appointment_id'],
 custom:['自定义业务','从字段表或网页开始','','','']
};
const options={
 market:{eu:'欧盟 / EEA 待定国家',fr:'法国',de:'德国',other:'其他欧盟 / EEA 国家',outside:'欧洲经济区以外'},
 role:{u:'职责待澄清',c:'控制者 · 决定目的和主要方式',p:'处理者 · 仅按客户指示',j:'共同控制者 · 与他方共同决定'},
 scope:{u:'尚不清楚',local:'与欧洲经济区内机构的活动相关',target:'无当地机构，定向向区内个人提供商品或服务',watch:'无当地机构，监测区内个人在区内的行为',none:'目前只知网页可访问，无其他适用线索'},
 route:{u:'尚未核清访问主体',third:'向区外另一主体开放或传输',employee:'同一法律主体的员工在区外访问',direct:'个人直接向区外企业提交',local:'本环节只在欧洲经济区内处理'},
 vendor:{u:'待查',yes:'有委托处理',no:'无委托处理'},
 china:{u:'待查',yes:'有向境外提供',no:'无此方向'},
 track:{u:'待查',yes:'使用',no:'不使用'},
 monitor:{u:'待查',yes:'符合',no:'不符合'},
 publicArea:{u:'待查',yes:'符合',no:'不符合'},
 special:{u:'待查',yes:'是',no:'否'},
 scale:{u:'待查',yes:'是',no:'否'},
 scoring:{u:'待查',yes:'符合',no:'不符合'},
 gov:{u:'待查',yes:'是',no:'否'}
};
const questions={
 vendor:'是否委托云服务、客服、CRM 等处理个人数据？',
 china:'是否另有从中国境内向境外提供数据的环节？',
 track:'是否使用广告像素、非必要 Cookie 或追踪 SDK？',
 monitor:'核心业务是否需要大规模、定期且系统地监测个人？',
 publicArea:'是否大规模系统监控公众可进入的区域？',
 special:'是否实际处理第 9 条特殊类别或第 10 条犯罪数据？',
 scale:'此类特殊或犯罪数据的处理是否达到大规模？',
 scoring:'是否以自动化系统广泛评估个人，并据此作出有法律或类似重大影响的决定？',
 gov:'是否属于公共机关或公共机构（法院行使审判职能除外）？'
};
const notes={name:'项目名',country:'具体市场',purpose:'单一处理目的',people:'涉及哪些人',from:'数据来源',to:'接收方与所在国',storage:'主库与备份地',retention:'删除条件或期限',basis:'处理依据与理由',security:'安全措施',controller:'相关主体与联系方式',contact:'代表及 DPO 联系方式',guard:'传输保障与证明',core:'特殊或犯罪数据处理属于核心活动？'};
options.core={u:'待查',yes:'是',no:'否'};
function suggest(label){
 const n=label.replace(/([a-z])([A-Z])/g,'$1_$2').trim().toLowerCase().replace(/[\[\]]/g,'').replace(/[-. ]+/g,'_');
 return Object.keys(categories).find(k=>categories[k][2].test(n));
}
function fieldsOf(labels){
 const names=[...new Set(labels.map(s=>s.trim()).filter(Boolean))];
 if(!names.length || names.length>250 || names.some(s=>s.length>90||/[\u0000-\u001f<>@]/.test(s)))throw Error('请检查字段名。仅接受 1 至 250 列，每列最多 90 字，请勿输入数据值或标签。');
 return names.map(label=>({label,kind:suggest(label)}));
}
function parseNames(source,mode){
 if(mode==='html'){
  const out=[];
  // Never inject the submitted document or instantiate its resources.
  const markup=source.replace(/<!--[\s\S]*?-->|<(script|style|template)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,'');
  for(const t of markup.matchAll(/<(input|select|textarea)\b[^>]{0,5000}>/gi)){
   const m=t[0].match(/\sname\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'<>]+))/i);
   if(m)out.push(m[1]||m[2]||m[3]||'');
  }
  if(!out.length&&htmlHints(source,[]).dynamic.length)return [];
  return fieldsOf(out);
 }
 if(mode==='manual')return fieldsOf(source.split(/[,，;；、\n\t]+/));
 const line=source.replace(/^\uFEFF/,'').split(/[\n\r]/,1)[0];
 const result=Papa.parse(line,{delimiter:mode==='tsv'?'\t':'',preview:1});
 if(result.errors.some(e=>e.code!=='UndetectableDelimiter'))throw Error('首行格式不完整。请提供 UTF-8 表头，勿用跨行列名。');
 return fieldsOf(result.data[0]||[]);
}
function blank(scene='web'){
 const row=scenes[scene];
 return {v:2,guide:draft(),scene,dynamic:[],tags:[],...Object.fromEntries(Object.keys(notes).map(k=>[k,''])),...Object.fromEntries(Object.keys(options).map(k=>[k,Object.keys(options[k])[0]])),purpose:row[2],people:row[3],fields:row[4]?parseNames(row[4],'manual'):[],origin:row[4]?'预设示例 · 请按实情修改':'暂无字段',checks:{}};
}
const has=(obj,k)=>typeof k==='string'&&Object.hasOwn(obj,k);
function restore(raw){
 const a=JSON.parse(raw);
 if(![1,2].includes(a?.v)||!has(scenes,a.scene)||!Array.isArray(a.fields)||a.fields.length>250)throw Error('项目格式或版本不支持');
 const b=blank(a.scene);
 if(a.v===2){
  b.guide=cleanDraft(a.guide);
  if(b.guide.screen==='classic'&&b.guide.step>2)throw Error('快捷填表进度无效');
 }else{
  b.guide.step=0;b.guide.screen='report';
 }
 if(!Array.isArray(a.dynamic)||a.dynamic.length>40||!Array.isArray(a.tags)||a.tags.length>3||a.tags.some(x=>!['Google tag','Meta Pixel','Microsoft Clarity'].includes(x)))throw Error('线索格式不正确');
 b.tags=a.tags.slice();
 b.dynamic=a.dynamic.length?fieldsOf(a.dynamic).map(f=>f.label):[];
 for(const k of [...Object.keys(notes),'origin']){
  if(typeof a[k]!=='string'||a[k].length>300)throw Error('项目文本无效');
  b[k]=a[k];
 }
 for(const k in options){
  if(!has(options[k],a[k]))throw Error('项目选项无效');
  b[k]=a[k];
 }
 b.fields=a.fields.length?fieldsOf(a.fields.map(f=>f.label)):[];
 if(b.fields.length!==a.fields.length)throw Error('项目中有重复字段');
 b.fields.forEach((f,i)=>{const t=a.fields[i].kind;if(!has(categories,t))throw Error('分类错误');f.kind=t});
 if(a.studio!==undefined){b.studio=cleanStudio(a.studio);b.studioOpen=a.studioOpen===true}
 if(a.policyRows!==undefined)b.policyRows=cleanPolicyRows(a.policyRows);
 if(a.languages!==undefined)b.languages=cleanLanguages(a.languages);
 if(a.materials!==undefined)b.materials=cleanMaterials(a.materials);
 for(const task of assess(b)){
  const item=a.checks?.[task.id];
  if(item && typeof item.proof==='string' && item.proof.length<=300 && typeof item.owner==='string' && item.owner.length<=80){
   b.checks[task.id]={proof:item.proof,owner:item.owner,done:item.done===true&&!!item.proof.trim()};
  }
 }
 return b;
}
function openQuestions(s){
 return Object.keys(options).filter(k=>s[k]==='u'&&(!['core','scale'].includes(k)||s.special!=='no'));
}
