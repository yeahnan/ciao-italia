// Memory Bridge Data: Mnemonic Chants, Pitfall Comparisons & Guided Warmup Quizzes 🧠✨
const MEMORY_BRIDGES = {
  1: {
    chant: "🎵 口诀：「阳 o 变 i，阴 a 变 e，见到 e 尾闭眼变 i！」",
    tip: "💡 画面联想：男生（-o）圆圆的足球⚽踢成一根棍（-i）；女生（-a）穿裙子👗变蝴蝶结（-e）；-e 结尾不分男女，复数统统站成一排（-i）！",
    pitfalls: [
      { pair: "studente (男学生) → studenti", desc: "很多人看到 -e 结尾以为是阴性复数，错！-e 结尾单数男女都有，变复数一律改 -i！" },
      { pair: "casa nuova vs case nuove", desc: "形容词就像名词的“影子”，名词变复数，后面的形容词必须一起变！" }
    ],
    warmups: [
      {
        q: "🪜 热身 1：看到「gelato（冰淇淋）」以 -o 结尾，它大概率是什么性别？",
        hint: "🔍 规则胶囊：90% 以 -o 结尾的名词都是阳性单数！",
        options: ["阳性单数", "阴性单数", "阴性复数"],
        answer: 0,
        explain: "答对啦！-o 结尾是阳性单数，两个冰淇淋就是 due gelati 🍦！"
      },
      {
        q: "🪜 热身 2：「ragazza（女孩）」变成复数「女孩们」是？",
        hint: "🔍 规则胶囊：阴 a 变 e！把最后的 a 换成 e。",
        options: ["ragazzi", "ragazze", "ragazzo"],
        answer: 1,
        explain: "太棒了！阴性单数 -a → 阴性复数 -e，就是 ragazze ✨！"
      },
      {
        q: "🪜 热身 3：「chiave（钥匙，-e 结尾）」变成复数「钥匙们」是？",
        hint: "🔍 规则胶囊：见到 e 尾闭眼变 i！",
        options: ["chiave", "chiava", "chiavi"],
        answer: 2,
        explain: "秒记！无论男女，-e 结尾变复数统统改 -i → chiavi 🔑！"
      }
    ]
  },
  2: {
    chant: "🎵 口诀：「我 sono、你 sei、他/她 è 带帽；我们 siamo、你们 siete、他们又回 sono！」",
    tip: "💡 巧记技巧：io（我）和 loro（他们）居然长得一模一样，都是 sono！记一个顶俩，省一半力气！✨",
    pitfalls: [
      { pair: "è（是） vs e（和）", desc: "头顶戴一撇小帽子的 è 才是动词“是”（lui è）；光秃秃的 e 是连词“和”（Marco e Anna）！" },
      { pair: "italiano / italiana vs cinese", desc: "-o/-a 结尾的国籍要分男女；-e 结尾的国籍（如 cinese 中国人）男女通用！" }
    ],
    warmups: [
      {
        q: "🪜 热身 1：句子里只写了「Sono Marco.」没写 io，为什么我们还知道是“我是马可”？",
        hint: "🔍 规则胶囊：动词变位已经自带主语信息，所以意大利语经常省略主语！",
        options: ["因为 sono 对应第一人称“我”", "因为意大利语没有“我”这个词", "因为 Marco 是动词"],
        answer: 0,
        explain: "完全通透！看到 sono 就知道是 io（我），开口说 Sono... 超地道！"
      },
      {
        q: "🪜 热身 2：想表达「Anna 是中国人」，横线该选哪一个？Anna ____ cinese.",
        hint: "🔍 规则胶囊：第三人称单数“他/她是”要戴重音小帽子！",
        options: ["e", "è", "sei"],
        answer: 1,
        explain: "精准避坑！è 戴着重音小帽子才是“是”！"
      }
    ]
  },
  3: {
    chant: "🎵 口诀：「阳普通 il/i，元音都用 l'，S+辅音和 Z 兄读着拗口才用 lo/gli；阴性最省心，单 la/l' 复全 le！」",
    tip: "💡 为什么会有 lo？你试着连读一下 il studente——是不是舌头打结了？换成 lo studente 瞬间丝滑！意大利语一切规则都是为了好听顺口！🎩",
    pitfalls: [
      { pair: "l'amico (阳) → gli amici vs l'amica (阴) → le amiche", desc: "单数元音开头都省音用 l'，但变复数时分道扬镳：阳性变 gli，阴性永远是 le！" },
      { pair: "lo studente / lo zaino", desc: "只要看到 s+辅音（st-, sp-, sc-...）或 z 开头的阳性词，立刻条件反射选 lo（复数 gli）！" }
    ],
    warmups: [
      {
        q: "🪜 热身 1：为什么「studente（男学生）」前面不用 il 而用 lo？",
        hint: "🔍 规则胶囊：s + 辅音（st-）开头的阳性单数，用 il 读起来会卡壳！",
        options: ["因为它是阴性", "因为它是 s+辅音开头的阳性词", "因为它是复数"],
        answer: 1,
        explain: "懂底层逻辑就永远忘不了！lo studente 读起来顺口多了！"
      },
      {
        q: "🪜 热身 2：阴性复数名词（不管什么字母开头），定冠词永远是谁？",
        hint: "🔍 规则胶囊：阴性复数是全意大利语最专一的定冠词，只有 1 个！",
        options: ["le", "la", "gli"],
        answer: 0,
        explain: "闭眼选 le！le case, le ragazze, le amiche 全部都是 le！"
      }
    ]
  },
  4: {
    chant: "🎵 口诀：「ho, hai, ha, hanno —— 四个哑巴 h 来站岗；我们 abbiamo，你们 avete！」",
    tip: "💡 巧记技巧：意大利语的 h 永远不发音，它就像一个“防撞护栏”，专门防止 ho（我有）和 o（或者）、ha（他有）和 a（向）、hanno（他们有）和 anno（年）撞脸！✨",
    pitfalls: [
      { pair: "hanno（他们有） vs anno（年）", desc: "读音一模一样！写的时候带 h 是动词“有”，不带 h 是名词“年/岁”。" },
      { pair: "说年龄用 avere（有）", desc: "千万别按英语说 Sono 20 anni！意大利语说 Ho 20 anni（我有 20 岁）！" }
    ],
    warmups: [
      {
        q: "🪜 热身 1：意大利语里说「我 20 岁」，逻辑上是「我有 20 年」，应该用哪个动词？",
        hint: "🔍 规则胶囊：表示年龄用 avere（有），第一人称是 ho！",
        options: ["Sono 20 anni", "Ho 20 anni", "Sei 20 anni"],
        answer: 1,
        explain: "答对啦！Ho 20 anni 🎂，以后绝对不会受英语干扰啦！"
      },
      {
        q: "🪜 热身 2：动词 avere 变位里的字母 h 怎么发音？",
        hint: "🔍 规则胶囊：h 在意大利语里是“隐形哑巴字母”！",
        options: ["发“喝”的音", "完全不发音", "发“哈”的音"],
        answer: 1,
        explain: "完全正确！ho 就直接读成 o，ha 就直接读成 a！"
      }
    ]
  },
  5: {
    chant: "🎵 口诀：「不管 are / ere / ire：我永远 -o，你永远 -i，我们永远 -iamo！」",
    tip: "💡 省力大法：18 个词尾其实有 9 个完全一样！你只要重点记住：lui/lei（are→a，ere/ire→e）和 loro（are→ano，ere/ire→ono）就全部拿下了！🚀",
    pitfalls: [
      { pair: "parla (-are) vs prende (-ere)", desc: "第三人称单数：-are 动词保留 a（parla），-ere/-ire 动词变成 e（prende, dorme）！" },
      { pair: "capisco / finisco (-isc- 家族)", desc: "少部分 -ire 动词在 io/tu/lui/loro 里喜欢夹一个 -isc- 夹心饼干！" }
    ],
    warmups: [
      {
        q: "🪜 热身 1：无论动词原形是 -are、-ere 还是 -ire，主语是「io（我）」时词尾永远是？",
        hint: "🔍 规则胶囊：我永远 -o！",
        options: ["-o", "-a", "-i"],
        answer: 0,
        explain: "稳！parlo, prendo, dormo —— 见到 -o 就知道是“我”在动作！"
      },
      {
        q: "🪜 热身 2：主语是「noi（我们）」时，三组规则动词的词尾永远是？",
        hint: "🔍 规则胶囊：我们永远 -iamo！",
        options: ["-ate", "-iamo", "-ono"],
        answer: 1,
        explain: "太顺了！parliamo, prendiamo, dormiamo 统统是 -iamo！"
      }
    ]
  },
  6: {
    chant: "🎵 口诀：「男的 un 不加撇，S+辅音/Z 用 uno；女的辅音 una，女的元音 un' 戴发夹 🎀！」",
    tip: "💡 终极防坑画面：把撇号（'）想象成女生头上戴的“小发夹 🎀”！所以只有阴性元音开头才戴发夹：un'amica（女朋）；男生不戴发夹：un amico（男朋）！",
    pitfalls: [
      { pair: "un amico (无撇号) vs un'amica (有撇号)", desc: "全书最高频考点！记住“女生才戴发夹 🎀”，一辈子都不会写错！" },
      { pair: "-e 结尾形容词（grande, gentile）", desc: "单数男女都用 -e（ragazzo gentile / ragazza gentile），复数男女都变 -i！" }
    ],
    warmups: [
      {
        q: "🪜 热身 1：「一位意大利女朋（amica，阴性元音开头）」要不要戴“小发夹 🎀”撇号？",
        hint: "🔍 规则胶囊：女生元音开头才戴发夹 → un'！",
        options: ["要！un'amica", "不要！un amica"],
        answer: 0,
        explain: "一秒记住！un'amica 🎀，以后看到阴性元音开头立刻给它戴上撇号！"
      },
      {
        q: "🪜 热身 2：「一个友善的男孩（ragazzo）」搭配 gentile（-e 结尾形容词）是？",
        hint: "🔍 规则胶囊：-e 结尾形容词单数男女通用，不用改成 -o！",
        options: ["ragazzo gentilo", "ragazzo gentile"],
        answer: 1,
        explain: "完美避坑！ragazzo gentile，千万别画蛇添足改成 gentilo 哦！"
      }
    ]
  }
};
