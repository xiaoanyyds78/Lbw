// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
(function () {
    'use strict';

    var lbwCanvas = document.getElementById('lbw_canvas');
    if (!lbwCanvas) {
        console.error('未找到 canvas 元素 #lbw_canvas');
        return;
    }

    var lbwCtx = lbwCanvas.getContext('2d');
    var lbwParticles = [];
    var lbwWidth = 0;
    var lbwHeight = 0;
    var lbwAnimationId = null;
    var lbwReduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var lbwLinkDistance = 130;
    var lbwMouse = { x: -9999, y: -9999 };

    function lbwResize() {
        var lbwRatio = window.devicePixelRatio || 1;
        lbwWidth = window.innerWidth;
        lbwHeight = window.innerHeight;
        lbwCanvas.width = lbwWidth * lbwRatio;
        lbwCanvas.height = lbwHeight * lbwRatio;
        lbwCanvas.style.width = lbwWidth + 'px';
        lbwCanvas.style.height = lbwHeight + 'px';
        lbwCtx.setTransform(lbwRatio, 0, 0, lbwRatio, 0, 0);

        var lbwCount = Math.min(110, Math.round((lbwWidth * lbwHeight) / 14000));
        lbwParticles = [];
        for (var lbwI = 0; lbwI < lbwCount; lbwI++) {
            lbwParticles.push({
                x: Math.random() * lbwWidth,
                y: Math.random() * lbwHeight,
                vx: (Math.random() - 0.5) * 0.34,
                vy: (Math.random() - 0.5) * 0.34,
                r: Math.random() * 1.7 + 0.7
            });
        }

        if (lbwReduceMotion) {
            lbwDraw();
        }
    }

    function lbwDraw() {
        lbwCtx.clearRect(0, 0, lbwWidth, lbwHeight);

        for (var lbwI = 0; lbwI < lbwParticles.length; lbwI++) {
            var lbwP = lbwParticles[lbwI];

            if (!lbwReduceMotion) {
                lbwP.x += lbwP.vx;
                lbwP.y += lbwP.vy;

                if (lbwP.x < -20) { lbwP.x = lbwWidth + 20; }
                if (lbwP.x > lbwWidth + 20) { lbwP.x = -20; }
                if (lbwP.y < -20) { lbwP.y = lbwHeight + 20; }
                if (lbwP.y > lbwHeight + 20) { lbwP.y = -20; }
            }

            for (var lbwJ = lbwI + 1; lbwJ < lbwParticles.length; lbwJ++) {
                var lbwQ = lbwParticles[lbwJ];
                var lbwDx = lbwP.x - lbwQ.x;
                var lbwDy = lbwP.y - lbwQ.y;
                var lbwDist = Math.sqrt(lbwDx * lbwDx + lbwDy * lbwDy);

                if (lbwDist < lbwLinkDistance) {
                    lbwCtx.beginPath();
                    lbwCtx.strokeStyle = 'rgba(124, 160, 255, ' + (0.3 * (1 - lbwDist / lbwLinkDistance)).toFixed(3) + ')';
                    lbwCtx.lineWidth = 1;
                    lbwCtx.moveTo(lbwP.x, lbwP.y);
                    lbwCtx.lineTo(lbwQ.x, lbwQ.y);
                    lbwCtx.stroke();
                }
            }

            var lbwMouseDx = lbwP.x - lbwMouse.x;
            var lbwMouseDy = lbwP.y - lbwMouse.y;
            var lbwMouseDist = Math.sqrt(lbwMouseDx * lbwMouseDx + lbwMouseDy * lbwMouseDy);
            var lbwGlow = lbwMouseDist < 180 ? 0.9 : 0.55;

            lbwCtx.beginPath();
            lbwCtx.fillStyle = 'rgba(150, 214, 255, ' + lbwGlow + ')';
            lbwCtx.arc(lbwP.x, lbwP.y, lbwP.r, 0, Math.PI * 2);
            lbwCtx.fill();
        }
    }

    function lbwLoop() {
        lbwDraw();
        lbwAnimationId = window.requestAnimationFrame(lbwLoop);
    }

    function lbwStart() {
        if (lbwReduceMotion) {
            lbwDraw();
            return;
        }
        if (lbwAnimationId === null) {
            lbwLoop();
        }
    }

    function lbwStop() {
        if (lbwAnimationId !== null) {
            window.cancelAnimationFrame(lbwAnimationId);
            lbwAnimationId = null;
        }
    }

    window.addEventListener('resize', function () {
        lbwResize();
        lbwStart();
    });

    window.addEventListener('mousemove', function (lbwEvent) {
        lbwMouse.x = lbwEvent.clientX;
        lbwMouse.y = lbwEvent.clientY;
    });

    window.addEventListener('mouseleave', function () {
        lbwMouse.x = -9999;
        lbwMouse.y = -9999;
    });

    document.addEventListener('visibilitychange', function () {
        if (document.hidden) {
            lbwStop();
        } else {
            lbwStart();
        }
    });

    lbwResize();
    lbwStart();
})();
