/**
 * 移动端首屏 Zdog 风格 3D 交互徽章（Karyll 皇冠云朵雕塑）
 * - 仅在 <=768px 视口运行，离屏自动暂停（IntersectionObserver），零 WebGL 负担
 * - 支持手指 360° 拖拽旋转，双击复位，默认轻柔立体摆动 + 轨道公转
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
            rotate: { x: -0.1, y: 0.24, z: 0 },
            onDragStart: function () {
                isDragging = true;
                userHasDragged = true;
            },
            onDragEnd: function () {
                isDragging = false;
            }
        });

        /* ==================== 1. 整体悬浮主锚点 ==================== */
        var scene = new Zdog.Anchor({
            addTo: illo,
            translate: { y: 4 }
        });

        /* ==================== 2. 3D 轨道光环与小卫星（独立公转） ==================== */
        var orbitTilt = new Zdog.Anchor({
            addTo: scene,
            rotate: { x: 1.28, y: 0.22, z: -0.12 }
        });

        new Zdog.Ellipse({
            addTo: orbitTilt,
            diameter: 128,
            stroke: 2.2,
            color: "rgba(255, 255, 255, 0.42)"
        });

        var orbitSpin = new Zdog.Anchor({
            addTo: orbitTilt
        });

        // 轨道金色立体菱星
        var starAnchor = new Zdog.Anchor({
            addTo: orbitSpin,
            translate: { x: 64, y: 0, z: 0 },
            rotate: { x: -1.1 }
        });
        new Zdog.Polygon({
            addTo: starAnchor,
            radius: 6.5,
            sides: 4,
            stroke: 3.5,
            fill: true,
            color: "#FFD24C"
        });
        new Zdog.Polygon({
            addTo: starAnchor,
            radius: 6.5,
            sides: 4,
            stroke: 3.5,
            fill: true,
            color: "#FFF1B8",
            rotate: { y: TAU / 4 }
        });

        // 轨道电光蓝小星球
        var planetAnchor = new Zdog.Anchor({
            addTo: orbitSpin,
            translate: { x: -55, y: 32, z: 0 }
        });
        new Zdog.Shape({
            addTo: planetAnchor,
            stroke: 12,
            color: "#2C1EFF"
        });
        new Zdog.Ellipse({
            addTo: planetAnchor,
            diameter: 20,
            stroke: 2,
            color: "#FFFFFF",
            rotate: { x: 0.65, y: 0.42 }
        });

        // 轨道薄荷亮点
        new Zdog.Shape({
            addTo: orbitSpin,
            translate: { x: -18, y: -61, z: 0 },
            stroke: 6.5,
            color: "#86F7DF"
        });

        /* ==================== 3. 立体蓬松云朵（前景 + 背景层次） ==================== */
        function addCloud(parent, x, y, z, scale, frontColor, shadeColor) {
            var cloud = new Zdog.Anchor({
                addTo: parent,
                translate: { x: x, y: y, z: z },
                scale: scale
            });
            // 底部微暗托底球，增强 Zdog 体积感
            new Zdog.Shape({
                addTo: cloud,
                translate: { x: 0, y: 4, z: -4 },
                stroke: 18,
                color: shadeColor
            });
            new Zdog.Shape({
                addTo: cloud,
                translate: { x: -11, y: 3, z: 0 },
                stroke: 15,
                color: frontColor
            });
            new Zdog.Shape({
                addTo: cloud,
                translate: { x: 0, y: -3, z: 3 },
                stroke: 20,
                color: frontColor
            });
            new Zdog.Shape({
                addTo: cloud,
                translate: { x: 12, y: 2, z: 1 },
                stroke: 15,
                color: frontColor
            });
            return cloud;
        }

        // 左下前景云
        addCloud(scene, -42, 26, 20, 0.88, "#FFFFFF", "#D8DEFF");
        // 右上后景云
        addCloud(scene, 45, -24, -22, 0.78, "#F4F6FF", "#C8CEFF");
        // 右下远景小云
        addCloud(scene, 42, 30, -14, 0.62, "#FFFFFF", "#D4DAFF");

        /* ==================== 4. Karyll 3D 皇冠主角雕塑 ==================== */
        var mascot = new Zdog.Anchor({
            addTo: scene,
            translate: { y: 4 }
        });

        var INK = "#19172E";
        var INK_BACK = "#2B2652";
        var FACE = "#FFFDF9";
        var GOLD = "#FFD24C";
        var GOLD_DARK = "#E89B00";
        var GOLD_LIGHT = "#FFF2B2";

        // 4.1 头部核心：后脑立体黑发球 + 前脸温润白瓷球（360° 任意角度无缝咬合，无侧额漏白）
        new Zdog.Shape({
            addTo: mascot,
            stroke: 65,
            color: INK,
            translate: { y: -3, z: -5 }
        });

        new Zdog.Shape({
            addTo: mascot,
            stroke: 59,
            color: FACE,
            translate: { y: 2, z: 3 }
        });

        // 4.2 额前八字刘海 + 鬓角衔接发球（呼应 logo.png 的双侧弧形刘海并封严太阳穴）
        [-1, 1].forEach(function (side) {
            new Zdog.Shape({
                addTo: mascot,
                path: [
                    { x: 0, y: -22, z: 24 },
                    {
                        bezier: [
                            { x: side * 13, y: -22, z: 28 },
                            { x: side * 23, y: -13, z: 23 },
                            { x: side * 28, y: -3, z: 13 }
                        ]
                    }
                ],
                closed: false,
                stroke: 12.5,
                color: INK
            });
            new Zdog.Shape({
                addTo: mascot,
                translate: { x: side * 21, y: -14, z: 9 },
                stroke: 20,
                color: INK
            });
        });

        // 4.3 标志性两侧三层炸毛发簇（还原 logo.png 左右各 3 枚尖角轮廓）
        [-1, 1].forEach(function (side) {
            var tufts = [
                { yTop: -12, yTip: -5, yBot: 2, xBase: 26, xTip: 42, z: 3 },
                { yTop: -2, yTip: 7, yBot: 14, xBase: 25, xTip: 45, z: -1 },
                { yTop: 10, yTip: 19, yBot: 25, xBase: 22, xTip: 41, z: -5 }
            ];
            tufts.forEach(function (t) {
                new Zdog.Shape({
                    addTo: mascot,
                    path: [
                        { x: side * t.xBase, y: t.yTop, z: t.z },
                        { x: side * t.xTip, y: t.yTip, z: t.z - 2 },
                        { x: side * (t.xBase - 3), y: t.yBot, z: t.z }
                    ],
                    closed: true,
                    fill: true,
                    stroke: 6.5,
                    color: INK
                });
            });
        });

        // 4.4 精致立体五官（豆豆眼 + 高光 + 标志性小三角鼻 + 微笑弧线 + 柔粉腮红）
        var faceGroup = new Zdog.Anchor({
            addTo: mascot,
            translate: { z: 29 }
        });

        // 左右眼 + 白色眼神光
        [-1, 1].forEach(function (side) {
            new Zdog.Shape({
                addTo: faceGroup,
                translate: { x: side * 12, y: 1, z: 1.5 },
                stroke: 6.5,
                color: INK
            });
            new Zdog.Shape({
                addTo: faceGroup,
                translate: { x: side * 12 - 1.2, y: -0.4, z: 4.5 },
                stroke: 1.8,
                color: "#FFFFFF"
            });
            // 淡淡的粉嫩腮红
            new Zdog.Ellipse({
                addTo: faceGroup,
                width: 7,
                height: 4.2,
                fill: true,
                stroke: 1,
                color: "#FFA6BE",
                translate: { x: side * 19.5, y: 9.5, z: -3.5 },
                rotate: { y: side * -0.45 }
            });
        });

        // Karyll 标志性小三角鼻
        new Zdog.Polygon({
            addTo: faceGroup,
            sides: 3,
            radius: 3.4,
            stroke: 2.2,
            fill: true,
            color: INK,
            translate: { x: 0, y: 8.5, z: 3.5 }
        });

        // 温暖微笑弧线
        new Zdog.Shape({
            addTo: faceGroup,
            path: [
                { x: -9.5, y: 14.5, z: 1 },
                {
                    bezier: [
                        { x: -5, y: 21, z: 3 },
                        { x: 5, y: 21, z: 3 },
                        { x: 9.5, y: 14.5, z: 1 }
                    ]
                }
            ],
            closed: false,
            stroke: 3.6,
            color: INK
        });

        /* ==================== 5. 立体 3D 皇冠（360° 六角圆冠，正面呈经典三峰） ==================== */
        var crown = new Zdog.Anchor({
            addTo: mascot,
            translate: { y: -25 },
            rotate: { x: 0.08, z: -0.04 }
        });

        // 皇冠底座金圈（带厚度的圆柱底座）
        new Zdog.Cylinder({
            addTo: crown,
            diameter: 46,
            length: 10,
            stroke: 4,
            color: GOLD,
            frontFace: GOLD_LIGHT,
            backface: GOLD_DARK,
            rotate: { x: TAU / 4 },
            translate: { y: -4 }
        });

        // 皇冠腰带暗金描边环
        new Zdog.Ellipse({
            addTo: crown,
            diameter: 49,
            stroke: 3.5,
            color: GOLD_DARK,
            rotate: { x: TAU / 4 },
            translate: { y: 0.5 }
        });

        // 6 枚环绕式立体皇冠尖峰（正中最高峰，左右次峰，背面 3 峰闭合 360° 雕塑）
        var crownPeaks = [
            { angle: 0, height: 27, spread: 0.42, pearl: true },            // 正中主峰
            { angle: 0.92, height: 21, spread: 0.38, pearl: true },         // 右前峰
            { angle: -0.92, height: 21, spread: 0.38, pearl: true },        // 左前峰
            { angle: 2.02, height: 19, spread: 0.38, pearl: false },        // 右后峰
            { angle: -2.02, height: 19, spread: 0.38, pearl: false },       // 左后峰
            { angle: Math.PI, height: 21, spread: 0.4, pearl: false }       // 正后峰
        ];
        var crownRadius = 22.5;

        crownPeaks.forEach(function (pk, idx) {
            var aL = pk.angle - pk.spread;
            var aR = pk.angle + pk.spread;
            var tipX = Math.sin(pk.angle) * (crownRadius + 2.5);
            var tipZ = Math.cos(pk.angle) * (crownRadius + 2.5);
            var lX = Math.sin(aL) * crownRadius;
            var lZ = Math.cos(aL) * crownRadius;
            var rX = Math.sin(aR) * crownRadius;
            var rZ = Math.cos(aR) * crownRadius;

            new Zdog.Shape({
                addTo: crown,
                path: [
                    { x: lX, y: -6, z: lZ },
                    { x: tipX, y: -6 - pk.height, z: tipZ },
                    { x: rX, y: -6, z: rZ }
                ],
                closed: true,
                fill: true,
                stroke: 5,
                color: idx === 0 ? "#FFDC66" : (idx <= 2 ? GOLD : GOLD_DARK),
                backface: GOLD_DARK
            });

            if (pk.pearl) {
                new Zdog.Shape({
                    addTo: crown,
                    translate: { x: tipX, y: -8 - pk.height, z: tipZ },
                    stroke: idx === 0 ? 7.5 : 6,
                    color: GOLD_LIGHT
                });
            }
        });

        // 皇冠正中电光蓝宝石（呼应全站主色 #3C2CFF）
        new Zdog.Polygon({
            addTo: crown,
            sides: 4,
            radius: 4.8,
            stroke: 2.5,
            fill: true,
            color: "#3C2CFF",
            translate: { x: 0, y: -8, z: 25.5 }
        });
        new Zdog.Shape({
            addTo: crown,
            translate: { x: -1, y: -9.5, z: 28 },
            stroke: 1.6,
            color: "#FFFFFF"
        });

        /* ==================== 6. 交互与丝滑渲染循环 ==================== */
        var isDragging = false;
        var userHasDragged = false;
        var isVisible = true;
        var rafId = null;
        var ticker = 0;

        // 双击柔和复位到默认 3/4 视角
        var resetTarget = null;
        canvas.addEventListener("dblclick", function () {
            resetTarget = { x: -0.1, y: 0.24, z: 0 };
            userHasDragged = false;
        });

        function renderFrame() {
            if (!mq.matches || !isVisible) {
                rafId = null;
                return;
            }

            if (!reducedMotion) {
                ticker += 0.018;
                // 轨道卫星稳定公转
                orbitSpin.rotate.z += 0.011;
                // 主体轻柔呼吸悬浮
                mascot.translate.y = 4 + Math.sin(ticker * 1.4) * 2.8;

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
                        // 默认在正面 ±26° 之间优雅展示 3D 体积感
                        illo.rotate.y = Math.sin(ticker * 0.72) * 0.44;
                        illo.rotate.x = -0.08 + Math.cos(ticker * 0.5) * 0.08;
                    } else {
                        // 用户手动转过之后，保持轻柔慢速自转
                        illo.rotate.y += 0.0055;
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

        // 离屏自动停帧，节省手机电量
        if ("IntersectionObserver" in window) {
            var io = new IntersectionObserver(function (entries) {
                isVisible = entries[0] && entries[0].isIntersecting;
                if (isVisible) startLoop();
                else stopLoop();
            }, { threshold: 0.05 });
            io.observe(canvas);
        }

        // 视口切换监听（桌面 ↔ 移动）
        if (mq.addEventListener) {
            mq.addEventListener("change", function () {
                if (mq.matches) startLoop();
                else stopLoop();
            });
        }

        // 首次渲染（包含降级静态帧）
        illo.updateRenderGraph();
        startLoop();

        // 暴露少量调试钩子方便验收不同 3D 角度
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
