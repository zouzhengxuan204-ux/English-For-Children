# 双口音与音频质量边界
首集 Momo 使用 en-US af_heart / en-GB bf_emma，Toto 使用 en-US am_michael / en-GB bm_fable。生成器检查模型 voice.language 与目标口音一致；不是通过调高低音伪造另一种口音。

语音由 Kokoro-82M v1.0 q8 在开发机 CPU 上生成，0.9 合成语速，24 kHz 单声道 / 64 kbps MP3。使用真实文件，无浏览器系统音色也可播放。已验证全课程映射和全部 MP3 解码；这不能代替对重音、连读、名字发音、自然度的专业听审。

General American / 现代标准英国英语是质量目标。当前是对应语言标记的合成音色，不声称已经通过专业标准口音认证。第一集重点逐句听审 balloon、red、tree、under、Momo / Toto 的读法。

播放顺序：角色与文本键精确匹配同源音频 → 通用文本音频 → exact voice.lang 系统语音（诚实显示来源）。首集任一句失败进入 ERROR，允许重试；不默默切换另一口音。切换口音停止旧语音、重新播放当前幕。慢速是原音频 0.78 倍并保持音高。

动画按 playing / ended 同步。尚无逐词时间戳；关键词所在短句对应高亮。暂停后从当前句重听。

添加或替换资源与本地再生成步骤见 ../AUDIO.md。授权署名见 public/audio/NOTICE.txt。密钥仅在开发终端使用，不进入 VITE_ 变量或网页。
