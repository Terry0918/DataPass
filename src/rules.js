'use strict';
const sources={
 gd:['GDPR 原文','https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng'],
 scope:['EDPB 地域适用指南','https://www.edpb.europa.eu/system/files/documents/files/file1/edpb_guidelines_3_2018_territorial_scope_after_public_consultation_en_1.pdf'],
 flow:['EDPB 05/2021 第 2 版','https://www.edpb.europa.eu/system/files/documents/2023-02/edpb_guidelines_05-2021_interplay_between_the_application_of_art3-chapter_v_of_the_gdpr_v2_en_0.pdf'],
 adequacy:['欧委会充分性决定','https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en'],
 scc:['欧委会 2021/914','https://eur-lex.europa.eu/eli/dec_impl/2021/914/oj/eng'],
 dpa:['欧委会 2021/915','https://commission.europa.eu/publications/standard-contractual-clauses-controllers-and-processors-eueea_en'],
 pia:['CNIL 影响评估工具','https://www.cnil.fr/en/open-source-pia-software-helps-carry-out-data-protection-impact-assesment'],
 fr:['法国 CNIL 评估清单','https://www.cnil.fr/fr/listes-des-traitements-pour-lesquels-une-aipd-est-requise-ou-non'],
 frCookie:['法国 CNIL 追踪器规则','https://cnil.fr/fr/cookies-et-autres-traceurs/que-dit-la-loi'],
 de:['德国 BDSG §38','https://www.gesetze-im-internet.de/bdsg_2018/__38.html'],
 deCookie:['德国 TDDDG §25','https://www.gesetze-im-internet.de/ttdsg/__25.html'],
 ep:['ePrivacy 指令','https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02002L0058-20091219'],
 cn:['网信办第 16 号令','https://www.cac.gov.cn/2024-03/22/c_1712776611775634.htm'],
 pipl:['个人信息保护法','https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/bgt/art/2023/art_f374e8245320413181742e6d1baf4366.html']
};
const phases=['先核实','启用前','持续管理'];
const routes={
 third:'先关停未评估的区外席位。确认出口方受 GDPR 约束、接收者是另一控制者或处理者、位于第三国或为国际组织。三项成立才按第五章选工具。',
 employee:'核对劳动关系、法律主体和授权。若确为同一主体员工履职，本环节通常缺少另一接收者。限制下载、记录访问，另查外包商和子公司。',
 direct:'确认信息由个人自行直接交给区外企业。该步通常没有受 GDPR 约束的出口方，后续交给 CRM、集团公司或客服须逐条再判。仍查第 3 条。',
 local:'用服务清单核对主机、日志、备份、技术支持和分包商。只有每一环都在区内，才记录本路径未见第三国接收方。',
 u:'请运维导出访问角色、机房、备份、工单和分包商清单。查区外能否查看明文，并标明各方是否同一法律主体。'
};
const questionsAll={...questions,scope:'GDPR 地域联系',role:'处理角色',route:'访问与传输路径',core:notes.core};
function assess(s){
 const tasks=[], hasKind=(...k)=>s.fields.some(f=>k.includes(f.kind)), yes=k=>s[k]==='yes';
 const add=(id,phase,title,why,owner,how,proof,law,links=['gd'])=>tasks.push({id,phase,title,why,owner,how,proof,law,links});
 const p=s.role==='p', sc=s.scope, business=options.scope[sc], vague=openQuestions(s);
 const isArt3=['target','watch'].includes(sc), gdprHint=isArt3||sc==='local';
 const sensitive=hasKind('bio','health','crime')||yes('special');
 const typical=yes('publicArea')||yes('scoring')||(yes('special')&&yes('scale'));
 const high=typical||s.materials?.answers.risk==='yes';
 const mustDpo=yes('monitor')||yes('gov')||(yes('special')&&yes('scale')&&yes('core'));
 add('SCOPE',0,'划清市场与处理范围',business,'业务与法务',
  (gdprHint?'已选地域联系，核验合同、实际经营活动及其与本次处理的关系。':'网页可达本身不足以判断。查当地机构、区内个人定向销售或行为监测，核实语言、投放、配送及实际用户。')+
  ' B2B 联系人也可能是可识别自然人。只涉及不关联个人的企业数据时，写下排除理由。其他 GDPR 任务以适用为前提。',
  '市场、对象、地域联系与是否适用的书面判断','第 2、3、4 条',['gd','scope']);
 if(vague.length)add('GAPS',0,'补齐 '+vague.length+' 个未确认事实',vague.map(k=>questionsAll[k]).join(' / '),'项目经理','把问题分发给合同、运营和技术负责人。核实后回到前面修改选项并重新生成。','访谈纪要、系统配置或合同条款','第 5、24 条');
 if(s.market==='outside')add('OUT',0,'另开目的国法律核查','所选市场在欧洲经济区外','当地法律顾问','识别当地隐私、营销、行业许可和本地化要求。仍核实本次处理有无欧洲经济区联系。','目的国适用性清单和处理结论','地域范围限制',['scope']);
 if(['eu','other'].includes(s.market))add('LOCAL',0,'补上具体国家的规则','仅提供欧洲通用筛查','当地法律顾问','确定国家和主管机关，再查当地 DPIA 清单、儿童、营销、雇佣、影像及行业规则。','国家、适用规范、例外和结论对照表','第 8、35、37、88 条');
 if(s.market==='de')add('DE',0,'核对德国额外的 DPO 条件','选择了德国市场','德国法律顾问','先核德国法适用性。非公共机构通常至少 20 人持续从事个人数据自动化处理时核查指定义务。须做 DPIA 或特定商业性传输、市场或民意研究等情形另查，不限人数。','人员职责统计和德国法适用意见','BDSG §38',['de']);
 if(s.market==='fr')add('FR',0,'对照法国强制与豁免清单','选择了法国市场','法务与产品','对照 CNIL 两类清单，逐条核实处理目的、范围及限制条件。不在清单仍需判断是否可能高风险。','清单版本、条目、匹配理由和评估决定','第 35 条第 4 至 5 款',['fr','gd']);
 if(isArt3)add('REP',0,'核查是否指定区内代表','无区内机构且存在第 3 条第 2 款线索','管理层与法务','原则上书面指定代表。核实公共机关例外，或偶发、未大规模处理第 9 或 10 条数据且不太可能有风险等条件是否同时满足。在相关个人所在成员国选址，告知联络方式。与 DPO 分开判断。','书面委任及联系方式，或例外论证','第 27 条',['gd','scope']);
 if(s.role==='u')add('ROLE',0,'确定谁决定用途与方式','处理角色待澄清','法务','逐目的问谁决定收哪些字段、用多久、向谁披露。受托服务商为自有训练另作判断。','各方按目的签认的角色表','第 4、26、28 条');
 if(s.role==='j')add('JOINT',1,'分配共同控制责任','共同决定目的和主要方式','合作负责人','约定告知、请求、事件和联络分工，向个人提供安排要旨，保留向各方行权的渠道。','共同控制安排和告知截图','第 26 条');
 add('DATA',0,'核对字段并减少收集',s.fields.length+' 个候选字段，'+s.fields.filter(f=>f.kind==='other').length+' 个待判读','产品与研发',
  '逐列说明必要性，对照真实请求、日志和备份。用虚构账号测试删减后的流程。'+({web:'只留报价必需联系方式。营销授权单列，备注区提示勿填敏感资料。',robot:'先用任务号和错误码复现，默认关闭远程看屏及截图，核验房号解绑。',app:'关闭非必要 SDK，上传截图前裁切遮挡。',shop:'分开配送与广告，核对支付令牌与卡号边界。',clinic:'将预约与诊疗记录分开，限制排班人员权限。'}[s.scene]||'核查每一项必填条件。'),
  '字段、目的、必需性、删除规则和删减复测记录','第 5、25、32 条');
 if(sensitive)add('SENSITIVE',0,'核实特殊类别及犯罪数据',s.special==='no'?'字段线索与自报否存在冲突':'存在高敏线索或已确认相关处理','法务与产品','区分普通照片和为唯一识别而处理的生物特征。第 9 条数据要同时核对第 6 条基础和第 9 条例外。犯罪数据另查第 10 条授权及保障。未明确前不启用相关采集。','数据样式说明、使用目的、例外或授权依据','第 6、9、10 条');
 if(hasKind('child'))add('CHILD',1,'核实儿童服务与年龄要求','出现儿童相关字段','产品与法务','以同意为依据直接向儿童提供信息社会服务时，查成员国年龄规则和监护人授权验证。其他依据仍需儿童可读告知及保护。','年龄规则、授权核验和儿童告知样张','第 8、12 条');
 if(hasKind('camera','location','bio')||s.scene==='robot')add('SENSOR',1,'测试影像、位置和现场告知','存在现场传感器或轨迹线索','现场运营与研发','区分即时本地处理、录像、身份识别、后台回传。按区域关闭非必要功能，核查旁观者告知、权限和最短保存期。','设备配置、现场告知、无回传或受控回传测试','第 5、13、25、35 条');
 if(!p)add('BASIS',1,'确定依据并在收集点告知',s.purpose||'目的待明确','法务与产品','对各目的选第 6 条依据。企业签约不当然覆盖员工。正当利益要记录目的、必要性和权衡。按直接或间接来源确定告知时点，写明主体、用途、接收方、跨境、留存、权利与投诉方式。','依据对照表、必要时 LIA、当地语言告知及页面实测','第 6、7、12–14 条');
 if(p||s.vendor!=='no')add('DPA',1,p?'确认客户指令与分包授权':'查清受托方并落实 DPA',p?'作为处理者提供服务':options.vendor[s.vendor],'采购与法务','先辨别独立控制者。若属委托，书面约定指令、数据和人员类别、期限、保密安全、协助、审计、返还删除与再委托。按情形取得分包授权。2021/915 可作参考，另查跨境。','角色核查、适用时签署的 DPA 与分包清单','第 28 条',['gd','dpa']);
 add('ROUTE',s.route==='u'?0:1,'核对这一段数据流',options.route[s.route],'运维与法务',routes[s.route],'出口与接收主体、国家、可见字段、访问方式和实测记录','第 3、32、44 条',['flow','gd']);
 if(s.route==='third')add('TRANSFER',1,'选择传输机制并评估接收地','存在区外另一主体','跨境法务与安全','满足传输三条件后先核充分性范围。否则核第 46 条保障。拟用 2021/914 时核进口方该处理是否已受 GDPR 规制及双方角色，选适用模块，补附件，评估当地法律与实践、补充措施和暂停条件。第 49 条限特定情形。','充分性依据或适用工具、适用时 TIA 与测试记录','第 44–49 条，2021/914 第 14 条款',['adequacy','scc','flow']);
 if(yes('china'))add('CN',0,'独立评估中国数据出境','存在中国境内向境外提供的环节','中国法务与安全','识别重要数据、关基身份、接收方和年度去重人数，分普通与敏感。先查豁免及自贸区规则，再定安全评估、标准合同或认证。境外回流再出境需核是否引入境内个人信息或重要数据。另查告知、单独同意适用性和影响评估。','出境口径表、豁免或路径依据、适用的评估和手续凭证','第 16 号令第 2–8、10 条，个保法第 38、39、55 条',['cn','pipl']);
 if(s.dynamic.length)add('DYNAMIC',0,'核对脚本动态生成的字段','脚本中出现 '+s.dynamic.join('、'),'前端与测试','这些字段未计入静态表单。用虚构账号打开授权测试页，分别检查加载、操作和提交时的字段及请求。确认实际出现后，在字段页手动添加。','触发条件、提交字段与测试截图','第 5、25 条');
 if(yes('track')||s.tags.length||hasKind('online')||s.fields.some(f=>/attribution/i.test(f.label)))add('COOKIE',1,'验证拒绝追踪后的实际行为',s.tags.length?'源码含 '+s.tags.join('、')+'，执行状态待实测':yes('track')?'使用非必要追踪':'字段仅提示在线标识或归因，需查实际用途','增长与前端','先查终端读写是否严格必要或符合当地例外。需同意的标签默认阻断。分别测首次、拒绝、接受、撤回，核请求和本地存储。拒绝后仍可办理基本业务。','四种状态的网络记录、同意版本和撤回测试','ePrivacy 第 5 条第 3 款及当地法',['ep',...(s.market==='fr'?['frCookie']:s.market==='de'?['deCookie']:[]),'gd']);
 add('DPIA',high?0:1,high?'优先启动影响评估（DPIA）':'记录是否需要 DPIA',typical?'命中第 35 条第 3 款典型情形':high?'模板筛查记录了可能高风险':'按场景判断高风险，包括本地清单','控制者牵头，处理者协助','处理前评估高风险可能性。需要时描述处理与目的、必要性和比例、对个人的风险与措施。已设 DPO 时征求意见。采取措施后仍有高风险，处理前咨询主管机关。相似风险的同类处理可评估合并。','筛查理由、适用时的评估报告与残余风险决定','第 35、36 条',['gd','pia']);
 add('DPO',mustDpo?0:1,mustDpo?'核实指定数据保护官的义务':'记录 DPO 任命判断',mustDpo?'有第 37 条强制指定线索':'需结合核心活动、规模及本地法','管理层','分别核公共机构、核心活动所需的大规模定期系统监测、核心活动大规模处理特殊或犯罪数据，以及当地附加要求。符合时保障独立性、资源与无冲突，公布联络方式并通报主管机关。','适用判断、必要时的任命书与通知记录','第 37–39 条');
 add('ROPA',1,p?'建处理者活动记录':'建立处理活动记录（RoPA）',options.role[s.role],'隐私负责人',p?'逐客户记录控制者、受托处理类别、各方联系方式、传输与安全措施。':'记录主体、目的、人员和数据类别、接收者、第三国、删除时限及安全措施。角色不清时分别建表。少于 250 人仍核非偶发、风险及特殊或犯罪数据等例外限制。','已核实的活动记录或第 30 条第 5 款分析','第 30 条');
 add('SEC',1,'实测权限、保留与删除','上线前需要技术证据','研发与安全','用虚构账号检验最小权限、隔离、加密、备份恢复、到期清除和日志访问。记录失败项并复测。','权限矩阵、删除前后记录和恢复测试','第 5、25、32 条');
 add('RIGHTS',2,'演练一次权利请求','涉及个人数据时需可执行渠道','客服与法务',p?'按指令转交请求，协助客户检索、更正和删除，保留完成时间及范围。':'测试身份核验、查阅、更正、删除及拒绝理由。原则上收到后一个月内答复。复杂或数量多时可延长两个月，首月内通知并说明原因。直接营销反对须停止相应用途。','模拟工单、计时与回复留痕','第 12–22、28 条');
 add('INC',2,'演练泄露响应','发生泄露时分角色计时','安全与法务',p?'获悉后无不当延误通知控制者，保存时间线、范围和处置证据。':'记录全部泄露。除不太可能造成权利和自由风险外，无不当延误且可行时知悉后 72 小时内通报主管机关，迟延说明理由。高风险时另查个人通知及例外。','模拟事件时间线、风险判断、通知或不通知理由','第 33、34 条');
 return tasks.sort((a,b)=>a.phase-b.phase);
}
