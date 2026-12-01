/* ============================================================
 *  问答（Q&A）
 *  流程：输入名字 → 答题 → 结果
 *  语言跟随 lang.js（window.currentLang），切换时保持进度
 * ============================================================ */

// ===== 静态文案 =====
const UI = {
    enterName: { zh: "请输入你的名字开始答题", en: "Enter your name to start the quiz" },
    namePh: { zh: "你的名字", en: "Your name" },
    start: { zh: "开始答题", en: "Start Quiz" },
    nameRequired: { zh: "请先输入你的名字", en: "Please enter your name first" },
    submit: { zh: "提交答案", en: "Submit Answers" },
    restart: { zh: "再玩一次", en: "Play Again" },
    changeName: { zh: "换个名字", en: "Change Name" },
    resultTitle: { zh: "答题结果", en: "Your Result" },
    yourName: { zh: "玩家", en: "Player" },
    score: { zh: "得分", en: "Score" },
    correct: { zh: "正确答案", en: "Correct" },
    yourAnswer: { zh: "你的答案", en: "Your answer" },
    unanswered: { zh: "未作答", en: "No answer" },
    congrats: { zh: "太棒了，硬件大师！", en: "Excellent, hardware master!" },
    good: { zh: "不错，继续加油！", en: "Good job, keep it up!" },
    ok: { zh: "还需多多了解显卡哦", en: "Time to learn more about GPUs" },
    questionOf: { zh: "题", en: "" },
    essayTitle: { zh: "写作大题", en: "Essay Questions" },
    essayPh: { zh: "请在此作答…", en: "Write your answer here…" },
    notPlayed: { zh: "还没答题，点击下方开始吧", en: "You haven't taken the quiz yet — press Start below" },
    saving: { zh: "成绩保存中…", en: "Saving score…" },
    savedRank: { zh: "成绩已保存！当前排名第 {n}", en: "Score saved! Your rank: #{n}" },
    saveFailed: { zh: "成绩保存失败", en: "Failed to save score" },
    leaderboard: { zh: "排行榜", en: "Leaderboard" },
    loadingBoard: { zh: "加载中…", en: "Loading…" },
    boardEmpty: { zh: "还没有成绩，快来抢榜首！", en: "No scores yet — be the first!" },
};

// ===== 题库（均带配图） =====
const QUIZ = [
    {
        gpu: "8800 GT", img: "images/8800gt.png",
        q: { zh: "8800 GT 的显存容量是？", en: "How much VRAM does the 8800 GT have?" },
        options: ["256MB", "512MB", "1GB", "2GB"],
        answer: 1,
    },
    {
        gpu: "GTX 970", img: "images/gtx970.png",
        q: { zh: "GTX 970 的显存容量是？", en: "How much VRAM does the GTX 970 have?" },
        options: ["2GB", "3GB", "4GB", "6GB"],
        answer: 2,
    },
    {
        gpu: "GTX 1080 Ti", img: "images/gtx1080ti.png",
        q: { zh: "GTX 1080 Ti 的显存容量是？", en: "How much VRAM does the GTX 1080 Ti have?" },
        options: ["8GB", "10GB", "11GB", "12GB"],
        answer: 2,
    },
    {
        gpu: "RTX 2060 SUPER", img: "images/rtx2060s.png",
        q: { zh: "RTX 2060 SUPER 的显存容量是？", en: "How much VRAM does the RTX 2060 SUPER have?" },
        options: ["6GB", "8GB", "10GB", "12GB"],
        answer: 1,
    },
    {
        gpu: "RTX 3060 Ti", img: "images/rtx3060ti.png",
        q: { zh: "RTX 3060 Ti 的显存容量是？", en: "How much VRAM does the RTX 3060 Ti have?" },
        options: ["6GB", "8GB", "10GB", "12GB"],
        answer: 1,
    },
    {
        gpu: "RTX 4070 SUPER", img: "images/rtx4070s.png",
        q: { zh: "RTX 4070 SUPER 的显存容量是？", en: "How much VRAM does the RTX 4070 SUPER have?" },
        options: ["8GB", "10GB", "12GB", "16GB"],
        answer: 2,
    },
    {
        gpu: "RTX 5070 Ti", img: "images/rtx5070ti.png",
        q: { zh: "RTX 5070 Ti 的显存容量是？", en: "How much VRAM does the RTX 5070 Ti have?" },
        options: ["8GB", "12GB", "16GB", "24GB"],
        answer: 2,
    },
    {
        gpu: "RTX 5090", img: "images/rtx5090.png",
        q: { zh: "RTX 5090 的显存容量是？", en: "How much VRAM does the RTX 5090 have?" },
        options: ["16GB", "24GB", "32GB", "48GB"],
        answer: 2,
    },
];

// ===== 基础知识选择题（无配图，共 56 题）=====
const BASIC = [
    { gpu: "基础概念", q: { zh: "GPU 的中文全称是？", en: "What does GPU stand for?" }, options: ["图形处理器", "中央处理器", "内存控制器", "声卡芯片"], answer: 0 },
    { gpu: "基础概念", q: { zh: "显存的主要作用是？", en: "What is the main role of VRAM?" }, options: ["存储图像与纹理数据", "执行 CPU 计算", "存储操作系统", "连接网络"], answer: 0 },
    { gpu: "单位换算", q: { zh: "1 GB 等于多少 MB？", en: "1 GB equals how many MB?" }, options: ["1024 MB", "1000 MB", "512 MB", "2048 MB"], answer: 0 },
    { gpu: "单位换算", q: { zh: "1 MB 等于多少 KB？", en: "1 MB equals how many KB?" }, options: ["1024 KB", "1000 KB", "512 KB", "2048 KB"], answer: 0 },
    { gpu: "基础概念", q: { zh: "显存不足时，游戏通常会？", en: "When VRAM is insufficient, games usually?" }, options: ["卡顿、掉帧", "自动关机", "无法开机", "网速变慢"], answer: 0 },
    { gpu: "显存类型", q: { zh: "GDDR 是指什么？", en: "What does GDDR refer to?" }, options: ["显存类型", "CPU 类型", "主板接口", "硬盘接口"], answer: 0 },
    { gpu: "显存类型", q: { zh: "HBM 显存的主要特点是？", en: "What is the main feature of HBM memory?" }, options: ["带宽更高", "容量一定更大", "功耗更高", "不需要散热"], answer: 0 },
    { gpu: "显存类型", q: { zh: "下列显存带宽最大的是？", en: "Which has the highest memory bandwidth?" }, options: ["GDDR5", "GDDR5X", "GDDR6", "GDDR6X"], answer: 3 },
    { gpu: "架构技术", q: { zh: "RTX 系列相比 GTX 系列新增的核心技术是？", en: "What key technology did RTX add over GTX?" }, options: ["光线追踪", "显存", "风扇", "散热"], answer: 0 },
    { gpu: "架构技术", q: { zh: "DLSS 是一种什么技术？", en: "What kind of technology is DLSS?" }, options: ["AI 超分辨率技术", "显存类型", "接口标准", "功耗单位"], answer: 0 },
    { gpu: "接口", q: { zh: "显卡通常通过什么接口连接主板？", en: "What interface connects a GPU to the motherboard?" }, options: ["PCIe", "SATA", "USB", "HDMI"], answer: 0 },
    { gpu: "接口", q: { zh: "PCIe 4.0 x16 的带宽约为？", en: "What is the bandwidth of PCIe 4.0 x16?" }, options: ["约 32 GB/s", "约 16 GB/s", "约 8 GB/s", "约 64 GB/s"], answer: 0 },
    { gpu: "基础概念", q: { zh: "下列哪项不属于显卡的性能指标？", en: "Which is NOT a GPU performance metric?" }, options: ["核心频率", "显存容量", "显存位宽", "硬盘容量"], answer: 3 },
    { gpu: "功耗", q: { zh: "TDP 是指？", en: "What does TDP stand for?" }, options: ["热设计功耗", "显存带宽", "核心数量", "接口速度"], answer: 0 },
    { gpu: "显存参数", q: { zh: "显存位宽的单位是？", en: "What is the unit of memory bus width?" }, options: ["bit", "GB", "MHz", "W"], answer: 0 },
    { gpu: "显存参数", q: { zh: "显存带宽的计算公式是？", en: "What is the formula for memory bandwidth?" }, options: ["频率 × 位宽 ÷ 8", "频率 + 位宽", "频率 × 位宽 × 8", "容量 × 频率"], answer: 0 },
    { gpu: "显存参数", q: { zh: "256 bit 位宽、14 Gbps 频率的显存带宽约为？", en: "What is the bandwidth of 256-bit at 14 Gbps?" }, options: ["224 GB/s", "448 GB/s", "896 GB/s", "128 GB/s"], answer: 1 },
    { gpu: "使用场景", q: { zh: "游戏分辨率越高，对显存的需求通常？", en: "Higher game resolution usually means VRAM demand is?" }, options: ["越大", "越小", "不变", "变为 0"], answer: 0 },
    { gpu: "使用场景", q: { zh: "4K 分辨率的像素数大约是 1080P 的几倍？", en: "How many times the pixels of 1080p is 4K?" }, options: ["2 倍", "3 倍", "4 倍", "8 倍"], answer: 2 },
    { gpu: "使用场景", q: { zh: "游戏纹理质量越高，显存占用通常？", en: "Higher texture quality usually means VRAM usage is?" }, options: ["越大", "越小", "不变", "清零"], answer: 0 },
    { gpu: "架构代", q: { zh: "NVIDIA Ampere 架构的代表系列是？", en: "Which series represents NVIDIA Ampere?" }, options: ["RTX 30 系列", "RTX 40 系列", "RTX 50 系列", "GTX 10 系列"], answer: 0 },
    { gpu: "架构代", q: { zh: "Ada Lovelace 架构的代表系列是？", en: "Which series represents Ada Lovelace?" }, options: ["RTX 30 系列", "RTX 40 系列", "RTX 50 系列", "RTX 20 系列"], answer: 1 },
    { gpu: "架构代", q: { zh: "Blackwell 架构的代表系列是？", en: "Which series represents Blackwell?" }, options: ["RTX 30 系列", "RTX 40 系列", "RTX 50 系列", "RTX 20 系列"], answer: 2 },
    { gpu: "命名", q: { zh: "RTX 中的 “RT” 代表什么？", en: "What does 'RT' in RTX stand for?" }, options: ["光线追踪", "实时渲染", "快速纹理", "内存技术"], answer: 0 },
    { gpu: "命名", q: { zh: "GTX 中的 “G” 代表什么？", en: "What does 'G' in GTX stand for?" }, options: ["Graphics", "Gaming", "General", "Giga"], answer: 0 },
    { gpu: "命名", q: { zh: "显卡型号后缀 “Ti” 通常表示？", en: "The 'Ti' suffix usually means?" }, options: ["加强版", "节能版", "专业卡", "集成显卡"], answer: 0 },
    { gpu: "命名", q: { zh: "显卡型号后缀 “SUPER” 通常表示？", en: "The 'SUPER' suffix usually means?" }, options: ["升级版", "迷你版", "服务器版", "笔记本版"], answer: 0 },
    { gpu: "散热", q: { zh: "下列哪项不属于显卡常见散热方式？", en: "Which is NOT a common GPU cooling method?" }, options: ["风冷", "水冷", "被动散热", "靠硬盘散热"], answer: 3 },
    { gpu: "散热", q: { zh: "显卡上的风扇主要作用是？", en: "What is the main job of GPU fans?" }, options: ["散热", "提升显存", "增加带宽", "降噪"], answer: 0 },
    { gpu: "硬件结构", q: { zh: "显卡金手指的作用是？", en: "What is the function of a GPU's gold fingers?" }, options: ["与主板插槽连接传输信号与供电", "固定显卡", "散热", "显示画面"], answer: 0 },
    { gpu: "基础概念", q: { zh: "独立显卡相比核显的主要优势是？", en: "Main advantage of discrete GPU over iGPU?" }, options: ["性能更强且自带独立显存", "更省电", "不需要驱动", "价格更低"], answer: 0 },
    { gpu: "基础概念", q: { zh: "核显的显存通常来自哪里？", en: "Where does an iGPU's memory usually come from?" }, options: ["共享系统内存", "自带 GDDR6", "不使用内存", "使用硬盘"], answer: 0 },
    { gpu: "功耗", q: { zh: "显卡需要外接供电通常说明？", en: "A GPU needing external power usually means?" }, options: ["功耗较高", "性能很弱", "没有风扇", "是集成显卡"], answer: 0 },
    { gpu: "供电", q: { zh: "显卡 8pin 供电接口约能提供多少功率？", en: "How much power does an 8-pin GPU connector provide?" }, options: ["75 W", "150 W", "300 W", "450 W"], answer: 1 },
    { gpu: "供电", q: { zh: "显卡 6pin 供电接口约能提供多少功率？", en: "How much power does a 6-pin GPU connector provide?" }, options: ["75 W", "150 W", "225 W", "300 W"], answer: 0 },
    { gpu: "供电", q: { zh: "PCIe 主板插槽自身约能提供多少功率？", en: "How much power does the PCIe slot itself provide?" }, options: ["75 W", "150 W", "50 W", "200 W"], answer: 0 },
    { gpu: "型号显存", q: { zh: "RTX 3090 的显存容量是？", en: "How much VRAM does the RTX 3090 have?" }, options: ["12 GB", "24 GB", "32 GB", "48 GB"], answer: 1 },
    { gpu: "型号显存", q: { zh: "RTX 4090 的显存容量是？", en: "How much VRAM does the RTX 4090 have?" }, options: ["16 GB", "24 GB", "32 GB", "20 GB"], answer: 1 },
    { gpu: "型号显存", q: { zh: "RTX 5090 的显存容量是？", en: "How much VRAM does the RTX 5090 have?" }, options: ["16 GB", "24 GB", "32 GB", "48 GB"], answer: 2 },
    { gpu: "型号显存", q: { zh: "RTX 2080 Ti 的显存容量是？", en: "How much VRAM does the RTX 2080 Ti have?" }, options: ["11 GB", "8 GB", "12 GB", "6 GB"], answer: 0 },
    { gpu: "型号显存", q: { zh: "RTX 3080 的显存容量是？", en: "How much VRAM does the RTX 3080 have?" }, options: ["10 GB", "8 GB", "12 GB", "20 GB"], answer: 0 },
    { gpu: "型号显存", q: { zh: "RTX 3080 Ti 的显存容量是？", en: "How much VRAM does the RTX 3080 Ti have?" }, options: ["8 GB", "10 GB", "12 GB", "16 GB"], answer: 2 },
    { gpu: "型号显存", q: { zh: "RTX 4080 的显存容量是？", en: "How much VRAM does the RTX 4080 have?" }, options: ["12 GB", "16 GB", "24 GB", "32 GB"], answer: 1 },
    { gpu: "型号显存", q: { zh: "RTX 4070 的显存容量是？", en: "How much VRAM does the RTX 4070 have?" }, options: ["12 GB", "8 GB", "10 GB", "16 GB"], answer: 0 },
    { gpu: "型号显存", q: { zh: "RTX 4060 的显存容量是？", en: "How much VRAM does the RTX 4060 have?" }, options: ["8 GB", "12 GB", "16 GB", "4 GB"], answer: 0 },
    { gpu: "型号显存", q: { zh: "RTX 5080 的显存容量是？", en: "How much VRAM does the RTX 5080 have?" }, options: ["12 GB", "16 GB", "24 GB", "32 GB"], answer: 1 },
    { gpu: "型号显存", q: { zh: "RTX 5070 的显存容量是？", en: "How much VRAM does the RTX 5070 have?" }, options: ["12 GB", "8 GB", "16 GB", "10 GB"], answer: 0 },
    { gpu: "基础概念", q: { zh: "“显存越大，显卡性能一定越强” 这句话？", en: "'More VRAM always means a stronger GPU' is?" }, options: ["一定越强", "不一定，还要看核心等", "一定越省电", "一定越便宜"], answer: 1 },
    { gpu: "显存参数", q: { zh: "显存频率的常用单位是？", en: "A common unit for memory frequency is?" }, options: ["Gbps", "GB", "W", "bit"], answer: 0 },
    { gpu: "显存类型", q: { zh: "GDDR6X 相比 GDDR6 的主要改进是？", en: "Main improvement of GDDR6X over GDDR6?" }, options: ["频率更高、带宽更大", "容量一定更大", "功耗更低", "是 CPU 缓存"], answer: 0 },
    { gpu: "基础概念", q: { zh: "帧缓冲（Framebuffer）通常存储在？", en: "Where is the framebuffer usually stored?" }, options: ["显存", "CPU 缓存", "硬盘", "内存"], answer: 0 },
    { gpu: "多卡", q: { zh: "下列属于 NVIDIA 多卡互联技术的是？", en: "Which is an NVIDIA multi-GPU interconnect?" }, options: ["NVLink / SLI", "CrossFire", "Thunderbolt", "Ethernet"], answer: 0 },
    { gpu: "硬件结构", q: { zh: "显卡的 BIOS 通常存储在？", en: "Where is the GPU's BIOS usually stored?" }, options: ["硬盘", "内存", "显卡板载 ROM", "CPU"], answer: 2 },
    { gpu: "使用场景", q: { zh: "关于刷新率与显卡，正确的是？", en: "Which is true about refresh rate and GPU?" }, options: ["显卡输出帧率影响画面流畅度", "显卡决定显示器尺寸", "显卡与刷新率无关", "显卡只影响音量"], answer: 0 },
    { gpu: "使用场景", q: { zh: "开启垂直同步的主要作用是？", en: "What is the main purpose of VSync?" }, options: ["防止画面撕裂", "提升显存", "降低分辨率", "增加功耗"], answer: 0 },
    { gpu: "架构技术", q: { zh: "光线追踪主要模拟的是？", en: "Ray tracing mainly simulates?" }, options: ["真实光照与反射", "网络传输", "硬盘读写", "内存分配"], answer: 0 },
];
QUIZ.push(...BASIC);

// ===== 写作大题 =====
const ESSAY = [
    {
        q: {
            zh: "请简述显存容量的大小会如何影响显卡的游戏表现。",
            en: "Briefly explain how VRAM size affects a graphics card's gaming performance.",
        },
    },
    {
        q: {
            zh: "请说明显卡（GPU）在一台电脑中主要承担哪些工作。",
            en: "Describe the main tasks a GPU performs in a computer.",
        },
    },
];

// ===== 状态 =====
// 默认先写名字再答题；上次的名字从 localStorage 恢复用于预填
const STORAGE_KEY = "gpu-quiz-last";
let stage = "name"; // name | quiz | result
let playerName = "Player";
let answers = new Array(QUIZ.length).fill(null);
let essayAnswers = new Array(ESSAY.length).fill("");
let hasPlayed = false;

// ===== 后端配置（前后端分离：前端 GitHub Pages，后端 traesite）=====
const API_BASE = "https://37n0wk20kc9tapwwfgg.traesite.cn";
let saveState = { status: "idle", rank: null, error: null }; // idle | saving | saved | failed
let board = { loading: true, list: [], error: null };

function saveResult() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({ name: playerName, answers: answers, essayAnswers: essayAnswers, hasPlayed: true })
        );
    } catch (e) {}
}

function loadResult() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const data = JSON.parse(raw);
        if (data.name) playerName = data.name;
        if (Array.isArray(data.answers) && data.answers.length === QUIZ.length) {
            answers = data.answers;
        }
        if (Array.isArray(data.essayAnswers) && data.essayAnswers.length === ESSAY.length) {
            essayAnswers = data.essayAnswers;
        }
        if (data.hasPlayed) hasPlayed = true;
    } catch (e) {}
}

// ===== 工具 =====
const L = () => window.currentLang || "en";
const t = (key) => UI[key][L()] || UI[key].en;
const wrap = () => document.getElementById("quizWrap");

// ===== 后端交互 =====
function computeScore() {
    let s = 0;
    QUIZ.forEach((it, qi) => { if (answers[qi] === it.answer) s++; });
    return s;
}

function saveStatusText() {
    const lang = L();
    if (saveState.status === "saving") return `<span class="save-status saving">${t("saving")}</span>`;
    if (saveState.status === "saved") {
        const txt = (UI.savedRank[lang] || UI.savedRank.en).replace("{n}", saveState.rank);
        return `<span class="save-status saved">${txt}</span>`;
    }
    if (saveState.status === "failed") return `<span class="save-status failed">${t("saveFailed")}</span>`;
    return "";
}

function updateSaveStatusDOM() {
    const el = document.getElementById("saveStatus");
    if (el) el.innerHTML = saveStatusText();
}

async function postScore(name, score, total) {
    try {
        const res = await fetch(API_BASE + "/api/score", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, score, total })
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.ok) {
            saveState = { status: "saved", rank: data.rank, error: null };
        } else {
            saveState = { status: "failed", rank: null, error: (data && data.error) || ("HTTP " + res.status) };
        }
    } catch (e) {
        saveState = { status: "failed", rank: null, error: e.message };
    }
    updateSaveStatusDOM();
}

function boardHtml() {
    if (board.loading) return `<div class="board-empty">${t("loadingBoard")}</div>`;
    if (board.error) return `<div class="board-empty">${t("boardEmpty")}</div>`;
    if (!board.list.length) return `<div class="board-empty">${t("boardEmpty")}</div>`;
    const rows = board.list.slice(0, 10).map((s, i) => `
        <div class="board-row ${i < 3 ? "top" + (i + 1) : ""}">
            <span class="board-rank">${i + 1}</span>
            <span class="board-name">${escapeHtml(s.name)}</span>
            <span class="board-score">${s.score}<small>/${s.total}</small></span>
        </div>
    `).join("");
    return `<div class="board-list">${rows}</div>`;
}

function renderBoardBody() {
    const el = document.getElementById("boardBody");
    if (el) el.innerHTML = boardHtml();
}

async function refreshBoard() {
    board = { loading: true, list: [], error: null };
    renderBoardBody();
    try {
        const res = await fetch(API_BASE + "/api/scores");
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.ok) board = { loading: false, list: data.scores || [], error: null };
        else board = { loading: false, list: [], error: "bad" };
    } catch (e) {
        board = { loading: false, list: [], error: e.message };
    }
    renderBoardBody();
}

// ===== 渲染：名字输入 =====
function renderName() {
    const lang = L();
    wrap().innerHTML = `
        <div class="quiz-card name-card">
            <div class="quiz-hero">🎮</div>
            <h2 class="quiz-h2">${UI.enterName[lang]}</h2>
            <input type="text" id="nameInput" class="name-input"
                placeholder="${UI.namePh[lang]}" maxlength="20" autocomplete="off">
            <div class="name-error" id="nameError"></div>
            <button class="quiz-btn primary" id="startBtn">${UI.start[lang]}</button>
        </div>
    `;
    const input = document.getElementById("nameInput");
    if (playerName) input.value = playerName;
    input.focus();
    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") startQuiz();
    });
    document.getElementById("startBtn").addEventListener("click", startQuiz);
}

function startQuiz() {
    const input = document.getElementById("nameInput");
    const val = (input.value || "").trim();
    const err = document.getElementById("nameError");
    if (!val) {
        err.textContent = t("nameRequired");
        input.focus();
        return;
    }
    playerName = val;
    answers = new Array(QUIZ.length).fill(null);
    stage = "quiz";
    render();
}

// ===== 渲染：答题 =====
function renderQuiz() {
    const lang = L();
    wrap().innerHTML = `
        <div class="quiz-card">
            <div class="quiz-progress">
                <span>${t("yourName")}: <strong>${escapeHtml(playerName)}</strong></span>
                <span>${QUIZ.length} ${UI.questionOf[lang] || "questions"}</span>
            </div>
            <div class="quiz-list">
                ${QUIZ.map((item, qi) => `
                    <div class="quiz-question" data-qi="${qi}">
                        <div class="q-head">
                            ${item.img ? `<img src="${item.img}" alt="${item.gpu}" class="q-img">` : `<div class="q-img q-img-badge">📖</div>`}
                            <div class="q-text">
                                <div class="q-num">${qi + 1}.</div>
                                <div class="q-title">${item.q[lang]}</div>
                            </div>
                        </div>
                        <div class="q-options">
                            ${item.options.map((opt, oi) => `
                                <label class="q-option ${answers[qi] === oi ? "selected" : ""}">
                                    <input type="radio" name="q${qi}" value="${oi}"
                                        ${answers[qi] === oi ? "checked" : ""}>
                                    <span>${opt}</span>
                                </label>
                            `).join("")}
                        </div>
                    </div>
                `).join("")}
            </div>
            <div class="essay-section">
                <div class="essay-title">${t("essayTitle")}</div>
                ${ESSAY.map((e, i) => `
                    <div class="essay-q">
                        <div class="essay-q-title">${i + 1}. ${e.q[lang]}</div>
                        <textarea data-ei="${i}" placeholder="${t("essayPh")}">${escapeHtml(essayAnswers[i] || "")}</textarea>
                    </div>
                `).join("")}
            </div>
            <div class="quiz-actions">
                <button class="quiz-btn primary" id="submitBtn">${t("submit")}</button>
            </div>
        </div>
    `;
    document.getElementById("submitBtn").addEventListener("click", submitQuiz);
}

function submitQuiz() {
    hasPlayed = true;
    saveResult();
    const score = computeScore();
    saveState = { status: "saving", rank: null, error: null };
    stage = "result";
    render();
    postScore(playerName, score, QUIZ.length);
    refreshBoard();
}

// ===== 渲染：结果 =====
function renderResult() {
    const lang = L();
    let score = 0;
    QUIZ.forEach((item, qi) => {
        if (answers[qi] === item.answer) score++;
    });
    const pct = Math.round((score / QUIZ.length) * 100);
    const msg = !hasPlayed ? t("notPlayed") : pct >= 80 ? t("congrats") : pct >= 50 ? t("good") : t("ok");

    wrap().innerHTML = `
        <div class="quiz-card result-card">
            <h2 class="quiz-h2">${t("resultTitle")}</h2>
            <div class="result-summary">
                <div class="result-name">${t("yourName")}: <strong>${escapeHtml(playerName)}</strong></div>
                <div class="result-score">
                    <span class="score-num">${score}</span>
                    <span class="score-total">/ ${QUIZ.length}</span>
                </div>
                <div class="result-pct">${pct}%</div>
                <div class="result-msg">${msg}</div>
            </div>
            <div id="saveStatus">${saveStatusText()}</div>
            ${hasPlayed ? `
            <div class="result-detail">
                ${QUIZ.map((item, qi) => {
                    const user = answers[qi];
                    const correct = user === item.answer;
                    const userText = user === null ? t("unanswered") : item.options[user];
                    return `
                        <div class="result-row ${correct ? "right" : "wrong"}">
                            <div class="rr-mark">${correct ? "✓" : "✗"}</div>
                            <div class="rr-body">
                                <div class="rr-gpu">${item.gpu}</div>
                                <div class="rr-correct">${t("correct")}: <strong>${item.options[item.answer]}</strong></div>
                                <div class="rr-user">${t("yourAnswer")}: <strong>${userText}</strong></div>
                            </div>
                        </div>
                    `;
                }).join("")}
            </div>
            <div class="result-essay">
                <div class="essay-title">${t("essayTitle")}</div>
                ${ESSAY.map((e, i) => `
                    <div class="essay-q">
                        <div class="essay-q-title">${i + 1}. ${e.q[lang]}</div>
                        <div class="result-essay-text" data-empty="${t("unanswered")}">${escapeHtml(essayAnswers[i] || "")}</div>
                    </div>
                `).join("")}
            </div>
            ` : `<div class="result-empty">${t("notPlayed")}</div>`}
            <div class="result-board">
                <div class="board-title">${t("leaderboard")}</div>
                <div id="boardBody">${boardHtml()}</div>
            </div>
            <div class="quiz-actions">
                <button class="quiz-btn primary" id="restartBtn">${hasPlayed ? t("restart") : t("start")}</button>
            </div>
        </div>
    `;
    document.getElementById("restartBtn").addEventListener("click", () => {
        answers = new Array(QUIZ.length).fill(null);
        essayAnswers = new Array(ESSAY.length).fill("");
        stage = "quiz";
        render();
    });
}

function escapeHtml(s) {
    const div = document.createElement("div");
    div.textContent = s;
    return div.innerHTML;
}

// ===== 总渲染分发 =====
function render() {
    if (stage === "name") renderName();
    else if (stage === "quiz") renderQuiz();
    else renderResult();
}

// ===== 初始化 =====
document.addEventListener("DOMContentLoaded", () => {
    loadResult(); // 恢复上次的名字（预填到输入框）
    render();
    refreshBoard(); // 加载排行榜
    // 切换语言时重渲染（保持当前 stage / 名字 / 已选答案）
    document.addEventListener("langchange", render);

    // 事件委托：处理选项选中
    wrap().addEventListener("change", (e) => {
        const input = e.target;
        if (input.name && input.name.startsWith("q")) {
            const qi = parseInt(input.name.slice(1), 10);
            answers[qi] = parseInt(input.value, 10);
            // 更新选中样式
            const qEl = input.closest(".quiz-question");
            qEl.querySelectorAll(".q-option").forEach((el) => el.classList.remove("selected"));
            input.closest(".q-option").classList.add("selected");
        }
    });

    // 事件委托：写作题输入
    wrap().addEventListener("input", (e) => {
        const ta = e.target;
        if (ta.tagName === "TEXTAREA" && ta.dataset.ei !== undefined) {
            essayAnswers[parseInt(ta.dataset.ei, 10)] = ta.value;
        }
    });
});
