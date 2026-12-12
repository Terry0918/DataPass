# 渡数 DataPass

**给准备进入欧洲市场的企业和律师用的中文 GDPR 工作台。** 从一笔业务开始，按步骤核对个人数据、处理目的和接收方，填写执行底稿，再查看初筛结论、待补材料及人工复核意见。

[下载离线版 HTML](https://github.com/Terry0918/DataPass/releases/latest/download/DataPass.html) · [下载完整项目 ZIP](https://github.com/Terry0918/DataPass/releases/latest/download/DataPass.zip) · [查看版本记录](CHANGELOG.md)

无需安装或登录。用桌面版 Chrome 或 Edge 打开下载的 HTML 即可。源码包解压后也可以直接打开 index.html。

![DataPass 企业填报与律师访谈入口](docs/start.png)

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
| 项目 JSON | 继续填写或交接。旧版 JSON 可打开，再保存时升级为新格式。请保留旧文件。 |
| 初筛报告 Markdown / 打印 PDF | 面向负责人，展示分析、处理范围、复核状态和行动清单 |
| 执行底稿 CSV | 项目组逐项核实，包含已填事实、证据与复核批注 |
| 字段表、活动记录草稿、任务表 CSV | 产品、运维、法务分工使用。CSV 不是项目恢复文件。 |

**关闭网页前点「保存项目」并确认文件已下载。** 没有服务端或自动保存。文件为明文，建议用证据编号代替个人资料，妥善管理下载目录。项目交接会包含所有批注，向外部人员共享前应核对内容。不要上传真实文件到公开 Issue。

## 数据范围与限制

- 仅在浏览器内处理。页面不自动联网，点击外部文档会打开相应网站。可手填或导入 [示例表头](examples/fields.csv)。UTF-8 CSV / TSV 只解析第一物理行，表头上限 64 KiB。最多 250 个去重字段。
- 本地 HTML 限 5 MiB，仅分析静态表单的 name、部分脚本字面量和追踪线索。不会运行导入网页。动态字段、复杂属性、后端、第三方请求需以实测为准。Fideslang 分类键和中文匹配建议均需人工确认。
- 当前支持外贸询盘、电商、应用与 SaaS、酒店机器人、健康服务和自定义场景。以 GDPR 为主，含法国与德国的部分属地规则、中国数据出境提示。仅作项目初筛，行业、国家、产品许可及最终法律结论需另行核实。
- 法源核对日为 2026-12-12。规则不会自动更新。详见 [法源与例外](docs/legal.md) 和 [GitHub 选型研究](docs/reuse.md)。

## 致谢

感谢以下开源项目及其维护者。特别感谢 **Ethyca / Fideslang** 提供可复用的隐私分类体系，以及 **Matthew Holt 与 Papa Parse 贡献者** 提供浏览器表格处理能力。

### 随本项目直接使用

- [Ethyca Fideslang](https://github.com/ethyca/fideslang) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。从固定版本的分类表中提取 85 个分类键与英文名，DataPass 补充中文显示和字段匹配规则。
- [Papa Parse](https://github.com/mholt/PapaParse) · MIT。使用 5.5.3 解析 CSV 表头和生成本地导出文件。

### 设计参考与可配合使用的项目

感谢 [CNIL PIA](https://github.com/LINCnil/pia) 的影响评估实践、[Klaro](https://github.com/kiprotect/klaro) 的同意管理思路、[Presidio](https://github.com/data-privacy-stack/presidio) 的内容识别方法、[GDPR Registry](https://github.com/pluribus-one/gdpr-registry-app) 和 [GLPI GDPRRoPA](https://github.com/yild/gdprropa) 的活动记录设计，以及 [Fides](https://github.com/ethyca/fides) 的隐私工程实践。这六个项目未打包或接入运行环境，致谢不表示其作者为本项目背书。

原创代码采用 [MIT](LICENSE)。第三方数据及代码保留各自许可，详见 [NOTICE](NOTICE.md)、[源文件与哈希](vendor/sources.json)。离线页面的「开源与依据」也可查看许可原文。

## 本地开发与验证

使用 Node.js 22 或 24，不需安装 npm 依赖。

~~~sh
node build.cjs
node tests/rules.cjs
~~~

浏览器测试另需 Python 3、Playwright 和 Chromium。安装依赖后可离线运行。只使用随库虚构输入。

~~~sh
python -m pip install playwright
python -m playwright install chromium
python tests/browser.py reports/classic
python tests/guided.py reports/guided
~~~

构建器校验第三方文件并生成 index.html。规则见 src/rules.js，初筛和复核状态见 src/assessment.js，工作底稿见 src/kit.js，用户引导见 src/guide.js 与 src/navigation.js。请修改源文件后重新构建。CI 校验构建一致性和规则，浏览器测试由发布前本地执行。

欢迎贡献有来源、地域和核对日期的规则，附触发条件、反例、未知输入处理和测试。请阅读 [贡献说明](CONTRIBUTING.md)。
