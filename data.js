// Authentic Nuovissimo Progetto Italiano 1 (A1-A2) 0 -> 20% Curriculum Data
const LEVELS = [
  {
    id: 1,
    emoji: "🏛️",
    title: "名词的性别与数量密码",
    subtitle: "告别死记硬背！看懂词尾 -o / -a / -e，一眼识破阴阳性与单复数",
    bookRef: "导入单元 B · 原版 p. 7–8",
    workbookRef: "练习册 Unità introduttiva es. 1–4（可用 iPad 手写同步）",
    xpReward: 120,
    video: "media/videos/07.mp4",
    videoTitle: "老师精讲视频 · 导入单元 (07.mp4)",
    audio: "media/audio/track_02.mp3",
    biliUrl: "https://bili2233.cn/bkSg6vA",
    blackboard: {
      intro: "意大利语的每个名词都有“性别”（阳性或阴性）和“数量”（单数或复数）。别怕，90% 只要看最后一个字母就能直接判断！✨",
      rules: [
        {
          title: "🔑 核心公式 1：名词词尾变形表",
          desc: "阳性单数通常以 -o 结尾，变复数改 -i；阴性单数通常以 -a 结尾，变复数改 -e；以 -e 结尾的名词男女都有，变复数统一改 -i！"
        },
        {
          title: "🔑 核心公式 2：形容词必须“跟着名词变”",
          desc: "意大利语形容词通常放在名词后面，而且必须和名词保持“性、数一致”。比如：ragazzo alto（高个男孩）→ ragazzi alti（高个男孩们）；casa nuova（新房子）→ case nuove（新房子们）。"
        }
      ],
      tableHeaders: ["词性 / 数量", "单数词尾", "复数词尾", "原书经典例词（点击听发音 🔊）"],
      tableRows: [
        ["<span class='tag-m'>阳性 Maschile</span>", "<b>-o</b>", "<b>-i</b>", "<span class='it-word' data-say='ragazzo, ragazzi'>ragazzo → ragazzi</span> (男孩)"],
        ["<span class='tag-m'>阳性 Maschile</span>", "<b>-o</b>", "<b>-i</b>", "<span class='it-word' data-say='libro, libri'>libro → libri</span> (书)"],
        ["<span class='tag-f'>阴性 Femminile</span>", "<b>-a</b>", "<b>-e</b>", "<span class='it-word' data-say='ragazza, ragazze'>ragazza → ragazze</span> (女孩)"],
        ["<span class='tag-f'>阴性 Femminile</span>", "<b>-a</b>", "<b>-e</b>", "<span class='it-word' data-say='casa, case'>casa → case</span> (房子)"],
        ["<span class='tag-n'>阳性/阴性 -e</span>", "<b>-e</b>", "<b>-i</b>", "<span class='it-word' data-say='studente, studenti'>studente → studenti</span> (男学生)"],
        ["<span class='tag-n'>阳性/阴性 -e</span>", "<b>-e</b>", "<b>-i</b>", "<span class='it-word' data-say='notte, notti'>notte → notti</span> (夜晚)"]
      ]
    },
    builders: [
      {
        prompt: "🧩 拼装 1：把「ragazzo（男孩，阳单）」变成复数「男孩们」：",
        options: ["ragazze", "ragazzi", "ragazzo"],
        answer: 1,
        explain: "阳性单数 -o 结尾 → 变复数改成 -i：ragazzi！🎉"
      },
      {
        prompt: "🧩 拼装 2：给阴性单数名词「casa（房子）」搭配「新的（nuovo/a）」：",
        options: ["casa nuovo", "casa nuova", "casa nuove"],
        answer: 1,
        explain: "casa 是阴性单数（-a），所以形容词也要变成阴性单数 nuova → casa nuova！✨"
      },
      {
        prompt: "🧩 拼装 3：把「studente（学生，-e 结尾）」变成复数：",
        options: ["studente", "studentei", "studenti"],
        answer: 2,
        explain: "以 -e 结尾的名词，无论阴阳，变复数统一把 -e 改成 -i → studenti！🔥"
      }
    ],
    dialogues: [
      {
        speaker: "例句 1 · 原版 p. 8 es. 4",
        it: "ragazzo alto → ragazzi alti",
        zh: "高个子男孩 → 高个子男孩们",
        words: [
          { it: "ragazzo", logic: "名词 · 阳单 (-o) · 男孩" },
          { it: "alto", logic: "形容词 · 阳单 (-o) · 高的" },
          { it: "ragazzi", logic: "名词 · 阳复 (-i) · 男孩们" },
          { it: "alti", logic: "形容词 · 阳复 (-i) · 跟着变 -i" }
        ]
      },
      {
        speaker: "例句 2 · 原版 p. 8 es. 4",
        it: "casa nuova → case nuove",
        zh: "新房子 → 新房子们",
        words: [
          { it: "casa", logic: "名词 · 阴单 (-a) · 房子" },
          { it: "nuova", logic: "形容词 · 阴单 (-a) · 新的" },
          { it: "case", logic: "名词 · 阴复 (-e) · 房子们" },
          { it: "nuove", logic: "形容词 · 阴复 (-e) · 跟着变 -e" }
        ]
      },
      {
        speaker: "例句 3 · 原版 p. 7",
        it: "italiano / italiana",
        zh: "意大利人（男）/ 意大利人（女）",
        words: [
          { it: "italiano", logic: "阳单 (-o) · 意大利的/男意大利人" },
          { it: "italiana", logic: "阴单 (-a) · 意大利的/女意大利人" }
        ]
      }
    ],
    quiz: [
      {
        q: "1. 名词「libro（书）」的复数形式是？",
        options: ["libre", "libri", "libro"],
        answer: 1,
        explain: "libro 以 -o 结尾（阳单），变复数改 -i → libri！"
      },
      {
        q: "2. 名词「pizza（披萨）」是阴性单数，它的复数是？",
        options: ["pizze", "pizzi", "pizza"],
        answer: 0,
        explain: "阴性单数 -a 结尾，变复数改 -e → pizze 🍕！"
      },
      {
        q: "3. 「macchina（汽车，阴单）+ rosso/a（红色的）」正确搭配是？",
        options: ["macchina rosso", "macchina rossa", "macchina rossi"],
        answer: 1,
        explain: "macchina 是阴性单数（-a），形容词必须一致 → macchina rossa！"
      },
      {
        q: "4. 「giornale（报纸，-e 结尾）」的复数是？",
        options: ["giornale", "giornali", "giornalei"],
        answer: 1,
        explain: "记住铁律：-e 结尾变复数一律改 -i → giornali！"
      },
      {
        q: "5. 把「amico simpatico（友善的男朋）」整体变成复数：",
        options: ["amici simpatici", "amice simpatiche", "amico simpatici"],
        answer: 0,
        explain: "名词和形容词必须同步变复数：-o → -i，amici simpatici！"
      }
    ],
    notebook: [
      { main: "阳单 -o → 阳复 -i（如 libro → libri）", sub: "用蓝笔在笔记本写下 3 组阳性单复数对照" },
      { main: "阴单 -a → 阴复 -e（如 casa → case）", sub: "用红笔写下 3 组阴性单复数对照" },
      { main: "通性 -e → 复数 -i（如 studente → studenti）", sub: "重点标星 ⭐，以后见到 -e 结尾直接反应出复数是 -i" },
      { main: "性数配合例句：ragazzo alto / casa nuova", sub: "抄写两遍，体会形容词放在名词后面且词尾对齐的逻辑" }
    ]
  },

  {
    id: 2,
    emoji: "👋",
    title: "动词 essere（是）与自我介绍",
    subtitle: "掌握意大利语第一大核心动词 essere，开口说出「我是谁、我来自哪里」",
    bookRef: "导入单元 C · 原版 p. 8–9",
    workbookRef: "练习册 Unità introduttiva es. 5–7",
    xpReward: 140,
    video: "media/videos/08.mp4",
    videoTitle: "老师精讲视频 · 导入单元 (08.mp4)",
    audio: "media/audio/track_03.mp3",
    biliUrl: "https://bili2233.cn/bkSg6vA",
    blackboard: {
      intro: "在意大利语里，动词会根据“主语是谁”发生变位，所以经常可以省略主语！比如看到 sono，你就知道主语一定是「我（io）」！✨",
      rules: [
        {
          title: "🔑 核心公式 1：essere（是）的 6 个变位",
          desc: "io sono（我是）、tu sei（你是）、lui/lei è（他/她是）、noi siamo（我们是）、voi siete（你们是）、loro sono（他们是）。注意：è 上面有一撇重音符号，用来区分“和（e）”！"
        },
        {
          title: "🔑 核心公式 2：国籍形容词也要分男女",
          desc: "Io sono italiano（我是男意大利人）vs Io sono italiana（我是女意大利人）。以 -e 结尾的国籍如 cinese（中国人）男女通用：Io sono cinese！"
        }
      ],
      tableHeaders: ["主语人称", "essere 变位（点击听 🔊）", "中文意思", "实用例句"],
      tableRows: [
        ["io (我)", "<span class='it-word' data-say='io sono'>sono</span>", "我是", "<span class='it-word' data-say='Sono Alice'>Sono Alice.</span>"],
        ["tu (你)", "<span class='it-word' data-say='tu sei'>sei</span>", "你是", "<span class='it-word' data-say='Sei italiano?'>Sei italiano?</span>"],
        ["lui / lei (他/她)", "<span class='it-word' data-say='lui è'>è</span>", "他/她是", "<span class='it-word' data-say='Lei è cinese'>Lei è cinese.</span>"],
        ["noi (我们)", "<span class='it-word' data-say='noi siamo'>siamo</span>", "我们是", "<span class='it-word' data-say='Siamo amici'>Siamo amici.</span>"],
        ["voi (你们)", "<span class='it-word' data-say='voi siete'>siete</span>", "你们是", "<span class='it-word' data-say='Siete studenti?'>Siete studenti?</span>"],
        ["loro (他们)", "<span class='it-word' data-say='loro sono'>sono</span>", "他们是", "<span class='it-word' data-say='Sono bravi'>Sono bravi.</span>"]
      ]
    },
    builders: [
      {
        prompt: "🧩 拼装 1：「我是中国人」→ Io ____ cinese.",
        options: ["sei", "sono", "è"],
        answer: 1,
        explain: "主语是 io（我），essere 对应 sono → Io sono cinese! 🇨🇳"
      },
      {
        prompt: "🧩 拼装 2：「你是意大利人吗？（问女生）」→ Tu ____ italiana?",
        options: ["sei", "siete", "sono"],
        answer: 0,
        explain: "主语是 tu（你），essere 对应 sei → Sei italiana? ✨"
      },
      {
        prompt: "🧩 拼装 3：「我们是学生」→ Noi ____ studenti.",
        options: ["siete", "sono", "siamo"],
        answer: 2,
        explain: "主语是 noi（我们），essere 对应 siamo → Noi siamo studenti! 🎉"
      }
    ],
    dialogues: [
      {
        speaker: "原书对话 C · Alice & Paolo (p. 8)",
        it: "Ciao, io sono Alice. E tu?",
        zh: "你好，我是爱丽丝。你呢？",
        words: [
          { it: "Ciao", logic: "非正式打招呼 · 你好" },
          { it: "io", logic: "主语代词 · 我" },
          { it: "sono", logic: "essere 1单变位 · 是" },
          { it: "E tu?", logic: "连词 e (和/那么) + tu (你)" }
        ]
      },
      {
        speaker: "原书对话 C · Paolo (p. 8)",
        it: "Io sono Paolo. Piacere!",
        zh: "我是保罗。很高兴认识你！",
        words: [
          { it: "Io sono", logic: "我是 (essere 1单)" },
          { it: "Piacere!", logic: "固定表达 · 幸会/很高兴认识你" }
        ]
      },
      {
        speaker: "原书对话 C · 询问国籍 (p. 9)",
        it: "Sei spagnolo? No, sono italiano.",
        zh: "你是西班牙人吗？不，我是意大利人。",
        words: [
          { it: "Sei", logic: "essere 2单 (省略了 tu)" },
          { it: "spagnolo", logic: "国籍形容词 · 阳单 · 西班牙的" },
          { it: "No", logic: "否定词 · 不" },
          { it: "sono italiano", logic: "我是意大利人 (省略了 io)" }
        ]
      }
    ],
    quiz: [
      {
        q: "1. 「Marco ____ italiano.（马可是意大利人）」横线填什么？",
        options: ["è", "e", "sei"],
        answer: 0,
        explain: "Marco 是第三人称单数（lui），动词“是”要带重音符号：è！"
      },
      {
        q: "2. 「Voi ____ amici?（你们是朋友吗？）」横线填什么？",
        options: ["siamo", "siete", "sono"],
        answer: 1,
        explain: "voi（你们）对应 siete！"
      },
      {
        q: "3. 「Maria e Luca ____ studenti.（玛丽亚和卢卡是学生）」横线填什么？",
        options: ["è", "siamo", "sono"],
        answer: 2,
        explain: "Maria e Luca 是两个人 = loro（他们），所以用 sono！"
      },
      {
        q: "4. 一位女生说「我是意大利人」，应该说：",
        options: ["Sono italiano.", "Sono italiana.", "Sei italiana."],
        answer: 1,
        explain: "我是 = Sono，女生对应的国籍形容词是阴性单数 italiana！"
      },
      {
        q: "5. 意大利语里「很高兴认识你」是：",
        options: ["Ciao!", "Grazie!", "Piacere!"],
        answer: 2,
        explain: "Piacere! 见新朋友必用高频词！✨"
      }
    ],
    notebook: [
      { main: "完整默写 essere 的 6 个变位", sub: "io sono / tu sei / lui,lei è / noi siamo / voi siete / loro sono" },
      { main: "抄写区分：è（是） vs e（和）", sub: "用荧光笔把 è 头上的重音符号标出来" },
      { main: "写一句你自己的意大利语自我介绍", sub: "例如：Ciao! Io sono [你的名字]. Sono cinese. Piacere!" }
    ]
  },

  {
    id: 3,
    emoji: "🎩",
    title: "定冠词逻辑树 & 数字 1–10",
    subtitle: "彻底攻克 il / lo / l' / la！像搭积木一样给每个名词精准戴上“帽子”",
    bookRef: "导入单元 D · 原版 p. 10–11",
    workbookRef: "练习册 Unità introduttiva es. 8–11",
    xpReward: 150,
    video: "media/videos/09.mp4",
    videoTitle: "老师精讲视频 · 导入单元 (09.mp4)",
    audio: "media/audio/track_05.mp3",
    biliUrl: "https://bili2233.cn/bkSg6vA",
    blackboard: {
      intro: "很多初学者怕意大利语的定冠词（相当于英语的 the），其实它完全是一套**为了发音顺口**而设计的严密逻辑树！看懂下面这张表，你一辈子都不会用错！🎩✨",
      rules: [
        {
          title: "🔑 阳性名词戴什么帽子？（3 种情况）",
          desc: "① 普通辅音开头 → 单数 il / 复数 i（如 il libro → i libri）；② 元音(a,e,i,o,u)开头 → 单数 l' / 复数 gli（如 l'amico → gli amici）；③ 特殊开头（s+辅音、z、ps、gn、x、y）→ 单数 lo / 复数 gli（如 lo studente → gli studenti）。"
        },
        {
          title: "🔑 阴性名词戴什么帽子？（超简单，只有 2 种！）",
          desc: "① 辅音开头 → 单数 la / 复数 le（如 la casa → le case）；② 元音开头 → 单数 l' / 复数 le（如 l'amica → le amiche）。注意：阴性复数永远是 le！"
        }
      ],
      tableHeaders: ["名词类型", "单数定冠词", "复数定冠词", "原书例词（点击听 🔊）"],
      tableRows: [
        ["<span class='tag-m'>阳 · 普通辅音</span>", "<b>il</b>", "<b>i</b>", "<span class='it-word' data-say='il ragazzo, i ragazzi'>il ragazzo → i ragazzi</span>"],
        ["<span class='tag-m'>阳 · s+辅音 / z</span>", "<b>lo</b>", "<b>gli</b>", "<span class='it-word' data-say='lo studente, gli studenti'>lo studente → gli studenti</span>"],
        ["<span class='tag-m'>阳 · 元音开头</span>", "<b>l'</b>", "<b>gli</b>", "<span class='it-word' data-say='l amico, gli amici'>l'amico → gli amici</span>"],
        ["<span class='tag-f'>阴 · 辅音开头</span>", "<b>la</b>", "<b>le</b>", "<span class='it-word' data-say='la ragazza, le ragazze'>la ragazza → le ragazze</span>"],
        ["<span class='tag-f'>阴 · 元音开头</span>", "<b>l'</b>", "<b>le</b>", "<span class='it-word' data-say='l amica, le amiche'>l'amica → le amiche</span>"]
      ]
    },
    builders: [
      {
        prompt: "🧩 拼装 1：给「studente（男学生，s+t 开头）」戴单数定冠词：",
        options: ["il studente", "lo studente", "l'studente"],
        answer: 1,
        explain: "s + 辅音（st-）开头的阳性单数，为了读起来顺口必须用 lo → lo studente！🎩"
      },
      {
        prompt: "🧩 拼装 2：给「zaino（背包，阳性，z 开头）」戴复数定冠词（zaini）：",
        options: ["i zaini", "gli zaini", "le zaini"],
        answer: 1,
        explain: "z 开头属于特殊阳性，单数 lo zaino，复数 gli zaini！🔥"
      },
      {
        prompt: "🧩 拼装 3：给「isola（岛，阴性，元音 i 开头）」戴单数定冠词：",
        options: ["la isola", "lo isola", "l'isola"],
        answer: 2,
        explain: "元音开头的单数名词（无论阴阳）都要省音用 l' → l'isola！✨"
      }
    ],
    dialogues: [
      {
        speaker: "原书词汇 · 数字 1–10 (p. 11)",
        it: "uno, due, tre, quattro, cinque, sei, sette, otto, nove, dieci",
        zh: "1, 2, 3, 4, 5, 6, 7, 8, 9, 10",
        words: [
          { it: "uno (1)", logic: "1" },
          { it: "due (2)", logic: "2" },
          { it: "tre (3)", logic: "3" },
          { it: "quattro (4)", logic: "4" },
          { it: "cinque (5)", logic: "5" },
          { it: "sei (6)", logic: "6" },
          { it: "sette (7)", logic: "7" },
          { it: "otto (8)", logic: "8" },
          { it: "nove (9)", logic: "9" },
          { it: "dieci (10)", logic: "10" }
        ]
      }
    ],
    quiz: [
      {
        q: "1. 「____ libro（那本书，阳性普通辅音）」应该填：",
        options: ["il", "lo", "la"],
        answer: 0,
        explain: "普通辅音 l 开头的阳性单数 → il libro！"
      },
      {
        q: "2. 「____ sport（运动，阳性，s+p 开头）」应该填：",
        options: ["il", "lo", "l'"],
        answer: 1,
        explain: "s + 辅音（sp-）开头的阳性单数 → lo sport！"
      },
      {
        q: "3. 「____ amiche（女朋友们，阴性复数）」应该填：",
        options: ["gli", "i", "le"],
        answer: 2,
        explain: "阴性复数永远、永远都是 le（即使元音开头也不省音）→ le amiche！"
      },
      {
        q: "4. 「____ studenti（男学生们，阳性复数）」应该填：",
        options: ["i", "gli", "lo"],
        answer: 1,
        explain: "lo 的复数是 gli → gli studenti！"
      },
      {
        q: "5. 数字 7 和 8 在意大利语里分别是：",
        options: ["sei, sette", "sette, otto", "otto, nove"],
        answer: 1,
        explain: "7 = sette，8 = otto！"
      }
    ],
    notebook: [
      { main: "画出定冠词 5 行逻辑树（il/i, lo/gli, l'/gli, la/le, l'/le）", sub: "这是意大利语最值得画在笔记本第一页的“黄金图表”！" },
      { main: "记住 lo/gli 的触发条件：s+辅音、z、ps、gn", sub: "旁边写两个代表词：lo studente / lo zaino" },
      { main: "抄写数字 1–10 并大声朗读 3 遍", sub: "uno, due, tre, quattro, cinque, sei, sette, otto, nove, dieci" }
    ]
  },

  {
    id: 4,
    emoji: "🎂",
    title: "动词 avere（有）& 询问姓名年龄",
    subtitle: "掌握第二大核心动词 avere 与反身动词 chiamarsi，完成导入单元大通关！",
    bookRef: "导入单元 E · 原版 p. 12–14",
    workbookRef: "练习册 Unità introduttiva es. 12–16 & 自测",
    xpReward: 160,
    video: "media/videos/10.mp4",
    videoTitle: "老师精讲视频 · 导入单元 (10.mp4)",
    audio: "media/audio/track_06.mp3",
    biliUrl: "https://bili2233.cn/bkSg6vA",
    blackboard: {
      intro: "在意大利语里，说年龄不是用“我是 25 岁”，而是用“我**有（avere）** 25 岁”！而且要注意：avere 变位里的字母 **h 永远不发音**！✨",
      rules: [
        {
          title: "🔑 核心公式 1：avere（有）的 6 个变位",
          desc: "io ho / tu hai / lui,lei ha / noi abbiamo / voi avete / loro hanno。（h 不发音，用来区分 o“或者”、a“向”、anno“年”！）"
        },
        {
          title: "🔑 核心公式 2：叫什么名字（chiamarsi）",
          desc: "Come ti chiami?（你叫什么名字？）→ Mi chiamo Marco.（我叫马可。）/ Come si chiama?（他/她叫什么？）→ Si chiama Giulia."
        }
      ],
      tableHeaders: ["主语", "avere（有）🔊", "chiamarsi（名叫）🔊", "例句"],
      tableRows: [
        ["io (我)", "<span class='it-word' data-say='io ho'>ho</span>", "<span class='it-word' data-say='mi chiamo'>mi chiamo</span>", "<span class='it-word' data-say='Ho venti anni'>Ho 20 anni.</span>"],
        ["tu (你)", "<span class='it-word' data-say='tu hai'>hai</span>", "<span class='it-word' data-say='ti chiami'>ti chiami</span>", "<span class='it-word' data-say='Quanti anni hai?'>Quanti anni hai?</span>"],
        ["lui / lei", "<span class='it-word' data-say='lui ha'>ha</span>", "<span class='it-word' data-say='si chiama'>si chiama</span>", "<span class='it-word' data-say='Si chiama Luca'>Si chiama Luca.</span>"],
        ["noi (我们)", "<span class='it-word' data-say='noi abbiamo'>abbiamo</span>", "ci chiamiamo", "Abbiamo un libro."],
        ["voi (你们)", "<span class='it-word' data-say='voi avete'>avete</span>", "vi chiamate", "Avete tempo?"],
        ["loro (他们)", "<span class='it-word' data-say='loro hanno'>hanno</span>", "si chiamano", "Hanno 25 anni."]
      ]
    },
    builders: [
      {
        prompt: "🧩 拼装 1：「你几岁了？」→ Quanti anni ____?",
        options: ["ho", "hai", "ha"],
        answer: 1,
        explain: "问“你（tu）”有几岁，用 avere 的第二人称单数 hai → Quanti anni hai? 🎂"
      },
      {
        prompt: "🧩 拼装 2：「我叫 Anna」→ ____ Anna.",
        options: ["Ti chiami", "Si chiama", "Mi chiamo"],
        answer: 2,
        explain: "第一人称“我叫……”用 Mi chiamo！✨"
      },
      {
        prompt: "🧩 拼装 3：「他们有一辆新车」→ Loro ____ una macchina nuova.",
        options: ["hanno", "anno", "abbiamo"],
        answer: 0,
        explain: "loro（他们）对应 hanno（记得带 h！不带 h 的 anno 是“年”的意思）！"
      }
    ],
    dialogues: [
      {
        speaker: "原书对话 E · Chi è? (p. 12)",
        it: "Come ti chiami? — Mi chiamo Gianna.",
        zh: "你叫什么名字？— 我叫吉安娜。",
        words: [
          { it: "Come", logic: "疑问词 · 怎么/如何" },
          { it: "ti chiami", logic: "chiamarsi 2单 · 你叫" },
          { it: "Mi chiamo", logic: "chiamarsi 1单 · 我叫" }
        ]
      },
      {
        speaker: "原书对话 E · 问年龄 (p. 13)",
        it: "Quanti anni hai? — Ho ventidue anni.",
        zh: "你几岁了？— 我 22 岁。",
        words: [
          { it: "Quanti", logic: "疑问词(阳复) · 多少" },
          { it: "anni", logic: "anno 的复数 · 年/岁" },
          { it: "hai", logic: "avere 2单 · 你有" },
          { it: "Ho", logic: "avere 1单 · 我有" },
          { it: "ventidue", logic: "数字 · 22 (venti+due)" }
        ]
      }
    ],
    quiz: [
      {
        q: "1. 「Io ____ un cane.（我有一只狗）」横线填：",
        options: ["ho", "o", "ha"],
        answer: 0,
        explain: "io 对应 ho，记得写上不发音的 h！"
      },
      {
        q: "2. 「Noi ____ una casa a Roma.（我们在罗马有套房）」横线填：",
        options: ["avete", "abbiamo", "hanno"],
        answer: 1,
        explain: "noi（我们）对应 abbiamo！"
      },
      {
        q: "3. 问「他叫什么名字？」：",
        options: ["Come ti chiami?", "Come si chiama?", "Come mi chiamo?"],
        answer: 1,
        explain: "第三人称“他/她叫什么”用 Come si chiama?"
      },
      {
        q: "4. 数字 20 和 30 在意大利语里分别是：",
        options: ["venti, trenta", "dodici, tredici", "undici, venti"],
        answer: 0,
        explain: "20 = venti，30 = trenta！"
      }
    ],
    notebook: [
      { main: "默写 avere 6 变位（重点圈出带 h 的 4 个）", sub: "ho, hai, ha, abbiamo, avete, hanno" },
      { main: "抄写万能寒暄 3 连问", sub: "Come ti chiami? / Di dove sei? / Quanti anni hai?" },
      { main: "抄写数字 11–30 的规律", sub: "11-16(-dici), 17-19(dicia-), 20(venti), 30(trenta)" }
    ]
  },

  {
    id: 5,
    emoji: "🚀",
    title: "三大规则动词变位（造句引擎！）",
    subtitle: "正式进入第 1 单元！学会 -are / -ere / -ire 变位，你就能造出 70% 的日常句子！",
    bookRef: "第 1 单元 A · 原版 p. 16–18",
    workbookRef: "练习册 Unità 1 es. 1–6",
    xpReward: 200,
    video: "media/videos/11.mp4",
    videoTitle: "老师精讲视频 · 第 1 单元 A (11.mp4)",
    audio: "media/audio/track_08.mp3",
    biliUrl: "https://bili2233.cn/bkSg6vA",
    blackboard: {
      intro: "恭喜踏入 Unit 1！🎉 意大利语所有动词原形都以 **-are / -ere / -ire** 结尾。只要去掉词尾，换上对应人称的“零件”，你就能瞬间变出所有现在时句子！",
      rules: [
        {
          title: "🔑 超级省力记忆法：6 个人称的共同规律",
          desc: "无论哪一组规则动词：io 永远是 -o！tu 永远是 -i！noi 永远是 -iamo！只需要记 lui/lei（-a / -e / -e）、voi（-ate / -ete / -ite）和 loro（-ano / -ono / -ono）！"
        },
        {
          title: "🔑 小彩蛋：-ire 中的 -isc- 家族",
          desc: "像 capire（理解）、finire（结束）、preferire（更喜欢）这类 -ire 动词，在 io/tu/lui/loro 中间会加一个 -isc-，如 io capisco（我明白）！"
        }
      ],
      tableHeaders: ["主语", "parlare (-are 说) 🔊", "prendere (-ere 拿/喝) 🔊", "dormire (-ire 睡) 🔊"],
      tableRows: [
        ["io", "<span class='it-word' data-say='parlo'>parl<b>o</b></span>", "<span class='it-word' data-say='prendo'>prend<b>o</b></span>", "<span class='it-word' data-say='dormo'>dorm<b>o</b></span>"],
        ["tu", "<span class='it-word' data-say='parli'>parl<b>i</b></span>", "<span class='it-word' data-say='prendi'>prend<b>i</b></span>", "<span class='it-word' data-say='dormi'>dorm<b>i</b></span>"],
        ["lui / lei", "<span class='it-word' data-say='parla'>parl<b>a</b></span>", "<span class='it-word' data-say='prende'>prend<b>e</b></span>", "<span class='it-word' data-say='dorme'>dorm<b>e</b></span>"],
        ["noi", "<span class='it-word' data-say='parliamo'>parl<b>iamo</b></span>", "<span class='it-word' data-say='prendiamo'>prend<b>iamo</b></span>", "<span class='it-word' data-say='dormiamo'>dorm<b>iamo</b></span>"],
        ["voi", "<span class='it-word' data-say='parlate'>parl<b>ate</b></span>", "<span class='it-word' data-say='prendete'>prend<b>ete</b></span>", "<span class='it-word' data-say='dormite'>dorm<b>ite</b></span>"],
        ["loro", "<span class='it-word' data-say='parlano'>parl<b>ano</b></span>", "<span class='it-word' data-say='prendono'>prend<b>ono</b></span>", "<span class='it-word' data-say='dormono'>dorm<b>ono</b></span>"]
      ]
    },
    builders: [
      {
        prompt: "🧩 拼装 1：「我住在罗马」（abitare 居住，-are 动词）→ Io ____ a Roma.",
        options: ["abito", "abita", "abiti"],
        answer: 0,
        explain: "去掉 -are 剩 abit-，加上 io 的万能词尾 -o → abito！🚀"
      },
      {
        prompt: "🧩 拼装 2：「他写一封邮件」（scrivere 写，-ere 动词）→ Lui ____ una email.",
        options: ["scriva", "scrive", "scrivo"],
        answer: 1,
        explain: "-ere 动词的第三人称单数（lui/lei）词尾是 -e → scrive！✨"
      },
      {
        prompt: "🧩 拼装 3：「我们出发去米兰」（partire 出发，-ire 动词）→ Noi ____ per Milano.",
        options: ["partiamo", "partite", "partono"],
        answer: 0,
        explain: "记住铁律：所有规则动词的 noi 都是 -iamo → partiamo！🎉"
      }
    ],
    dialogues: [
      {
        speaker: "原书 Unit 1 A · Sono molto contenta (p. 16)",
        it: "Abito vicino al centro e lavoro in un ufficio.",
        zh: "我住在市中心附近，在一家办公室工作。",
        words: [
          { it: "Abito", logic: "abitare (-are) 1单 · 我住" },
          { it: "vicino al centro", logic: "在市中心附近" },
          { it: "lavoro", logic: "lavorare (-are) 1单 · 我工作" },
          { it: "in un ufficio", logic: "在一家办公室里" }
        ]
      },
      {
        speaker: "原书 Unit 1 A · 对话拉片 (p. 16)",
        it: "Studi o lavori? — Studio italiano!",
        zh: "你在读书还是在工作？— 我在学意大利语！",
        words: [
          { it: "Studi", logic: "studiare (-are) 2单 · 你学习" },
          { it: "o", logic: "连词 · 或者" },
          { it: "lavori", logic: "lavorare (-are) 2单 · 你工作" },
          { it: "Studio", logic: "studiare 1单 · 我学习" }
        ]
      }
    ],
    quiz: [
      {
        q: "1. 「Tu ____ italiano?（你说意大利语吗？）」(parlare)",
        options: ["parlo", "parli", "parla"],
        answer: 1,
        explain: "tu 的词尾永远是 -i → parli！"
      },
      {
        q: "2. 「Lorenzo ____ un caffè.（洛伦佐点一杯咖啡）」(prendere)",
        options: ["prende", "prenda", "prendi"],
        answer: 0,
        explain: "prendere 是 -ere 动词，第三人称单数用 -e → prende ☕！"
      },
      {
        q: "3. 「Io non ____.（我不明白）」(capire, -isc- 型)",
        options: ["capo", "capisco", "capite"],
        answer: 1,
        explain: "capire 属于 -isc- 家族，io 变位是 capisco！"
      },
      {
        q: "4. 「Loro ____ a Milano.（他们住在米兰）」(abitare)",
        options: ["abitano", "abitono", "abitate"],
        answer: 0,
        explain: "-are 动词的 loro 词尾是 -ano → abitano！"
      }
    ],
    notebook: [
      { main: "完整抄写 -are / -ere / -ire 三组词尾对照表", sub: "用不同颜色把 io(-o), tu(-i), noi(-iamo) 这三个统一规律标出来！" },
      { main: "抄写 3 个 -isc- 高频动词的 io 形式", sub: "capisco (我懂) / finisco (我结束) / preferisco (我更喜欢)" },
      { main: "用本关动词自己造 2 句话写在笔记本上", sub: "例如：Studio italiano. / Prendo un caffè." }
    ]
  },

  {
    id: 6,
    emoji: "🍕",
    title: "不定冠词 & -e 结尾形容词",
    subtitle: "学会说「一份披萨、一位朋友」，彻底打通 0 → 20% 核心语法闭环！",
    bookRef: "第 1 单元 B · 原版 p. 19–20",
    workbookRef: "练习册 Unità 1 es. 7–11",
    xpReward: 220,
    video: "media/videos/12.mp4",
    videoTitle: "老师精讲视频 · 第 1 单元 B (12.mp4)",
    audio: "media/audio/track_09.mp3",
    biliUrl: "https://bili2233.cn/bkSg6vA",
    blackboard: {
      intro: "最后一站！🎉 学会不定冠词（相当于英语的 a / an），你就能在意大利点餐（una pizza!）、交朋友（un amico!），正式完成 0 → 20% 扫盲飞跃！",
      rules: [
        {
          title: "🔑 核心公式 1：不定冠词 4 个形态（比定冠词还简单！）",
          desc: "阳性：普通辅音或元音开头都用 un（注意：阳性元音开头不加撇号！如 un amico）；只有 s+辅音 / z 开头才用 uno（如 uno studente）。阴性：辅音开头用 una（una pizza）；元音开头省音用 un'（un'amica，必须有撇号！）。"
        },
        {
          title: "🔑 核心公式 2：-e 结尾的形容词（男女通用！）",
          desc: "像 grande（大的）、gentile（友善的）、interessante（有趣的）这类 -e 结尾形容词，单数男女通用 -e，复数男女通用 -i！"
        }
      ],
      tableHeaders: ["名词类型", "不定冠词", "原书例词（点击听 🔊）", "记忆口诀"],
      tableRows: [
        ["<span class='tag-m'>阳 · 辅音/元音</span>", "<b>un</b>", "<span class='it-word' data-say='un libro, un amico'>un libro / un amico</span>", "阳性最常用，不加撇号！"],
        ["<span class='tag-m'>阳 · s+辅音 / z</span>", "<b>uno</b>", "<span class='it-word' data-say='uno studente'>uno studente</span>", "和定冠词 lo 规则完全一致"],
        ["<span class='tag-f'>阴 · 辅音开头</span>", "<b>una</b>", "<span class='it-word' data-say='una pizza'>una pizza</span>", "最常见阴性 🍕"],
        ["<span class='tag-f'>阴 · 元音开头</span>", "<b>un'</b>", "<span class='it-word' data-say='un amica'>un'amica</span>", "阴性元音必带撇号！"]
      ]
    },
    builders: [
      {
        prompt: "🧩 拼装 1：「一位男意大利朋友」→ ____ amico italiano",
        options: ["un", "un'", "uno"],
        answer: 0,
        explain: "阳性元音开头用 un（绝不加撇号！）→ un amico italiano！✨"
      },
      {
        prompt: "🧩 拼装 2：「一位女意大利朋友」→ ____ amica italiana",
        options: ["un", "un'", "una"],
        answer: 1,
        explain: "阴性元音开头必须省音加撇号 → un'amica italiana！🎉"
      },
      {
        prompt: "🧩 拼装 3：「两本有趣的书」→ due libri ____ (interessante)",
        options: ["interessante", "interessanti", "interessantei"],
        answer: 1,
        explain: "-e 结尾形容词变复数统一改 -i → due libri interessanti！🔥"
      }
    ],
    dialogues: [
      {
        speaker: "原书 Unit 1 B · Una pizza con i colleghi (p. 19)",
        it: "Stasera prendo una pizza con i colleghi.",
        zh: "今晚我和同事们一起去吃披萨。",
        words: [
          { it: "Stasera", logic: "时间副词 · 今晚" },
          { it: "prendo", logic: "prendere 1单 · 我点/吃" },
          { it: "una pizza", logic: "阴单不定冠词 una + pizza 🍕" },
          { it: "con i colleghi", logic: "和同事们 (定冠词阳复 i)" }
        ]
      }
    ],
    quiz: [
      {
        q: "1. 「____ studente（一位男学生）」填：",
        options: ["un", "uno", "una"],
        answer: 1,
        explain: "s + 辅音开头阳性用 uno → uno studente！"
      },
      {
        q: "2. 「____ università（一所大学，阴性元音开头）」填：",
        options: ["un", "un'", "una"],
        answer: 1,
        explain: "阴性元音开头用 un'（带撇号）→ un'università！"
      },
      {
        q: "3. 「____ caffè（一杯咖啡，阳性）」填：",
        options: ["un", "uno", "una"],
        answer: 0,
        explain: "普通辅音阳性用 un → un caffè ☕！"
      },
      {
        q: "4. 「una ragazza ____（一个友善的女孩）」(gentile)",
        options: ["gentila", "gentile", "gentili"],
        answer: 1,
        explain: "gentile 是 -e 结尾形容词，阴性单数保持 gentile 不变！"
      }
    ],
    notebook: [
      { main: "重点对比抄写：un amico（无撇号） vs un'amica（有撇号）", sub: "这是 A1 考试最高频陷阱，记住它就赢了一半！" },
      { main: "抄写 3 个 -e 结尾万能形容词", sub: "grande (大) / gentile (友善) / interessante (有趣)" },
      { main: "🎉 在笔记本写下「0 → 20% 毕业宣言」", sub: "Ciao! Mi chiamo ..., sono cinese, studio italiano e capisco la logica!" }
    ]
  }
];
