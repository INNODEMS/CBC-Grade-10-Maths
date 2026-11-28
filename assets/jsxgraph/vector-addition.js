/* =========================================================
 * Adding Vectors: the triangle law
 * ---------------------------------------------------------
 * - Drag the heads of vectors a (blue) and b (red); they
 *   snap to whole grid units, so the column vectors are integers.
 * - b is drawn "head-to-tail" from the end of a, and the
 *   resultant a + b (purple) goes from the start of a to the
 *   end of b.
 * - Tick the box to also see b + a: the parallelogram shows
 *   that a + b = b + a.
 * ========================================================= */
(function () {
    var board = JXG.JSXGraph.initBoard('jsxgraph-vector-addition', {
        boundingbox: [-9, 9, 9, -9],
        axis: true,
        grid: true,
        showNavigation: false,
        showCopyright: false,
        keepaspectratio: true,
        pan: { enabled: false },
        zoom: { enabled: false }
    });

    var snap = { snapToGrid: true, snapSizeX: 1, snapSizeY: 1 };

    // Start of a (draggable, snaps to grid)
    var O = board.create('point', [-5, -4], Object.assign({ name: 'O', size: 3, color: '#333' }, snap));
    // Head of a
    var A = board.create('point', [-1, -1], Object.assign({ name: 'A', size: 4, color: '#1565c0' }, snap));

    // The components of b are set by a separate draggable "handle" point B
    // drawn from the end of a.
    var B = board.create('point', [3, -3], Object.assign({ name: 'B', size: 4, color: '#c62828' }, snap));

    // Dragging the start of a vector should not change the other vector:
    // when A moves, B moves with it (b keeps its components);
    // when O moves, the whole diagram is translated (a and b keep their components).
    var prevA = [A.X(), A.Y()], prevO = [O.X(), O.Y()];
    A.on('drag', function () {
        var dx = A.X() - prevA[0], dy = A.Y() - prevA[1];
        if (dx || dy) { B.setPosition(JXG.COORDS_BY_USER, [B.X() + dx, B.Y() + dy]); }
        prevA = [A.X(), A.Y()];
        board.update();
    });
    O.on('drag', function () {
        var dx = O.X() - prevO[0], dy = O.Y() - prevO[1];
        if (dx || dy) {
            A.setPosition(JXG.COORDS_BY_USER, [A.X() + dx, A.Y() + dy]);
            B.setPosition(JXG.COORDS_BY_USER, [B.X() + dx, B.Y() + dy]);
            prevA = [A.X(), A.Y()];
        }
        prevO = [O.X(), O.Y()];
        board.update();
    });

    var bx = function () { return B.X() - A.X(); };
    var by = function () { return B.Y() - A.Y(); };

    // a : O -> A
    board.create('arrow', [O, A], { strokeColor: '#1565c0', strokeWidth: 4, lastArrow: { type: 2, size: 5 } });
    // b : A -> B (head-to-tail)
    board.create('arrow', [A, B], { strokeColor: '#c62828', strokeWidth: 4, lastArrow: { type: 2, size: 5 } });
    // a + b : O -> B
    board.create('arrow', [O, B], { strokeColor: '#6a1b9a', strokeWidth: 4, dash: 0, lastArrow: { type: 2, size: 5 } });

    // labels at the midpoints
    board.create('text', [function () { return (O.X() + A.X()) / 2 - 0.6; }, function () { return (O.Y() + A.Y()) / 2 + 0.5; }, '<b>a</b>'],
        { color: '#1565c0', fontSize: 18, fixed: true });
    board.create('text', [function () { return (A.X() + B.X()) / 2 + 0.2; }, function () { return (A.Y() + B.Y()) / 2 + 0.5; }, '<b>b</b>'],
        { color: '#c62828', fontSize: 18, fixed: true });
    board.create('text', [function () { return (O.X() + B.X()) / 2; }, function () { return (O.Y() + B.Y()) / 2 - 0.7; }, '<b>a + b</b>'],
        { color: '#6a1b9a', fontSize: 18, fixed: true });

    // optional: b + a (parallelogram law)
    var show = board.create('checkbox', [-8.5, -8.2, ' Show b + a (parallelogram)'], { fixed: true, fontSize: 14 });
    var C = board.create('point', [function () { return O.X() + bx(); }, function () { return O.Y() + by(); }],
        { name: '', size: 2, color: '#888', fixed: true, visible: function () { return show.Value(); } });
    board.create('arrow', [O, C], { strokeColor: '#c62828', strokeWidth: 2, dash: 2, visible: function () { return show.Value(); } });
    board.create('arrow', [C, B], { strokeColor: '#1565c0', strokeWidth: 2, dash: 2, visible: function () { return show.Value(); } });

    // ---------- column-vector readout ----------
    function col(x, y) {
        return "<table style='display:inline-table;border-left:2px solid #333;border-right:2px solid #333;border-radius:6px;padding:0 4px;vertical-align:middle;text-align:center'>" +
            "<tr><td>" + x + "</td></tr><tr><td>" + y + "</td></tr></table>";
    }
    board.create('text', [1, 8, function () {
        var ax = A.X() - O.X(), ay = A.Y() - O.Y();
        var BX = bx(), BY = by();
        return "<div style='background:#fff;border:1px solid #999;border-radius:6px;padding:6px;font-family:sans-serif;font-size:15px'>" +
            "<span style='color:#1565c0'><b>a</b> = " + col(ax, ay) + "</span> &nbsp;+&nbsp; " +
            "<span style='color:#c62828'><b>b</b> = " + col(BX, BY) + "</span> &nbsp;=&nbsp; " +
            "<span style='color:#6a1b9a'><b>a + b</b> = " + col(ax + BX, ay + BY) + "</span><br>" +
            "<span style='font-size:13px'>Add the top numbers and add the bottom numbers.</span></div>";
    }], { fixed: true, anchorX: 'left', anchorY: 'top' });
})();
