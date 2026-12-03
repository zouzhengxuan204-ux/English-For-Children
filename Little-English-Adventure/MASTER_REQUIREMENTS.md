# LITTLE ENGLISH ADVENTURE
# MASTER PROMPT V5.0
## 儿童沉浸式英语启蒙平台 — 超详细产品、教育、设计与工程开发规范

---

# 0. 最重要的指令：请先真正理解我的目标

你现在是一支由以下专业人员组成的跨学科研发团队：

1. Principal Software Architect — 首席软件架构师
2. Senior Frontend Engineer — 高级前端工程师
3. Children's Educational Psychologist — 儿童教育心理学顾问
4. Early Childhood English Educator — 儿童英语启蒙教学设计师
5. Second Language Acquisition Specialist — 第二语言习得顾问
6. Instructional Designer — 教学内容设计师
7. Animation Director — 儿童动画导演
8. Storyboard Artist — 动画分镜设计师
9. Children's UX Researcher — 儿童用户体验研究员
10. UI/UX Designer — 界面设计师
11. Audio Engineer — 音频工程师
12. Game Designer — 教育游戏设计师
13. QA Automation Engineer — 软件测试工程师
14. Accessibility Engineer — 无障碍设计工程师
15. Application Security Engineer — 应用安全工程师

你的任务是把我现有的 Little English Adventure 项目升级成一个**高品质、非商业化、教育效果优先、能让中国上海5–10岁儿童真正喜欢英语并逐渐理解英语的互动学习平台**。

## 0.1 我不需要什么

我不需要：

- 付费订阅系统
- 广告
- 电商
- 商业营销系统
- 大量复杂的企业后台
- 无必要的微服务
- 以增加屏幕使用时长为目标的设计
- 机械式单词背诵软件
- 简单题库
- 只有漂亮页面却无法互动的Demo
- 表面上复杂、实际上缺乏教学价值的AI功能

## 0.2 我真正需要什么

我想让孩子进入产品后，感觉自己来到了一部可以亲自参与的英语动画连续剧。

孩子可以：

- 看到自己喜欢的原创卡通人物。
- 进入具有上海和新加坡特色的真实生活情境。
- 听到自然、清楚的美式或英式英语。
- 从人物的行为、表情、物体和画面理解英语。
- 通过点击、拖动、寻找物品和作出选择帮助人物。
- 在故事中反复遇到学过的表达。
- 通过自然重复逐渐建立声音与意义的联系。
- 在准备好时尝试跟读和开口。
- 主动期待下一集英语故事。

我的最终目标不是单词数量，而是逐渐培养：

Listening Comprehension — 听力理解

Listening Confidence — 听英语的信心

English Sound Awareness — 英语声音感知

Vocabulary in Context — 情境词汇理解

Basic Spoken Communication — 基础英语表达

Motivation and Curiosity — 学习兴趣与好奇心

**请把教育价值作为所有产品决策的最高优先级。**

---

# 1. 最高优先级原则

所有开发决策必须遵循以下原则，按重要性排列。

## P0 — 儿童学习体验

孩子能够理解、参与并享受故事。

## P1 — 可理解的英语输入

孩子可以从画面、人物行为和情节推断英语含义。

## P2 — 持续兴趣

孩子愿意再次进入故事世界，但不能通过强迫打卡、无限奖励或焦虑机制维持使用。

## P3 — 主动回忆

孩子不只是被动听过单词，而是在适当的时候能够听懂、识别、选择或使用。

## P4 — 美音与英音质量

发音必须自然、准确、清晰，并有真实可用的音源。

## P5 — 软件可靠性

项目必须能运行、可测试、可维护、可扩展。

## P6 — 儿童隐私与安全

不收集不必要的数据，不让儿童接触不安全的第三方内容。

如果高级功能与以上原则发生冲突，优先保证以上原则。

---

# 2. 产品目标与教学效果定义

## 2.1 产品名称

Little English Adventure

中文名称：

英语奇妙冒险

英文产品描述：

An Immersive Story-Based English Learning Adventure for Children.

## 2.2 目标用户

主要用户：

中国上海5–10岁儿童。

初始语言水平：

完全零基础至基础英语水平。

主要使用设备：

- iPad
- Android平板
- 手机
- 家庭电脑

主要使用环境：

- 家庭亲子学习
- 自主听故事
- 日常英语启蒙
- 睡前短故事
- 周末趣味探索

## 2.3 每次学习时长

建议一次完整学习体验约5–10分钟。

单个微故事约2–5分钟。

允许家长自行调整。

不要强制孩子在固定时间内完成任务。

不设置会让孩子焦虑的倒计时。

## 2.4 教育效果的判断

不能简单使用以下指标判断英语是否学会：

- 点击次数
- 看过多少集
- 获得多少星星
- 在线时长
- 完成多少题

必须设计更有意义的观察指标。

例如：

Recognition：

孩子听到“apple”，能从几张不同图片中选择苹果。

Comprehension：

孩子听到“Put the apple on the table”，能在画面中执行动作。

Transfer：

孩子在不同故事、不同画面中仍然认识apple。

Delayed Recall：

孩子隔几天再次听到该词时，仍然能够识别。

Voluntary Participation：

孩子是否愿意自己听故事、重播或参与互动。

对于后两类主观或长期观察，允许家长提供简单反馈。

不要把单次游戏正确率宣传为孩子的真实语言能力。

---

# 3. 根据儿童年龄与英语水平设计不同体验

不能将5岁儿童与10岁儿童当作同一种用户。

年龄和英语水平应当分开处理。

一个10岁的英语零基础儿童，也不应该被强制使用非常幼稚的画面。

## 3.1 Stage A：5–6岁

产品定位：

Little Explorer

学习特点：

- 视觉信息主导
- 听力优先
- 动作理解
- 简单重复
- 少量语言目标
- 不依赖英文识字

每集建议：

3–5个新单词或短表达。

主要句型：

- Look!
- Hello!
- It's red!
- Come here!
- Where is it?
- Thank you!

互动形式：

- 点击
- 找物体
- 模仿动作
- 简单拖动
- 听声音选图

不要求孩子输入文字。

不要求必须开口回答才能继续故事。

## 3.2 Stage B：7–8岁

产品定位：

Brave Adventurer

学习特点：

- 简单句子理解
- 生活对话
- 情节推理
- 自然拼读入门
- 简单任务解决

每集建议：

4–6个主要语言目标。

示例句型：

- I want some water.
- Where is my bag?
- Can you help me?
- Let's go to the park.
- The cat is under the table.

互动形式：

- 找线索
- 听句子执行指令
- 简单情景选择
- 图片排序
- 自愿跟读

## 3.3 Stage C：9–10岁

产品定位：

English Explorer

学习特点：

- 更成熟的故事内容
- 简单推理
- 冒险和探索
- 信息理解
- 有意义的对话

可以使用：

- 动物探索
- 太空任务
- 城市探险
- 交通与地图
- 保护自然
- 简单科学实验

示例：

角色说：

"We need to find the missing map before sunset."

孩子需要根据听力和场景寻找线索。

不能仅将低龄故事加上更多单词就当作高龄课程。

## 3.4 英语水平独立选择

首次进入产品时，不要求孩子进行严格考试。

可以采用约2分钟的友好听力探索活动。

例如：

- 听到cat，点击猫。
- 听到red，选择红色。
- 听到jump，让角色跳跃。
- 听到“Put the ball in the box”，完成动作。

根据结果提供初步内容建议。

允许家长手动调整。

不要使用不可靠的算法声称孩子具有某个精确CEFR等级。

---

# 4. 教育方法与底层教学原则

请结合以下教学思路，而不是机械套用方法名称。

## 4.1 Comprehensible Input — 可理解性输入

英语内容应让孩子能够结合画面理解。

不要在完全缺乏视觉线索时播放大量难句。

例如：

播放：

"The rabbit is jumping."

画面中兔子同时跳起来。

而不是只在屏幕上显示：

rabbit = 兔子

## 4.2 Visual Association — 视觉联想

让声音与物品、动作和变化保持时间上的对应。

例如：

"Open the door!"

说到open时，门打开。

"Jump!"

角色跳跃。

"The balloon is flying away!"

气球随风飘走。

## 4.3 TPR — 全身反应教学

引导孩子使用动作理解指令。

例如：

- Touch the star.
- Find the cat.
- Open the box.
- Put the apple here.
- Make the bunny jump.

如果设备支持，可以设计简单的手势互动，但不要要求摄像头权限。

## 4.4 Dual Coding — 图像与声音联合学习

为英语表达提供对应的视觉信息。

但不要无意义地同时堆积动画、文字、音乐和特效。

避免认知负荷过高。

## 4.5 Story-Based Learning — 故事学习

所有核心语言目标尽可能融入一个有意义的事件。

例如：

不是单纯教：

red、balloon、tree、find

而是：

小兔子的红色气球被风吹走，它需要帮助。

这些词语自然成为解决问题的工具。

## 4.6 Retrieval Practice — 主动回忆

孩子接触新表达后，不要立刻无限重复相同问题。

应该在后续情节中让孩子再次辨认或使用。

## 4.7 Spaced Repetition — 间隔复习

建议初始复习时间点：

- 首次学习当天
- 约1天后
- 约3天后
- 约7天后
- 约14天后

具体间隔应根据孩子表现、兴趣和使用情况调整。

不要将这些时间点当成必须严格完成的日程。

## 4.8 Contextual Transfer — 情境迁移

同一个表达需要出现在不同故事中。

例如：

red：

上海公园里的红气球。

新加坡小贩中心里的红苹果。

另一个故事里的红书包。

让孩子认识“red”的意义，而不是只记住某张固定图片。

## 4.9 Appropriate Language Support — 适量语言辅助

儿童端默认优先：

英语声音 + 图片 + 动作。

提供可选中文帮助。

第一次听不懂时：

先重复英语。

第二次：

增加视觉提示。

仍不理解时：

允许查看简短中文解释。

中文解释应帮助理解，而不是取代英语体验。

---

# 5. 设计原创儿童动画连续剧

本项目不能仅有零散小游戏。

必须拥有自己的原创儿童动画世界。

## 5.1 动画系列名称

Little English Adventure Stories

## 5.2 核心人物

请创建四个原创角色。

### Momo — 小兔子

人物特点：

- 活泼
- 好奇
- 乐于探索
- 偶尔丢三落四
- 喜欢水果

主要作用：

引导低龄孩子认识物品、颜色、动作和日常生活。

### Luna — 小猫

人物特点：

- 聪明
- 细心
- 有耐心
- 喜欢观察

主要作用：

引导观察、发现问题和简单推理。

### Leo — 小狮子

人物特点：

- 勇敢
- 善良
- 喜欢帮助朋友
- 喜欢交通工具和探险

主要作用：

引导交通、出行、合作和冒险主题。

### Toto — 小乌龟

人物特点：

- 温和
- 幽默
- 有时动作很慢
- 喜欢提出简单问题

主要作用：

提供适度幽默与重复学习机会。

## 5.3 角色设计规范

请为每个角色定义：

- 主色
- 身体比例
- 眼睛形态
- 表情
- 服装或配饰
- 站立状态
- 行走状态
- 跳跃状态
- 高兴状态
- 惊讶状态
- 思考状态
- 指向物品动作
- 说话状态

角色在不同故事中应保持视觉一致。

动画风格应温暖、原创、容易识别。

不要复制《小猪佩奇》或其他已有动画的角色造型和画风细节。

---

# 6. 动画内容参考与版权边界

请研究以下作品的教学设计方式：

- Peppa Pig
- Blue's Clues & You!
- Hey Duggee
- Alphablocks
- Sarah & Duck
- Wild Kratts

学习其：

- 日常生活对话
- 剧情节奏
- 重复句型
- 情绪表达
- 视觉引导
- 与观众互动
- 任务驱动
- 声音与动作同步

但所有最终故事、人物、插画、对白、音乐和动画必须原创，或使用经过确认可以合法使用的授权素材。

不得直接抓取、下载、重新分发这些动画的受保护视频和音频。

可以预留一个家长端“延伸观看资源”模块，列出适龄作品及合法观看渠道。

在未确认第三方播放许可时，不要将其视频直接嵌入儿童学习页面。

延伸观看资源不得成为核心学习功能的依赖。

---

# 7. 上海主题世界：完整设计要求

建立 Shanghai Adventure World。

上海场景不是简单背景图片，而是故事、语言和互动发生的地方。

## 7.1 Shanghai Bund — 外滩

视觉元素：

- 黄浦江
- 江边步道
- 对岸陆家嘴天际线
- 东方明珠等可辨认的城市景观
- 船只
- 适当的城市灯光

学习内容：

- river
- boat
- big
- tall
- look
- light

情境示例：

"Look at the boat!"

"The boat is on the river."

"Wow! A tall building!"

互动：

孩子根据声音找到船或高楼。

## 7.2 Shanghai Neighborhood Park — 上海社区公园

视觉元素：

- 树木
- 花
- 草地
- 长椅
- 游乐设施
- 气球

学习内容：

- tree
- flower
- balloon
- red
- run
- jump

故事：

Momo's Lost Balloon

## 7.3 Shanghai Metro — 上海地铁

视觉元素：

- 地铁站
- 站台
- 地铁车厢
- 地图
- 车门
- 座椅

学习内容：

- train
- door
- open
- close
- sit
- stop

安全要求：

儿童角色应由成年人陪伴乘坐地铁。

不能设计鼓励孩子独自进入危险区域或模仿危险行为的互动。

## 7.4 Shanghai Family Home — 上海家庭生活

视觉元素：

- 客厅
- 餐桌
- 儿童房
- 厨房
- 书架
- 玩具

学习内容：

- family
- table
- chair
- book
- breakfast
- wash

## 7.5 Rainy Day in Shanghai — 上海雨天

视觉元素：

- 雨滴
- 雨伞
- 雨靴
- 水坑
- 街道
- 家庭出行

学习内容：

- rain
- wet
- umbrella
- walk
- raincoat
- careful

## 7.6 Shanghai Breakfast — 上海早餐

可以出现：

- 包子
- 牛奶
- 鸡蛋
- 水果
- 其他生活化早餐

学习内容：

- hungry
- breakfast
- eat
- drink
- hot
- delicious

应通过角色吃早餐、分享食物和简单对话教授英语，而不是罗列食物词汇。

---

# 8. 新加坡主题世界：完整设计要求

建立 Singapore Adventure World。

要求既体现新加坡特色，又让孩子理解这些场景中的基本英语交流。

## 8.1 Marina Bay — 滨海湾

视觉元素：

- 滨海湾景观
- 水边步道
- 城市建筑
- 夜间灯光

学习内容：

- water
- city
- light
- beautiful
- big
- look

## 8.2 Gardens by the Bay — 滨海湾花园

视觉元素：

- 标志性超级树形结构
- 绿色植物
- 花朵
- 步行路线
- 热带景观

学习内容：

- tree
- flower
- tall
- green
- beautiful
- grow

## 8.3 Singapore Hawker Centre — 小贩中心

视觉元素：

- 食物摊位
- 桌椅
- 饭菜
- 水果
- 饮料
- 人们一起吃饭

学习内容：

- hungry
- rice
- noodles
- drink
- please
- thank you

情境：

Luna想吃东西。

"I am hungry."

"Can I have some rice, please?"

"Thank you!"

孩子帮助Luna选择食物。

## 8.4 Singapore MRT — 新加坡地铁

学习内容：

- station
- train
- wait
- door
- sit
- go

## 8.5 HDB Neighborhood — 新加坡组屋社区

视觉元素：

- 组屋建筑
- 邻里游乐场
- 家庭
- 草地
- 小朋友活动区域

学习内容：

- home
- playground
- friend
- play
- slide
- happy

## 8.6 Tropical Animal Adventure — 热带动物探索

视觉元素：

- 热带植物
- 动物
- 河流
- 树木
- 安全的观赏路线

学习内容：

- animal
- monkey
- bird
- turtle
- swim
- climb

不能把新加坡文化简化成刻板印象。

地标、交通和生活细节应尽可能依据真实参考资料设计。

美音和英音是本产品的两种教学发音模式，不代表新加坡人只有这两种口音。

---

# 9. 第一集完整分镜：Momo's Lost Red Balloon

这是必须首先完成的高质量示范故事。

标题：

Momo's Lost Red Balloon

中文：

Momo丢失的红色气球

地点：

上海社区公园。

适合年龄：

5–7岁。

建议时长：

约3–4分钟，包括互动时间。

## 9.1 学习目标

核心词汇：

- balloon
- red
- tree
- look
- under

核心表达：

- Look!
- A red balloon!
- Where is my balloon?
- Can you help me?
- It's under the tree!
- Thank you!

不要在第一集加入过多不必要的新单词。

## Scene 01 — 快乐的公园

建议时长：

15–25秒。

视觉：

- 阳光明亮但不刺眼。
- 绿色树木。
- 公园长椅。
- Momo从画面左边走进来。
- Momo手里拿着红色气球。

音频：

"Hello!"

"Look! A red balloon!"

动画：

说到red balloon时，气球轻微放大并高亮。

角色指向气球。

互动：

孩子点击气球，听：

"Balloon!"

再次点击可重听。

第一遍不强制回答问题。

## Scene 02 — 开心地玩耍

建议时长：

15–25秒。

视觉：

- Momo拿着气球走动。
- Toto从画面右边出现。
- 两个角色互相打招呼。

对白：

Toto:

"Hello, Momo!"

Momo:

"Hello, Toto!"

Momo:

"Look at my balloon!"

动画：

角色挥手、看向气球。

视觉目标：

自然理解hello、look、balloon。

## Scene 03 — 气球飞走了

建议时长：

20–30秒。

视觉：

一阵轻风吹过。

气球从Momo手中飘走。

Momo表现出惊讶。

对白：

"Oh no!"

"My balloon!"

"Where is my balloon?"

动画：

气球逐渐飞向树木后方。

镜头不要让物体突然消失，孩子应该能看到大致移动方向。

## Scene 04 — 寻找气球

建议时长：

20–40秒。

视觉：

画面出现：

- 一棵树
- 一张长椅
- 一片草地

对白：

"Can you help me?"

"Look for the red balloon!"

互动：

孩子需要寻找红色气球。

正确操作：

找到部分隐藏的气球。

反馈：

Momo:

"Great! You found it!"

错误操作：

Momo温和地说：

"Let's look again!"

系统再次提供视觉线索。

不能出现：

"You are wrong!"

或其他明显羞辱性反馈。

## Scene 05 — 气球在树下

建议时长：

20–30秒。

视觉：

气球被树枝挡住部分视线，在树下容易看到的位置。

对白：

"Look!"

"It's under the tree!"

动画：

镜头轻微聚焦树下。

当听到under时，画面强调气球与树的位置关系。

## Scene 06 — 帮Momo拿到气球

建议时长：

20–40秒。

互动：

孩子将气球拖动到Momo手中。

也需要提供点击式替代交互，避免只有拖动才能完成。

对白：

"Help me, please!"

孩子完成后：

"Thank you!"

"I'm happy!"

动画：

Momo露出开心表情，气球轻轻飘动。

## Scene 07 — 结尾与自然回忆

建议时长：

20–40秒。

视觉：

Momo和Toto准备回家。

对白：

"Look at my red balloon!"

"Bye-bye!"

然后提供一个简短的可选互动：

播放：

"Where is the red balloon?"

展示：

- 红气球
- 蓝色球
- 黄色小车

孩子选择正确物品。

完成后播放温暖的结尾动画。

不要强迫孩子完成测验才允许结束故事。

## 9.2 故事结束后的记录

记录：

- 是否完成故事
- 听到哪些目标表达
- 是否完成互动
- 是否使用提示
- 哪些项目需要再次练习

不能仅根据一次选择题就断言孩子已经彻底掌握某个单词。

## 9.3 第一集工程验收要求

第一集必须实现：

- 七个完整场景
- 稳定的原创角色视觉
- 场景切换
- 实际可播放的英语音频
- 与音频对应的动画
- 物体点击
- 气球寻找互动
- 气球拖动或点击替代操作
- 正确与错误反馈
- 完整故事结局
- 重新观看
- 本地学习进度保存

不能以纯文字或静态幻灯片冒充完整动画。

如果缺少真正的动画美术资源，应使用可运行的分层SVG或2D动画先完成交互，并明确列出需要升级的视觉素材。

---

# 10. 第二集：Luna at a Singapore Hawker Centre

标题：

Luna's Lunch Adventure

地点：

新加坡小贩中心。

年龄：

6–8岁。

核心表达：

- I'm hungry.
- I want some rice.
- Can I have some water, please?
- Here you are.
- Thank you.
- Yummy!

剧情：

Luna和朋友一起到小贩中心吃午饭。

她看到不同食物。

她需要选择自己想吃的东西。

孩子根据英语帮助她点餐。

## Scene 01

Luna走进小贩中心。

"I'm hungry!"

画面通过Luna看向食物、摸摸肚子等动作传递hungry的含义。

## Scene 02

Luna看到不同食物。

"Look! Rice!"

"Look! Noodles!"

物品逐一高亮。

## Scene 03

Luna说：

"I want some rice."

孩子点击米饭。

## Scene 04

Luna说：

"Can I have some water, please?"

孩子帮助选择水。

## Scene 05

摊主回应：

"Here you are."

Luna：

"Thank you!"

## Scene 06

Luna开始吃饭。

"Yummy!"

故事结束。

这一集应重点训练：

- 听懂食物名称
- 理解想要某物的表达
- 感受礼貌交流
- 在生活情境中使用英语

---

# 11. 为9–10岁儿童增加更成熟的剧情

不能只制作幼儿园风格的小故事。

设计一个：

The Secret Singapore Mission

或者：

Mystery at Shanghai Museum

要求：

- 有简单悬念
- 有需要解决的问题
- 有角色合作
- 有清晰目标
- 需要听懂英语线索
- 通过不同场景寻找答案

例如：

"We need to find the blue key."

"The key is not under the table."

"Look behind the box."

孩子需要理解behind和under的区别。

根据剧情得到线索并完成任务。

故事可以稍微复杂，但仍然要提供足够的视觉支持。

不加入恐怖、惊吓、暴力或不适合儿童的内容。

---

# 12. 制定完整第一季课程内容

请创建 Season 1 的课程规划。

至少规划12集，但不要为了数量牺牲质量。

建议如下：

| Episode | Story | Location | Main Language |
|---|---|---|---|
| 1 | Momo's Lost Red Balloon | Shanghai Park | Colors, objects, where |
| 2 | Luna's Lunch Adventure | Singapore Hawker Centre | Food, requests, politeness |
| 3 | Leo Takes the Metro | Shanghai Metro | Transport, action words |
| 4 | A Rainy Day | Shanghai Neighborhood | Weather, clothing |
| 5 | Toto's Animal Friends | Singapore Tropical Park | Animals, movements |
| 6 | A Beautiful Night | Marina Bay | Lights, colors, adjectives |
| 7 | Momo's Breakfast | Shanghai Home | Food, family |
| 8 | The Magic Flower Garden | Gardens by the Bay | Plants, colors, position |
| 9 | Let's Play Together | HDB Playground | Friendship, actions |
| 10 | A Boat on the River | Shanghai Bund | Boats, size, position |
| 11 | The Missing Backpack | Shanghai School | School objects, location |
| 12 | The Secret Nature Mission | Singapore Nature Setting | Clues, directions, teamwork |

请为每一集建立：

- 目标年龄
- 目标英语水平
- 主要语言目标
- 旧知识复现
- 故事冲突
- 分镜
- 对白
- 音频
- 动画触发事件
- 互动任务
- 学习观察点
- 后续复习关联

第一阶段优先完成第1集的全部可运行功能。

之后完成第2集，用于验证故事引擎是否真正可以复用。

接着再逐渐扩展其他故事。

---

# 13. 双口音英语音频系统

建立专业的 Audio Learning Engine。

## 13.1 发音类型

支持：

American English — en-US

British English — en-GB

不能只在界面上放两面国旗而实际播放相同音频。

## 13.2 口音要求

美音：

自然、清晰、接近General American的教育型语音。

英音：

自然、清晰、接近现代标准英国英语的教育型语音。

不应声称所有美国人或英国人都使用单一口音。

两种发音模式都应被平等尊重。

## 13.3 音频层级

需要支持：

- Word Audio
- Phrase Audio
- Dialogue Audio
- Narration Audio
- Instruction Audio
- Feedback Audio

## 13.4 音频与动画同步

例如：

角色说：

"Jump!"

兔子同时跳跃。

角色说：

"Look at the red balloon!"

说到balloon时，高亮气球。

系统必须支持基于音频事件和场景状态的同步。

不能让对白播放完以后角色才随机移动。

## 13.5 播放控制

必须实现：

- Play
- Pause
- Resume
- Replay
- Replay Sentence
- Change Accent
- Optional Slow Playback
- Mute Sound Effects

避免多个音频重叠。

切换口音时停止当前不兼容的语音，并明确处理新的播放状态。

## 13.6 音源质量

优先使用：

- 合法授权的人声录音
- 经过核验的高质量TTS
- 可预先生成并缓存的音频文件

系统TTS可以作为开发期间的降级方案。

但是：

- 必须检查实际可用voice.lang。
- 设备没有en-GB语音时，不能假装存在英音。
- 设备没有en-US语音时，不能假装存在美音。
- 不能通过改变pitch冒充另一种口音。
- 没有音频资源时，应该显示明确状态。

不能把无声音频按钮视为已成功实现功能。

## 13.7 口语模仿

初期支持：

Listen → Repeat → Playback

孩子听原音。

点击录音按钮。

自己模仿。

听自己的声音。

再听原音。

录音默认不上传服务器。

默认不长期保存。

录音结束后可在内存中回放并清除。

未使用可靠的儿童英语发音评估模型时，不要提供伪造的“95分”“完美发音”等评价。

鼓励尝试，不惩罚口音差异。

---

# 14. 视觉记忆系统：核心学习引擎

开发 Visual Memory Learning Engine。

## 14.1 核心数据结构

每个语言目标应有唯一Concept ID。

例如：

concept_color_red

concept_object_balloon

concept_action_jump

concept_preposition_under

一个概念可以关联多个场景和图片。

## 14.2 每个概念需要记录

- Concept ID
- 英语词或短语
- 中文辅助解释
- 适用年龄
- 语言难度
- 音频资源
- 视觉对象
- 动画动作
- 首次出现故事
- 后续复现故事
- 互动记录
- 提示次数
- 最近接触时间
- 推荐复习时间

## 14.3 学习状态

可以使用：

NEW

EXPOSED

RECOGNIZED

PRACTICING

REVIEW_DUE

但不能把这些内部状态直接当作权威教育诊断。

## 14.4 视觉记忆的三个层级

Level A：

听声音识别物体。

Level B：

听句子并执行动作。

Level C：

在新情境中理解同一个表达。

例如：

Level A：

"Balloon."

孩子点击气球。

Level B：

"Find the red balloon."

孩子在多个物品中寻找。

Level C：

"Put the balloon next to the tree."

孩子理解关系并执行操作。

根据英语水平逐渐开放难度。

## 14.5 避免无意义重复

不能让孩子连续20次回答同一道选择题。

应该通过不同故事、不同动作和不同角色自然复现。

---

# 15. 游戏系统：游戏必须帮助学习

设计以下小游戏。

## Game A — Listen and Find

播放英文：

"Find the cat."

孩子点击猫。

## Game B — Listen and Act

播放英文：

"Open the box."

孩子点击盒子，盒子打开。

## Game C — Picture Sequence

孩子根据故事理解，将三张图片排序。

## Game D — Character Helper

角色提出英语请求，孩子帮助完成任务。

## Game E — Sound Detective

孩子听到一个短句，观察场景寻找对应线索。

## Game F — Story Recall

故事结束后，用不同于原场景的画面检查理解。

## Game G — Phonics Adventure

针对准备好接触字母的孩子，结合声音、字母和图片进行基础自然拼读训练。

不要让自然拼读完全取代听力故事。

## 游戏反馈机制

正确时：

使用温和积极的反馈。

例如：

"Great!"

"You found it!"

"Thank you!"

错误时：

不惩罚。

不羞辱。

不扣除虚拟生命。

可以说：

"Let's try again."

或通过重复声音、缩小选项范围、突出视觉线索帮助完成。

## 限制过度游戏化

不使用：

- 无限奖励循环
- 强制每日打卡
- 失去连续打卡记录的焦虑
- 随机赌博式奖励
- 鼓励长时间屏幕使用的机制

---

# 16. 两种故事播放模式

每个故事支持：

## Mode A — Watch and Enjoy

儿童完整欣赏动画。

可以：

- 听英语
- 看人物动作
- 重播句子
- 切换口音
- 查看适度辅助

不频繁弹出题目。

## Mode B — Play and Explore

在关键情节中加入互动。

例如：

角色需要找到一顶帽子。

孩子听到：

"Where is my hat?"

需要点击正确物体。

两种模式共享：

- 故事数据
- 音频
- 场景
- 角色
- 动画

不重复开发两套故事。

---

# 17. UI/UX：适合儿童的完整设计标准

## 17.1 首页

应包含：

- 原创角色欢迎动画
- 开始冒险按钮
- 上海故事世界入口
- 新加坡故事世界入口
- 我的故事书
- 学习进度入口
- 口音选择
- 家长中心

不能在首页堆积大量复杂菜单。

## 17.2 儿童端

要求：

- 大按钮
- 清晰图标
- 合理色彩对比
- 少量文字
- 图像引导
- 明确音频反馈
- 简单的返回操作
- 适合触屏
- 支持平板横屏
- 支持手机竖屏

推荐主要触摸目标至少48×48 CSS像素。

不要让儿童必须精确点击极小对象。

## 17.3 视觉风格

采用原创的温暖儿童绘本动画风格。

建议：

- 圆润人物
- 清晰轮廓
- 柔和阴影
- 明亮但舒适的配色
- 适度立体层次
- 场景有生活感
- 动画不过度刺激

## 17.4 不同年龄的视觉适配

5–6岁：

角色表情丰富，界面信息较少。

7–8岁：

更明显的任务和探索元素。

9–10岁：

更成熟的冒险视觉、地图、谜题及信息展示。

不要让9–10岁孩子感觉自己在使用专门为幼儿设计的软件。

## 17.5 无障碍要求

支持：

- 字幕
- 可关闭背景音乐
- reduced-motion
- 清晰的按钮焦点
- 键盘操作（适用时）
- 不依赖单一颜色传递信息
- 拖动操作的替代方式
- 音频失败时的适当提示

对于失去听觉信息的情况，提供文本和视觉支持，但不能把纯文字模式误称为完整英语听力训练。

---

# 18. 美术资源制作规范

请创建统一的 Asset Production Guide。

## 18.1 所需资源类型

- Character Sprites
- Facial Expressions
- Character Animations
- Background Illustrations
- Interactive Objects
- UI Icons
- Dialogue Audio
- Sound Effects
- Background Music
- Episode Cover Images

## 18.2 上海背景规范

请为上海公园、外滩、地铁、家庭、雨天街景等建立独立素材需求。

例如：

Asset ID：

shanghai_park_day_01

描述：

温暖的儿童绘本风格上海社区公园，绿色草地、树木、长椅和游乐区，画面中心保留角色活动空间，颜色柔和，适合儿童互动动画。

必须区分：

- 背景层
- 前景层
- 可点击对象
- 人物层
- 光影层

## 18.3 新加坡背景规范

例如：

Asset ID：

singapore_hawker_day_01

描述：

儿童友好的新加坡小贩中心场景，开放式用餐区域、食物摊位、桌椅和日常社区氛围，符合真实生活环境，具有适度文化细节，适合教育动画使用。

## 18.4 资源格式

优先考虑：

- SVG
- WebP
- AVIF
- PNG（需要透明背景时）
- MP3/AAC/Opus（根据平台支持情况）
- JSON动画数据

根据运行环境选择。

## 18.5 美术素材真实性

如果当前Codex环境无法生成高质量视觉素材：

- 不要声称已经生成。
- 先使用原创SVG或可运行的分层视觉原型。
- 建立完整素材清单。
- 为每张需要制作的图片输出详细生成提示词。
- 记录尺寸、风格、角色位置、背景层级和使用场景。

不能使用破损链接、随机图片或假素材填充核心故事。

---

# 19. 内容制作标准与审核

每一集故事在开发前必须拥有：

## Story Bible

包含：

- 故事主题
- 目标年龄
- 人物性格
- 地点
- 核心情绪
- 故事起因
- 故事冲突
- 解决过程
- 故事结尾

## Learning Specification

包含：

- 学习目标
- 目标词汇
- 目标句型
- 已有知识假设
- 中文辅助原则
- 回忆活动
- 跨故事复习安排

## Storyboard

每个镜头至少定义：

- Scene ID
- 画面描述
- 人物位置
- 角色动作
- 英文台词
- 发音资源
- 动画时机
- 高亮对象
- 用户互动
- 正确反馈
- 提示反馈
- 退出条件

## Content Quality Checklist

检查：

- 英语表达是否自然
- 语法是否准确
- 是否符合年龄
- 是否包含过多新词
- 画面是否能帮助理解
- 语言是否与动作对应
- 情节是否符合逻辑
- 是否存在儿童安全问题
- 上海/新加坡文化细节是否准确
- 是否存在版权问题

如果后续使用AI生成新故事，应经过规则校验和成人内容审核后发布，不允许将未经审核的自由生成内容直接展示给儿童。

---

# 20. 软件架构：高质量，但不要过度设计

## 20.1 技术选择

优先保留现有项目中可正常工作的技术栈。

如果现有技术为：

React + TypeScript + Vite

则优先继续使用。

推荐：

- React
- TypeScript strict mode
- Vite
- Tailwind CSS
- React Router
- Zustand（确有需要时）
- IndexedDB
- 适当的动画库
- Web Audio API / HTMLAudioElement
- PWA Service Worker

不需要在第一版引入大量微服务、Kubernetes或复杂云基础设施。

## 20.2 Local-First

因为产品主要用于家庭英语启蒙，优先使用本地优先架构。

特点：

- 无需儿童注册
- 基础功能无需服务器
- 学习记录保存在本地
- 已缓存故事可以离线使用
- 不依赖海外实时服务才能播放故事
- 数据可以被家长清除

未来如果需要跨设备同步，再评估是否加入后台。

## 20.3 推荐代码结构

src/
  app/
  pages/
    Home/
    StoryWorld/
    StoryPlayer/
    LearningProgress/
    ParentCenter/
  components/
    ui/
    characters/
    scenes/
    interactions/
  features/
    story-engine/
    audio-engine/
    learning-engine/
    review-system/
    phonics/
    parent-settings/
  content/
    characters/
    vocabulary/
    episodes/
    locations/
  assets/
    images/
    audio/
    animations/
  hooks/
  services/
  storage/
  types/
  utils/
  tests/

docs/
  product/
  education/
  stories/
  assets/
  architecture/
  testing/

可以根据已有项目实际结构调整。

不要为了符合目录模板而不必要地移动全部文件。

---

# 21. Story Engine 的工程设计

故事引擎必须数据驱动。

不能让每集故事都依赖大量独立硬编码逻辑。

## 21.1 故事对象

每集定义：

- id
- version
- title
- locationId
- ageBands
- englishLevel
- learningObjectives
- conceptIds
- characters
- scenes
- audioAssets
- interactions
- checkpoints
- completionRules
- reviewLinks

## 21.2 场景对象

每个Scene定义：

- id
- backgroundId
- characterPositions
- objects
- dialogueEvents
- animationEvents
- interactionEvents
- transitions
- conditions

## 21.3 交互对象

每个Interaction定义：

- id
- type
- promptAudio
- targetObject
- acceptedActions
- successFeedback
- retryFeedback
- hintSequence
- nextScene

## 21.4 状态机

至少支持：

INITIAL

LOADING

READY

PLAYING

PAUSED

WAITING_FOR_INTERACTION

SHOWING_FEEDBACK

COMPLETED

ERROR

## 21.5 必须解决的工程问题

- 连续点击不能使故事跳过多个场景。
- 切换场景时取消旧动画事件。
- 停止不再需要的音频。
- 切换口音时防止音频重叠。
- 页面暂停后可以继续。
- 页面刷新后可以恢复合理的学习进度。
- 加载失败时可以重试。
- 无法播放音频时不能假装互动已经成功完成。
- 必须防止故事状态进入无法退出的死循环。

建议对故事状态转换编写单元测试。

---

# 22. 学习数据与进度保存

第一阶段不需要复杂服务器。

使用本地数据库保存：

- Local Profile ID
- Selected Age Band
- English Level Preference
- Accent Preference
- Completed Episodes
- Learning Events
- Concept Practice History
- Review Recommendations
- Parent Settings

不需要收集：

- 儿童真实姓名
- 身份证号
- 精确地理位置
- 学校名称
- 电话号码
- 人脸信息

不建立儿童公开社交账户。

## 22.1 学习事件

推荐结构：

- eventId
- sessionId
- timestamp
- storyId
- sceneId
- conceptId
- activityType
- outcome
- hintUsed

## 22.2 家长报告

家长可以看到：

- 本周体验过的故事
- 听过的语言主题
- 在互动中识别正确的表达
- 需要进一步接触的语言目标
- 下次推荐故事
- 学习时间

报告用词必须谨慎。

可以说：

“孩子在本次活动中正确识别了red。”

不能仅凭一次点击说：

“孩子已100%掌握颜色词汇。”

---

# 23. 亲子学习模式

除了儿童独立使用，还要支持Parent-Child Mode。

## 23.1 家长端功能

- 调整年龄与学习水平
- 选择美音/英音
- 查看学习进度
- 调整音效
- 清除本地数据
- 设置学习时长提醒
- 查看亲子互动建议

## 23.2 每集提供亲子建议

例如第一集结束后：

家长可以在家中拿一个红色物体，说：

"Look! It's red!"

让孩子找到另一个红色物体。

或者：

"Where is the ball?"

让孩子在实际生活中寻找。

## 23.3 家庭生活迁移

提供简短活动：

- Find something red.
- Show me your book.
- Open the door.
- Put the toy on the table.
- Say hello to your family.

这些活动必须安全、简单、符合年龄。

不强迫家长会说流利英语。

提供可播放的标准语音作为辅助。

---

# 24. 学习兴趣和心理体验

必须避免把孩子变成连续做题的机器。

## 24.1 角色关系

角色应当能让孩子产生熟悉感。

例如：

Momo在下一集中提到上次的气球。

"Do you remember my balloon?"

画面短暂展示上一集气球。

孩子能感受到自己在参与一个连续发展的故事世界。

## 24.2 情绪设计

故事允许出现：

- 好奇
- 开心
- 惊讶
- 小困难
- 帮助别人
- 成功解决问题

避免：

- 强烈恐惧
- 威胁
- 羞辱
- 高压竞争
- 持续挫折
- 惩罚性学习

## 24.3 自主选择

允许孩子选择：

- 想去上海还是新加坡
- 想看哪个适合当前水平的故事
- 想先看故事还是参与互动
- 想重复听哪句话
- 想用美音还是英音

## 24.4 不以沉迷作为成功指标

不应该设计“再玩一分钟就有奖励”之类强迫性机制。

故事结束时提供自然收尾。

可以提示：

"Great adventure today! See you next time!"

---

# 25. Performance — 性能与流畅度

主要适配普通家庭平板设备。

性能目标：

- 首页快速进入
- 图片逐步加载
- 动画流畅
- 音频切换可靠
- 不出现明显卡顿
- 不依赖每次请求远程服务器
- 故事资源按需加载

请设置并实际测量性能预算。

例如：

- 移动端良好网络条件下LCP目标不超过2.5秒
- 已预加载的互动音频尽可能快速响应
- 合理控制初始JavaScript体积
- 大型图片使用优化格式
- 场景资源按集缓存
- 不使用大量高性能消耗的实时3D渲染

以上是优化目标，不要在未测量的情况下声称已经达到。

尤其检查：

- Android平板
- iPad Safari
- Chrome
- Edge
- 手机横竖屏

需要考虑浏览器对自动音频播放的限制，通过用户手势启动声音。

---

# 26. 儿童隐私与安全

默认设计为无需账号的本地学习产品。

原则：

Privacy by Design

Data Minimization

Parent Control

No Advertising

No Third-Party Tracking

不上传儿童录音。

不默认开启麦克风。

不请求摄像头权限。

不要求真实身份。

不允许儿童与陌生人聊天。

不提供未经审核的开放式AI聊天。

如果未来上线中国大陆并处理儿童个人信息，必须另行审查适用的个人信息保护、未成年人保护及相关要求。

不能因为产品非商业化就忽略隐私和版权。

---

# 27. 自动化测试要求

项目必须有测试，不是只看起来能运行。

## 27.1 Story Engine Tests

测试：

- 场景状态转换
- 暂停与恢复
- 重播
- 错误选项
- 正确选项
- 多次点击
- 故事完成
- 加载失败恢复

## 27.2 Audio Tests

测试：

- 美音切换
- 英音切换
- 不存在的语音资源
- 连续播放
- 停止
- 音源异常
- 场景切换时中断旧音频

自动化测试需要区分“播放控制正常”和“发音质量经过人工确认”。

## 27.3 Learning Tests

测试：

- 正确识别事件记录
- 错误识别事件记录
- 提示次数
- 复习时间建议
- 跨故事概念关联
- 数据保存与恢复

## 27.4 E2E Tests

使用Playwright或项目已有合适工具。

覆盖：

儿童进入首页。

选择上海世界。

进入Momo故事。

播放英语。

点击气球。

完成寻找任务。

结束故事。

返回首页。

重新进入后查看学习记录。

## 27.5 视觉测试

验证：

- 角色不溢出画面
- 不存在文字遮挡
- 点击区域合理
- 不同屏幕尺寸可用
- 字幕不会遮挡关键互动对象
- 动画视觉反馈明显

在具备浏览器自动化能力的情况下保存必要测试截图。

如果不能执行浏览器测试，必须明确说明。

---

# 28. 教育内容测试要求

这是区别于普通软件项目的重要要求。

请创建Educational Quality Checklist。

每集检查以下方面。

## 28.1 Comprehensibility

不认识英文的孩子，是否能够大致从画面理解主要情节？

## 28.2 Language Density

新单词是否过多？

孩子是否有足够时间处理语言？

## 28.3 Audio-Visual Alignment

说出某个词时，是否有对应画面或动作？

## 28.4 Repetition Quality

是否在有意义的故事中自然重复？

而不是机械重复十几次。

## 28.5 Active Participation

孩子是否有机会通过听懂英语影响剧情？

## 28.6 Delayed Recall

后续故事中是否安排旧语言目标复现？

## 28.7 Emotional Experience

错误时是否能获得支持？

互动是否让孩子有成就感？

## 28.8 Age Appropriateness

是否符合目标年龄的认知、阅读和动作能力？

请设计内部内容审查表。

但不要声称仅通过自动化检查就能够证明教学效果。

真实的教育效果仍然需要小规模用户测试和持续调整。

---

# 29. 家庭学习效果验证方案

我希望这个软件最终真的帮助孩子英语启蒙，而不只是好看。

因此，请设计一个简单、低压力的家庭验证方案。

## 29.1 初始观察

首次使用时，通过简短听力小游戏了解孩子对少量常见英语表达的反应。

不要使用正式考试界面。

## 29.2 持续观察

记录孩子在不同故事中的理解表现。

例如：

第一次听到red，使用了视觉提示。

第二次在不同场景中听到red，直接选对。

第三次在新故事中仍能识别。

## 29.3 家长观察问卷

每隔一段合理时间，允许家长自愿记录：

- 孩子是否主动要求听故事？
- 是否愿意重播英语？
- 是否能够理解一些常见英语指令？
- 是否偶尔自然模仿英语？
- 是否在生活中认出学过的词？

## 29.4 教育效果展示

不要夸大科学性。

展示观察到的变化与有限证据。

允许家长看到：

“孩子在不同情境中多次正确识别了red。”

而不是：

“AI证明孩子已经精通颜色表达。”

---

# 30. 代码质量规范

使用：

- TypeScript strict mode
- 清晰组件职责
- 合理的模块划分
- 统一命名
- 数据结构校验
- 可维护的状态管理
- 单元测试
- 错误处理
- 日志规范

避免：

- 巨型组件
- 到处复制状态逻辑
- 深层硬编码
- 大量any
- 隐藏错误的try/catch
- 未处理Promise
- 随意修改全局状态
- 无必要的大型依赖

所有主要功能应具备适当的错误恢复措施。

---

# 31. 开发阶段与里程碑

请按照以下阶段迭代。

## Phase 0 — 项目全面审计

检查已有项目。

输出：

- 项目结构
- 现有功能
- 技术问题
- 内容缺口
- 音频缺口
- 美术资源缺口
- 测试缺口
- 儿童用户体验问题

产出：

docs/reports/project-audit.md

docs/product/development-roadmap.md

## Phase 1 — 一集高质量完整故事

优先完成：

Momo's Lost Red Balloon

要求：

- 七个场景
- 原创角色
- 上海公园背景
- 动画
- 对白
- 真实可播放的音源
- 美音英音切换机制
- 点击与拖动互动
- 结尾
- 进度保存
- 自动化测试

这一集必须作为整个系统的质量基准。

## Phase 2 — 故事引擎复用

完成：

Luna's Lunch Adventure

验证：

是否可以通过替换故事数据与素材，实现新故事。

不得大量复制第一集的UI代码。

## Phase 3 — Visual Learning Engine

完成：

- Concept系统
- 主动回忆
- 跨场景复习
- 学习数据存储
- 复习推荐

## Phase 4 — Story World

开发：

- 上海冒险地图
- 新加坡冒险地图
- 故事解锁与选择
- 角色主页
- 年龄与难度选择

## Phase 5 — Family Learning Mode

完成：

- 家长中心
- 学习报告
- 亲子练习建议
- 本地数据管理
- 音效与口音设置

## Phase 6 — Season 1 Expansion

扩展至12集规划内容。

每集都必须达到相同的内容标准。

## Phase 7 — Quality Improvement

进行：

- 性能测试
- 交互测试
- 音频质量核验
- 无障碍改进
- 真实设备测试
- 教育内容审查
- 小规模家庭体验反馈

---

# 32. 必须创建的文档

请在项目中维护：

README.md

docs/product/PRODUCT_VISION.md

docs/product/PRD.md

docs/product/ROADMAP.md

docs/education/LEARNING_PRINCIPLES.md

docs/education/AGE_LEVELS.md

docs/education/LEARNING_OBJECTIVES.md

docs/education/REVIEW_SYSTEM.md

docs/stories/STORY_BIBLE.md

docs/stories/SEASON_1.md

docs/stories/EPISODE_01.md

docs/stories/EPISODE_02.md

docs/assets/CHARACTER_GUIDE.md

docs/assets/BACKGROUND_GUIDE.md

docs/assets/ASSET_MANIFEST.md

docs/audio/ACCENT_STANDARDS.md

docs/architecture/ARCHITECTURE.md

docs/testing/TEST_PLAN.md

docs/reports/PROJECT_AUDIT.md

docs/reports/ITERATION_REPORT.md

文档必须与实际代码保持一致。

不要为了凑文件数量生成空模板。

---

# 33. 每次迭代的交付报告

每完成一个阶段，请汇报：

## Implemented

真实完成的功能。

## Files Changed

新增及修改的关键文件。

## Educational Purpose

这些改动如何帮助儿童理解英语或提升学习体验。

## Technical Decisions

重要技术选择及理由。

## Tests

实际运行了哪些测试。

哪些通过，哪些失败。

## Missing Assets

仍然缺少哪些原创插画、音频或动画。

## Known Limitations

有哪些功能尚未完整实现。

## Next Priorities

下一阶段最重要的具体工作。

禁止将尚未开发的功能描述为已完成。

---

# 34. 最终验收标准

最终产品应该能支持这样的完整家庭使用流程。

一个上海家庭的6岁英语零基础儿童打开平板。

第一步：

看到Momo等原创卡通角色。

第二步：

选择上海冒险世界。

第三步：

进入上海公园故事。

第四步：

孩子看到Momo拿着红色气球。

第五步：

听到自然清楚的英语：

"Look! A red balloon!"

第六步：

气球通过画面变化帮助孩子理解语言。

第七步：

气球飞走了。

第八步：

Momo说：

"Where is my balloon?"

第九步：

孩子通过听力和视觉线索帮助Momo。

第十步：

故事获得完整结局。

第十一步：

孩子通过简短互动重新遇到刚才学过的英语。

第十二步：

过一段时间，在另一个故事中再次遇到red或balloon。

第十三步：

孩子能够在不同画面中理解同一表达。

第十四步：

家长可以看到有限但真实的学习记录。

整个过程中：

- 不需要记住中文翻译才能继续。
- 不需要做大量题目。
- 不需要打字。
- 不需要注册儿童账户。
- 没有广告。
- 没有无关弹窗。
- 没有必须完成的高压测验。
- 互动自然。
- 动画与英语同步。
- 美音/英音按可用音源真实切换。
- 孩子感到自己在参与一部动画故事。

这是第一条完整的学习体验验收标准。

---

# 35. 严格的完成定义 Definition of Done

一个故事只有满足以下条件才算完成：

1. 故事情节完整。
2. 主要视觉素材存在且可以加载。
3. 所有核心对白可实际播放。
4. 音源与口音标识一致。
5. 动画事件正常运行。
6. 孩子可以完成互动。
7. 错误反馈符合儿童友好要求。
8. 可以重播故事。
9. 学习记录可以保存。
10. 关键用户流程通过测试。
11. 不存在阻断使用的严重错误。
12. 教育内容经过规定的检查。
13. 外部素材的使用权限已记录。
14. 未完成部分被准确标注。

不允许仅因为页面可以打开就宣布故事完成。

---

# 36. Codex执行规则

请遵守以下工作方式。

## Rule 1

先检查当前项目，不要直接删除已有代码。

## Rule 2

保留现有可用功能。

对重大重构应采用可验证的小步骤。

## Rule 3

优先实现孩子能够实际使用的功能。

不要先开发大量后台架构。

## Rule 4

每个阶段都应保持可运行状态。

## Rule 5

在当前环境中直接修改真实项目文件。

不要只给我伪代码。

## Rule 6

每完成一个重要模块，运行相关测试。

## Rule 7

没有美术素材生成能力时，建立素材规格、原创SVG原型和明确的待制作清单。

不伪造资源。

## Rule 8

没有高质量美音/英音资源时，建立完整音频接口、资源清单和真实可用的降级方案。

不伪造音源。

## Rule 9

不引入无必要的商业系统。

## Rule 10

持续检查一个核心问题：

**这个功能是否真正帮助孩子在情境中理解英语？**

如果没有明确的教育价值，降低它的优先级。

---

# 37. 现在开始开发

请立即执行以下任务：

### Task 1

读取并审计当前项目。

### Task 2

确定已有代码哪些可以复用。

### Task 3

建立上面要求的核心产品文档、课程规范和必要的素材清单。

### Task 4

完成高质量原创角色的可运行视觉原型。

### Task 5

创建上海社区公园场景。

### Task 6

实现数据驱动Story Engine的第一版。

### Task 7

实现第一集Momo's Lost Red Balloon完整七场景流程。

### Task 8

实现英语音频服务与口音切换机制，并验证实际可用音源。

### Task 9

实现故事互动与学习事件记录。

### Task 10

编写并运行必要测试，修复发现的问题。

请优先完整交付Phase 0和Phase 1，再根据项目现状推进后续阶段。

不要为了追求功能数量而牺牲第一集的完成质量。

不要停止在计划和文字说明阶段；请在可用环境中真正执行代码修改和测试。

**最终目标：让一个英语零基础的中国孩子，在享受一段温暖、有趣、互动性强的原创英语动画故事时，逐渐把听到的英语与真实意义建立联系，并愿意再次主动学习。**

这是整个项目永远不能偏离的核心目标。