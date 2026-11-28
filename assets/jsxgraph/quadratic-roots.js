/* =========================================================
 * Solutions of x^2 + bx + c = 0 and the graph y = x^2 + bx + c
 * ---------------------------------------------------------
 * - Sliders set the whole numbers b and c.
 * - The solutions of x^2 + bx + c = 0 are the x-values where
 *   the graph crosses the x-axis (y = 0).
 * - When the solutions are whole numbers, the panel shows the
 *   factorised form (x - p)(x - q), linking factorising to solving.
 * ========================================================= */
(function () {
    var board = JXG.JSXGraph.initBoard('jsxgraph-quadratic-roots', {
        boundingbox: [-10, 12, 10, -12],
        axis: true,
        grid: true,
        showNavigation: false,
        showCopyright: false,
        keepaspectratio: false,
        pan: { enabled: false },
        zoom: { enabled: false }
    });

    var sb = board.create('slider', [[-9, 10.5], [-3, 10.5], [-8, -1, 8]], { name: 'b', snapWidth: 1, precision: 0, label: { fontSize: 15 } });
    var sc = board.create('slider', [[1, 10.5], [7, 10.5], [-12, -6, 12]], { name: 'c', snapWidth: 1, precision: 0, label: { fontSize: 15 } });
    var b = function () { return Math.round(sb.Value()); };
    var c = function () { return Math.round(sc.Value()); };

    board.create('functiongraph', [function (x) { return x * x + b() * x + c(); }, -10, 10], { strokeColor: '#1565c0', strokeWidth: 3, highlight: false });

    function roots() {
        var D = b() * b() - 4 * c();
        if (D < 0) { return []; }
        var r = Math.sqrt(D);
        var x1 = (-b() - r) / 2, x2 = (-b() + r) / 2;
        return D === 0 ? [x1] : [x1, x2];
    }
    function rootX(i) { return function () { var r = roots(); return r.length > i ? r[i] : NaN; }; }
    [0, 1].forEach(function (i) {
        board.create('point', [rootX(i), 0], {
            name: '', size: 5, color: '#c62828', fixed: true,
            visible: function () { return roots().length > i; }
        });
    });

    function term(v, letter) {
        if (v === 0) { return ''; }
        var sign = v > 0 ? ' + ' : ' − ';
        var mag = Math.abs(v);
        return sign + (letter ? (mag === 1 ? '' : mag) + letter : mag);
    }
    function fmt(x) { return Number.isInteger(x) ? String(x) : x.toFixed(2); }
    function factor(p) { return p === 0 ? 'x' : '(x ' + (p > 0 ? '− ' : '+ ') + Math.abs(p) + ')'; }

    board.create('text', [-9.5, 8.6, function () {
        var eq = 'x²' + term(b(), 'x') + term(c(), '') + ' = 0';
        var r = roots(), msg;
        if (r.length === 0) {
            msg = "The graph does not cross the x-axis, so the equation has <b>no real solutions</b>.";
        } else if (r.length === 1) {
            msg = "The graph just touches the x-axis: one repeated solution <b>x = " + fmt(r[0]) + "</b>.";
            if (Number.isInteger(r[0])) { msg += "<br>Factorised: " + factor(r[0]) + "² = 0"; }
        } else {
            msg = "The graph crosses the x-axis at <b>x = " + fmt(r[0]) + "</b> and <b>x = " + fmt(r[1]) + "</b>.";
            if (Number.isInteger(r[0]) && Number.isInteger(r[1])) {
                msg += "<br>Factorised: " + factor(r[0]) + factor(r[1]) + " = 0";
            } else {
                msg += "<br>(These solutions are not whole numbers, so this quadratic does not factorise with integers.)";
            }
        }
        return "<div style='background:#fff;border:1px solid #999;border-radius:6px;padding:6px;font-family:sans-serif;font-size:14px;max-width:420px'>" +
            "<b>" + eq + "</b><br>" + msg + "</div>";
    }], { fixed: true, anchorY: 'top' });
})();
