/* =========================================================
 * Mean, median and an extreme value (outlier)
 * ---------------------------------------------------------
 * - Seven data values are shown as dots on a number line;
 *   drag any dot (values snap to whole numbers).
 * - The median (green) is the middle value of the ordered list.
 * - The mean (red) is the sum divided by 7.
 * - Drag one value far to the right: the mean is pulled
 *   towards it, but the median hardly moves.
 * ========================================================= */
(function () {
    var MIN = 0, MAX = 40;
    var board = JXG.JSXGraph.initBoard('jsxgraph-mean-median', {
        boundingbox: [-2, 6, 42, -4.5],
        axis: false,
        grid: false,
        showNavigation: false,
        showCopyright: false,
        keepaspectratio: false,
        pan: { enabled: false },
        zoom: { enabled: false }
    });

    // number line
    var line = board.create('segment', [[MIN, 0], [MAX, 0]], { strokeColor: '#333', strokeWidth: 2, fixed: true, highlight: false });
    for (var t = MIN; t <= MAX; t += 1) {
        var big = (t % 5 === 0);
        board.create('segment', [[t, big ? -0.35 : -0.18], [t, big ? 0.35 : 0.18]], { strokeColor: '#333', strokeWidth: 1, fixed: true, highlight: false });
        if (big) { board.create('text', [t, -0.7, String(t)], { anchorX: 'middle', anchorY: 'top', fontSize: 12, fixed: true }); }
    }

    // data points, stacked slightly so equal values stay visible
    var start = [6, 8, 9, 10, 12, 13, 15];
    var pts = start.map(function (v, i) {
        var p = board.create('glider', [v, 0, line], { name: '', size: 6, color: '#1565c0', snapToGrid: true, snapSizeX: 1, snapSizeY: 1 });
        return p;
    });
    pts.forEach(function (p) {
        p.on('drag', function () { p.setPosition(JXG.COORDS_BY_USER, [Math.round(p.X()), 0]); });
        p.on('up', function () { p.setPosition(JXG.COORDS_BY_USER, [Math.round(p.X()), 0]); board.update(); });
    });

    function values() { return pts.map(function (p) { return Math.round(p.X()); }); }
    function sorted() { return values().slice().sort(function (a, b) { return a - b; }); }
    function mean() { var v = values(); return v.reduce(function (s, x) { return s + x; }, 0) / v.length; }
    function median() { return sorted()[3]; }

    // markers
    board.create('segment', [[function () { return median(); }, 0], [function () { return median(); }, 2.2]],
        { strokeColor: '#2e7d32', strokeWidth: 3, fixed: true, highlight: false });
    board.create('text', [function () { return median(); }, 2.5, function () { return 'median = ' + median(); }],
        { anchorX: 'middle', color: '#2e7d32', fontSize: 15, fixed: true });
    board.create('segment', [[function () { return mean(); }, 0], [function () { return mean(); }, -1.6]],
        { strokeColor: '#c62828', strokeWidth: 3, fixed: true, highlight: false });
    board.create('text', [function () { return mean(); }, -2.1, function () { return 'mean ≈ ' + mean().toFixed(2); }],
        { anchorX: 'middle', anchorY: 'top', color: '#c62828', fontSize: 15, fixed: true });

    // readout
    board.create('text', [0, 5, function () {
        var s = sorted(), v = values();
        var sum = v.reduce(function (a, b) { return a + b; }, 0);
        var list = s.map(function (x, i) { return i === 3 ? '<b style="color:#2e7d32">' + x + '</b>' : x; }).join(', ');
        return "<div style='font-family:sans-serif;font-size:14px;line-height:1.5'>" +
            "Ordered data: " + list + "<br>" +
            "Median = 4th value = <b style='color:#2e7d32'>" + s[3] + "</b> &nbsp;&nbsp; " +
            "Mean = " + sum + " ÷ 7 ≈ <b style='color:#c62828'>" + (sum / 7).toFixed(2) + "</b></div>";
    }], { fixed: true, anchorY: 'top' });
})();
