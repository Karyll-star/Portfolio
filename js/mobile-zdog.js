/**
 * 移动端首屏 Zdog 风格 3D 交互徽章（Karyll 皇冠角色雕塑）
 *
 * 为什么用「球面点阵」建模：
 * Zdog 没有深度缓冲，只用画家算法，每个形状只取「自身锚点」的深度参与排序。
 * 大体积形状（整颗头、整团头发、整个皇冠）一旦互相穿插，就会在某些角度出现
 * 头发盖住皇冠、头发把脸整块吞掉等问题。
 * 解决方式：所有会互相遮挡的部件都拆成大量「小圆点」，每个点贴在真实表面上，
 * 各自按真实深度排序，旋转到任意角度（含俯视/仰视）遮挡关系都正确，无突然消失。
 *
 * - 头：球面圆点按区域着色；头发：蓬松圆润的大圆球发团（云朵轮廓），各自按真实深度排序
 * - 五官：真实形状 + 很小的深度偏置（biased），边缘平滑且仍被头部正确遮挡
 * - 皇冠：环带由 3 排圆点组成，尖峰锚点放在各自质心
 * - 轨道环：由 64 段短线段组成，每段按自身位置排序
 * - 仅在 <=768px 视口运行，离屏自动暂停，支持手指 360° 拖拽与双击复位
 */
(function () {
    "use strict";

    function initMobileZdog() {
        var canvas = document.getElementById("mobile-zdog-canvas");
        if (!canvas || !window.Zdog) return;

        var mq = window.matchMedia("(max-width: 768px)");
        var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        var Zdog = window.Zdog;
        var TAU = Zdog.TAU;

        var illo = new Zdog.Illustration({
            element: canvas,
            zoom: 1.75,
            dragRotate: false,
            rotate: { x: -0.08, y: 0.22, z: 0 }
        });

        var scene = new Zdog.Anchor({
            addTo: illo,
            translate: { y: 4 }
        });

        /* ==================== 配色 ==================== */
        var INK = "#221E3A";
        var INK_LIGHT = "#2E2952";
        var SKIN = "#FFE0C2";
        var SKIN_JAW = "#F8D0AB";
        var SKIN_SHADE = "#F2BE96";
        var BLUSH = "#F4978E";
        var GOLD_LIGHT = "#FFE27A";
        var GOLD = "#FFD24C";
        var GOLD_DARK = "#F0AE2A";

        /* ==================== 1. 轨道环（64 段短线段，各自按位置排序） + 卫星 ==================== */
        var orbitTilt = new Zdog.Anchor({
            addTo: scene,
            translate: { y: 30 },
            rotate: { x: 1.24, y: 0.2, z: -0.1 }
        });
        var orbitSpin = new Zdog.Anchor({ addTo: orbitTilt });

        var ORBIT_R = 69;
        var ORBIT_SEGS = 64;
        for (var s = 0; s < ORBIT_SEGS; s++) {
            var a0 = (s / ORBIT_SEGS) * TAU;
            var a1 = ((s + 1) / ORBIT_SEGS) * TAU;
            var p0x = Math.cos(a0) * ORBIT_R, p0y = Math.sin(a0) * ORBIT_R;
            var p1x = Math.cos(a1) * ORBIT_R, p1y = Math.sin(a1) * ORBIT_R;
            var mx = (p0x + p1x) / 2, my = (p0y + p1y) / 2;
            new Zdog.Shape({
                addTo: orbitSpin,
                translate: { x: mx, y: my, z: 0 },
                path: [
                    { x: p0x - mx, y: p0y - my, z: 0 },
                    { x: p1x - mx, y: p1y - my, z: 0 }
                ],
                closed: false,
                stroke: 2.2,
                color: "#B9AFFF"
            });
        }

        // 卫星 1：金色立体菱星
        var starAnchor = new Zdog.Anchor({
            addTo: orbitSpin,
            translate: { x: ORBIT_R, y: 0, z: 0 },
            rotate: { x: -1.1 }
        });
        new Zdog.Polygon({
            addTo: starAnchor,
            radius: 6,
            sides: 4,
            stroke: 3,
            fill: true,
            color: GOLD
        });

        // 卫星 2：电光蓝小星球
        new Zdog.Shape({
            addTo: orbitSpin,
            translate: { x: -60, y: 34, z: 0 },
            stroke: 12,
            color: "#3C2CFF"
        });

        // 卫星 3：薄荷星点
        new Zdog.Shape({
            addTo: orbitSpin,
            translate: { x: -16, y: -67, z: 0 },
            stroke: 6.5,
            color: "#86F7DF"
        });

        /* ==================== 2. 角色主体 ==================== */
        var mascot = new Zdog.Anchor({
            addTo: scene,
            translate: { y: 4 }
        });

        var R = 29;          // 头半径
        var DOT = 5.0;       // 表面圆点直径
        var DOT_R = DOT / 2;

        function dot(x, y, z, stroke, color) {
            return new Zdog.Shape({
                addTo: mascot,
                translate: { x: x, y: y, z: z },
                stroke: stroke,
                color: color
            });
        }

        function surfaceZ(x, y) {
            return Math.sqrt(Math.max(R * R - x * x - y * y, 0));
        }

        /* ---- 2.1 辅助：给五官形状加「深度偏置」，保证始终画在贴近它的皮肤点之上，
                  同时因为偏置量很小（<9），转到背面时依然被头部正确遮挡 ---- */
        function biased(shape, amount) {
            var base = shape.updateSortValue;
            shape.updateSortValue = function () {
                base.call(this);
                this.sortValue += amount;
            };
            return shape;
        }

        /* ---- 2.2 头 + 头发：整球均匀大圆点，按区域着色（皮肤 / 头发） ---- */
        function isFace(dx, dy, dz) {
            if (dz < -0.04) return false;
            var ax = Math.abs(dx);
            if (ax > 0.8) return false;
            var hairline = -0.44 + 0.6 * Math.pow(ax / 0.8, 1.3);
            return dy > hairline;
        }

        var GA = Math.PI * (3 - Math.sqrt(5));
        var N = 2600;
        for (var i = 0; i < N; i++) {
            var yUp = 1 - 2 * (i + 0.5) / N;
            var rr = Math.sqrt(1 - yUp * yUp);
            var ph = i * GA;
            var dx = Math.cos(ph) * rr;
            var dy = -yUp;
            var dz = Math.sin(ph) * rr;
            var color;
            if (isFace(dx, dy, dz)) {
                color = dy > 0.62 ? SKIN_JAW : SKIN;
            } else {
                color = yUp > 0.55 ? INK_LIGHT : INK;
            }
            dot(dx * R, dy * R, dz * R, DOT, color);
        }

        /* ---- 2.3 五官：真实形状 + 深度偏置（边缘平滑、不再锯齿） ---- */
        // 腮红（贴合脸颊的扁椭圆）
        [-1, 1].forEach(function (side) {
            var bx = side * 17.5, by = 9.5;
            biased(new Zdog.Ellipse({
                addTo: mascot,
                translate: { x: bx, y: by, z: surfaceZ(bx, by) + 0.2 },
                width: 8.4,
                height: 5.4,
                fill: true,
                stroke: 1,
                color: BLUSH,
                rotate: { x: -0.32, y: side * -0.62 }
            }), 4);
        });

        // 豆豆眼 + 眼神光
        [-1, 1].forEach(function (side) {
            var ex = side * 11, ey = 0.5;
            var ez = surfaceZ(ex, ey) + 0.3;
            biased(dot(ex, ey, ez, 6.8, INK), 7);
            var hx = ex - 1.3, hy = ey - 1.5;
            biased(dot(hx, hy, surfaceZ(hx, hy) + 2.2, 2.2, "#FFFFFF"), 9);
        });

        // 标志性小三角鼻（贴合球面法线方向）
        var noseY = 7.5;
        biased(new Zdog.Polygon({
            addTo: mascot,
            translate: { x: 0, y: noseY, z: surfaceZ(0, noseY) + 0.6 },
            rotate: { x: -Math.atan2(noseY, surfaceZ(0, noseY)) },
            sides: 3,
            radius: 3,
            stroke: 1.6,
            fill: true,
            color: INK
        }), 7);

        // 微笑弧线（沿球面走的 3D 平滑曲线）
        var smilePath = [];
        for (var k = 0; k <= 16; k++) {
            var mxp = -8.8 + k * (17.6 / 16);
            var myp = 13.5 + 5 * (1 - Math.pow(mxp / 8.8, 2));
            smilePath.push({ x: mxp, y: myp, z: surfaceZ(mxp, myp) + 0.4 });
        }
        biased(new Zdog.Shape({
            addTo: mascot,
            path: smilePath,
            closed: false,
            stroke: 3.2,
            color: INK
        }), 7);

        /* ---- 2.4 两侧立体小耳朵 ---- */
        [-1, 1].forEach(function (side) {
            biased(dot(side * 29.5, 5, 2.5, 11.5, SKIN_SHADE), 4);
        });

        /* ---- 2.5 蓬松圆润发团：球面上的大圆球云团（各自按真实深度排序，轮廓是柔和的云朵状） ---- */
        function hash01(n) {
            var v = Math.sin(n * 12.9898) * 43758.5453;
            return v - Math.floor(v);
        }

        // 额前柔和八字发际圆球链（让额头发际圆润自然，告别细点锯齿）
        [-1, 1].forEach(function (side) {
            for (var bi = 0; bi <= 6; bi++) {
                var bt = bi / 6;
                var bdx = side * (0.08 + bt * 0.72);
                var bdy = -0.46 + 0.56 * Math.pow(Math.abs(bdx) / 0.8, 1.3);
                var bdz = Math.sqrt(Math.max(1 - bdx * bdx - bdy * bdy, 0.04));
                var br = R + 0.8;
                biased(dot(bdx * br, bdy * br, bdz * br, 9.2 + bt * 2.2, INK), 2);
            }
        });

        var NP = 280;
        for (var pi = 0; pi < NP; pi++) {
            var pyUp = 1 - 2 * (pi + 0.5) / NP;
            if (pyUp > 0.6 || pyUp < -0.58) continue; // 头顶留给皇冠、下巴下方保持干净无胡茬
            var prr = Math.sqrt(1 - pyUp * pyUp);
            var pph = pi * GA;
            var pdx = Math.cos(pph) * prr;
            var pdy = -pyUp;
            var pdz = Math.sin(pph) * prr;

            // 与脸部及下颌保持安全距离，保证眼睛/腮红/下巴不被发团盖住
            if (isFace(pdx, pdy + 0.12, pdz)) continue;
            if (pdz > 0.05 && Math.abs(pdx) < 0.95) continue;
            if (pdz > -0.15 && pdy > 0.22) continue;

            var pr = R + 0.5 + hash01(pi + 7) * 3.0;
            var pStroke = 12.5 + hash01(pi + 31) * 4.8;
            biased(dot(pdx * pr, pdy * pr, pdz * pr, pStroke, INK), 2);
        }

        // 两侧经典「蓬松耳旁发团」：每侧 3 团圆球，错落排布，轮廓柔和圆润
        [-1, 1].forEach(function (side) {
            var puffs = [
                { y: -9, x: 31.5, z: -6, s: 16 },
                { y: 4, x: 34, z: -7, s: 17 },
                { y: 16, x: 31, z: -8, s: 14.5 }
            ];
            puffs.forEach(function (pf) {
                dot(side * pf.x, pf.y, pf.z, pf.s, INK);
            });
        });

        /* ==================== 3. 立体皇冠（环带点阵 + 质心锚点尖峰） ==================== */
        function ringRadius(y) {
            return 20 + 0.5 * (y + 26);
        }

        var bandRows = [
            { y: -26, color: GOLD_LIGHT },
            { y: -22.5, color: GOLD },
            { y: -19, color: GOLD_DARK }
        ];
        bandRows.forEach(function (row) {
            var rad = ringRadius(row.y);
            var count = Math.round((TAU * rad) / 2.3);
            for (var c = 0; c < count; c++) {
                var ang = (c / count) * TAU;
                biased(dot(Math.sin(ang) * rad, row.y, Math.cos(ang) * rad, 7.5, row.color), 6);
            }
        });

        var crownBaseY = -27.2;
        var crownBaseR = 19.5;
        var crownPeaks = [
            { angle: 0, height: 22 },
            { angle: 1.047, height: 17.5 },
            { angle: -1.047, height: 17.5 },
            { angle: 2.094, height: 15.5 },
            { angle: -2.094, height: 15.5 },
            { angle: Math.PI, height: 17.5 }
        ];
        crownPeaks.forEach(function (pk) {
            var rx = Math.sin(pk.angle), rz = Math.cos(pk.angle);
            var tx = rz, tz = -rx;
            var wb = 9.5;
            var b1 = { x: rx * crownBaseR - tx * wb, y: crownBaseY, z: rz * crownBaseR - tz * wb };
            var b2 = { x: rx * crownBaseR + tx * wb, y: crownBaseY, z: rz * crownBaseR + tz * wb };
            var tip = { x: rx * (crownBaseR + 1.5), y: crownBaseY - pk.height, z: rz * (crownBaseR + 1.5) };
            var cen = {
                x: (b1.x + b2.x + tip.x) / 3,
                y: (b1.y + b2.y + tip.y) / 3,
                z: (b1.z + b2.z + tip.z) / 3
            };
            biased(new Zdog.Shape({
                addTo: mascot,
                translate: cen,
                path: [
                    { x: b1.x - cen.x, y: b1.y - cen.y, z: b1.z - cen.z },
                    { x: tip.x - cen.x, y: tip.y - cen.y, z: tip.z - cen.z },
                    { x: b2.x - cen.x, y: b2.y - cen.y, z: b2.z - cen.z }
                ],
                closed: true,
                fill: true,
                stroke: 4,
                color: GOLD,
                backface: GOLD_DARK
            }), 4);
            // 尖峰顶部珍珠
            biased(dot(tip.x, tip.y - 2, tip.z, 6.5, "#FFF2B2"), 5);
        });

        // 皇冠正面电光蓝宝石（偏置高于环带，正面清晰通透）
        biased(new Zdog.Polygon({
            addTo: mascot,
            translate: { x: 0, y: -22.5, z: ringRadius(-22.5) + 3.6 },
            sides: 4,
            radius: 4.4,
            stroke: 2,
            fill: true,
            color: "#3C2CFF"
        }), 10);

        /* ==================== 4. 交互与丝滑渲染循环 ==================== */
        var isDragging = false;
        var userHasDragged = false;
        var isVisible = true;
        var rafId = null;
        var ticker = 0;

        var resetTarget = null;
        var dragTarget = document.getElementById("mobile-zdog-hitbox") || canvas;
        var dragStartRX = 0;
        var dragStartRY = 0;

        new Zdog.Dragger({
            startElement: dragTarget,
            onDragStart: function () {
                isDragging = true;
                userHasDragged = true;
                resetTarget = null;
                dragStartRX = illo.rotate.x;
                dragStartRY = illo.rotate.y;
            },
            onDragMove: function (pointer, moveX, moveY) {
                var displaySize = Math.min(illo.width, illo.height) || 270;
                illo.rotate.x = dragStartRX - (moveY / displaySize) * TAU;
                illo.rotate.y = dragStartRY - (moveX / displaySize) * TAU;
            },
            onDragEnd: function () {
                isDragging = false;
            }
        });

        window.addEventListener("pointercancel", function () {
            isDragging = false;
        });

        dragTarget.addEventListener("dblclick", function () {
            resetTarget = { x: -0.08, y: 0.22, z: 0 };
            userHasDragged = false;
        });

        function renderFrame() {
            if (!mq.matches || !isVisible) {
                rafId = null;
                return;
            }

            if (!reducedMotion) {
                ticker += 0.018;
                orbitSpin.rotate.z += 0.01;
                mascot.translate.y = 4 + Math.sin(ticker * 1.35) * 2.6;

                if (resetTarget) {
                    illo.rotate.x += (resetTarget.x - illo.rotate.x) * 0.12;
                    illo.rotate.y += (resetTarget.y - illo.rotate.y) * 0.12;
                    illo.rotate.z += (resetTarget.z - illo.rotate.z) * 0.12;
                    if (
                        Math.abs(resetTarget.x - illo.rotate.x) < 0.005 &&
                        Math.abs(resetTarget.y - illo.rotate.y) < 0.005
                    ) {
                        resetTarget = null;
                    }
                } else if (!isDragging) {
                    if (!userHasDragged) {
                        illo.rotate.y = Math.sin(ticker * 0.68) * 0.42;
                        illo.rotate.x = -0.06 + Math.cos(ticker * 0.48) * 0.07;
                    } else {
                        illo.rotate.y += 0.005;
                    }
                }
            }

            illo.updateRenderGraph();
            rafId = window.requestAnimationFrame(renderFrame);
        }

        function startLoop() {
            if (!mq.matches || !isVisible) return;
            if (reducedMotion) {
                illo.updateRenderGraph();
                return;
            }
            if (!rafId) rafId = window.requestAnimationFrame(renderFrame);
        }

        function stopLoop() {
            if (rafId) {
                window.cancelAnimationFrame(rafId);
                rafId = null;
            }
        }

        if ("IntersectionObserver" in window) {
            var io = new IntersectionObserver(function (entries) {
                isVisible = entries[0] && entries[0].isIntersecting;
                if (isVisible) startLoop();
                else stopLoop();
            }, { threshold: 0.05 });
            io.observe(canvas);
        }

        if (mq.addEventListener) {
            mq.addEventListener("change", function () {
                if (mq.matches) startLoop();
                else stopLoop();
            });
        }

        illo.updateRenderGraph();
        startLoop();

        window.__MOBILE_ZDOG_ILLO__ = illo;
        window.__MOBILE_ZDOG_SET_ANGLE__ = function (rx, ry) {
            stopLoop();
            illo.rotate.x = rx;
            illo.rotate.y = ry;
            illo.updateRenderGraph();
        };
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initMobileZdog);
    } else {
        initMobileZdog();
    }
})();
