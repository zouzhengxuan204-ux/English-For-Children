# 资源清单与来源

| 资源 | 实际位置 | 来源 / 状态 |
|---|---|---|
| 陆家嘴夜景 | public/art/shanghai-night.svg | 原创 SVG |
| Momo / Leo / Luna | src/components/StoryArt.tsx | 原创角色，两集共用造型 |
| Toto / 公园 / 树 / 气球 | src/components/ParkArt.tsx | 原创 SVG，首集七幕 |
| 小贩中心 / 食物 / 图片回忆 | src/components/HawkerArt.tsx | 原创 SVG，第二集六幕 |
| 分层动画 | src/balloon.css / hawker.css | CSS 动作，减少动态支持 |
| PWA 图标 | scripts/make-icons.mjs → public/icon-*.png | 原创兔子 |
| 英语音频 | public/audio/generated/*.mp3 | Kokoro 本地生成，1,106 文件 |
| 语音映射 / 署名 | public/audio/manifest.json / NOTICE.txt / KOKORO-LICENSE.txt | 1,110 映射，Apache 2.0 署名 |
| 逐句台账 / 听审包 | docs/audio/asset-ledger.json / public/quality/ | 来源、时长、哈希、待人工审核 |

Kokoro 模型和运行时留在忽略的 work 目录，网页和源码包不带模型。没有复制参考动画素材。旧活动 emoji / 早期狐狸图形尚未全部统一；专业口型、步态、独立音素与真机截图仍待补。两集音频无需 API Key。
