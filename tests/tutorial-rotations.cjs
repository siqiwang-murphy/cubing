const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

// Exercise the actual planners without installing a browser or exporting test
// hooks from the application. Stop execution before DOM event registration.
const root = path.resolve(__dirname, "..");
const source = fs.readFileSync(path.join(root, "script.js"), "utf8");
const marker = '    document.querySelectorAll(".case-tab").forEach(tab => {';
assert.ok(source.includes(marker));
const context = vm.createContext({
    window: { localStorage: { getItem: () => null } },
    document: { getElementById: () => ({}), querySelector: () => ({}) },
    console
});
vm.runInContext(fs.readFileSync(path.join(root, "algorithm-variants.js"), "utf8"), context);
vm.runInContext(fs.readFileSync(path.join(root, "zb-algorithms.js"), "utf8"), context);
const eventRegistration = source.lastIndexOf(marker);
vm.runInContext(source.slice(0, eventRegistration) + `
    globalThis.planners = {
        createSolvedCubeState, applyMoveToStateCopy, inverseAlgorithm,
        getNextWhiteCornerInsertion, getNextMiddleInsertion, faces,
        solveStage(state, index) {
            cubies = state;
            return getBeginnerDemoAlgorithm(beginnerSteps[index]);
        }
    };
    return;
` + source.slice(eventRegistration), context);
const api = context.planners;
const apply = (state, sequence) => sequence.trim().split(/\s+/).filter(Boolean)
    .forEach(token => api.applyMoveToStateCopy(state, token));
const solved = (piece, state) => Object.entries(piece.stickers).every(([face, color]) =>
    state.some(center => Object.keys(center.stickers).length === 1 && center.stickers[face] === color));
const hasRotation = sequence => /\by(?:2|')?\b/.test(sequence);
const referenceFrame = state => state.filter(piece => Object.keys(piece.stickers).length === 1)
    .every(piece => solved(piece, api.createSolvedCubeState()));

// A visible front-left piece must use Lefty rather than rotate to front-right.
for (const [planner, id, keys] of [
    [api.getNextWhiteCornerInsertion, "-1,-1,1", ["D", "L", "F"]],
    [api.getNextMiddleInsertion, "-1,0,1", ["L", "F"]]
]) {
    const state = api.createSolvedCubeState();
    const piece = state.find(item => item.id === id);
    const colors = keys.map(key => piece.stickers[key]);
    keys.forEach((key, index) => { piece.stickers[key] = colors[(index + 1) % colors.length]; });
    const plan = planner(state);
    assert.ok(!hasRotation(plan.moves), "A visible front-left insertion must not regrip");
    apply(state, plan.moves);
    assert.ok(solved(piece, state));
}

// A rear slot still needs an explicit rotation to become a visible working slot.
{
    const state = api.createSolvedCubeState();
    apply(state, api.inverseAlgorithm("y R U R' U' y'").join(" "));
    const plan = api.getNextWhiteCornerInsertion(state);
    assert.ok(hasRotation(plan.moves), "Keep rotations needed for a rear slot");
    apply(state, plan.moves);
    assert.equal(api.getNextWhiteCornerInsertion(state), null);
}

// Deterministic scrambles cover repeated insertions, trapped pieces, preserved
// solved layers, and the hand-off to all the later tutorial stages.
let seed = 12345;
const random = () => { seed = (1664525 * seed + 1013904223) >>> 0; return seed / 2 ** 32; };
const bases = ["U", "D", "L", "R", "F", "B"];
const suffixes = ["", "'", "2"];
let insertions = 0;
for (let sample = 0; sample < 12; sample++) {
    const state = api.createSolvedCubeState();
    apply(state, Array.from({ length: 20 }, () =>
        bases[Math.floor(random() * bases.length)] + suffixes[Math.floor(random() * suffixes.length)]).join(" "));
    for (let stage = 0; stage < 8; stage++) {
        for (let attempt = 0; attempt < 5; attempt++) {
            const sequence = api.solveStage(state, stage);
            if (!sequence) break;
            if (stage === 2 || stage === 3) {
                const planner = stage === 2 ? api.getNextWhiteCornerInsertion : api.getNextMiddleInsertion;
                const plan = planner(state);
                assert.ok(plan.highlights.every(segment => segment.endIndex > segment.startIndex));
                const restoration = plan.highlights.filter(segment => /Restore the reference/.test(segment.message));
                assert.ok(restoration.length <= 1);
                apply(state, sequence);
                if (restoration.length) {
                    assert.equal(stage, 3, "Do not reset the grip between white corners and middle edges");
                    assert.equal(planner(state), null,
                        "Restore orientation only after the entire middle layer is solved");
                } else {
                    assert.ok(!/^y/.test(sequence.trim().split(/\s+/).at(-1)),
                        "Do not rotate back after individual insertions");
                }
                insertions++;
            } else {
                apply(state, sequence);
            }
            if (attempt === 4) assert.fail("Tutorial did not finish stage " + stage);
        }
        if (stage === 3) assert.ok(referenceFrame(state));
        if (stage >= 1) {
            const whiteEdges = state.filter(piece => Object.keys(piece.stickers).length === 2 &&
                Object.values(piece.stickers).includes(api.faces.D.color));
            assert.ok(whiteEdges.every(piece => solved(piece, state)), "Keep the white cross solved");
        }
        if (stage >= 3 && stage < 7) {
            assert.ok(state.filter(piece => piece.y <= 0).every(piece => solved(piece, state)),
                "Keep the first two layers solved");
        }
    }
    assert.ok(state.every(piece => solved(piece, state)), "The full tutorial must solve the cube");
}
console.log(`Passed: front-left/rear rotation regressions, ${insertions} insertions, 12 complete tutorial solves.`);
