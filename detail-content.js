const DETAILS = {

liminal: `
<h2>Liminal — 荣格投射式塔罗自我观察应用</h2>
<p class="d-sub">独立 AI 原生心理反思 Web 产品 · 独立负责产品机制定义、心理学知识库审计、16 轮 Prompt 迭代与冷启动上线</p>
<div class="d-meta"><span>AI 产品设计</span><span>塔罗 × 荣格心理学</span><span>Question-Blind 架构</span><span>Prompt Lock 迭代</span><span>3D 交互</span><span>中英双语 · 已上线</span></div>
<p style="margin:12px 0;padding:12px 16px;background:var(--tag-bg);border-radius:8px;font-size:14px">🌐 在线体验：<a href="https://liminal-chi-six.vercel.app" target="_blank" style="color:var(--accent);font-weight:600">liminal-chi-six.vercel.app</a><br><span style="font-size:12px;color:var(--muted)">免费免注册即可完成完整双阶段阅读 · 首页「精选案例」支持 30 秒速览 3 组真实匿名完整解读（含中/英文案例）</span></p>
<img class="d-img" src="screenshots/liminal-cover.jpg" alt="Liminal 3D 首页：先看见你如何观看" style="max-width:560px;width:100%;display:block;margin:14px auto;border-radius:10px">

<div class="d-toc"><div class="toc-title">Índice / 目录</div>
<a href="#" onclick="document.getElementById('lim-why').scrollIntoView()">1. 痛点与产品洞察</a>
<a href="#" onclick="document.getElementById('lim-compare').scrollIntoView()">2. 范式对比</a>
<a href="#" onclick="document.getElementById('lim-arch').scrollIntoView()">3. 核心机制：Question-Blind 双阶段投射架构</a>
<a href="#" onclick="document.getElementById('lim-case').scrollIntoView()">4. 真实解读完整样本（案例 02 · 逆位星牌）</a>
<a href="#" onclick="document.getElementById('lim-eval').scrollIntoView()">5. 心理学知识库底座与 16 轮 Prompt Lock 迭代</a>
<a href="#" onclick="document.getElementById('lim-data').scrollIntoView()">6. 3D 体验与上线首日反馈数据</a></div>

<div class="d-section" id="lim-why">
  <h3>1. 痛点与产品洞察</h3>
  <p>在研究 Consumer AI 与「AI Companion 从 Help Me 转向 See Me」的过程中，我发现市面上现有的自我探索与泛心理 AI 产品普遍卡在两个极端：</p>
  <ul>
    <li><b>传统与 AI 塔罗产品在「读牌」而非「读人」：</b>99% 的 AI 塔罗先让用户输入现实问题，再照本宣科套用牌意输出一段模棱两可的安慰——容易触发确认偏误，听完像情绪按摩，过两天仍困在原地。</li>
    <li><b>通用 AI 心理倾诉太容易滑向「普世建议」：</b>用户输入焦虑或内耗时，大模型本能输出“深呼吸、接纳不确定性、拆分待办”等正确但隔靴搔痒的通用鸡汤，没有真正触及用户潜意识里的思维与情绪习惯（Pattern）。</li>
  </ul>
  <p><b>核心破局洞察：</b>借用荣格心理学中的<b>「投射（Projection）」</b>原理，把交互顺序彻底反过来——<b>在 AI 完全不知道你现实问题的前提下，先让你看一张牌并自由联想；你如何组织画面、放大了什么、忽略了什么，本身就是一面诚实的心理镜子。</b></p>
</div>

<div class="d-section" id="lim-compare">
  <h3>2. 范式对比</h3>
  <table style="width:100%;border-collapse:collapse;margin:0 0 16px"><tr style="border-bottom:1px solid var(--border)"><th style="text-align:left;padding:6px 8px;font-weight:600;font-size:13px;color:var(--muted)">维度</th><th style="text-align:left;padding:6px 8px;font-weight:600;font-size:13px;color:var(--muted)">传统 / AI 塔罗</th><th style="text-align:left;padding:6px 8px;font-weight:600;font-size:13px;color:var(--muted)">通用 AI 心理聊天</th><th style="text-align:left;padding:6px 8px;font-weight:600;font-size:13px;color:var(--muted)">Liminal</th></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-size:13px">交互顺序</td><td style="padding:6px 8px;font-size:13px">先问问题 → 牌意硬套</td><td style="padding:6px 8px;font-size:13px">直接倾诉 → 通用建议</td><td style="padding:6px 8px;font-size:13px;font-weight:600">先盲问看图 → 再揭示困惑</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-size:13px">AI 推理抓手</td><td style="padding:6px 8px;font-size:13px">牌意关键词拼接</td><td style="padding:6px 8px;font-size:13px">泛化共情 + 普世清单</td><td style="padding:6px 8px;font-size:13px;font-weight:600">用户实时投射模式 × 荣格/韦特双底座</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-size:13px">输出价值</td><td style="padding:6px 8px;font-size:13px">预测吉凶 / 短期安慰</td><td style="padding:6px 8px;font-size:13px">泛泛而谈的方法论</td><td style="padding:6px 8px;font-size:13px;font-weight:600">可验证的认知盲点 + 牌面生长出的具体松动动作</td></tr>
<tr style="border-bottom:1px solid var(--border);background:var(--tag-bg)"><td style="padding:6px 8px;font-size:13px">长期沉淀</td><td style="padding:6px 8px;font-size:13px">阅后即焚</td><td style="padding:6px 8px;font-size:13px">线性聊天记录</td><td style="padding:6px 8px;font-size:13px;font-weight:600">可交互、可改写、双语同步的 3D 引力成长星群</td></tr></table>
</div>

<div class="d-section" id="lim-arch">
  <h3>3. 核心机制：Question-Blind 双阶段投射架构</h3>
  <img class="d-img" src="screenshots/liminal-hero-act2.jpg" alt="Liminal 四阶段体验路径与 3D 塔罗旋转交互" style="max-width:660px;width:100%;display:block;margin:14px auto;border-radius:10px">
  <ul>
    <li><b>01 凭直觉盲抽（78 张韦特塔罗 · 正逆位）：</b>刻意隐藏问题输入框，打断“带着执念求标准答案”的旧习惯。</li>
    <li><b>02 Pass 1 · 无题自由联想（冻结上下文）：</b>用户描述画面里最先注意到的细节与情绪。Pass 1 在<b>完全不接触现实问题</b>的前提下，拆解用户的视觉线索组织方式，并与牌面传统结构并置，呈现“你如何观看”的客观镜照，并冻结 Pass 1 推理结果。</li>
    <li><b>03 Pass 2 · 双层塔罗整合破局：</b>用户此时才自由讲述现实困局（支持情感/事业/人际/内耗等开放式叙述，无需硬凑是非问句）。Pass 2 承接冻结的 Pass 1 观看模式，严格按「① 困境底层映射 → ② 传统塔罗宏观提示 + 牌面意象生长出的具体破局动作 → ③ 一句放进口袋带走的问题」输出，杜绝敷衍与空话。</li>
    <li><b>04 3D 引力成长星群（Growth Constellation）：</b>跨次阅读提炼出六大维度（目光落点 / 意义编织 / 情绪流动 / 抉择姿态 / 关系边界 / 内在平衡）的可改写星点；支持用户确认、标记“分情境”或放下，随复现频率向中心引力核聚拢，并支持全星群实时双语自动翻译。</li>
  </ul>
</div>

<div class="d-section" id="lim-case">
  <h3>4. 真实解读完整样本（案例 02 · 逆位星牌 × 同辈比较）</h3>
  <p style="font-size:13px;color:var(--muted)">以下为产品实测并收录进首页「精选案例」的完整原文（未做人工改写），核心洞察句已加粗标出：</p>

  <div style="background:var(--tag-bg);border-radius:8px;padding:14px 18px;margin:12px 0">
    <p style="font-size:12px;color:var(--muted);margin-bottom:4px;font-weight:600">用户盲抽自由联想（逆位《星星》 · 此时 AI 尚不知道用户的困惑）</p>
    <p style="margin-bottom:0">「我首先注意到一个倒着的裸体人物，在用两个杯子往下倒水，一注落进池塘，一注落到地上流走。头顶有一颗大的黄色星星和分散的白色星星。背景是绿色的，有树和鸟，水的流动很有活力，裸体人物让我想到创世纪，代表着新生。其次还有一种平衡——一部分水流进池塘相当于储存起来，另一部分散向大地流走，像是一种有舍有予。」</p>
  </div>

  <div style="border-left:3px solid var(--accent);padding:4px 0 4px 16px;margin:14px 0">
    <p style="font-size:12px;color:var(--accent);font-weight:600;margin-bottom:6px">Pass 1 完整输出 · 无题观看方式解析</p>
    <p>你从水流中读出了“活力”，又把裸体人物与创世纪相连，视其为“新生”。这两重印象随着你的目光聚拢，最终在水的分流处凝结成“平衡”和“有舍有予”——一部分水储存起来，另一部分流向四方。你没有把图像拆成孤立符号，而是用同一种生机感将它们连贯成一个活的整体。</p>
    <p>这种读法把注意力安放在给予与保留的并存上。新生不只是被滋养，也意味着将活力分出去，让一部分流走。你既没有停留在“有活力”的笼统感觉里，也没有把“有舍有予”当作口号，而是用两条水流的去向把它落成画面里看得见的往复。</p>
    <p style="margin-bottom:0">星牌本身的核心寓意是希望与更新，水流的分岔恰好呼应这种双重性：新生需要储存与分享同时发生，否则活力会停滞。只是<b>画面里那颗最大的星和夜空中七颗小星，也提醒更新的中心不只有流动的水，还有需要抬头才能遇见的定点——新生的画面，在你这里首先是一个关于分寸和流向的问题。</b></p>
  </div>

  <div style="background:var(--tag-bg);border-radius:8px;padding:14px 18px;margin:12px 0">
    <p style="font-size:12px;color:var(--muted);margin-bottom:4px;font-weight:600">用户随后揭示真实困惑</p>
    <p style="margin-bottom:0">「我想知道为什么我总是容易被身边人的成就（比如我的同学）影响情绪？」</p>
  </div>

  <div style="border-left:3px solid var(--accent);padding:4px 0 4px 16px;margin:14px 0">
    <p style="font-size:12px;color:var(--accent);font-weight:600;margin-bottom:6px">Pass 2 完整输出 · 观看模式 × 双层塔罗整合破局</p>
    <p>就像你在看星牌时先把水流读成“储存与散开”的对立，并立刻提炼出“有舍有予”的平衡，在听到同学成就的消息时，你也可能首先在脑中划出“他们有而我没有”的对立，只是这一次还没能把它转化为自己的平衡原则，于是卡在了情绪里。这种卡住不是因为你不懂平衡，而是那个瞬间你的注意力被外界成就抢占，来不及回到自己的“池塘”看看已经积蓄了什么。</p>
    <p>逆位星牌在这里呈现的宏观方向不是否定希望，而是指出：内在更新的能量暂时被外部参照截断了。<b>传统视角提醒你，你正在把价值锚点系在外界的标尺上，却暂时忘了自己头顶同样有独立于他人的星辰与成长节奏。逆位星牌不是说你失去了星星，而是你此刻只盯着别人的光亮。</b></p>
    <p>直接把星牌的分岔水流变成你的破局动作：拿出纸笔，左边写“同学成就让我感到的对立”，右边写“我的池塘里已有的滋养”；再从星牌的七颗小星里选出一颗，写下它代表的一个只属于你自己的小目标或小确幸。把情绪的水引流进两个容器——一个储存你已有的滋养，一个释放比较的焦虑——衡量标准就会从“距离”回到“滋养”。</p>
    <p style="margin-bottom:0;font-size:13px;color:var(--muted)"><b>✦ 随身带走的问题：</b>当你把目光从别人的水流收回来时，你自己的池塘里此刻已经蓄着哪一份不被比较动摇的滋养？</p>
  </div>

  <img class="d-img" src="screenshots/liminal-reading.jpg" alt="Liminal Pass 2 关键视角高亮呈现" style="max-width:660px;width:100%;display:block;margin:14px auto;border-radius:10px">
</div>

<div class="d-section" id="lim-eval">
  <h3>5. 心理学知识库底座与 16 轮 Prompt Lock 迭代</h3>
  <p>Liminal 的核心壁垒不在于“调用了大模型”，而在于<b>用专业心理学与象征学底座约束模型思考，并通过 16 轮人工 Bad Case 拆解把解读打磨到稳定产出“Aha Moment”</b>：</p>
  <ul>
    <li><b>双底座专业知识库审计（荣格分析心理学 × 韦特塔罗）：</b>
      <br>① <b>荣格心理学与塔罗心理学底座：</b>对 <b>IAAP（国际分析心理学会）</b>、<b>苏黎世荣格学院</b>及 <b>ARAS（象征研究档案库）</b>公开权威文献做逐项概念筛选，将「投射、补偿、扩充法、阴影、情结自主性」等机制转译为非临床、不贴人格标签、可追溯且允许用户证伪的观察框架（同时明确划定非诊疗、非预测边界）；
      <br>② <b>78 张韦特塔罗结构化知识库：</b>对照 <b>A. E. Waite《塔罗图解之钥》</b>原著核验 78 张牌正逆位牌意，强制将「牌面视觉事实」与「传统象征阐释」分层存储，严禁预设人格标签，避免模型胡编画面元素或强行套话。</li>
    <li><b>16 轮 Prompt Lock 深度迭代与答案结构拆解：</b>围绕真实试读中反复暴露的大模型失效模式，逐轮锁定优化——
      <br>· <b>祛除“防御性免责腔”与过度文艺晦涩：</b>删除“这并非对你生活的断言”等出戏免责句，用直击核心的平实语言说清用户的认知姿态；
      <br>· <b>Pass 1 升级双线索召回：</b>修复早期模型只抓单一片段、漏掉用户前序联想（如同时提到“生机”与“平衡”）的问题；
      <br>· <b>Pass 2 重构严格两层塔罗结构：</b>纠正模型偏离用户提问或强行制造“极性反差”的误区，拆解为「① 承接 Pass 1 模式剖析困境底层 → ② 传统牌意宏观回应 + 牌面补充意象直接长出的松动做法 → ③ 开放式随身问题（杜绝考试式反问）」；
      <br>· <b>线上反馈驱动持续迭代：</b>每段 Pass 1/Pass 2 下方均内嵌轻量评分与「哪句最准 / 哪句出戏」Bad Case 收集条，用于持续定位和修补边界案例。</li>
  </ul>
</div>

<div class="d-section" id="lim-data">
  <h3>6. 3D 体验与上线首日反馈数据</h3>
  <img class="d-img" src="screenshots/liminal-constellation.jpg" alt="Liminal 3D WebGL 引力成长星群与星点检视抽屉" style="max-width:660px;width:100%;display:block;margin:14px auto;border-radius:10px">
  <p>为了匹配深度自省的沉浸氛围并提升产品辨识度，全站采用中英双语 + 3D 交互设计（首页 360° 可旋转 3D 塔罗牌 + 自定义 3D 引力成长星群），并自主制作了适配小红书 3:4 与 Reddit / X 16:9 的 60fps 悬念宣传短片进行冷启动。截至上线首日（零投放自然流量）：</p>
  <table style="width:100%;border-collapse:collapse;margin:10px 0 16px">
    <tr style="border-bottom:1px solid var(--border)"><th style="text-align:left;padding:6px 8px;font-weight:600;font-size:13px;color:var(--muted)">维度</th><th style="text-align:left;padding:6px 8px;font-weight:600;font-size:13px;color:var(--muted)">上线首日实测数据</th><th style="text-align:left;padding:6px 8px;font-weight:600;font-size:13px;color:var(--muted)">产品洞察</th></tr>
    <tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-size:13px">内容冷启动（小红书）</td><td style="padding:6px 8px;font-size:13px"><b>1,325 浏览</b> · <b>105 点赞 + 收藏</b>（互动率约 7.9%）</td><td style="padding:6px 8px;font-size:13px;color:var(--muted)">「反算命 · 读你如何看牌」钩子在年轻泛心理人群中具备强共鸣</td></tr>
    <tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-size:13px">站内深度沉浸（Umami）</td><td style="padding:6px 8px;font-size:13px">平均停留 <b>6m 40s</b> · 覆盖 <b>8 个国家/地区</b></td><td style="padding:6px 8px;font-size:13px;color:var(--muted)">用户愿意认真书写自由联想并完整阅读两阶段长解读</td></tr>
    <tr style="border-bottom:1px solid var(--border);background:var(--tag-bg)"><td style="padding:6px 8px;font-size:13px">核心漏斗留存（Umami）</td><td style="padding:6px 8px;font-size:13px">抽牌 → Pass 1 完成率 <b>90%</b>（9/10）· Pass 1 → Pass 2 转化率 <b>77.8%</b>（7/9）</td><td style="padding:6px 8px;font-size:13px;color:var(--muted)">一旦进入盲问自由联想，高比例用户会走完完整双阶段闭环</td></tr>
  </table>
</div>`,

riftandroll: `
<h2>RIFT &amp; ROLL — 摇滚冤家互动网页游戏</h2>
<p class="d-sub">中英双语轻互动 Web 产品 · 独立完成产品设计、AI 协同生产、埋点分析与跨平台冷启动</p>
<div class="d-meta"><span>Vibe Coding</span><span>AI 内容工作流</span><span>HTML/CSS/JS + Canvas</span><span>中英双语 i18n</span><span>Umami 数据埋点</span><span>已上线</span></div>

<div class="d-toc"><div class="toc-title">Índice / 目录</div>
<a href="#" onclick="document.getElementById('rr-s1').scrollIntoView()">1. 产品洞察与定位</a>
<a href="#" onclick="document.getElementById('rr-s2').scrollIntoView()">2. 核心机制与裂变设计</a>
<a href="#" onclick="document.getElementById('rr-s3').scrollIntoView()">3. AI 协同生产与体验打磨</a>
<a href="#" onclick="document.getElementById('rr-s4').scrollIntoView()">4. 上线数据与增长复盘</a>
<a href="#" onclick="document.getElementById('rr-s5').scrollIntoView()">5. 在线体验</a></div>

<div class="d-section" id="rr-s1">
  <h3>1. 产品洞察与定位</h3>
  <p>借友情治愈综艺《后会友期》的讨论热度，切入经典摇滚乐队成员反目与重聚的强戏剧冲突题材，打造一款 <b>2–3 分钟即可完播的复古黑胶风轻互动网页游戏</b>。面向摇滚乐迷与泛娱乐测试用户，目前已上线全部 <b>15 支经典乐队 × 30 个可扮演视角</b>（Oasis、Guns N' Roses、The Beatles、Blur、The Smiths、Led Zeppelin、Pink Floyd、The Rolling Stones、The Stone Roses、The Doors、The Libertines、The Police、Simon &amp; Garfunkel、Fleetwood Mac、Metallica），并支持中英双语自动识别与一键切换。</p>
</div>

<div class="d-section" id="rr-s2">
  <h3>2. 核心机制与裂变设计</h3>
  <ul>
    <li><b>三项互斥指标 + 隐藏心防</b>：对话选项牵制「爽度 / 情分 / 清醒」三项数值，同时暗中改变对手的隐藏心防值。最终能否和好不由玩家单方面决定，还原真实人际关系的不可控感（如劝 Robert Plant / Johnny Marr 重组为高难路线）。</li>
    <li><b>四站递进 + 终章双盲抉择</b>：车上表层破冰 → 晚餐上/下直面真实史实冲突 → 专属地标私聊（场景随前序情分动态变化）→ 终章双盲亮牌（再组一次 / 各自安好 / 后会无期），将「体面告别」设为独立好结局。</li>
    <li><b>Canvas 复古结果卡与无后端 2P 裂变</b>：基于 2³ 指标组合生成 8 种「吵架人格」与 6 种结局，前端 Canvas 直接合成 3:4 可保存 PNG 海报（内置可扫二维码与史实对照）；并将玩家选择 Base64 编码进 URL 参数（<code>?coop=</code>），零后端实现「甩给搭子扮演另一方、双盲揭晓最终结局」的社交裂变闭环。</li>
    <li><b>轻量需求验证与数据驱动迭代</b>：上线初期对未开放的 4 支灰色唱片设计「点击催更投票」交互，以极低成本量化用户真实需求（累计 894 次投票），随后依据投票反馈完成全部 4 支乐队的扩充上线。</li>
  </ul>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:16px 0 12px">
    <div><img class="d-img" src="screenshots/rift-and-roll-crate.jpg" alt="RIFT & ROLL 唱片箱"><p style="font-size:12px;color:var(--muted);text-align:center;margin-top:4px">复古唱片箱（首期 11 支 + 4 支催更，现已全部 15 支上线）</p></div>
    <div><img class="d-img" src="screenshots/rift-and-roll-choices.jpg" alt="RIFT & ROLL 破冰选项"><p style="font-size:12px;color:var(--muted);text-align:center;margin-top:4px">A1 破冰对话与三项互斥指标</p></div>
    <div><img class="d-img" src="screenshots/rift-and-roll-dialogue.jpg" alt="RIFT & ROLL 核心冲突对话"><p style="font-size:12px;color:var(--muted);text-align:center;margin-top:4px">16-bit 像素头像与史实对质</p></div>
  </div>
  <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:14px;max-width:68%;margin:0 auto 16px">
    <div><img class="d-img" src="screenshots/rift-and-roll-verdict.jpg" alt="RIFT & ROLL 终章双盲抉择"><p style="font-size:12px;color:var(--muted);text-align:center;margin-top:4px">终章双盲亮牌与结局判定</p></div>
    <div><img class="d-img" src="screenshots/rift-and-roll-card.jpg" alt="RIFT & ROLL 黑胶结果卡"><p style="font-size:12px;color:var(--muted);text-align:center;margin-top:4px">Canvas 黑胶结果卡与可扫二维码</p></div>
  </div>
</div>

<div class="d-section" id="rr-s3">
  <h3>3. AI 协同生产与体验打磨</h3>
  <ul>
    <li><b>多 Agent 并行生产与数值验证</b>：内容与代码完全解耦，采用多 Agent 并行完成 15 支乐队 30 条视角的中英双语本地化与 16-bit 像素头像生成；编写 Node.js 全路径枚举脚本（单视角 625 条路径），确保全部 8 种人格与 3 种对手决策均可达且难度梯度符合史实。</li>
    <li><b>去 AI 腔与合规清洗</b>：多轮真实试玩后，建立禁用套话黑名单（清除高频极端词、模板化微表情与破折号），按角色声线差异化重写对白，并对跨平台传播中的敏感史实做中性脱敏处理。</li>
  </ul>
</div>

<div class="d-section" id="rr-s4">
  <h3>4. 上线数据与增长复盘（上线 72 小时零投放自然流量）</h3>
  <p>接入 Umami Cloud 搭建完整事件漏斗（<code>start_game → select_band → start_side → complete_game → share_coop / save_card / vote_soon</code>），截至上线 72 小时：</p>
  <table style="width:100%;border-collapse:collapse;margin:0 0 16px">
    <tr style="border-bottom:1px solid var(--border)"><th style="text-align:left;padding:6px 8px;font-weight:600;font-size:13px;color:var(--muted)">核心指标</th><th style="text-align:left;padding:6px 8px;font-weight:600;font-size:13px;color:var(--muted)">数据表现</th><th style="text-align:left;padding:6px 8px;font-weight:600;font-size:13px;color:var(--muted)">洞察与结论</th></tr>
    <tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-size:13px">自然访问规模</td><td style="padding:6px 8px;font-size:13px"><b>189 UV / 360 PV</b>，覆盖 10+ 国家/地区</td><td style="padding:6px 8px;font-size:13px;color:var(--muted)">小红书、豆瓣与 Reddit 冷启动，微信端贡献 75% 引流</td></tr>
    <tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-size:13px">完播与粘性</td><td style="padding:6px 8px;font-size:13px"><b>完播率 77.2%</b>（264/342），停留 <b>5m 16s</b></td><td style="padding:6px 8px;font-size:13px;color:var(--muted)">跳出率仅 25%，活跃玩家人均完播 1.82 局</td></tr>
    <tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-size:13px">交互与裂变</td><td style="padding:6px 8px;font-size:13px"><b>2,255 次</b>事件，28 次搭子接力分享</td><td style="padding:6px 8px;font-size:13px;color:var(--muted)">894 次催更投票精准定位 Metallica / Fleetwood Mac 需求</td></tr>
  </table>
</div>

<div class="d-section" id="rr-s5">
  <h3>5. 在线体验</h3>
  <p><a href="https://elenaliu-snow.github.io/rift-and-roll/" target="_blank">中文版在线试玩 →</a> &nbsp;|&nbsp; <a href="https://elenaliu-snow.github.io/rift-and-roll/?lang=en" target="_blank">English Version →</a> &nbsp;|&nbsp; <a href="https://github.com/ElenaLiu-snow/rift-and-roll" target="_blank">GitHub 源码 →</a></p>
</div>`,

vanitas: `
<h2>Museo de Vanitas — 虚空数字艺术馆</h2>
<p class="d-sub">数字策展实验 · 独立完成策展叙事、视觉设计及前端开发</p>
<div class="d-meta"><span>HTML/CSS/JS</span><span>Tailwind CSS</span><span>Canvas</span><span>数字策展</span><span>西班牙文学</span><span>艺术史</span></div>
<div class="d-toc"><div class="toc-title">Índice / 目录</div>
<a href="#" onclick="document.getElementById('van-s1').scrollIntoView()">策展概述</a>
<a href="#" onclick="document.getElementById('van-s2').scrollIntoView()">展厅结构与跨模态逻辑</a>
<a href="#" onclick="document.getElementById('van-s3').scrollIntoView()">策展手记</a>
<a href="#" onclick="document.getElementById('van-s4').scrollIntoView()">技术实现与访问</a></div>
<div class="d-section" id="van-s1">
  <h3>策展概述</h3>
  <p>Este museo digital constituye un experimento curatorial centrado en la evolución de la noción de la muerte en la intersección entre la pintura y la literatura españolas de los siglos XV al XVII. Sus tres salas trazan un arco que parte del pánico físico medieval, atraviesa la domesticación doctrinal contrarreformista y desemboca en la disolución barroca del orden de lo real. Cada sala despliega un mecanismo de contrapunto intermodal: el texto poético o dramático no es un apéndice ornamental de la imagen, ni esta se limita a ilustrarlo. En la fricción generada por el acercamiento digital, el desplazamiento del plano visual y la aparición y desaparición del texto, emerge una ganancia cognitiva que ninguno de los dos lenguajes produciría por separado.</p>
  <p style="font-size:14px;color:var(--muted);margin-top:12px">本数字策展实验聚焦于15至17世纪西班牙文学与绘画交汇处死亡观的演进。三间展厅构成一条逻辑弧线：从中世纪晚期对肉体毁灭的绝对恐慌，到反宗教改革时期教义对死亡的驯服与仪式化，最终抵达巴洛克幻灭对现实秩序的彻底消解。每一展厅均采用跨模态对应机制，诗歌或戏剧文本不是图像的附庸装饰，图像也非仅限于增色的华丽插图。在镜头的动态聚焦、视窗的移动避让与文字的显现消失之中，期望观展者在探索画作与文本的交互中能收获一种认知增益，对于「死亡观」这一主题达成视觉与语言各自无法独立完成的深层理解。</p>
</div>
<div class="d-section" id="van-s2">
  <h3>展厅结构与跨模态逻辑</h3>
  <p><b>展厅一 · El Triunfo del Alma</b>：中世纪晚期。《死亡之舞》与勃鲁盖尔的画笔构筑了一座肉体无法设防的剧场，揭示了黑死病大流行与社会危机遗留下的集体恐慌。在此处，死亡是冰冷的官僚，平等只是生灵被暴虐压制后的副产品。</p>
  <p><b>展厅二 · La Domesticación Doctrinal</b>：反宗教改革时期。曼里克的诗句与格列柯的画面完成了对死亡的「天主教制度化驯服」。尘世的消亡不再是暴力的毁灭，而被重塑为一种严密的秩序和礼仪性的层层过渡。生命之河汇入的海不是虚无与遗忘，而是神圣的收容居所。</p>
  <p><b>展厅三 · La Disolución Barroca</b>：17世纪巴洛克。卡尔德隆与佩雷达不再试图用神圣礼仪去掩盖死亡，而是直接对整个现实的重量进行了抽空：骑士睡着，天使展开拉丁文的末日判决，骷髅清点着一个已经解体的帝国留下的尘世财产。物质、繁华、地缘野心与绝对王权被重新编码为一场短暂大梦。</p>
</div>
<div class="d-section" id="van-s3">
  <h3>作者策展手记（节选）</h3>
  <p>我最初的创意始于在阅读《人生如梦》时，脑海中联想到佩雷达的《骑士的梦想》这幅有名的画作。这种关联也让我想到在《西班牙语文学选读》的授课中，老师也经常使用经典绘画作为直观的视觉线索。串联起过去的课程，我发现「死亡」这一话题在多个时期的文学作品中反复出现，每个时期又带有自身极其微妙的神学阐释与心灵防御机制。因此，我决定沿着「死亡观的系统演进」进行深挖，并采用「视觉+文本互文」的形式来完成这次探索。</p>
  <p>不过必须承认的是，试图通过三幅画作与三段文本来勾勒西班牙数百年的死亡观变迁，显然是以小见大、存在历史线索缺漏的。但我的探索重点并非完成一部通史编纂，而是进行视觉与文本、图像学与语文学的互文尝试。采用让读者自己交互的网页形式，也是希望这种动态碰撞、逐步揭示的过程能带来一种解谜感，相当于是从感官和能动性两个方面翻新了「阅读」这一过程。</p>
  <p>这一数字策展实验的核心命题，在于探索视觉意象与文学文本之间跨模态互文的认知增益。当两种语言体系进入了一种动态对位关系，这正是数字交互对传统艺术史与文学观察方法的系统革新：它不改变被观看的对象，但改变观看的结构；视觉与文本不再停留在同一层面彼此解释，而是在交互中产生了一种二者独立存在时无法生成的认知维度。</p>
</div>
<div class="d-section" id="van-s4">
  <h3>技术实现与访问</h3>
  <p>纯前端实现：HTML/CSS/JS + Tailwind CSS + Canvas 粒子星空系统。三间展厅通过 base64 内嵌 iframe 实现自包含部署，无需服务器。</p>
  <p><a href="vanitas/" target="_blank">在线观展 →</a></p>
</div>`,

deskboard: `
<h2>DeskNoteBoard — 桌面任务管理系统</h2>
<p class="d-sub">macOS 原生常驻应用 · Vibe Coding 驱动开发 · V1.6.0</p>
<div class="d-meta"><span>Swift 6.0</span><span>SwiftUI</span><span>AppKit</span><span>macOS 14+</span><span>Vibe Coding</span></div>

<div class="d-toc"><div class="toc-title">Índice / 目录</div>
<a href="#" onclick="document.getElementById('db-pain').scrollIntoView()">1. 痛点</a>
<a href="#" onclick="document.getElementById('db-position').scrollIntoView()">2. 产品定位</a>
<a href="#" onclick="document.getElementById('db-user').scrollIntoView()">3. 目标用户与使用场景</a>
<a href="#" onclick="document.getElementById('db-info').scrollIntoView()">4. 信息架构：六区认知模型</a>
<a href="#" onclick="document.getElementById('db-features').scrollIntoView()">5. 功能详述</a>
<a href="#" onclick="document.getElementById('db-principles').scrollIntoView()">6. 设计原则</a>
<a href="#" onclick="document.getElementById('db-versions').scrollIntoView()">7. 版本迭代日志</a>
<a href="#" onclick="document.getElementById('db-install').scrollIntoView()">8. 下载与安装</a></div>

<div class="d-section" id="db-pain">
  <h3>1. 痛点</h3>
  <p>现有的任务管理工具——无论是 Notion、Things 3 还是系统 Reminders——都遵循同一套范式：把所有待办事项堆进一个列表，用标签或文件夹做分类。下拉刷新的那一刻，几十条任务混在一起：「明天交论文」和「买洗衣液」并列，没有优先级区分，没有认知模式区分。</p>
  <p>更根本的问题在于：<b>传统 Todo App 假设所有任务是同质的</b>。但真实的大脑不是这样工作的。需要深度投入的主线任务、脑力消耗低但不得不做的杂务、临时插入的突发事项、恢复能量的休息活动——它们的认知属性完全不同，却被塞进同一个扁平列表里。用户每次打开清单都要重新做一次「这是什么类型的事、我现在该做哪个」的判断，这本身就是一种认知负荷。</p>
</div>

<div class="d-section" id="db-position">
  <h3>2. 产品定位</h3>
  <p><b>DeskNoteBoard 不是 Todo App，而是一个认知结构映射工具。</b></p>
  <p>它用 6 个固定分区映射用户对任务的天然分类方式，让「信息结构」服务于「认知结构」而非反过来。同时，它明确区分两种数据生命周期：一次性任务（完成后归档）和每日习惯（按天刷新、按天打卡）。</p>
  <p>产品形态是 macOS 原生常驻窗口，半透明卡片悬浮于桌面左上角。它不是用户需要主动打开的目的地，而是桌面的一部分——需要时信息就在那里，不需要时不抢占注意力。与传统工具的差异：</p>
  <table style="width:100%;border-collapse:collapse;margin:0 0 16px"><tr style="border-bottom:1px solid var(--border)"><th style="text-align:left;padding:6px 8px;font-weight:600;font-size:13px;color:var(--muted)">维度</th><th style="text-align:left;padding:6px 8px;font-weight:600;font-size:13px;color:var(--muted)">传统 Todo App</th><th style="text-align:left;padding:6px 8px;font-weight:600;font-size:13px;color:var(--muted)">DeskNoteBoard</th></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-size:13px">信息架构</td><td style="padding:6px 8px;font-size:13px">扁平列表 + 标签文件夹</td><td style="padding:6px 8px;font-size:13px">固定六区，映射认知类型</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-size:13px">任务 vs 习惯</td><td style="padding:6px 8px;font-size:13px">混在同一列表</td><td style="padding:6px 8px;font-size:13px">分属不同生命周期，分开管理</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-size:13px">信息密度</td><td style="padding:6px 8px;font-size:13px">依赖滚动，信息过载</td><td style="padding:6px 8px;font-size:13px">同屏可见六区，无须滚动</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-size:13px">注意力模型</td><td style="padding:6px 8px;font-size:13px">需要主动打开 App</td><td style="padding:6px 8px;font-size:13px">常驻桌面，半透明不抢占注意力</td></tr></table>
  <img class="d-img" src="desknoteboard.png" alt="DeskNoteBoard 主界面">
</div>

<div class="d-section" id="db-user">
  <h3>3. 目标用户与使用场景</h3>
  <p><b>用户画像</b>：需要进行个人任务管理、对认知效率有意识的 Mac 用户。典型场景：学生管理学业+课外+杂务多线并行；独立工作者需要区分深度工作和琐碎事务；任何觉得「为啥我总是被琐事淹没而把重要的事忘了」的人。</p>
  <p><b>核心使用场景</b>：</p>
  <ul>
    <li><b>早晨规划</b>：打开电脑，六区一目了然。在高专注区写下今天最重要的 1-3 件事，在 SOP 区确认每日习惯。不需要从几十条任务里挑重点。</li>
    <li><b>突发中断</b>：临时收到一条消息或 DDL 提醒，直接扔进「突发响应」区，不打断当前任务流，稍后统一处理。</li>
    <li><b>日终回顾</b>：打开「今日已做」，看到当天在各板块完成的所有任务，一键导出 Markdown 写日志或周报。</li>
  </ul>
</div>

<div class="d-section" id="db-info">
  <h3>4. 信息架构：六区认知模型</h3>
  <p>产品的核心结构。六个分区不是随机命名，而是对个人任务认知类型的系统映射。</p>
  <table style="width:100%;border-collapse:collapse;margin:0 0 16px"><tr style="border-bottom:1px solid var(--border)"><th style="text-align:left;padding:6px 8px;font-weight:600;font-size:13px;color:var(--muted)">分区</th><th style="text-align:left;padding:6px 8px;font-weight:600;font-size:13px;color:var(--muted)">认知属性</th><th style="text-align:left;padding:6px 8px;font-weight:600;font-size:13px;color:var(--muted)">典型任务</th></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-weight:600">高专注</td><td style="padding:6px 8px;font-size:13px">深度投入，主线推进</td><td style="padding:6px 8px;font-size:13px;color:var(--muted)">西语复习、整理实习材料、写论文</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-weight:600">探索性</td><td style="padding:6px 8px;font-size:13px">非必要但有获得感</td><td style="padding:6px 8px;font-size:13px;color:var(--muted)">试新 AI 工具流、研究一个兴趣课题</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-weight:600">杂务</td><td style="padding:6px 8px;font-size:13px">低认知消耗，必须处理</td><td style="padding:6px 8px;font-size:13px;color:var(--muted)">填表单、买东西、约快递</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-weight:600">突发响应</td><td style="padding:6px 8px;font-size:13px">临时插入，需优先响应</td><td style="padding:6px 8px;font-size:13px;color:var(--muted)">临时消息、DDL 提醒</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-weight:600">非结构化休息</td><td style="padding:6px 8px;font-size:13px">自由活动，能量恢复</td><td style="padding:6px 8px;font-size:13px;color:var(--muted)">散步、拍照、打游戏、冥想</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-weight:600">SOP</td><td style="padding:6px 8px;font-size:13px">每日习惯，打卡驱动</td><td style="padding:6px 8px;font-size:13px;color:var(--muted)">多喝水、运动、日志、阅读</td></tr></table>
  <p style="font-size:13px;color:var(--muted)">布局采用「1 大 5 中」：高专注作为主卡放大，其余 5 块围绕排布。同屏可见，不需要滚动。</p>
</div>

<div class="d-section" id="db-features">
  <h3>5. 功能详述</h3>
  <p><b>5.1 任务管理</b></p>
  <p>输入 + 回车即添加任务。支持 P0 / P1 / P2 三级优先级——主页面按优先级自动排序，高优先级任务始终出现在视口顶部。支持自定义时间标签（如「DDL 4.30」「周末」「五一假期」），在任务右侧以亮色小徽标呈现。拖拽即可跨分区移动，板块落点有高亮反馈。双击任务展开详情浮层，用于承载优先级编辑、时间标签修改等扩展信息——主页面保持克制，不被细节淹没。</p>
  <div style="display:flex;gap:16px;flex-wrap:wrap;margin:16px 0">
    <div style="flex:1;min-width:240px"><img class="d-img" src="task-detail.png" alt="任务详情浮层" style="border:1px solid var(--border)"><p style="font-size:12px;color:var(--muted);text-align:center;margin-top:4px">双击任务 → 详情浮层：编辑优先级、时间标签等扩展信息</p></div>
  </div>
  <p><b>5.2 SOP 习惯打卡</b></p>
  <p>每日自动刷新，点击打卡。自动计算连续打卡天数并显示。默认预设 6 项：多喝水、西语练习、阅读思考、运动按摩、日志、任务整理。用户可自行增删。</p>
  <p><b>5.3 归档与回顾</b></p>
  <p>完成任务后自动进入归档，按所属板块分类存储。「今日已做」页面按自然日汇总当天完成的所有任务，按板块分组展示。支持一键导出 Markdown——适合写日志、周报、复盘。第二天零点自动切换为新的一页，昨天的记录仍在可查看。</p>
  <div style="display:flex;gap:16px;flex-wrap:wrap;margin:16px 0">
    <div style="flex:1;min-width:240px"><img class="d-img" src="daily-done.png" alt="今日已做" style="border:1px solid var(--border)"><p style="font-size:12px;color:var(--muted);text-align:center;margin-top:4px">今日已做：按自然日 + 板块分组，支持 Markdown 导出</p></div>
  </div>
  <p><b>5.4 数据迁移</b></p>
  <p>支持从 Do it! 应用一次性导入未完成任务。导入逻辑：按 sourceTaskID 去重 + 按象限和关键词自动映射到对应分区。迁移完成后，入口自动回收——不长期占据界面空间。</p>
</div>

<div class="d-section" id="db-principles">
  <h3>6. 设计原则</h3>
  <p>产品开发过程中反复确认的核心判断：</p>
  <ul>
    <li><b>区分而非混合</b>：任务和习惯是两种不同生命周期的对象，不应混在同一列表里。任务完成后归档，习惯按天刷新。</li>
    <li><b>克制信息密度</b>：主页面仅显示标题、优先级标签、时间标签。编辑详情（优先级调整、时间标签修改）全部收敛进双击浮层。不是隐藏功能，而是把认知负担从视觉层移到交互层。</li>
    <li><b>像桌面而非窗口</b>：半透明卡片 + 暗色底板 + 自绘滚动条。视觉上接近桌面挂件，但技术上保留完整的交互能力——不为了「真桌面层」牺牲可用性。</li>
    <li><b>迁移是手段不是功能</b>：Do it! 导入完成后，入口自动回收。迁移工具不应该长期占据核心界面——它完成了使命就该退场。</li>
  </ul>
</div>

<div class="d-section" id="db-versions">
  <h3>7. 版本迭代日志</h3>
  <p style="font-size:13px;color:var(--muted);margin-bottom:16px">MAJOR.MINOR.PATCH 三分层记录：左边看「产品骨架有没有变」，中间看「有没有多出一个正式能力」，右边看「有没有把已有能力修得更稳」。0.y.z 为探索期，1.0.0 为稳定起点。</p>
  <table style="width:100%;border-collapse:collapse;margin:0 0 16px"><tr style="border-bottom:1px solid var(--border)"><th style="text-align:left;padding:6px 8px;font-weight:600;font-size:13px;color:var(--muted)">阶段</th><th style="text-align:left;padding:6px 8px;font-weight:600;font-size:13px;color:var(--muted)">版本</th><th style="text-align:left;padding:6px 8px;font-weight:600;font-size:13px;color:var(--muted)">产品变化</th></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-weight:600">原型期</td><td style="padding:6px 8px;font-size:13px">V0.1.x</td><td style="padding:6px 8px;font-size:13px">确定原生 macOS + SwiftUI/AppKit 路线，跑通本地 JSON 持久化，搭好桌面便笺式窗口外壳</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-weight:600">结构期</td><td style="padding:6px 8px;font-size:13px">V0.2.x</td><td style="padding:6px 8px;font-size:13px">核心信息架构确立：固定六区认知模型。SOP 独立为每日习惯区。产品从「记录工具」升级为「认知结构映射工具」</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-weight:600">能用期</td><td style="padding:6px 8px;font-size:13px">V0.3.x</td><td style="padding:6px 8px;font-size:13px">任务新增/编辑/完成/归档全流程跑通。SOP 打卡 + 连续天数计算。修复输入获取焦点等稳定性问题</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-weight:600">风格期</td><td style="padding:6px 8px;font-size:13px">V0.4.x</td><td style="padding:6px 8px;font-size:13px">窗口感 → 桌面感。半透明卡片系统，统一色板，自绘滚动条。多轮色彩和字号微调</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-weight:600">交互期</td><td style="padding:6px 8px;font-size:13px">V0.5.x</td><td style="padding:6px 8px;font-size:13px">整条任务拖拽 + 跨板块移动 + 落点高亮反馈。双击展开详情浮层</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-weight:600;color:var(--accent)">稳定版</td><td style="padding:6px 8px;font-size:13px;font-weight:600">V1.0.0</td><td style="padding:6px 8px;font-size:13px">心智模型成型。六区结构稳定，任务与习惯双生命周期彻底分离</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-weight:600">注意力</td><td style="padding:6px 8px;font-size:13px">V1.1.x</td><td style="padding:6px 8px;font-size:13px">P0/P1/P2 优先级系统。产品从「记录任务」走向「管理注意力」</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-weight:600">空间</td><td style="padding:6px 8px;font-size:13px">V1.2.x</td><td style="padding:6px 8px;font-size:13px">「1 大 5 中」布局重构：高专注放大为主卡</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-weight:600">迁移</td><td style="padding:6px 8px;font-size:13px">V1.3.x</td><td style="padding:6px 8px;font-size:13px">Do it! 一次性导入 + 完成后入口回收</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-weight:600">回顾</td><td style="padding:6px 8px;font-size:13px">V1.4.x</td><td style="padding:6px 8px;font-size:13px">归档查看 +「今日已做」+ Markdown 导出</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-weight:600">时间</td><td style="padding:6px 8px;font-size:13px">V1.5~1.6</td><td style="padding:6px 8px;font-size:13px">本周标记 → 自定义时间标签。系统从「平面任务堆叠」走向「带时间语义的任务规划」</td></tr></table>
  <p style="font-size:12px;color:var(--muted)">当前为 V1.6.0，工程名 DeskNoteBoard · Swift 6.0 · SwiftUI · AppKit · macOS 14.0+ · 本地 JSON 持久化 · 无网络请求</p>
</div>

<div class="d-section" id="db-install">
  <h3>8. 下载与安装</h3>
  <p style="padding:16px;background:var(--tag-bg);border-radius:8px">⬇ <a href="https://github.com/ElenaLiu-snow/ElenaLiu-snow.github.io/releases/download/v1.0/DeskNoteBoard-v1.0.zip" target="_blank" style="color:var(--accent);font-weight:600">下载 DeskNoteBoard-v1.0.zip</a>（503KB）<br><span style="font-size:12px;color:var(--muted)">macOS 14.0+ · Apple Silicon · MIT 开源</span></p>
  <p style="margin-top:12px"><b>安装</b>：解压 → 拖入 /Applications → 双击打开。首次打开提示「无法验证开发者」→ 系统设置 → 隐私与安全性 → 拉到底部 → 点击「仍要打开」即可。每台 Mac 只需操作一次。</p>
</div>`,

rae: `
<h2>RAE Atelier — 西语语法智能助手</h2>
<p class="d-sub">面向 B1-B2 级中文母语学习者的 AI 语法助手 · Next.js 全栈 · RAG 驱动</p>
<div class="d-meta"><span>Next.js</span><span>React</span><span>Tailwind</span><span>RAG</span><span>DeepSeek</span><span>西语学习</span></div>
<p style="margin:12px 0;padding:10px 16px;background:var(--tag-bg);border-radius:8px;font-size:14px">🌐 <a href="https://spanish-grammar-agent.vercel.app" target="_blank" style="color:var(--accent);font-weight:600">spanish-grammar-agent.vercel.app</a></p>
<img class="d-img" src="screenshots/rae-atelier.jpg" alt="RAE Atelier 界面">

<div class="d-toc"><div class="toc-title">Índice / 目录</div>
<a href="#" onclick="document.getElementById('rae-why').scrollIntoView()">1. 为什么需要它</a>
<a href="#" onclick="document.getElementById('rae-compare').scrollIntoView()">2. 方案对比</a>
<a href="#" onclick="document.getElementById('rae-features').scrollIntoView()">3. 功能详述</a>
<a href="#" onclick="document.getElementById('rae-principles').scrollIntoView()">4. 设计原则</a>
<a href="#" onclick="document.getElementById('rae-how').scrollIntoView()">5. 技术原理</a>
<a href="#" onclick="document.getElementById('rae-faq').scrollIntoView()">6. 常见问题</a>
<a href="#" onclick="document.getElementById('rae-progress').scrollIntoView()">7. 开发进度</a></div>

<div class="d-section" id="rae-why">
  <h3>1. 为什么需要它</h3>
  <p>学西语语法，你大概遇到过这些情况：</p>
  <ul>
    <li><b>语法书太厚，翻了等于没翻。</b> RAE 官方《Nueva gramática de la lengua española》（NGLE）全书 48 章、数千页。你知道答案就在书里，但就是找不到。找到了，学术西语的描述方式也不一定看得懂。</li>
    <li><b>问 AI，答案看起来像那么回事，但不敢信。</b> ChatGPT、DeepSeek 对西语语法的回答常出现术语混淆、规则遗漏、例句尴尬——你用中文提问，它在中文训练数据和西语语法知识之间"脑补"，你分不清哪里对、哪里是编的。</li>
    <li><b>市面上的工具不教"为什么"。</b> Duolingo 练的是语感，西班牙语助手查的是单词。但当你问"为什么这里是虚拟式而不是陈述式？""这个前置词用 de 还是 por？"，这些工具给不了你答案。</li>
    <li><b>写了作文没人改。</b> 或者老师改了，只告诉你"这里不对"，但不解释背后的规则是什么、下次怎么避免。</li>
    <li><b>学了一堆零散知识，不知道怎么串起来。</b> 课本笔记、课堂截图、老师板书散落在各处，你想把它们变成系统的语法学习材料，但没有趁手的工具。</li>
  </ul>
</div>

<div class="d-section" id="rae-compare">
  <h3>2. 方案对比</h3>
  <table style="width:100%;border-collapse:collapse;margin:0 0 16px"><tr style="border-bottom:1px solid var(--border)"><th style="text-align:left;padding:6px 8px;font-weight:600;font-size:13px;color:var(--muted)">方案</th><th style="text-align:left;padding:6px 8px;font-weight:600;font-size:13px;color:var(--muted)">权威性</th><th style="text-align:left;padding:6px 8px;font-weight:600;font-size:13px;color:var(--muted)">中文友好</th><th style="text-align:left;padding:6px 8px;font-weight:600;font-size:13px;color:var(--muted)">个性化</th><th style="text-align:left;padding:6px 8px;font-weight:600;font-size:13px;color:var(--muted)">练习生成</th><th style="text-align:left;padding:6px 8px;font-weight:600;font-size:13px;color:var(--muted)">成本</th></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-size:13px">西班牙语助手</td><td style="padding:6px 8px;font-size:13px">无</td><td style="padding:6px 8px;font-size:13px">✅</td><td style="padding:6px 8px;font-size:13px">❌</td><td style="padding:6px 8px;font-size:13px">固定题库</td><td style="padding:6px 8px;font-size:13px">¥98/年</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-size:13px">Duolingo</td><td style="padding:6px 8px;font-size:13px">无</td><td style="padding:6px 8px;font-size:13px">部分</td><td style="padding:6px 8px;font-size:13px">弱</td><td style="padding:6px 8px;font-size:13px">固定题型</td><td style="padding:6px 8px;font-size:13px">免费/付费</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-size:13px">直接问 ChatGPT/DeepSeek</td><td style="padding:6px 8px;font-size:13px">弱（幻觉多）</td><td style="padding:6px 8px;font-size:13px">✅</td><td style="padding:6px 8px;font-size:13px">✅</td><td style="padding:6px 8px;font-size:13px">需手动 prompt</td><td style="padding:6px 8px;font-size:13px">免费</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:6px 8px;font-size:13px">找家教</td><td style="padding:6px 8px;font-size:13px">因人而异</td><td style="padding:6px 8px;font-size:13px">✅</td><td style="padding:6px 8px;font-size:13px">✅</td><td style="padding:6px 8px;font-size:13px">✅</td><td style="padding:6px 8px;font-size:13px">¥150-300/h</td></tr>
<tr style="border-bottom:1px solid var(--border);background:var(--tag-bg)"><td style="padding:6px 8px;font-size:13px;font-weight:600">Spanish Grammar Agent</td><td style="padding:6px 8px;font-size:13px;font-weight:600">RAE 原文引述</td><td style="padding:6px 8px;font-size:13px;font-weight:600">✅</td><td style="padding:6px 8px;font-size:13px;font-weight:600">✅</td><td style="padding:6px 8px;font-size:13px;font-weight:600">AI 动态生成</td><td style="padding:6px 8px;font-size:13px;font-weight:600">几乎免费</td></tr></table>
</div>

<div class="d-section" id="rae-features">
  <h3>3. 功能详述</h3>
  <p><b>语法问答（Chat / Auto）</b> — 输入任何西语语法问题，用中文或西语都可以。每个回答都会引用 RAE/NGLE 原文，明确标注规则来源，不是 AI 自由发挥。系统自动检测提问意图，也可手动选择模式。</p>
  <p><b>练习题生成（Drill）</b> — 动态生成填空、选择、改错、翻译四种题型，轮换覆盖不同技能维度。每道题附答案和逐项解析。</p>
  <p><b>作文批改（Correction）</b> — 逐句批改，每个错误标注类型（G语法/O拼写/L词汇/P标点/R语域），给出正确写法和规则解释，同类错误不重复展开。</p>
  <p><b>口语表达升级（Oral）</b> — 输入想表达的意思，给出正式[F]、中性[N]、口语[C]、俚语[S]四个语域版本，附带搭配网络和升级路径。</p>
  <p><b>学习规划（Coach）</b> — 告诉它你的可用时间和薄弱环节，生成具体练习计划。</p>
  <p><b>文化语境（Culture）</b> — 以文化为锚点引出语言现象，解释地域差异和使用场合。</p>
  <p><b>上传学习资料</b> — 支持课堂笔记（Word/Markdown/TXT）或课本扫描图/板书截图（PNG/JPG），自动提取文字、分析语法点、基于材料出题。</p>
  <p><b>浏览 NGLE 官方语法书</b> — 48 章完整内容，中西双语标题，侧边栏目录导航，逐章阅读。</p>
</div>

<div class="d-section" id="rae-principles">
  <h3>4. 设计原则</h3>
  <ul>
    <li><b>权威优先</b> — 每次回答都引用 RAE/NGLE/ASALE 原文。AI 的角色是"翻译官"——把学术语法书的内容用你能理解的方式讲出来，而不是自己编规则</li>
    <li><b>中文友好</b> — 用中西语法对比的方式解释概念（比如西语虚拟式 vs 中文"如果/可能/希望"的逻辑）</li>
    <li><b>不只是"对不对"，而是"为什么"</b> — 批改作文不只告诉你错了，还告诉你规则是什么、下次怎么避免</li>
    <li><b>开箱即用</b> — Web 应用，浏览器打开就能用，不需要安装配置</li>
    <li><b>没有广告，没有订阅</b> — 个人项目，不是商业产品</li>
    <li><b>不做什么</b>：不教发音、不做听力练习、不涉及 C1-C2 学术写作、不是背单词工具</li>
  </ul>
</div>

<div class="d-section" id="rae-how">
  <h3>5. 技术原理</h3>
  <p>它是一个"中间人"，架在学习者和 AI 大模型之间。当你提问时做三件事：</p>
  <p>1. <b>查资料</b> — 提取你问题中的语法关键词，去 RAE 知识库里找到对应的官方语法章节</p>
  <p>2. <b>打包上下文</b> — 把 RAE 原文 + 你的问题 + 当前模式的指令一起发给 AI</p>
  <p>3. <b>返回结果</b> — AI 在 RAE 原文的约束下生成回答，所以不是自由发挥，而是基于权威来源</p>
  <p style="font-size:13px;color:var(--muted)">知识库覆盖词法（名词、动词、代词等）和句法（时态、语式、构式等）核心话题，约 80 个关键词索引，持续扩充。底层使用 DeepSeek 大模型，支持 Anthropic Claude 作为备选。</p>
</div>

<div class="d-section" id="rae-faq">
  <h3>6. 常见问题</h3>
  <p><b>Q: 回答真的可靠吗？</b> A: 核心机制是 RAG——每个回答都以 RAE 知识库原文为"锚点"。但 AI 仍可能犯错，遇到可疑的地方建议对照 RAE 原文或咨询老师。</p>
  <p><b>Q: 和直接问 DeepSeek/ChatGPT 有什么区别？</b> A: 这个产品在提问前自动检索 RAE 原文并注入上下文，相当于给 AI 配了一本随时可查的权威参考书。直接问通用 AI 则没有这个约束。</p>
  <p><b>Q: 适合什么水平？</b> A: B1-B2。A 级可能更需要基础词汇和句型练习；C 级涉及更复杂的语用和文体问题，可部分覆盖。</p>
  <p><b>Q: 数据怎么存储？</b> A: 查询历史存在浏览器 localStorage 里，不上传服务器。API 调用只发送当前问题内容。</p>
  <p><b>Q: 为什么界面长这样？</b> A: 刻意不做蓝白/灰白配色的"AI 产品标准脸"。Saenredam 教堂画背景 + 酒红/橄榄绿暖色系 + 衬线字体，想要的是"学术图书馆"的安静感。</p>
</div>

<div class="d-section" id="rae-progress">
  <h3>7. 开发进度</h3>
  <p><b>已完成</b>：语法问答 RAE 知识库检索增强 · 5 种学习模式 · 模式自动检测 · 流式输出 · NGLE 48 章浏览 · 文件上传（含 OCR）· 查询历史 · 键盘快捷键</p>
  <p><b>计划中</b>：练习历史追踪（错过的语法点优先出题）· 语法掌握度评估雷达图 · 知识库关键词自动提取 · 学习打卡与进度可视化 · 移动端 PWA · 语音输入</p>
</div>`,
aicompanion: `
<h2>AI Companion 赛道：范式转移与商业终局</h2>
<p class="d-sub">行业研究 · 独立完成 · 基于 a16z、Sensor Tower 等数据源</p>
<div class="d-meta"><span>行业研究</span><span>竞品分析</span><span>AI Companion</span><span>商业分析</span></div>
<iframe src="projects/aicompanion.html" style="width:100%;min-height:80vh;border:none;margin-top:16px"></iframe>
`,
gpt4o: `
<h2>Mourning the Loss of an LLM</h2>
<p class="d-sub">A case study of the GPT-4o discontinuation controversy · 学术论文 · 英文 · 1,605词</p>
<div class="d-meta"><span>人机交互</span><span>案例研究</span><span>伦理分析</span><span>学术写作</span></div>
<iframe src="projects/gpt4o.html" style="width:100%;min-height:80vh;border:none;margin-top:16px"></iframe>
`,
sports: `
<h2>海外运动品牌货盘分析</h2>
<p class="d-sub">商业尽职调查 · 数据分析</p>
<div class="d-meta"><span>货盘分析</span><span>尽职调查</span><span>定量分析</span></div>
<iframe src="projects/sports.pdf" style="width:100%;min-height:85vh;border:none;margin-top:16px"></iframe>
`,
baijiu: `
<h2>高端白酒行业深度研究 — 五粮液 vs 泸州老窖</h2>
<p class="d-sub">行业研究 · 营销策略与渠道板块对比</p>
<div class="d-meta"><span>行业研究</span><span>渠道分析</span><span>财务建模</span><span>竞品对比</span></div>
<iframe src="projects/baijiu.html" style="width:100%;min-height:80vh;border:none;margin-top:16px"></iframe>
`,
kitchen: `
<h2>厨电品牌市场渗透策略</h2>
<p class="d-sub">GTM 策略制定 · 全域营销规划</p>
<div class="d-meta"><span>GTM策略</span><span>渠道规划</span><span>私域运营</span></div>
<iframe src="projects/kitchen.pdf" style="width:100%;min-height:85vh;border:none;margin-top:16px"></iframe>
`,
culture: `
<h2>文化机构全域传播诊断</h2>
<p class="d-sub">新媒体矩阵分析 · 传播策略诊断</p>
<div class="d-meta"><span>新媒体矩阵</span><span>传播策略</span><span>内容分析</span><span>平台诊断</span></div>
<iframe src="projects/culture.pdf" style="width:100%;min-height:85vh;border:none;margin-top:16px"></iframe>
`,

challenge: `
<h2>比亚迪建厂推迟——国际政治经济学透视</h2>
<p class="d-sub">北京大学第三十四届"挑战杯"一等奖（校级终审）· 项目负责人 · 4.5万字</p>
<div class="d-meta"><span>国际政治经济学</span><span>案例研究</span><span>4.5万字</span><span>团队领导</span></div>
<iframe src="projects/challenge.html" style="width:100%;min-height:80vh;border:none;margin-top:16px"></iframe>
`,


};