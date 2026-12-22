// Russian for Russian-speaking browsers, English otherwise; a picked language is remembered.
(function () {
    var root = document.documentElement;
    var saved = null;
    try { saved = localStorage.getItem("lang"); } catch (e) {}
    var lang = /^(ru|en)$/.test(saved) ? saved : (/^ru\b/i.test(navigator.language || "") ? "ru" : "en");

    function apply(value) {
        root.lang = value;
        document.querySelectorAll(".lang button").forEach(function (button) {
            button.setAttribute("aria-pressed", String(button.dataset.set === value));
        });
        var title = document.querySelector("title[data-" + value + "]");
        if (title) document.title = title.getAttribute("data-" + value);
    }

    apply(lang);
    document.addEventListener("click", function (event) {
        var button = event.target.closest(".lang button");
        if (!button) return;
        try { localStorage.setItem("lang", button.dataset.set); } catch (e) {}
        apply(button.dataset.set);
    });
})();
const demo = document.querySelector('.demo');
if (demo) {
    const stage = demo.closest('.stage');
    const timer = stage.querySelector('.float b');
    let countdown;
    demo.addEventListener('click', () => {
        clearInterval(countdown);
        const done = stage.classList.toggle('done');
        demo.querySelector('[data-lang=ru]').textContent = done ? 'Отменить отметку' : 'Отметить подход';
        demo.querySelector('[data-lang=en]').textContent = done ? 'Undo set' : 'Log set';
        timer.textContent = '01:30';
        if (!done) return;
        const end = Date.now() + 90000;
        countdown = setInterval(() => {
            const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
            timer.textContent = `0${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
            if (!left) clearInterval(countdown);
        }, 1000);
    });
}

if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add('visible');
            reveal.unobserve(entry.target);
        }
    });
    document.querySelectorAll('.reveal').forEach(section => reveal.observe(section));
}
