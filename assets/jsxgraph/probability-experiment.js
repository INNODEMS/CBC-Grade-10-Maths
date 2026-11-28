/* =========================================================
 * Experimental vs theoretical probability: rolling a fair die
 * ---------------------------------------------------------
 * - Buttons roll a virtual fair die 1, 10, 100 or 1000 times.
 * - Bars show the relative frequency of each face
 *   (number of times / total rolls).
 * - The dashed line is the theoretical probability 1/6.
 * - With more rolls the bars settle close to the line
 *   (the law of large numbers), but they rarely equal it exactly.
 * ========================================================= */
(function () {
    var board = JXG.JSXGraph.initBoard('jsxgraph-probability-experiment', {
        boundingbox: [-1.2, 0.62, 9.9, -0.2],
        axis: false,
        grid: false,
        showNavigation: false,
        showCopyright: false,
        keepaspectratio: false,
        pan: { enabled: false },
        zoom: { enabled: false }
    });

    var counts = [0, 0, 0, 0, 0, 0];
    var total = 0, last = null;

    // axes
    board.create('segment', [[0, 0], [6.6, 0]], { strokeColor: '#333', strokeWidth: 2, fixed: true, highlight: false });
    board.create('segment', [[0, 0], [0, 0.55]], { strokeColor: '#333', strokeWidth: 2, fixed: true, highlight: false });
    [0.1, 0.2, 0.3, 0.4, 0.5].forEach(function (v) {
        board.create('segment', [[-0.08, v], [6.6, v]], { strokeColor: '#ddd', strokeWidth: 1, fixed: true, highlight: false });
        board.create('text', [-0.15, v, v.toFixed(1)], { anchorX: 'right', anchorY: 'middle', fontSize: 12, fixed: true });
    });
    board.create('text', [-1.1, 0.58, 'Relative frequency'], { fontSize: 13, fixed: true });
    board.create('text', [3.3, -0.13, 'Face of the die'], { anchorX: 'middle', fontSize: 13, fixed: true });

    // theoretical probability line
    board.create('segment', [[0, 1 / 6], [6.6, 1 / 6]], { strokeColor: '#c62828', strokeWidth: 2, dash: 2, fixed: true, highlight: false });
    board.create('text', [1.5, 0.58, '<span style="color:#c62828">- - - theoretical probability 1/6 ≈ 0.167</span>'], { fontSize: 13, fixed: true });

    // bars
    function rf(i) { return total ? counts[i] / total : 0; }
    for (var i = 0; i < 6; i++) {
        (function (i) {
            var x1 = i + 0.2, x2 = i + 0.9;
            var pts = [
                board.create('point', [x1, 0], { visible: false }),
                board.create('point', [x2, 0], { visible: false }),
                board.create('point', [x2, function () { return rf(i); }], { visible: false }),
                board.create('point', [x1, function () { return rf(i); }], { visible: false })
            ];
            board.create('polygon', pts, {
                fillColor: function () { return last === i + 1 ? '#ffb300' : '#42a5f5'; },
                fillOpacity: 0.8, highlight: false, vertices: { visible: false },
                borders: { strokeColor: '#1565c0', strokeWidth: 1, highlight: false }
            });
            board.create('text', [(x1 + x2) / 2, -0.04, String(i + 1)], { anchorX: 'middle', anchorY: 'top', fontSize: 14, fixed: true });
            board.create('text', [(x1 + x2) / 2, function () { return rf(i) + 0.012; }, function () {
                return total ? counts[i] + '' : '';
            }], { anchorX: 'middle', anchorY: 'bottom', fontSize: 11, fixed: true });
        })(i);
    }

    function roll(n) {
        for (var k = 0; k < n; k++) {
            var face = 1 + Math.floor(Math.random() * 6);
            counts[face - 1]++;
            total++;
            last = face;
        }
        board.update();
    }

    // buttons
    var bx = 6.9;
    board.create('button', [bx, 0.50, 'Roll 1', function () { roll(1); }], { fixed: true });
    board.create('button', [bx, 0.44, 'Roll 10', function () { roll(10); }], { fixed: true });
    board.create('button', [bx, 0.38, 'Roll 100', function () { roll(100); }], { fixed: true });
    board.create('button', [bx, 0.32, 'Roll 1000', function () { roll(1000); }], { fixed: true });
    board.create('button', [bx, 0.26, 'Reset', function () {
        counts = [0, 0, 0, 0, 0, 0]; total = 0; last = null; board.update();
    }], { fixed: true });

    // summary
    board.create('text', [bx, 0.22, function () {
        if (!total) { return "<div style='font-family:sans-serif;font-size:13px;width:150px'>Press a button to roll the die.</div>"; }
        var six = counts[5] / total;
        return "<div style='font-family:sans-serif;font-size:13px;width:165px;line-height:1.35'>" +
            "Total rolls: <b>" + total + "</b><br>" +
            (last ? "Last roll: <b>" + last + "</b><br>" : "") +
            "Sixes: " + counts[5] + "<br>" +
            "Relative frequency of a 6:<br>" + counts[5] + "/" + total + " ≈ <b>" + six.toFixed(3) + "</b><br>" +
            "Theory: 1/6 ≈ 0.167</div>";
    }], { fixed: true, anchorY: 'top' });
})();
