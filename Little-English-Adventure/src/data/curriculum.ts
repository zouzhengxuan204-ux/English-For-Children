export type Accent = 'en-US' | 'en-GB';
export type Level = 1 | 2 | 3;
export type GameKind = 'listen' | 'match' | 'explore' | 'story' | 'sound';
export interface Word { id: string; en: string; zh: string; picture: string; sentence: string; challenge: string; initial: string; uk?: string; note?: string }
export interface Theme { id: string; name: string; en: string; subtitle: string; color: string; scene: string; objective: string; ages: string; levels: Level[]; practice: GameKind[]; review: string; words: Word[] }
// Phonemes, not first written letters: shell /ʃ/ must never match sun /s/.
export function initialFor(word:string){return ({cat:'k',carrot:'k',cookie:'k',crab:'k',shell:'ʃ',yellow:'j',one:'w',earth:'ɜː',eye:'aɪ',octopus:'ɒ',apple:'æ'} as Record<string,string>)[word]??word[0];}
const w = (en: string, zh: string, picture: string, sentence: string, challenge: string, initial = initialFor(en), extra: Partial<Word> = {}): Word => ({id: en, en, zh, picture, sentence, challenge, initial, ...extra});
export const levels = [
 {id:1 as Level, name:'Little Explorer', zh:'小小探索家', age:'5–6 岁', icon:'🌱', description:'听一听、点一点，和 Milo 认识新朋友。', hint:'图片为主 · 每次 3 个小任务'},
 {id:2 as Level, name:'Brave Adventurer', zh:'勇敢冒险家', age:'7–8 岁', icon:'🧭', description:'发现单词的声音，听懂简单的英语句子。', hint:'词图配对 · 自然拼读 · 4 个小任务'},
 {id:3 as Level, name:'English Hero', zh:'英语小英雄', age:'9–10 岁', icon:'🚀', description:'读小故事、理解线索，试着用英语表达。', hint:'情景句子 · 阅读探索 · 5 个小任务'}
];
export const themes: Theme[] = [
 {id:'forest',name:'动物森林',en:'Animal Forest',subtitle:'和毛茸茸的新朋友打个招呼',color:'#e8f3db',scene:'forest',objective:'听懂六种动物名称，用 I see a… 描述发现。',ages:'5–10 岁',levels:[1,2,3],practice:['listen','match','explore','sound'],review:'答错后稍后再见；熟悉后按 1、3、7、14 天复习。',words:[
 w('cat','小猫','🐱','I see a cat.','The cat says meow.'),w('dog','小狗','🐶','Hello, little dog!','The dog likes to run.'),w('rabbit','兔子','🐰','The rabbit can hop.','Find the animal with long ears.'),w('bird','小鸟','🐦','The bird can fly.','Find the animal that can fly.'),w('bear','小熊','🐻','The bear is big.','The big bear is in the forest.'),w('fox','狐狸','🦊','I am a little fox.','The fox has an orange tail.') ]},
 {id:'castle',name:'彩虹城堡',en:'Rainbow Castle',subtitle:'给奇妙世界涂上你的颜色',color:'#f5eafa',scene:'castle',objective:'识别四种颜色及数字一、二，听懂颜色指令。',ages:'5–10 岁',levels:[1,2,3],practice:['listen','match','explore'],review:'在新句子中复现颜色与数量。',words:[w('red','红色','🔴','It is red.','Find the color of a red apple.'),w('blue','蓝色','🔵','The sky is blue.','Find the color of the clear sky.'),w('yellow','黄色','🟡','The sun is yellow.','Find the color of a yellow banana.'),w('green','绿色','🟢','The leaf is green.','Find the color of a green leaf.'),w('one','一','1️⃣','I have one ball.','One ball is on the floor.'),w('two','二','2️⃣','I see two birds.','Two birds are in the tree.')]},
 {id:'ocean',name:'海洋世界',en:'Ocean Wonders',subtitle:'潜入蓝色海洋，发现小惊喜',color:'#e0f2fa',scene:'ocean',objective:'认识海洋生物，理解 swim、big、small。',ages:'5–10 岁',levels:[1,2,3],practice:['listen','match','explore'],review:'交替复习动物森林和海洋中的朋友。',words:[w('fish','小鱼','🐠','The fish can swim.','Find the small fish.'),w('whale','鲸鱼','🐳','The whale is big.','Find the biggest animal here.'),w('crab','螃蟹','🦀','The crab can walk.','The crab walks on the sand.'),w('turtle','海龟','🐢','The turtle swims slowly.','The turtle has a shell.'),w('octopus','章鱼','🐙','I see an octopus.','The octopus has eight arms.'),w('shell','贝壳','🐚','This is a shell.','Find the shell on the beach.')]},
 {id:'space',name:'太空冒险',en:'Space Adventure',subtitle:'带着好奇心，一起飞向星星',color:'#e9e7fc',scene:'space',objective:'认识天空与太空物体，理解 up、round、bright。',ages:'5–10 岁',levels:[1,2,3],practice:['listen','match','explore','sound'],review:'用相同首音连接 sun 与 star。',words:[w('sun','太阳','☀️','The sun is bright.','The sun shines in the day.'),w('moon','月亮','🌙','Look at the moon.','We can see the moon at night.'),w('star','星星','⭐','I see a little star.','The little star is bright.'),w('rocket','火箭','🚀','The rocket goes up.','Find the rocket going into space.'),w('earth','地球','🌍','This is our earth.','We live on this blue and green planet.'),w('planet','行星','🪐','The planet is round.','Find the planet with rings.')]},
 {id:'food',name:'美食小镇',en:'Yummy Town',subtitle:'尝一口美味，说一句 I like…',color:'#fff0da',scene:'food',objective:'认识常见食物，用 I like… 表达喜好。',ages:'5–10 岁',levels:[1,2,3],practice:['listen','match','explore'],review:'在购物和家庭场景中复现食物名称。',words:[w('apple','苹果','🍎','I like apples.','Find the red fruit.'),w('banana','香蕉','🍌','I like bananas.','Find the long yellow fruit.'),w('bread','面包','🍞','This is my bread.','I eat bread for breakfast.'),w('milk','牛奶','🥛','I drink milk.','Find the white drink.'),w('carrot','胡萝卜','🥕','The carrot is orange.','Find the orange vegetable.'),w('cookie','饼干','🍪','I like this cookie.','Find the sweet round snack.','k',{uk:'biscuit',note:'这类饼干在美式英语常说 cookie，英式英语常说 biscuit；英国也使用 cookie 指某些曲奇。'})]},
 {id:'school',name:'校园乐园',en:'Happy School',subtitle:'小小书包里，装着大大世界',color:'#fbe6dd',scene:'school',objective:'认识校园物品和身体部位，跟做 Touch your… 指令。',ages:'5–10 岁',levels:[1,2,3],practice:['listen','match','explore','sound'],review:'把词汇与拿书、举手等动作联系。',words:[w('book','书本','📚','Open your book.','We read stories in a book.'),w('pencil','铅笔','✏️','This is my pencil.','We write with a pencil.'),w('bag','书包','🎒','My bag is blue.','Put your book in your bag.'),w('hand','手','✋','Wave your hand.','We wave with our hand.'),w('eye','眼睛','👁️','Point to your eye.','We see with our eyes.'),w('nose','鼻子','👃','Touch your nose.','We smell with our nose.')]}
];
export const allWords = themes.flatMap(t=>t.words);
export const games: {id:GameKind;name:string;en:string;icon:string;description:string;color:string}[] = [
 {id:'listen',name:'听音选图',en:'Listen & Choose',icon:'🎧',description:'竖起小耳朵，找出听到的朋友',color:'#dfedfb'},
 {id:'match',name:'图片配对',en:'Picture Matching',icon:'🧩',description:'帮声音和图片找到好朋友',color:'#ede6fa'},
 {id:'explore',name:'单词探索',en:'Word Adventure',icon:'🔍',description:'发现一个单词，再做一个小动作',color:'#faedcd'},
 {id:'story',name:'故事挑战',en:'Story Challenge',icon:'📖',description:'听一个小故事，寻找答案',color:'#f9e5dc'},
 {id:'sound',name:'声音侦探',en:'Sound Detective',icon:'🔎',description:'听完整单词，寻找相同首音',color:'#e2f0df'}
];
export interface Story {id:string; title:string; zh:string; scene:string; icon:string; lines:{en:string;zh:string;speaker:string;dialogue:string}[]; question:string; questionZh:string; choices:{text:string;picture:string}[]; answer:number}
export const stories: Story[] = [
 {id:'little-cat',title:'A Little Cat',zh:'小猫的礼物',scene:'forest',icon:'🐱',lines:[
 {en:'Hello! I am Pip, a little cat.',zh:'你好！我是小猫 Pip。',speaker:'🐱',dialogue:'Hello, friend!'},
 {en:'I see a red ball under a tree.',zh:'我看见树下有一个红球。',speaker:'🐱',dialogue:'Look! A red ball!'},
 {en:'A little dog comes to play.',zh:'一只小狗过来玩。',speaker:'🐶',dialogue:'Can I play with you?'},
 {en:'Yes! We roll the ball together.',zh:'好呀！我们一起滚球。',speaker:'🐱',dialogue:'Yes! Let us play!'},
 {en:'The ball rolls to a rabbit.',zh:'球滚到了一只兔子身边。',speaker:'🐰',dialogue:'Here is your ball!'},
 {en:'Thank you! A new friend is a happy gift.',zh:'谢谢你！新朋友就是快乐的礼物。',speaker:'🐱',dialogue:'Thank you, rabbit!'}],question:'What color is the ball?',questionZh:'故事里的球是什么颜色？',choices:[{text:'Red',picture:'🔴'},{text:'Blue',picture:'🔵'},{text:'Green',picture:'🟢'}],answer:0},
 {id:'family',title:'My Happy Family',zh:'全家的小小野餐',scene:'food',icon:'🧺',lines:[
 {en:'Today, my family has a picnic.',zh:'今天，我们全家一起野餐。',speaker:'🧒',dialogue:'Hello! This is my family.'},
 {en:'Mum brings apples. Dad brings bread.',zh:'妈妈带了苹果，爸爸带了面包。',speaker:'👩',dialogue:'Would you like an apple?'},
 {en:'My sister puts a blanket on the grass.',zh:'姐姐在草地上铺好毯子。',speaker:'👧',dialogue:'Come and sit with me.'},
 {en:'My brother sees a bird in the tree.',zh:'弟弟看见树上有一只鸟。',speaker:'👦',dialogue:'Look at the little bird!'},
 {en:'We eat, talk, and sing a little song.',zh:'我们吃东西、聊天，还唱了一首小歌。',speaker:'👨',dialogue:'I am happy with you.'},
 {en:'I help put everything in our bag. I love my family.',zh:'我帮忙把东西收进包里。我爱我的家人。',speaker:'🧒',dialogue:'Let us tidy up together!'}],question:'Who brings the apples?',questionZh:'谁带来了苹果？',choices:[{text:'Mum',picture:'👩'},{text:'Dad',picture:'👨'},{text:'Sister',picture:'👧'}],answer:0},
 {id:'zoo',title:'A Day at the Zoo',zh:'动物园里的发现',scene:'forest',icon:'🦒',lines:[
 {en:'Milo and I visit the zoo today.',zh:'今天，我和 Milo 来到动物园。',speaker:'🦊',dialogue:'What can you see?'},
 {en:'A tall giraffe eats green leaves.',zh:'高高的长颈鹿在吃绿叶。',speaker:'🦒',dialogue:'I like green leaves.'},
 {en:'A big elephant drinks water.',zh:'一头大象在喝水。',speaker:'🐘',dialogue:'Water is good!'},
 {en:'We see two little monkeys in a tree.',zh:'我们看见树上有两只小猴子。',speaker:'🐒',dialogue:'One, two! Hello!'},
 {en:'We watch quietly and give the animals space.',zh:'我们安静地看，给动物留出空间。',speaker:'🦊',dialogue:'Let us watch from here.'},
 {en:'At home, I draw my favorite animal: a giraffe!',zh:'回到家，我画下最喜欢的动物：长颈鹿！',speaker:'🧒',dialogue:'Look at my tall giraffe!'}],question:'How many monkeys are in the tree?',questionZh:'树上有几只小猴子？',choices:[{text:'One',picture:'1️⃣'},{text:'Two',picture:'2️⃣'},{text:'Three',picture:'3️⃣'}],answer:1}
];
export const phonics = [
 {word:'cat',picture:'🐱',parts:['c','a','t'],sounds:['/k/','/æ/','/t/'],tip:'c 在 cat 中发 /k/，不是字母名称 /siː/。短促发声，不加“呃”。'},
 {word:'dog',picture:'🐶',parts:['d','o','g'],sounds:['/d/','/ɑː/（美）· /ɒ/（英）','/ɡ/'],tip:'dog 的中间元音有口音差异；跟随当前口音的完整单词。'},
 {word:'sun',picture:'☀️',parts:['s','u','n'],sounds:['/s/','/ʌ/','/n/'],tip:'/s/ 像轻轻的气流声。把三个声音慢慢连起来：sun。'}
];
export function wordText(word: Word, accent: Accent) { return accent === 'en-GB' && word.uk ? word.uk : word.en; }
export function phraseText(text: string, accent: Accent) { return accent === 'en-GB' ? text.replace(/cookie/g,'biscuit') : text.replace(/\bMum\b/g,'Mom').replace(/\bmum\b/g,'mom'); }
