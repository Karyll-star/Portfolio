/**
 * me.karyll.fun 作品集渲染与交互
 * 整体结构：T1 核心主打（7项） + T2 分类作品库（10项） + T3/T4 轻展示画廊（12项） + 经历与荣誉
 * 卡片质感：沿用原版 me2021 毛玻璃、Noto Serif SC 排版与黑线框按钮
 */

(function () {
    "use strict";

    var data = window.PORTFOLIO_DATA;
    if (!data) return;

    var isAuditMode = false;
    try {
        isAuditMode = new URLSearchParams(window.location.search).get("audit") === "1";
    } catch (e) {
        isAuditMode = false;
    }

    var state = {
        selectedCategory: "全部",
        galleryTier: "全部",
        modalType: "project",
        modalList: [],
        modalIndex: -1
    };

    var MEDAL_ICON_SVG =
        '<svg class="pj-medal-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
            '<path d="M8.5 14.5L6.5 21.5L12 18.8L17.5 21.5L15.5 14.5" fill="#D97706" fill-opacity="0.3" stroke="#9A5B00" stroke-width="1.8" stroke-linejoin="round"/>' +
            '<circle cx="12" cy="9.5" r="6" fill="#F7C948" stroke="#9A5B00" stroke-width="1.8"/>' +
            '<path d="M8.2 6.8A4.6 4.6 0 0 1 14.5 5.4" stroke="#FFF6CC" stroke-width="1.4" stroke-linecap="round"/>' +
            '<path d="M12 6.6L12.95 8.52L15.07 8.83L13.53 10.33L13.9 12.44L12 11.44L10.1 12.44L10.47 10.33L8.93 8.83L11.05 8.52L12 6.6Z" fill="#784200"/>' +
        "</svg>";

    function renderBadge(item, baseClass) {
        if (!item.badge) return "";
        if (item.badgeTone === "gold") {
            return '<span class="' + baseClass + " " + baseClass + '--gold">' + MEDAL_ICON_SVG + escapeHtml(item.badge) + "</span>";
        }
        return '<span class="' + baseClass + '">' + escapeHtml(item.badge) + "</span>";
    }

    function escapeHtml(str) {
        if (str === null || str === undefined) return "";
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function renderCardCover(item) {
        if (item.tier === "T1" && item.cover && item.cover.trim()) {
            var c = item.collage || {};
            var videoPill = item.video && item.video.trim()
                ? '<span class="pj-collage-video">▶ 演示视频</span>'
                : "";
            var peekImg = c.sub || c.main || "";
            var floatImg = c.main || c.sub || "";
            var galleryCount = (item.gallery && item.gallery.length) ? item.gallery.length : 0;
            var peekLabel = (item.video && item.video.trim())
                ? ("视频 · " + galleryCount + " 实景图")
                : ("实景图集 · " + (galleryCount || 2) + " 图");
            return (
                '<div class="pj-collage pj-collage--editorial">' +
                    '<div class="pj-collage-main">' +
                        '<img src="' + escapeHtml(item.cover) + '" loading="lazy" alt="' + escapeHtml(item.title) + '">' +
                    "</div>" +
                    '<div class="pj-collage-sheen" aria-hidden="true"></div>' +
                    '<div class="pj-collage-top">' +
                        '<span class="pj-collage-index">NO.' + escapeHtml(item.id) + "</span>" +
                        videoPill +
                    "</div>" +
                    (floatImg
                        ? '<div class="pj-collage-float" aria-hidden="true">' +
                            '<img src="' + escapeHtml(floatImg) + '" loading="lazy" alt="">' +
                            '<span class="pj-collage-float-tag">实景预览</span>' +
                          "</div>"
                        : "") +
                    (peekImg
                        ? '<div class="pj-collage-peek" aria-hidden="true">' +
                            '<span class="pj-peek-thumb"><img src="' + escapeHtml(peekImg) + '" loading="lazy" alt=""></span>' +
                            '<span class="pj-peek-text">' +
                                "<em>" + escapeHtml(peekLabel) + "</em>" +
                            "</span>" +
                          "</div>"
                        : "") +
                "</div>"
            );
        }
        if (item.cover && item.cover.trim()) {
            return '<img src="' + escapeHtml(item.cover) + '" loading="lazy" alt="' + escapeHtml(item.title) + '">';
        }
        var auditHtml = isAuditMode
            ? '<span class="pj-audit-tag">待传图床 · ' + escapeHtml(item.sourceHost) + "</span>"
            : "<span>" + escapeHtml(item.period) + "</span>";

        return (
            '<div class="pj-cover-placeholder">' +
                '<div class="pj-cover-top">' +
                    '<span class="pj-cover-num">NO.' + escapeHtml(item.id) + "</span>" +
                    "<span>" + escapeHtml(item.category) + "</span>" +
                "</div>" +
                '<div class="pj-cover-main">' +
                    '<div class="pj-cover-title">' + escapeHtml(item.title) + "</div>" +
                    '<div class="pj-cover-sub">' + escapeHtml(item.subtitle) + "</div>" +
                "</div>" +
                '<div class="pj-cover-foot">' +
                    "<span>" + escapeHtml((item.tags || []).slice(0, 2).join(" / ")) + "</span>" +
                    auditHtml +
                "</div>" +
            "</div>"
        );
    }

    function renderAuditBanner() {
        if (!isAuditMode) return;
        var slot = document.getElementById("projects-audit-slot");
        if (!slot) return;

        var total = data.projects.length;
        var filled = data.projects.filter(function (p) { return p.cover && p.cover.trim(); }).length;
        var gList = data.galleryItems || [];
        var gFilled = gList.filter(function (g) { return g.cover && g.cover.trim(); }).length;
        slot.innerHTML =
            '<div class="pj-audit-banner">' +
                "<span>Cloudflare 图床补图进度（?audit=1）：主项目 " + filled + " / " + total + "，画廊 " + gFilled + " / " + gList.length + "</span>" +
                "<span>上传至 https://img.karyll.fun/ 后填入 js/projects-data.js 即生效</span>" +
            "</div>";
    }

    /* ---------- 1. T1 核心主打（原版 .portfoliocard 大横卡） ---------- */
    function renderFeatured() {
        var container = document.getElementById("featured-projects");
        if (!container) return;

        var t1List = data.projects.filter(function (p) { return p.tier === "T1"; });
        container.innerHTML = t1List.map(function (item) {
            var tagLine = (item.tags || []).slice(0, 4).join(" - ");
            return (
                '<div class="portfoliocard pj-card" data-project-id="' + escapeHtml(item.id) + '">' +
                    '<div class="pj-card-cover" role="button" tabindex="0" aria-label="查看 ' + escapeHtml(item.title) + ' 详情">' +
                        renderCardCover(item) +
                    "</div>" +
                    '<div class="desc">' +
                        '<div>' +
                            '<div class="pj-kicker">' +
                                '<span class="pj-kicker-tags">' + escapeHtml(tagLine) + "</span>" +
                                renderBadge(item, "pj-kicker-badge") +
                            "</div>" +
                            "<h2>" + escapeHtml(item.title) + "</h2>" +
                            "<p>" + escapeHtml(item.summary) + "</p>" +
                        "</div>" +
                        '<div class="pj-card-actions">' +
                            '<button type="button" class="pj-detail-trigger" data-open-project="' + escapeHtml(item.id) + '">作品详情</button>' +
                            '<span class="pj-card-meta-right">' + escapeHtml(item.period) + " · " + escapeHtml(item.role) + "</span>" +
                        "</div>" +
                    "</div>" +
                "</div>"
            );
        }).join("");

        bindParallaxHover(container.querySelectorAll(".pj-card"));
    }

    function bindParallaxHover(cards) {
        var supportsHover = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!supportsHover || reducedMotion) return;

        cards.forEach(function (card) {
            card.addEventListener("mousemove", function (e) {
                var rect = card.getBoundingClientRect();
                var px = (e.clientX - rect.left) / rect.width;
                var py = (e.clientY - rect.top) / rect.height;
                var dx = (px - 0.5) * 14;
                var dy = (py - 0.5) * 10;
                var rx = ((0.5 - py) * 4.5).toFixed(2) + "deg";
                var ry = ((px - 0.5) * 5.5).toFixed(2) + "deg";
                card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
                card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
                card.style.setProperty("--px", dx.toFixed(1) + "px");
                card.style.setProperty("--py", dy.toFixed(1) + "px");
                card.style.setProperty("--rx", rx);
                card.style.setProperty("--ry", ry);
            }, { passive: true });

            card.addEventListener("mouseleave", function () {
                card.style.setProperty("--px", "0px");
                card.style.setProperty("--py", "0px");
                card.style.setProperty("--rx", "0deg");
                card.style.setProperty("--ry", "0deg");
            });
        });
    }

    /* ---------- 1.5 实习经历（独占一行、左右交错异形毛玻璃卡 + 视差/节点联动交互） ---------- */
    function renderInternshipVisual(item) {
        var v = item.visual || {};
        if (v.type === "workflow") {
            var nodesHtml = (v.nodes || []).map(function (nd, idx) {
                return (
                    '<button type="button" class="intern-wf-node' + (idx === 0 ? " is-active" : "") + '" data-intern-step="' + idx + '">' +
                        '<span class="intern-wf-step">' + escapeHtml(nd.step) + "</span>" +
                        '<span class="intern-wf-copy">' +
                            "<strong>" + escapeHtml(nd.title) + "</strong>" +
                            "<em>" + escapeHtml(nd.sub) + "</em>" +
                        "</span>" +
                        '<span class="intern-wf-dot" aria-hidden="true"></span>' +
                    "</button>"
                );
            }).join("");

            var statusOpenAttr = item.detail
                ? ' data-open-internship="' + escapeHtml(item.id) + '" role="button" tabindex="0" aria-label="查看 ' + escapeHtml(item.company) + ' 实习详录"'
                : "";
            var statusCls = item.detail ? "intern-wf-status intern-wf-status--clickable" : "intern-wf-status";
            return (
                '<div class="intern-visual intern-visual--workflow">' +
                    '<div class="intern-wf-header">' +
                        '<span class="intern-wf-pill"><i class="intern-pulse" aria-hidden="true"></i>' + escapeHtml(v.kicker || "") + "</span>" +
                        '<span class="intern-wf-index">NO.' + escapeHtml(item.indexLabel || "01") + "</span>" +
                    "</div>" +
                    '<div class="intern-wf-canvas">' +
                        '<svg class="intern-wf-wires" viewBox="0 0 280 180" fill="none" aria-hidden="true">' +
                            '<path d="M52 34 C 138 34, 118 90, 212 90" stroke="rgba(60,44,255,0.28)" stroke-width="2" stroke-dasharray="4 4"/>' +
                            '<path d="M212 90 C 122 90, 140 146, 56 146" stroke="rgba(60,44,255,0.28)" stroke-width="2" stroke-dasharray="4 4"/>' +
                        "</svg>" +
                        '<div class="intern-wf-nodes">' + nodesHtml + "</div>" +
                    "</div>" +
                    '<div class="' + statusCls + '"' + statusOpenAttr + ">" +
                        "<span>" + escapeHtml(v.statusText || "") + "</span>" +
                        (item.detail ? '<em class="intern-wf-open">详录 ↗</em>' : "") +
                    "</div>" +
                "</div>"
            );
        }

        if (v.type === "collage") {
            var openAttr = item.detail
                ? ' data-open-internship="' + escapeHtml(item.id) + '" role="button" tabindex="0" aria-label="查看 ' + escapeHtml(item.company) + ' 实习详录"'
                : (item.relatedProjectId
                    ? ' data-open-project="' + escapeHtml(item.relatedProjectId) + '" role="button" tabindex="0" aria-label="查看 ' + escapeHtml(item.company) + ' 关联项目详情"'
                    : "");
            return (
                '<div class="intern-visual intern-visual--collage"' + openAttr + ">" +
                    '<div class="intern-collage-main">' +
                        '<img src="' + escapeHtml(v.mainImage) + '" loading="lazy" alt="' + escapeHtml(v.mainAlt || item.company) + '">' +
                    "</div>" +
                    (v.subImage
                        ? '<div class="intern-collage-sub">' +
                            '<img src="' + escapeHtml(v.subImage) + '" loading="lazy" alt="' + escapeHtml(v.subAlt || item.company) + '">' +
                          "</div>"
                        : "") +
                    '<div class="intern-collage-chip">' +
                        '<span class="intern-chip-label">' + escapeHtml(v.chipLabel || "") + "</span>" +
                        "<strong>" + escapeHtml(v.chipValue || "") + "</strong>" +
                    "</div>" +
                    '<span class="intern-visual-index">NO.' + escapeHtml(item.indexLabel || "02") + "</span>" +
                "</div>"
            );
        }

        return "";
    }

    function renderInternships() {
        var container = document.getElementById("internships-list");
        if (!container || !data.internships || !data.internships.length) return;

        container.innerHTML = data.internships.map(function (item, idx) {
            var isReverse = item.layout === "media-right" || idx % 2 === 1;
            var isWorkflow = item.visual && item.visual.type === "workflow";

            var highlightsHtml = (item.highlights || []).map(function (h, hIdx) {
                var stepAttr = isWorkflow ? ' data-intern-step="' + hIdx + '"' : "";
                var activeCls = isWorkflow && hIdx === 0 ? ' class="is-active"' : "";
                return (
                    "<li" + activeCls + stepAttr + ">" +
                        "<strong>" + escapeHtml(h.lead) + "：</strong>" +
                        "<span>" + escapeHtml(h.text) + "</span>" +
                    "</li>"
                );
            }).join("");

            var tagsHtml = (item.tags || []).map(function (t) {
                return '<span class="intern-tag">' + escapeHtml(t) + "</span>";
            }).join("");

            var actionHtml = item.detail
                ? '<button type="button" class="pj-detail-trigger pj-detail-trigger--sm" data-open-internship="' + escapeHtml(item.id) + '">查看实习详录 →</button>'
                : (item.relatedProjectId
                    ? '<button type="button" class="pj-detail-trigger pj-detail-trigger--sm" data-open-project="' + escapeHtml(item.relatedProjectId) + '">查看关联项目 →</button>'
                    : (item.footerNote ? '<span class="intern-foot-note">' + escapeHtml(item.footerNote) + "</span>" : ""));

            return (
                '<div class="intern-card-shell ' + (isReverse ? "intern-shell--bottom" : "intern-shell--top") + '">' +
                    '<article class="intern-card ' + (isReverse ? "intern-card--right" : "intern-card--left") + '" data-intern-id="' + escapeHtml(item.id) + '">' +
                        '<svg class="intern-seam-svg" aria-hidden="true"><path class="intern-seam-path" fill="none"/></svg>' +
                        '<div class="intern-spotlight" aria-hidden="true"></div>' +
                        '<div class="intern-visual-col">' +
                            renderInternshipVisual(item) +
                        "</div>" +
                        '<div class="intern-content-col">' +
                            '<div class="intern-head">' +
                                '<div class="intern-meta-row">' +
                                    '<span class="intern-period">' + escapeHtml(item.period) + "</span>" +
                                    renderBadge(item, "pj-kicker-badge") +
                                "</div>" +
                                (item.mode ? '<span class="intern-mode">' + escapeHtml(item.mode) + "</span>" : "") +
                            "</div>" +
                            '<div class="intern-title-group">' +
                                "<h2>" + escapeHtml(item.company) + "</h2>" +
                                '<div class="intern-role">' + escapeHtml(item.role) + "</div>" +
                            "</div>" +
                            '<p class="intern-summary">' + escapeHtml(item.summary) + "</p>" +
                            '<ul class="intern-highlights' + (isWorkflow ? " intern-highlights--interactive" : "") + '">' + highlightsHtml + "</ul>" +
                            '<div class="intern-footer">' +
                                '<div class="intern-tags">' + tagsHtml + "</div>" +
                                actionHtml +
                            "</div>" +
                        "</div>" +
                    "</article>" +
                "</div>"
            );
        }).join("");

        bindInternshipInteractions(container);
        setupInterlockingCards(container);
    }

    /**
     * 互锁咬合卡片（Interlocking Stepped-Seam Cards）精确圆角 SVG 路径计算
     * - 上卡右下角向上内凹 S=58px（x: 38% → 56% 斜坡过渡），下卡右上角向上凸起 S=58px 与之平行咬合
     * - 使用精确像素尺寸与圆角过渡生成原生 CSS clip-path: path(...) 及描边，保证任意高度下接缝等宽平行
     */
    function buildRoundedPolyPath(pts, radii) {
        var n = pts.length;
        var segs = [];
        for (var i = 0; i < n; i++) {
            var prev = pts[(i - 1 + n) % n];
            var curr = pts[i];
            var next = pts[(i + 1) % n];
            var v1x = prev[0] - curr[0], v1y = prev[1] - curr[1];
            var v2x = next[0] - curr[0], v2y = next[1] - curr[1];
            var len1 = Math.hypot(v1x, v1y) || 1;
            var len2 = Math.hypot(v2x, v2y) || 1;
            var r = Math.min(radii[i] || 18, len1 * 0.45, len2 * 0.45);
            var p1x = curr[0] + (v1x / len1) * r;
            var p1y = curr[1] + (v1y / len1) * r;
            var p2x = curr[0] + (v2x / len2) * r;
            var p2y = curr[1] + (v2y / len2) * r;
            if (i === 0) segs.push("M " + p1x.toFixed(1) + " " + p1y.toFixed(1));
            else segs.push("L " + p1x.toFixed(1) + " " + p1y.toFixed(1));
            segs.push("Q " + curr[0].toFixed(1) + " " + curr[1].toFixed(1) + " " + p2x.toFixed(1) + " " + p2y.toFixed(1));
        }
        segs.push("Z");
        return segs.join(" ");
    }

    function setupInterlockingCards(container) {
        var topCard = container.querySelector(".intern-card--left");
        var botCard = container.querySelector(".intern-card--right");
        if (!topCard || !botCard) return;

        var mqDesktop = window.matchMedia("(min-width: 901px)");

        function applyShapes() {
            if (!mqDesktop.matches) {
                [topCard, botCard].forEach(function (card) {
                    card.style.clipPath = "";
                    card.style.webkitClipPath = "";
                    var p = card.querySelector(".intern-seam-path");
                    if (p) p.setAttribute("d", "");
                });
                return;
            }

            var S = 58; // 咬合阶梯高度（与 CSS margin-top: -42px 配合，形成恒定 16px 平行斜缝）
            var pad = 0.75;

            // 上卡：底部左侧深、中部斜坡向上、右侧内凹 S
            var tw = topCard.offsetWidth;
            var th = topCard.offsetHeight;
            if (tw > 100 && th > 100) {
                var tx1 = tw * 0.37;
                var tx2 = tw * 0.56;
                var topClip = buildRoundedPolyPath([
                    [0, 0], [tw, 0], [tw, th - S], [tx2, th - S], [tx1, th], [0, th]
                ], [22, 22, 22, 34, 34, 22]);
                var topStroke = buildRoundedPolyPath([
                    [pad, pad], [tw - pad, pad], [tw - pad, th - S - pad], [tx2, th - S - pad], [tx1, th - pad], [pad, th - pad]
                ], [21, 21, 21, 33, 33, 21]);
                topCard.style.clipPath = 'path("' + topClip + '")';
                topCard.style.webkitClipPath = 'path("' + topClip + '")';
                var tSvg = topCard.querySelector(".intern-seam-svg");
                var tPath = topCard.querySelector(".intern-seam-path");
                if (tSvg && tPath) {
                    tSvg.setAttribute("viewBox", "0 0 " + tw + " " + th);
                    tPath.setAttribute("d", topStroke);
                }
            }

            // 下卡：顶部左侧下沉 S、中部平行斜坡向上、右侧凸起咬合进上卡凹槽
            var bw = botCard.offsetWidth;
            var bh = botCard.offsetHeight;
            if (bw > 100 && bh > 100) {
                var bx1 = bw * 0.37;
                var bx2 = bw * 0.56;
                var botClip = buildRoundedPolyPath([
                    [0, S], [bx1, S], [bx2, 0], [bw, 0], [bw, bh], [0, bh]
                ], [22, 34, 34, 22, 22, 22]);
                var botStroke = buildRoundedPolyPath([
                    [pad, S + pad], [bx1, S + pad], [bx2, pad], [bw - pad, pad], [bw - pad, bh - pad], [pad, bh - pad]
                ], [21, 33, 33, 21, 21, 21]);
                botCard.style.clipPath = 'path("' + botClip + '")';
                botCard.style.webkitClipPath = 'path("' + botClip + '")';
                var bSvg = botCard.querySelector(".intern-seam-svg");
                var bPath = botCard.querySelector(".intern-seam-path");
                if (bSvg && bPath) {
                    bSvg.setAttribute("viewBox", "0 0 " + bw + " " + bh);
                    bPath.setAttribute("d", botStroke);
                }
            }
        }

        // 双卡互锁呼吸联动：悬停其一时，另一张卡片轻微反向退让，突出共享斜缝互动感
        var shells = container.querySelectorAll(".intern-card-shell");
        shells.forEach(function (shell, i) {
            shell.addEventListener("mouseenter", function () {
                container.classList.remove("is-hover-top", "is-hover-bottom");
                container.classList.add(i === 0 ? "is-hover-top" : "is-hover-bottom");
            });
            shell.addEventListener("mouseleave", function () {
                container.classList.remove("is-hover-top", "is-hover-bottom");
            });
        });

        applyShapes();
        if ("ResizeObserver" in window) {
            var ro = new ResizeObserver(applyShapes);
            ro.observe(topCard);
            ro.observe(botCard);
        } else {
            window.addEventListener("resize", applyShapes);
        }
        if (mqDesktop.addEventListener) {
            mqDesktop.addEventListener("change", applyShapes);
        }
    }

    function bindInternshipInteractions(container) {
        var cards = container.querySelectorAll(".intern-card");
        var supportsHover = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        cards.forEach(function (card) {
            // 1. 节点 <-> 右侧条目双向联动高亮（iGroup 工作流卡片）
            var stepEls = card.querySelectorAll("[data-intern-step]");
            if (stepEls.length) {
                var setActiveStep = function (stepVal) {
                    stepEls.forEach(function (el) {
                        if (el.getAttribute("data-intern-step") === stepVal) {
                            el.classList.add("is-active");
                        } else {
                            el.classList.remove("is-active");
                        }
                    });
                };
                stepEls.forEach(function (el) {
                    var stepVal = el.getAttribute("data-intern-step");
                    el.addEventListener("mouseenter", function () { setActiveStep(stepVal); });
                    el.addEventListener("focus", function () { setActiveStep(stepVal); });
                    el.addEventListener("click", function () { setActiveStep(stepVal); });
                });
            }

            // 2. 桌面端多层视差与光斑跟随
            if (supportsHover && !reducedMotion) {
                card.addEventListener("mousemove", function (e) {
                    var rect = card.getBoundingClientRect();
                    var px = (e.clientX - rect.left) / rect.width;
                    var py = (e.clientY - rect.top) / rect.height;
                    var dx = (px - 0.5) * 14;
                    var dy = (py - 0.5) * 10;
                    card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
                    card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
                    card.style.setProperty("--px", dx.toFixed(1) + "px");
                    card.style.setProperty("--py", dy.toFixed(1) + "px");
                }, { passive: true });

                card.addEventListener("mouseleave", function () {
                    card.style.setProperty("--px", "0px");
                    card.style.setProperty("--py", "0px");
                });
            }
        });
    }

    /* ---------- 2. T2 分类作品库（双列原版毛玻璃卡片） ---------- */
    function renderSelectedTabs() {
        var tabsEl = document.getElementById("selected-tabs");
        if (!tabsEl) return;

        var t2List = data.projects.filter(function (p) { return p.tier === "T2"; });
        tabsEl.innerHTML = data.categories.map(function (cat) {
            var count = cat === "全部"
                ? t2List.length
                : t2List.filter(function (p) { return p.category === cat; }).length;
            var active = state.selectedCategory === cat ? " is-active" : "";
            return (
                '<button type="button" class="portfolio-tab' + active + '" data-selected-cat="' + escapeHtml(cat) + '">' +
                    escapeHtml(cat) +
                    '<span class="tab-count">' + count + "</span>" +
                "</button>"
            );
        }).join("");
    }

    function renderSelected() {
        var container = document.getElementById("selected-projects");
        if (!container) return;

        var t2List = data.projects.filter(function (p) {
            if (p.tier !== "T2") return false;
            if (state.selectedCategory === "全部") return true;
            return p.category === state.selectedCategory;
        });

        container.innerHTML = t2List.map(function (item) {
            var tagLine = (item.tags || []).slice(0, 3).join(" - ");
            return (
                '<article class="pj-selected-card" data-project-id="' + escapeHtml(item.id) + '">' +
                    '<div class="pj-grid-cover" role="button" tabindex="0" aria-label="查看 ' + escapeHtml(item.title) + ' 详情">' +
                        renderCardCover(item) +
                    "</div>" +
                    '<div class="pj-selected-body">' +
                        '<div class="pj-kicker">' +
                            '<span class="pj-kicker-tags">' + escapeHtml(tagLine) + "</span>" +
                            renderBadge(item, "pj-kicker-badge") +
                        "</div>" +
                        "<h2>" + escapeHtml(item.title) + "</h2>" +
                        "<p>" + escapeHtml(item.summary) + "</p>" +
                        '<div class="pj-card-actions">' +
                            '<button type="button" class="pj-detail-trigger pj-detail-trigger--sm" data-open-project="' + escapeHtml(item.id) + '">作品详情</button>' +
                            '<span class="pj-card-meta-right">' + escapeHtml(item.period) + "</span>" +
                        "</div>" +
                    "</div>" +
                "</article>"
            );
        }).join("");
    }

    /* ---------- 3. T3 & T4 画廊（三列毛玻璃轻展示画廊） ---------- */
    function renderGalleryTabs() {
        var tabsEl = document.getElementById("gallery-tabs");
        if (!tabsEl) return;

        var items = data.galleryItems || [];
        var opts = [
            { key: "全部", label: "全部" },
            { key: "T3", label: "T3 轻展示" },
            { key: "T4", label: "T4 提案与研究" }
        ];

        tabsEl.innerHTML = opts.map(function (opt) {
            var count = opt.key === "全部"
                ? items.length
                : items.filter(function (g) { return g.tier === opt.key; }).length;
            var active = state.galleryTier === opt.key ? " is-active" : "";
            return (
                '<button type="button" class="portfolio-tab' + active + '" data-gallery-tier="' + escapeHtml(opt.key) + '">' +
                    escapeHtml(opt.label) +
                    '<span class="tab-count">' + count + "</span>" +
                "</button>"
            );
        }).join("");
    }

    function renderGallery() {
        var gridEl = document.getElementById("gallery-grid");
        if (!gridEl) return;

        var items = (data.galleryItems || []).filter(function (g) {
            if (state.galleryTier === "全部") return true;
            return g.tier === state.galleryTier;
        });

        gridEl.innerHTML = items.map(function (item) {
            var coverHtml = item.cover && item.cover.trim()
                ? '<img src="' + escapeHtml(item.cover) + '" loading="lazy" alt="' + escapeHtml(item.title) + '">'
                : (
                    '<div class="pj-gallery-placeholder">' +
                        '<div class="pj-gallery-top">' +
                            '<span class="pj-gallery-tier">' + escapeHtml(item.tier) + " · " + escapeHtml(item.id) + "</span>" +
                            "<span>" + escapeHtml(item.period) + "</span>" +
                        "</div>" +
                        '<div class="pj-gallery-tag">' + escapeHtml(item.tag) + "</div>" +
                    "</div>"
                );

            return (
                '<article class="pj-gallery-card" data-open-gallery="' + escapeHtml(item.id) + '" role="button" tabindex="0">' +
                    '<div class="pj-gallery-cover">' + coverHtml + "</div>" +
                    '<div class="pj-gallery-body">' +
                        "<h3>" + escapeHtml(item.title) + "</h3>" +
                        "<p>" + escapeHtml(item.desc) + "</p>" +
                        '<div class="pj-gallery-foot">' +
                            (isAuditMode && (!item.cover || !item.cover.trim())
                                ? '<span class="pj-audit-tag">待传图床 · ' + escapeHtml(item.sourceHost) + "</span>"
                                : "<span>" + escapeHtml(item.tag) + "</span>") +
                            '<span class="pj-gallery-more">详情 →</span>' +
                        "</div>" +
                    "</div>" +
                "</article>"
            );
        }).join("");
    }

    /* ---------- 4. 经历与荣誉（双列毛玻璃卡片） ---------- */
    function renderTimeline() {
        var expEl = document.getElementById("timeline-experiences");
        var awardEl = document.getElementById("timeline-awards");
        if (!data.timeline) return;

        if (expEl) {
            expEl.innerHTML = data.timeline.experiences.map(function (e) {
                return (
                    "<li>" +
                        '<span class="tl-time">' + escapeHtml(e.period) + "</span>" +
                        '<div class="tl-text">' +
                            "<strong>" + escapeHtml(e.title) + "</strong>" +
                            "<span>" + escapeHtml(e.desc) + "</span>" +
                        "</div>" +
                    "</li>"
                );
            }).join("");
        }

        if (awardEl) {
            awardEl.innerHTML = data.timeline.awards.map(function (a) {
                return (
                    "<li>" +
                        '<span class="tl-time">' + escapeHtml(a.year) + " · " + escapeHtml(a.level) + "</span>" +
                        '<div class="tl-text"><strong>' + escapeHtml(a.title) + "</strong></div>" +
                    "</li>"
                );
            }).join("");
        }
    }

    /* ---------- 站内详情弹窗 ---------- */
    var modalEl = null;
    var modalBodyEl = null;
    var lastFocus = null;

    function ensureModal() {
        if (modalEl) return;
        modalEl = document.getElementById("project-modal");
        modalBodyEl = document.getElementById("project-modal-body");
        if (!modalEl) return;

        modalEl.addEventListener("click", function (e) {
            if (e.target === modalEl || e.target.closest("[data-close-modal]")) {
                closeModal();
            } else if (e.target.closest("[data-modal-prev]")) {
                stepModal(-1);
            } else if (e.target.closest("[data-modal-next]")) {
                stepModal(1);
            }
        });

        document.addEventListener("keydown", function (e) {
            if (!modalEl || !modalEl.classList.contains("is-open")) return;
            if (e.key === "Escape") closeModal();
            if (e.key === "ArrowLeft") stepModal(-1);
            if (e.key === "ArrowRight") stepModal(1);
        });
    }

    function closeMobileNavIfOpen() {
        var fab = document.getElementById("mobile-nav-fab");
        if (!fab || !fab.classList.contains("is-open")) return;
        fab.classList.remove("is-open");
        var trigger = document.getElementById("mobile-nav-trigger");
        var panel = document.getElementById("mobile-nav-panel");
        if (trigger) {
            trigger.setAttribute("aria-expanded", "false");
            trigger.setAttribute("aria-label", "打开页面快速导航");
        }
        if (panel) panel.setAttribute("aria-hidden", "true");
    }

    function openProjectModal(projectId) {
        ensureModal();
        if (!modalEl || !modalBodyEl) return;
        closeMobileNavIfOpen();

        state.modalType = "project";
        state.modalList = data.projects;
        state.modalIndex = data.projects.findIndex(function (p) { return p.id === projectId; });
        if (state.modalIndex < 0) return;

        lastFocus = document.activeElement;
        renderProjectModal(data.projects[state.modalIndex]);
        modalEl.classList.add("is-open");
        modalEl.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function openGalleryModal(galleryId) {
        ensureModal();
        if (!modalEl || !modalBodyEl) return;
        closeMobileNavIfOpen();

        var items = data.galleryItems || [];
        state.modalType = "gallery";
        state.modalList = items;
        state.modalIndex = items.findIndex(function (g) { return g.id === galleryId; });
        if (state.modalIndex < 0) return;

        lastFocus = document.activeElement;
        renderGalleryModal(items[state.modalIndex]);
        modalEl.classList.add("is-open");
        modalEl.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function openInternshipModal(internId) {
        ensureModal();
        if (!modalEl || !modalBodyEl) return;
        closeMobileNavIfOpen();

        var list = (data.internships || []).filter(function (i) { return !!i.detail; });
        var target = list.find(function (i) { return i.id === internId; });
        if (!target) return;

        state.modalType = "internship";
        state.modalList = list;
        state.modalIndex = list.indexOf(target);

        lastFocus = document.activeElement;
        renderInternshipModal(target);
        modalEl.classList.add("is-open");
        modalEl.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        var dialog = modalEl.querySelector(".pm-dialog");
        if (dialog) dialog.scrollTop = 0;
    }

    function stepModal(delta) {
        if (state.modalType === "internship" && state.modalList.length <= 1) return;
        if (!state.modalList.length || state.modalIndex < 0) return;
        state.modalIndex = (state.modalIndex + delta + state.modalList.length) % state.modalList.length;
        if (state.modalType === "gallery") {
            renderGalleryModal(state.modalList[state.modalIndex]);
        } else if (state.modalType === "internship") {
            renderInternshipModal(state.modalList[state.modalIndex]);
        } else {
            renderProjectModal(state.modalList[state.modalIndex]);
        }
        var dialog = modalEl.querySelector(".pm-dialog");
        if (dialog) dialog.scrollTop = 0;
    }

    function closeModal() {
        if (!modalEl) return;
        modalEl.classList.remove("is-open");
        modalEl.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "auto";
        if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    }

    function renderProjectModal(item) {
        var mediaHtml = "";
        if (item.video && item.video.trim()) {
            mediaHtml =
                '<div class="pm-media">' +
                    '<video src="' + escapeHtml(item.video) + '"' +
                    (item.cover ? ' poster="' + escapeHtml(item.cover) + '"' : "") +
                    ' controls playsinline preload="metadata"></video>' +
                "</div>";
        } else if (item.cover && item.cover.trim()) {
            mediaHtml = '<div class="pm-media"><img src="' + escapeHtml(item.cover) + '" alt="' + escapeHtml(item.title) + '"></div>';
        }

        var galleryHtml = "";
        if (item.gallery && item.gallery.length) {
            galleryHtml =
                '<div class="pm-section"><h4>过程与成果图集</h4><div class="pm-gallery">' +
                item.gallery.map(function (img) {
                    var src = typeof img === "string" ? img : img.url;
                    var cap = typeof img === "string" ? "" : (img.caption || "");
                    return (
                        "<figure>" +
                            '<img src="' + escapeHtml(src) + '" loading="lazy" alt="' + escapeHtml(cap || item.title) + '">' +
                            (cap ? "<figcaption>" + escapeHtml(cap) + "</figcaption>" : "") +
                        "</figure>"
                    );
                }).join("") +
                "</div></div>";
        }

        var metricsHtml = (item.metrics || []).map(function (m) {
            return (
                "<div>" +
                    '<span class="pm-metric-label">' + escapeHtml(m.label) + "</span>" +
                    '<span class="pm-metric-val">' + escapeHtml(m.value) + "</span>" +
                "</div>"
            );
        }).join("");

        var linksHtml = (item.links || []).map(function (lk) {
            return '<a href="' + escapeHtml(lk.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(lk.label) + " ↗</a>";
        }).join("");

        var auditHtml = isAuditMode && (!item.cover || !item.cover.trim())
            ? '<div class="pm-audit-note">图床待补（' + escapeHtml(item.sourceHost) + "）：" + escapeHtml(item.mediaTodo || "") + "</div>"
            : "";

        modalBodyEl.innerHTML =
            '<div class="pm-kicker">' +
                "<span>" + escapeHtml(item.tier === "T1" ? "核心主打" : "分类精选") + "</span>" +
                "<span>·</span>" +
                "<span>" + escapeHtml(item.category) + "</span>" +
                "<span>·</span>" +
                "<span>" + escapeHtml(item.period) + "</span>" +
                renderBadge(item, "pm-badge") +
            "</div>" +
            '<h2 class="pm-title">' + escapeHtml(item.title) + "</h2>" +
            '<p class="pm-role">' + escapeHtml(item.role) + " ｜ " + escapeHtml(item.subtitle) + "</p>" +
            mediaHtml +
            auditHtml +
            (metricsHtml ? '<div class="pm-metrics">' + metricsHtml + "</div>" : "") +
            '<div class="pm-section"><h4>问题背景</h4><p>' + escapeHtml(item.details.problem) + "</p></div>" +
            '<div class="pm-section"><h4>方法与技术方案</h4><p>' + escapeHtml(item.details.approach) + "</p></div>" +
            '<div class="pm-section"><h4>落地成果</h4><p>' + escapeHtml(item.details.outcome) + "</p></div>" +
            galleryHtml +
            '<div class="pm-tags">关键词：' + escapeHtml((item.tags || []).join(" / ")) + "</div>" +
            (linksHtml ? '<div class="pm-links">' + linksHtml + "</div>" : "") +
            '<div class="pm-nav">' +
                '<button type="button" data-modal-prev>← 上一个</button>' +
                "<span>" + (state.modalIndex + 1) + " / " + state.modalList.length + "</span>" +
                '<button type="button" data-modal-next>下一个 →</button>' +
            "</div>";
    }

    function renderGalleryModal(item) {
        var mediaHtml = item.cover && item.cover.trim()
            ? '<div class="pm-media"><img src="' + escapeHtml(item.cover) + '" alt="' + escapeHtml(item.title) + '"></div>'
            : "";

        modalBodyEl.innerHTML =
            '<div class="pm-kicker">' +
                '<span class="pm-badge">' + escapeHtml(item.tier === "T3" ? "T3 轻展示" : "T4 提案与研究") + "</span>" +
                "<span>" + escapeHtml(item.tag) + "</span>" +
                "<span>·</span>" +
                "<span>" + escapeHtml(item.period) + "</span>" +
            "</div>" +
            '<h2 class="pm-title">' + escapeHtml(item.title) + "</h2>" +
            mediaHtml +
            '<div class="pm-section"><h4>作品简介</h4><p>' + escapeHtml(item.desc) + "</p></div>" +
            '<div class="pm-section"><h4>补充说明</h4><p>' + escapeHtml(item.details) + "</p></div>" +
            (isAuditMode && (!item.cover || !item.cover.trim()) ? '<div class="pm-audit-note">素材位于：' + escapeHtml(item.sourceHost) + "（上传至 https://img.karyll.fun/ 后填入 js/projects-data.js）</div>" : "") +
            '<div class="pm-nav">' +
                '<button type="button" data-modal-prev>← 上一项</button>' +
                "<span>" + (state.modalIndex + 1) + " / " + state.modalList.length + "</span>" +
                '<button type="button" data-modal-next>下一项 →</button>' +
            "</div>";
    }

    function renderInternshipModal(item) {
        var d = item.detail || {};
        var mediaHtml = d.heroImage
            ? '<div class="pm-media pm-media--wide"><img src="' + escapeHtml(d.heroImage) + '" alt="' + escapeHtml(d.heroAlt || d.title || item.company) + '"></div>'
            : "";

        var metricsHtml = (d.metrics || []).map(function (m) {
            return (
                "<div>" +
                    '<span class="pm-metric-label">' + escapeHtml(m.label) + "</span>" +
                    '<span class="pm-metric-val">' + escapeHtml(m.value) + "</span>" +
                "</div>"
            );
        }).join("");

        var sectionsHtml = (d.sections || []).map(function (sec) {
            return '<div class="pm-section"><h4>' + escapeHtml(sec.heading) + "</h4><p>" + escapeHtml(sec.body) + "</p></div>";
        }).join("");

        var galleryHtml = "";
        if (d.gallery && d.gallery.length) {
            galleryHtml =
                '<div class="pm-section"><h4>' + escapeHtml(d.galleryTitle || "架构与过程图解") + '</h4><div class="pm-gallery pm-gallery--wide">' +
                d.gallery.map(function (img) {
                    return (
                        "<figure>" +
                            '<img src="' + escapeHtml(img.url) + '" alt="' + escapeHtml(img.caption || item.company) + '">' +
                            (img.caption ? "<figcaption>" + escapeHtml(img.caption) + "</figcaption>" : "") +
                        "</figure>"
                    );
                }).join("") +
                "</div></div>";
        }

        var noteHtml = d.complianceNote
            ? '<div class="pm-compliance-note">' + escapeHtml(d.complianceNote) + "</div>"
            : "";

        var navRightHtml = d.nextInternshipId
            ? '<button type="button" data-open-internship="' + escapeHtml(d.nextInternshipId) + '">' + escapeHtml(d.nextInternshipLabel || "查看另一段实习 →") + "</button>"
            : (d.nextProjectId
                ? '<button type="button" data-open-project="' + escapeHtml(d.nextProjectId) + '">' + escapeHtml(d.nextProjectLabel || "查看另一段实习 →") + "</button>"
                : '<button type="button" data-close-modal>关闭弹窗</button>');

        modalBodyEl.innerHTML =
            '<div class="pm-kicker">' +
                "<span>实习详录</span>" +
                "<span>·</span>" +
                "<span>" + escapeHtml(item.period) + "</span>" +
                renderBadge(item, "pm-badge") +
            "</div>" +
            '<h2 class="pm-title">' + escapeHtml(d.title || item.company) + "</h2>" +
            '<p class="pm-role">' + escapeHtml(item.role) + " ｜ " + escapeHtml(d.subtitle || item.mode || "") + "</p>" +
            mediaHtml +
            (metricsHtml ? '<div class="pm-metrics">' + metricsHtml + "</div>" : "") +
            sectionsHtml +
            galleryHtml +
            noteHtml +
            '<div class="pm-tags">技术栈与关键词：' + escapeHtml((item.tags || []).join(" / ")) + "</div>" +
            '<div class="pm-nav">' +
                '<button type="button" data-close-modal>← 返回实习经历</button>' +
                "<span>" + escapeHtml(item.company) + " · 实习复盘</span>" +
                navRightHtml +
            "</div>";
    }

    function bindEvents() {
        document.addEventListener("click", function (e) {
            var catBtn = e.target.closest("[data-selected-cat]");
            if (catBtn) {
                state.selectedCategory = catBtn.getAttribute("data-selected-cat");
                renderSelectedTabs();
                renderSelected();
                return;
            }

            var tierBtn = e.target.closest("[data-gallery-tier]");
            if (tierBtn) {
                state.galleryTier = tierBtn.getAttribute("data-gallery-tier");
                renderGalleryTabs();
                renderGallery();
                return;
            }

            var internBtn = e.target.closest("[data-open-internship]");
            if (internBtn) {
                openInternshipModal(internBtn.getAttribute("data-open-internship"));
                return;
            }

            var trigger = e.target.closest("[data-open-project]");
            if (trigger) {
                openProjectModal(trigger.getAttribute("data-open-project"));
                return;
            }

            var cover = e.target.closest(".pj-card-cover, .pj-grid-cover");
            if (cover) {
                var card = cover.closest("[data-project-id]");
                if (card) openProjectModal(card.getAttribute("data-project-id"));
                return;
            }

            var gCard = e.target.closest("[data-open-gallery]");
            if (gCard) {
                openGalleryModal(gCard.getAttribute("data-open-gallery"));
            }
        });

        document.addEventListener("keydown", function (e) {
            if (e.key !== "Enter" && e.key !== " ") return;
            var internTrigger = e.target.closest("[data-open-internship]");
            if (internTrigger) {
                e.preventDefault();
                openInternshipModal(internTrigger.getAttribute("data-open-internship"));
                return;
            }
            var cover = e.target.closest(".pj-card-cover, .pj-grid-cover, .intern-visual--collage[data-open-project]");
            if (cover) {
                e.preventDefault();
                var pid = cover.getAttribute("data-open-project");
                if (pid) {
                    openProjectModal(pid);
                    return;
                }
                var card = cover.closest("[data-project-id]");
                if (card) openProjectModal(card.getAttribute("data-project-id"));
                return;
            }
            var gCard = e.target.closest("[data-open-gallery]");
            if (gCard) {
                e.preventDefault();
                openGalleryModal(gCard.getAttribute("data-open-gallery"));
            }
        });
    }

    /* ---------- 5. 移动端页面快速跳转悬浮球（仅 <=768px 激活，不影响 PC 端） ---------- */
    function initMobileNavFab() {
        var fab = document.getElementById("mobile-nav-fab");
        var trigger = document.getElementById("mobile-nav-trigger");
        var panel = document.getElementById("mobile-nav-panel");
        var ringBar = document.getElementById("mnav-ring-bar");
        var progressText = document.getElementById("mnav-progress-text");
        if (!fab || !trigger || !panel) return;

        // 动态同步各板块条目数量
        var counts = {
            t1: (data.projects || []).filter(function (p) { return p.tier === "T1"; }).length,
            intern: (data.internships || []).length,
            t2: (data.projects || []).filter(function (p) { return p.tier === "T2"; }).length,
            gallery: (data.galleryItems || []).length,
            timeline: ((data.timeline && data.timeline.experiences) ? data.timeline.experiences.length : 0) +
                ((data.timeline && data.timeline.awards) ? data.timeline.awards.length : 0)
        };
        Object.keys(counts).forEach(function (key) {
            var el = fab.querySelector('[data-mnav-count="' + key + '"]');
            if (el) el.textContent = String(counts[key]);
        });

        var items = Array.prototype.slice.call(fab.querySelectorAll(".mnav-item[data-mnav-target]"));
        var sectionIds = items.map(function (btn) { return btn.getAttribute("data-mnav-target"); });
        var circumference = 2 * Math.PI * 24;
        if (ringBar) {
            ringBar.style.strokeDasharray = circumference.toFixed(1);
            ringBar.style.strokeDashoffset = circumference.toFixed(1);
        }

        function setOpen(open) {
            fab.classList.toggle("is-open", open);
            trigger.setAttribute("aria-expanded", open ? "true" : "false");
            trigger.setAttribute("aria-label", open ? "关闭页面快速导航" : "打开页面快速导航");
            panel.setAttribute("aria-hidden", open ? "false" : "true");
            if (open) updateScrollState();
        }

        function jumpToSection(targetId) {
            setOpen(false);
            var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            var behavior = reduced ? "auto" : "smooth";
            if (targetId === "hero-section") {
                window.scrollTo({ top: 0, behavior: behavior });
                return;
            }
            var targetEl = document.getElementById(targetId);
            if (!targetEl) return;
            var top = targetEl.getBoundingClientRect().top + window.pageYOffset - 18;
            window.scrollTo({ top: Math.max(0, top), behavior: behavior });
        }

        var rafPending = false;
        function updateScrollState() {
            rafPending = false;
            var doc = document.documentElement;
            var scrollTop = window.pageYOffset || doc.scrollTop || 0;
            var maxScroll = Math.max(1, (doc.scrollHeight || 0) - window.innerHeight);
            var ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));

            if (ringBar) {
                ringBar.style.strokeDashoffset = (circumference * (1 - ratio)).toFixed(1);
            }
            if (progressText) {
                progressText.textContent = Math.round(ratio * 100) + "%";
            }

            // 计算当前可视区激活章节
            var activeId = sectionIds[0];
            var probe = scrollTop + Math.min(180, window.innerHeight * 0.28);
            for (var i = 0; i < sectionIds.length; i++) {
                var sec = document.getElementById(sectionIds[i]);
                if (!sec) continue;
                var secTop = sec.getBoundingClientRect().top + scrollTop;
                if (probe >= secTop) {
                    activeId = sectionIds[i];
                }
            }
            items.forEach(function (btn) {
                btn.classList.toggle("is-active", btn.getAttribute("data-mnav-target") === activeId);
            });
        }

        function onScrollOrResize() {
            if (rafPending) return;
            rafPending = true;
            window.requestAnimationFrame(updateScrollState);
        }

        trigger.addEventListener("click", function (e) {
            e.stopPropagation();
            setOpen(!fab.classList.contains("is-open"));
        });

        fab.addEventListener("click", function (e) {
            var closeEl = e.target.closest("[data-mnav-close]");
            if (closeEl) {
                setOpen(false);
                return;
            }
            var jumpBtn = e.target.closest("[data-mnav-target]");
            if (jumpBtn) {
                jumpToSection(jumpBtn.getAttribute("data-mnav-target"));
            }
        });

        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && fab.classList.contains("is-open")) {
                setOpen(false);
                trigger.focus();
            }
        });

        var mqMobile = window.matchMedia("(max-width: 768px)");
        var listening = false;
        function syncListeners() {
            if (mqMobile.matches && !listening) {
                listening = true;
                window.addEventListener("scroll", onScrollOrResize, { passive: true });
                window.addEventListener("resize", onScrollOrResize, { passive: true });
                updateScrollState();
            } else if (!mqMobile.matches && listening) {
                listening = false;
                window.removeEventListener("scroll", onScrollOrResize);
                window.removeEventListener("resize", onScrollOrResize);
                setOpen(false);
            }
        }
        syncListeners();
        if (mqMobile.addEventListener) {
            mqMobile.addEventListener("change", syncListeners);
        }
    }

    function init() {
        renderAuditBanner();
        renderFeatured();
        renderInternships();
        renderSelectedTabs();
        renderSelected();
        renderGalleryTabs();
        renderGallery();
        renderTimeline();
        bindEvents();
        initMobileNavFab();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
