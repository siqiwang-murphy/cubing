const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const source = fs.readFileSync(path.join(root, "script.js"), "utf8");
const end = source.lastIndexOf('    document.querySelectorAll(".case-tab").forEach(tab => {');
assert.ok(end > 0);
const storage = new Map();
function start() {
    const context = vm.createContext({
        window: { localStorage: {
            getItem: key => storage.get(key) ?? null,
            setItem: (key, value) => storage.set(key, value)
        } },
        document: { getElementById: () => ({}), querySelector: () => ({}) },
        console
    });
    vm.runInContext(fs.readFileSync(path.join(root, "algorithm-variants.js"), "utf8"), context);
    vm.runInContext(fs.readFileSync(path.join(root, "zb-algorithms.js"), "utf8"), context);
    vm.runInContext(source.slice(0, end) + `
        globalThis.api = { cases, getPreferredSolutionIndex, rememberAlgorithmSelection,
            saveAlgorithmLearningState, getAlgorithmLearningKey, getCasePreviewState, getPreparedCase,
            switchUser(id) { accountProgressUserId = id; } };
    })();`, context);
    return context.api;
}

let api = start();
let item = api.cases.find(item => item.category === "PLL");
const prefer = () => api.getPreferredSolutionIndex(item);
const mark = (index, status) => api.saveAlgorithmLearningState(item, index, status);
const select = index => api.rememberAlgorithmSelection(item, index);
assert.equal(prefer(), 0, "Unlearned cases keep their original default");
mark(2, "known");
assert.equal(prefer(), 2, "A known alternative takes priority over option 1");
assert.equal(api.getCasePreviewState(item), api.getPreparedCase(item, 2).state,
    "Card preview must match the preferred solution");
mark(1, "known");
assert.equal(prefer(), 1, "The most recently marked known solution wins");
select(2);
assert.equal(prefer(), 2, "Selecting an older known solution makes it preferred");
select(0);
assert.equal(prefer(), 2, "Selecting an unknown solution does not displace a known one");

api = start();
item = api.cases.find(candidate => candidate.id === item.id);
assert.equal(prefer(), 2, "Known solution preference survives reloading");
mark(2, "not-seen");
assert.equal(prefer(), 1, "Removing Know it falls back to another known solution");
mark(1, "learning");
assert.equal(prefer(), 0, "With no known solution, use the original default");

mark(1, "known");
const knownSolution = item.solutions[1];
item.solutions.unshift({ moves: "R U R' U'", isCustom: true });
assert.equal(item.solutions[prefer()], knownSolution,
    "Adding a custom option does not shift the remembered built-in solution");
mark(0, "known");
select(2);
assert.equal(item.solutions[prefer()], knownSolution);
item.solutions.shift();
assert.equal(item.solutions[prefer()], knownSolution,
    "Deleting a custom option preserves the built-in preference");

mark(2, "known");
api.switchUser("account-a");
select(1);
assert.equal(prefer(), 1);
api.switchUser("account-b");
select(2);
assert.equal(prefer(), 2);
api.switchUser("account-a");
assert.equal(prefer(), 1, "Each account has its own selection history");
api.switchUser(null);
assert.equal(prefer(), 2, "Guest selections remain separate from account selections");

storage.delete("cube-club.algorithm-selection.v1:guest");
api = start();
item = api.cases.find(candidate => candidate.id === item.id);
assert.equal(prefer(), 1, "Existing known statuses work without selection history");
for (const category of ["ZBLS", "ZBLL"]) {
    item = api.cases.find(candidate => candidate.category === category);
    const alternative = item.solutions[1];
    mark(1, "known");
    mark(2, "known");
    select(1);
    item.solutions.unshift({ moves: alternative.moves, isCustom: true });
    assert.equal(api.getAlgorithmLearningKey(item, 0), `${item.id}:1:${alternative.moves}`);
    assert.equal(item.solutions[prefer()], alternative, "A matching custom solution must not inherit a built-in status");
    item.solutions.shift();
    assert.equal(prefer(), 1);
}
console.log("Passed: known solution defaults, selection recency, reloads, previews, status changes, custom option shifts, and account isolation.");
