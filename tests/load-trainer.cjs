const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const read = file => fs.readFileSync(path.join(__dirname, "..", file), "utf8");
const source = read("script.js");
// Stop before DOM event registration without adding test hooks to the app.
const end = source.lastIndexOf('    document.querySelectorAll(".case-tab").forEach(tab => {');
if (end < 0) throw new Error("Could not locate the event registration block.");

module.exports = function loadTrainer(storage = new Map()) {
    const context = vm.createContext({
        window: { localStorage: {
            getItem: key => storage.get(key) ?? null,
            setItem: (key, value) => storage.set(key, value)
        } },
        document: { getElementById: () => ({}), querySelector: () => ({}) },
        console
    });
    for (const file of ["algorithm-variants.js", "zb-algorithms.js"]) vm.runInContext(read(file), context);
    return vm.runInContext(source.slice(0, end) + `
        return {
            cases, faces, cloneCubeState, getPreparedCase, applyMoveToStateCopy,
            createSolvedCubeState, getYellowFacePreviewState, colorAtFacelet, inverseAlgorithm,
            getNextWhiteCornerInsertion, getNextMiddleInsertion, getPreferredSolutionIndex,
            rememberAlgorithmSelection, saveAlgorithmLearningState, getAlgorithmLearningKey,
            getCasePreviewState, getAlgorithmViewAlignment,
            switchUser(id) { accountProgressUserId = id; },
            solveStage(state, index) {
                cubies = state;
                return getBeginnerPlan(beginnerSteps[index])?.moves || "";
            }
        };
    })();`, context);
};
