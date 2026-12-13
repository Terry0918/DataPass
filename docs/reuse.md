# GitHub 选型笔记

核对日 2026-12-12。以官方仓库、README、许可证和分类文件为依据。检索词包括 GDPR compliance、records of processing、RoPA GDPR、privacy engineering、PIA、consent management。选取十二个项目，前三项随本项目运行，六项为技术参考，最后三项供对照公开法律文本。未开展生产安全审计。

| 项目与许可 | 值得学习 | 取舍与接入方式 |
|---|---|---|
| [Ethyca Fideslang](https://github.com/ethyca/fideslang) · [CC BY 4.0](https://github.com/ethyca/fideslang/blob/main/LICENSE) | 将数据类别、使用方式和主体分开描述。能用层级键把不同系统的 email 与客户邮箱对到一起。 | 内置锁定版本 85 个数据类别的键名表。应用仅为支持的中文类别建立映射，未覆盖的字段待定。未接入整套策略执行。 |
| [Papa Parse](https://github.com/mholt/PapaParse) · [MIT](https://github.com/mholt/PapaParse/blob/5.5.3/LICENSE) | 解析带引号或分隔符的列名，生成标准分隔表。 | 直接内置 5.5.3。按输入边界先截首行，避免解析客户数据行。导出增加公式前缀防护。 |
| [fflate](https://github.com/101arrowz/fflate) · [MIT](../vendor/fflate.LICENSE) | 浏览器本地生成标准 ZIP，可用于封装 OOXML 文档及组装压缩包。 | 使用 0.8.2 的 UMD 发行文件，只写入本项目构造的文件，不接收用户上传的 ZIP。 |
| [CNIL PIA](https://github.com/LINCnil/pia) · [GPL-3.0](https://github.com/LINCnil/pia/blob/master/LICENSE) | 从处理描述、必要性、比例、风险走到措施与评估。 | 深入评估时首选配套工具。把 04A 中的事实手动带到 [CNIL 官方软件](https://www.cnil.fr/en/open-source-pia-software-helps-carry-out-data-protection-impact-assesment)，回填评估版本与决定。没有自动导入或代签。 |
| [Klaro](https://github.com/kiprotect/klaro) · [BSD-3-Clause](https://github.com/kiprotect/klaro/blob/master/LICENSE) | 用服务清单管理选择和第三方脚本。 | 实站分支可试用。应先逐个核实标签、用途和默认状态，再按底稿 05D 测四种网络行为。仅展示弹窗无法证明阻断。 |
| [Presidio](https://github.com/data-privacy-stack/presidio) · [MIT](https://github.com/data-privacy-stack/presidio/blob/main/LICENSE) | 结合识别器、上下文和规则找自由文本中的个人信息。原 [Microsoft 地址](https://github.com/microsoft/presidio) 会重定向。 | 本版只取字段。正文检测可另做本地隔离服务，用虚构中英文样本按字段评估漏报与误报，不将原文带回工作台。 |
| [GDPR Registry](https://github.com/pluribus-one/gdpr-registry-app) · [AGPL-3.0-or-later](https://github.com/pluribus-one/gdpr-registry-app/blob/master/LICENSE) | 按层级组织处理活动、生成报告。 | 本版采用一项目一活动、分角色导出。团队共享时先梳理资产和授权，若修改或部署其代码需按具体用法核对 AGPL 义务。 |
| [GLPI GDPRRoPA](https://github.com/yild/gdprropa) · [GPL-3.0](https://github.com/yild/gdprropa/blob/master/LICENSE) | 让处理活动贴近现有资产管理。 | 适合已有 GLPI 的企业评估。按资产编号维护系统负责人，导入前复核插件版本和字段语义。 |
| [Fides](https://github.com/ethyca/fides) · [根目录 Apache-2.0](https://github.com/ethyca/fides/blob/main/LICENSE) | 用机器可读清单表达隐私行为，从数据地图延展到流程执行。 | GitHub 页面显示 2026-08-28 归档。本版独立使用 Fideslang，免去平台部署和服务依赖。许可证结论仅限核对的仓库文件。 |
| [General Legal, PC](https://github.com/General-Legal/legal-templates) · [CC0 1.0](https://github.com/General-Legal/legal-templates/blob/bac15c1ec456f813e806907bcbcb1d469ddab256/LICENSE) | 对照 GDPR 和美国政策的两套表格 | 分开欧洲用途与依据、美国的披露与出售或共享。核实企业所在地和受众 |
| [Automattic](https://github.com/Automattic/legalmattic) · [CC BY-SA 4.0](https://github.com/Automattic/legalmattic/blob/79db26dbedd0d7fc61f55b0f730f9f06898fbc65/README.md) | 数据按来源和可见范围组织 | B01 分开主动提交、自动采集、间接来源和用户公开内容 |
| [Basecamp](https://github.com/basecamp/policies) · [CC BY 4.0](https://github.com/basecamp/policies/blob/05fb1f9ddaaf604fc5816990fa66f3ffd7f0a462/LICENSE.md) | 产品政策中的账户和备份 | 在 B01 核对权限、注销与备份清理的实际承诺 |

[公开范本对照](privacy-sources.md)列出这三组上游材料的固定版本、两份 CNIL 示例和法规依据。

## 学习顺序

第一次接触字段盘点，可以先[对照上游示例和酒店工单](fields.md)，再做下面的练习。

1. 先看 [分类原表](../vendor/data_categories.json)，用 [示例](../examples/fields.csv) 跑一次。观察 email 对应 user.contact.email。判断依据是列名，实际用途和接收方要另外查。
2. 选酒店机器人，勾选大规模系统监控公共区域。比较 DPIA 与 DPO 任务的触发条件，再把访问主体从同一公司员工改成区外服务商，查看新增传输底稿。
3. 选外贸询盘，打开非必要追踪，下载执行底稿。前端可以按 05D 四种状态验证。用拒绝后的真实网络记录判断脚本是否仍触发。

## 如何避免重复开发

目前缺口在跨部门收件、分流和复核。先用本页把场景、字段、角色和跨境问题整理成底稿。深入评估沿用 CNIL 工具，站点追踪交给同意管理组件，内容识别放入隔离环境。若要升级为多人版，再评估复用现有台账系统，先设计好权限、审计、数据删除和导入导出，逐项验证后才接真实数据。
