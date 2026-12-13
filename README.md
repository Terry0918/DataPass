# 渡数 DataPass

**给准备进入欧洲市场的企业和律师用的中文 GDPR 工作台。** 从一笔业务开始，按步骤核对个人数据、处理目的和接收方，填写执行底稿，再查看初筛结论、待补材料及人工复核意见。

[下载当前项目 ZIP](https://github.com/Terry0918/DataPass/archive/refs/heads/main.zip) · [下载 42 份外文 Word](https://github.com/Terry0918/DataPass/raw/refs/heads/main/DataPass-42-Languages.zip) · [下载 50 份中文 Word](https://github.com/Terry0918/DataPass/raw/refs/heads/main/DataPass-50-Word.zip) · [选型和起草指南](docs/templates.md) · [版本记录](CHANGELOG.md)

当前主分支为 **1.4.0**。解压后双击 `index.html`。历史发行版 v1.0.0 不含模板库。

无需安装或登录。建议用桌面版 Chrome 或 Edge 打开，页面离线运行。

![DataPass 企业填报与律师访谈入口](docs/start.png)

## 第一次盘点字段

选「开始填报」或「开始访谈」，进第 2 步。拿一张空白表单，只写每列的标题。比如填「房号」或 `room_number`，不用填写住客实际住在哪个房间。点列名会看到该找谁核实、追问什么。没有表格也可以点「手动添加」勾选示例，再补上自己系统特有的字段。

[跟着酒店维修工单做一遍](docs/fields.md) · [查看 Fideslang 原例](https://ethyca.github.io/fideslang/resources/dataset/) · [12 个项目和使用范围](docs/reuse.md)

## 第一次接 DPIA 项目

[从第一通访谈到复审](docs/dpia.md) · [各市场要求与来源](docs/markets.md) · [下载法国酒店教学案例和空白表](https://github.com/Terry0918/DataPass/raw/refs/heads/main/DataPass-DPIA.zip)

点「开始学习」，通过 8 节课、8 个虚构场景和 25 组离线问答练习。点「查各国要求」，按实际处理地、业务和个人所在市场核对原文。83 个入口包含国家、地区和美国州，其中 30 个采用欧洲经济区共同规则，24 个有专项资料，29 个保留为待核线索，未作逐国全面法律审查。

点「直接做评估」从范围、数据流走到判断、必要性、风险、复测、决定和复审。可单独导出筛查记录、含未决项的评估 Word、待办与合作询问清单。登记姓名不等同于签字或认证。

页面上方有「返回上一页」和「首页」。浏览器返回也能退到上一视图。查看虚构报价案例不会替换正在填写的项目。离开页面前请先保存 JSON。

![DPIA 课程示例](docs/dpia.png)

## 只想先看隐私政策？

[下载 7 份完整政策和 7 份表单短告知](https://github.com/Terry0918/DataPass/raw/refs/heads/main/DataPass-Privacy.zip) · [逐项对照公开范本、许可和适用条件](docs/privacy-sources.md)

打开「模板库」的 B01，填第一项用途，再展开「按用途补充明细表」选择订单、营销等业务。中文及欧洲工作稿列数据、依据、接收方与保存期限。美国工作稿区分商业目的披露和出售或共享。下载 Word 后还能直接修改表格。

点「对照收集时短告知」检查 B03 的表单提示。两份材料都有「对照公开范本与法规」入口。专包从下方两套 Word 中选出 14 份空白稿，不包含当前项目的填写内容。

## 去美国还是欧洲，该准备哪种语言？

点「模板库」，选销售地区、主要读者和日常对客语言，再点「生成隐私政策、用户协议和询盘告知」。例如选择含加州的美国业务并勾选英语和西班牙语，可一次下载 6 份 Word。中文和外文分开，企业自填内容在「核译项目事实」中逐项确认。没有上传或云端翻译。

| 外文工作稿 | 覆盖范围 |
|---|---|
| 欧洲 · 36 份 | 英、法、德、西语各 9 份，涵盖 B01 至 B09。需按当地规则补充 |
| 美国 · 6 份 | 英、西语各 3 份，涵盖 B01 隐私政策、B02 服务条款和 B03 收集时告知。与欧洲底本分开 |
| 其他组合 | 下载内部翻译核对单。没有内置译稿时不自动替换为其他国家版本 |

[语言选择和法源研究](docs/languages.md)解释 GDPR 告知与消费者条款、当地强制信息、加州披露和企业签约的区别。原有 50 份中文稿保留，选地区不会把欧洲 GDPR 初筛变成美国州法评估。对外使用前请核对实际页面、权利入口和适用法律。

![语言推荐与三件套](docs/languages.png)

## 想直接拿到一套材料

1. 点「模板库」。按实际情况回答谁决定用途、是否委托他人处理、是否可能高风险、谁能访问数据。涉及区外另一主体时，继续核实充分性、保障工具和双方角色。
2. 点「一键选推荐」，或直接选立项分标、网站上线、委托处理、影响评估、传输调查、泄露应对、销售税务七种套装。可以搜索或单独勾选。
3. 选中标题，打开「补全这份材料」。标为「共用」的值可在同一项目跨文件使用。未核实的项目留作黄色【】。下载单份 Word，或点「生成所选中文包」带走全部草稿和目录。
4. 需要下次继续填时，点右上角「保存项目」。将来通过「打开项目」载入 JSON，再进模板库。

| 分类 | 数量 | 典型文件 |
|---|---:|---|
| 立项与分工 | 7 | 访谈、索取资料邮件、A03 分标与验收、两种 RoPA |
| 隐私与用户条款 | 9 | B01 隐私政策、B02 用户协议、表单告知、Cookie、订阅、App 权限 |
| 供应商与数据协议 | 6 | C01 DPA、委托说明、安全措施、分包、共同控制与独立共享 |
| 影响评估 | 5 | D01 筛查、D02 DPIA、LIA、特殊数据、事前咨询 |
| 跨境与 SCC | 13 | 三条件、充分性、四模块说明、三份附件工作稿、E11 TIA、调查函和中国出境 |
| 权利与运营 | 8 | 权利回复、删除、事件计时及通知、DPO 和区内代表 |
| 税务资料 | 2 | 欧盟 VAT 事实表、OSS／IOSS 路径与对账 |

![选择模块并预览 SCC 填写说明](docs/catalog.png)

上表为 50 份可修改的中文工作稿。SCC 配套材料须与[欧委会正式文本](https://commission.europa.eu/publications/publications-standard-contractual-clauses-sccs_en)配合使用。税务部分供顾问核对资料，不自动判税、报税。具体适用条件、相反案例与法源见[选型和起草指南](docs/templates.md)。

## 第一次用，先试这笔询价

1. 选择「看看外贸询盘示例」。里面的市场、主体、字段和凭据均为虚构。
2. 打开「修改数据流」，把“个人直接提交给区外企业”改成“区外另一家公司或机构能查看或接收”。
3. 到「确认与复核」生成分析。查看新增的传输机制任务和底稿，核对是否真的有另一接收主体。切换选项就能比较两种情形。
4. 点击「新建」开始自己的项目。每份文件记录一个目的、一段传输。新增目的、国家、接收方或重要版本时分别存档。

## 谁来填

| 企业经办人 | 律师或合规人员 |
|---|---|
| 选择场景、市场和要办的事，填涉及人群 | 可以直接开始访谈，也可以从企业交来的 JSON 继续 |
| 按实际业务修正示例字段，说明资料流向和第三方 | 分清各方控制、共同控制与受托关系，检查处理依据和传输安排 |
| 在底稿里逐条填事实与证据索引。没把握就留待核实 | 查看对应材料，记录排除理由、逐项批注、复核人、日期、理由及使用限制 |
| 保存项目，把文件通过获准的安全渠道交接 | 生成报告，按责任人跟进任务。修改关键事实后重审原意见 |

![一条虚构底稿的填写与复核](docs/worksheet.png)

## 读懂结果

- **系统初筛** 列出资料缺口和优先处理事项。点击「看依据」展开具体做法、验收材料、法规和监管指南。
- **人工复核** 记录填写人对补件、暂缓或限定试点的意见。填写身份只是操作视图，没有账号校验或电子签名。
- **执行底稿** 有事实和证据索引才计为已记录。不适用须说明理由。内容变化后保留旧记录并要求重新核对。
- **行动清单** 按先核实、启用前和持续管理分类。登记任务须填写证据索引。项目进度不代表监管认可、合规认证或上市许可。

## 如何保存

| 文件 | 用途 |
|---|---|
| 项目 JSON | 上限 4 MiB。保存选择、译文与源字段快照。继续填写或交接。旧版 JSON 可打开，再保存时升级为新格式。请保留旧文件。 |
| 单件 DOCX / 批量 ZIP | 可编辑工作稿，批量包附各份缺项、用法和法源索引。空白版不带项目内容。 |
| 初筛报告 Markdown / 打印 PDF | 面向负责人，展示分析、处理范围、复核状态和行动清单 |
| 执行底稿 CSV | 项目组逐项核实，包含已填事实、证据与复核批注 |
| 字段表、活动记录草稿、任务表 CSV | 产品、运维、法务分工使用。CSV 不是项目恢复文件。 |

**关闭网页前点「保存项目」并确认文件已下载。** 没有服务端或自动保存。文件为明文，建议用证据编号代替个人资料，妥善管理下载目录。项目交接会包含所有批注，向外部人员共享前应核对内容。不要上传真实文件到公开 Issue。

## 数据范围与限制

- 仅在浏览器内处理。页面不自动联网，点击外部文档会打开相应网站。可手填或导入 [示例表头](examples/fields.csv)。UTF-8 CSV / TSV 只解析第一物理行，表头上限 64 KiB。最多 250 个去重字段。
- 本地 HTML 限 5 MiB，仅分析静态表单的 name、部分脚本字面量和追踪线索。不会运行导入网页。动态字段、复杂属性、后端、第三方请求需以实测为准。Fideslang 分类键和中文匹配建议均需人工确认。
- 当前支持外贸询盘、电商、应用与 SaaS、酒店机器人、健康服务和自定义场景。以 GDPR 为主，含法国与德国的部分属地规则、中国数据出境提示。仅作项目初筛，行业、国家、产品许可及最终法律结论需另行核实。
- 法源核对日为 2026-12-12。规则不会自动更新。详见 [法源与例外](docs/legal.md) 和 [GitHub 选型研究](docs/reuse.md)。

## 本地开发与验证

使用 Node.js 22 或 24，不需安装 npm 依赖。

~~~sh
node build.cjs
npm test
~~~

浏览器测试另需 Python 3、Playwright 和 Chromium。安装依赖后可离线运行。只使用随库虚构输入。

~~~sh
python -m pip install playwright
python -m playwright install chromium
python tests/browser.py reports/classic
python tests/guided.py reports/guided
python tests/materials.py reports/materials
python tests/languages.py reports/languages
python tests/privacy.py reports/privacy
python tests/studio.py reports/studio
python tests/fields.py reports/fields
~~~

构建器校验第三方文件，生成市场索引 docs/markets.md、index.html、DataPass-50-Word.zip、DataPass-42-Languages.zip 、DataPass-Privacy.zip 和 DataPass-DPIA.zip。隐私政策表格和来源见 src/privacy.js。语言规则见 src/language.js，外文工作稿见 src/local-*.js。选型规则见 src/template-engine.js，文档导出见 src/word.js。规则见 src/rules.js，初筛和复核状态见 src/assessment.js，工作底稿见 src/kit.js，用户引导见 src/guide.js 与 src/navigation.js。请修改源文件后重新构建。CI 校验构建一致性和规则，浏览器测试由发布前本地执行。

欢迎贡献有来源、地域和核对日期的规则，附触发条件、反例、未知输入处理和测试。请阅读 [贡献说明](CONTRIBUTING.md)。

## 致谢

感谢以下开源项目及其维护者。特别感谢 **Ethyca / Fideslang** 提供可复用的隐私分类体系，以及 **Matthew Holt 与 Papa Parse 贡献者** 提供浏览器表格处理能力。感谢 **Arjun Barrett 与 fflate 贡献者** 让离线 Word 和 ZIP 打包得以实现。

### 随本项目直接使用

- [Ethyca Fideslang](https://github.com/ethyca/fideslang) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。从固定版本的分类表中提取 85 个分类键与英文名，DataPass 补充中文显示和字段匹配规则。
- [Papa Parse](https://github.com/mholt/PapaParse) · MIT。使用 5.5.3 解析 CSV 表头和生成本地导出文件。

- [fflate](https://github.com/101arrowz/fflate) · MIT。使用 0.8.2 生成 Word 文件与批量压缩包。

### 设计参考与可配合使用的项目

感谢 [CNIL PIA](https://github.com/LINCnil/pia) 的影响评估实践、[Klaro](https://github.com/kiprotect/klaro) 的同意管理思路、[Presidio](https://github.com/data-privacy-stack/presidio) 的内容识别方法、[GDPR Registry](https://github.com/pluribus-one/gdpr-registry-app) 和 [GLPI GDPRRoPA](https://github.com/yild/gdprropa) 的活动记录设计，以及 [Fides](https://github.com/ethyca/fides) 的隐私工程实践。这六个项目未打包或接入运行环境，致谢不表示其作者为本项目背书。

感谢 [CNIL PIA](https://github.com/LINCnil/pia) 的结构示范，以及 [英国 ICO](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/how-do-we-do-a-dpia/) 和 [EDPB](https://www.edpb.europa.eu/about-edpb/our-members_en) 发布的操作指引与监管目录。教学案例为独立创作，未打包 PIA 源码。实际采用范围见[实务说明](docs/dpia.md)。

### 隐私政策的公开范本

感谢 [General Legal, PC](https://github.com/General-Legal/legal-templates) 以 CC0 公开 GDPR 及美国模板，感谢 [Automattic](https://github.com/Automattic/legalmattic) 和 [Basecamp](https://github.com/basecamp/policies) 公开产品政策，以及法国 [CNIL](https://www.cnil.fr/fr/exemples-de-formulaire-de-collecte-de-donnees-caractere-personnel) 提供告知实例。我们借鉴了章节组织、按用途对照和分层提示的做法。草稿由 DataPass 自行起草，未经上述机构审定。详见[原件、许可证和采用范围](docs/privacy-sources.md)。

原创代码采用 [MIT](LICENSE)。第三方数据及代码保留各自许可，详见 [NOTICE](NOTICE.md)、[源文件与哈希](vendor/sources.json)。离线页面的「开源与依据」也可查看许可原文。

## 关于作者

我是**黄泰瑜律师**，关注企业出海中的个人信息保护与数据跨境合规。

我做 DataPass，希望企业和律师第一次接手合规项目时，就能从一笔具体业务入手，弄清楚收集了哪些数据、谁能看到、有哪些风险，以及怎样验证整改是否有效。

欢迎交流 GDPR 合规、数据保护影响评估（DPIA）和项目合作，也欢迎告诉我你在使用中遇到的问题。

**微信与电话同号**　13580920607

扫码添加我的微信，交流项目使用和合作。

<img src="docs/wechat.png" width="260" alt="黄泰瑜律师的微信好友二维码">
