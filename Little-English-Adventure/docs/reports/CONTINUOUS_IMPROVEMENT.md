# 持续迭代交付报告

完成整理：2026-12-03（上海客户端日期）。本次为原项目增量改进，保留旧功能与公开 URL。以下是可复核工程结果，不是成熟度或教育效果认证。

## 本轮选定的三个问题
1. **音频真实性与可审计性**：1,110 条映射有稳定 Audio ID、角色、口音、时长、文件哈希、来源、许可和 pending-human-listening 状态。对两条接近 / 超出满幅的英音实测衰减重编码，保留原峰值调查与校准记录。20 段对白 / 反馈 / 物品 / 分支 / 回忆 / 亲子表达的双口音抽样包可由成人逐段听审。
2. **家庭共享设备记录混用**：四档案，旧版迁移，家长 PIN 共用，其余偏好与记录隔离。旧异步回调不能写到另一个孩子；多页面覆盖被阻止；存储失败提示；损坏原文留存。导出不含 PIN / 录音，彻底删除覆盖所有学习副本。
3. **只记固定图片、缺真实迁移回应**：第一集红气球与第二集红苹果复现 red；结尾播放 Find something red.，在随机排列的新物品中选择。只有之前在另一故事听过同概念且实际回应，才记跨故事回应；独立与提示后分开计，不推断掌握。

## 继续完成的第二轮
- 将首集播放器复用到第二集，六幕小贩中心真实点餐 / 送水 / 水果分支 / 结局，二次退出续播与错误恢复可用。
- 修正翻页 / 自报动作当作答对；成功听音只计接触；反馈音频失败不提前记成功。
- 被动重听不延后复习；实际回应或首次接触决定复习锚点；成功按上海日历天累计。
- 增加 ESLint、axe DOM 语义、家庭 / 迁移 / 音频失败 / 回忆测试。
- 真实手机点按发现米饭遮住送水光圈，已移动光圈并提高点击层级；实测中心命中桌面，顺利进入第五幕。
- 横屏可选回忆按钮与标签补足触控高度，短屏允许滚动。原有功能回归保留。

## 实际执行的检查
| 检查 | 结果与边界 |
|---|---|
| TypeScript | npm run check 通过，构建内再次检查通过 |
| ESLint | npm run lint 通过，src / scripts / public/quality 零警告；不是对所有文档和测试文件的 lint |
| Unit / Integration | npm test：12 文件、91 项通过；含旧六集×三级别、首集、新加坡分支、音频失败、家庭隔离 / 删除 / 配额 / 冲突、复习 |
| Accessibility | axe-core 在 jsdom 的两项场景测试通过（首页、级别、播放、家庭数据控件）；关闭无法测像素的 color-contrast，不等于 WCAG 全验收 |
| Production Build | Vite 7.3.8 正式构建通过；59 模块；主 JS 433.94 kB / gzip 142.13 kB，CSS 78.63 kB / gzip 17.99 kB |
| Audio coverage | 1,110 所需映射 / 1,106 MP3 / 22.56 MiB，无缺失 |
| MP3 decode | 每个 MP3 经 FFmpeg 解码成功；不代表发音合格 |
| Audio ledger | 1,110 唯一 ID，样本 20 段×两口音、四个角色、至少五种使用类型，哈希与音量数据检查通过 |
| Audio technical audit | reviewId 03eeeac31d06cab80c26，抽样阈值异常 0；人工听审 NOT PERFORMED |
| PWA | 128 文件、离线导航、缓存复用、仅清本 App 缓存、不拦 POST / 外站、音频 Range 206 模拟通过 |
| Browser E2E | 通过 CUA 的 Playwright / 原生点击操作真实构建；不是独立 Playwright CLI / CI 测试套件 |
| Performance | 测得构建体积；未测 LCP / CLS / INP / FPS，不报告性能达标 |
| Privacy / safety | 代码检查未加入广告 / 追踪 / 云录音；无前端服务密钥；家长防误触和彻底删除有自动测试，非独立安全审计 |

## 真实浏览器证据
最新构建在 390×844 下进行第二集流程：英音 → 错选面条 → 选米饭 → 送水。发现遮挡后修复并刷新，确认“从第 4 幕继续”，再次真实点按送水成功。光圈 67.35×48px，elementFromPoint 中心命中目标按钮。改为美音后选择香蕉，结尾实际运行对应分支。

红色回忆先选错 / 用提示，再选苹果；图序排列完整完成。回忆卡约 91×98px。844×390 横屏舞台约 401×232px，页面宽度 844 无水平溢出；768×1024 平板检查学习足迹。记录明确显示“跨故事画面回应：无提示 0 次，借助提示 1 次”，刷新仍保留。重玩星星仍为 6，无重复领取。浏览器 error / warn 日志为空。

成人审核页真实英音 HTMLAudio 进入 readyState 4，duration 2.295s，currentTime 增长，source 指向实际 MP3。没有填写任何“人工通过”结论。截图见 testing/screenshots/transfer-record-tablet.jpg；前轮手机 / 平板 / 横屏舞台截图亦保留。

最终补查：844×390 下两个可选回忆按钮实测高度均为 48px，观看模式六幕完整完成；截图见 testing/screenshots/lunch-landscape-final.jpg。该次浏览器 error / warn 仍为空。

家庭创建、切换、存储异常、彻底删除在 jsdom 中用测试数据验证；未在真实用户浏览器设置 / 更改家长 PIN 或删除记录。真实设备权限弹窗、麦克风和扬声器质量未验收。

## 修改范围
- 共用故事 / 新加坡场景：StoryPlayer、StoryBoundary、HawkerArt、StoryWorlds、luna-lunch、model、相关 CSS。
- 家庭与持久化：family、FamilyContext、FamilyProfiles、App、progress。
- 教育记录：pilot、recall、storyRecords、StoryLearningReport、Activities。
- 音频与离线：audio、audio-catalog、audit-audio、normalize-audio、build-sw、MP3 / manifest / 审核页面。
- 测试：新增 reusable-story、navigation、family、exposure、review-schedule、accessibility、audio-ledger；保留旧回归。
- 文档：四份持续状态、README、资源 / 音频 / 架构 / 课程和本报告。

## 不宣称完成
人工双口音审核、独立音素、真实儿童学习效果、iPad / Android / 硬件麦克风、读屏、Web Vitals、12 集新标准内容、三级新脚本、IndexedDB / 导入向导 / 逐集缓存管理未完成。当前原始录音在内存，清站点数据会丢本机学习记录。大陆具体网络地域访问尚未实测；学习素材同源，无运行时教学 CDN 依赖。

公开站点沿用 https://little-english-adventure-milo-2711.bushypaint16.chatgpt.site 。此报告描述通过测试的候选源码；具体保存版本 / 部署回执写入工作区发布记录，不用改文档冒充部署成功。
