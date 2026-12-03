# Little English Adventure

在原 React / TypeScript / Vite PWA 上持续迭代的儿童英语启蒙项目。当前有两集精修动画故事：上海公园 **Momo’s Lost Red Balloon** 七幕、新加坡小贩中心 **Luna’s Lunch Adventure** 六幕。保留旧六集、六主题 36 词、五种活动与三篇听读故事；尚未达到新标准 12 集的成熟版目标。

[打开公开分享网页](https://little-english-adventure-milo-2711.bushypaint16.chatgpt.site) · 无账号，拿到链接即可访问。进度只保存在当前设备 / 浏览器，分享链接不分享学习记录。最新改动和真实验证边界见 [本轮交付报告](docs/reports/CONTINUOUS_IMPROVEMENT.md)。

## 家长如何开始
首页“开始故事冒险”或选择“上海 / 新加坡故事世界”→ 初次选择实际英语水平 →“一起帮忙”或“先看一遍”→“开始播放”。完成必要互动才能推进；最后的回忆可以跳过。送气球 / 水杯支持拖动，也支持先点物品再点目标。

可以暂停、重听一句、重播本幕、切换美音 / 英音、适度慢速、英语字幕、保存退出。家长中心首次设置六位 PIN；年龄和英语水平可分别调整，中文辅助默认关闭。

家长中心可创建最多四个动物代号档案，不填姓名生日。每个孩子的口音、难度、星星、时间和学习记录隔离，共用家长 PIN。旧版本进度自动迁移到 Momo。可导出全部档案；“重置当前档案”与“彻底删除全部家庭数据”含义不同，页面有明确说明。备份导入向导尚未开发。录音仅留在本页内存，不上传，不伪造评分。

## Windows / VS Code 运行
需要 Node.js 22.12+（本机验证 Node 24）。在本 README 所在目录打开终端：

~~~powershell
npm.cmd ci
npm.cmd run dev
~~~

打开 http://localhost:5173/，也可双击“启动开发.cmd”。首次安装依赖需联网；运行学习不依赖外部字体、教学 CDN 或在线 TTS，音频随项目同源提供。

## 检查与构建
~~~powershell
npm.cmd run check
npm.cmd run lint
npm.cmd test
npm.cmd run build
npm.cmd run test:pwa
npm.cmd run test:audio
npm.cmd run test:audio-ledger
npm.cmd run preview
~~~

当前 12 个测试文件 91 项测试通过，包括旧故事三个级别、两集引擎、导航、家庭隔离、存储异常、复习与 axe DOM 语义。ESLint 覆盖 src / scripts / public/quality，零警告。PWA 检查需要先 build。

安装 FFmpeg / FFprobe 后还可运行：
~~~powershell
node scripts/check-audio.mjs --decode
npm.cmd run audio:audit
~~~
前者解码全部 MP3；后者重建逐句台账与 20 段双口音审核包。人工听审页面为 /quality/audio-review.html，不在儿童导航中，不自动认定为审核通过。

## 真实音频
内置 **1,106 MP3 / 1,110 所需映射 / 22.56 MiB**，无需 API Key。Kokoro 合成音色，非真人录音，专业发音 / 自然度审核尚待完成。每个角色固定使用不同的美国 / 英国英语音色，不通过 pitch 伪造口音。两集音频失败会显示重试，静音不算播放成功。

语音来源、许可、替换步骤见 [音频说明](docs/AUDIO.md) 与 [生产和审核流程](docs/audio/AUDIO_PIPELINE.md)。独立音素录音尚未配置；Phonics 控件明确标为“看发音提示”，完整单词仍可听。

## PWA / 离线
HTTPS 页面显示“离线课程已就绪”后，两集及核心页面的 128 个文件已预缓存，支持音频 Range。其余旧课程音频仍需联网，成人审核页不预缓存。尚无逐集下载 / 清理界面。清除站点数据、浏览器缓存回收可能移除进度或离线资源。

iPad 使用 Safari 分享菜单“添加到主屏幕”；Android / 桌面使用浏览器安装入口。实际硬件安装、断网、麦克风与低端设备尚需真机验收。

## 主要结构
| 位置 | 作用 |
|---|---|
| src/content/episodes/ | 两集结构化对白、动作、任务、分支与回忆 |
| src/features/story-engine/model.ts | schema 校验与播放状态机 |
| src/components/StoryPlayer.tsx / StoryBoundary.tsx | 共用引擎、取消 / 恢复、错误边界 |
| ParkArt.tsx / HawkerArt.tsx / balloon.css / hawker.css | 原创分层场景、角色动作、触控 |
| src/features/learning/ | 接触 / 回应 / 提示 / 跨故事记录与复习 |
| src/lib/family.ts / src/features/family/ | 本地多档案、迁移、备份与写入保护 |
| src/lib/audio.ts / public/audio/ | 独立音频服务、全部真实 MP3 与署名 |
| scripts/ / tests/ | 生成、校验、PWA、自动测试 |
| docs/ | 状态、问题、教育 / 资源规范、测试和交付证据 |

原生 CSS / SVG 沿用既有架构，未为了引入 Tailwind 或动画框架重写项目。没有广告、付费、陌生人聊天或儿童注册。

尚需：人工音质审核、真实儿童学习效果、三个年龄段新故事脚本、独立音素、12 集、读屏 / 真机 / Web Vitals、IndexedDB 和导入向导。软件测试不代表教育效果得到验证。
