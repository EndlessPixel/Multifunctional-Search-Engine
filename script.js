// 搜索引擎
function searchEngine(engine) {
    const keyword = document.querySelector(".search-box").value.trim();
    if (!keyword) return;

    let url = '';
    switch (engine) {
        case "bing": url = "https://www.bing.com/search?q=" + encodeURIComponent(keyword); break;
        case "baidu": url = "https://www.baidu.com/s?wd=" + encodeURIComponent(keyword); break;
        case "google": url = "https://www.google.com/search?q=" + encodeURIComponent(keyword); break;
        case "sogou": url = "https://www.sogou.com/web?query=" + encodeURIComponent(keyword); break;
        case "sm": url = "https://www.sm.cn/s?q=" + encodeURIComponent(keyword); break;
        default: return;
    }
    window.open(url, "_blank");
}

// 国际化核心
let currentLang = 'zh';
function changeLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;

    // 更新所有带 data-zh / data-en 的元素
    document.querySelectorAll('[data-zh][data-en]').forEach(el => {
        if (el.tagName === 'INPUT' && el.placeholder) {
            el.placeholder = el.getAttribute(`data-${lang}`);
        } else if (el.tagName === 'TITLE') {
            document.title = el.getAttribute(`data-${lang}`);
        } else {
            el.innerText = el.getAttribute(`data-${lang}`);
        }
    });

    // 按钮高亮
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.innerText.toLowerCase().startsWith(lang)) btn.classList.add('active');
    });
}