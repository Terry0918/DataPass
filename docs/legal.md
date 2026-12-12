# 初筛规则的适用边界

核对日期 2026-12-12。法条为本版核对的适用规范，监管指南用于解释，工具与底稿只供操作参考。实际决定须按处理时点、主体、行业和当地法更新。以下是人工复核说明，具体分支见 [rules.js](../src/rules.js)。

| 判断 | 触发、例外与下一步 | 来源 |
|---|---|---|
| 地域与角色 | 查机构活动联系、定向向区内个人提供商品或服务、监测区内行为。网站能访问或标注 B2B 均不足以下结论。逐目的区分控制者、共同控制者、处理者。 | [GDPR 第 2–4、26–28 条](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng) · [EDPB 3/2018](https://www.edpb.europa.eu/system/files/documents/files/file1/edpb_guidelines_3_2018_territorial_scope_after_public_consultation_en_1.pdf) |
| 代表和 DPO | 第 3 条第 2 款触发时查第 27 条书面代表及例外。第 37 条独立核对公共机构、核心活动大规模定期系统监测、核心大规模特殊或犯罪数据。德国另核人员门槛及不受人数限制情形。 | [GDPR 第 27、37–39 条](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng) · [德国 BDSG §38](https://www.gesetze-im-internet.de/bdsg_2018/__38.html) |
| 数据与处理基础 | 逐目的查必要性和依据。普通照片不自动归入第 9 条。特殊类别另核例外，犯罪信息单列第 10 条。儿童同意年龄规则有特定适用条件。控制者及处理者分别核记录要求。 | [GDPR 第 5–10、12–14、25、30 条](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng) |
| 影响评估 | 第 35 条第 3 款列出的情形是强信号，未命中仍需按可能高风险和国家清单判断。相似高风险处理可评估合并。措施后仍高风险时考虑处理前咨询。 | [GDPR 第 35、36 条](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng) · [法国 CNIL 清单](https://www.cnil.fr/fr/listes-des-traitements-pour-lesquels-une-aipd-est-requise-ou-non) |
| 委托与传输 | 第 28 条协议处理委托关系。第五章依次核受规制的出口方、向另一主体提供数据、接收方在第三国或为国际组织。直接提交和同法人员工访问需核具体事实及后续流向。 | [2021/915](https://commission.europa.eu/publications/standard-contractual-clauses-controllers-and-processors-eueea_en) · [EDPB 05/2021 第 2 版，第 2 节](https://www.edpb.europa.eu/system/files/documents/2023-02/edpb_guidelines_05-2021_interplay_between_the_application_of_art3-chapter_v_of_the_gdpr_v2_en_0.pdf) |
| 传输工具 | 先核充分性决定适用对象和范围，之后查适当保障或严格限定的例外。考虑 2021/914 时先核进口方本次处理是否落在其适用范围，选模块并评估当地法律与实践、补充措施。 | [欧委会动态名单](https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en) · [2021/914 第 1 条及附件](https://eur-lex.europa.eu/eli/dec_impl/2021/914/oj/eng) |
| 追踪 | 终端存取查同意与严格必要等例外，后续个人数据处理另查 GDPR。页面源代码只能提供线索。 | [ePrivacy 第 5 条](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02002L0058-20091219) · [德国 §25](https://www.gesetze-im-internet.de/ttdsg/__25.html) · [法国 CNIL](https://cnil.fr/fr/cookies-et-autres-traceurs/que-dit-la-loi) |
| 运营 | 区分处理者与控制者的通知对象和时点。权利请求、事件、必要的个人通知、风险例外和决定理由需留痕。第 42 条认证是自愿机制。 | [GDPR 第 12、15–22、28、32–34、42 条](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng) |
| 中国出境 | 对境内向境外提供数据另开筛查。境外收集、入境再出境需核有无引入境内个人信息或重要数据。豁免三类机制时另查告知、同意与影响评估。工具未做人数口径计算或申报。 | [网信办第 16 号令第 2–8、10 条](https://www.cac.gov.cn/2024-03/22/c_1712776611775634.htm) · [个人信息保护法第 38、39、55 条](https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/bgt/art/2023/art_f374e8245320413181742e6d1baf4366.html) |

## 何时重新筛查

从本地服务转为境外运维、改用其他法人、增加画像、启用视频留存、将服务数据转作训练、增加目的国或变更合同角色时，先复制项目，保留旧结论版本并复核新增处理。销售排期是项目建议。工具不核产品准入、医疗或通信许可，不生成已签署合同或合规证明。
