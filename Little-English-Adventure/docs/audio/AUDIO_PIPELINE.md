# 音频生产、替换与审核

当前提供 Kokoro q8 本地 CPU 合成 MP3；开发工具与模型不进入网页。两种口音使用不同的对应语言音色，不修改 pitch 冒充口音。播放服务检查精确 en-US / en-GB；所有音源标签显示真实来源。

| 角色 | en-US | en-GB |
|---|---|---|
| Momo / 通用旁白 | af_heart | bf_emma |
| Toto | am_michael | bm_fable |
| Luna | af_bella | bf_isabella |
| Leo | am_puck | bm_george |

## 顺序
1. 修改结构化内容与 audio-catalog，不把台词写进舞台。保持标点、角色键一致。
2. 如缺音频，按 docs/AUDIO.md 安装开发期 Kokoro / FFmpeg，npm run audio:local 增量生成；正常启动和构建不用合成。
3. npm run test:audio；node scripts/check-audio.mjs --decode。检查全部映射及解码。
4. npm run audio:audit（需 FFprobe + FFmpeg）生成 asset-ledger.json、technical-audit.json、public/quality/audio-review.json。为 1,110 映射探测时长与 SHA-256，固定种子抽样 20 个角色 / 句子组合×双口音，涵盖四角色和多个使用类型。
5. 出现峰值标记时先调查。audio:headroom 仅修正审核包标记片段的实测峰值、保留原音到忽略 work/audio-originals 和校准记录；不改变口音或伪造人声。之后重新 audit、解码与 test:audio-ledger。
6. 成人实际打开 /quality/audio-review.html，用耳机与扬声器听两口音，核对自然度、重音、停顿、截断、音量和角色一致性，再到对应幕检查画面。未检查项目保持未审核。导出包含 reviewId / 音频哈希的本机结果，由审核者保管；工具不会把填写结果自动写成课程已认证。
7. 经审核需替换时，使用有许可的对应口音文件与 manifest 中同源 URL、source / license / kind。保留许可证据，重新验证映射和构建、浏览器播放 / 离线。当前审计器验证的输入是 generated/*.mp3；若导入真人录音，须同步扩展审计器受控路径 / 编码规则与测试，不能跳过校验。
8. 最终 npm run build、npm run test:pwa，再保存并部署相同源码。

## 证据与边界
- 技术审核 ID：03eeeac31d06cab80c26；当前抽样异常 0，不等于音质合格。
- 两条英音修复见 headroom-corrections.json、peak-investigation.json，前后哈希可追溯。
- 所有 reviewStatus 为 pending-human-listening；humanReview 为 NOT PERFORMED。不是随机“评分”，不测儿童口语。
- 审核页不要求姓名，不上传草稿，不进入儿童导航或离线预缓存。每次播放另一段会暂停旧段。
- 高质量真人录音、独立音素与专业审核仍需外部资源 / 人工；不存在需要临时编造的 API Key。可选 Azure 开发机预生成接口详见 docs/AUDIO.md。
