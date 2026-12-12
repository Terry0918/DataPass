'use strict';
function workedExample(){
 const d=draftLab();d.market='FR';
 Object.assign(d.notes,{
 scope:'教学假设 · 法国某连锁酒店拟在 36 家门店大堂部署配送机器人。只评估持续记录访客影像用于排障的功能。日志再训练另案。拟用真实数据前先评估。',
 actors:'酒店集团决定记录目的和范围，服务商仅按书面指令维护。若服务商独自留样训练，另行核定角色与依据。',
 law:'假设法国机构活动适用 GDPR。核第35条第3款(c)、第36、37条和 CNIL 清单。另查当地视频、劳动及场所许可。示例没有取得许可。',
 flow:'公开大堂访客及员工 → 摄像头连续采集影像 → 本地设备 → 工单附件 → 限定维修席位。假设全天监测、每店日均数百人。人数为练习设定。',
 life:'原提案保留完整影像 30 天，理由不足。拟只留故障代码，关闭原图和云端备份。核外包账号和跨境访问后另作决定。',
 flowProof:'教学索引 EX-F01 数据流示意、EX-C02 合成工单。无真实住客记录。',
 rule:'按题设已达到大规模系统监控公众可进入区域，完整评估须先于实施。查当地清单只作补充。尚未排除专门许可。',
 officer:'分别核酒店与维护方的核心活动及任命义务。不能因大堂监控触发评估就推定客房经营的核心业务是监控。题设酒店已有 DPO，已征询。',
 basis:'拟核正当利益与利益平衡。目前未证明录像必要性。需另备显著提示、详细告知、查阅与反对入口、受托协议和留存规则。不得按此提案直接运行。',
 less:'用无图错误码可处理多数故障。建议先取消常态录像，只有无法重现的故障才论证个别、限时、遮挡的采集。新方案另测。',
 voices:'模拟 DPO 建议取消全时记录。模拟前台员工反对保留人脸。采纳停用建议，待访客代表意见及替代方案测试。',
 consult:'旧方案停止。若仍拟开展且采取措施后仍有高风险，处理前按第36条咨询主管机关。当前未提交、无监管回执。',
 limit:'不开放真实旅客录像。只允许隔离环境合成测试。重启条件为新方案复评、权限复测、法源核实和控制者书面决定。',
 signed:'模拟控制者项目负责人 · 教学版 01 · 2026-12-13 · 仅记录暂缓决定。',
 review:'演示排期 2026-12-20 由产品与隐私负责人复查。新增远程访问、训练或场所变化即重新筛查。',
 proof:'可给采购方一页删减说明，写明停用的功能和已测版本。不得对外称已获认证。',
 partner:'请法国律师核场所监控与劳动程序，明确许可时点及材料。仅交脱敏数据流和待核问题，先约定工作范围及费用。'
 });
 d.signals=[2,4,6];d.answers={listed:'u',overall:'yes',localDpo:'u'};
 d.risks=[{harm:'支持人员转发原始截图，持有者可据此定位住客。',likelihood:'high',severity:'high',before:'覆盖多店并连续采集，所有工单都可能复制附件。',measure:'遮挡人脸与房号，关闭默认截图并缩小权限。',owner:'运维负责人 · 试点前完成',retest:'演示 EX-T03，2026-12-13。使用合成画面，普通查看已遮挡，历史导出样本仍见原图。',test:'fail',afterChance:'medium',afterHarm:'high',residual:'high',why:'旧导出路径仍复现。暂停原方案，清理历史副本并重新测。'},
 {harm:'员工手机通知显示客户姓名，旁人能看到住宿信息。',likelihood:'medium',severity:'high',before:'工单通知会在锁屏重复出现。',measure:'锁屏只显示任务码，登录后按角色显示详情。',owner:'客户端负责人 · 模拟版 01',retest:'演示 EX-T04，合成账号收到消息，只见任务码。无权限账号打不开详情。',test:'pass',afterChance:'low',afterHarm:'medium',residual:'low',why:'两条测试路径均不显示姓名。仍需每次升级后回归。'}];
 return d;
}
function marketText(list){
 const out=['DataPass · 各地影响评估与岗位核查 · 2026-12-13','按项目实际适用法核对。待核仅提供检索线索。链接按核对日记录，非实时更新。'];
 for(const m of list)out.push('\n# '+m.name+' · '+m.tier,...countryQuestions(m).map(([q,a])=>q+'\n'+a),...m.keys.map(k=>authorities[k].join('　')));
 return out.join('\r\n\r\n');
}
function studioBundle(){
 const files={},all=Object.values(markets);
 files['00 从哪开始.txt']=fflate.strToU8('\uFEFF先读 01 的法国酒店演练。按 02 查市场，按 03 完成筛查和岗位核对。需要完整评估再用 04，残余高风险另核 05。完整课程、逐项填写和保存请用 index.html。示例纯属虚构，请勿交客户充当实际证明。\\r\\n参考 CNIL PIA、英国 ICO 步骤和 EDPB 指引。均为独立起草的内部工作稿。'.replace(/\\r\\n/g,'\r\n'));
 const example={};example.name='教学案例 · 法国酒店配送与排障';example.studio=workedExample();
 Object.assign(example,{publicArea:'yes',special:'no',scoring:'no',gov:'no',monitor:'u'});
 files['01 教学案例 法国酒店排障.docx']=wordDoc(assessmentDoc(example),null);
 files['02 各市场八问及来源.txt']=fflate.strToU8('\uFEFF'+marketText(all));
 for(const [id,file] of [['D01','03 评估筛查'],['D02','04 影响评估报告'],['D05','05 事前咨询']])files[file+'.docx']=wordDoc(templateById(id),null);
 files['06 合作与背书.txt']=fflate.strToU8('\uFEFF'+badges.map(([t,b,keys])=>[t,b,...keys.split(' ').map(k=>authorities[k].join('　'))].join('\r\n')).join('\r\n\r\n'));
 return archiveDocs(files,0,null);
}
