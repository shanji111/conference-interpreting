const roleOrder = ["simon", "ralph", "piggy", "jack", "roger", "littluns"];
const baseScores = () => ({ ralph: 0, jack: 0, piggy: 0, simon: 0, roger: 0, littluns: 0, decay: 0, ghost: 0, authority: 0 });
const score = (points) => ({ ...baseScores(), ...points });

const questions = [
  {
    title: "题目一：坠落之后",
    titleEn: "Question 1: After the Crash",
    chapter: "The shore is bright. No adults answer.",
    body: ["你从沙滩上醒来，海水很亮，空气很热。飞机残骸散在树林深处，没有成年人出现。几个小孩在哭，几个大一点的男孩已经开始兴奋地探索海岸。有人问：“现在谁说了算？”", "你会怎么做？"],
    bodyEn: ["You wake on the beach. The water is bright, the air is hot. The wreckage is scattered deep in the trees, and no adults appear. A few children are crying; some older boys are already exploring the shore with excitement. Someone asks, “Who is in charge now?”", "What do you do?"],
    options: [
      ["A", "把还活着的人召集起来，确认人数、伤情和能用的东西。", "Gather the survivors, count them, check injuries, and see what can still be used.", score({ ralph: 1 })],
      ["B", "先去树林和岩石附近看看，寻找任何可能派上用场的东西。", "Search the trees and rocks first for anything that might become useful.", score({ piggy: 1 })],
      ["C", "走向稍远一点的地方，听海声、风声和这座岛的声音。", "Walk a little farther away and listen to the sea, the wind, and the island itself.", score({ simon: 1, ghost: 1 })],
      ["D", "躲在阴影里，等别人先行动，至少不做“出头鸟”。", "Stay in the shade and wait for someone else to move first. At least you will not stand out.", score({ littluns: 1, ghost: 1 })]
    ]
  },
  {
    title: "题目二：海螺",
    titleEn: "Question 2: The Shell",
    chapter: "A sound crosses the beach.",
    body: ["有人在浅水边发现了一只巨大的贝壳。它被吹响时，声音穿过海滩和树林，能把四散的孩子重新召集到一起。大家围坐在一起，轮流说话。", "你认为这只贝壳应该用来做什么？"],
    bodyEn: ["Someone finds a huge shell in the shallows. When it is blown, its sound crosses the beach and the trees, calling the scattered children back together. They sit in a circle and begin taking turns to speak.", "What should the shell be used for?"],
    options: [
      ["A", "召集会议，建立说话顺序和共同的规则。", "Call meetings and create an order for speaking, a rule everyone shares.", score({ ralph: 1, authority: 1 })],
      ["B", "告诉所有人，谁声音最大谁说了算。", "Show everyone that the loudest voice decides.", score({ jack: 1 })],
      ["C", "让害怕的人知道，他们还不是孤零零地被丢在岛上。", "Let the frightened know they have not been abandoned alone.", score({ simon: 1 })],
      ["D", "试试看它什么时候会失去作用，甚至碎掉。", "Test when it will stop working, or even when it will break.", score({ roger: 1, decay: 1 })]
    ]
  },
  {
    title: "题目三：名字与秩序",
    titleEn: "Question 3: Names and Order",
    chapter: "A list tries to become a society.",
    body: ["大家开始互相介绍名字。起初这像一个游戏，很快却变成混乱：有人插话，有人嘲笑，有人根本不敢开口。名字、年龄、来处都被喊声淹没。你会怎么做？", "你会怎么处理？"],
    bodyEn: ["Everyone begins introducing names. At first it feels like a game, but soon it becomes noise: interruptions, mockery, and children too afraid to speak. Names, ages, and homes disappear under shouting.", "How do you handle it?"],
    options: [
      ["A", "记录名字，分组，安排谁负责水、火和住所。", "Record names, make groups, and assign water, fire, and shelter.", score({ piggy: 1, ralph: 1 })],
      ["B", "主动站出来，用更大的声音压住混乱，让大家先听一个人的。", "Step forward and use a louder voice to press the chaos down, so everyone listens to one person first.", score({ jack: 1, authority: 1 })],
      ["C", "注意那些没有开口的人，每一个人都应该被记住。", "Notice those who have not spoken. Every person should be remembered.", score({ simon: 1, ghost: 1 })],
      ["D", "跟着最响亮、最有把握的人，至少不要被落下。", "Follow the loudest, most certain person. At least you will not be left behind.", score({ littluns: 1 })]
    ]
  },
  {
    title: "题目四：第一次点火",
    titleEn: "Question 4: The First Fire",
    chapter: "Smoke rises before anyone understands it.",
    body: ["山顶上可以生火。火光一开始明亮温驯，后来却顺着干燥的枝叶失控蔓延，冲向树林。孩子们先是欢呼，后来沉默。随后有人发现，一个小孩不见了。", "火光照在你脸上，你最在意什么？"],
    bodyEn: ["A fire can be made on the mountain. At first it is bright and tame, then it runs through dry branches and spreads out of control toward the trees. The children cheer first, then fall silent. Afterward, someone realizes a child is missing.", "As firelight touches your face, what matters most?"],
    options: [
      ["A", "我们必须重新安排守火的人，不能再这样混乱。", "We must arrange the fire-watch again. It cannot stay this chaotic.", score({ ralph: 1 })],
      ["B", "火证明我们可以控制这座岛。", "The fire proves we can control the island.", score({ jack: 1, decay: 1 })],
      ["C", "火光会照出每个人心里真正害怕的东西。", "Firelight will reveal what everyone is truly afraid of.", score({ simon: 1 })],
      ["D", "火势混乱时，没人会注意我在哪里，这反而让我安心。", "When the fire is chaotic, no one notices where I am. That comforts me.", score({ roger: 1, ghost: 1 })]
    ]
  },
  {
    title: "题目五：第一次狩猎",
    titleEn: "Question 5: The First Hunt",
    chapter: "A blade pauses in the air.",
    body: ["灌木里冲出一头小猪。孩子们的刀已经举起，却突然暂停在半空。那一瞬间，所有人似乎都模糊地意识到：再往前一步，就不只是游戏了。", "你心里在想什么？"],
    bodyEn: ["A small pig bursts from the bushes. The knife is already raised, then suddenly pauses in the air. In that instant, everyone seems dimly aware that one more step would make this no longer a game.", "What crosses your mind?"],
    options: [
      ["A", "我们还没有准备好跨过杀戮这条线。", "We are not ready to cross the line into killing.", score({ ralph: 1, simon: 1 })],
      ["B", "下一次我不会再迟疑。羞耻会让人更想证明自己。", "Next time I will not hesitate. Shame makes a person want to prove himself.", score({ jack: 1, decay: 1 })],
      ["C", "真正可怕的不是有没有血，而是所有人都在等那一刀落下。", "The frightening thing is not whether there will be blood, but that everyone is waiting for the knife to fall.", score({ simon: 1, roger: 1 })],
      ["D", "我只希望这件事快点结束，不要有人逼我表态。", "I only want it to end quickly, before anyone forces me to take a side.", score({ littluns: 1, ghost: 1 })]
    ]
  },
  {
    title: "题目六：棚屋",
    titleEn: "Question 6: Shelters",
    chapter: "Daylight is easy. Night is coming.",
    body: ["有人说必须建棚屋，否则夜晚会很难熬；可是有人想去玩水；有人说狩猎更重要。太阳还很亮，可你已经能想象夜里的风、雨和那些害怕的小孩。", "你会选择什么？"],
    bodyEn: ["Someone says shelters must be built, or the night will be hard to survive. Someone wants to swim. Someone says hunting matters more. The sun is still bright, but you can already imagine the night wind, the rain, and the frightened children.", "What do you choose?"],
    options: [
      ["A", "留下来把棚屋搭完。人不能只靠兴奋和临时决定活下去。", "Stay and finish the shelters. People cannot survive only on excitement and sudden decisions.", score({ ralph: 1 })],
      ["B", "去找肉。空谈庇护没有用，真正能让人服从的是食物。", "Go find meat. Talk of shelter is useless; food is what makes people obey.", score({ jack: 1 })],
      ["C", "陪着害怕的小孩，直到他们愿意睡下。", "Stay with the frightened children until they are willing to sleep.", score({ simon: 1, littluns: 1 })],
      ["D", "做最少的活，不出错，也不冒头，避免被任何一边责备。", "Do the least work, make no mistakes, stay unnoticed, and avoid blame from either side.", score({ littluns: 1, ghost: 1 })]
    ]
  },
  {
    title: "题目七：面具",
    titleEn: "Question 7: The Mask",
    chapter: "Paint loosens the face.",
    body: ["有人把颜色涂到脸上。涂完之后，他好像不再是原来的那个小孩子了。笑声变大了，脚步变重了，原本迟疑的人开始喊叫。人群忽然兴奋起来，好像面具允许他们做平时不敢做的事。", "你感觉到什么？"],
    bodyEn: ["Someone paints color onto his face. Afterward, he no longer seems like the same child. Laughter grows louder, footsteps heavier, and those who hesitated begin to shout. The crowd suddenly brightens with excitement, as if the mask permits what ordinary faces cannot.", "What do you feel?"],
    options: [
      ["A", "这很危险。人越看不见自己的脸，越容易忘记自己做了什么。", "This is dangerous. The less people see their own faces, the more easily they forget what they have done.", score({ ralph: 1, piggy: 1 })],
      ["B", "终于可以暂时摆脱规则、名字和别人的眼光。", "At last, rules, names, and other people’s eyes can be escaped for a while.", score({ jack: 1, decay: 1 })],
      ["C", "面具不只是遮住脸，而是露出心里早就存在的东西。", "A mask does not only cover the face. It reveals what was already inside.", score({ simon: 1, decay: 1 })],
      ["D", "戴上它以后，别人就看不见我的害怕了。", "Once I wear it, others cannot see my fear.", score({ littluns: 1, ghost: 1 })]
    ]
  },
  {
    title: "题目八：来自海的野兽",
    titleEn: "Question 8: The Beast from Water",
    chapter: "The sea stops being bright.",
    body: ["夜里，一个小孩说海里有东西。大家笑他，说那只是梦。可是海面黑得没有边，笑声也变得越来越勉强。夜晚越来越深，海水不再像白天那样明亮，黑暗从四面慢慢靠近。", "你会怎么回应？"],
    bodyEn: ["At night, a child says there is something in the sea. Everyone laughs and calls it a dream. But the water is endlessly black, and the laughter becomes less certain. Night deepens. The sea no longer shines as it did by day, and darkness presses in from every side.", "How do you respond?"],
    options: [
      ["A", "让他说完。恐惧如果不被听见，就会在黑暗里长大。", "Let him finish. If fear is not heard, it grows in the dark.", score({ ralph: 1, simon: 1 })],
      ["B", "用更坚定、更响亮的声音压过他。人群需要的是安全感，不是真相。", "Drown him out with a firmer, louder voice. A crowd needs safety, not truth.", score({ jack: 1, authority: 1 })],
      ["C", "我相信他确实看见了某种真实，哪怕那不一定是怪物。", "I believe he saw something real, even if it was not exactly a monster.", score({ simon: 1, ghost: 1 })],
      ["D", "只要大多数人说没有，我也说没有。夜晚已经够可怕了。", "If most people say there is nothing, I will say it too. Night is frightening enough.", score({ littluns: 1 })]
    ]
  },
  {
    title: "题目九：来自天空的野兽",
    titleEn: "Question 9: The Beast from Air",
    chapter: "A shadow borrows life from the wind.",
    body: ["山顶出现了一个模糊的黑影。风吹动它，它便一起一伏，像某种活着的东西。没有人真正看清它，但每个人都开始谈论它。", "你会怎么做？"],
    bodyEn: ["A blurred black shape appears on the mountain. When the wind moves it, it rises and falls like something alive. No one has truly seen it, yet everyone begins speaking of it.", "What do you do?"],
    options: [
      ["A", "组织人去确认。不能让谣言统治我们。", "Organize a group to confirm it. Rumor cannot be allowed to rule us.", score({ ralph: 1, piggy: 1 })],
      ["B", "把它变成共同的敌人。只要大家害怕同一个东西，就会团结。", "Turn it into a common enemy. If everyone fears the same thing, they will unite.", score({ jack: 1, decay: 1 })],
      ["C", "怀疑它不是野兽，而是某种被误认的东西。", "Suspect it is not a beast, but something misread.", score({ simon: 1, ghost: 1 })],
      ["D", "离山远一点，不问太多。知道得越多，可能越危险。", "Stay away from the mountain and ask less. Knowing more may be dangerous.", score({ littluns: 1, ghost: 1 })]
    ]
  },
  {
    title: "题目十：盛宴",
    titleEn: "Question 10: The Feast",
    chapter: "Rhythm replaces speech.",
    body: ["烤肉的气味、火光、雨声和脚步混在一起。人群开始唱同一句话，声音越来越齐，动作越来越像一个整体，个人的脸在火光里变得模糊。", "你的位置在哪里？"],
    bodyEn: ["The smell of roast meat, firelight, rain, and stamping feet mix together. The crowd begins chanting the same words. The voices become more unified, the bodies more like one body, and individual faces blur in the firelight.", "Where are you?"],
    options: [
      ["A", "站在边缘，试图让大家冷静下来。", "At the edge, trying to calm everyone down.", score({ ralph: 1 })],
      ["B", "站进圆圈中央，享受声音变得整齐、身体变得有力的时刻。", "In the center of the circle, enjoying the moment when voices align and bodies feel powerful.", score({ jack: 1, decay: 1 })],
      ["C", "听见节奏下面还有另一种声音，因此感到没由来的恐惧。", "Hearing another sound beneath the rhythm, and feeling a fear without a clear cause.", score({ simon: 1, ghost: 1 })],
      ["D", "融进人群。单独站着太危险。", "Melt into the crowd. Standing alone is too dangerous.", score({ littluns: 1 })]
    ]
  },
  {
    title: "题目十一：林中之物",
    titleEn: "Question 11: The Thing in the Clearing",
    chapter: "The offering knows too much.",
    body: ["孩子们在林间空地里插了一个腐坏的祭品，留给所谓的野兽。苍蝇围绕它，空气发甜又发臭。它明明只是死物，却像知道所有秘密。你站在它面前。", "你会怎么做？"],
    bodyEn: ["In a clearing, the children have planted a rotting offering for the so-called beast. Flies circle it. The air is sweet and foul. It is only a dead thing, yet it seems to know every secret. You stand before it.", "What do you do?"],
    options: [
      ["A", "转身离开，把人带回火边。这种东西应该留在黑暗里。", "Turn away and bring people back to the fire. This kind of thing belongs in the dark.", score({ ralph: 1, piggy: 1 })],
      ["B", "承认它说出了大家真正想要的东西，从现在起，没有什么是不可能的。", "Admit that it has spoken what everyone truly wants. From now on, nothing is impossible.", score({ jack: 1, decay: 2 })],
      ["C", "一直盯着它，思考。", "Keep staring at it, thinking.", score({ simon: 1, decay: 1 })],
      ["D", "假装没有看见。大家都接受了，我也只能接受。", "Pretend not to see it. Everyone else has accepted it, so I can only accept it too.", score({ littluns: 1, ghost: 1 })]
    ]
  },
  {
    title: "题目十二：暴雨之夜",
    titleEn: "Question 12: The Night of Rain",
    chapter: "Truth enters too late.",
    body: ["暴雨落下。人群在火光里跳舞、呼喊、围成圆圈。就在这时，一个人从黑暗中跌跌撞撞地走来，像是要告诉大家某个真相。喊声、脚步和恐惧混在一起。大家已经失控。", "你会怎么做？"],
    bodyEn: ["Rain falls hard. The crowd dances and shouts in firelight, closing into a circle. Then someone stumbles out of the darkness, as if carrying a truth to tell. Shouting, footsteps, and fear mix together. Everyone has lost control.", "What do you do?"],
    options: [
      ["A", "冲进去阻止，哪怕自己也可能被一起吞没。", "Rush in to stop it, even if you may be swallowed with them.", score({ ralph: 1, piggy: 1 })],
      ["B", "继续喊，继续跳，直到个人的声音消失在人群里。", "Keep shouting, keep dancing, until the individual voice disappears into the crowd.", score({ jack: 1, decay: 1 })],
      ["C", "看见真相正在靠近，却意识到它已经来不及被听见。", "See truth approaching, and realize it is already too late for it to be heard.", score({ simon: 1, ghost: 1 })],
      ["D", "跟着做。因为停下来就要承担责任。", "Follow along, because stopping would mean taking responsibility.", score({ littluns: 1, ghost: 1 })]
    ]
  },
  {
    title: "题目十三：破碎的眼镜",
    titleEn: "Question 13: The Broken Glasses",
    chapter: "Fire becomes property.",
    body: ["能点火的工具被夺走了。火也不再属于所有人，曾经用来求救的东西，现在成了另一群人掌握权力的来源。黑暗里，剩下的人越来越少。", "你认为下一步应该怎么做？"],
    bodyEn: ["The tool that can make fire has been taken. Fire no longer belongs to everyone. What once served as a signal for rescue has become the source of another group’s power. In the dark, fewer and fewer remain.", "What should be done next?"],
    options: [
      ["A", "带着剩下的人去要求归还，哪怕希望极小。", "Take the remaining people and demand it back, even if hope is small.", score({ ralph: 1, piggy: 1 })],
      ["B", "用夺来的东西建立新的中心。火在哪里，人群就会往哪里去。", "Use what was taken to build a new center. Wherever the fire is, the crowd will go.", score({ jack: 1, authority: 1 })],
      ["C", "认为文明只剩一层薄薄的壳，挣扎毫无用处。", "Believe civilization is only a thin shell now, and struggle is useless.", score({ simon: 1 })],
      ["D", "谁有火就跟谁走。冷和黑暗比羞耻更可怕。", "Follow whoever has fire. Cold and darkness are more frightening than shame.", score({ littluns: 1 })]
    ]
  },
  {
    title: "题目十四：石头落下",
    titleEn: "Question 14: The Falling Rock",
    chapter: "A voice is broken with the shell.",
    body: ["悬崖上，曾经代表规则的东西被举起，曾经相信理性的人还在说话。下一秒，巨石落下，海螺不再发声，仿佛岛本来就该如此安静。", "你感到什么？"],
    bodyEn: ["On the cliff, the thing that once represented rules is raised. The one who still believes in reason is still speaking. The next second, the great rock falls, and the shell no longer sounds, as if the island was always meant to be this quiet.", "What do you feel?"],
    options: [
      ["A", "这不是意外，岛已经彻底改变了我们。", "This is not an accident. The island has completely changed us.", score({ ralph: 1, simon: 1 })],
      ["B", "沉默比解释更有力量。没人需要承认什么，事实已经完成。", "Silence is stronger than explanation. No one needs to admit anything; the fact is complete.", score({ roger: 1, decay: 1 })],
      ["C", "有些真理被砸碎之后，才让所有人看见它曾经存在。", "Some truths are only seen after they have been smashed.", score({ piggy: 1, simon: 1 })],
      ["D", "我只想站在不会被砸到的一边。活下来比判断对错更急迫。", "I only want to stand where I will not be struck. Survival is more urgent than judging right from wrong.", score({ littluns: 1, ghost: 1 })]
    ]
  },
  {
    title: "题目十五：追猎",
    titleEn: "Question 15: The Hunt",
    chapter: "The signal fire becomes a weapon.",
    body: ["最后一个逃跑的人钻进丛林。为了逼他出来，整座岛被点燃。最初作为求救信号的火，如今变成追杀的工具。烟升上天空，树林像一只巨大的兽一样燃烧。", "你会怎么做？"],
    bodyEn: ["The last fugitive dives into the jungle. To force him out, the whole island is set alight. The fire that first served as a rescue signal has become a tool of pursuit. Smoke climbs into the sky, and the forest burns like a huge beast.", "What do you do?"],
    options: [
      ["A", "逃跑，但仍想让这场火变回求救信号，哪怕它已经失控。", "Run, but still try to turn this fire back into a signal, even though it has gone out of control.", score({ ralph: 1, simon: 1 })],
      ["B", "追上去。既然游戏已经开始，就必须有一个结尾。", "Chase him. Since the game has begun, it must have an ending.", score({ jack: 1, decay: 1 })],
      ["C", "藏在树影里，看一群人类怎样追逐另一个人类。", "Hide in the trees and watch humans hunt another human.", score({ simon: 1, roger: 1, ghost: 1 })],
      ["D", "加入追赶。免得成为下一个目标。", "Join the chase, so you do not become the next target.", score({ littluns: 1, ghost: 1 })]
    ]
  },
  {
    title: "题目十六：军官",
    titleEn: "Question 16: The Officer",
    chapter: "The outside world arrives cleanly dressed.",
    body: ["烟雾尽头，一个大人出现了。制服干净，语气惊讶。他看着满脸脏污、手持长矛的孩子们，仿佛无法相信他们竟然会变成这样。追猎停止了，哭声突然爆发。", "你第一反应是？"],
    bodyEn: ["At the end of the smoke, an adult appears. His uniform is clean, his voice surprised. He looks at the filthy children holding spears as if he cannot believe they have become this. The hunt stops, and crying suddenly breaks open.", "What is your first reaction?"],
    options: [
      ["A", "羞愧。因为我们本来应该守住某些东西，却没有守住。", "Shame. We were supposed to keep certain things, and we failed.", score({ ralph: 1, authority: 1 })],
      ["B", "愤怒。因为一切还没有结束，游戏就被外力打断了。", "Anger, because everything was interrupted before the game could end.", score({ jack: 1, decay: 1 })],
      ["C", "之后呢？", "What comes after this?", score({ simon: 1, piggy: 1, authority: 1 })],
      ["D", "松一口气。只要有人接管，就终于不用自己判断了。", "Relief. If someone takes over, I no longer have to judge for myself.", score({ littluns: 1, authority: 1 })]
    ]
  }
];

const results = {
  ralph: {
    type: "Regular Result",
    name: "Ralph｜The Keeper of the Fire",
    subtitle: "文明的守火人",
    copy: ["你会在混乱中寻找火、会议和回家的方向。你相信人必须聚在一起说话，相信规则能暂时挡住恐惧，也相信救援仍然可能到来。", "但你的悲剧也在这里：文明不是天然会胜利的东西。它需要被反复维护，需要有人在别人厌倦它、嘲笑它、背叛它的时候，仍然守着那堆火。", "你不是没有恐惧。", "你只是选择不把恐惧交给黑暗。"],
    copyEn: ["In chaos, you look for fire, meetings, and the direction home. You believe people must gather and speak, that rules can hold fear back for a while, and that rescue may still come.", "Your tragedy lives there too: civilization does not win by nature. It must be maintained again and again, even when others grow tired of it, mock it, or betray it.", "You are not without fear.", "You simply choose not to hand fear over to the dark."],
    line: "You keep looking toward the smoke."
  },
  jack: {
    type: "Regular Result",
    name: "Jack｜The King of the Hunters",
    subtitle: "猎队的王",
    copy: ["你不愿意一直等待一艘可能永远不会来的船。你相信行动、力量、肉、仪式和被追随的感觉。你知道人群会厌倦会议，却很少厌倦胜利。", "可是当你发现恐惧可以被利用，面具可以遮住羞耻，暴力可以制造忠诚，你就会越来越难回到原来的自己。", "你以为你征服了岛。", "其实岛也征服了你。"],
    copyEn: ["You refuse to wait forever for a ship that may never come. You believe in action, strength, meat, ritual, and the feeling of being followed. You know crowds tire of meetings, but rarely tire of victory.", "Yet once you discover fear can be used, masks can hide shame, and violence can manufacture loyalty, it becomes harder and harder to return to who you were.", "You thought you conquered the island.", "The island conquered you too."],
    line: "The mask does not free you; it teaches you what freedom can become."
  },
  piggy: {
    type: "Regular Result",
    name: "Piggy｜The Mocked Voice of Reason",
    subtitle: "被嘲笑的理性",
    copy: ["你看见问题的关键：火、工具、规则、证据、计划。你总想把事情说清楚，好像只要逻辑足够清晰，人们就会愿意听。", "但这座岛残酷地提醒你：理性如果没有制度、尊重和力量保护，就可能被嘲笑、被抢夺，最后被粉碎。你站在一个不奖励正确的世界里。", "你手里拿着答案。", "可是人群已经不再寻找答案。"],
    copyEn: ["You see what matters: fire, tools, rules, evidence, plans. You keep trying to make things clear, as if clear logic would make people listen.", "But the island reminds you cruelly: reason without institutions, respect, and protection can be mocked, stolen, and finally crushed. You stand in a world that does not reward being right.", "You hold the answer in your hands.", "But the crowd is no longer looking for answers."],
    line: "Reason speaks, and the island laughs."
  },
  simon: {
    type: "Regular Result",
    name: "Simon｜The One Who Sees the Darkness",
    subtitle: "看见黑暗的人",
    copy: ["你不像 Ralph 那样管理秩序，也不像 Jack 那样制造狂热。你更像一个独自进入树林的人，试图理解恐惧本身。", "你隐约知道，真正的野兽不在山上，不在海里，也不在夜晚。它在人心里。真相未必能拯救人，尤其当人群已经开始唱歌、跳舞、围成一个圈。", "你看见了黑暗。", "但黑暗未必允许你把它说出来。"],
    copyEn: ["You do not manage order like Ralph, nor create frenzy like Jack. You are more like someone who enters the trees alone, trying to understand fear itself.", "You dimly know the real beast is not on the mountain, not in the sea, and not in the night. It lives inside people. Truth may not save anyone, especially once the crowd has begun to chant, dance, and close into a circle.", "You have seen the darkness.", "But the darkness may not let you speak of it."],
    line: "You do not fear the beast because you know where it lives."
  },
  roger: {
    type: "Regular Result",
    name: "Roger｜The Silent Stone",
    subtitle: "沉默的石头",
    copy: ["你很少第一个说话，但你一直在观察。你关心的不是谁说得对，而是界线在哪里：什么还会被惩罚？什么已经不会？人到底能走多远？", "别人以为沉默意味着无害。", "可有些石头落下之前，从不发出声音。"],
    copyEn: ["You rarely speak first, but you are always watching. You care less about who is right than where the boundary is: what will still be punished, what no longer will be, and how far a person can go.", "Others think silence means harmlessness.", "But some stones make no sound before they fall."],
    line: "The quietest hand can test the deepest limit."
  },
  littluns: {
    type: "Regular Result",
    name: "Littluns｜The Child Who Hides in the Crowd",
    subtitle: "躲进人群的孩子",
    copy: ["你不是岛上的暴君，也不是先知。你只是害怕。你需要火光，需要人群，需要一个声音告诉你什么是安全的。", "你未必主动残忍，但这座岛不会轻易放过这种无辜。因为集体暴力不只需要命令者和施暴者，也需要许多害怕、沉默、随大流的人。", "你只是想活下来。", "可有时，活下来的方式也会改变一个人。"],
    copyEn: ["You are not the island’s tyrant, nor its prophet. You are afraid. You need firelight, a crowd, and a voice to tell you what is safe.", "You may not be actively cruel, but the island will not easily spare this innocence. Collective violence needs not only commanders and attackers, but also many frightened, silent people who follow along.", "You only wanted to survive.", "But sometimes the way one survives also changes a person."],
    line: "Safety can become a shape of surrender."
  },
  pigsHead: {
    type: "Hidden Result",
    name: "The Pig’s Head｜The Decay of Reason",
    subtitle: "腐烂的猪头｜理性消失之后",
    copy: ["你不是某个孩子。", "你是他们共同制造出来的声音。", "你挂在木桩上，腐烂、发臭，被苍蝇包围，比所有活物都更了解这座岛。你知道野兽不需要真的从树林里走出来。只要他们愿意相信恐惧，愿意献祭，愿意把暴力称为秩序，你就已经存在。", "你是理性消失后的回声。", "是人类把自己的黑暗供奉起来之后，听见的笑声。"],
    copyEn: ["You are not one child.", "You are the voice they have made together.", "You hang on a stake, rotting and sweet with flies, understanding the island better than anything alive. You know the beast does not need to walk out of the trees. If they are willing to believe fear, offer sacrifice, and call violence order, you already exist.", "You are the echo after reason disappears.", "You are the laughter people hear after they worship their own darkness."],
    line: "The beast does not arrive. It is invited."
  },
  parachutist: {
    type: "Hidden Result",
    name: "The Dead Parachutist｜Dead from the Beginning",
    subtitle: "飞行员的尸体｜一开始就死去的文明",
    copy: ["你从成人世界坠落，却没有带来保护。", "你带来的只是影子、误认和恐惧。", "孩子们把你看成野兽，因为他们需要一个外部怪物来解释内部的恐惧。你不能说话，不能辩解，只能随着风在山顶起伏，成为所有人错误理解世界的证据。", "岛外不是天堂，成人世界也并不清白。战争早已发生，死亡早已降落。孩子们不是从文明滑向野蛮，而是在一个本就破碎的文明阴影下，重复了成人世界的暴力。"],
    copyEn: ["You fell from the adult world, but brought no protection.", "You brought only shadow, misreading, and fear.", "The children see you as the beast because they need an outside monster to explain an inner terror. You cannot speak or defend yourself. You can only rise and fall with the wind on the mountain, becoming evidence for everyone’s mistaken reading of the world.", "Beyond the island is not paradise, and the adult world is not innocent. War has already happened; death has already landed. The children do not slide from civilization into savagery. They repeat adult violence under the shadow of a civilization already broken."],
    line: "The dead thing moves, and the living call it truth."
  },
  officer: {
    type: "Hidden Result",
    name: "The Naval Officer｜The Children Are Saved. But What About the Adults?",
    subtitle: "海军军官｜孩子获救了，大人呢？",
    copy: ["你出现在最后，秩序突然回归。", "追猎停止了，孩子们哭了，海滩重新变成海滩。", "可是你的制服、军舰和惊讶让这个“获救”充满讽刺。你震惊于孩子们的野蛮，却来自一个正在以更大规模实践野蛮的成人世界。", "你救下了孩子。", "但这个故事真正的问题是：", "谁来救大人？"],
    copyEn: ["You appear at the end, and order suddenly returns.", "The hunt stops, the children cry, and the beach becomes a beach again.", "Yet your uniform, warship, and surprise make this rescue bitterly ironic. You are shocked by the children’s savagery, while coming from an adult world practicing savagery on a larger scale.", "You saved the children.", "But the real question of the story is:", "Who will save the adults?"],
    line: "The children are saved by a world that has not saved itself."
  }
};

let current = 0;
let answers = [];
let totals = baseScores();
let shownToasts = { decay: false, ghost: false, authority: false };
let isWhispering = false;
let whisperQuestions = new Set();
let q15TextModeActive = false;
let q15TextModeHandler = null;

const phaseClasses = ["phase-1", "phase-2", "phase-3", "phase-4", "phase-5", "phase-6", "phase-final"];
const whispers = [
  "The shell is still whole.",
  "Smoke rises, but no one is watching.",
  "The mask fits too well.",
  "Fear needs a shape.",
  "The circle closes.",
  "The rock remembers gravity.",
  "Fire has forgotten the way home.",
  "Rescue is already at war."
];

const toastMessages = {
  decay: "The air begins to rot. Something is laughing behind the flies.",
  ghost: "A shape moves on the mountain, but it has no voice.",
  authority: "Somewhere beyond the island, a ship is already at war."
};

const resultImages = {
  ralph: "photo/Ralph.jpg",
  jack: "photo/Jack.jpg",
  piggy: "photo/Piggy.jpg",
  simon: "photo/Simon.jpg",
  roger: "photo/Roger.jpg",
  littluns: "photo/Littluns.jpg",
  pigsHead: "photo/腐烂的猪头.png",
  parachutist: "photo/飞行员的尸体.png",
  officer: "photo/海军军官.png"
};

const screens = {
  start: document.getElementById("start-screen"),
  quiz: document.getElementById("quiz-screen"),
  transition: document.getElementById("transition-screen"),
  result: document.getElementById("result-screen")
};

function showScreen(name) {
  Object.values(screens).forEach((screen) => screen.classList.remove("active"));
  screens[name].classList.add("active");
  if (name === "transition" || name === "result") setPhase("phase-final");
}

function addScores(points) {
  Object.keys(totals).forEach((key) => {
    totals[key] += points[key] || 0;
  });
}

function pickWhisperQuestions() {
  const pool = Array.from({ length: questions.length }, (_, index) => index);
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  whisperQuestions = new Set(pool.slice(0, 4));
}

function setPhase(phase) {
  document.body.classList.remove(...phaseClasses);
  document.body.classList.add(phase);
  document.body.dataset.phase = phase;
}

function phaseForQuestion(index) {
  const questionNumber = index + 1;
  if (questionNumber <= 3) return "phase-1";
  if (questionNumber <= 6) return "phase-2";
  if (questionNumber <= 9) return "phase-3";
  if (questionNumber <= 12) return "phase-4";
  if (questionNumber <= 15) return "phase-5";
  return "phase-6";
}

function getBeastVerdict() {
  const hiddenScores = [
    ["decay", totals.decay],
    ["ghost", totals.ghost],
    ["authority", totals.authority]
  ];
  const maxScore = Math.max(...hiddenScores.map(([, value]) => value));
  if (maxScore < 3) {
    return {
      en: "You doubted the beast, but the island kept speaking.",
      zh: "你怀疑野兽，但岛仍在说话。"
    };
  }
  const top = hiddenScores.filter(([, value]) => value === maxScore).map(([key]) => key);
  if (top.includes("decay")) {
    return {
      en: "You fed the beast with ritual.",
      zh: "你用仪式喂养了野兽。"
    };
  }
  if (top.includes("ghost")) {
    return {
      en: "You gave the beast a shadow.",
      zh: "你给了野兽一个影子。"
    };
  }
  return {
    en: "You waited for someone else to name the beast.",
    zh: "你等待别人来命名野兽。"
  };
}

function showToast(kind) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = `hidden-toast ${kind}`;
  toast.innerHTML = `<p class="toast-title">岛在回应你</p><p class="toast-title english">The island answers.</p><p class="toast-message">${toastMessages[kind]}</p>`;
  container.appendChild(toast);
  document.body.classList.add("island-shaking");
  window.setTimeout(() => document.body.classList.remove("island-shaking"), 720);
  window.setTimeout(() => toast.classList.add("leaving"), 3300);
  window.setTimeout(() => toast.remove(), 3950);
}

function checkHiddenToasts() {
  ["decay", "ghost", "authority"].forEach((kind) => {
    if (!shownToasts[kind] && totals[kind] >= 3) {
      shownToasts[kind] = true;
      showToast(kind);
    }
  });
}

function showWhisper(text, onDone) {
  const panel = document.getElementById("whisper-panel");
  document.getElementById("whisper-text").textContent = text;
  panel.hidden = false;
  requestAnimationFrame(() => panel.classList.add("active"));
  window.setTimeout(() => {
    panel.classList.remove("active");
    window.setTimeout(() => {
      panel.hidden = true;
      onDone();
    }, 220);
  }, 820);
}

function showBeastTakeover(onDone) {
  const panel = document.getElementById("beast-fullscreen");
  panel.hidden = false;
  document.body.classList.add("beast-takeover");
  requestAnimationFrame(() => panel.classList.add("active"));
  window.setTimeout(() => {
    panel.classList.remove("active");
    document.body.classList.remove("beast-takeover");
    window.setTimeout(() => {
      panel.hidden = true;
      onDone();
    }, 260);
  }, 1650);
}

function clearQ15TextMode() {
  document.body.classList.remove("q15-text-mode");
  q15TextModeActive = false;
  const screen = document.getElementById("quiz-screen");
  if (q15TextModeHandler) {
    screen.removeEventListener("click", q15TextModeHandler);
    q15TextModeHandler = null;
  }
}

function showQ15TextMode(onDone) {
  const screen = document.getElementById("quiz-screen");
  document.body.classList.add("q15-text-mode");
  q15TextModeActive = true;
  q15TextModeHandler = () => {
    if (!q15TextModeActive) return;
    clearQ15TextMode();
    onDone();
  };
  window.setTimeout(() => {
    screen.addEventListener("click", q15TextModeHandler, { once: true });
  }, 80);
}

function renderQuestion() {
  const q = questions[current];
  setPhase(phaseForQuestion(current));
  document.getElementById("progress-label").textContent = `Question ${current + 1} / ${questions.length}`;
  document.getElementById("progress-fill").style.width = `${((current + 1) / questions.length) * 100}%`;
  document.getElementById("chapter-kicker").textContent = q.chapter;
  document.getElementById("question-title").textContent = q.title;
  document.getElementById("question-title-en").textContent = q.titleEn;
  document.getElementById("question-body").innerHTML = q.body.map((line) => `<p>${line}</p>`).join("");
  document.getElementById("question-body-en").innerHTML = q.bodyEn.map((line) => `<p>${line}</p>`).join("");

  const options = document.getElementById("options");
  options.innerHTML = "";
  q.options.forEach(([letter, zh, en, points], index) => {
    const button = document.createElement("button");
    button.className = "option-btn";
    button.innerHTML = `<strong>${letter}</strong><span>${zh}</span><span class="en">${en}</span>`;
    button.addEventListener("click", () => chooseOption(index, points));
    options.appendChild(button);
  });
}

function chooseOption(index, points) {
  if (isWhispering) return;
  isWhispering = true;
  answers.push(index);
  addScores(points);
  checkHiddenToasts();
  const advance = () => {
    current += 1;
    isWhispering = false;
    if (current >= questions.length) {
      showScreen("transition");
    } else {
      renderQuestion();
    }
  };
  if (current === 14) {
    showQ15TextMode(advance);
    return;
  }
  if (whisperQuestions.has(current)) {
    showWhisper(whispers[Math.floor(Math.random() * whispers.length)], advance);
  } else {
    advance();
  }
}

function calibratedRoleScore(role) {
  const means = {
    ralph: 4.0,
    jack: 3.62,
    piggy: 2.0,
    simon: 5.0,
    roger: 1.25,
    littluns: 3.88
  };
  const deviations = {
    ralph: 1.73,
    jack: 1.62,
    piggy: 1.30,
    simon: 1.80,
    roger: 0.97,
    littluns: 1.64
  };
  return (totals[role] - means[role]) / deviations[role];
}

function determineResult() {
  const r = totals;
  if (r.decay >= 7 && r.jack + r.roger >= r.ralph + r.piggy) return "pigsHead";
  if (r.ghost >= 8 && r.simon + r.littluns >= r.jack + r.ralph) return "parachutist";
  if (r.authority >= 4 && r.ralph + r.piggy + 1 >= r.jack + r.roger) return "officer";

  const scored = roleOrder.map((role) => [role, calibratedRoleScore(role)]);
  const max = Math.max(...scored.map(([, value]) => value));
  return roleOrder.find((role) => Math.abs(calibratedRoleScore(role) - max) < 0.00001);
}

function renderResult() {
  const key = determineResult();
  const result = results[key];
  const image = document.getElementById("result-image");
  image.src = resultImages[key];
  image.alt = result.name;
  const [mainName, titleName] = result.name.split("｜");
  document.getElementById("result-name").innerHTML = `<span class="latin">${mainName}</span>`;
  document.getElementById("result-subtitle").innerHTML = `${result.subtitle}<span class="result-title-en latin">${titleName}</span>`;
  document.getElementById("result-copy").innerHTML = result.copy.map((line) => `<p>${line}</p>`).join("");
  document.getElementById("result-copy-en").innerHTML = result.copyEn.map((line) => `<p>${line}</p>`).join("");
  const verdict = getBeastVerdict();
  document.getElementById("beast-verdict").innerHTML = `<p class="latin">${verdict.en}</p><p>${verdict.zh}</p>`;
  document.getElementById("result-line").textContent = result.line;
  showScreen("result");
}

function restart() {
  current = 0;
  answers = [];
  totals = baseScores();
  shownToasts = { decay: false, ghost: false, authority: false };
  isWhispering = false;
  clearQ15TextMode();
  pickWhisperQuestions();
  document.getElementById("toast-container").innerHTML = "";
  document.getElementById("whisper-panel").hidden = true;
  document.getElementById("whisper-panel").classList.remove("active");
  document.getElementById("beast-fullscreen").hidden = true;
  document.getElementById("beast-fullscreen").classList.remove("active");
  document.body.classList.remove("beast-takeover");
  renderQuestion();
  showScreen("start");
}

document.getElementById("start-btn").addEventListener("click", () => {
  current = 0;
  answers = [];
  totals = baseScores();
  shownToasts = { decay: false, ghost: false, authority: false };
  isWhispering = false;
  clearQ15TextMode();
  pickWhisperQuestions();
  document.getElementById("toast-container").innerHTML = "";
  document.getElementById("whisper-panel").hidden = true;
  document.getElementById("whisper-panel").classList.remove("active");
  document.getElementById("beast-fullscreen").hidden = true;
  document.getElementById("beast-fullscreen").classList.remove("active");
  document.body.classList.remove("beast-takeover");
  renderQuestion();
  showScreen("quiz");
});
document.getElementById("reveal-btn").addEventListener("click", renderResult);
document.getElementById("restart-btn").addEventListener("click", restart);
