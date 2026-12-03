# 现有架构

React 19 / TypeScript / Vite，原生 CSS / SVG、LocalStorage、HTMLAudio / Web Audio、Service Worker。保留原栈，避免无必要重写与运行依赖。

| 层 | 位置 | 责任 |
|---|---|---|
| 家庭 | lib/family、features/family/ | 四档案迁移、PIN 共享、原始快照比较、备份、删除 epoch |
| 页面 | App / state / FamilyProfiles | 导航、家长验证、当前档案上下文、存储错误 |
| 结构数据 | content/episodes/ | 两集对白、动作、目标、分支、回忆 / 复习 |
| 故事状态 | features/story-engine/model | schema、转换保护、暂停与错误恢复 |
| 播放 | StoryPlayer / StoryBoundary | 串行音频、取消 token、检查点、渲染失败恢复 |
| 画面 | ParkArt / HawkerArt | 两种原创场景、Pointer Events、点击替代与反馈 |
| 学习 | features/learning/ | 接触 / 识别 / 提示 / 迁移与复习建议 |
| 声音 | lib/audio / public/audio | 同源资源优先，精确 locale fallback，无前端密钥 |
| 离线 | scripts/build-sw | 两集 128 文件、音频 Range、仅清自身缓存 |

NEXT 需本幕听完且必要互动完成；FINISH 需最后一幕。暂停 / 切口音 / 退出取消旧回调。反馈音频失败不写完成事件。偏好分支不记为识别成绩。

家庭存储 key 为 little-english-adventure:family:v1；读取旧 progress 自动迁移，旧键留恢复用。保存前比较上次读到的原始快照，拒绝静默覆盖另一页面；损坏原文另存；写入失败提示。每个 setProgress 捕获档案 ID 与删除代次，阻止旧异步回调污染新档案。导出排除 PIN，录音不落盘。尚无导入向导或云同步。

引擎复用已用两集验证；scene composition 仍为有限合成器，不是通用可视动画编辑器。旧六集继续使用原 EpisodePlayer，逐步按需要迁移，不能假称所有历史内容已换新引擎。
