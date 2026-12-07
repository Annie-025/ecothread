/* ============================================================
   绿迹 · EcoThread — 预置模拟数据库
   数据来源：项目组 19 份深度访谈 + 300 份定量问卷
   （品牌与商品均为脱敏虚构原型）
   ============================================================ */

const PREFERENCE_PROFILES = {
  C1: {
    id: 'C1',
    code: 'C1',
    name: '社媒高接触高溢价型',
    share: '24.7%',
    short: '社媒高接触型',
    desc: '高频接触小红书/抖音 ESG 内容，对绿色溢价接受度最高，最怕被"漂绿"。',
    weights: { evidence: 40, social: 40, price: 10, durability: 10 },
    tone: 'evidence'
  },
  C2: {
    id: 'C2',
    code: 'C2',
    name: '高认知中等溢价型',
    share: '36.3%',
    short: '高认知中等溢价',
    desc: '了解 ESG 概念、重视可核查证据，但只在 5%–20% 溢价区间内愿意买单。',
    weights: { evidence: 35, social: 15, price: 35, durability: 15 },
    tone: 'balanced'
  },
  C3: {
    id: 'C3',
    code: 'C3',
    name: '高购买意愿稳健型',
    share: '25.0%',
    short: '稳健购买型',
    desc: '购买意愿稳定、看重耐穿与售后维修，不追热点也不排斥溢价。',
    weights: { evidence: 20, social: 10, price: 30, durability: 40 },
    tone: 'durability'
  },
  C4: {
    id: 'C4',
    code: 'C4',
    name: '低 ESG 低溢价保守型',
    share: '14.0%',
    short: '价格保守型',
    desc: 'ESG 排在第 4–5 位，仅在"同价"时才愿意切换到环保款，对加价极度敏感。',
    weights: { evidence: 10, social: 5, price: 55, durability: 30 },
    tone: 'price'
  }
};

const SOCIAL_SENTIMENT_BASELINE = { pos: 46, neutral: 31, neg: 23 };

const COMPETITOR_SETS = {
  tee: [
    { id: 'SKU_01', price: 218, isCurrent: true },
    { id: 'CMP_TEE_BASE', brand: '尚简', name: '纯棉基础圆领 T 恤（250g）', price: 199, cert: 'none', durability: 78, rating: 4.5, reviews: 2317, esg: null, tag: '同类普通款' },
    { id: 'CMP_TEE_ECO', brand: '青棂', name: '有机棉宽松 T 恤（240g）', price: 205, cert: 'sku', durability: 84, rating: 4.6, reviews: 908, esg: { total: 79, E: 82, S: 74, G: 81 }, certName: 'GOTS 认证 · 编号可查', tag: '高 ESG 表现款' }
  ],
  jacket: [
    { id: 'SKU_02', price: 439, isCurrent: true },
    { id: 'CMP_JKT_BASE', brand: '途客', name: '涤纶防风夹克', price: 399, cert: 'none', durability: 80, rating: 4.4, reviews: 5621, esg: null, tag: '同类普通款' },
    { id: 'CMP_JKT_ECO', brand: '岚野', name: '再生尼龙轻量冲锋衣', price: 469, cert: 'sku', durability: 88, rating: 4.7, reviews: 1442, esg: { total: 84, E: 88, S: 80, G: 84 }, certName: 'GRS + bluesign® 双认证', tag: '高 ESG 表现款' }
  ],
  hoodie: [
    { id: 'SKU_03', price: 239, isCurrent: true },
    { id: 'CMP_HOD_BASE', brand: '尚简', name: '棉涤混纺印花卫衣', price: 199, cert: 'none', durability: 74, rating: 4.3, reviews: 8873, esg: null, tag: '同类普通款' },
    { id: 'CMP_HOD_ECO', brand: '青棂', name: '有机棉重磅卫衣（380g）', price: 228, cert: 'sku', durability: 89, rating: 4.6, reviews: 1206, esg: { total: 81, E: 85, S: 76, G: 82 }, certName: 'GOTS 认证 · 编号可查', tag: '高 ESG 表现款' }
  ],
  pants: [
    { id: 'SKU_04', price: 189, isCurrent: true },
    { id: 'CMP_PNT_BASE', brand: '尚简', name: '纯棉直筒休闲裤', price: 189, cert: 'none', durability: 76, rating: 4.2, reviews: 3105, esg: null, tag: '同类普通款' },
    { id: 'CMP_PNT_ECO', brand: '青棂', name: '有机棉九分直筒裤', price: 208, cert: 'sku', durability: 82, rating: 4.5, reviews: 742, esg: { total: 78, E: 83, S: 72, G: 79 }, certName: 'GOTS 认证 · 编号可查', tag: '高 ESG 表现款' }
  ]
};

const PRODUCTS = [
  {
    /* ---------------- SKU_01 森序 ---------------- */
    id: 'SKU_01',
    brand: '森序',
    brandEn: 'SenXu',
    archetype: '高披露 + 单品认证标杆',
    name: '100% 有机长绒棉 重磅基础白 T 恤',
    spec: '260g 重磅 · 落肩宽松版型 · 男女同款',
    params: [
      ['面料成分', '100% 有机长绒棉'],
      ['克重', '260 g/m²'],
      ['版型', '落肩宽松'],
      ['产地', '江苏南通']
    ],
    price: 218,
    compareTag: '同类普通款 ¥199',
    basePrice: 199,
    skuBasePrice: 200,
    benchmark: '衣橱基础款',
    esg: { total: 86, grade: 'A', E: 93, S: 74, G: 88 },
    material: ['有机棉', '可追溯', '无荧光剂'],
    certLevel: 'sku',
    certLevelLabel: '单品级适用',
    certHeadline: '吊牌含 GOTS 认证编号（023-1147），可验证到本批次',
    durability: 92,
    rating: 4.8,
    reviews: 3826,
    repairSupport: '免费修补（终身）',
    image: 'assets/sku-01-tee.jpg',
    evidence: [
      {
        id: 'EV1',
        claim: '本款 T 恤通过 GOTS 全球有机纺织品标准认证',
        level: 'sku',
        levelLabel: '单品级适用',
        source: 'GOTS 公共数据库 · 证书编号 023-1147',
        page: '证书页 · 有效期至 2027-03',
        year: '2026',
        verifier: 'Control Union（CU 812204）',
        scope: '覆盖本单品的纺纱→织造→成衣全流程',
        excerpt: '「Certified entity: SenXu Basics Knitting Co., Ltd. — Product category: T-shirts, 100% organic cotton. Certificate No. 023-1147, valid until 2027-03-31.」'
      },
      {
        id: 'EV2',
        claim: '单件碳足迹 4.2 kg CO₂e，低于同类均值 7.1 kg',
        level: 'sku',
        levelLabel: '单品级适用',
        source: '《森序 2024 年度 ESG 报告》',
        page: 'P.38 · 表 3-2「基础 T 恤产品碳足迹」',
        year: '2024',
        verifier: 'SGS 独立鉴证',
        scope: '本款 SKU 从摇篮到大门的范围一至范围三',
        excerpt: '「本款 260g 有机棉 T 恤单位产品碳足迹核算结果为 4.2 kg CO₂e/件，较 2022 年基准下降 31%，已由 SGS 依 ISO 14067 出具独立鉴证意见（编号 SGS-CN-24-0871）。」'
      },
      {
        id: 'EV3',
        claim: '供应链一级工厂通过 SA8000 社会责任审核',
        level: 'sku',
        levelLabel: '单品级适用',
        source: '《森序 2024 年度 ESG 报告》',
        page: 'P.52 · 附录 A「一级供应商清单」',
        year: '2024',
        verifier: 'Intertek',
        scope: '本款代工厂（南通二厂）在列',
        excerpt: '「南通第二成衣厂（代工 SKU：SX-TEE-26X 系列）于 2024-08 通过 SA8000:2014 复审，工时与加班合规率 100%，未发现重大不符项。」'
      }
    ],
    disputes: [],
    posts: [
      { platform: '小红书', title: '森序这件白 T 我回购第 4 件了，领口真的不塌', excerpt: '洗了快两年，领口还是硬挺的，260g 洗完不发黄。吊牌上真的印了 GOTS 编号，我照着去查了确实能查到。', heat: 12400, credibility: 'high', sentiment: 'pos', author: '@棉麻日常', date: '2026-11-18', tag: '长测实测' },
      { platform: '小红书', title: '把 5 件 200 元档白 T 送去测克重，森序最实在', excerpt: '实测 262g，标 260g 基本没虚标；另一件标 250g 实测 231g。版型偏宽松，个子小的要注意尺码。', heat: 8760, credibility: 'high', sentiment: 'pos', author: '@面料显微镜', date: '2026-10-30', tag: '第三方实测' },
      { platform: '抖音', title: '218 买件白 T 值吗？我拆了吊牌给你看', excerpt: '说实话基础款 218 不算便宜，但它这个棉花手感确实软，而且认证书编号能在官网查到，不是随便印的。', heat: 15600, credibility: 'mid', sentiment: 'neutral', author: '@穿搭老张', date: '2026-11-02', tag: '开箱测评' },
      { platform: '小红书', title: '唯一缺点：白色有点透，需要内搭', excerpt: '260g 已经不算薄了，但白色在强光下还是能看出轮廓，介意的话选燕麦色。', heat: 3200, credibility: 'high', sentiment: 'neutral', author: '@小个子衣橱', date: '2026-09-21', tag: '避雷细节' }
    ],
    sentiment: { pos: 71, neutral: 24, neg: 5 },
    community: 12
  },

  {
    /* ---------------- SKU_02 安跃 ---------------- */
    id: 'SKU_02',
    brand: '安跃运动',
    brandEn: 'AnYue',
    archetype: '披露完善的头部国牌',
    name: '再生聚酯纤维 防风户外夹克',
    spec: '65% 消费后再生涤纶 · 三层复合防风 · 可收纳帽',
    params: [
      ['面料成分', '65% 再生涤纶 / 35% 涤纶'],
      ['克重', '168 g/m²'],
      ['功能', '防风 5 级 · 防泼水'],
      ['产地', '福建晋江']
    ],
    price: 439,
    compareTag: '同类普通款 ¥399',
    basePrice: 399,
    skuBasePrice: 400,
    benchmark: '户外通勤外套',
    esg: { total: 81, grade: 'A-', E: 91, S: 68, G: 79 },
    material: ['再生涤纶', '无氟防泼水', '可回收'],
    certLevel: 'sku',
    certLevelLabel: '单品级适用',
    certHeadline: 'GRS 认证覆盖本款面料（含 65% 消费后再生涤纶，TC 交易证书可查）',
    durability: 88,
    rating: 4.7,
    reviews: 5124,
    repairSupport: '线下门店免费检修',
    image: 'assets/sku-02-jacket.jpg',
    evidence: [
      {
        id: 'EV1',
        claim: '本款面料含 65% 消费后再生涤纶，通过 GRS 认证',
        level: 'sku',
        levelLabel: '单品级适用',
        source: 'Textile Exchange GRS 认证 + 交易证书（TC）',
        page: 'TC 编号 AY-GRS-2026-0413',
        year: '2026',
        verifier: 'CU 世优认证',
        scope: '覆盖本款批次面料，从回收瓶片到成品布',
        excerpt: '「Scope Certificate CU-1049281-GRS；Transaction Certificate AY-GRS-2026-0413 verifies 65% post-consumer recycled polyester content for fabric lot AY-JK-2603.」'
      },
      {
        id: 'EV2',
        claim: '范围三排放强度同比下降 18.4%，客诉闭环率 100%',
        level: 'brand',
        levelLabel: '仅品牌/集团级承诺',
        source: '《安跃运动 2024 年度 ESG 报告》',
        page: 'P.51 · 第四章「范围三与客户体验」',
        year: '2024',
        verifier: '普华永道（有限保证）',
        scope: '集团整体数据，未单独拆分至本款',
        excerpt: '「2024 年集团范围三温室气体排放强度同比下降 18.4%；全年客户投诉闭环率 100%，平均闭环时长 2.3 个工作日。」'
      },
      {
        id: 'EV3',
        claim: '禁用全氟化合物（PFCs），采用无氟防泼水工艺',
        level: 'sku',
        levelLabel: '单品级适用',
        source: '《安跃运动 2024 年度 ESG 报告》',
        page: 'P.33 · 化学品管理',
        year: '2024',
        verifier: 'Intertek（ZDHC MRSL Level 3）',
        scope: '本款所用面料工厂在列',
        excerpt: '「集团全部户外面料工厂完成 ZDHC MRSL Level 3 清零，禁用 PFCs，晋江工厂为本款夹克面料供应商之一。」'
      }
    ],
    disputes: [
      {
        id: 'D1',
        title: '「包装减塑进度慢」引发讨论',
        firstSeen: '2025-07',
        platform: '抖音 / 小红书',
        summary: '多位消费者晒出双层塑料包装，质疑品牌「减塑」承诺与实物不符，话题阅读量约 320 万。',
        status: 'rectified',
        statusLabel: '已公开整改并附第三方复检',
        timeline: [
          { date: '2025-07-14', text: '抖音用户 @环保不将就 发布开箱视频，质疑双层塑料包装。' },
          { date: '2025-08-02', text: '品牌官方账号回应：承认包装进度滞后，承诺 6 个月内替换。' },
          { date: '2025-10-20', text: '发布《包装减塑进展说明》，披露替换率 78%。' },
          { date: '2026-03-11', text: '第三方机构 SGS 出具包装材料复检报告，塑料用量下降 61%。' }
        ]
      }
    ],
    posts: [
      { platform: '抖音', title: '实测安跃这件夹克 8 级风下扛不扛得住', excerpt: '在青岛海边站了半小时，里面穿了件卫衣完全不透风，防水是 DWR 涂层那种，不是雨衣级别但通勤够用。', heat: 28400, credibility: 'high', sentiment: 'pos', author: '@户外老李', date: '2026-11-09', tag: '极端环境实测' },
      { platform: '小红书', title: '衣服里那张 TC 证书我是真的去官网查了', excerpt: '第一次见到品牌把 GRS 交易证书编号缝在水洗标旁边的，查了确实对应这批面料，65% 再生含量没吹。', heat: 6800, credibility: 'high', sentiment: 'pos', author: '@认证考据党', date: '2026-10-12', tag: '证书核查' },
      { platform: '抖音', title: '包装减塑这事后来怎么样了？跟到 2026 年了', excerpt: '去年骂得挺凶，今年确实换成纸质了，还发了 SGS 的报告，算是个正面案例。', heat: 9200, credibility: 'high', sentiment: 'neutral', author: '@消费观察局', date: '2026-04-02', tag: '事件追踪' },
      { platform: '小红书', title: '袖子偏长，女生慎入', excerpt: '数据写着男女同款，但袖长明显按男款做的，我 160 穿要卷两下。', heat: 4100, credibility: 'mid', sentiment: 'neg', author: '@小个子衣橱', date: '2026-08-19', tag: '版型避雷' }
    ],
    sentiment: { pos: 58, neutral: 29, neg: 13 },
    community: 27
  },

  {
    /* ---------------- SKU_03 快潮 ---------------- */
    id: 'SKU_03',
    brand: '快潮',
    brandEn: 'FastTrend',
    archetype: '存在漂绿争议的快时尚品牌',
    name: '“Earth Love” 环保系列 印花卫衣',
    spec: '棉涤混纺 · 落肩版型 · 环保主题印花',
    params: [
      ['面料成分', '棉 / 涤混纺（比例未标注）'],
      ['克重', '320 g/m²'],
      ['版型', '落肩宽松'],
      ['产地', '未标注']
    ],
    price: 239,
    compareTag: '同类普通款 ¥199',
    basePrice: 199,
    skuBasePrice: 200,
    benchmark: '日常卫衣',
    esg: { total: 50, grade: 'C', E: 43, S: 40, G: 73 },
    material: ['成分未标注', '无认证'],
    certLevel: 'brand',
    certLevelLabel: '仅品牌级承诺',
    certHeadline: '吊牌仅有“绿色地球”图形标语，无编号、无第三方认证',
    durability: 68,
    rating: 4.1,
    reviews: 9412,
    repairSupport: '7 天无理由，无维修服务',
    image: 'assets/sku-03-hoodie.jpg',
    evidence: [
      {
        id: 'EV1',
        claim: '“Earth Love 系列使用环保再生材料”',
        level: 'brand',
        levelLabel: '仅品牌级承诺',
        source: '品牌官网「可持续」专题页',
        page: '无页码 · 宣传页',
        year: '2026',
        verifier: '无（品牌自述）',
        scope: '未披露该系列实际再生材料占比',
        excerpt: '「Earth Love 系列选用更环保的材料，与地球一起变好。」— 该表述未附带材料占比、认证编号或第三方验证。'
      },
      {
        id: 'EV2',
        claim: '“旧衣回收计划已累计回收 120 吨衣物”',
        level: 'brand',
        levelLabel: '仅品牌/集团级承诺',
        source: '品牌公众号推文',
        page: '推文《让旧衣有个好去处》',
        year: '2025',
        verifier: '无（品牌自述）',
        scope: '未披露回收后流向与再利用方式',
        excerpt: '「截至目前，我们的旧衣回收箱已累计回收超过 120 吨衣物。」— 未说明下游合作方、分拣结果与最终去向。'
      },
      {
        id: 'EV3',
        claim: '未发布独立 ESG 报告',
        level: 'none',
        levelLabel: '无有效披露',
        source: '核查结论（GRI 数据库 + 官网检索）',
        page: '—',
        year: '2026',
        verifier: '无',
        scope: '不适用',
        excerpt: '截至 2026-11，未在 GRI 可持续发展披露数据库、官网投资者关系页检索到独立 ESG/可持续报告，亦无第三方鉴证记录。'
      }
    ],
    disputes: [
      {
        id: 'D1',
        title: '旧衣回收箱流向不明，被质疑「借环保名义涨价」',
        firstSeen: '2026-05',
        platform: '小红书（主发酵）/ 抖音',
        summary: '多篇高赞笔记指出门店回收箱衣物被混装运往批发市场，Earth Love 系列相较同版型普通款涨价 20%，但无任何可查认证。',
        status: 'ignored',
        statusLabel: '冷处理未回应',
        timeline: [
          { date: '2026-05-08', text: '小红书笔记《我把 Apple AirTag 缝进了旧衣》获 4.2 万赞，跟踪到衣物进入批发集散地。' },
          { date: '2026-05-15', text: '话题 #快潮旧衣去哪了 登上小红书热点第 12 位。' },
          { date: '2026-06-02', text: '客服统一回复「已记录并反馈相关部门」，未给出实质说明。' },
          { date: '2026-11-20', text: '截至今日，品牌未发布任何整改说明或第三方核查报告。' }
        ]
      },
      {
        id: 'D2',
        title: '「Earth Love」系列涨价 20% 但材料未变更',
        firstSeen: '2026-08',
        platform: '抖音',
        summary: '对比拆解得同版型普通卫衣与 Earth Love 卫衣面料成分一致，价差 40 元，仅印花图案不同。',
        status: 'partial',
        statusLabel: '品牌已回应但缺数据支撑',
        timeline: [
          { date: '2026-08-19', text: '测评号发布成分对比视频，播放 96 万。' },
          { date: '2026-08-26', text: '品牌回应称「系列溢价用于支持回收项目」，但未披露资金规模与流向。' }
        ]
      }
    ],
    posts: [
      { platform: '小红书', title: '避雷｜快潮 Earth Love 卫衣，别为一句标语多花 40 块', excerpt: '把去年买的普通款和这件放一起看成分标，一模一样。就换了个绿色地球印花，卖贵 40。所谓环保材料占比，官网一个字都没写。', heat: 46200, credibility: 'high', sentiment: 'neg', author: '@不买账研究所', date: '2026-09-03', tag: '漂绿质疑' },
      { platform: '小红书', title: '我把 AirTag 缝进旧衣，跟了它 3 天', excerpt: '门店投进回收箱，第三天出现在城郊批发市场，被按斤称走。打客服电话问，只说「会反馈」。', heat: 62800, credibility: 'high', sentiment: 'neg', author: '@追踪者阿May', date: '2026-05-08', tag: '实地调查' },
      { platform: '抖音', title: '快潮这件卫衣，抛开环保不说，面料也就那样', excerpt: '320g 听着厚，其实含涤不少，洗三次起球。版型倒是可以，学生党图便宜还行。', heat: 19800, credibility: 'mid', sentiment: 'neg', author: '@面料显微镜', date: '2026-10-15', tag: '质量测评' },
      { platform: '抖音', title: '图案确实好看，但我不会再为「环保」两个字买单', excerpt: '设计是在线的，就是宣传有点糊弄人。希望品牌能拿出点真东西。', heat: 7300, credibility: 'mid', sentiment: 'neutral', author: '@穿搭老张', date: '2026-11-01', tag: '态度表达' }
    ],
    sentiment: { pos: 18, neutral: 27, neg: 55 },
    community: 9
  },

  {
    /* ---------------- SKU_04 素衣坊 ---------------- */
    id: 'SKU_04',
    brand: '素衣坊',
    brandEn: 'SuYi',
    archetype: '低披露的传统中小品牌',
    name: '经典纯棉 直筒休闲裤',
    spec: '全棉斜纹 · 中腰直筒 · 无弹力',
    params: [
      ['面料成分', '100% 棉'],
      ['克重', '285 g/m²'],
      ['版型', '中腰直筒'],
      ['产地', '浙江湖州']
    ],
    price: 189,
    compareTag: '同类普通款 ¥189',
    basePrice: 189,
    skuBasePrice: 200,
    benchmark: '通勤休闲裤',
    esg: { total: 31, grade: 'D', E: 24, S: 44, G: 27 },
    material: ['纯棉', '无环保认证'],
    certLevel: 'none',
    certLevelLabel: '无有效披露',
    certHeadline: '未发布独立 ESG 报告，仅年报中简述合规经营',
    durability: 81,
    rating: 4.4,
    reviews: 2754,
    repairSupport: '30 天质保换新',
    image: 'assets/sku-04-pants.jpg',
    evidence: [
      {
        id: 'EV1',
        claim: '水洗标成分标注清晰（100% 棉），执行国家纺织品基本安全标准',
        level: 'sku',
        levelLabel: '单品级适用',
        source: '商品水洗标 + GB 18401 执行标准',
        page: '水洗标 · 第 3 行',
        year: '2026',
        verifier: '无第三方环保认证',
        scope: '仅覆盖基础安全与成分标注',
        excerpt: '「100% 棉｜GB 18401-2010 B 类｜Made in China」— 满足基础合规，但不涉及环保材料或劳工认证。'
      },
      {
        id: 'EV2',
        claim: '公司年报简述「依法合规经营，重视员工权益」',
        level: 'brand',
        levelLabel: '仅品牌/集团级承诺',
        source: '《素衣坊 2025 年度报告》',
        page: 'P.9 · 公司治理',
        year: '2025',
        verifier: '无',
        scope: '无量化指标',
        excerpt: '「公司严格遵守劳动法律法规，持续改善员工工作环境，积极履行社会责任。」'
      },
      {
        id: 'EV3',
        claim: '未发布独立 ESG 报告 / 无第三方鉴证',
        level: 'none',
        levelLabel: '无有效披露',
        source: '核查结论',
        page: '—',
        year: '2026',
        verifier: '无',
        scope: '不适用',
        excerpt: '未检索到独立 ESG 报告、碳足迹核算或供应链审核文件。'
      }
    ],
    disputes: [],
    posts: [
      { platform: '小红书', title: '189 的直筒裤版型太正了，通勤百搭', excerpt: '腰臀比例做得好，不显腿粗，面料没有弹力但垂感可以。就是冬天需要配厚一点的打底。', heat: 11200, credibility: 'high', sentiment: 'pos', author: '@通勤小张', date: '2026-10-21', tag: '版型推荐' },
      { platform: '抖音', title: '这条裤子的拉链一般，其他还行', excerpt: '穿了两月拉链有点卡，客服给换了。这个价位也不能要求太多。', heat: 4600, credibility: 'mid', sentiment: 'neutral', author: '@实测派', date: '2026-09-14', tag: '细节缺陷' },
      { platform: '小红书', title: '洗了三次没变形，全棉还是实在', excerpt: '没什么花哨宣传，就是老老实实一条棉裤，这个价位我觉得值。', heat: 3800, credibility: 'high', sentiment: 'pos', author: '@棉麻日常', date: '2026-08-30', tag: '耐穿长测' }
    ],
    sentiment: { pos: 49, neutral: 46, neg: 5 },
    community: 4
  }
];

/* 品牌级总览（用于顶部品牌检索条） */
const BRAND_META = {
  '森序': { products: 1, note: '2024 年报告已发布 · SGS 鉴证' },
  '安跃运动': { products: 1, note: '2024 年报告已发布 · PwC 有限保证' },
  '快潮': { products: 1, note: '无独立 ESG 报告 · 2 起未结争议' },
  '素衣坊': { products: 1, note: '无独立 ESG 报告 · 低披露' }
};
