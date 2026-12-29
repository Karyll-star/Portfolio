/**
 * 移动端首屏 Zdog 风格 3D 交互徽章（Karyll 皇冠角色雕塑）
 * - 纯表面球体/胶囊拓扑（零同心大球 Z 排序打架、零 backface 突然显隐）：
 *   1. 单一温润肤色圆球为核心，头发由贴合后脑/头顶/鬓角表面的立体发球与尖簇构成，
 *      旋转 0°–360° 时所有部件随球面自然绕行，绝不突然凭空消失或穿脸闪烁
 *   2. 五官编入 Zdog.Group 固定层级，平滑随正面转入背面
 *   3. 轨道光环拆分为 4 段四分之一弧（quarters: 1），自然前后环绕无整环跳变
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
            zoom: 1.62,
            dragRotate: true,
            rotate: { x: -0.08, y: 0.22, z: 0 },
            onDragStart: function () {
                isDragging = true;
                userHasDragged = true;
            },
            onDragEnd: function () {
                isDragging = false;
            }
        });

        var scene = new Zdog.Anchor({
            addTo: illo,
            translate: { y: 4 }
        });

        /* ==================== 1. 四分段 3D 轨道环与清晰小卫星 ==================== */
        var orbitTilt = new Zdog.Anchor({
            addTo: scene,
            rotate: { x: 1.24, y: 0.2, z: -0.1 }
        });

        var orbitSpin = new Zdog.Anchor({
            addTo: orbitTilt
        });

        for (var q = 0; q < 4; q++) {
            new Zdog.Ellipse({
                addTo: orbitSpin,
                diameter: 138,
                quarters: 1,
                stroke: 2.2,
                color: "rgba(255, 255, 255, 0.44)",
                rotate: { z: (TAU / 4) * q }
            });
        }

        // 卫星 1：金色立体菱星
        var starAnchor = new Zdog.Anchor({
            addTo: orbitSpin,
            translate: { x: 69, y: 0, z: 0 },
            rotate: { x: -1.1 }
        });
        new Zdog.Polygon({
            addTo: starAnchor,
            radius: 6,
            sides: 4,
            stroke: 3,
            fill: true,
            color: "#FFD24C"
        });
        new Zdog.Polygon({
            addTo: starAnchor,
            radius: 6,
            sides: 4,
            stroke: 3,
            fill: true,
            color: "#FFF1B8",
            rotate: { y: TAU / 4 }
        });

        // 卫星 2：电光蓝光泽小球（实心球 + 高光点，各角度都圆润饱满）
        var planetAnchor = new Zdog.Anchor({
            addTo: orbitSpin,
            translate: { x: -60, y: 34, z: 0 }
        });
        new Zdog.Shape({
            addTo: planetAnchor,
            stroke: 12,
            color: "#3C2CFF"
        });
        new Zdog.Shape({
            addTo: planetAnchor,
            translate: { x: -2.2, y: -2.2, z: 4 },
            stroke: 3.2,
            color: "#B8C0FF"
        });

        // 卫星 3：薄荷星点
        new Zdog.Shape({
            addTo: orbitSpin,
            translate: { x: -16, y: -67, z: 0 },
            stroke: 6.5,
            color: "#86F7DF"
        });

        /* ==================== 2. Karyll 3D 皇冠角色雕塑 ==================== */
        var mascot = new Zdog.Anchor({
            addTo: scene,
            translate: { y: 4 }
        });

        var INK = "#221E3A";
        var SKIN = "#FFE0C2";       // 自然健康暖肤色
        var SKIN_SHADE = "#F4C29B"; // 耳廓暖影
        var BLUSH = "#F4978E";      // 自然腮红
        var GOLD = "#FFD24C";
        var GOLD_DARK = "#E89B00";
        var GOLD_LIGHT = "#FFF2B2";

        // 2.1 单一核心头部圆球（位于原点，不与任何同心大球竞争排序）
        new Zdog.Shape({
            addTo: mascot,
            stroke: 58,
            color: SKIN
        });

        // 两侧立体小耳朵（位于球面边缘 r=28，旋转永不穿模）
        [-1, 1].forEach(function (side) {
            new Zdog.Shape({
                addTo: mascot,
                translate: { x: side * 28, y: 5, z: 1 },
                stroke: 12,
                color: SKIN_SHADE
            });
        });

        // 2.2 表面贴合式立体发型（全部由位于球面外侧 r≈22–28 的圆润发球组成，360° 平滑过渡无闪烁）
        // 头顶与额上发冠圈（无缝托住皇冠底座，正面/侧面/背面皆无断层露白）
        var topHairPuffs = [
            { x: 0, y: -21, z: 12, s: 22 },
            { x: -14, y: -19, z: 10, s: 22 },
            { x: 14, y: -19, z: 10, s: 22 },
            { x: -21, y: -13, z: 2, s: 22 },
            { x: 21, y: -13, z: 2, s: 22 },
            { x: -17, y: -18, z: -10, s: 24 },
            { x: 17, y: -18, z: -10, s: 24 },
            { x: 0, y: -21, z: -12, s: 26 }
        ];
        topHairPuffs.forEach(function (p) {
            new Zdog.Shape({
                addTo: mascot,
                translate: { x: p.x, y: p.y, z: p.z },
                stroke: p.s,
                color: INK
            });
        });

        // 后脑蓬松发球阵（全覆盖后脑勺与两侧后缘，中心远离原点，90° 侧脸绝不跳闪）
        var backHairPuffs = [
            { x: 0, y: -6, z: -21, s: 28 },
            { x: 0, y: 10, z: -20, s: 28 },
            { x: -16, y: -4, z: -17, s: 26 },
            { x: 16, y: -4, z: -17, s: 26 },
            { x: -16, y: 11, z: -16, s: 25 },
            { x: 16, y: 11, z: -16, s: 25 },
            { x: -23, y: 1, z: -8, s: 22 },
            { x: 23, y: 1, z: -8, s: 22 },
            { x: -21, y: 13, z: -8, s: 20 },
            { x: 21, y: 13, z: -8, s: 20 }
        ];
        backHairPuffs.forEach(function (p) {
            new Zdog.Shape({
                addTo: mascot,
                translate: { x: p.x, y: p.y, z: p.z },
                stroke: p.s,
                color: INK
            });
        });

        // 2.3 额前标志性八字刘海弧线（贴合前额表面）
        var bangsGroup = new Zdog.Group({
            addTo: mascot,
            translate: { y: -15, z: 22 }
        });
        [-1, 1].forEach(function (side) {
            new Zdog.Shape({
                addTo: bangsGroup,
                path: [
                    { x: 0, y: -4, z: 4 },
                    {
                        bezier: [
                            { x: side * 11, y: -3, z: 4 },
                            { x: side * 19, y: 4, z: -3 },
                            { x: side * 24, y: 12, z: -12 }
                        ]
                    }
                ],
                closed: false,
                stroke: 10,
                color: INK
            });
        });

        // 2.4 左右标志性三层尖角炸毛（作为独立立体发锥贴合在左右耳后外缘 x=±29, z=-6，侧面也清晰可见不消失）
        [-1, 1].forEach(function (side) {
            var tufts = [
                { y: -7, xTip: 42, z: -5, s: 7.5 },
                { y: 5, xTip: 45, z: -7, s: 8 },
                { y: 16, xTip: 41, z: -9, s: 7.5 }
            ];
            tufts.forEach(function (t) {
                new Zdog.Shape({
                    addTo: mascot,
                    path: [
                        { x: side * 25, y: t.y - 4.5, z: t.z + 1 },
                        { x: side * t.xTip, y: t.y + 1, z: t.z - 2 },
                        { x: side * 25, y: t.y + 5.5, z: t.z + 1 }
                    ],
                    closed: true,
                    fill: true,
                    stroke: t.s,
                    color: INK
                });
            });
        });

        // 2.5 五官编入整体 Zdog.Group（贴合正脸表面 z=29，作为整体平滑隐入背面）
        var faceGroup = new Zdog.Group({
            addTo: mascot,
            translate: { z: 29 }
        });

        // 柔粉腮红
        [-1, 1].forEach(function (side) {
            new Zdog.Ellipse({
                addTo: faceGroup,
                width: 7.2,
                height: 4.4,
                fill: true,
                stroke: 1,
                color: BLUSH,
                translate: { x: side * 17.5, y: 8.5, z: -4 },
                rotate: { y: side * -0.45 }
            });
        });

        // 豆豆眼 + 白色高光
        [-1, 1].forEach(function (side) {
            new Zdog.Shape({
                addTo: faceGroup,
                translate: { x: side * 11, y: 0.5, z: 0 },
                stroke: 6,
                color: INK
            });
            new Zdog.Shape({
                addTo: faceGroup,
                translate: { x: side * 11 - 1.1, y: -0.8, z: 2.2 },
                stroke: 1.8,
                color: "#FFFFFF"
            });
        });

        // Karyll 标志性小三角鼻
        new Zdog.Polygon({
            addTo: faceGroup,
            sides: 3,
            radius: 3.1,
            stroke: 2,
            fill: true,
            color: INK,
            translate: { x: 0, y: 7.5, z: 1.8 }
        });

        // 温暖微笑弧线
        new Zdog.Shape({
            addTo: faceGroup,
            path: [
                { x: -8.8, y: 13.5, z: -0.5 },
                {
                    bezier: [
                        { x: -4.5, y: 19.5, z: 1.5 },
                        { x: 4.5, y: 19.5, z: 1.5 },
                        { x: 8.8, y: 13.5, z: -0.5 }
                    ]
                }
            ],
            closed: false,
            stroke: 3.4,
            color: INK
        });

        /* ==================== 3. 立体 3D 皇冠（稳坐头顶发冠之上） ==================== */
        var crown = new Zdog.Anchor({
            addTo: mascot,
            translate: { y: -27.5 },
            rotate: { x: 0.06, z: -0.04 }
        });

        new Zdog.Cylinder({
            addTo: crown,
            diameter: 44,
            length: 10,
            stroke: 4,
            color: GOLD,
            frontFace: GOLD_LIGHT,
            backface: GOLD_DARK,
            rotate: { x: TAU / 4 },
            translate: { y: -4 }
        });

        var crownPeaks = [
            { angle: 0, height: 25, spread: 0.4, pearl: true },
            { angle: 0.96, height: 20, spread: 0.36, pearl: true },
            { angle: -0.96, height: 20, spread: 0.36, pearl: true },
            { angle: 2.04, height: 18, spread: 0.36, pearl: false },
            { angle: -2.04, height: 18, spread: 0.36, pearl: false },
            { angle: Math.PI, height: 20, spread: 0.38, pearl: false }
        ];
        var crownRadius = 21;

        crownPeaks.forEach(function (pk, idx) {
            var aL = pk.angle - pk.spread;
            var aR = pk.angle + pk.spread;
            var tipX = Math.sin(pk.angle) * (crownRadius + 2);
            var tipZ = Math.cos(pk.angle) * (crownRadius + 2);
            var lX = Math.sin(aL) * crownRadius;
            var lZ = Math.cos(aL) * crownRadius;
            var rX = Math.sin(aR) * crownRadius;
            var rZ = Math.cos(aR) * crownRadius;

            var peakGroup = new Zdog.Group({
                addTo: crown
            });

            new Zdog.Shape({
                addTo: peakGroup,
                path: [
                    { x: lX, y: -6, z: lZ },
                    { x: tipX, y: -6 - pk.height, z: tipZ },
                    { x: rX, y: -6, z: rZ }
                ],
                closed: true,
                fill: true,
                stroke: 4.8,
                color: idx === 0 ? "#FFDC66" : (idx <= 2 ? GOLD : GOLD_DARK),
                backface: GOLD_DARK
            });

            if (pk.pearl) {
                new Zdog.Shape({
                    addTo: peakGroup,
                    translate: { x: tipX, y: -8 - pk.height, z: tipZ },
                    stroke: idx === 0 ? 7 : 5.8,
                    color: GOLD_LIGHT
                });
            }
        });

        var gemGroup = new Zdog.Group({
            addTo: crown,
            translate: { x: 0, y: -8, z: 24.5 }
        });
        new Zdog.Polygon({
            addTo: gemGroup,
            sides: 4,
            radius: 4.6,
            stroke: 2.2,
            fill: true,
            color: "#3C2CFF"
        });
        new Zdog.Shape({
            addTo: gemGroup,
            translate: { x: -1, y: -1.4, z: 2 },
            stroke: 1.5,
            color: "#FFFFFF"
        });

        /* ==================== 4. 交互与丝滑渲染循环 ==================== */
        var isDragging = false;
        var userHasDragged = false;
        var isVisible = true;
        var rafId = null;
        var ticker = 0;

        var resetTarget = null;
        canvas.addEventListener("dblclick", function () {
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
