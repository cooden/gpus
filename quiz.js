/* ============================================================
 *  显存答题（GPU VRAM Quiz）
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
// 默认直接出成绩；上次答题记录从 localStorage 恢复
const STORAGE_KEY = "gpu-quiz-last";
let stage = "result"; // name | quiz | result
let playerName = "Player";
let answers = new Array(QUIZ.length).fill(null);
let essayAnswers = new Array(ESSAY.length).fill("");
let hasPlayed = false;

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
                            <img src="${item.img}" alt="${item.gpu}" class="q-img">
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
    stage = "result";
    render();
}

// ===== 渲染：结果 =====
function renderResult() {
    const lang = L();
    let score = 0;
    QUIZ.forEach((item, qi) => {
        if (answers[qi] === item.answer) score++;
    });
    const pct = Math.round((score / QUIZ.length) * 100);
    const msg = pct >= 80 ? t("congrats") : pct >= 50 ? t("good") : t("ok");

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
    loadResult(); // 恢复上次成绩，默认直接出成绩
    render();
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
