/* ============================================================
 *  共享语言切换脚本（index 与 quiz 共用）
 *  - 默认英文（localStorage 无记录时用 en）
 *  - 通过 [data-zh][data-en] 切换文案
 *  - 切换时派发 langchange 事件，各页面自行监听重渲染
 * ============================================================ */
(function () {
    function apply(lang) {
        window.currentLang = lang;
        localStorage.setItem("gpu-lang", lang);
        document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";

        document.querySelectorAll("[data-zh][data-en]").forEach((el) => {
            el.textContent = el.getAttribute("data-" + lang);
        });

        const btn = document.getElementById("langToggle");
        if (btn) {
            btn.querySelector(".lang-zh").classList.toggle("active", lang === "zh");
            btn.querySelector(".lang-en").classList.toggle("active", lang === "en");
        }

        document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
    }

    window.setLanguage = apply;

    document.addEventListener("DOMContentLoaded", () => {
        const saved = localStorage.getItem("gpu-lang") || "en";
        apply(saved);

        const btn = document.getElementById("langToggle");
        if (btn) {
            btn.addEventListener("click", () => {
                apply(window.currentLang === "zh" ? "en" : "zh");
            });
        }
    });
})();
