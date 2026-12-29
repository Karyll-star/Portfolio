(function () {
    'use strict';

    function setupHeroBgObserver() {
        var firstScreen = document.querySelector('.firstScreen');
        var bglight = document.querySelector('.bglight');
        if (!firstScreen || !bglight || !('IntersectionObserver' in window)) return;

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                bglight.classList.toggle('is-offscreen', !entry.isIntersecting);
            });
        }, { rootMargin: '120px 0px' });

        observer.observe(firstScreen);
    }

    if (document.readyState !== 'loading') {
        setupHeroBgObserver();
    } else {
        document.addEventListener('DOMContentLoaded', setupHeroBgObserver, { once: true });
    }

    window.addEventListener('load', function () {
        // 若 body 上设置 data-light-enabled="false" 则禁用光效
        var body = document.body || document.getElementsByTagName('body')[0];
        var enabled = true;
        try { enabled = body.dataset.lightEnabled !== 'false'; } catch (e) { enabled = true; }

        /* 获取 light 元素 */
        var light = document.getElementById("light");
        if (!light || !enabled) return;

        // 使用 requestAnimationFrame 做节流，避免频繁重排
        var pos = { left: 0, top: 0 };
        var rafId = null;

        document.addEventListener('mousemove', function (event) {
            pos.left = event.clientX - 285;
            pos.top = event.clientY - 255;
            if (!rafId) {
                rafId = window.requestAnimationFrame(function update() {
                    light.style.left = pos.left + "px";
                    light.style.top = pos.top + "px";
                    rafId = null;
                });
            }
        }, { passive: true });
    });
})();
