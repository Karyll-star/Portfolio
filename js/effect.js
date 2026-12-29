(function () {
    'use strict';

    function init() {
        var body = document.body || document.getElementsByTagName('body')[0];
        var lightSetting = true;
        try { lightSetting = body.dataset.lightEnabled !== 'false'; } catch (e) { lightSetting = true; }

        var prefersReducedMotion = false;
        try {
            prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        } catch (e) {}

        var light = document.getElementById('light');
        var fsright = document.querySelector('.fsright');
        var firstScreen = document.querySelector('.firstScreen');

        var lightActive = false;
        var splineMounted = false;
        var splineScriptRequested = false;

        // 仅在桌面端按需挂载 Spline 3D 模型，避免移动端白耗数 MB 流量与 WebGL 初始化
        function mountSplineIfNeeded() {
            if (splineMounted || !fsright) return;
            var url = fsright.getAttribute('data-spline-url');
            if (!url) return;

            if (!splineScriptRequested) {
                splineScriptRequested = true;
                var script = document.createElement('script');
                script.type = 'module';
                script.src = 'https://unpkg.com/@splinetool/viewer@1.11.4/build/spline-viewer.js';
                document.head.appendChild(script);
            }

            var viewer = document.createElement('spline-viewer');
            viewer.setAttribute('loading-anim-type', 'spinner-small-light');
            viewer.setAttribute('url', url);
            fsright.appendChild(viewer);
            splineMounted = true;
        }

        // 根据视口宽度管理光效与 Spline 模型（修复小屏切回大屏无法恢复的 Bug）
        function manageViewportElements() {
            var isSmallScreen = window.innerWidth < 768;

            if (isSmallScreen) {
                lightActive = false;
                if (light) light.style.display = 'none';
                if (fsright) fsright.style.display = 'none';
            } else {
                lightActive = lightSetting && !prefersReducedMotion;
                if (light) light.style.display = lightActive ? 'block' : 'none';
                if (fsright) {
                    fsright.style.display = 'block';
                    mountSplineIfNeeded();
                }
            }
        }

        manageViewportElements();

        // 使用 translate3d + requestAnimationFrame 驱动光效，全程只走 GPU 合成层，零重排
        var pos = { x: -9999, y: -9999 };
        var rafId = null;

        if (light && !prefersReducedMotion) {
            document.addEventListener('mousemove', function (event) {
                if (!lightActive) return;
                pos.x = event.clientX - 430;
                pos.y = event.clientY - 400;
                if (!rafId) {
                    rafId = window.requestAnimationFrame(function () {
                        if (light && lightActive) {
                            light.style.transform = 'translate3d(' + pos.x + 'px, ' + pos.y + 'px, 0)';
                        }
                        rafId = null;
                    });
                }
            }, { passive: true });
        }

        // 防抖 resize 监听（无论初始是否小屏均正常注册）
        var resizeTimer = null;
        window.addEventListener('resize', function () {
            if (resizeTimer) clearTimeout(resizeTimer);
            resizeTimer = setTimeout(manageViewportElements, 150);
        }, { passive: true });

        // 微信二维码：首次悬停或聚焦时保留已加载类，确保退出过渡平滑且首屏零外链请求
        var mecodes = document.querySelectorAll('.mecode');
        for (var i = 0; i < mecodes.length; i++) {
            (function (codeEl) {
                var parentLink = codeEl.parentElement;
                if (!parentLink) return;
                function markLoaded() {
                    codeEl.classList.add('mecode-loaded');
                }
                parentLink.addEventListener('mouseenter', markLoaded, { once: true, passive: true });
                parentLink.addEventListener('focus', markLoaded, { once: true });
            })(mecodes[i]);
        }

        // 统一的 IntersectionObserver 视口调度器
        var chips = document.querySelector('.chips');
        var brain = document.querySelector('.brain');
        var thrdimg = document.querySelector('.thrdimg');
        var lazyVideos = document.querySelectorAll('video.lazy-video');

        if ('IntersectionObserver' in window) {
            // 1. 首屏以下区块背景图：提前 300px 触发加载，视觉无缝
            var bgObserver = new IntersectionObserver(function (entries, observer) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('bg-loaded');
                        observer.unobserve(entry.target);
                    }
                });
            }, { rootMargin: '300px 0px' });

            if (chips) bgObserver.observe(chips);
            if (brain) bgObserver.observe(brain);

            // 2. 3D 滚动长条：仅在视口内运行动画
            if (thrdimg) {
                var animObserver = new IntersectionObserver(function (entries) {
                    entries.forEach(function (entry) {
                        entry.target.classList.toggle('in-view', entry.isIntersecting);
                    });
                }, { rootMargin: '50px 0px' });
                animObserver.observe(thrdimg);
            }

            // 3. 首屏 3D 模型离开视口时隐藏合成，减少离屏 WebGL 渲染开销
            if (firstScreen && fsright) {
                var splineObserver = new IntersectionObserver(function (entries) {
                    entries.forEach(function (entry) {
                        if (window.innerWidth >= 768) {
                            fsright.style.visibility = entry.isIntersecting ? 'visible' : 'hidden';
                        }
                    });
                }, { rootMargin: '100px 0px' });
                splineObserver.observe(firstScreen);
            }

            // 4. 视频按需加载 + 滚入播放 / 滚出暂停
            if (lazyVideos.length) {
                var videoLoadObserver = new IntersectionObserver(function (entries, observer) {
                    entries.forEach(function (entry) {
                        if (entry.isIntersecting) {
                            var video = entry.target;
                            var src = video.getAttribute('data-src');
                            if (src && !video.getAttribute('src')) {
                                video.setAttribute('src', src);
                                video.load();
                            }
                            observer.unobserve(video);
                        }
                    });
                }, { rootMargin: '250px 0px' });

                var videoPlayObserver = new IntersectionObserver(function (entries) {
                    entries.forEach(function (entry) {
                        var video = entry.target;
                        if (!video.getAttribute('src')) return;
                        if (entry.isIntersecting) {
                            var playPromise = video.play();
                            if (playPromise && typeof playPromise.catch === 'function') {
                                playPromise.catch(function () {});
                            }
                        } else if (!video.paused) {
                            video.pause();
                        }
                    });
                }, { threshold: 0.15 });

                for (var v = 0; v < lazyVideos.length; v++) {
                    videoLoadObserver.observe(lazyVideos[v]);
                    videoPlayObserver.observe(lazyVideos[v]);
                }
            }
        } else {
            // 极老浏览器降级：立即展示全部背景与视频
            if (chips) chips.classList.add('bg-loaded');
            if (brain) brain.classList.add('bg-loaded');
            if (thrdimg) thrdimg.classList.add('in-view');
            for (var k = 0; k < lazyVideos.length; k++) {
                var fallbackSrc = lazyVideos[k].getAttribute('data-src');
                if (fallbackSrc) lazyVideos[k].setAttribute('src', fallbackSrc);
            }
        }
    }

    if (document.readyState !== 'loading') {
        init();
    } else {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    }
})();
