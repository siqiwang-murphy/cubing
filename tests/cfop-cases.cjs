const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const source = fs.readFileSync(path.join(root, "script.js"), "utf8");
const marker = '    document.querySelectorAll(".case-tab").forEach(tab => {';
const end = source.lastIndexOf(marker);
assert.ok(end > 0);
const context = vm.createContext({
    window: { localStorage: { getItem: () => null } },
    document: { getElementById: () => ({}), querySelector: () => ({}) },
    console
});
vm.runInContext(fs.readFileSync(path.join(root, "algorithm-variants.js"), "utf8"), context);
vm.runInContext(source.slice(0, end) + `
    globalThis.api = { cases, faces, cloneCubeState, getPreparedCase, applyMoveToStateCopy,
        createSolvedCubeState, getYellowFacePreviewState, colorAtFacelet };
})();`, context);
const { cases, faces, cloneCubeState, getPreparedCase, applyMoveToStateCopy } = context.api;
const { createSolvedCubeState, getYellowFacePreviewState, colorAtFacelet } = context.api;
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
    item.solutions.forEach((solution, index) => {
        const state = cloneCubeState(getPreparedCase(item, index).state);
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
        solution.moves.split(/\s+/).forEach(token => applyMoveToStateCopy(state, token));
        assert.ok(state.every(solved), `${item.id}, option ${index + 1} must solve its setup`);
        checked++;
    });
}
console.log(`Passed: ${cases.length} CFOP examples/cases, ${checked} solutions, direct-cross teaching setups, 41 preserved F2L crosses and pairs.`);
