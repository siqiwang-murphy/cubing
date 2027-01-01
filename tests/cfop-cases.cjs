const assert = require("node:assert/strict");
const { cases, faces, cloneCubeState, getPreparedCase, applyMoveToStateCopy,
    createSolvedCubeState, getYellowFacePreviewState, getAlgorithmViewAlignment, colorAtFacelet } = require("./load-trainer.cjs")();

// Apply the camera's CSS rotations right to left in screen coordinates (Y down).
for (const tilt of ["", "x", "x2", "x'", "z", "z'"]) {
    for (const spin of ["", "y", "y2", "y'"]) {
        const state = createSolvedCubeState();
        for (const move of [spin, tilt].filter(Boolean)) applyMoveToStateCopy(state, move);
        const before = JSON.stringify(state);
        const view = getAlgorithmViewAlignment(state);
        function displayedCenter(color) {
            const center = state.find(piece => Object.keys(piece.stickers).length === 1 &&
                Object.values(piece.stickers).includes(color));
            let { x, y, z } = center;
            y = -y;
            for (let i = 0; i < (view.z + 360) % 360; i += 90) [x, y] = [-y, x];
            for (let i = 0; i < (view.x + 360) % 360; i += 90) [y, z] = [-z, y];
            for (let i = 0; i < (view.yaw + 360) % 360; i += 90) [x, z] = [z, -x];
            return [x, y, z].join(",");
        }
        assert.equal(displayedCenter(faces.U.color), "0,-1,0", spin + tilt);
        assert.equal(displayedCenter(faces.F.color), "0,0,1", spin + tilt);
        assert.equal(JSON.stringify(state), before, "View reset must not change the moves");
    }
}

// Every possible yellow-center face must produce a yellow-centered diagram,
// without rotating the cube used by algorithm playback.
for (const rotation of [null, "x", "x2", "x'", "z", "z'"]) {
    const state = createSolvedCubeState();
    if (rotation) applyMoveToStateCopy(state, rotation);
    const before = JSON.stringify(state);
    const preview = getYellowFacePreviewState(state);
    assert.equal(colorAtFacelet(preview, "U", 1, 1), faces.U.color);
    assert.equal(JSON.stringify(state), before, "PLL preview must not change playback state");
}
assert.equal(cases.filter(item => item.category === "CROSS").length, 4);
assert.equal(cases.filter(item => item.category === "F2L").length, 41);
assert.equal(cases.filter(item => item.category === "OLL").length, 57);
assert.equal(cases.filter(item => item.category === "PLL").length, 21);
let checked = 0;
const unique = { ZBLS: new Set(), ZBLL: new Set() };
const pairIds = ["1,-1,1", "1,0,1"];
const yellowEdges = state => state.filter(p => Object.keys(p.stickers).length === 2 &&
    Object.values(p.stickers).includes(faces.U.color));
function caseSignature(state, category) {
    const copy = cloneCubeState(state);
    const views = [];
    // Ignore top adjustments, and side-color cycles for ZBLL.
    for (let i = 0; i < 4; i++) {
        if (category === "ZBLS") {
            const pair = copy.filter(p => pairIds.includes(p.id)).map(p =>
                [p.x, p.y, p.z, Object.entries(p.stickers).sort()]);
            const edges = yellowEdges(copy).map(p =>
                [p.x, p.y, p.z, Object.keys(p.stickers).find(f => p.stickers[f] === faces.U.color)]).sort();
            views.push(JSON.stringify([pair, edges]));
        } else {
            const ring = [..."FRBL"].flatMap(f => [0, 1, 2].map(col => colorAtFacelet(copy, f, 0, col)));
            const sides = [..."FRBL"].map(f => faces[f].color);
            for (let n = 0; n < 4; n++) {
                views.push(ring.map(color => color === faces.U.color ? "Y" : (sides.indexOf(color) + n) % 4).join(""));
            }
        }
        applyMoveToStateCopy(copy, "U");
    }
    return views.sort()[0];
}
// Check the actual teaching setups, not only that inverse playback cancels out.
for (const id of ["cross-top", "cross-middle", "cross-flipped"]) {
    const item = cases.find(item => item.id === id);
    const state = getPreparedCase(item).state;
    const targetId = id === "cross-middle" ? "1,-1,0" : "0,-1,1";
    const target = state.find(piece => piece.id === targetId);
    const crossEdges = state.filter(piece => Object.keys(piece.stickers).length === 2 &&
        Object.values(piece.stickers).includes(faces.D.color));
    assert.ok(crossEdges.filter(piece => piece.id !== targetId).every(piece =>
        Object.entries(piece.stickers).every(([face, color]) => faces[face].color === color)),
    `${id} must start with the other three cross edges solved`);
    if (id === "cross-top") {
        assert.equal(target.y, 1);
        assert.equal(target.z, 1);
        assert.equal(target.stickers.U, faces.D.color);
        assert.equal(target.stickers.F, faces.F.color);
    } else if (id === "cross-middle") {
        assert.equal(target.y, 0);
        assert.equal(target.z, 1);
        assert.equal(target.x, 1);
        assert.equal(target.stickers.F, faces.D.color);
        assert.equal(target.stickers.R, faces.R.color);
    } else {
        assert.equal(target.y, -1);
        assert.equal(target.z, 1);
        assert.equal(target.stickers.F, faces.D.color);
        assert.equal(target.stickers.D, faces.F.color);
    }
}
for (const item of cases) {
    if (unique[item.category]) {
        assert.equal(item.solutions.length, 3);
        assert.equal(new Set(item.solutions.map(option => option.moves)).size, 3);
    }
    item.solutions.forEach((solution, index) => {
        const state = cloneCubeState(getPreparedCase(item, index).state);
        if (unique[item.category] && index > 0) {
            assert.deepEqual(state, getPreparedCase(item, 0).state, `${item.id} alternatives must share a setup`);
        }
        if (item.category === "PLL") {
            for (const rotation of [null, "x", "x2", "x'", "z", "z'"]) {
                const rotated = cloneCubeState(state);
                if (rotation) applyMoveToStateCopy(rotated, rotation);
                const preview = getYellowFacePreviewState(rotated);
                for (let row = 0; row < 3; row++) {
                    for (let column = 0; column < 3; column++) {
                        assert.equal(colorAtFacelet(preview, "U", row, column), faces.U.color,
                            `${item.id}, option ${index + 1}: preview must show the yellow face`);
                    }
                }
            }
        }
        const solved = piece => Object.entries(piece.stickers).every(([face, color]) =>
            state.some(center => Object.keys(center.stickers).length === 1 && center.stickers[face] === color));
        if (item.category === "F2L") {
            const cross = state.filter(piece => Object.keys(piece.stickers).length === 2 &&
                Object.values(piece.stickers).includes(faces.D.color));
            assert.ok(cross.every(solved), `${item.id} must preserve the cross`);
            const unsolvedPairs = state.filter(piece =>
                !Object.values(piece.stickers).includes(faces.U.color) && !solved(piece));
            assert.ok(unsolvedPairs.length <= 2, `${item.id} must preserve the other three pairs`);
        }
        if (unique[item.category] && index === 0) {
            const lastSlot = item.category === "ZBLS";
            assert.ok(state.filter(p => p.y < 1 && !(lastSlot && p.x === 1 && p.z === 1))
                .every(solved), item.id);
            if (lastSlot) assert.ok(state.some(p => pairIds.includes(p.id) && !solved(p)), item.id);
            else assert.ok(yellowEdges(state).every(p => p.stickers.U === faces.U.color), item.id);
            const key = caseSignature(state, item.category);
            assert.ok(!unique[item.category].has(key), `Duplicate ${item.id}`);
            unique[item.category].add(key);
        }
        solution.moves.split(/\s+/).forEach(token => applyMoveToStateCopy(state, token));
        if (item.category === "ZBLS") {
            assert.ok(state.filter(p => p.y < 1).every(solved), item.id);
            assert.ok(yellowEdges(state).every(p => p.stickers.U === faces.U.color), item.id);
        } else assert.ok(state.every(solved), `${item.id}, option ${index + 1} must solve its setup`);
        checked++;
    });
}
assert.equal(unique.ZBLS.size, 302);
assert.equal(unique.ZBLL.size, 472);
console.log(`Passed: ${cases.length} examples/cases, ${checked} solutions, 302 unique ZBLS and 472 unique non-PLL ZBLL cases.`);
