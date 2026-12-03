# 双口音音频：已交付与扩展

当前无需 API Key：public/audio/generated 已内置 1,106 个 MP3，manifest.json 覆盖 1,110 个所需口音映射，包含两集新故事及旧课程。Kokoro q8 仅在开发机运行，网页不会下载模型或上传儿童数据。完整署名在 public/audio/NOTICE.txt / KOKORO-LICENSE.txt。

## 播放契约
角色文本键为 @momo:Hello! 等；Toto 使用 @toto:。manifest.clips[key]['en-US'|'en-GB'] 包含 url、source、kind、license。键名需与对白完全一致，包括标点。URL 必须同源。优先角色键，其次通用句子，再精确匹配系统 voice.lang；首集失败阻断该幕完成，明确重试。

## 重新生成（仅开发者）
常规安装、构建和发布不需要重新合成。若改对白：
1. 安装 FFmpeg 并确保 ffmpeg 命令可用。
2. 在项目根目录执行 npm.cmd install --prefix work/audio-tools kokoro-js@1.2.1。
3. 执行 npm.cmd run audio:local。首次需要从 Hugging Face 下载 Apache 2.0 Kokoro ONNX 模型，保存在忽略目录 work/audio-model-cache，可能需要可访问该站的网络。
4. 生成器每条落盘、原子更新清单，可断点续跑。可用 --accent en-US 或 en-GB 只生成一种口音。
5. 运行 npm.cmd run test:audio 与 node scripts/check-audio.mjs --decode，再逐句人工听审、构建。

脚本使用 CPU、两个推理线程，适合当前电脑；大批旧课程约 1,000 句合成需较长时间，新增第一集只追加缺句。模型与工作目录不会随网页或源码 ZIP 发布。

## 替换为经过审核的录音
把合法录音放 public/audio/ 中，修改对应键的两种口音：url 指向同源文件，kind 改 human，source 标明演员 / 授权，license 记录授权来源。保持角色音色稳定，逐句比对场景和文本，再跑覆盖测试与构建。播放器支持相同 manifest 接口；技术审计器当前限定 generated/*.mp3，采用其他受控路径 / 编码时同步扩展审计器与对应测试，详见 audio/AUDIO_PIPELINE.md。

## 可选服务预生成
scripts/generate-audio.mjs 保留 Azure Speech 开发机预生成接口。默认只导出清单，未执行收费服务。示例：node scripts/generate-audio.mjs --story momo-lost-red-balloon。使用 --generate 前由项目方自行配置 AZURE_SPEECH_KEY / AZURE_SPEECH_REGION，审查服务条款与费用。密钥只放开发终端环境，不得使用 VITE_ 前缀。已有键默认跳过；要更换服务，应先备份清单并仅移除待替换键。

## 明确限制
全部 MP3 可解码及存在不代表专业口音验收。当前是合成音色，尚需英语教师 / 母语者逐句核验名字读法、重音、节奏与自然度。独立 phoneme: 音素录音未制作，播放器不会用字母名称 TTS 冒充。
