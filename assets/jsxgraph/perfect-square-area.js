/* =========================================================
 * Perfect Squares: the area model for (a + b)^2
 * ---------------------------------------------------------
 * - Sliders set a and b.
 * - The big square of side (a + b) is split into
 *   a^2 (blue), two rectangles ab (orange) and b^2 (green).
 * - The panel shows that (a + b)^2 and a^2 + 2ab + b^2
 *   always give the same number.
 * ========================================================= */
(function () {
    var board = JXG.JSXGraph.initBoard('jsxgraph-perfect-square-area', {
        boundingbox: [-1.5, 13, 18, -4],
        axis: false,
        grid: false,
        showNavigation: false,
        showCopyright: false,
        keepaspectratio: true,
        pan: { enabled: false },
        zoom: { enabled: false }
    });

    // ---------- sliders ----------
    var sa = board.create('slider', [[0, 12], [4, 12], [1, 5, 6]], {
        name: 'a', snapWidth: 0.5, precision: 1,
        fillColor: '#1565c0', strokeColor: '#1565c0', label: { fontSize: 15 }
    });
    var sb = board.create('slider', [[7, 12], [11, 12], [0.5, 2, 4]], {
        name: 'b', snapWidth: 0.5, precision: 1,
        fillColor: '#2e7d32', strokeColor: '#2e7d32', label: { fontSize: 15 }
    });

    var a = function () { return sa.Value(); };
    var b = function () { return sb.Value(); };
    var fmt = function (v) { return (Math.round(v * 100) / 100).toString(); };

    // The square sits with its top-left corner at (0, 10) and grows down and right.
    var X0 = 0, Y0 = 10;
    function rect(x1, y1, x2, y2, colour, label) {
        var p = [
            board.create('point', [x1, y1], { visible: false }),
            board.create('point', [x2, y1], { visible: false }),
            board.create('point', [x2, y2], { visible: false }),
            board.create('point', [x1, y2], { visible: false })
        ];
        board.create('polygon', p, {
            fillColor: colour, fillOpacity: 0.55, highlight: false,
            vertices: { visible: false },
            borders: { strokeColor: '#333', strokeWidth: 1.5, highlight: false }
        });
        board.create('text', [
            function () { return (x1() + x2()) / 2; },
            function () { return (y1() + y2()) / 2; },
            label
        ], { anchorX: 'middle', anchorY: 'middle', fontSize: 15, fixed: true });
    }
    var c = function (v) { return function () { return v; }; };

    // a^2 : top-left
    rect(c(X0), c(Y0), function () { return X0 + a(); }, function () { return Y0 - a(); },
        '#64b5f6', function () { return 'a² = ' + fmt(a() * a()); });
    // ab : top-right
    rect(function () { return X0 + a(); }, c(Y0), function () { return X0 + a() + b(); }, function () { return Y0 - a(); },
        '#ffb74d', function () { return 'ab = ' + fmt(a() * b()); });
    // ab : bottom-left
    rect(c(X0), function () { return Y0 - a(); }, function () { return X0 + a(); }, function () { return Y0 - a() - b(); },
        '#ffb74d', function () { return 'ab = ' + fmt(a() * b()); });
    // b^2 : bottom-right
    rect(function () { return X0 + a(); }, function () { return Y0 - a(); }, function () { return X0 + a() + b(); }, function () { return Y0 - a() - b(); },
        '#81c784', function () { return 'b² = ' + fmt(b() * b()); });

    // side labels
    board.create('text', [function () { return X0 + a() / 2; }, Y0 + 0.5, 'a'], { anchorX: 'middle', fontSize: 16, color: '#1565c0', fixed: true });
    board.create('text', [function () { return X0 + a() + b() / 2; }, Y0 + 0.5, 'b'], { anchorX: 'middle', fontSize: 16, color: '#2e7d32', fixed: true });
    board.create('text', [X0 - 0.6, function () { return Y0 - a() / 2; }, 'a'], { anchorY: 'middle', fontSize: 16, color: '#1565c0', fixed: true });
    board.create('text', [X0 - 0.6, function () { return Y0 - a() - b() / 2; }, 'b'], { anchorY: 'middle', fontSize: 16, color: '#2e7d32', fixed: true });

    // ---------- calculation panel ----------
    board.create('text', [14.6, 6, function () {
        var A = a(), B = b(), s = A + B;
        return "<div style='background:#fff;border:2px solid #555;border-radius:8px;padding:8px;font-family:sans-serif;font-size:14px;line-height:1.5;width:190px'>" +
            "<b>Whole square</b><br>(a + b)² = (" + fmt(s) + ")²<br>= <b>" + fmt(s * s) + "</b><hr style='margin:4px 0'>" +
            "<b>Sum of the parts</b><br>a² + 2ab + b²<br>= " + fmt(A * A) + " + " + fmt(2 * A * B) + " + " + fmt(B * B) +
            "<br>= <b>" + fmt(A * A + 2 * A * B + B * B) + "</b><hr style='margin:4px 0'>" +
            "<span style='color:#c62828'>Note: (a + b)² ≠ a² + b²<br>a² + b² = " + fmt(A * A + B * B) + "</span></div>";
    }], { anchorX: 'middle', anchorY: 'middle', fixed: true });

    board.create('text', [0, -2.5, 'Drag the sliders. The two orange rectangles are the "2ab" that is lost if you write (a + b)² = a² + b².'],
        { fontSize: 13, fixed: true });
})();
