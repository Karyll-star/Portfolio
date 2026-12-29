/**
 * me.karyll.fun 作品集数据中心（中文版）
 *
 * 图床说明：
 * - 所有封面图（cover）、详情图（gallery）与演示视频（video）均统一使用 Cloudflare 图床外链。
 * - 将图片上传到 Cloudflare 图床后，直接填入对应的完整 https:// URL 即可生效。
 * - 在 URL 留空期间，站点会自动渲染排版封面，保持视觉完整；访问 index.html?audit=1 可查看双机补图进度。
 */

window.PORTFOLIO_DATA = {
    meta: {
        imageHostBase: "https://img.karyll.fun/",
        imageHostNote: "Cloudflare 图床（https://img.karyll.fun/）",
        lang: "zh-CN"
    },

    categories: [
        "全部",
        "AI 与全栈",
        "XR 与软硬结合",
        "工业与 UI/UX"
    ],

    projects: [
        /* ==================== T1 首页核心主打（7 项） ==================== */
        {
            id: "01",
            slug: "arlib",
            tier: "T1",
            category: "XR 与软硬结合",
            theme: "cobalt",
            title: "智慧图书馆 AR 导航（ARlib）",
            subtitle: "高校图书馆 AR 实景找书导航与阅读互动一体化应用",
            period: "2024.05 – 2025.12",
            role: "负责人 & 总策划（4 人跨学科团队）",
            badge: "国家级大创项目",
            badgeTone: "gold",
            tags: ["Unity AR", "React Native + Expo", "室内导航", "产品策划"],
            summary: "面向高校图书馆找书效率低与阅读互动不足的痛点，整合 AR 实景找书导航、图书检索、AI 推荐与交流区，统筹跨学科团队完成多版 Unity 室内导航工程、校园建图与商业路演。",
            metrics: [
                { label: "项目级别", value: "国家级大创" },
                { label: "团队角色", value: "负责人 / 总策划" },
                { label: "工程迭代", value: "ARlib 01–03 多版" }
            ],
            details: {
                problem: "高校图书馆藏书量大、排架编号抽象，学生找书耗时长且缺乏基于同本书/同领域的深度阅读互动。",
                approach: "负责整体产品定义、信息架构与跨学科推进；联合开发基于 Unity AR 搭建校园实景建图与室内导航原型，并结合 React Native + Expo 探索移动端检索、AI 推荐与社区交流闭环。",
                outcome: "完成多轮 Unity AR 工程迭代、中期检查与商业计划书，产出分级路演材料与实景导航测试视频。"
            },
            cover: "https://img.karyll.fun/file/1798521106553_arlib-cover-v2.webp",
            collage: {
                main: "https://img.karyll.fun/file/1798519362573_arlib-cover.webp",
                sub: "https://img.karyll.fun/file/1798519370062_arlib-02-ar-mobile.webp",
                label: "Unity AR · EasyAR Mega",
                value: "图书馆实景三维建图与导航"
            },
            gallery: [
                {
                    url: "https://img.karyll.fun/file/1798519362573_arlib-cover.webp",
                    caption: "Unity + EasyAR Mega 图书馆实景三维建图与空间节点标注"
                },
                {
                    url: "https://img.karyll.fun/file/1798519360433_arlib-01-ui.webp",
                    caption: "Smart Library AR 移动端核心界面（首页 / AI 荐书 3.0 / 讨论区 / 个人中心）"
                },
                {
                    url: "https://img.karyll.fun/file/1798519370062_arlib-02-ar-mobile.webp",
                    caption: "实景 AR 虚拟向导界面原型与 Unity 室内路径小地图实测"
                },
                {
                    url: "https://img.karyll.fun/file/1798519367395_arlib-03-floorplan-wide.webp",
                    caption: "华东理工大学图书馆五楼空间测绘与书架区域建图底图"
                }
            ],
            video: "https://img.karyll.fun/file/1798519380164_arlib-demo.mp4",
            links: [],
            sourceHost: "karyll-x + karyll-z",
            mediaTodo: ""
        },
        {
            id: "02",
            slug: "healaura",
            tier: "T1",
            category: "XR 与软硬结合",
            theme: "violet",
            title: "HealAura — 沉浸式 VR 心理疗愈应用",
            subtitle: "正念冥想与游戏化情绪宣泄结合的 VR 数字疗愈空间",
            period: "2025.03 – 2025.05",
            role: "3D 产品设计师实习生（设计组原型设计）",
            badge: "耶鲁线上实习",
            badgeTone: "gold",
            tags: ["VR", "Unity", "Blender", "AIGC 辅助原型", "心理健康"],
            summary: "结合正念冥想与游戏化情绪宣泄（如挥剑斩竹林）构建沉浸式 VR 心理疗愈体验；负责软件内容与 3D 场景交互原型设计，运用多模态 AIGC 加速概念可视化，并联合耶鲁多学院完成测试。",
            metrics: [
                { label: "项目背书", value: "耶鲁线上实习" },
                { label: "交付产出", value: "中英策划 + 3D 资产" },
                { label: "验证阶段", value: "多学院联合测试" }
            ],
            details: {
                problem: "传统文字或音频冥想工具难以让高压群体快速进入沉浸状态，缺少安全、具象的情绪宣泄通道。",
                approach: "参与 MVP 3.0（28 页）与 25 页游戏策划机制共创，负责「竹韵禅林」等 3D 疗愈空间动态交互参数与 Blender/Unity PBR 场景资产搭建（21 份源工程、3 套标准化资产包），结合 SD、Midjourney、Runway、可灵与 Sora 快速产出 26 张概念参考验证多套氛围方案。",
                outcome: "交付含 4K PBR 贴图的 3 套 Unity 场景资产包（共 425 个文件 / 1.18 GB）与三档 FBX 模型，梳理四大视觉素材总览架构，2025 年 5 月联合耶鲁多学院完成用户测试反馈迭代。"
            },
            cover: "https://img.karyll.fun/file/1798522129206_healaura-cover.webp",
            collage: {
                main: "https://img.karyll.fun/file/1798522132494_healaura-01-bamboo-sword.webp",
                sub: "https://img.karyll.fun/file/1798522130697_healaura-03-bridge.webp",
                label: "Unity VR · Blender 3D",
                value: "竹韵禅林疗愈与多学院测试"
            },
            gallery: [
                {
                    url: "https://img.karyll.fun/file/1798522132494_healaura-01-bamboo-sword.webp",
                    caption: "「竹韵禅林」核心情绪宣泄场景：VR 竹林剑舞与光效反馈概念视觉"
                },
                {
                    url: "https://img.karyll.fun/file/1798522133921_healaura-02-bamboo-path.webp",
                    caption: "正念冥想入场路径：晨雾竹林光斑与呼吸同频视觉探索"
                },
                {
                    url: "https://img.karyll.fun/file/1798522130697_healaura-03-bridge.webp",
                    caption: "疗愈终章场景：月夜发光竹桥与水面光波共鸣氛围设计"
                },
                {
                    url: "https://img.karyll.fun/file/1798522128470_healaura-04-asset-arch.webp",
                    caption: "HealAura 3D 场景、道具、UI 与动效视觉资产总览架构"
                }
            ],
            video: "",
            links: [],
            sourceHost: "karyll-x + karyll-z",
            mediaTodo: ""
        },
        {
            id: "03",
            slug: "handtalk-ai",
            tier: "T1",
            category: "AI 与全栈",
            theme: "indigo",
            title: "HandTalk AI — 无障碍手语实时识别与听障定量研究",
            subtitle: "双群体统计建模 × 连续手语流式识别 × LLM 后处理闭环",
            period: "2026.05 – 2026.07",
            role: "定量用户研究 & 算法原型改造",
            badge: "研究 + 算法全闭环",
            badgeTone: "gold",
            tags: ["PyTorch", "FastAPI", "Nuxt 3", "LLM 后处理", "SPSS / 线性回归"],
            summary: "围绕聋哑人与听人跨群体沟通痛点，先完成双群体定量问卷与多元线性回归分析，再构建连续手语实时识别与 BGE 语义检索管道，叠加 LLM 后处理优化无语境断句与成句连贯性。",
            metrics: [
                { label: "调研样本", value: "N = 133（双群体）" },
                { label: "回归拟合", value: "Adj. R² = 0.646" },
                { label: "识别链路", value: "CNN+BiLSTM+CTC+LLM" }
            ],
            details: {
                problem: "听障与听人日常高频沟通存在语义割裂；现有端到端手语识别模型在连续流式场景下易出现词序生硬与无语境累积误差。",
                approach: "前期采集聋哑人（N=72）与听人（N=61）双群体数据，以多元线性回归验证视觉提示与文字点单接受度对设备采纳的显著影响；工程侧基于 ResNet18 + 1D-CNN + BiLSTM + CTC 搭建流式识别，配合 BGE 中文语义检索与 LLM 后处理层完成自然成句。",
                outcome: "形成从实证研究到 FastAPI + Nuxt 3 实时翻译原型的完整闭环，留有增量训练、自定义数据集与实时演示录屏。"
            },
            cover: "https://img.karyll.fun/file/1798522124971_handtalk-cover.webp",
            collage: {
                main: "https://img.karyll.fun/file/1798522132177_handtalk-04-arch.webp",
                sub: "https://img.karyll.fun/file/1798524627520_handtalk-05-regression.webp",
                label: "PyTorch · FastAPI · Nuxt 3",
                value: "N=133 回归验证 × 实时手语识别"
            },
            gallery: [
                {
                    url: "https://img.karyll.fun/file/1798522127965_handtalk-01-realtime.webp",
                    caption: "Nuxt 3 实时摄像头手语识别界面（95% 置信度实时输出）"
                },
                {
                    url: "https://img.karyll.fun/file/1798522126659_handtalk-02-video.webp",
                    caption: "视频手语批量上传与 CTC 整段翻译交互界面"
                },
                {
                    url: "https://img.karyll.fun/file/1798522131969_handtalk-03-finetune.webp",
                    caption: "自定义手语词条增量训练与 CTC-BiLSTM 调参实录（Train Token Acc 86.6%）"
                },
                {
                    url: "https://img.karyll.fun/file/1798522132177_handtalk-04-arch.webp",
                    caption: "从 N=133 双群体定量研究到实时识别与 LLM 润色的全链路架构"
                },
                {
                    url: "https://img.karyll.fun/file/1798524627520_handtalk-05-regression.webp",
                    caption: "jamovi 双群体多元线性回归实证原表（听人 N=61 Adj. R²=0.646；听障 N=72 Adj. R²=0.548，p < .001）"
                }
            ],
            video: "https://img.karyll.fun/file/1798522136706_handtalk-demo.mp4",
            links: [],
            sourceHost: "karyll-x + karyll-z",
            mediaTodo: ""
        },
        {
            id: "04",
            slug: "knowledge-network",
            tier: "T1",
            category: "AI 与全栈",
            theme: "slate",
            title: "知识网络白板 + 每日 AI 早晚报系统",
            subtitle: "信息抓取、图谱共现与 Obsidian 双向同步的个人 AI 知识工程",
            period: "2026.12",
            role: "独立设计 & 全栈开发",
            badge: "持续运行中",
            badgeTone: "gold",
            tags: ["AI Agent", "全栈 Web", "知识图谱", "Obsidian 同步", "自动化推送"],
            summary: "独立构建的 AI 信息追踪与知识沉淀系统，将每日 AI 早晚报自动抓取/微信推送与无限白板时间轴、知识拼图、关系共现数据库串联，并打通 GitHub Actions 到 Obsidian 库的自动同步。",
            metrics: [
                { label: "工作流", value: "抓取 → 归纳 → 同步" },
                { label: "交互形态", value: "无限白板 + 知识拼图" },
                { label: "数据闭环", value: "Obsidian 双向同步" }
            ],
            details: {
                problem: "AI 领域信息密度极高，碎片化阅读难以沉淀成长期可检索、可关联的知识网络。",
                approach: "搭建自动化早晚报抓取与摘要推送管线，前端构建支持时间轴与词条共现关系的无限白板，后端结合 Workers / 数据接口与 GitHub Actions 将新增词条与条目定时回写至本地 Obsidian 知识库。",
                outcome: "已在日常稳定运行，实现从外部前沿资讯到个人本地知识库的低摩擦闭环沉淀。"
            },
            cover: "https://img.karyll.fun/file/1798525574910_kn-cover-v2.webp",
            collage: {
                main: "https://img.karyll.fun/file/1798524619019_kn-02-puzzle.webp",
                sub: "https://img.karyll.fun/file/1798524623640_kn-03-timeline.webp",
                label: "AI Agent · 知识图谱",
                value: "98 词条拼图 × Obsidian 双向同步"
            },
            gallery: [
                {
                    url: "https://img.karyll.fun/file/1798524614399_kn-cover.webp",
                    caption: "知识拼图与「关注榜」侧边栏联动视图（按关注次数实时追踪核心技术词条）"
                },
                {
                    url: "https://img.karyll.fun/file/1798524619914_kn-01-overview.webp",
                    caption: "无限白板全览视图：左侧层级知识拼图与右侧多日早晚报时间轴联动"
                },
                {
                    url: "https://img.karyll.fun/file/1798524619019_kn-02-puzzle.webp",
                    caption: "知识拼图（98 词条按领域层级打包，圆面积随关注度动态生长并自动连线共现）"
                },
                {
                    url: "https://img.karyll.fun/file/1798524623640_kn-03-timeline.webp",
                    caption: "竖直时间轴与 AI 全面版早报 / 技术提问卡片流（同步回写 Obsidian 知识库）"
                }
            ],
            video: "",
            links: [
                { label: "打开知识网络白板", url: "https://knowledge-network.karyllddx.workers.dev/" }
            ],
            sourceHost: "karyll-x",
            mediaTodo: ""
        },
        {
            id: "05",
            slug: "xiaoshi-edge-ai",
            tier: "T1",
            category: "AI 与全栈",
            theme: "emerald",
            title: "「小食」— 端侧个人健康饮食助手",
            subtitle: "Qwen 0.5B LoRA 微调、llama.cpp 本地部署与推理性能监控",
            period: "2025.07 – 2025.08",
            role: "端侧微调 & 监控工具开发",
            badge: "Datawhale 夏令营实战",
            badgeTone: "gold",
            tags: ["LoRA 微调", "Qwen 0.5B", "llama.cpp", "Ollama", "Plotly"],
            summary: "围绕个人饮食隐私保护与本地低成本推理需求，基于营养数据集完成 Qwen1.5-0.5B LoRA 微调、权重合并与 llama.cpp 端侧部署验证，并独立开发 Ollama GPU/CPU 推理性能监控与 Plotly 可视化工具。",
            metrics: [
                { label: "基座模型", value: "Qwen1.5-0.5B" },
                { label: "部署方式", value: "LoRA + llama.cpp" },
                { label: "配套工具", value: "GPU/CPU 实时监控" }
            ],
            details: {
                problem: "健康饮食记录涉及敏感个人数据，云端 API 存在隐私顾虑与持续调用成本。",
                approach: "整理营养领域指令数据集，编写训练与合并脚本（ss_train.py、merge_lora.py）完成轻量模型微调与本地推理验证；同步构建 monitor.py 与 htmldatashow.py 采集本地推理时的显存、算力与吞吐曲线。",
                outcome: "验证了 0.5B 级别端侧小模型在垂直饮食问答场景的可用性，沉淀一套可复用的本地推理性能观测报告工具。"
            },
            cover: "https://img.karyll.fun/file/1798522136274_xiaoshi-cover.webp",
            collage: {
                main: "https://img.karyll.fun/file/1798522130295_xiaoshi-01-lora-loss.webp",
                sub: "https://img.karyll.fun/file/1798522132342_xiaoshi-02-gpu-monitor.webp",
                label: "Qwen 0.5B LoRA · llama.cpp",
                value: "Eval Loss 0.104 × GPU 推理监控"
            },
            gallery: [
                {
                    url: "https://img.karyll.fun/file/1798522130295_xiaoshi-01-lora-loss.webp",
                    caption: "Qwen1.5-0.5B 营养对话模型 LoRA 微调收敛实测曲线（Eval Loss 0.104）"
                },
                {
                    url: "https://img.karyll.fun/file/1798522132342_xiaoshi-02-gpu-monitor.webp",
                    caption: "Ollama 本地推理 GPU/CPU 占用率与显存双轴性能监控报告"
                },
                {
                    url: "https://img.karyll.fun/file/1798522135592_xiaoshi-03-pipeline.webp",
                    caption: "端侧健康饮食助手训练、权重合并、llama.cpp 部署与监控全链路"
                }
            ],
            video: "",
            links: [],
            sourceHost: "karyll-z",
            mediaTodo: ""
        },
        {
            id: "06",
            slug: "futuotuo",
            tier: "T1",
            category: "XR 与软硬结合",
            theme: "amber",
            title: "福妥妥 — 车载儿童安全监测预警设备",
            subtitle: "降低家庭自驾分心风险的外挂式车载智能安全终端",
            period: "2025.08 – 2025.09",
            role: "团队核心成员（产品与外观设计）",
            badge: "福特优行国赛二等奖",
            badgeTone: "gold",
            tags: ["智能硬件", "车载安全", "产品设计", "AIGC 外观探索", "商业可行性"],
            summary: "聚焦家庭自驾过程中家长频繁回头照看儿童导致的驾驶分心痛点，设计兼顾低成本、车内安装兼容性与温和交互预警的外挂式智能监测终端方案，获 2025 福特优行创新挑战赛国赛二等奖。",
            metrics: [
                { label: "竞赛成绩", value: "国赛二等奖" },
                { label: "核心场景", value: "家庭自驾防分心" },
                { label: "交付内容", value: "商业方案 + 外观渲染" }
            ],
            details: {
                problem: "有娃家庭自驾出行时，驾驶员回头确认后排儿童状态极易造成视线脱离路面，现有后装方案成本高或交互干扰强。",
                approach: "从真实用车动线出发拆解状态识别与分级提醒机制，兼顾装机成本与后装普及性，并运用 Krita 与 AI 绘画工作流迭代产品形态与车内融合视觉。",
                outcome: "完成完整商业可行性论证、决赛答辩方案与外观渲染图（futuotuo.png），斩获 2025 福特优行创新挑战赛全国二等奖。"
            },
            cover: "https://img.karyll.fun/file/1798522125984_futuotuo-cover.webp",
            collage: {
                main: "https://img.karyll.fun/file/1798522126807_futuotuo-02-studio.webp",
                sub: "https://img.karyll.fun/file/1798522125667_futuotuo-01-exploded.webp",
                label: "智能硬件 · 车载安全",
                value: "外挂式监测终端与结构爆炸图"
            },
            gallery: [
                {
                    url: "https://img.karyll.fun/file/1798522125667_futuotuo-01-exploded.webp",
                    caption: "福妥妥整机结构爆炸图：外壳、广角镜头、红外传感、主控 PCB 与头枕支架"
                },
                {
                    url: "https://img.karyll.fun/file/1798522126807_futuotuo-02-studio.webp",
                    caption: "外挂式车载儿童监测终端 3D 外观渲染与圆角一体化造型"
                },
                {
                    url: "https://img.karyll.fun/file/1798522128657_futuotuo-03-incar.webp",
                    caption: "前排头枕背挂实车安装场景：实时看护后排儿童、避免回头分心驾驶"
                },
                {
                    url: "https://img.karyll.fun/file/1798522128415_futuotuo-04-keyvisual.webp",
                    caption: "2025 福特优行创新挑战赛决赛主视觉海报（全国二等奖）"
                }
            ],
            video: "",
            links: [],
            sourceHost: "karyll-x + karyll-z",
            mediaTodo: ""
        },
        {
            id: "07",
            slug: "tidewater-fishing",
            tier: "T1",
            category: "AI 与全栈",
            theme: "teal",
            title: "「潮汐归途 / 荒岛钓鱼」产品系统与多端游戏原型",
            subtitle: "创业商业系统策划 × H5/微信小程序 × WebGPU 二次开发",
            period: "2026.09 – 2026.12",
            role: "技术研发负责人（CTO）｜前后端架构、多端游戏原型与演示控制台",
            badge: "商业 + 多端双版本",
            badgeTone: "gold",
            tags: ["产品系统", "WebGPU / WGSL", "Canvas 2D", "微信小程序", "商业运营"],
            summary: "围绕轻量小游戏团队「微趣互娱」完成全链路设计：既输出 800 万三年资金策划、投流宣发与 6 套交互展示页，也落地自研 H5/微信小程序版与基于 MIT 开源 WebGPU 二次改造的中文荒岛主线双版本。",
            metrics: [
                { label: "商业展示", value: "6 套交互 HTML 页" },
                { label: "游戏原型", value: "自研 + WebGPU 二改" },
                { label: "多端适配", value: "H5 / 微信小游戏" }
            ],
            details: {
                problem: "轻量小游戏项目往往只停留在纸面商业计划，缺少可玩核心循环验证与商业化变现结构联动。",
                approach: "商业侧梳理三年资金、抖音投流、达人宣发与 4→7→9 人组织演进；产品侧实现抛竿、张力收线、换物资修船、Boss 开岛主循环，并基于开源 MIT 项目 tidewater 改造三岛主线、触屏控制及广告/内购适配层，同步打包 Canvas 2D 微信小游戏版。",
                outcome: "交付完整商业系统交互控制台与两套可运行游戏原型，担任团队技术研发负责人（CTO），负责前后端开发、系统架构、数据系统与多端原型落地。"
            },
            cover: "https://img.karyll.fun/file/1798525582998_tidewater-cover-v2.webp",
            collage: {
                main: "https://img.karyll.fun/file/1798524621883_tidewater-cover.webp",
                sub: "https://img.karyll.fun/file/1798524620215_tidewater-02-h5game.webp",
                label: "WebGPU · 微信小程序",
                value: "CTO 技术研发 × 双版本可玩原型"
            },
            gallery: [
                {
                    url: "https://img.karyll.fun/file/1798524621883_tidewater-cover.webp",
                    caption: "「潮汐归途」WebGPU 3D 海岛 / 轻量触屏双入口主界面（中文主线二次改造版）"
                },
                {
                    url: "https://img.karyll.fun/file/1798524619361_tidewater-01-console.webp",
                    caption: "「荒岛钓鱼求生」7 模块交互式项目汇报演示控制台总览"
                },
                {
                    url: "https://img.karyll.fun/file/1798524620215_tidewater-02-h5game.webp",
                    caption: "「潮汐手记」自研单机版 H5 / 微信小程序原型（抛竿、交易、背包与 Boss 航路）"
                },
                {
                    url: "https://img.karyll.fun/file/1798524624299_tidewater-03-budget.webp",
                    caption: "800 万元三财年资金总盘、预算释放节奏与 ECharts 交互可视化看板"
                },
                {
                    url: "https://img.karyll.fun/file/1798524623657_tidewater-04-org.webp",
                    caption: "三年组织架构演进（4→7→9 人前台 + 共享中台）与技术研发部职责分工"
                }
            ],
            video: "",
            links: [],
            sourceHost: "karyll-x",
            mediaTodo: ""
        },

        /* ==================== T2 分类精选（10 项） ==================== */
        {
            id: "08",
            slug: "logistics-car",
            tier: "T2",
            category: "XR 与软硬结合",
            theme: "slate",
            title: "智能物流搬运小车",
            subtitle: "STM32F103 + OpenMV 机器视觉 + 闭环步进全栈机电系统",
            period: "2025.01 – 2025.03",
            role: "硬件 / 控制与竞赛调试",
            badge: "上海市工训赛二等奖",
            badgeTone: "gold",
            tags: ["STM32F103", "OpenMV 视觉", "闭环步进", "PCB 设计", "学术论文"],
            summary: "面向智能物流搬运赛道设计自主识别与精准搬运小车，以 STM32F103RCT6 为主控、TB6612 与 ZDT 闭环步进驱动，结合 OpenMV 视觉识别、串口屏交互、自绘 PCB 与定稿论文。",
            metrics: [
                { label: "竞赛荣誉", value: "上海工训赛二等奖" },
                { label: "核心架构", value: "STM32 + OpenMV" },
                { label: "沉淀产出", value: "自绘 PCB + 论文" }
            ],
            details: {
                problem: "赛道任务要求小车在有限时间内完成扫码/色块识别、精准对位抓取与长距离稳态搬运。",
                approach: "采用 STM32F103RCT6 主控搭配 ZDT 闭环步进与 TB6612 驱动，使用 OpenMV 执行视觉定位并通过自定义串口协议与主控通信，配备 Nextion 串口屏与 OLED 辅助现场调参。",
                outcome: "获第十四届上海市大学生工程实践与创新能力大赛二等奖，完整留存自绘 PCB、视觉脚本、结构渲染与学术论文。"
            },
            cover: "https://img.karyll.fun/file/1798531334747_logistics-cover.webp",
            gallery: [
                {
                    url: "https://img.karyll.fun/file/1798531341159_logistics-01-cad.webp",
                    caption: "整车三维机械装配设计：麦克纳姆轮底盘、升降机械臂、旋转料盘与 OpenMV 视觉模组"
                },
                {
                    url: "https://img.karyll.fun/file/1798531337604_logistics-02-openmv.webp",
                    caption: "OpenMV LAB 颜色空间物料识别与机械爪居中抓取实测画面"
                },
                {
                    url: "https://img.karyll.fun/file/1798531338436_logistics-03-fea.webp",
                    caption: "底盘结构有限元（Von Mises）静力学应力校核分析"
                },
                {
                    url: "https://img.karyll.fun/file/1798531341811_logistics-04-wiring.webp",
                    caption: "STM32F103RCT6 主控引脚分配、闭环步进（PUL/DIR/EN）与串口/OLED 硬件接线架构"
                }
            ],
            video: "",
            links: [],
            sourceHost: "karyll-x + karyll-z",
            mediaTodo: ""
        },
        {
            id: "09",
            slug: "poi-evaluator",
            tier: "T2",
            category: "AI 与全栈",
            theme: "cobalt",
            title: "社区服务设计 POI 量化筛选与评估工具",
            subtitle: "高德 API / MCP Server 驱动的自动化空间选址流水线",
            period: "2026.03",
            role: "独立开发",
            badge: "服务设计 × 数据工程",
            tags: ["Python", "高德 API / MCP", "SQLite", "Web 查看器", "量化评估"],
            summary: "针对社区服务设计前期人工查地图效率低、主观性强的问题，开发自动化空间数据评估流水线，支持批量地理编码、三层半径 POI 抓取、六维加权评分与本地 Web 查看器回写 SQLite。",
            metrics: [
                { label: "空间采样", value: "200 / 300 / 450m" },
                { label: "评分模型", value: "六维加权 + 硬淘汰" },
                { label: "数据落盘", value: "CSV + SQLite + Web" }
            ],
            details: {
                problem: "社区更新与服务设计选址前期常依赖人工踩点或零散查地图，候选社区横向对比成本高且缺乏量化依据。",
                approach: "用 Python 构建 pipeline.py，支持直连高德 API 或经 mcprouter 调用高德 MCP Server，按三层半径抓取周边设施并执行六维加权评分，生成全量 SQLite 数据库与支持行内编辑回写的本地 Web 查看器。",
                outcome: "把原本耗费数天的候选点筛查压缩至分钟级自动输出，为设计决策提供可复现的数据底座。"
            },
            cover: "https://img.karyll.fun/file/1798528270094_poi-cover.webp",
            gallery: [
                {
                    url: "https://img.karyll.fun/file/1798528277821_poi-01-viewer.webp",
                    caption: "本地 SQLite Web 查看器：目标排名、161 条 POI 命中明细、分页筛选、CSV 导出与双击行内编辑回写"
                },
                {
                    url: "https://img.karyll.fun/file/1798528276769_poi-02-scores.webp",
                    caption: "六维加权评分明细表（上海市奉贤区一号新村实测总分 3.95，逐项附命中证据与距离）"
                },
                {
                    url: "https://img.karyll.fun/file/1798528275149_poi-03-pipeline.webp",
                    caption: "高德 API / MCP 自动化空间选址流水线架构、六维权重实测分布与三层半径统计（823 条全量 POI）"
                }
            ],
            video: "",
            links: [],
            sourceHost: "karyll-x + karyll-z",
            mediaTodo: ""
        },
        {
            id: "10",
            slug: "cloudmate-travel",
            tier: "T2",
            category: "AI 与全栈",
            theme: "teal",
            title: "云旅搭子（CloudMate-Travel）全栈应用",
            subtitle: "场景化流式对话与实时语音陪伴的轻量文旅 Web Demo",
            period: "2026.02 – 2026.03",
            role: "全栈原型 & 美术动效协同",
            badge: "黑客松完整工程",
            tags: ["Vue 3 + Vite", "Flask", "GLM-4-Flash", "GLM-Realtime", "Lottie"],
            summary: "黑客松「云旅行 + AI 旅游搭子」完整前后端工程，基于智谱 GLM-4-Flash 与 GLM-Realtime-Flash 实现云南多景点场景切换、流式文字对话与实时语音通话，探索轻量数字疗愈。",
            metrics: [
                { label: "前端架构", value: "Vue 3 + Lottie" },
                { label: "模型能力", value: "文字流式 + 实时语音" },
                { label: "体验场景", value: "湖畔 / 森林 / 梯田" }
            ],
            details: {
                problem: "都市高压人群渴望获得低成本的「在路上」情绪陪伴，但传统图文攻略缺乏实时互动与情绪价值。",
                approach: "构建 Vue 3 + Flask 前后端分离架构，接入智谱文字流式与实时语音接口，按云南民宿湖畔、森林栈道、元阳梯田等场景注入差异化提示词与角色设定，叠加 Lottie 动效增强氛围。",
                outcome: "在黑客松周期内跑通完整文字与语音交互链路，沉淀一套可复用的人物美术与场景交互模板。"
            },
            cover: "https://img.karyll.fun/file/1798531341206_cloudmate-cover.webp",
            gallery: [
                {
                    url: "https://img.karyll.fun/file/1798531334268_cloudmate-01-forest.webp",
                    caption: "云南「森林湖畔」沉浸式云旅行背景场景美术资产"
                },
                {
                    url: "https://img.karyll.fun/file/1798531336597_cloudmate-02-scenes.webp",
                    caption: "多景点场景切换（洱海 / 大理古城 / 翠湖公园）与原创云南 AI 旅伴角色立绘"
                }
            ],
            video: "",
            links: [],
            sourceHost: "karyll-x + karyll-z",
            mediaTodo: ""
        },
        {
            id: "11",
            slug: "web-matrix",
            tier: "T2",
            category: "AI 与全栈",
            theme: "indigo",
            title: "个人 Web 产品与工具矩阵",
            subtitle: "karyll-blog 全栈博客 × 709 寝室宇宙工具站",
            period: "2025 – 2026",
            role: "独立设计与全栈开发",
            badge: "多站点持续演进",
            tags: ["Next.js", "Sanity / Neon", "Clerk / Redis", "GitHub Actions", "Canvas"],
            summary: "独立构建并维护多套创意 Web 产品：包括集成 Sanity CMS、Clerk、Neon PostgreSQL 与 Upstash Redis 的全栈博客 karyll-blog，以及含华理宿舍电费自动监控预警与 FPS Aim 训练营的 709 寝室宇宙。",
            metrics: [
                { label: "博客架构", value: "Next.js + Neon + Redis" },
                { label: "自动化工具", value: "宿舍电费 Actions 预警" },
                { label: "交互实验", value: "Pointer Lock 瞄准训练" }
            ],
            details: {
                problem: "希望把个人技术写作、日常校园痛点与前端交互实验统一沉淀为可长期访问的真实线上产品。",
                approach: "博客采用 Next.js App Router + Sanity 无头 CMS + Drizzle/Neon 评论留言板 + Upstash 限流与 Resend 邮件订阅；工具站集成定时抓取华理宿舍电量并推送告急的 Actions 流水线，以及基于 Canvas 与 Pointer Lock API 的网页瞄准训练器。",
                outcome: "多个站点稳定上线运行，覆盖内容系统、自动化运维与浏览器原生交互 API 实战。"
            },
            cover: "https://img.karyll.fun/file/1798531115723_webmatrix-cover.webp",
            gallery: [
                {
                    url: "https://img.karyll.fun/file/1798531114179_webmatrix-01-showcase.webp",
                    caption: "个人站点矩阵总览：karyll-blog 全栈博客、me.karyll.fun 作品集与 709 寝室宇宙"
                },
                {
                    url: "https://img.karyll.fun/file/1798531109729_webmatrix-02-arch.webp",
                    caption: "全栈生产技术栈与三大核心模块：Next.js + Neon 博客、Actions 电费预警与 FPS Aim 训练营"
                }
            ],
            video: "",
            links: [
                { label: "访问 karyll-blog", url: "https://blog.karyll.fun/" }
            ],
            sourceHost: "karyll-x + karyll-z",
            mediaTodo: ""
        },
        {
            id: "12",
            slug: "rising-auto-vr",
            tier: "T2",
            category: "XR 与软硬结合",
            theme: "violet",
            title: "飞凡汽车 Pico 4 VR 沉浸式座舱体验原型",
            subtitle: "智能座舱 HUD 导航、换电与安全场景的虚实融合 VR 体验",
            period: "2025.03 – 2025.05",
            role: "VR 交互设计与 3D 场景协同",
            badge: "5 版 Pico 4 真机 APK",
            tags: ["Pico 4 VR", "Unity APK", "Blender", "智能座舱 HUD", "汽车体验"],
            summary: "围绕飞凡 F7 打造「现实与虚拟融合」的 VR 驾驶与产品亮点体验，涵盖 HUD 可视化导航、防颠簸/横风/危险警告与换电场景，交付完整 Blender 车模场景与 5 版可安装 Pico 4 真机 APK。",
            metrics: [
                { label: "目标硬件", value: "Pico 4 VR 一体机" },
                { label: "真机交付", value: "5 版迭代 APK" },
                { label: "体验模块", value: "HUD / 险情 / 换电" }
            ],
            details: {
                problem: "线下静态看车难以直观感受智能座舱 HUD、底盘防颠簸及换电等核心卖点。",
                approach: "基于 Blender 搭建飞凡 F7 车模与道路环境资产，在 Unity 中设计座舱第一视角交互流程、险情警示动效与沉浸式空间音效，多轮真机打包调试舒适度。",
                outcome: "稳定输出 5 个迭代版 Pico 4 安装包，完整跑通沉浸式汽车亮点展示链路。"
            },
            cover: "https://img.karyll.fun/file/1798531343500_risingauto-cover.webp",
            gallery: [
                {
                    url: "https://img.karyll.fun/file/1798531341013_risingauto-01-story.webp",
                    caption: "Pico 4 VR 座舱体验《一场暴雨的回声》四幕叙事分镜与多感官交互架构"
                },
                {
                    url: "https://img.karyll.fun/file/1798531337458_risingauto-02-city.webp",
                    caption: "Blender 城市雨夜道路与车辆环境三维场景渲染资产"
                }
            ],
            video: "",
            links: [],
            sourceHost: "karyll-z",
            mediaTodo: ""
        },
        {
            id: "13",
            slug: "rokit-ar",
            tier: "T2",
            category: "XR 与软硬结合",
            theme: "cobalt",
            title: "AR 实景弹幕 / Emoji-travel",
            subtitle: "面向 Rokit AR 眼镜的空间定位社交与手势交互原型",
            period: "2024.07 – 2024.11",
            role: "产品实现负责人",
            badge: "Rokit 高校 AR 挑战赛",
            tags: ["Unity 6", "AR 眼镜", "手势追踪", "空间社交", "APK 原型"],
            summary: "面向 Rokit AR 眼镜打造实景空间社交体验，围绕实景锚点与 3D 弹幕渲染设计自然手势交互，基于 Unity 6 完成多轮迭代打包与真机验证。",
            metrics: [
                { label: "开发引擎", value: "Unity 6" },
                { label: "交互方式", value: "空间定位 + 手势追踪" },
                { label: "真机产物", value: "多版 APK + 实测视频" }
            ],
            details: {
                problem: "传统二维弹幕局限于屏幕平面，在 AR 眼镜佩戴场景下缺少与物理空间锚定的社交表达方式。",
                approach: "负责原型搭建与开发协同，基于 Unity 6 集成手势追踪与 3D 弹幕空间渲染逻辑，先后迭代 Emoji-travel、handtrackertest、Tripal 等真机测试包。",
                outcome: "在 AR 眼镜真机跑通手势触发与空间弹幕展示，沉淀完整源码仓库与真机实拍视频。"
            },
            cover: "https://img.karyll.fun/file/1798531216349_rokit-cover.webp",
            gallery: [
                {
                    url: "https://img.karyll.fun/file/1798531218435_rokit-01-spatial.webp",
                    caption: "Rokit AR 眼镜第一视角：物理空间内悬浮 3D 表情与实景锚定弹幕"
                },
                {
                    url: "https://img.karyll.fun/file/1798531211790_rokit-02-interaction.webp",
                    caption: "Unity 6 + Rokid UXR SDK 空间手势追踪与 3D 弹幕交互实测"
                },
                {
                    url: "https://img.karyll.fun/file/1798531211967_rokit-03-demo.webp",
                    caption: "多版迭代真机 APK（Emoji-travel / handtrackertest / Tripal）实景演示画面"
                }
            ],
            video: "https://img.karyll.fun/file/1798531226406_rokit-demo.mp4",
            links: [],
            sourceHost: "karyll-x + karyll-z",
            mediaTodo: ""
        },
        {
            id: "14",
            slug: "zhangjiang-aigc",
            tier: "T2",
            category: "工业与 UI/UX",
            theme: "amber",
            title: "张江数链元宇宙创新大赛 AIGC 视觉作品",
            subtitle: "多工具协同的 AIGC 图像与动态影像创作工作流",
            period: "2024.11",
            role: "AIGC 视觉工作流与成片制作",
            badge: "铂金奖（第一名）",
            badgeTone: "gold",
            tags: ["AIGC", "ComfyUI / SD", "Midjourney", "Runway / Sora", "视频成片"],
            summary: "全流程协同运用 Stable Diffusion、ComfyUI、Midjourney、Runway、Sora 与即梦等工具完成元宇宙主题视觉与影像短片创作，获张江数链元宇宙创新大赛铂金奖（第一名）。",
            metrics: [
                { label: "比赛名次", value: "铂金奖（第一名）" },
                { label: "工具链", value: "SD / ComfyUI / 视频生成" },
                { label: "交付成果", value: "决赛成片 + 答辩 PPT" }
            ],
            details: {
                problem: "单一生成模型在角色一致性、镜头连贯度与光影控制上难以直接满足竞赛级影像叙事标准。",
                approach: "拆解概念设定、关键帧一致性控制、图生视频与后期剪辑四个环节，组合使用多款 AIGC 模型建立可控出片流水线。",
                outcome: "以 A004 组斩获张江数链元宇宙创新大赛铂金奖第一名，完整保留初赛/决赛成片视频与答辩材料。"
            },
            cover: "https://img.karyll.fun/file/1798531216029_zhangjiang-cover.webp",
            gallery: [
                {
                    url: "https://img.karyll.fun/file/1798531218546_zhangjiang-01-aerial.webp",
                    caption: "决赛成片《赛博视界·梦幻园区》核心镜头：霓虹未来智慧园区鸟瞰"
                },
                {
                    url: "https://img.karyll.fun/file/1798531210155_zhangjiang-02-transit.webp",
                    caption: "无人驾驶出行与立体轨道交通 AIGC 连续镜头生成"
                },
                {
                    url: "https://img.karyll.fun/file/1798531215785_zhangjiang-03-night.webp",
                    caption: "多模型协同（ComfyUI / SD / Runway / 即梦）光影与材质一致性成片画面"
                }
            ],
            video: "https://img.karyll.fun/file/1798531226891_zhangjiang-demo.mp4",
            links: [],
            sourceHost: "karyll-x + karyll-z",
            mediaTodo: ""
        },
        {
            id: "15",
            slug: "lightsaber-flashlight",
            tier: "T2",
            category: "工业与 UI/UX",
            theme: "slate",
            title: "光剑 — 夜间水下渔猎专业电筒",
            subtitle: "KANO 模型调研 × 光学防眩改良 × 人因工程专业照明工具",
            period: "2025.09 – 2025.12",
            role: "工业设计 & 用户研究",
            badge: "完整方法论代表作",
            tags: ["工业设计", "KANO 模型", "光学与人因", "数据可视化"],
            summary: "针对浑浊水体夜间强光背向反射导致视野受阻的核心痛点，通过潜水捕鱼调研、KANO 需求模型计算与 HTML 数据可视化分析，设计带副灯、荧光上下姿态指示器与手臂便携装配的专业电筒。",
            metrics: [
                { label: "研究方法", value: "KANO 模型 + 人因报告" },
                { label: "功能创新", value: "副灯 + 荧光姿态指示" },
                { label: "成果形式", value: "高清展板 + 可视化报告" }
            ],
            details: {
                problem: "夜间浑浊水下渔猎时，主光强光容易在水体悬浮物上产生背向眩光，同时单手持灯与水下姿态判别极易造成操作失误。",
                approach: "开展一线潜水捕鱼人群访谈与 KANO 问卷量化优先级，自写 HTML 数据看板梳理需求权重，最终在结构上引入近距副灯、荧光姿态标识、无线充电与手臂快拆装配。",
                outcome: "产出完整人因研究报告、高清展板 PDF/PSD 与作品集核心章节。"
            },
            cover: "https://img.karyll.fun/file/1798531108272_lightsaber-cover.webp",
            gallery: [
                {
                    url: "https://img.karyll.fun/file/1798531107923_lightsaber-01-hero.webp",
                    caption: "「光剑」夜间水下渔猎电筒核心 3D 造型：主灯、副灯、荧光上下姿态指示与手臂快装导轨"
                },
                {
                    url: "https://img.karyll.fun/file/1798531107890_lightsaber-02-detail.webp",
                    caption: "作品集核心设计章节：水下背向反射痛点改良、KANO 模型与人因细节"
                },
                {
                    url: "https://img.karyll.fun/file/1798531111984_lightsaber-03-board.webp",
                    caption: "最终高清设计展板：控光原理、无线充电、三视图与整机爆炸图"
                }
            ],
            video: "",
            links: [],
            sourceHost: "karyll-x + karyll-z",
            mediaTodo: ""
        },
        {
            id: "16",
            slug: "lurepulse",
            tier: "T2",
            category: "工业与 UI/UX",
            theme: "emerald",
            title: "LurePulse — 路亚新手软硬件一体化学习支持系统",
            subtitle: "服务蓝图 × 矢量图标规范 × 移动端 UI/UX 与数据可视化",
            period: "2025",
            role: "服务设计 & UI/UX 设计",
            badge: "软硬一体服务设计",
            tags: ["服务设计", "UI/UX", "用户旅程", "图标规范", "数据可视化"],
            summary: "基于路亚钓鱼人群结构桌面调研与完整钓鱼用户旅程拆解，面向新手选饵、控竿与复盘痛点，输出软硬一体服务蓝图、设计规范、矢量图标体系、移动端 App UI 与配套数据可视化网页。",
            metrics: [
                { label: "设计维度", value: "服务蓝图 + 移动端 UI" },
                { label: "系统规范", value: "组件库 + 矢量图标" },
                { label: "数据配套", value: "luya.html 交互报告" }
            ],
            details: {
                problem: "路亚钓鱼门槛较高，新手面对繁杂的拟饵选型、水层手法与作钓复盘缺少系统化的实时辅助反馈。",
                approach: "完成桌面调研与交互式数据可视化报告（luya.html），沿作钓前-中-后全旅程定位关键触点，设计软硬件联动反馈逻辑、统一视觉规范与高辨识度移动端界面。",
                outcome: "收录入个人正式作品集，体现从服务系统规划到高保真界面落地的完整设计链路。"
            },
            cover: "https://img.karyll.fun/file/1798531110077_lurepulse-cover.webp",
            gallery: [
                {
                    url: "https://img.karyll.fun/file/1798531109050_lurepulse-01-ui.webp",
                    caption: "LurePulse 移动端 App 高保真 UI 界面、设计规范、矢量图标与软硬一体服务蓝图"
                },
                {
                    url: "https://img.karyll.fun/file/1798531115557_lurepulse-02-data.webp",
                    caption: "配套交互式桌面调研数据可视化报告（luya.html）：1.6 亿路亚人群画像与心理动机分析"
                }
            ],
            video: "",
            links: [],
            sourceHost: "karyll-x + karyll-z",
            mediaTodo: ""
        },
        {
            id: "17",
            slug: "oxygen-shield",
            tier: "T2",
            category: "工业与 UI/UX",
            theme: "amber",
            title: "高原氧盾 — 越野车衍生高原便携供氧设备",
            subtitle: "硬派越野自驾场景下的车载/便携应急供氧终端与 3D 打印实体",
            period: "2025.05 – 2025.06",
            role: "工业设计 & 实物原型制作",
            badge: "3D 打印实体落地",
            tags: ["工业设计", "材料与工艺", "Blender", "3D 打印实体"],
            summary: "结合牧马人、福特烈马等美式硬派越野车高原自驾场景，设计兼具车载固定与随身携行能力的便携应急供氧终端，完成多版 Blender 建模、STL 切片 3D 打印实体模型与实物演示视频。",
            metrics: [
                { label: "造型语言", value: "硬派越野衍生" },
                { label: "物理验证", value: "3D 打印实体模型" },
                { label: "展示素材", value: "实物视频 + 展示 PDF" }
            ],
            details: {
                problem: "高原自驾应急供氧产品普遍偏医疗器械外观，与户外越野装备格格不入，且在颠簸车内取放与便携性欠佳。",
                approach: "提取硬派越野结构特征与防撞耐候材料工艺，通过 Blender 迭代结构分件与人机握持比例，进一步切片 3D 打印验证装配手感与视觉体量。",
                outcome: "交付高精度渲染展板、完整 3D 打印实体模型与实物演示视频。"
            },
            cover: "https://img.karyll.fun/file/1798531111781_oxygen-cover.webp",
            gallery: [
                {
                    url: "https://img.karyll.fun/file/1798531107964_oxygen-01-render.webp",
                    caption: "高原氧盾 Blender 三维造型渲染：硬派越野模块化主机与可拆手持终端"
                },
                {
                    url: "https://img.karyll.fun/file/1798531112565_oxygen-02-physical.webp",
                    caption: "STL 切片 3D 打印与军绿涂装实物模型：主机、便携控制终端、输氧管与指南针实拍"
                },
                {
                    url: "https://img.karyll.fun/file/1798531112339_oxygen-03-views.webp",
                    caption: "多角度结构分件、防撞护角与人机握持比例三维视图"
                }
            ],
            video: "https://img.karyll.fun/file/1798531132429_oxygen-demo.mp4",
            links: [],
            sourceHost: "karyll-z",
            mediaTodo: ""
        }
    ],

    /* ==================== T3 & T4 画廊区（轻展示、提案与研究留档，共 12 项） ==================== */
    galleryItems: [
        /* ---------- T3 轻展示（7 项） ---------- */
        {
            id: "19",
            slug: "lingxi-ai-companion",
            tier: "T3",
            tag: "产品策划 / 腾讯青科",
            title: "「灵犀」— 腾讯生态下一代 AI 陪伴产品方案",
            desc: "依托混元大模型与微信/QQ 入口设计的「人生智能体 Co-pilot」方案，含用户调研、商业模式与防沉迷机制。",
            period: "2025",
            cover: "https://img.karyll.fun/file/1798552509838_lingxi-ai-companion-cover.webp",
            sourceHost: "karyll-x",
            details: "腾讯青科产品经理参赛方案，系统拆解多模态情感陪伴场景、分级订阅变现模型与防沉迷护栏机制，沉淀完整调研分析与产品方案文档。"
        },
        {
            id: "20",
            slug: "vehicle-3d",
            tier: "T3",
            tag: "交通工具 / 3D",
            title: "交通工具概念设计与 Blender 3D 建模",
            desc: "从情绪板、手绘草图与 AI 概念抽卡出发，完成两版整车 3D 建模（含 car3.glb）与两张正式展板。",
            period: "2026.04 – 2026.06",
            cover: "https://img.karyll.fun/file/1798552513303_vehicle-3d-cover.webp",
            sourceHost: "karyll-x + karyll-z",
            details: "融合用户画像、手绘表达、AI 形态发散与 Blender 整车建模，产出 car3.glb 三维模型与正式展板成图，后续计划接入网页交互式 3D 预览。"
        },
        {
            id: "21",
            slug: "wood-jupiter-table",
            tier: "T3",
            tag: "米兰设计周 / 家具",
            title: "木韵星瞳 — 木星主题环保边几",
            desc: "利用带天然木节的弃置木材呼应木星大红斑意象，结合传统榫卯、双层储物桌面与 T 字异形桌脚。",
            period: "2024.10 – 2025.04",
            cover: "https://img.karyll.fun/file/1798552531969_wood-jupiter-table-cover.webp",
            sourceHost: "karyll-x + karyll-z",
            details: "由课程提案迭代至米兰设计周与工业设计大赛参赛作品，完整保留渲染视图、细节图、展板 PSD 与参赛文案。"
        },
        {
            id: "22",
            slug: "smart-trash-bin",
            tier: "T3",
            tag: "人机工学 / 智能家居",
            title: "家用极简套系智能垃圾桶",
            desc: "面向都市白领客/厨/卫/卧四类家居场景做人机工学调研、套系化 Blender 建模与概念演示视频。",
            period: "2025.06",
            cover: "https://img.karyll.fun/file/1798552507023_smart-trash-bin-cover.webp",
            sourceHost: "karyll-x + karyll-z",
            details: "结合细分场景垃圾投放动线与人机高度调研，产出多版 Blender 渲染源工程、展板 PDF 与《都市白领的垃圾桶创新设计》概念视频。"
        },
        {
            id: "23",
            slug: "vertical-dock-pro",
            tier: "T3",
            tag: "米兰设计周 / 桌面硬件",
            title: "立式桌面拓展坞 PRO",
            desc: "面向轻薄本多接口扩展与桌面空间集约化痛点，完成模块化立式拓展坞建模渲染与可行性分析。",
            period: "2025.03",
            cover: "https://img.karyll.fun/file/1798552507848_vertical-dock-pro-cover.webp",
            sourceHost: "karyll-z",
            details: "通过立式模块化分区释放横向桌面面积，配套客厅/桌面场景 Blender 渲染图与《立式拓展坞可行性创新性分析》文档。"
        },
        {
            id: "24",
            slug: "aigc-cg-gallery",
            tier: "T3",
            tag: "AIGC / 科幻 CG",
            title: "AIGC 创意视觉 & 硬核科幻 CG 动画",
            desc: "收录 Mrdonothing 动态短片、敦煌飞天火箭概念图，以及 Rhino + Blender 未来太空工业货运飞船 CG。",
            period: "2024.11 – 2025.06",
            cover: "https://img.karyll.fun/file/1798552505171_aigc-cg-gallery-cover.webp",
            sourceHost: "karyll-z",
            details: "跨界视觉表达实验集，涵盖 AnimateDiff / ComfyUI / 即梦动态工作流短片、东方美学航天概念图与 Rhino 工业曲面科幻载具动画。"
        },
        {
            id: "25",
            slug: "hardware-lingqu",
            tier: "T3",
            tag: "开源硬件 / 信息可视化",
            title: "开源硬件互动装置 & 秦代灵渠信息可视化",
            desc: "Arduino + PCA9685 16 路舵机 3D 打印装置与无限隧道光影原型；白金创意大赛秦代灵渠大型信息图。",
            period: "2023.11 – 2024.07",
            cover: "https://img.karyll.fun/file/1798552508120_hardware-lingqu-cover.webp",
            sourceHost: "karyll-z",
            details: "早期硬软探索与平面信息设计代表作：硬件侧融合机械视觉、多路舵机驱动与 3D 打印外壳；平面侧基于历史文献绘制秦代灵渠工程测量与太平坝大型信息可视化海报。"
        },

        /* ---------- T4 提案、练习与专题研究（5 项） ---------- */
        {
            id: "T4-1",
            slug: "mocopi-proposals",
            tier: "T4",
            tag: "概念提案 / 动捕",
            title: "基于索尼 mocopi 的动捕应用方案（2 套）",
            desc: "包含「青少年体态健康监测与干预系统」与「人因工程便携姿态/行为分析方案」两套完整应用提案。",
            period: "2025",
            cover: "https://img.karyll.fun/file/1798552503696_mocopi-proposals-cover.webp",
            sourceHost: "karyll-x",
            details: "围绕轻量穿戴式惯性动捕设备探索校园脊柱侧弯筛查闭环与便携人因行为分析工具，完整文档留存于个人知识库。"
        },
        {
            id: "T4-2",
            slug: "mars-nana-disney",
            tier: "T4",
            tag: "IP 概念 / 体验设计",
            title: "火星梦境采集师 Nana（迪士尼体验概念赛）",
            desc: "火星基地主题世界观设定、主角 Nana 与机甲兔、载具「云帆号」及分镜玩法概念设计。",
            period: "2025",
            cover: "https://img.karyll.fun/file/1798552507444_mars-nana-disney-cover.webp",
            sourceHost: "karyll-x",
            details: "面向主题乐园与沉浸体验的原创 IP 提案，覆盖世界观叙事、角色与载具视觉设定及交互分镜流程。"
        },
        {
            id: "T4-3",
            slug: "unity-vr-sugo",
            tier: "T4",
            tag: "Unity / 3D 早期练习",
            title: "Unity 独立游戏、VR 博物馆与 SUGO 飞行汽车",
            desc: "收录 Escape from the Ghost、CarOne、SteamVR/PICO 虚拟博物馆客户端及 SUGO 飞行汽车城市动画。",
            period: "2024.03 – 2025.05",
            cover: "https://img.karyll.fun/file/1798552507866_unity-vr-sugo-cover.webp",
            sourceHost: "karyll-z",
            details: "早期三维与引擎实战合集，覆盖 Blender 角色建模、C# 赛车与交互原型、双平台 VR 博物馆打包与概念载具动画渲染。"
        },
        {
            id: "T4-4",
            slug: "ecust-web-works",
            tier: "T4",
            tag: "校园 Web / 社团门户",
            title: "华理校园论坛骨架 & VR 俱乐部官网",
            desc: "ECUST_Forum（Django 6 + Vite + Tailwind + PostgreSQL）起步工程，及华东理工大学 VR 俱乐部官方门户。",
            period: "2025 – 2026.02",
            cover: "https://img.karyll.fun/file/1798552504513_ecust-web-works-cover.webp",
            sourceHost: "karyll-x + karyll-z",
            details: "包含前后端分离校园论坛接口规划与 Nginx/Gunicorn 部署实践，以及社团简介、成果展示与导航门户站点（ecustvr）。"
        },
        {
            id: "T4-5",
            slug: "research-essays",
            tier: "T4",
            tag: "专题研究 / 材料工艺",
            title: "设计研究报告与材料工艺专题集",
            desc: "涵盖《文明 6》设计心理学、CNN 用户体验综述、云铸三维 3D 打印调研及沙漠/PLA/非遗面人材料展板。",
            period: "2024 – 2025",
            cover: "https://img.karyll.fun/file/1798552503245_research-essays-cover.webp",
            sourceHost: "karyll-x + karyll-z",
            details: "系统沉淀多篇课程学术研究与材料展板成果（含桑基图可视化与产业调研），精选篇目将持续整理发布至个人博客。"
        }
    ],

    /* ==================== 实习经历（独占一行交错异形卡，位于 T1 下方、T2 上方） ==================== */
    internships: [
        {
            id: "intern-igroup",
            indexLabel: "01",
            layout: "media-left",
            period: "2025.06 – 2025.09",
            company: "iGroup（长煦）",
            role: "AI 视觉内容实习生",
            badge: "AIGC 工程落地",
            badgeTone: "gold",
            mode: "本地 GPU 服务器 · ComfyUI 视觉产线",
            summary: "面向国际教育与出版内容团队的英文儿童绘本原创绘制与经典旧绘本高清重制业务，独立负责本地 GPU 服务器 Docker 化部署、66 套 ComfyUI 工作流研发与低功耗调优、双业务产线交付及团队操作手册沉淀。",
            highlights: [
                {
                    lead: "本地 GPU 底座部署与低功耗运维",
                    text: "基于 Docker（cu124-cn）搭建本地 ComfyUI 服务并建立「镜像 + 全目录」双重容灾与三步回退 SOP；将基座由 FLUX.1-dev-fp8 迭代至 FLUX.1-Krea-dev，引入 GGUF / Nunchaku INT4 量化与 batch_size ≤ 6 显存红线，保障低功耗稳定产出。"
                },
                {
                    lead: "66 套 ComfyUI 工作流与 5 大核心管线",
                    text: "沉淀 66 份有效工作流 JSON 与 5 大书签级生产管线（FLUX 重绘、Kontext 语句改图、超清放大、局部重绘、Flux Fill 扩图），内嵌中文自动翻译节点并设计 Florence-2 反推人工纠偏回路，解决角色一致性与语义漂移痛点。"
                },
                {
                    lead: "绘本双产线落地与团队操作手册交付",
                    text: "跑通原创英文儿童绘本全链路（5 篇故事、6 角色设定、27 场景、12 页定稿及 12 张风格 LoRA 训练集）与经典旧绘本 37 页整书高清重制；离职前独立交付图文版《ComfyUI 工作流操作手册》，实现团队长期零断层复用。"
                }
            ],
            tags: ["ComfyUI", "Docker GPU 运维", "FLUX.1-Krea-dev", "GGUF / INT4 量化", "Florence-2 / LoRA", "英文绘本双产线"],
            visual: {
                type: "workflow",
                kicker: "LOCAL GPU · DOCKER COMFYUI",
                nodes: [
                    { step: "01", title: "本地底座与量化运维", sub: "Docker · Krea-dev · INT4 / GGUF" },
                    { step: "02", title: "66 套工作流与纠偏", sub: "5 核心管线 · Kontext · Florence-2" },
                    { step: "03", title: "双产线交付与手册", sub: "37 页重制 · 原创成书 · 运维 SOP" }
                ],
                statusText: "66 工作流 · 5 核心管线 · 37 页重制 · 1 份手册"
            },
            detail: {
                title: "iGroup（长煦）— 本地 AIGC 视觉生产基础设施与绘本工作流建设",
                subtitle: "本地 GPU 服务器运维 · 66 套 ComfyUI 管线研发 · 英文绘本双产线交付",
                heroImage: "https://img.karyll.fun/file/1798542938656_igroup-01-arch.webp",
                heroAlt: "iGroup 本地 GPU 服务器 AIGC 视觉生产全链路脱敏架构全景",
                metrics: [
                    { label: "工作流沉淀", value: "66 套 JSON / 5 核心" },
                    { label: "业务产线交付", value: "37 页重制 + 5 篇原创" },
                    { label: "低功耗与显存", value: "INT4 / GGUF · Batch ≤ 6" },
                    { label: "知识资产交接", value: "图文操作手册 + 双重容灾" }
                ],
                sections: [
                    {
                        heading: "业务背景与个人定位",
                        body: "面向国际教育与出版内容团队，承接「原创英文儿童绘本绘制」与「经典旧绘本 AI 高清重制」两大真实视觉生产业务。实习期间从零推动本地化可控 AIGC 生产基础设施落地，解决非技术插画团队上手门槛高、跨页角色与画风漂移，以及有限本地算力下稳定性与功耗平衡三大核心瓶颈。"
                    },
                    {
                        heading: "一、本地 GPU 服务器基础设施与低功耗调优",
                        body: "基于 yanwk/comfyui-boot:cu124-cn 镜像完成 Docker 容器化部署（挂载 --gpus all 与持久化数据卷），配置清华 PyPI 镜像与 hf-mirror 加速拉取，日常通过 tmux 会话守护、docker logs、iotop 磁盘监控及独立 Python 虚拟环境隔离保障服务高可用。模型侧主导生产基座由 FLUX.1-dev-fp8 升级至画质自然度更优的 FLUX.1-Krea-dev，深入实践 GGUF（Q4/Q8）、Nunchaku SVDQuant INT4 量化、FLUX.1-Turbo 8 步加速及 Wan2.1 TeaCache / BlockSwap 显存置换，并在手册中标定 CR Latent Batch Size ≤ 6 的显存安全红线；同时建立「Docker 镜像 + 全目录数据卷」双重容灾备份与三步崩溃回退 SOP。"
                    },
                    {
                        heading: "二、66 套 ComfyUI 工作流体系与工程调参机制",
                        body: "系统梳理并沉淀 66 份有效 ComfyUI 工作流 JSON，覆盖核心生产 5 件套、角色与场景一致性（FLUX Kontext 多图融合与旋转多视角、ACE++、Redux+Fill、PuLID）、反推与中文直出（Florence-2、Joy Caption 及全节点内嵌中文翻译）、自用五合一精细修图（FlowEdit + SAM + Inpaint）、超清放大与视频补帧（TTP Tile、SUPIR-v0F、RIFE）、LoRA 炼丹与多视角数据集、姿势与构图控制（ControlNet Union Pro 2.0）七大能力矩阵。针对旧绘本自动反推易混淆语义（如猫/狗误判）的痛点，设计「断开 Florence2Run → 复制 ShowText 至 String Constant Multiline 人工修正」的半自动纠偏回路，并形成 LoRA 强度叠配、降噪平衡点与 heunpp2 / euler / dpmpp_2m 采样器画风匹配规范。"
                    },
                    {
                        heading: "三、双绘本产线交付与《ComfyUI 工作流操作手册》沉淀",
                        body: "产线 A（原创英文儿童绘本）涵盖 5 篇儿童故事脚本，跑通「中文文生图 → Kontext 锁角色一致 → FLUX 重绘与蜡笔/水彩笔触统一 → PS 精修 → 超清放大」全流程，沉淀 6 位核心角色设定表（896×1152）、27 张场景背景（1920×1080）、10 张分镜、15 张笔触统一稿、12 页定稿及 12 张风格 LoRA 训练集（留存 169 份 PSD/PNG 迭代文件）；产线 B（经典旧绘本重制）通过人机协同收口（小瑕 PS 快修、大瑕局部重绘与 Kontext 改图、Flux Fill 无痕扩图适配多端画幅）完成 37 页整书高清重制。离职前（2025.09.01）独立撰写并交付图文版《igroup 的 ComfyUI 工作流操作手册》，系统涵盖双产线操作路径、参数与显存速查、书签工作流与已知 Bug 区分及服务器双备份读档指南，实现团队长期零断层复用。"
                    }
                ],
                galleryTitle: "工作流矩阵与业务交付图解",
                gallery: [
                    {
                        url: "https://img.karyll.fun/file/1798542950092_igroup-02-workflows.webp",
                        caption: "66 套 ComfyUI 工作流七大能力矩阵、Florence-2 人工纠偏回路与参数调优准则"
                    },
                    {
                        url: "https://img.karyll.fun/file/1798542949519_igroup-03-delivery.webp",
                        caption: "原创英文绘本与 37 页旧绘本重制双产线交付链路及《操作手册》四章结构"
                    }
                ],
                complianceNote: "注：为保护公司数据安全与出版物版权，本页仅展示脱敏后的系统架构、工作流方法论与量化产出，未公开内网环境凭据及未发行绘本成图。",
                nextInternshipId: "intern-healaura",
                nextInternshipLabel: "查看另一段实习：HealAura →"
            },
            relatedProjectId: "",
            footerNote: ""
        },
        {
            id: "intern-healaura",
            indexLabel: "02",
            layout: "media-right",
            period: "2025.03 – 2025.05",
            company: "HealAura（耶鲁线上实习）",
            role: "3D 产品设计师实习生",
            badge: "耶鲁线上实习",
            badgeTone: "gold",
            mode: "VR 心理疗愈 · 3D 场景原型",
            summary: "参与面向都市高压人群的沉浸式 VR 心理疗愈应用 HealAura 研发，在跨学科团队中负责 3D 疗愈场景原型构建、游戏化疗愈机制策划、多模态 AIGC 概念可视化与 Unity 标准化 PBR 资产交付，支撑 2025 年 5 月耶鲁多学院联合用户测试。",
            highlights: [
                {
                    lead: "循证疗愈机制策划与动态交互参数",
                    text: "参与 MVP 3.0（28 页）与《Heal Aura DEMO 游戏策划机制》（25 页）共创，细化竹韵禅林、正念山径、潮韵海居三场景及竹林剑舞宣泄玩法，标定色彩、呼吸同步与 100–150 BPM 有氧反馈参数。"
                },
                {
                    lead: "多模态 AIGC 概念视觉与四维资产架构",
                    text: "结合 Stable Diffusion、Midjourney、Runway、可灵与 Sora 快速产出 26 张场景氛围参考图，梳理覆盖 Unity 环境、3D 道具、UI/2D 与特效动画的视觉素材总览架构，缩短跨组认知对齐周期。"
                },
                {
                    lead: "Blender / Unity 3D 资产交付与多学院测试",
                    text: "完成 21 份程序化竹林与自然地形 Blender 源工程迭代，输出含 4K PBR 贴图的 3 套 Unity 标准化资产包（共 425 个文件 / 1.18 GB）与三档 FBX 模型，配合完成 2025 年 5 月耶鲁多学院联合测试迭代。"
                }
            ],
            tags: ["Unity VR", "Blender 3D", "PBR 场景资产", "AIGC 概念可视化", "疗愈机制策划", "耶鲁多学院测试"],
            visual: {
                type: "collage",
                mainImage: "https://img.karyll.fun/file/1798522132494_healaura-01-bamboo-sword.webp",
                mainAlt: "HealAura「竹韵禅林」VR 情绪宣泄场景",
                subImage: "https://img.karyll.fun/file/1798522130697_healaura-03-bridge.webp",
                subAlt: "HealAura 疗愈终章月夜竹桥场景",
                chipLabel: "Unity VR · Blender 3D",
                chipValue: "耶鲁多学院联合测试"
            },
            detail: {
                title: "HealAura（耶鲁线上实习）— 沉浸式 VR 心理疗愈 3D 场景原型与交互机制落地",
                subtitle: "循证疗愈机制策划 · 多模态 AIGC 概念探索 · Blender / Unity 3D 资产交付",
                heroImage: "https://img.karyll.fun/file/1798522128470_healaura-04-asset-arch.webp",
                heroAlt: "HealAura 3D 场景、道具、UI 与动效四大视觉资产总览架构",
                metrics: [
                    { label: "文档与规范沉淀", value: "MVP 3.0 + 25 页策划" },
                    { label: "概念与架构拆解", value: "26 张参考图 / 4 大模块" },
                    { label: "3D 工程与交付包", value: "21 份 Blend · 3 套资产包" },
                    { label: "联合验证阶段", value: "2025.05 耶鲁多学院测试" }
                ],
                sections: [
                    {
                        heading: "业务背景与个人定位",
                        body: "面向现代都市与高校人群日益凸显的焦虑、压力及情绪压抑痛点，HealAura 融合虚拟现实、生物反馈与 AI 音乐生成技术打造「数字心流疗愈空间」，由涵盖系统架构/后端、AI 音乐算法、心理学研究与设计（UI/UX + 3D 场景原型）的跨学科远程团队协同推进，并获耶鲁校友会委员会主席、康州政府相关部门主任及多位领域教授关注与指导。我在团队中担任设计组 3D 产品设计师实习生，核心定位是「内容策划/心理学框架」与「Unity 工程实现」之间的视觉原型与资产桥梁，负责将抽象心理干预理论与交互参数转译为具象可交互的 3D 场景、PBR 资产与视觉规范。"
                    },
                    {
                        heading: "一、循证疗愈机制策划与动态交互参数细化",
                        body: "深度参与 MVP 3.0（28 页）与《Heal Aura DEMO 游戏策划机制》（25 页）共创校对，在五层系统架构（OpenXR 手势与生物传感输入 → AI 音乐与动态环境生成 → 音画生理映射交互 → VR 渲染与空间音频呈现 → 匿名化数据层）框架下，围绕「心灵之岛」与引导精灵「艾灵」细化【竹韵禅林】【正念山径】【潮韵海居】三大 MVP 场景及 9 类拓展场景。量化标定竹林主视觉与动态参数——低饱和翠绿（#2E8B57）配 ≤5% 暖橙/淡粉点缀、1.2m 柔和石材小径、3000K 暖金至蓝绿渐变光与 30–100m 远山薄雾，并确立正常/紧张态呼吸驱动竹叶摇曳（0.05/0.15 振幅、0.1/0.3 Hz）、晨露滑落（0.1/0.3 m/s）及 <100ms 视听同步延迟基准；针对情绪压抑用户策划「竹林剑舞（竹林剑气冲天 / 竹林乱舞）」有氧宣泄玩法（100–150 BPM、连续 ≥1 分钟、步伐移动 ≥2m），以柔和青藤绽放与萤火虫替代具压迫感的金属锁链隐喻。"
                    },
                    {
                        heading: "二、多模态 AIGC 概念视觉探索与资产架构规划",
                        body: "针对远程跨学科团队前期对 VR 空间氛围、光影情绪与交互质感理解易产生偏差的痛点，系统结合 Stable Diffusion、Midjourney、Runway、可灵（Kling）与 Sora 等多模态 AIGC 工具，快速产出 26 张高质量风格参考图（17 张新版核心概念 + 9 张早期迭代参考），覆盖晨雾竹径、竹林挥剑光效、月夜发光竹桥与海滩潮汐等关键画面，在重度建模前完成导师评审与跨组视觉对齐。同时梳理并输出《视觉素材总览》架构图，将视觉生产清晰拆解为「Unity 环境素材搭建」「3D 模型与道具」「UI & 2D 元素」「特效与动画」四大产线，明确竹子 Prefab 的冥想（稀疏静谧）与剑舞（密集武侠）双配置、可斩断再生逻辑、武器套装及竹桥生成等转场特效。"
                    },
                    {
                        heading: "三、Blender 3D 场景原型、PBR 资产交付与联合测试",
                        body: "严格按照设计分工与竹林场景规范（specs），利用 Blender 开展多轮程序化竹林（procedural_bamboo_forest）、动态地形与溪流地貌（Dynamic Terrain Asset、TerraNode、ground、ground2）、360° 入口空间（begin.blend）及岩石苔藓植被制作，累计沉淀 21 份核心 .blend 源工程与 400+ 张 2K/4K PBR 材质贴图（Color / Normal / Roughness / AO / Displacement / Opacity）。分批打包交付 3 套面向 Unity 导入的标准化 PBR 资产包（bamboo.zip 129 MB / ground.zip 584 MB / ground-river.zip 500 MB，共 425 个文件 / 1.18 GB），并进一步拆分输出 low / middle / tall 三档 FBX 规格模型与 EXR 环境光照图兼顾实时渲染性能；2025 年 5 月配合项目联合耶鲁多学院与部门开展用户测试，依据反馈持续迭代场景材质与体验细节。"
                    }
                ],
                galleryTitle: "核心疗愈场景概念与氛围视觉",
                gallery: [
                    {
                        url: "https://img.karyll.fun/file/1798522132494_healaura-01-bamboo-sword.webp",
                        caption: "「竹韵禅林」核心情绪宣泄场景：VR 竹林剑舞有氧宣泄与光效反馈概念视觉"
                    },
                    {
                        url: "https://img.karyll.fun/file/1798522133921_healaura-02-bamboo-path.webp",
                        caption: "正念冥想入场路径：晨雾竹林、3000K 柔和光斑与呼吸同频视觉探索"
                    },
                    {
                        url: "https://img.karyll.fun/file/1798522130697_healaura-03-bridge.webp",
                        caption: "疗愈终章场景：击碎执念竹简重组为月夜发光竹桥与水面光波共鸣"
                    }
                ],
                complianceNote: "注：本项目为跨学科远程协作团队成果（涵盖架构后端、AI 音乐算法、心理学研究与设计组）；本页聚焦展示本人核心负责的 3D 场景原型与 PBR 资产构建、AIGC 概念可视化、疗愈机制与动态交互参数细化及跨组落地工作，并已对团队成员姓名与未公开测试数据完成脱敏处理。",
                nextInternshipId: "intern-igroup",
                nextInternshipLabel: "查看另一段实习：iGroup →"
            },
            relatedProjectId: "02",
            footerNote: ""
        }
    ],

    /* ==================== 经历与荣誉时间线 ==================== */
    timeline: {
        experiences: [
            {
                period: "2024.05 – 2025.12",
                title: "国家级大创项目负责人｜智慧图书馆 AR 导航（ARlib）",
                desc: "统筹 4 人跨学科团队（3 开发 + 1 设计），完成市场调研、商业计划书、国家级申报与多轮 Unity AR 室内导航原型迭代。"
            },
            {
                period: "2024 – 2025",
                title: "华东理工大学 VR 俱乐部 & 艺助小队队长",
                desc: "主导社团活动与官方门户站点搭建；策划 AI 教学案例并编写志愿时长自动化统计脚本。"
            },
            {
                period: "学术产出",
                title: "机械创新方向学术论文 1 篇（第三作者）",
                desc: "《基于 STM32 和 OpenMV 的智能物流搬运小车设计》，结合嵌入式控制、机器视觉与机电竞赛实践形成科研成果。"
            },
            {
                period: "2023.09 – 2027.06",
                title: "华东理工大学｜工业设计本科（校级奖学金）",
                desc: "聚焦工业设计、空间交互与 AI 工程跨界融合，结合 Python / C#、Unity、Blender 与全栈工具推动软硬产品落地。"
            }
        ],
        awards: [
            { year: "2025", level: "国家级", title: "福特优行创新挑战赛 全国二等奖（福妥妥）" },
            { year: "2024", level: "第一名", title: "张江数链元宇宙创新大赛 铂金奖（AIGC 视觉）" },
            { year: "2025", level: "省级/市级", title: "第十四届上海市大学生工训赛 智能物流搬运二等奖" },
            { year: "2025", level: "国家级", title: "第四届全国大学生数据分析科普竞赛 理论赛一等奖" },
            { year: "2024", level: "国家级", title: "国家级大学生创新创业训练计划 负责人（ARlib）" },
            { year: "2024", level: "省级/市级", title: "第十五届蓝桥杯上海赛区 单片机设计与开发三等奖" },
            { year: "2025", level: "训练营", title: "2025 Datawhale AI 夏令营结营（端侧 Agent 实战）" }
        ]
    }
};
