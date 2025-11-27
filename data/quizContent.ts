import { Quiz } from '../types';

// Helper to generate a range of scores
const createResult = (min: number, max: number, title: string, desc: string, imgKey: string, color: string) => ({
  minScore: min,
  maxScore: max,
  title,
  description: desc,
  imageKeyword: imgKey,
  tagColor: color
});

export const QUIZZES: Quiz[] = [
  // --- Existing Quizzes ---
  {
    id: 'iq-test',
    title: '测测你的智商',
    description: '通过几道经典的逻辑推理题，快速估算你的逻辑思维能力。',
    iconName: 'Brain',
    colorFrom: 'from-blue-400',
    colorTo: 'to-indigo-600',
    totalQuestions: 6,
    questions: [
      {
        id: 1,
        text: '序列找规律：2, 4, 8, 16, ?',
        options: [
          { text: '24', score: 0 },
          { text: '32', score: 10 },
          { text: '30', score: 0 },
          { text: '64', score: 0 }
        ]
      },
      {
        id: 2,
        text: '如果“所有的猫都喜欢鱼”，且“汤姆是猫”，那么：',
        options: [
          { text: '汤姆喜欢鱼', score: 10 },
          { text: '汤姆不喜欢鱼', score: 0 },
          { text: '汤姆可能喜欢鱼', score: 0 },
          { text: '无法确定', score: 0 }
        ]
      },
      {
        id: 3,
        text: '哪个图形与其他不同？',
        options: [
          { text: '正方形', score: 0 },
          { text: '三角形', score: 0 },
          { text: '圆形', score: 10 }, // No corners
          { text: '长方形', score: 0 }
        ]
      },
      {
        id: 4,
        text: '书店之于书籍，正如药店之于：',
        options: [
          { text: '生病', score: 0 },
          { text: '医生', score: 0 },
          { text: '药品', score: 10 },
          { text: '医院', score: 0 }
        ]
      },
      {
        id: 5,
        text: '1, 1, 2, 3, 5, 8, ?',
        options: [
          { text: '11', score: 0 },
          { text: '13', score: 10 },
          { text: '12', score: 0 },
          { text: '21', score: 0 }
        ]
      },
      {
        id: 6,
        text: '如果昨天是明天的前两天，今天是星期几？（假设今天是周五）',
        options: [
          { text: '周五', score: 10 },
          { text: '周六', score: 0 },
          { text: '周四', score: 0 },
          { text: '周三', score: 0 }
        ]
      }
    ],
    results: [
      createResult(0, 20, '逻辑萌新', '你的直觉很强，但逻辑思维还有待开发哦！不要灰心，多玩玩益智游戏吧。', 'kitten', 'bg-yellow-400'),
      createResult(21, 40, '思维活跃者', '你的逻辑思维处于平均水平以上，能够解决大部分日常问题，头脑很灵活。', 'student', 'bg-blue-400'),
      createResult(41, 60, '最强大脑', '太厉害了！你的逻辑推理能力非常强，简直是行走的人形计算机！', 'einstein', 'bg-purple-500')
    ]
  },
  {
    id: 'eq-test',
    title: '测测你的情商',
    description: '在复杂的社交场合中，你能游刃有余吗？',
    iconName: 'HeartHandshake',
    colorFrom: 'from-pink-400',
    colorTo: 'to-rose-600',
    totalQuestions: 5,
    questions: [
      {
        id: 1,
        text: '朋友向你抱怨工作上的烦恼，你会：',
        options: [
          { text: '立刻帮他分析对错', score: 0 },
          { text: '静静倾听并表示理解', score: 10 },
          { text: '转移话题讲个笑话', score: 5 },
          { text: '告诉他“这都不是事”', score: 0 }
        ]
      },
      {
        id: 2,
        text: '在聚会上有人不小心把酒洒在你身上，你会：',
        options: [
          { text: '当场大发雷霆', score: 0 },
          { text: '微笑着说没关系，去洗手间处理', score: 10 },
          { text: '虽然不开心，但忍着不说', score: 5 },
          { text: '大声要求对方赔偿', score: 0 }
        ]
      },
      {
        id: 3,
        text: '当别人批评你时，你的第一反应是：',
        options: [
          { text: '反驳回去', score: 0 },
          { text: '感到委屈想哭', score: 2 },
          { text: '思考对方说得是否有道理', score: 10 },
          { text: '表面答应，心里不屑', score: 5 }
        ]
      },
      {
        id: 4,
        text: '你能轻易察觉到身边人的情绪变化吗？',
        options: [
          { text: '总是可以，非常敏感', score: 10 },
          { text: '有时候可以', score: 5 },
          { text: '很难，经常后知后觉', score: 0 },
          { text: '不关心别人的情绪', score: 0 }
        ]
      },
      {
        id: 5,
        text: '和长辈意见不合时，你会：',
        options: [
          { text: '据理力争到底', score: 0 },
          { text: '阳奉阴违', score: 5 },
          { text: '温和地表达观点，求同存异', score: 10 },
          { text: '完全顺从', score: 2 }
        ]
      }
    ],
    results: [
      createResult(0, 20, '钢铁直男/直女', '你比较自我，不太擅长察言观色。这让你活得真实，但也容易无意中得罪人。', 'rock', 'bg-gray-400'),
      createResult(21, 40, '暖心小天使', '你懂得换位思考，大家和你相处很舒服。你是朋友圈里的倾听者。', 'hug', 'bg-pink-400'),
      createResult(41, 60, '社交大师', '你的情商极高，不仅能控制自己的情绪，还能引导他人的情绪，天生的领导者。', 'crowd', 'bg-red-500')
    ]
  },
  {
    id: 'social-battery',
    title: '社交电量测试',
    description: '你是社牛还是社恐？看看你的社交电池能续航多久。',
    iconName: 'BatteryCharging',
    colorFrom: 'from-green-400',
    colorTo: 'to-emerald-600',
    totalQuestions: 5,
    questions: [
      {
        id: 1,
        text: '周末到了，你最理想的安排是：',
        options: [
          { text: '和一大群朋友去KTV狂欢', score: 10 },
          { text: '约一两个知己喝咖啡', score: 5 },
          { text: '宅在家里追剧打游戏', score: 0 },
          { text: '独自去图书馆或公园', score: 2 }
        ]
      },
      {
        id: 2,
        text: '走进一个满是陌生人的派对，你的感受是：',
        options: [
          { text: '兴奋，全是新朋友！', score: 10 },
          { text: '有点紧张，但能应付', score: 5 },
          { text: '只想找个角落玩手机', score: 0 },
          { text: '立刻想回家', score: 0 }
        ]
      },
      {
        id: 3,
        text: '连续社交了三天，现在的你：',
        options: [
          { text: '意犹未尽，还能再战', score: 10 },
          { text: '有点累，需要休息半天', score: 5 },
          { text: '完全耗尽，需要闭关一周', score: 0 },
          { text: '已经灵魂出窍了', score: 0 }
        ]
      },
      {
        id: 4,
        text: '你喜欢主动发起聊天吗？',
        options: [
          { text: '当然，我是群主/气氛组', score: 10 },
          { text: '看心情，偶尔会', score: 5 },
          { text: '基本不，除非有事', score: 2 },
          { text: '从来不，等着别人找', score: 0 }
        ]
      },
      {
        id: 5,
        text: '遇到尴尬的沉默时，你会：',
        options: [
          { text: '立刻找话题打破沉默', score: 10 },
          { text: '稍微有点不自在', score: 5 },
          { text: '享受沉默，挺好的', score: 2 },
          { text: '非常焦虑，想逃离', score: 0 }
        ]
      }
    ],
    results: [
      createResult(0, 15, '省电模式开启者', '你是标准的“社恐”或内向者。高质量的独处是你能量的来源，无效社交会让你迅速枯竭。', 'cave', 'bg-gray-500'),
      createResult(16, 35, '平衡型电池', '你在社交和独处之间切换自如。既能享受热闹，也耐得住寂寞，适应力很强。', 'coffee', 'bg-green-500'),
      createResult(36, 50, '核能社交狂人', '典型的“社牛”！人群就是你的充电桩，越热闹你越兴奋，天生的派对动物。', 'party', 'bg-orange-500')
    ]
  },
  {
    id: 'career-direction',
    title: '最适合你的就业方向',
    description: '迷茫了吗？测测你更适合在大厂卷还是去大理摆摊。',
    iconName: 'Briefcase',
    colorFrom: 'from-orange-400',
    colorTo: 'to-amber-600',
    totalQuestions: 5,
    questions: [
      {
        id: 1,
        text: '你更喜欢哪种工作方式？',
        options: [
          { text: '团队协作，头脑风暴', score: 10 },
          { text: '独立完成，不被打扰', score: 0 },
          { text: '按部就班，听从指挥', score: 5 },
          { text: '四处奔波，充满变化', score: 8 }
        ]
      },
      {
        id: 2,
        text: '对于加班，你的态度是：',
        options: [
          { text: '为了钱/梦想，我可以！', score: 10 },
          { text: '偶尔可以，长期不行', score: 5 },
          { text: '坚决抵制，到点就跑', score: 0 },
          { text: '看心情', score: 2 }
        ]
      },
      {
        id: 3,
        text: '你更看重工作的哪一点？',
        options: [
          { text: '高薪资和晋升空间', score: 10 },
          { text: '稳定和福利', score: 5 },
          { text: '自由和创造力', score: 0 },
          { text: '社会地位', score: 8 }
        ]
      },
      {
        id: 4,
        text: '遇到棘手的难题，你会：',
        options: [
          { text: '兴奋，喜欢挑战', score: 10 },
          { text: '寻求同事帮助', score: 5 },
          { text: '焦虑，不知所措', score: 0 },
          { text: '尝试绕过去', score: 2 }
        ]
      },
      {
        id: 5,
        text: '你的理想办公环境是：',
        options: [
          { text: '摩天大楼的落地窗前', score: 10 },
          { text: '温馨的小工作室', score: 0 },
          { text: '体制内的大办公室', score: 5 },
          { text: '全世界都是我的办公室', score: 2 }
        ]
      }
    ],
    results: [
      createResult(0, 15, '自由创作者/自由职业', '你向往自由，不喜欢条条框框。设计师、作家、独立开发者或开个小店很适合你。', 'artist', 'bg-purple-400'),
      createResult(16, 35, '稳健执行者/公职人员', '你追求稳定和秩序，做事细致。行政、财务、教师或公务员能让你发挥所长。', 'desk', 'bg-blue-400'),
      createResult(36, 50, '商业领袖/创业者', '你野心勃勃，抗压能力强。互联网大厂、金融行业或自己创业是你征服星辰大海的途径。', 'skyline', 'bg-orange-500')
    ]
  },
  {
    id: 'animal-personality',
    title: '测你的性格动物',
    description: '如果变成动物，你会是狮子、考拉还是狐狸？',
    iconName: 'Cat',
    colorFrom: 'from-teal-400',
    colorTo: 'to-cyan-600',
    totalQuestions: 5,
    questions: [
      {
        id: 1,
        text: '如果可以拥有一种超能力，你选：',
        options: [
          { text: '隐身术', score: 2 },
          { text: '飞行', score: 10 },
          { text: '力大无穷', score: 5 },
          { text: '读心术', score: 8 }
        ]
      },
      {
        id: 2,
        text: '你觉得自己的睡姿像：',
        options: [
          { text: '大字型', score: 5 },
          { text: '蜷缩成一团', score: 2 },
          { text: '趴着睡', score: 8 },
          { text: '不固定，满床滚', score: 10 }
        ]
      },
      {
        id: 3,
        text: '被误解时，你会：',
        options: [
          { text: '懒得解释，爱咋咋地', score: 2 },
          { text: '必须解释清楚', score: 5 },
          { text: '用行动证明自己', score: 10 },
          { text: '记在小本本上', score: 8 }
        ]
      },
      {
        id: 4,
        text: '你对待食物的态度是：',
        options: [
          { text: '细嚼慢咽，品味生活', score: 2 },
          { text: '大口吃肉，无肉不欢', score: 5 },
          { text: '挑食，只吃喜欢的', score: 8 },
          { text: '有的吃就行', score: 10 }
        ]
      },
      {
        id: 5,
        text: '在团队中，你通常扮演：',
        options: [
          { text: '安静的观察者', score: 2 },
          { text: '强力的执行者', score: 5 },
          { text: '聪明的军师', score: 8 },
          { text: '精神领袖', score: 10 }
        ]
      }
    ],
    results: [
      createResult(0, 15, '佛系考拉', '你性格温和，慢条斯理，喜欢安逸。在你看来，除了生死，其他都是擦伤。', 'koala', 'bg-gray-400'),
      createResult(16, 25, '忠诚的狗狗', '你热情、正直、充满正义感。对待朋友忠诚，对待工作负责，是大家最信赖的伙伴。', 'dog', 'bg-yellow-500'),
      createResult(26, 39, '灵巧的狐狸', '你聪明机智，反应极快。总能找到捷径，有时带点小狡黠，让人又爱又恨。', 'fox', 'bg-orange-400'),
      createResult(40, 50, '霸气狮子', '天生的王者风范，自信甚至有点自恋。你喜欢掌控全局，享受聚光灯下的感觉。', 'lion', 'bg-red-500')
    ]
  },
  {
    id: 'love-mbti',
    title: '测你的恋爱人格',
    description: '在爱情里，你是付出型、掌控型还是依恋型？',
    iconName: 'Heart',
    colorFrom: 'from-rose-400',
    colorTo: 'to-pink-600',
    totalQuestions: 5,
    questions: [
      {
        id: 1,
        text: '恋人很久没回消息，你会：',
        options: [
          { text: '脑补各种意外，非常担心', score: 2 },
          { text: '生气，觉得他不重视我', score: 5 },
          { text: '该干嘛干嘛，忙完了自然会回', score: 10 },
          { text: '继续发消息轰炸', score: 2 }
        ]
      },
      {
        id: 2,
        text: '你认为恋爱中最重要的品质是：',
        options: [
          { text: '绝对的忠诚', score: 5 },
          { text: '彼此的独立空间', score: 10 },
          { text: '无微不至的照顾', score: 2 },
          { text: '共同的进步', score: 8 }
        ]
      },
      {
        id: 3,
        text: '吵架后，你通常会：',
        options: [
          { text: '等待对方先道歉', score: 5 },
          { text: '主动求和，受不了冷战', score: 2 },
          { text: '理性分析问题所在', score: 10 },
          { text: '买礼物哄对方', score: 8 }
        ]
      },
      {
        id: 4,
        text: '你更喜欢哪种约会？',
        options: [
          { text: '家里一起做饭看电影', score: 2 },
          { text: '去网红餐厅打卡', score: 5 },
          { text: '各自看书，互不打扰', score: 10 },
          { text: '一起去尝试极限运动', score: 8 }
        ]
      },
      {
        id: 5,
        text: '对于“承诺”，你的看法是：',
        options: [
          { text: '必须说到做到', score: 5 },
          { text: '听听就好，关键看行动', score: 10 },
          { text: '这是爱的证明', score: 2 },
          { text: '顺其自然', score: 8 }
        ]
      }
    ],
    results: [
      createResult(0, 15, '粘人小猫咪（依恋型）', '你渴望亲密无间的关系，极度需要安全感。恋爱就是你的全世界，要记得爱自己哦。', 'cat_love', 'bg-pink-300'),
      createResult(16, 35, '霸道总裁（控制型）', '你对感情有很强的占有欲，希望一切在掌控之中。适当的放手会让关系更长久。', 'suit', 'bg-purple-600'),
      createResult(36, 50, '独立合伙人（安全型）', '你拥有成熟的恋爱观。既能享受亲密，又能保持独立，是每个人都想遇到的理想伴侣。', 'handshake', 'bg-green-500')
    ]
  },
  {
    id: 'loneliness',
    title: '测你的孤独指数',
    description: '一个人吃火锅是几级孤独？看看你的内心有多强大。',
    iconName: 'CloudRain',
    colorFrom: 'from-gray-400',
    colorTo: 'to-slate-600',
    totalQuestions: 6,
    questions: [
        { id: 1, text: '一个人去快餐厅吃饭，你会觉得尴尬吗？', options: [{text:'完全不会', score: 5}, {text:'有点', score: 2}, {text:'非常尴尬，只点外卖', score: 0}, {text:'习惯了', score: 10}]},
        { id: 2, text: '手机突然响了，第一反应是：', options: [{text:'快递或者外卖', score: 10}, {text:'推销电话', score: 5}, {text:'朋友找我', score: 0}, {text:'吓一跳', score: 2}]},
        { id: 3, text: '下雨天没人送伞，你会：', options: [{text:'淋雨跑回去', score: 5}, {text:'等雨停', score: 2}, {text:'买把新的', score: 10}, {text:'叫人来送', score: 0}]},
        { id: 4, text: '你上次和朋友谈心是什么时候？', options: [{text:'三天内', score: 0}, {text:'一周内', score: 2}, {text:'一个月前', score: 5}, {text:'记不清了', score: 10}]},
        { id: 5, text: '一个人去医院看病/输液：', options: [{text:'不敢想象', score: 0}, {text:'很难过', score: 2}, {text:'经历过，还好', score: 5}, {text:'常态', score: 10}]},
        { id: 6, text: '周末晚上，家里非常安静，你会：', options: [{text:'感到窒息', score: 0}, {text:'开电视听声音', score: 2}, {text:'享受这份宁静', score: 10}, {text:'找人聊天', score: 0}]},
    ],
    results: [
        createResult(0, 15, '热闹星球居民', '你几乎无法忍受孤独，身边总是围绕着朋友。孤独对你来说是洪水猛兽。', 'party', 'bg-yellow-400'),
        createResult(16, 35, '初级独行侠', '你能适应偶尔的独处，但内心深处还是渴望陪伴。', 'walker', 'bg-blue-400'),
        createResult(36, 60, '孤独王者', '你已经修炼到了“独孤求败”的境界。一个人吃饭、旅行、看病对你来说是享受而非折磨。内心极其强大。', 'mountain', 'bg-gray-700')
    ]
  },
  {
      id: 'humor',
      title: '测你的幽默感',
      description: '你是冷场王还是段子手？测测你的幽默细胞含量。',
      iconName: 'Laugh',
      colorFrom: 'from-yellow-400',
      colorTo: 'to-orange-500',
      totalQuestions: 5,
      questions: [
        { id: 1, text: '朋友摔了一跤（没受伤），你的第一反应：', options: [{text:'大笑并拍照', score: 10}, {text:'赶紧扶起来', score: 2}, {text:'忍住笑', score: 5}, {text:'被吓到', score: 0}]},
        { id: 2, text: '你讲笑话时，别人的反应通常是：', options: [{text:'哄堂大笑', score: 10}, {text:'礼貌微笑', score: 5}, {text:'一脸懵逼', score: 0}, {text:'说你有病', score: 8}]},
        { id: 3, text: '你喜欢看哪种类型的喜剧？', options: [{text:'脱口秀/吐槽大会', score: 10}, {text:'憨豆先生', score: 5}, {text:'无厘头恶搞', score: 8}, {text:'不喜欢喜剧', score: 0}]},
        { id: 4, text: '自黑（自嘲）对你来说：', options: [{text:'是家常便饭', score: 10}, {text:'偶尔会', score: 5}, {text:'绝不可能', score: 0}, {text:'看对象', score: 2}]},
        { id: 5, text: '你觉得谐音梗：', options: [{text:'扣钱！', score: 2}, {text:'笑死我了', score: 8}, {text:'好冷', score: 5}, {text:'是最高的智慧', score: 10}]},
      ],
      results: [
          createResult(0, 15, '严肃观察员', '你比较严肃认真，笑点可能很高。虽然不做段子手，但你是很好的听众。', 'glasses', 'bg-slate-400'),
          createResult(16, 35, '气氛调节剂', '你有不错的幽默感，懂得适时抛出笑料活跃气氛，大家很喜欢和你在一起。', 'smile', 'bg-yellow-400'),
          createResult(36, 50, '爆笑梗王', '你就是行走的段子制造机！无论自黑还是吐槽都信手拈来，有你在的地方就有笑声。', 'clown', 'bg-red-500')
      ]
  },
  {
    id: 'eloquence',
    title: '测你的口才',
    description: '你是尬聊终结者还是谈判专家？看看你的语言艺术等级。',
    iconName: 'Mic',
    colorFrom: 'from-red-400',
    colorTo: 'to-red-600',
    totalQuestions: 5,
    questions: [
      {
        id: 1,
        text: '在聚会上需要自我介绍时，你会：',
        options: [
          { text: '紧张结巴，只说名字', score: 0 },
          { text: '中规中矩，简单几句', score: 5 },
          { text: '幽默风趣，逗笑全场', score: 10 },
          { text: '礼貌微笑，不想多说', score: 2 }
        ]
      },
      {
        id: 2,
        text: '想说服朋友改变计划，你会：',
        options: [
          { text: '列出123点利弊分析', score: 8 },
          { text: '撒娇卖萌求答应', score: 5 },
          { text: '强势要求听我的', score: 2 },
          { text: '动之以情，晓之以理', score: 10 }
        ]
      },
      {
        id: 3,
        text: '遇到别人观点和你不同时：',
        options: [
          { text: '立刻打断反驳', score: 2 },
          { text: '沉默不语，心里骂街', score: 0 },
          { text: '先肯定对方，再表达自己', score: 10 },
          { text: '转移话题', score: 5 }
        ]
      },
      {
        id: 4,
        text: '突然被要求上台讲话，你会：',
        options: [
          { text: '大脑一片空白', score: 0 },
          { text: '从容淡定，信手拈来', score: 10 },
          { text: '有点慌，但能硬撑', score: 5 },
          { text: '拒绝上台', score: 0 }
        ]
      },
      {
        id: 5,
        text: '朋友失恋了，你会怎么安慰？',
        options: [
          { text: '不知道说什么，陪着坐', score: 2 },
          { text: '大骂渣男/渣女出气', score: 5 },
          { text: '讲大道理分析原因', score: 0 },
          { text: '温柔共情，给情绪价值', score: 10 }
        ]
      }
    ],
    results: [
      createResult(0, 15, '沉默观察者', '你可能更擅长倾听而非表达。在人多的场合容易害羞，但其实内心很有想法，只是不善言辞。', 'mute', 'bg-gray-400'),
      createResult(16, 35, '顺畅沟通者', '你的口才在平均水平，日常交流毫无压力。虽然不是演说家，但能清晰表达自己的观点。', 'chat', 'bg-blue-400'),
      createResult(36, 50, '金牌谈判官', '你的语言天赋极高！思维敏捷，情商在线，总能用最舒服的方式说服别人，是天生的演说家。', 'mic', 'bg-red-500')
    ]
  },
  {
    id: 'mbti-simple',
    title: '测你的 MBTI 简易版',
    description: '快速通过几个生活场景，判断你的性格原型和能量来源。',
    iconName: 'Activity',
    colorFrom: 'from-indigo-400',
    colorTo: 'to-indigo-600',
    totalQuestions: 5,
    questions: [
      {
        id: 1,
        text: '辛苦工作一周后，周末你会如何回血？',
        options: [
          { text: '独自在家看书/睡觉 (I)', score: 0 },
          { text: '和朋友聚餐/唱K (E)', score: 10 },
          { text: '和伴侣/家人呆着', score: 5 },
          { text: '去户外运动', score: 8 }
        ]
      },
      {
        id: 2,
        text: '做决定时，你更多依赖：',
        options: [
          { text: '逻辑分析和数据 (T)', score: 0 },
          { text: '直觉和第一感受 (N)', score: 8 },
          { text: '他人的感受和和谐 (F)', score: 10 },
          { text: '过去的经验 (S)', score: 2 }
        ]
      },
      {
        id: 3,
        text: '你的办公桌通常是：',
        options: [
          { text: '井井有条，分类明确 (J)', score: 0 },
          { text: '乱中有序，随手乱放 (P)', score: 10 },
          { text: '非常整洁', score: 2 },
          { text: '灾难现场', score: 8 }
        ]
      },
      {
        id: 4,
        text: '在团队中，你更喜欢：',
        options: [
          { text: '负责统筹和规划', score: 0 },
          { text: '负责活跃气氛和沟通', score: 10 },
          { text: '负责执行具体任务', score: 2 },
          { text: '负责提供创意', score: 8 }
        ]
      },
      {
        id: 5,
        text: '看电影时，你会因为情节感动流泪吗？',
        options: [
          { text: '经常哭成狗', score: 10 },
          { text: '偶尔眼眶湿润', score: 5 },
          { text: '几乎不会，在分析剧情', score: 0 },
          { text: '很难入戏', score: 2 }
        ]
      }
    ],
    results: [
      createResult(0, 15, '理智的分析家 (INTJ/ISTJ倾向)', '你冷静、客观，注重逻辑和效率。你是天生的问题解决者，虽然显得高冷，但非常靠谱。', 'chess', 'bg-indigo-500'),
      createResult(16, 35, '温暖的守护者 (ISFJ/INFJ倾向)', '你内心细腻，富有同情心。既有原则又能照顾他人感受，是大家心中最温暖的存在。', 'shield', 'bg-green-500'),
      createResult(36, 50, '热情的探索家 (ENFP/ESFP倾向)', '你充满活力，乐观向上。是人群中的小太阳，总能给周围的人带来快乐和惊喜。', 'sun', 'bg-orange-500')
    ]
  },
  {
    id: 'hidden-talent',
    title: '你的隐藏天赋',
    description: '每个人都有未被发掘的潜能，看看你是哪方面的天才。',
    iconName: 'Sparkles',
    colorFrom: 'from-purple-400',
    colorTo: 'to-purple-600',
    totalQuestions: 5,
    questions: [
      {
        id: 1,
        text: '无聊的时候涂鸦，你通常画什么？',
        options: [
          { text: '几何图形或立体结构', score: 5 },
          { text: '花草、小动物或人物', score: 10 },
          { text: '凌乱的线条', score: 0 },
          { text: '不画画，发呆', score: 2 }
        ]
      },
      {
        id: 2,
        text: '玩游戏时，你更擅长：',
        options: [
          { text: '解谜和推理', score: 5 },
          { text: '操作和反应', score: 2 },
          { text: '指挥队友配合', score: 8 },
          { text: '欣赏游戏美术/剧情', score: 10 }
        ]
      },
      {
        id: 3,
        text: '朋友遇到困难，你通常扮演：',
        options: [
          { text: '给出理性解决方案', score: 5 },
          { text: '提供情绪价值和安慰', score: 10 },
          { text: '直接帮他动手解决', score: 2 },
          { text: '带他去吃喝玩乐', score: 8 }
        ]
      },
      {
        id: 4,
        text: '你对数字敏感吗？',
        options: [
          { text: '非常敏感，过目不忘', score: 5 },
          { text: '一般般，需计算器', score: 2 },
          { text: '完全没概念', score: 10 },
          { text: '看情况', score: 8 }
        ]
      },
      {
        id: 5,
        text: '如果让你创业，你会选择：',
        options: [
          { text: '高科技公司', score: 5 },
          { text: '艺术画廊或设计室', score: 10 },
          { text: '心理咨询机构', score: 8 },
          { text: '连锁餐饮', score: 2 }
        ]
      }
    ],
    results: [
      createResult(0, 15, '逻辑策略家', '你的隐藏天赋在于逻辑思维和结构化能力。程序员、侦探、分析师等职业能让你发光发热。', 'chess', 'bg-blue-500'),
      createResult(16, 30, '实干领袖', '你有很强的行动力和领导潜质。在混乱中迅速找到方向并带领大家前进是你的本能。', 'flag', 'bg-red-500'),
      createResult(31, 50, '艺术治愈者', '你的天赋在于感知力和创造力。无论是艺术创作还是疗愈人心，你都能敏锐地捕捉到细腻的美好。', 'palette', 'bg-purple-500')
    ]
  },
  {
    id: 'stress-resilience',
    title: '测你的抗压能力',
    description: '面对高压环境，你是易碎的玻璃心还是坚硬的钻石？',
    iconName: 'Shield',
    colorFrom: 'from-green-400',
    colorTo: 'to-green-600',
    totalQuestions: 5,
    questions: [
      {
        id: 1,
        text: '明天就是Deadline，任务还没做完，你会：',
        options: [
          { text: '极度焦虑，失眠', score: 0 },
          { text: '通宵赶工，效率爆棚', score: 10 },
          { text: '先玩会儿手机压压惊', score: 2 },
          { text: '按部就班，做多少算多少', score: 5 }
        ]
      },
      {
        id: 2,
        text: '被领导/老师当众批评了，你会：',
        options: [
          { text: '觉得天塌了，想找地缝', score: 0 },
          { text: '面红耳赤，心里不服', score: 5 },
          { text: '冷静听取，事后改正', score: 10 },
          { text: '左耳进右耳出', score: 8 }
        ]
      },
      {
        id: 3,
        text: '突然遇到突发状况（如丢钱包），你的反应：',
        options: [
          { text: '慌乱，脑子一片空白', score: 0 },
          { text: '抱怨倒霉', score: 2 },
          { text: '立刻挂失、报警', score: 10 },
          { text: '很难过，需要人陪', score: 5 }
        ]
      },
      {
        id: 4,
        text: '平时你的睡眠质量如何？',
        options: [
          { text: '入睡困难，多梦易醒', score: 0 },
          { text: '偶尔失眠', score: 5 },
          { text: '倒头就睡，雷打不动', score: 10 },
          { text: '一般般', score: 8 }
        ]
      },
      {
        id: 5,
        text: '面对巨大的竞争压力，你会：',
        options: [
          { text: '想要放弃，逃避', score: 0 },
          { text: '越挫越勇，充满斗志', score: 10 },
          { text: '感到疲惫，但坚持', score: 5 },
          { text: '寻找捷径', score: 8 }
        ]
      }
    ],
    results: [
      createResult(0, 15, '易碎玻璃心', '你的抗压能力较弱，容易受外界影响而焦虑。要学会自我调节，多给自己一些积极的暗示。', 'glass', 'bg-blue-300'),
      createResult(16, 35, '高弹力皮球', '你有不错的抗压能力，虽然会感到压力，但能迅速调整状态，像皮球一样触底反弹。', 'ball', 'bg-green-400'),
      createResult(36, 50, '硬核钻石心', '你的内心极其强大，泰山崩于前而色不变。压力对你来说只是燃料，让你燃烧得更旺。', 'diamond', 'bg-slate-600')
    ]
  },
  {
    id: 'psych-age',
    title: '你的心理年龄',
    description: '你的身体可能很年轻，但灵魂呢？是幼稚鬼还是老灵魂？',
    iconName: 'Baby',
    colorFrom: 'from-pink-400',
    colorTo: 'to-pink-600',
    totalQuestions: 5,
    questions: [
      {
        id: 1,
        text: '如果给你一天自由时间，你会选择：',
        options: [
          { text: '去游乐园疯玩', score: 0 },
          { text: '逛街购物看电影', score: 5 },
          { text: '在家喝茶看书养生', score: 10 },
          { text: '去酒吧蹦迪', score: 2 }
        ]
      },
      {
        id: 2,
        text: '对于当下的流行语/网络热梗：',
        options: [
          { text: '完全不懂，也不想懂', score: 10 },
          { text: '了如指掌，张口就来', score: 0 },
          { text: '知道一些', score: 5 },
          { text: '听过但不用', score: 8 }
        ]
      },
      {
        id: 3,
        text: '遇到不开心的事，你会：',
        options: [
          { text: '大哭大闹求安慰', score: 0 },
          { text: '找朋友吐槽', score: 2 },
          { text: '自我消化，假装没事', score: 8 },
          { text: '理性分析，解决问题', score: 10 }
        ]
      },
      {
        id: 4,
        text: '你更喜欢和谁聊天？',
        options: [
          { text: '比自己小的人', score: 0 },
          { text: '同龄人', score: 5 },
          { text: '比自己年长的人', score: 10 },
          { text: '都可以', score: 5 }
        ]
      },
      {
        id: 5,
        text: '看到小孩子玩耍，你的感觉是：',
        options: [
          { text: '想加入他们一起玩', score: 0 },
          { text: '觉得很吵很烦', score: 10 },
          { text: '觉得很可爱', score: 5 },
          { text: '无感', score: 8 }
        ]
      }
    ],
    results: [
      createResult(0, 15, '永远的少年 (5-18岁)', '你的内心住着一个长不大的孩子，单纯、好奇、充满活力。虽然有时显得幼稚，但这份赤子之心很难得。', 'balloon', 'bg-pink-400'),
      createResult(16, 35, '成熟青年 (19-35岁)', '你的心理年龄与实际相仿，既有年轻人的激情，又有成年人的稳重，处于人生的黄金时期。', 'user', 'bg-blue-400'),
      createResult(36, 50, '通透老灵魂 (40岁+)', '你历经世事，内心沉稳平和。看问题深刻透彻，有一种超脱年龄的淡定和智慧。', 'coffee', 'bg-stone-500')
    ]
  },
  {
    id: 'fashion-style',
    title: '适合你的穿搭',
    description: '不知道穿什么？测测最能衬托你气质的时尚风格。',
    iconName: 'Shirt',
    colorFrom: 'from-cyan-400',
    colorTo: 'to-cyan-600',
    totalQuestions: 5,
    questions: [
      {
        id: 1,
        text: '打开你的衣柜，哪种颜色最多？',
        options: [
          { text: '黑白灰基础色', score: 0 },
          { text: '大地色系（卡其/棕）', score: 5 },
          { text: '鲜艳的亮色', score: 10 },
          { text: '粉嫩的马卡龙色', score: 2 }
        ]
      },
      {
        id: 2,
        text: '出门前，你通常花多长时间搭配？',
        options: [
          { text: '随手抓一件就穿', score: 0 },
          { text: '提前一晚想好', score: 5 },
          { text: '半小时以上，精心打扮', score: 10 },
          { text: '看心情', score: 2 }
        ]
      },
      {
        id: 3,
        text: '你更喜欢哪种鞋子？',
        options: [
          { text: '小白鞋/运动鞋', score: 0 },
          { text: '乐福鞋/皮鞋', score: 5 },
          { text: '高跟鞋/亮眼战靴', score: 10 },
          { text: '马丁靴', score: 8 }
        ]
      },
      {
        id: 4,
        text: '对于配饰（首饰、帽子等）：',
        options: [
          { text: '基本不戴，嫌麻烦', score: 0 },
          { text: '精致小巧的点缀', score: 5 },
          { text: '夸张吸睛的大配饰', score: 10 },
          { text: '必须要有，那是灵魂', score: 8 }
        ]
      },
      {
        id: 5,
        text: '你理想的穿衣评价是：',
        options: [
          { text: '看着很舒服', score: 0 },
          { text: '很有质感/高级', score: 5 },
          { text: '好潮/好酷', score: 10 },
          { text: '很独特', score: 8 }
        ]
      }
    ],
    results: [
      createResult(0, 15, '极简舒适风', '你崇尚Less is More。黑白灰、基础款、舒适的面料是你的最爱。简约而不简单，轻松穿出高级感。', 'tshirt', 'bg-gray-400'),
      createResult(16, 35, '优雅气质风', '你适合剪裁得体、质感上乘的衣服。大地色系、法式慵懒或职场通勤风都能完美衬托你的优雅气质。', 'gem', 'bg-amber-500'),
      createResult(36, 50, '潮流时尚风', '你天生就是衣架子，敢于尝试各种大胆的撞色和设计。你是人群中的焦点，时尚的弄潮儿。', 'glasses', 'bg-purple-500')
    ]
  },
  {
    id: 'flower-personality',
    title: '你是哪种花',
    description: '在大自然的花园里，你是带刺的玫瑰还是向阳的葵花？',
    iconName: 'Flower2',
    colorFrom: 'from-rose-400',
    colorTo: 'to-rose-600',
    totalQuestions: 5,
    questions: [
      {
        id: 1,
        text: '你更喜欢哪种天气？',
        options: [
          { text: '阳光明媚的大晴天', score: 10 },
          { text: '阴凉清爽的阴天', score: 2 },
          { text: '朦胧细雨天', score: 5 },
          { text: '干燥热烈的夏日', score: 8 }
        ]
      },
      {
        id: 2,
        text: '在人群中，你希望自己：',
        options: [
          { text: '成为全场焦点', score: 10 },
          { text: '虽不显眼但有存在感', score: 5 },
          { text: '躲在角落无人问津', score: 0 },
          { text: '只被喜欢的人关注', score: 8 }
        ]
      },
      {
        id: 3,
        text: '面对不喜欢的人追求：',
        options: [
          { text: '果断拒绝，不留情面', score: 8 },
          { text: '委婉拒绝，发好人卡', score: 5 },
          { text: '不知所措，躲着走', score: 0 },
          { text: '大方做朋友', score: 10 }
        ]
      },
      {
        id: 4,
        text: '你觉得自己的性格更像：',
        options: [
          { text: '热情似火', score: 10 },
          { text: '外冷内热', score: 8 },
          { text: '温柔似水', score: 5 },
          { text: '坚韧独立', score: 2 }
        ]
      },
      {
        id: 5,
        text: '周末早晨你会几点起？',
        options: [
          { text: '睡到日上三竿', score: 2 },
          { text: '早起享受阳光', score: 10 },
          { text: '正常作息', score: 5 },
          { text: '熬夜修仙党', score: 0 }
        ]
      }
    ],
    results: [
      createResult(0, 15, '清雅百合', '你性格内敛、安静，不爱出风头。像百合一样散发着淡淡的幽香，给人一种岁月静好的感觉。', 'flower', 'bg-slate-400'),
      createResult(16, 35, '带刺玫瑰', '你美丽但也危险。外表可能高冷或有攻击性，用来保护柔软的内心。一旦爱上，便热烈而深沉。', 'rose', 'bg-rose-500'),
      createResult(36, 50, '灿烂向日葵', '你就是阳光的代名词！乐观、积极、充满能量。有你在的地方就没有阴霾，温暖着身边的每一个人。', 'sun', 'bg-yellow-500')
    ]
  },
  
  // --- New High CTR Quizzes ---
  
  {
    id: 'money-potential',
    title: '测你的赚钱潜力',
    description: '在这个搞钱的时代，你是天生富豪命还是注定打工人？',
    iconName: 'Coins',
    colorFrom: 'from-yellow-400',
    colorTo: 'to-amber-600',
    totalQuestions: 5,
    questions: [
      {
        id: 1,
        text: '如果地上有一张100元，一张50元，你捡哪张？',
        options: [
          { text: '只捡100元', score: 2 },
          { text: '只捡50元', score: 0 },
          { text: '都不捡，怕是陷阱', score: 5 },
          { text: '当然都捡起来！', score: 10 }
        ]
      },
      {
        id: 2,
        text: '朋友向你借钱去投资一个高风险项目，你会：',
        options: [
          { text: '借给他，支持梦想', score: 0 },
          { text: '坚决不借，风险太大', score: 5 },
          { text: '借一半，算入股', score: 10 },
          { text: '劝他别做', score: 2 }
        ]
      },
      {
        id: 3,
        text: '你目前的理财状态是：',
        options: [
          { text: '月光族，没钱理', score: 0 },
          { text: '存银行定期', score: 2 },
          { text: '基金股票都有涉猎', score: 8 },
          { text: '多种资产配置，以钱生钱', score: 10 }
        ]
      },
      {
        id: 4,
        text: '你更愿意做哪种工作？',
        options: [
          { text: '稳定轻松，工资一般', score: 0 },
          { text: '高薪但压力巨大', score: 8 },
          { text: '按绩效提成，上不封顶', score: 10 },
          { text: '做自己喜欢的事，钱少点没事', score: 5 }
        ]
      },
      {
        id: 5,
        text: '如果你中了500万，第一件事是：',
        options: [
          { text: '辞职环游世界', score: 2 },
          { text: '买房买车', score: 5 },
          { text: '存起来吃利息', score: 0 },
          { text: '投资创业或增值', score: 10 }
        ]
      }
    ],
    results: [
      createResult(0, 15, '佛系月光族', '你对金钱没有太大的野心，容易满足现状。虽然发不了大财，但日子过得轻松自在，也是一种幸福。', 'wallet', 'bg-gray-400'),
      createResult(16, 35, '稳健中产潜力股', '你有一定的理财意识，追求稳稳的幸福。只要坚持积累，步入小康甚至中产阶级指日可待。', 'house', 'bg-blue-500'),
      createResult(36, 50, '天生富豪命', '你的财商极高，不仅爱钱更懂钱。你有敏锐的商业嗅觉和冒险精神，未来成为大富豪的潜力无限！', 'gold', 'bg-yellow-500')
    ]
  },
  {
    id: 'love-brain',
    title: '测你的恋爱脑等级',
    description: '恋爱中的你是理智在线，还是完全被对方拿捏？',
    iconName: 'HeartPulse',
    colorFrom: 'from-pink-500',
    colorTo: 'to-red-500',
    totalQuestions: 5,
    questions: [
      {
        id: 1,
        text: '对象让你把社交软件密码给他，你会：',
        options: [
          { text: '立刻给，没秘密', score: 10 },
          { text: '犹豫一下，还是给了', score: 8 },
          { text: '交换密码才公平', score: 5 },
          { text: '坚决不给，隐私很重要', score: 0 }
        ]
      },
      {
        id: 2,
        text: '原本约了朋友逛街，对象突然约你，你会：',
        options: [
          { text: '鸽了朋友，去见对象', score: 10 },
          { text: '带对象一起去见朋友', score: 5 },
          { text: '拒绝对象，先来后到', score: 0 },
          { text: '看心情决定', score: 2 }
        ]
      },
      {
        id: 3,
        text: '对象做了一件让你很生气的事，但他道歉了：',
        options: [
          { text: '立马原谅，他肯定不是故意的', score: 10 },
          { text: '虽然生气，但还是哄好了', score: 8 },
          { text: '冷战几天，看表现', score: 2 },
          { text: '原则问题，绝不原谅', score: 0 }
        ]
      },
      {
        id: 4,
        text: '你觉得“没有爱情的人生是不完整的”吗？',
        options: [
          { text: '完全同意', score: 10 },
          { text: '有点道理', score: 5 },
          { text: '不一定，搞钱更重要', score: 0 },
          { text: '一个人也挺好', score: 2 }
        ]
      },
      {
        id: 5,
        text: '朋友都说你对象不靠谱，你会：',
        options: [
          { text: '觉得朋友嫉妒我，疏远朋友', score: 10 },
          { text: '帮对象辩解', score: 8 },
          { text: '开始怀疑并观察对象', score: 2 },
          { text: '相信朋友的眼光，考虑分手', score: 0 }
        ]
      }
    ],
    results: [
      createResult(0, 15, '人间清醒', '你的理智永远在线，爱情只是生活的调味剂。没有任何人能PUA你，你是自己世界的主宰。', 'brain', 'bg-blue-500'),
      createResult(16, 35, '微醺恋爱脑', '你相信爱情，但有底线。愿意为爱付出，可一旦触碰原则，你会毫不犹豫地抽身离开。', 'wine', 'bg-pink-400'),
      createResult(36, 50, '晚期恋爱脑', '你一旦爱上就智商清零，愿意为对方付出一切。你是最深情的恋人，但也最容易在感情中受伤，记得多爱自己一点！', 'ambulance', 'bg-red-600')
    ]
  },
  {
    id: 'scumbag-detector',
    title: '测你的鉴渣能力',
    description: '你是吸渣体质，还是火眼金睛的海王终结者？',
    iconName: 'Eye',
    colorFrom: 'from-gray-700',
    colorTo: 'to-black',
    totalQuestions: 5,
    questions: [
      {
        id: 1,
        text: '暧昧对象说“我现在不想谈恋爱”，意思是：',
        options: [
          { text: '他真的想专注事业', score: 0 },
          { text: '他受过伤，需要时间', score: 2 },
          { text: '他不想和你谈，但想吊着你', score: 10 },
          { text: '他在考验你', score: 5 }
        ]
      },
      {
        id: 2,
        text: '对方手机总是屏幕朝下扣在桌上，因为：',
        options: [
          { text: '习惯动作', score: 0 },
          { text: '怕消息弹窗被你看到', score: 10 },
          { text: '保护摄像头', score: 2 },
          { text: '不玩手机尊重你', score: 5 }
        ]
      },
      {
        id: 3,
        text: '他/她总是在晚上找你聊天，白天消失，因为：',
        options: [
          { text: '白天工作太忙', score: 0 },
          { text: '晚上比较感性', score: 2 },
          { text: '只是寂寞了找人消遣', score: 10 },
          { text: '时差原因', score: 5 }
        ]
      },
      {
        id: 4,
        text: '对于“她只是我的干妹妹/好兄弟”这种解释：',
        options: [
          { text: '相信，纯友谊很正常', score: 0 },
          { text: '有点怀疑，但没证据', score: 5 },
          { text: '经典的渣男/渣女语录', score: 10 },
          { text: '让他们在一起吧', score: 8 }
        ]
      },
      {
        id: 5,
        text: '如果发现对方有聊骚记录，你会：',
        options: [
          { text: '听他解释，给次机会', score: 0 },
          { text: '哭闹一番，让他删掉', score: 2 },
          { text: '直接分手，不留过夜', score: 10 },
          { text: '截图留证，准备报复', score: 8 }
        ]
      }
    ],
    results: [
      createResult(0, 15, '傻白甜/老实人', '你单纯善良，总是把人往好处想。这让你很容易成为渣男/渣女的目标，请务必提高警惕！', 'rabbit', 'bg-green-400'),
      createResult(16, 35, '机智侦探', '你有一定的辨别能力，能够发现明显的套路。但在高段位海王面前，可能还是会犹豫。', 'detective', 'bg-blue-500'),
      createResult(36, 50, '鉴渣核武器', '你的双眼看透了一切套路！任何海王在你面前都无所遁形。你不仅能保护自己，还能帮朋友避坑。', 'shield', 'bg-red-600')
    ]
  },
  {
    id: 'procrastination',
    title: '拖延症晚期程度',
    description: 'Deadline是第一生产力？看看你的拖延症还有救吗。',
    iconName: 'Hourglass',
    colorFrom: 'from-blue-300',
    colorTo: 'to-blue-500',
    totalQuestions: 5,
    questions: [
      {
        id: 1,
        text: '早上闹钟响了，你的反应是：',
        options: [
          { text: '立马起床', score: 0 },
          { text: '再眯5分钟', score: 5 },
          { text: '无限贪睡，直到最后一刻', score: 10 },
          { text: '根本听不到', score: 8 }
        ]
      },
      {
        id: 2,
        text: '这周要交的报告，你会什么时候开始写？',
        options: [
          { text: '刚布置任务就动笔', score: 0 },
          { text: '周中开始', score: 5 },
          { text: '截止前一晚通宵写', score: 10 },
          { text: '申请延期', score: 8 }
        ]
      },
      {
        id: 3,
        text: '打算去健身/减肥，结果是：',
        options: [
          { text: '坚持了很久', score: 0 },
          { text: '办了卡，去了两次', score: 5 },
          { text: '一直在计划，从未开始', score: 10 },
          { text: '吃饱了才有力气减', score: 8 }
        ]
      },
      {
        id: 4,
        text: '房间乱了，你会：',
        options: [
          { text: '随手整理，时刻保持整洁', score: 0 },
          { text: '周末大扫除', score: 5 },
          { text: '乱到没地儿下脚再收', score: 8 },
          { text: '看不见就是干净', score: 10 }
        ]
      },
      {
        id: 5,
        text: '对于“明日复明日”，你的理解是：',
        options: [
          { text: '警句，告诫自己不拖延', score: 0 },
          { text: '生活态度，慢生活', score: 5 },
          { text: '明日何其多，明天再说吧', score: 10 },
          { text: '无所谓', score: 2 }
        ]
      }
    ],
    results: [
      createResult(0, 10, '自律战神', '你有着惊人的执行力，拖延这两个字字典里根本没有。你是时间管理大师，令人敬佩。', 'clock', 'bg-green-500'),
      createResult(11, 30, '普通拖延者', '你有轻度拖延，但在关键时刻能支棱起来。适当的拖延也许是你缓解压力的一种方式。', 'coffee', 'bg-yellow-400'),
      createResult(31, 50, '拖延症晚期患者', '“由于太懒，结果未显示...” 你的拖延症已经病入膏肓。如果不是火烧眉毛，你绝不挪动一步。', 'snail', 'bg-red-400')
    ]
  },
  {
    id: 'dark-side',
    title: '测你的腹黑指数',
    description: '你是纯洁的小白兔，还是深藏不露的幕后大BOSS？',
    iconName: 'Ghost',
    colorFrom: 'from-purple-800',
    colorTo: 'to-slate-900',
    totalQuestions: 5,
    questions: [
      {
        id: 1,
        text: '路上看到有人摔了个狗吃屎，你会：',
        options: [
          { text: '赶紧去扶', score: 0 },
          { text: '心里想笑，面无表情', score: 5 },
          { text: '直接笑出声', score: 2 },
          { text: '拍下来发朋友圈', score: 10 }
        ]
      },
      {
        id: 2,
        text: '如果你捡到了讨厌的人的钱包：',
        options: [
          { text: '归还给他，不计前嫌', score: 0 },
          { text: '交到失物招领处', score: 2 },
          { text: '把钱拿走，钱包扔了', score: 10 },
          { text: '假装没看见', score: 5 }
        ]
      },
      {
        id: 3,
        text: '玩狼人杀拿了狼人牌，你会：',
        options: [
          { text: '紧张，很快暴露', score: 0 },
          { text: '虽然心虚，但努力掩饰', score: 2 },
          { text: '演技爆发，嫁祸好人', score: 8 },
          { text: '掌控全场，带飞队友', score: 10 }
        ]
      },
      {
        id: 4,
        text: '有人当众让你下不来台，你会：',
        options: [
          { text: '不知所措，想哭', score: 0 },
          { text: '当场怼回去', score: 2 },
          { text: '表面笑嘻嘻，背后捅刀子', score: 10 },
          { text: '记在心里，君子报仇十年不晚', score: 8 }
        ]
      },
      {
        id: 5,
        text: '你认为“善意的谎言”是：',
        options: [
          { text: '不可取的，要诚实', score: 0 },
          { text: '有时候是必要的', score: 5 },
          { text: '必须的社交技能', score: 8 },
          { text: '信手拈来，习惯了', score: 10 }
        ]
      }
    ],
    results: [
      createResult(0, 15, '纯白莲花', '你内心纯净，善良无害。在宫斗剧里，你可能是第一集就领盒饭的那个，要学会保护自己哦。', 'flower', 'bg-white text-gray-800 border'),
      createResult(16, 35, '捣蛋小恶魔', '你有点小坏，喜欢恶作剧，但没有真正的恶意。你只是觉得生活太无聊，想找点乐子。', 'smile', 'bg-purple-400'),
      createResult(36, 50, '终极腹黑BOSS', '你城府极深，心思缜密。表面人畜无害，实则掌控全局。千万别惹你，否则怎么死的都不知道。', 'skull', 'bg-gray-800 text-white')
    ]
  },
  {
    id: 'past-life',
    title: '测你的前世身份',
    description: '穿越回古代，你会是皇室贵族、江湖侠客还是隐世高人？',
    iconName: 'Crown',
    colorFrom: 'from-amber-200',
    colorTo: 'to-yellow-500',
    totalQuestions: 5,
    questions: [
      {
        id: 1,
        text: '如果你能穿越，你希望回到哪个朝代？',
        options: [
          { text: '战火纷飞的三国', score: 8 },
          { text: '繁华开放的盛唐', score: 10 },
          { text: '文人雅士的宋朝', score: 5 },
          { text: '神秘远古时期', score: 2 }
        ]
      },
      {
        id: 2,
        text: '在古代，你最喜欢的兵器是：',
        options: [
          { text: '锋利的宝剑', score: 8 },
          { text: '精致的折扇（暗器）', score: 5 },
          { text: '霸气的长枪', score: 10 },
          { text: '不需要兵器，靠智谋', score: 2 }
        ]
      },
      {
        id: 3,
        text: '你理想的古代住所是：',
        options: [
          { text: '金碧辉煌的宫殿', score: 10 },
          { text: '山水间的茅草屋', score: 2 },
          { text: '闹市中的深宅大院', score: 5 },
          { text: '边疆的军帐', score: 8 }
        ]
      },
      {
        id: 4,
        text: '如果你有一笔巨款，你会：',
        options: [
          { text: '招兵买马', score: 10 },
          { text: '接济穷人', score: 2 },
          { text: '做生意赚更多', score: 5 },
          { text: '享受生活', score: 0 }
        ]
      },
      {
        id: 5,
        text: '你最向往的生活状态是：',
        options: [
          { text: '权倾天下', score: 10 },
          { text: '富甲一方', score: 5 },
          { text: '仗剑天涯', score: 8 },
          { text: '闲云野鹤', score: 2 }
        ]
      }
    ],
    results: [
      createResult(0, 15, '隐世高人/诗人', '前世的你可能是陶渊明般的隐士，或者李白般的诗人。不问世事，只求内心的自由与宁静。', 'feather', 'bg-green-300'),
      createResult(16, 35, '富甲一方的商贾', '前世的你长袖善舞，富可敌国。你懂得经营之道，享受物质带来的快乐，生活富足安康。', 'coins', 'bg-yellow-400'),
      createResult(36, 50, '一代帝王/将相', '前世的你身居高位，心怀天下。你拥有统领万军的气魄和治国安邦的才略，是历史的缔造者。', 'crown', 'bg-yellow-600 text-white')
    ]
  },
  {
    id: 'charm-test',
    title: '测你的异性缘',
    description: '你是行走的荷尔蒙，还是凭实力单身的注孤生？',
    iconName: 'Gem',
    colorFrom: 'from-pink-300',
    colorTo: 'to-rose-400',
    totalQuestions: 5,
    questions: [
      {
        id: 1,
        text: '走在街上，你会感觉有人在看你吗？',
        options: [
          { text: '经常有，回头率很高', score: 10 },
          { text: '偶尔会有', score: 5 },
          { text: '完全没有', score: 0 },
          { text: '没注意过', score: 2 }
        ]
      },
      {
        id: 2,
        text: '如果你去相亲，第一眼最看重对方什么？',
        options: [
          { text: '颜值身材', score: 5 },
          { text: '谈吐气质', score: 10 },
          { text: '经济实力', score: 2 },
          { text: '感觉', score: 8 }
        ]
      },
      {
        id: 3,
        text: '异性朋友遇到麻烦找你帮忙，你会：',
        options: [
          { text: '义不容辞，立马去', score: 10 },
          { text: '看关系远近', score: 5 },
          { text: '推脱有事', score: 0 },
          { text: '帮是可以，得请吃饭', score: 2 }
        ]
      },
      {
        id: 4,
        text: '你觉得自己最吸引人的地方是：',
        options: [
          { text: '外表/衣品', score: 8 },
          { text: '性格/幽默感', score: 10 },
          { text: '才华/能力', score: 5 },
          { text: '不知道', score: 0 }
        ]
      },
      {
        id: 5,
        text: '经常收到异性的礼物或表白吗？',
        options: [
          { text: '家常便饭，很苦恼', score: 10 },
          { text: '从小到大有几个', score: 5 },
          { text: '几乎没有', score: 0 },
          { text: '只收到过好人卡', score: 2 }
        ]
      }
    ],
    results: [
      createResult(0, 15, '异性绝缘体', '你可能太宅、太内向，或者太像哥们/姐们了。试着展现你柔软或独特的一面，桃花自然会来。', 'snowflake', 'bg-blue-300'),
      createResult(16, 35, '潜力股', '你有独特的魅力，只需等待那个懂你的人出现。你的异性缘不错，属于细水长流型。', 'star', 'bg-yellow-400'),
      createResult(36, 50, '万人迷/海王', '你就是行走的荷尔蒙！无论走到哪里都是焦点，异性缘爆棚。但要注意烂桃花哦。', 'heart', 'bg-pink-500')
    ]
  },
  {
    id: 'mental-cleanliness',
    title: '测你的精神洁癖',
    description: '对于感情和道德，你的容忍底线在哪里？',
    iconName: 'Droplet',
    colorFrom: 'from-sky-300',
    colorTo: 'to-sky-500',
    totalQuestions: 5,
    questions: [
      {
        id: 1,
        text: '如果伴侣保留着前任的照片，你会：',
        options: [
          { text: '完全无法接受，必须删', score: 10 },
          { text: '心里不舒服，但忍了', score: 5 },
          { text: '无所谓，谁没过去', score: 0 },
          { text: '我也留着，公平', score: 2 }
        ]
      },
      {
        id: 2,
        text: '看到别人穿脏脏的鞋子，你会：',
        options: [
          { text: '很难受，不想靠近', score: 8 },
          { text: '有点介意', score: 5 },
          { text: '完全没注意', score: 0 },
          { text: '觉得很有个性', score: 2 }
        ]
      },
      {
        id: 3,
        text: '对于“善意的谎言”，你的态度是：',
        options: [
          { text: '谎言就是谎言，不可接受', score: 10 },
          { text: '看情况，原则问题不行', score: 5 },
          { text: '可以理解', score: 0 },
          { text: '无所谓', score: 0 }
        ]
      },
      {
        id: 4,
        text: '朋友因为利益出卖了别人（不是你），你会：',
        options: [
          { text: '立刻绝交，三观不合', score: 10 },
          { text: '疏远他', score: 8 },
          { text: '只要没害我就行', score: 2 },
          { text: '理解人为财死', score: 0 }
        ]
      },
      {
        id: 5,
        text: '你的床，别人没洗澡能坐吗？',
        options: [
          { text: '绝对不行！杀了我不行', score: 10 },
          { text: '最好不要，换睡衣可以', score: 5 },
          { text: '随便坐', score: 0 },
          { text: '我有时候也不洗澡睡', score: 0 }
        ]
      }
    ],
    results: [
      createResult(0, 15, '随性自由人', '你活得很通透，包容性极强。在你眼里，世界本就是混沌的，只要不触犯底线，一切皆可接受。', 'wind', 'bg-gray-400'),
      createResult(16, 35, '原则坚守者', '你有明确的底线和原则，虽然不至于吹毛求疵，但对于触犯你原则的人和事，你会坚定地划清界限。', 'shield', 'bg-blue-500'),
      createResult(36, 50, '重度精神洁癖', '你的眼里揉不得沙子。对于道德瑕疵、背叛或不完美的事物零容忍。你活得高洁，但也容易感到孤独。', 'diamond', 'bg-white border-2 border-sky-500 text-sky-600')
    ]
  },
  {
    id: 'sixth-sense',
    title: '测你的第六感',
    description: '你的直觉准吗？测测你是否拥有超自然的感知力。',
    iconName: 'Moon',
    colorFrom: 'from-violet-500',
    colorTo: 'to-fuchsia-600',
    totalQuestions: 5,
    questions: [
      {
        id: 1,
        text: '电话响之前，你经常预感到是谁打来的吗？',
        options: [
          { text: '经常，准得可怕', score: 10 },
          { text: '偶尔有感觉', score: 5 },
          { text: '从来没有', score: 0 },
          { text: '看时间段能猜到', score: 2 }
        ]
      },
      {
        id: 2,
        text: '去到一个陌生地方，会有莫名的熟悉感（既视感）吗？',
        options: [
          { text: '经常有，感觉来过', score: 10 },
          { text: '偶尔会有', score: 5 },
          { text: '没有', score: 0 },
          { text: '那是梦里见过', score: 8 }
        ]
      },
      {
        id: 3,
        text: '第一次见某人就觉得不喜欢，后来证明他是坏人：',
        options: [
          { text: '这种事发生过很多次', score: 10 },
          { text: '有过一两次', score: 5 },
          { text: '我看人一般不准', score: 0 },
          { text: '我不以貌取人', score: 2 }
        ]
      },
      {
        id: 4,
        text: '做梦梦到的事情，在现实中发生了：',
        options: [
          { text: '有过预知梦', score: 10 },
          { text: '巧合吧', score: 5 },
          { text: '梦醒了就忘了', score: 0 },
          { text: '没有过', score: 0 }
        ]
      },
      {
        id: 5,
        text: '玩猜拳或抽奖时，你的运气：',
        options: [
          { text: '总是赢/中奖', score: 10 },
          { text: '时好时坏', score: 5 },
          { text: '非酋本酋', score: 0 },
          { text: '一般般', score: 2 }
        ]
      }
    ],
    results: [
      createResult(0, 15, '迟钝的麻瓜', '你相信科学和逻辑，对于直觉这种玄学不太感冒。你的生活脚踏实地，不会被虚无缥缈的感觉干扰。', 'book', 'bg-slate-400'),
      createResult(16, 35, '偶尔灵光的凡人', '你的直觉在某些时刻会突然闪现，给你指引。虽然不是百发百中，但在关键时刻往往能帮你避坑。', 'star', 'bg-violet-400'),
      createResult(36, 50, '大预言家', '你的第六感强到可怕！你仿佛拥有“天眼”，能洞察人心和未来。请相信你的直觉，它是你最强的武器。', 'eye', 'bg-purple-600 text-white')
    ]
  },
  {
    id: 'magic-aura',
    title: '测你的魔法系别',
    description: '如果你进入魔法世界，你会觉醒什么属性的魔法？',
    iconName: 'Zap',
    colorFrom: 'from-indigo-500',
    colorTo: 'to-purple-800',
    totalQuestions: 5,
    questions: [
      {
        id: 1,
        text: '你最喜欢的自然元素是：',
        options: [
          { text: '燃烧的火焰', score: 10 },
          { text: '流动的水流', score: 5 },
          { text: '坚固的岩石', score: 2 },
          { text: '自由的微风', score: 8 }
        ]
      },
      {
        id: 2,
        text: '如果遇到敌人，你会怎么攻击？',
        options: [
          { text: '正面硬刚，火球轰炸', score: 10 },
          { text: '设置陷阱，智取', score: 8 },
          { text: '治疗队友，辅助为主', score: 5 },
          { text: '筑起防御墙', score: 2 }
        ]
      },
      {
        id: 3,
        text: '你希望拥有的宠物是：',
        options: [
          { text: '喷火龙', score: 10 },
          { text: '独角兽', score: 5 },
          { text: '狮鹫', score: 8 },
          { text: '玄武', score: 2 }
        ]
      },
      {
        id: 4,
        text: '你的性格关键词是：',
        options: [
          { text: '热情、冲动', score: 10 },
          { text: '温柔、包容', score: 5 },
          { text: '自由、多变', score: 8 },
          { text: '稳重、可靠', score: 2 }
        ]
      },
      {
        id: 5,
        text: '你最想用魔法改变什么？',
        options: [
          { text: '毁灭讨厌的一切', score: 10 },
          { text: '治愈世间的伤痛', score: 5 },
          { text: '飞向天空探索未知', score: 8 },
          { text: '守护重要的人', score: 2 }
        ]
      }
    ],
    results: [
      createResult(0, 15, '大地守护者 (土系)', '你拥有大地般厚重的力量，性格沉稳坚毅。你是团队中最坚实的后盾，守护着大家的安危。', 'mountain', 'bg-stone-600 text-white'),
      createResult(16, 30, '治愈水精灵 (水系)', '你拥有水的温柔与包容。你的魔法充满生机与治愈力，能抚平一切伤痛，是大家心中的白月光。', 'droplet', 'bg-blue-400'),
      createResult(31, 40, '风之追逐者 (风系)', '你向往自由，像风一样捉摸不透。你的魔法灵动多变，追求速度与技巧，没有人能束缚你。', 'wind', 'bg-sky-400'),
      createResult(41, 50, '烈焰主宰 (火系)', '你拥有火焰般爆裂的能量！性格热情奔放，充满破坏力与创造力。你是战场上的绝对王者。', 'flame', 'bg-red-600')
    ]
  }
];
