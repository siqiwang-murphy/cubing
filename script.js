(() => {
    if (!window.CUBE_ALGORITHM_VARIANTS) {
        throw new Error("Algorithm alternatives did not load. Check algorithm-variants.js.");
    }

    const faces = {
        U: { color: "#f3d54b" },
        D: { color: "#f0eee3" },
        R: { color: "#ed8a43" },
        L: { color: "#e34f42" },
        F: { color: "#49b878" },
        B: { color: "#4b83df" }
    };
    const colorLabels = {
        "#f3d54b": "yellow",
        "#f0eee3": "white",
        "#e34f42": "red",
        "#ed8a43": "orange",
        "#49b878": "green",
        "#4b83df": "blue"
    };
    const normals = {
        U: [0, 1, 0], D: [0, -1, 0],
        R: [1, 0, 0], L: [-1, 0, 0],
        F: [0, 0, 1], B: [0, 0, -1]
    };
    const moveDefinitions = {
        U: { axis: "y", sign: 1, layers: [1], face: "U", label: "Up face" },
        D: { axis: "y", sign: -1, layers: [-1], face: "D", label: "Down face" },
        R: { axis: "x", sign: 1, layers: [1], face: "R", label: "Right face" },
        L: { axis: "x", sign: -1, layers: [-1], face: "L", label: "Left face" },
        F: { axis: "z", sign: 1, layers: [1], face: "F", label: "Front face" },
        B: { axis: "z", sign: -1, layers: [-1], face: "B", label: "Back face" },
        u: { axis: "y", sign: 1, layers: [0, 1], label: "Up wide turn", movesCenters: true },
        d: { axis: "y", sign: -1, layers: [-1, 0], label: "Down wide turn", movesCenters: true },
        r: { axis: "x", sign: 1, layers: [0, 1], label: "Right wide turn", movesCenters: true },
        l: { axis: "x", sign: -1, layers: [-1, 0], label: "Left wide turn", movesCenters: true },
        f: { axis: "z", sign: 1, layers: [0, 1], label: "Front wide turn", movesCenters: true },
        b: { axis: "z", sign: -1, layers: [-1, 0], label: "Back wide turn", movesCenters: true },
        M: { axis: "x", sign: -1, layers: [0], label: "Middle slice (like L)", movesCenters: true },
        E: { axis: "y", sign: -1, layers: [0], label: "Equator slice (like D)", movesCenters: true },
        S: { axis: "z", sign: 1, layers: [0], label: "Standing slice (like F)", movesCenters: true },
        x: { axis: "x", sign: 1, layers: [-1, 0, 1], label: "Whole cube rotation (like R)" },
        y: { axis: "y", sign: 1, layers: [-1, 0, 1], label: "Whole cube rotation (like U)" },
        z: { axis: "z", sign: 1, layers: [-1, 0, 1], label: "Whole cube rotation (like F)" }
    };
    function normalizeAlgorithm(sequence) {
        const tokens = sequence
            .replace(/[’′]/g, "'")
            .replace(/[()]/g, " ")
            .trim()
            .split(/\s+/)
            .filter(Boolean)
            .map(token => {
                const wideTurn = token.match(/^([URFDLB])w(2'?|')?$/i);
                if (wideTurn) token = `${wideTurn[1].toLowerCase()}${wideTurn[2] || ""}`;
                const threeQuarterTurn = token.match(/^([URFDLBurfdlbMESmesxyzIi])3$/);
                if (threeQuarterTurn) token = `${threeQuarterTurn[1]}'`;
                const alias = token.match(/^([IiEeMmSs])(2'?|'|²)?$/);
                if (alias) {
                    const base = alias[1].toLowerCase() === "i"
                        ? "l"
                        : alias[1].toUpperCase();
                    token = `${base}${alias[2] || ""}`;
                }
                return token;
            });
        return {
            moves: tokens.join(" "),
            invalidTokens: tokens.filter(token => !/^[URFDLBurfdlbMESxyz](?:2'?|')?$/.test(token))
        };
    }

    function getCaseSolutions(caseId) {
        const jPermSolutions = window.CUBE_ALGORITHM_VARIANTS[caseId];
        if (!Array.isArray(jPermSolutions) || jPermSolutions.length === 0) {
            throw new Error(`No J Perm algorithms were loaded for ${caseId}.`);
        }
        const solutions = [];
        const legacyMovesSeen = new Set();
        for (const solution of jPermSolutions) {
            const parsed = normalizeAlgorithm(solution.moves);
            if (parsed.invalidTokens.length > 0) {
                throw new Error(`Unsupported J Perm move notation for ${caseId}: ${parsed.invalidTokens.join(", ")}.`);
            }
            if (!parsed.moves) continue;
            // Keep J Perm's rotations and alternative order in the displayed solution.
            const legacyMoves = caseId === "pll-ja"
                ? `${parsed.moves}${solutions.length === 0 ? " x'" : ""}`
                : caseId.startsWith("pll-") ? removeCubeRotations(parsed.moves) : parsed.moves;
            legacyMovesSeen.add(legacyMoves);
            const legacyIndex = Array.from(legacyMovesSeen).indexOf(legacyMoves);
            solutions.push({
                ...solution,
                moves: parsed.moves,
                legacyLearningKey: solution.legacyLearningKey || `${caseId}:${legacyIndex}:${legacyMoves}`
            });
        }
        if (solutions.length === 0) {
            throw new Error(`No usable J Perm algorithms were found for ${caseId}.`);
        }
        return solutions;
    }

    const ollCaseIds = Object.keys(window.CUBE_ALGORITHM_VARIANTS)
        .filter(caseId => caseId.startsWith("oll-"))
        .sort((left, right) => Number(left.slice(4)) - Number(right.slice(4)));
    const pllCaseNames = ["Aa", "Ab", "E", "F", "Ga", "Gb", "Gc", "Gd", "H", "Ja", "Jb", "Na", "Nb", "Ra", "Rb", "T", "Ua", "Ub", "V", "Y", "Z"];
    if (ollCaseIds.length !== 57) {
        throw new Error(`Expected 57 J Perm OLL cases, found ${ollCaseIds.length}.`);
    }

    // Case numbering and moves from https://www.cuberesolver.com/en/f2l.
    const f2lAlgorithms = [
        "U R U' R'", "y' U' R' U R", "y' R' U' R", "R U R'",
        "U' R U' R' U y' R' U' R", "U' R U R' U R U R'",
        "U' R U2 R' U y' R' U' R", "R' U2 R2 U R2 U R",
        "y' U R' U R U' R' U' R", "U' R U' R' U R U R'",
        "U' R U R' U2 R U' R'", "y' U R' U' R U2 R' U R",
        "U' R U2 R' U2 R U' R'", "y' U R' U2 R U2 R' U R",
        "U R U2 R' U R U' R'", "y' U' R' U2 R U' R' U R",
        "U2 R U R' U R U' R'", "y' U2 R' U' R U' R' U R",
        "y' R' U R U2 y R U R'", "R U' R' U2 y' R' U' R",
        "R U2 R' U' R U R'", "y' R' U2 R U R' U' R",
        "U R U' R' U' R U' R' U R U' R'", "y' U' R' U R U R' U R U' R' U R",
        "U' F' R U R' U' R' F R", "U R U' R' U' F' U F",
        "R U' R' U R U' R'", "y' R' U R U' R' U R",
        "y' R' U' R U R' U' R", "R U R' U' R U R'",
        "U' R' F R F' R U' R'", "U R U' R' U R U' R' U R U' R'",
        "U' R U' R' U2 R U' R'", "U R U R' U2 R U R'",
        "U' R U R' d R' U' R", "U F' U' F U' R U R'",
        "R U' R' d R' U2 R U2 R' U R", "R U' R' U' R U R' U2 R U' R'",
        "R U' R' U R U2 R' U R U' R'", "F' U F U2 R U R' U R U' R'",
        "R U R' U' R U' R' U2 y' R' U' R"
    ];
    const cases = [
        // Isolated teaching setups, prepared by reversing each example solution.
        // The flipped-edge sequence follows CubeSkills' bottom-cross example.
        ...[
            { id: "top", name: "White facing up", moves: "F2",
                description: "Keep the white center on the bottom. The white-green edge is at the top-front with white facing up and green facing the green center. F2 inserts it directly into the bottom-front slot.",
                recognition: "Find white on top and green on the front of the top-front edge. The other three cross edges are already solved." },
            { id: "middle", name: "An edge in the middle", moves: "R'",
                description: "Keep white on the bottom and green in front. The white-orange edge is in the middle layer. Follow it during R': the white sticker turns down and orange matches the right center.",
                recognition: "Find the white-orange edge in the middle layer. Watch the right face turn it into the bottom-right slot." },
            { id: "flipped", name: "Fix a flipped edge", moves: "F' D R' D'",
                description: "The bottom-front white-green edge is flipped. With green in front and white on the bottom, F' D R' D' flips it into place and restores the other three cross edges.",
                recognition: "The white-green edge is in its correct bottom-front position, but its white sticker faces front instead of down." },
            { id: "plan", name: "Plan a complete cross", moves: "B2 R F2 U' L2",
                description: "This is a fixed practice setup. Follow the four white edges through B2 R F2 U' L2. Pause before each move to predict where the next white edge will go. The goal is the white cross with matching side colors; solving corners is not required.",
                recognition: "Track all four white edges. Play slowly, then reload and try predicting the full sequence before starting." }
        ].map((example, index) => ({
            ...example, id: `cross-${example.id}`, category: "CROSS",
            kicker: `Direct cross · example ${index + 1}`,
            solutions: [{ moves: example.moves }]
        })),
        ...f2lAlgorithms.map((moves, index) => ({
            id: `f2l-${index + 1}`, category: "F2L", name: `F2L ${index + 1}`,
            kicker: `Pair and insert · case ${index + 1}`,
            description: "Solve a corner and its matching edge together while preserving the cross and the other solved pairs.",
            recognition: "Find the white corner and its matching edge. Compare their positions and sticker colors with the 3D preview.",
            solutions: [{ moves, source: "Cube Resolver", sourceUrl: "https://www.cuberesolver.com/en/f2l" }]
        })),
        ...ollCaseIds.map((id, index) => ({
            id,
            category: "OLL",
            name: `OLL ${index + 1}`,
            kicker: `Orientation · case ${index + 1}`,
            description: "Orient the last layer while keeping the lower two layers solved. Start with yellow on top and follow the displayed cube rotations.",
            recognition: "Match the yellow-sticker pattern on the cube and keep yellow on top as you start the algorithm.",
            solutions: getCaseSolutions(id)
        })),
        ...pllCaseNames.map(name => ({
            id: `pll-${name.toLowerCase()}`,
            category: "PLL",
            name: `${name} Perm`,
            kicker: `Permutation · ${name}`,
            description: "Permute the last-layer pieces while keeping the first two layers solved. Start with yellow on top and follow the displayed cube rotations.",
            recognition: "The preview shows the top-layer permutation with the last layer oriented.",
            solutions: getCaseSolutions(`pll-${name.toLowerCase()}`)
        }))
    ];
    const cubeRoot = document.getElementById("cube-root");
    const cubeStage = document.querySelector(".cube-stage");
    const cubeOrbit = document.querySelector(".cube-orbit");
    const cubeStatus = document.getElementById("cube-status");
    const moveQueue = [];
    let busy = false;
    let playbackGeneration = 0;
    let activeCategory = "CROSS";
    let selectedCase = null;
    let selectedAlgorithmIndex = 0;
    let activeAlgorithmSequence = "";
    let tutorialMoveTokens = [];
    let tutorialMoveIndex = 0;
    let tutorialHighlightSegments = [];
    let activeTutorialHighlight = null;
    let pendingCase = null;
    let pendingAlgorithmIndex = 0;
    let cubies = [];
    let casePermutationArrows = [];
    const casePreviewStates = new Map();
    const algorithmLearningStorageKey = "cube-club.algorithm-learning-status.v1";
    const beginnerSteps = [
        {
            id: "daisy",
            title: "Make the white daisy",
            shortTitle: "Daisy",
            description: "Put the four white edge stickers around the yellow center. Their side colors do not need to match the side centers yet; that is the next step.",
            tip: "A white sticker already facing up is a petal. Bring the other white stickers up too, even if the edge colors look out of line with the centers.",
            reference: {
                note: "The daisy is an optional warm-up; J Perm begins by building a white cross with its edge colors matched to the side centers.",
                url: "https://jperm.net/3x3",
                label: "J Perm: beginner method"
            }
        },
        {
            id: "white-cross",
            title: "Turn the daisy into a white cross",
            shortTitle: "White cross",
            description: "For each petal, turn the top until its side color matches the center on that side. Turn that matching face twice to send the white edge down beside the white center.",
            tip: "Keep the white center on the bottom. Match all four side colors with their centers; the white cross is only finished when both sides match. For the next step, Righty (R U R' U') and Lefty (L' U' L U) are corner-insertion algorithms, not cross moves.",
            reference: {
                note: "J Perm emphasizes matching both colors on each white edge and explains how to handle flipped or misplaced white edges. The displayed example moves depend on the setup.",
                moves: "F U' R U",
                url: "https://jperm.net/3x3",
                label: "J Perm: white cross"
            }
        },
        {
            id: "white-corners",
            title: "Solve the white corners",
            shortTitle: "White corners",
            description: "Insert the four white corners one at a time. A corner can be above its slot or in the bottom layer, and its white sticker can face up, down, or toward any side.",
            tip: "Keep white on the bottom. Match both non-white colors to the two side centers beside the corner's slot. Rotate the whole cube so that slot is at the front, then place the corner above it: use Righty (R U R' U') for front-right or Lefty (L' U' L U) for front-left. If the white sticker faces up, repeat the chosen insert three times.",
            reference: {
                note: "J Perm demonstrates right- and left-handed 4-move sequences for inserting first-layer corners. The orientation cards above show those Righty and Lefty algorithms.",
                url: "https://jperm.net/3x3",
                label: "J Perm: first layer"
            }
        },
        {
            id: "middle-layer",
            title: "Solve the middle layer",
            shortTitle: "Middle layer",
            description: "Keep white on the bottom. Find a top-layer edge with neither white nor yellow and match its front sticker to the front center. The other sticker identifies its slot; an edge is solved only when both colors match their centers.",
            tip: "Match the front sticker of a top-layer edge to the front center. If the other color belongs on the right, use U R U' R' U' F' U F. If it belongs on the left, use U' L' U L U F U' F'. These standard sequences keep the working faces visible from the front.",
            reference: {
                note: "Cube.Academy says to match a top-layer edge to its center, then use the other color to choose its correct slot. The two standard front-facing insertion sequences are shown here.",
                moves: "Right: U R U' R' U' F' U F · Left: U' L' U L U F U' F'",
                url: "https://www.cube.academy/how-to-solve-a-rubiks-cube",
                label: "Cube.Academy: second layer"
            }
        },
        {
            id: "yellow-cross",
            title: "Make the yellow cross",
            shortTitle: "Yellow cross",
            description: "With yellow on top, use this pattern to change the yellow edge stickers. You may need to do it more than once, turning the top to line up the pattern between tries.",
            tip: "For a line, hold it horizontally. For an L, hold its yellow edges at the back and left. A dot usually needs multiple tries.",
            reference: {
                note: "J Perm's top-cross step uses the edge pattern to set up the sequence; repeat it as needed until all four top edges face up.",
                moves: "F R U R' U' F'",
                url: "https://jperm.net/3x3",
                label: "J Perm: top cross"
            }
        },
        {
            id: "yellow-edges",
            title: "Match the yellow cross edges",
            shortTitle: "Yellow edges",
            description: "With the yellow cross made, line up each yellow edge's side sticker with its matching center. The cube path is calculated for the current cube state.",
            tip: "The yellow stickers stay on top; now match the four side colors to the centers before working on the corners.",
            reference: {
                note: "J Perm's next step matches the side colors of the top cross with their centers before solving the corners.",
                moves: "R U R' U R U2 R' U",
                url: "https://jperm.net/3x3",
                label: "J Perm: match cross colors"
            }
        },
        {
            id: "place-corners",
            title: "Put the yellow corners in place",
            shortTitle: "Place corners",
            description: "Move each yellow corner into the slot with the same three colors. In this step, the yellow sticker does not need to face up yet.",
            tip: "If one corner is already in its correct slot, hold it at the front-left-top and cycle the others. If none are correct, do the cycle once to create a correctly placed corner.",
            reference: {
                note: "J Perm places each top-layer corner by checking that all three of its colors match the surrounding centers.",
                moves: "U R U' L' U R' U' L (hold the correct corner front-left)",
                url: "https://jperm.net/3x3",
                label: "J Perm: match corners"
            }
        },
        {
            id: "yellow-corner-orientation",
            title: "Orient the yellow corners to finish",
            shortTitle: "Orient corners",
            description: "Turn the cube over so white is on top and yellow is on the bottom. Bring an unsolved yellow corner to the bottom-front-right position.",
            tip: "Repeat Righty (R U R' U') until that corner's yellow sticker faces down. Turn only the bottom layer to bring the next unsolved corner to the bottom-front-right, then repeat. Finish each Righty before turning the bottom layer.",
            reference: {
                note: "Cube.Academy teaches this final step with white on top, yellow on the bottom, repeated Righty algorithms, and bottom-layer turns between corners.",
                moves: "Righty: R U R' U' · Turn bottom to the next corner",
                url: "https://www.cube.academy/how-to-solve-a-rubiks-cube",
                label: "Cube.Academy: finish cube"
            }
        }
    ];
    const algorithmLearningStates = [
        { id: "not-seen", label: "Not started", className: "not-seen" },
        { id: "learning", label: "Learning", className: "learning" },
        { id: "known", label: "Know it", className: "known" }
    ];
    let algorithmLearningStatuses = {};
    let algorithmLearningStorageMessage = "";
    try {
        const savedStatuses = window.localStorage.getItem(algorithmLearningStorageKey);
        if (savedStatuses) {
            const parsedStatuses = JSON.parse(savedStatuses);
            if (!parsedStatuses || typeof parsedStatuses !== "object" || Array.isArray(parsedStatuses)) {
                throw new Error("Saved algorithm statuses are not a valid object.");
            }
            algorithmLearningStatuses = parsedStatuses;
        }
    } catch (error) {
        console.error("Could not load saved algorithm learning statuses.", error);
        algorithmLearningStorageMessage = "Saved statuses could not be loaded; changes may not persist.";
    }
    let guestAlgorithmLearningStatuses = { ...algorithmLearningStatuses };
    let guestCustomAlgorithms = {};
    let accountProgressUserId = null;
    let accountProgressNeedsGuestMerge = false;
    let accountProgressReady = false;
    let syncingAccountUserId = null;
    let accountProgressSyncId = 0;
    let accountProgressSaveQueue = Promise.resolve();
    let accountProgressSaveVersion = 0;
    let accountProgressMessage = "";
    let pendingAccountStatusChanges = {};
    let pendingAccountCustomChanges = {};
    const algorithmSelectionHistories = new Map();
    const defaultViewRotation = { x: -24, y: -34 };
    const viewRotation = { ...defaultViewRotation };
    let viewAlignment = { x: 0, y: 0, z: 0 };
    let isPlayingAlgorithm = false;
    let isPlayingBeginnerStage = false;
    let isPlayingTutorialPlayback = false;
    let preserveCompletedTutorialMoves = false;
    let cornerLoopTimer = null;
    const cornerMiniStates = { right: [], left: [] };
    let activeBeginnerStep = 0;
    let tutorialMode = false;
    let beginnerDaisyScramble = createBeginnerScramble();
    let daisySearchTables = null;
    const unit = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--unit"));

    function createSolvedCubeState() {
        const state = [];
        for (let x = -1; x <= 1; x++) {
            for (let y = -1; y <= 1; y++) {
                for (let z = -1; z <= 1; z++) {
                    const stickers = {};
                    for (const [face, normal] of Object.entries(normals)) {
                        if (x * normal[0] + y * normal[1] + z * normal[2] === 1) stickers[face] = faces[face].color;
                    }
                    state.push({ id: `${x},${y},${z}`, x, y, z, stickers });
                }
            }
        }
        return state;
    }

    function makeCube() {
        cubies = createSolvedCubeState();
        for (const cubie of cubies) {
            const element = document.createElement("div");
            element.className = "cubie";
            cubie.element = element;
            cubeRoot.appendChild(element);
            drawCubie(cubie);
        }
    }

    function drawCubie(cubie) {
        const spacing = unit();
        cubie.element.style.transform = `translate(-50%, -50%) translate3d(${cubie.x * spacing}px, ${-cubie.y * spacing}px, ${cubie.z * spacing}px)`;
        cubie.element.replaceChildren();
        for (const [face, color] of Object.entries(cubie.stickers)) {
            const sticker = document.createElement("i");
            sticker.className = `sticker sticker-${face}`;
            if (activeTutorialHighlight && activeTutorialHighlight.edgeId === cubie.id && activeTutorialHighlight.color === color) {
                sticker.classList.add("tutorial-highlight-edge");
            }
            if (activeTutorialHighlight && activeTutorialHighlight.centerId === cubie.id) {
                sticker.classList.add("tutorial-highlight-center");
            }
            if ((activeTutorialHighlight?.cornerId === cubie.id || activeTutorialHighlight?.pieceId === cubie.id) && activeTutorialHighlight.colors.includes(color)) {
                sticker.classList.add("tutorial-highlight-edge");
            }
            if (activeTutorialHighlight?.centerIds?.includes(cubie.id)) {
                sticker.classList.add("tutorial-highlight-center");
            }
            sticker.style.backgroundColor = !tutorialMode && selectedCase?.category === "CROSS"
                ? getCrossPieceColor(color, cubie) : color;
            sticker.setAttribute("aria-hidden", "true");
            cubie.element.appendChild(sticker);
        }
    }

    function cloneCubeState(state) {
        return state.map(cubie => ({
            id: cubie.id,
            x: cubie.x,
            y: cubie.y,
            z: cubie.z,
            stickers: { ...cubie.stickers }
        }));
    }

    function positionForFacelet(face, row, column) {
        if (face === "U") return { x: column - 1, y: 1, z: row - 1 };
        if (face === "D") return { x: column - 1, y: -1, z: 1 - row };
        if (face === "F") return { x: column - 1, y: 1 - row, z: 1 };
        if (face === "B") return { x: 1 - column, y: 1 - row, z: -1 };
        if (face === "R") return { x: 1, y: 1 - row, z: 1 - column };
        return { x: -1, y: 1 - row, z: column - 1 };
    }

    function colorAtFacelet(state, face, row, column) {
        const position = positionForFacelet(face, row, column);
        const cubie = state.find(item => item.x === position.x && item.y === position.y && item.z === position.z);
        return cubie && cubie.stickers[face] ? cubie.stickers[face] : "#303632";
    }

    function createCasePatternGrid(caseItem, state) {
        if (caseItem.category === "CROSS") return createCrossPreview(state);
        if (caseItem.category === "F2L") return createF2lPreview(state);
        const isPll = caseItem.category === "PLL";
        if (isPll) state = getYellowFacePreviewState(state);
        const grid = document.createElement("div");
        grid.className = "case-pattern-grid";
        for (let row = 0; row < 5; row++) {
            for (let column = 0; column < 5; column++) {
                let face;
                let faceRow;
                let faceColumn;
                if (row >= 1 && row <= 3 && column >= 1 && column <= 3) {
                    face = "U";
                    faceRow = row - 1;
                    faceColumn = column - 1;
                } else if (row === 0 && column >= 1 && column <= 3) {
                    face = "B";
                    faceRow = 0;
                    faceColumn = 3 - column;
                } else if (row === 4 && column >= 1 && column <= 3) {
                    face = "F";
                    faceRow = 0;
                    faceColumn = column - 1;
                } else if (column === 0 && row >= 1 && row <= 3) {
                    face = "L";
                    faceRow = 0;
                    faceColumn = row - 1;
                } else if (column === 4 && row >= 1 && row <= 3) {
                    face = "R";
                    faceRow = 0;
                    faceColumn = 3 - row;
                }

                const cell = document.createElement("i");
                if (!face) {
                    cell.className = "case-pattern-blank";
                } else {
                    const isTopFace = face === "U";
                    const color = colorAtFacelet(state, face, faceRow, faceColumn);
                    cell.className = `case-pattern-sticker${isTopFace ? " top-sticker" : " side-sticker"}`;
                    cell.style.backgroundColor = !isPll && color !== faces.U.color ? "#3d423e" : color;
                    cell.setAttribute("aria-hidden", "true");
                }
                grid.appendChild(cell);
            }
        }
        return grid;
    }

    function getCrossPieceColor(color, cubie) {
        const colors = Object.values(cubie?.stickers || {});
        const isCenter = colors.length === 1;
        const isWhiteEdge = colors.length === 2 && colors.includes(faces.D.color);
        return isCenter || isWhiteEdge ? color : "#202220";
    }

    function createCrossPreview(state) {
        const grid = document.createElement("div");
        grid.className = "case-pattern-grid";
        for (let row = 0; row < 5; row++) {
            for (let column = 0; column < 5; column++) {
                let face, faceRow, faceColumn;
                if (row >= 1 && row <= 3 && column >= 1 && column <= 3) {
                    face = "D"; faceRow = row - 1; faceColumn = column - 1;
                } else if (row === 0 && column >= 1 && column <= 3) {
                    face = "F"; faceRow = 2; faceColumn = column - 1;
                } else if (row === 4 && column >= 1 && column <= 3) {
                    face = "B"; faceRow = 2; faceColumn = 3 - column;
                } else if (column === 0 && row >= 1 && row <= 3) {
                    face = "L"; faceRow = 2; faceColumn = 3 - row;
                } else if (column === 4 && row >= 1 && row <= 3) {
                    face = "R"; faceRow = 2; faceColumn = row - 1;
                }
                const cell = document.createElement("i");
                cell.className = face ? "case-pattern-sticker" : "case-pattern-blank";
                if (face) {
                    const color = colorAtFacelet(state, face, faceRow, faceColumn);
                    const position = positionForFacelet(face, faceRow, faceColumn);
                    const cubie = state.find(item => item.x === position.x && item.y === position.y && item.z === position.z);
                    cell.style.backgroundColor = getCrossPieceColor(color, cubie);
                }
                grid.appendChild(cell);
            }
        }
        return grid;
    }

    function createF2lPreview(state) {
        const ns = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(ns, "svg");
        svg.setAttribute("viewBox", "0 0 120 126");
        svg.classList.add("f2l-cube-preview");
        const planes = {
            U: [[60, 5], [17, 9], [-17, 9]],
            F: [[9, 32], [17, 9], [0, 20]],
            R: [[60, 59], [17, -9], [0, 20]]
        };
        for (const [face, [origin, across, down]] of Object.entries(planes)) {
            for (let row = 0; row < 3; row++) {
                for (let column = 0; column < 3; column++) {
                    const polygon = document.createElementNS(ns, "polygon");
                    polygon.setAttribute("points", [[0, 0], [1, 0], [1, 1], [0, 1]].map(([x, y]) =>
                        `${origin[0] + (column + x) * across[0] + (row + y) * down[0]},${origin[1] + (column + x) * across[1] + (row + y) * down[1]}`).join(" "));
                    polygon.setAttribute("fill", colorAtFacelet(state, face, row, column));
                    polygon.setAttribute("stroke", "#111313");
                    polygon.setAttribute("stroke-width", "2");
                    polygon.setAttribute("stroke-linejoin", "round");
                    svg.appendChild(polygon);
                }
            }
        }
        return svg;
    }

    function getCasePreviewState(caseItem, solutionIndex = getPreferredSolutionIndex(caseItem)) {
        return getPreparedCase(caseItem, solutionIndex).state;
    }

    function getAlgorithmLearningKey(caseItem, solutionIndex) {
        const solution = caseItem.solutions[solutionIndex];
        const sourceSolutions = caseItem.solutions.filter(item => !item.isCustom);
        // Keep saved progress keys stable when a custom solution moves to the front.
        const progressIndex = solution.isCustom
            ? (window.CUBE_ALGORITHM_LEGACY_CUSTOM_INDICES?.[caseItem.id] ?? sourceSolutions.length)
            : sourceSolutions.indexOf(solution);
        return solution.learningKey || `${caseItem.id}:${progressIndex}:${solution.moves}`;
    }

    function getAlgorithmLearningState(caseItem, solutionIndex) {
        const statusId = algorithmLearningStatuses[getAlgorithmLearningKey(caseItem, solutionIndex)]
            ?? algorithmLearningStatuses[caseItem.solutions[solutionIndex].legacyLearningKey];
        return algorithmLearningStates.find(state => state.id === statusId) || algorithmLearningStates[0];
    }

    function getAlgorithmSelectionHistory() {
        const storageKey = `cube-club.algorithm-selection.v1:${accountProgressUserId || "guest"}`;
        if (!algorithmSelectionHistories.has(storageKey)) {
            let history = [];
            try {
                const saved = JSON.parse(window.localStorage.getItem(storageKey) || "[]");
                if (Array.isArray(saved)) history = saved.filter(key => typeof key === "string");
            } catch (error) {
                console.error("Could not load recent algorithm selections.", error);
            }
            algorithmSelectionHistories.set(storageKey, history);
        }
        return { storageKey, history: algorithmSelectionHistories.get(storageKey) };
    }

    function rememberAlgorithmSelection(caseItem, solutionIndex) {
        const key = getAlgorithmLearningKey(caseItem, solutionIndex);
        const { storageKey, history } = getAlgorithmSelectionHistory();
        const nextHistory = [key, ...history.filter(item => item !== key)].slice(0, 1000);
        algorithmSelectionHistories.set(storageKey, nextHistory);
        try {
            window.localStorage.setItem(storageKey, JSON.stringify(nextHistory));
        } catch (error) {
            console.error("Could not save recent algorithm selections.", error);
            algorithmLearningStorageMessage = "Could not save your preferred solution in this browser.";
            renderAccountProgressMessage();
        }
    }

    function getPreferredSolutionIndex(caseItem) {
        const knownIndices = caseItem.solutions.flatMap((_, index) =>
            getAlgorithmLearningState(caseItem, index).id === "known" ? [index] : []);
        if (!knownIndices.length) return 0;
        const { history } = getAlgorithmSelectionHistory();
        for (const key of history) {
            const index = knownIndices.find(index => getAlgorithmLearningKey(caseItem, index) === key);
            if (index !== undefined) return index;
        }
        return knownIndices[0];
    }

    function getCustomAlgorithms() {
        return Object.fromEntries(cases
            .filter(caseItem => caseItem.solutions.some(solution => solution.isCustom))
            .map(caseItem => [
                caseItem.id,
                caseItem.solutions.find(solution => solution.isCustom).moves
            ]));
    }

    function applyCustomAlgorithms(customAlgorithms) {
        cases.forEach(caseItem => {
            caseItem.solutions = caseItem.solutions.filter(solution => !solution.isCustom);
            const moves = customAlgorithms[caseItem.id];
            if (moves === undefined) return;
            if (typeof moves !== "string") {
                throw new Error(`Saved custom algorithm for ${caseItem.id} is not valid.`);
            }
            const parsed = normalizeAlgorithm(moves);
            if (!parsed.moves || parsed.invalidTokens.length > 0) {
                throw new Error(`Saved custom algorithm for ${caseItem.id} contains unsupported moves.`);
            }
            caseItem.solutions.unshift({ moves: parsed.moves, isCustom: true });
        });
    }

    function validateLearningStatuses(statuses) {
        if (!statuses || typeof statuses !== "object" || Array.isArray(statuses)) {
            throw new Error("Saved account learning statuses are not a valid object.");
        }
        for (const [key, status] of Object.entries(statuses)) {
            if (typeof key !== "string" || !algorithmLearningStates.some(state => state.id === status)) {
                throw new Error("Saved account learning statuses contain an invalid value.");
            }
        }
        return statuses;
    }

    function validateCustomAlgorithms(customAlgorithms) {
        if (!customAlgorithms || typeof customAlgorithms !== "object" || Array.isArray(customAlgorithms)) {
            throw new Error("Saved account custom algorithms are not a valid object.");
        }
        const validCaseIds = new Set(cases.map(caseItem => caseItem.id));
        for (const [caseId, moves] of Object.entries(customAlgorithms)) {
            if (!validCaseIds.has(caseId) || typeof moves !== "string") {
                throw new Error("Saved account custom algorithms contain an invalid case or value.");
            }
            const parsed = normalizeAlgorithm(moves);
            if (!parsed.moves || parsed.invalidTokens.length > 0) {
                throw new Error(`Saved custom algorithm for ${caseId} contains unsupported moves.`);
            }
        }
        return customAlgorithms;
    }

    function renderAccountProgressMessage() {
        const statusMessage = document.getElementById("algorithm-status-message");
        statusMessage.textContent = accountProgressMessage || algorithmLearningStorageMessage;
        document.getElementById("case-progress-message").textContent = statusMessage.textContent;
    }

    function saveAccountProgress() {
        const account = window.CUBE_CLUB_ACCOUNT;
        const userId = accountProgressUserId;
        if (!userId || !account) return;
        if (!accountProgressReady) {
            if (!syncingAccountUserId) {
                syncAccountProgress(userId);
                return;
            }
            accountProgressMessage = "Waiting for your account progress to finish loading.";
            renderAccountProgressMessage();
            return;
        }

        const version = ++accountProgressSaveVersion;
        const progress = {
            learningStatuses: { ...algorithmLearningStatuses },
            customAlgorithms: getCustomAlgorithms()
        };
        accountProgressMessage = "Saving progress to your account…";
        renderAccountProgressMessage();
        const saveTask = accountProgressSaveQueue.then(() => account.saveProgress(userId, progress));
        accountProgressSaveQueue = saveTask.catch(error => {
            if (accountProgressUserId !== userId || accountProgressSaveVersion !== version) return;
            console.error("Could not save account progress.", error);
            accountProgressMessage = `Could not save to your account: ${error && error.message ? error.message : "Please try again."}`;
            renderAccountProgressMessage();
        });
        saveTask.then(() => {
            if (accountProgressUserId !== userId || accountProgressSaveVersion !== version) return;
            accountProgressMessage = "Progress saved to your account.";
            renderAccountProgressMessage();
        }, () => {});
    }

    async function syncAccountProgress(userId) {
        const account = window.CUBE_CLUB_ACCOUNT;
        if (!account || !userId || accountProgressReady && accountProgressUserId === userId ||
            syncingAccountUserId === userId) return;

        const firstAccount = accountProgressUserId === null;
        if (firstAccount) accountProgressNeedsGuestMerge = true;
        if (!firstAccount && accountProgressUserId !== userId) {
            accountProgressNeedsGuestMerge = false;
            algorithmLearningStatuses = {};
            applyCustomAlgorithms({});
            pendingAccountStatusChanges = {};
            pendingAccountCustomChanges = {};
            renderCaseGrid();
        }
        accountProgressUserId = userId;
        accountProgressReady = false;
        syncingAccountUserId = userId;
        const requestId = ++accountProgressSyncId;
        accountProgressMessage = "Loading progress from your account…";
        renderAccountProgressMessage();
        try {
            const data = await account.loadProgress(userId);
            if (requestId !== accountProgressSyncId || accountProgressUserId !== userId) return;
            const savedStatuses = validateLearningStatuses(data.learning_statuses);
            const savedCustomAlgorithms = validateCustomAlgorithms(data.custom_algorithms);
            algorithmLearningStatuses = {
                ...(accountProgressNeedsGuestMerge ? guestAlgorithmLearningStatuses : {}),
                ...savedStatuses,
                ...pendingAccountStatusChanges
            };
            const customAlgorithms = {
                ...(accountProgressNeedsGuestMerge ? guestCustomAlgorithms : {}),
                ...savedCustomAlgorithms,
                ...pendingAccountCustomChanges
            };
            applyCustomAlgorithms(Object.fromEntries(
                Object.entries(customAlgorithms).filter(([, moves]) => typeof moves === "string")
            ));
            accountProgressNeedsGuestMerge = false;
            accountProgressReady = true;
            pendingAccountStatusChanges = {};
            pendingAccountCustomChanges = {};
            accountProgressMessage = "";
            renderCaseGrid();
            if (selectedCase && selectedCase.solutions[selectedAlgorithmIndex]) {
                loadCase(selectedCase, selectedAlgorithmIndex);
            }
            renderAccountProgressMessage();
            saveAccountProgress();
        } catch (error) {
            if (requestId !== accountProgressSyncId || accountProgressUserId !== userId) return;
            console.error("Could not load account progress.", error);
            accountProgressMessage = `Could not load your account progress: ${error && error.message ? error.message : "Please try again."}`;
            renderAccountProgressMessage();
        } finally {
            if (syncingAccountUserId === userId) syncingAccountUserId = null;
        }
    }

    function handleAccountSessionChange(session) {
        const userId = session && session.user && session.user.id;
        if (userId) {
            syncAccountProgress(userId);
            return;
        }
        if (accountProgressUserId !== null) {
            accountProgressSyncId++;
            accountProgressUserId = null;
            accountProgressNeedsGuestMerge = false;
            accountProgressReady = false;
            syncingAccountUserId = null;
            pendingAccountStatusChanges = {};
            pendingAccountCustomChanges = {};
            algorithmLearningStatuses = { ...guestAlgorithmLearningStatuses };
            applyCustomAlgorithms(guestCustomAlgorithms);
            accountProgressMessage = "";
            renderCaseGrid();
            if (selectedCase) loadCase(selectedCase);
            renderAccountProgressMessage();
        }
    }

    function getCaseLearningStatus(caseItem) {
        let isLearning = false;
        for (let index = 0; index < caseItem.solutions.length; index++) {
            const statusId = getAlgorithmLearningState(caseItem, index).id;
            if (statusId === "known") return "known";
            if (statusId === "learning") isLearning = true;
        }
        return isLearning ? "learning" : "not-seen";
    }

    function saveAlgorithmLearningState(caseItem, solutionIndex, statusId) {
        const learningKey = getAlgorithmLearningKey(caseItem, solutionIndex);
        algorithmLearningStatuses[learningKey] = statusId;
        if (statusId === "known") rememberAlgorithmSelection(caseItem, solutionIndex);
        if (accountProgressUserId) {
            if (!accountProgressReady) pendingAccountStatusChanges[learningKey] = statusId;
            saveAccountProgress();
        } else {
            guestAlgorithmLearningStatuses = { ...algorithmLearningStatuses };
            try {
                window.localStorage.setItem(algorithmLearningStorageKey, JSON.stringify(algorithmLearningStatuses));
                algorithmLearningStorageMessage = "";
            } catch (error) {
                console.error("Could not save algorithm learning status.", error);
                algorithmLearningStorageMessage = "Could not save this status in the browser.";
            }
        }
        renderAccountProgressMessage();
    }

    function renderAlgorithmLearningStatuses(caseItem, selectedSolutionIndex) {
        const container = document.getElementById("algorithm-status-list");
        container.replaceChildren();
        const solution = caseItem.solutions[selectedSolutionIndex];
        const learningState = getAlgorithmLearningState(caseItem, selectedSolutionIndex);
        const turnCount = solution.moves.trim().split(/\s+/).length;
        const optionLabel = caseItem.solutions.length > 1
            ? `Option ${selectedSolutionIndex + 1} · ${turnCount} ${turnCount === 1 ? "turn" : "turns"}`
            : `${turnCount} ${turnCount === 1 ? "turn" : "turns"}`;
        const button = document.createElement("button");
        button.type = "button";
        button.className = `algorithm-status-button ${learningState.className}`;
        button.textContent = `${learningState.label} · ${optionLabel}`;
        button.setAttribute("aria-label", `${optionLabel}. Status: ${learningState.label}. Click to change status.`);
        button.setAttribute("aria-current", "true");
        button.dataset.solutionIndex = String(selectedSolutionIndex);
        button.addEventListener("click", () => {
            const currentIndex = algorithmLearningStates.findIndex(state => state.id === learningState.id);
            const nextState = algorithmLearningStates[(currentIndex + 1) % algorithmLearningStates.length];
            saveAlgorithmLearningState(caseItem, selectedSolutionIndex, nextState.id);
            renderAlgorithmLearningStatuses(caseItem, selectedSolutionIndex);
            renderCaseGrid();
            container.querySelector(`[data-solution-index="${selectedSolutionIndex}"]`).focus();
        });
        container.appendChild(button);
        renderAccountProgressMessage();
    }

    function getPreparedCase(caseItem, solutionIndex = 0) {
        const sourceAlgorithm = caseItem.solutions[solutionIndex].moves;
        const cacheKey = `${caseItem.id}:${solutionIndex}:${sourceAlgorithm}`;
        if (casePreviewStates.has(cacheKey)) return casePreviewStates.get(cacheKey);
        const state = createSolvedCubeState();
        // Close the algorithm's final center orientation only for preparing the case.
        // This also handles wide/slice turns that carry the centers around the cube.
        const setupAlgorithm = getSetupAlgorithm(sourceAlgorithm);
        inverseAlgorithm(setupAlgorithm).forEach(token => {
            const move = parseMove(token);
            if (!move) return;
            getAffectedCubies(state, move).forEach(cubie => rotateCubie(cubie, move));
        });
        const prepared = { state, algorithm: sourceAlgorithm, setupAlgorithm };
        casePreviewStates.set(cacheKey, prepared);
        return prepared;
    }

    function getSetupAlgorithm(sequence) {
        const centers = createSolvedCubeState().filter(cubie => Object.keys(cubie.stickers).length === 1);
        sequence.split(/\s+/).forEach(token => {
            const move = parseMove(token);
            getAffectedCubies(centers, move).forEach(cubie => rotateCubie(cubie, move));
        });
        const queue = [{ state: centers, rotations: [] }];
        const seen = new Set();
        for (let index = 0; index < queue.length; index++) {
            const { state, rotations } = queue[index];
            const key = Object.keys(faces).map(face => state.find(cubie => cubie.stickers[face])?.stickers[face]).join(",");
            if (seen.has(key)) continue;
            seen.add(key);
            if (state.every(cubie => Object.entries(cubie.stickers).every(([face, color]) => faces[face].color === color))) {
                return [sequence, ...rotations].join(" ");
            }
            for (const token of ["x", "x'", "y", "y'", "z", "z'"]) {
                const next = cloneCubeState(state);
                const move = parseMove(token);
                next.forEach(cubie => rotateCubie(cubie, move));
                queue.push({ state: next, rotations: [...rotations, token] });
            }
        }
        throw new Error("Could not prepare the algorithm's center orientation.");
    }

    function renderCubeViews() {
        const category = selectedCase ? selectedCase.category : "OLL";
        const isPll = category === "PLL";
        const caseItem = selectedCase || { category: "OLL" };
        const diagram = document.getElementById("case-pattern-diagram");
        if (category === "CROSS") {
            diagram.className = "case-pattern-diagram cross";
            diagram.setAttribute("aria-label", "White cross viewed from below, front side at the top of the diagram");
            document.getElementById("case-view-title").textContent = "Cross · bottom view";
            document.getElementById("case-view-subtitle").textContent = "Front at top · white edges and centers";
            diagram.replaceChildren(createCrossPreview(cubies));
            return;
        }
        if (category === "F2L") {
            diagram.className = "case-pattern-diagram f2l";
            diagram.setAttribute("aria-label", "F2L cube showing the top, front and right sticker colors");
            document.getElementById("case-view-title").textContent = "F2L · three-face view";
            document.getElementById("case-view-subtitle").textContent = "Pair recognition";
            diagram.replaceChildren(createF2lPreview(cubies));
            return;
        }
        diagram.className = `case-pattern-diagram ${isPll ? "pll" : "oll"}`;
        diagram.setAttribute("aria-label", isPll
            ? "PLL view looking at the yellow center, with adjacent side colors and piece permutation arrows"
            : "Top-down OLL view showing the yellow sticker pattern and side colors");
        document.getElementById("case-view-title").textContent = isPll ? "PLL · yellow face + sides" : "OLL · top + sides";
        document.getElementById("case-view-subtitle").textContent = isPll ? "Piece permutation" : "Yellow pattern";
        diagram.replaceChildren(createCasePatternGrid(caseItem, cubies));
        if (isPll) diagram.appendChild(createPermutationArrowOverlay());
    }

    function renderCaseTitlePreview(caseItem, state) {
        const preview = document.getElementById("case-title-preview");
        preview.className = `case-title-preview ${caseItem.category.toLowerCase()}`;
        preview.replaceChildren(createCasePatternGrid(caseItem, state));
    }

    function createPermutationArrowOverlay() {
        const namespace = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(namespace, "svg");
        svg.setAttribute("class", "pll-arrows");
        svg.setAttribute("viewBox", "0 0 5 5");
        svg.setAttribute("aria-hidden", "true");
        const defs = document.createElementNS(namespace, "defs");
        const marker = document.createElementNS(namespace, "marker");
        marker.setAttribute("id", "pll-arrowhead");
        marker.setAttribute("viewBox", "0 0 10 10");
        marker.setAttribute("refX", "8");
        marker.setAttribute("refY", "5");
        marker.setAttribute("markerWidth", "0.24");
        marker.setAttribute("markerHeight", "0.24");
        marker.setAttribute("orient", "auto-start-reverse");
        const arrowHead = document.createElementNS(namespace, "path");
        arrowHead.setAttribute("d", "M 0 0 L 10 5 L 0 10 z");
        arrowHead.setAttribute("fill", "#171a18");
        marker.appendChild(arrowHead);
        defs.appendChild(marker);
        svg.appendChild(defs);

        casePermutationArrows.forEach(arrow => {
            const startX = arrow.start.x + 2.5;
            const startY = arrow.start.z + 2.5;
            const endX = arrow.end.x + 2.5;
            const endY = arrow.end.z + 2.5;
            const path = document.createElementNS(namespace, "path");
            path.setAttribute("d", `M ${startX} ${startY} L ${endX} ${endY}`);
            path.setAttribute("marker-end", "url(#pll-arrowhead)");
            path.setAttribute("class", "pll-arrow-path");
            svg.appendChild(path);
        });
        return svg;
    }

    function rotateVector(vector, axis, quarterTurns) {
        let [x, y, z] = vector;
        const turns = ((quarterTurns % 4) + 4) % 4;
        for (let i = 0; i < turns; i++) {
            if (axis === "x") [x, y, z] = [x, -z, y];
            else if (axis === "y") [x, y, z] = [z, y, -x];
            else [x, y, z] = [-y, x, z];
        }
        return [x, y, z];
    }

    function faceFromNormal(normal) {
        return Object.keys(normals).find(face => normals[face].every((value, index) => value === normal[index]));
    }

    function rotateCubie(cubie, move) {
        const position = rotateVector([cubie.x, cubie.y, cubie.z], move.axis, move.quarterTurns);
        [cubie.x, cubie.y, cubie.z] = position;
        const rotatedStickers = {};
        for (const [face, color] of Object.entries(cubie.stickers)) {
            rotatedStickers[faceFromNormal(rotateVector(normals[face], move.axis, move.quarterTurns))] = color;
        }
        cubie.stickers = rotatedStickers;
    }

    function getYellowCenterFace(state) {
        const yellowCenter = state.find(cubie =>
            Object.keys(cubie.stickers).length === 1 &&
            Object.values(cubie.stickers).includes(faces.U.color)
        );
        if (!yellowCenter) throw new Error("Could not find the yellow center while orienting a PLL case.");

        const yellowFace = Object.keys(yellowCenter.stickers).find(face => yellowCenter.stickers[face] === faces.U.color);
        if (!["U", "D", "R", "L", "F", "B"].includes(yellowFace)) {
            throw new Error("Could not determine the yellow center's face while orienting a PLL case.");
        }
        return yellowFace;
    }

    function getYellowTopViewAlignment(state) {
        const alignments = {
            U: { x: 0, y: 0, z: 0 },
            D: { x: 180, y: 0, z: 0 },
            R: { x: 0, y: 0, z: -90 },
            L: { x: 0, y: 0, z: 90 },
            F: { x: 90, y: 0, z: 0 },
            B: { x: -90, y: 0, z: 0 }
        };
        return alignments[getYellowCenterFace(state)];
    }

    function getYellowFacePreviewState(state) {
        const preview = cloneCubeState(state);
        const rotation = { U: null, D: "x2", R: "z'", L: "z", F: "x", B: "x'" }[getYellowCenterFace(state)];
        if (rotation) preview.forEach(cubie => rotateCubie(cubie, parseMove(rotation)));
        return preview;
    }

    function getCasePermutationArrows(algorithm) {
        const preview = getYellowFacePreviewState(cubies);
        const finalState = cloneCubeState(cubies);
        getSetupAlgorithm(algorithm).trim().split(/\s+/).forEach(token => {
            applyMoveToStateCopy(finalState, token);
        });
        const destinations = new Map(getYellowFacePreviewState(finalState).map(cubie => [cubie.id, cubie]));
        return preview
            .filter(cubie => cubie.y === 1 && (cubie.x !== 0 || cubie.z !== 0))
            .map(cubie => ({ start: { x: cubie.x, z: cubie.z }, end: destinations.get(cubie.id) }))
            .filter(arrow => arrow.end && arrow.end.y === 1 && (arrow.start.x !== arrow.end.x || arrow.start.z !== arrow.end.z));
    }

    function applyMoveToState(token) {
        const move = parseMove(token);
        if (!move) return;
        const selected = getAffectedCubies(cubies, move);
        selected.forEach(cubie => rotateCubie(cubie, move));
        cubies.forEach(drawCubie);
    }

    function inverseAlgorithm(sequence) {
        return sequence.trim().split(/\s+/).reverse().map(token => {
            if (token.includes("2")) return token.replace("'", "");
            return token.endsWith("'") ? token.slice(0, -1) : `${token}'`;
        });
    }

    function parseMove(token) {
        const definition = moveDefinitions[token[0]];
        if (!definition) return null;
        const direction = token.includes("'") ? -1 : 1;
        const turns = token.includes("2") ? 2 : 1;
        return {
            ...definition,
            quarterTurns: -definition.sign * direction * turns
        };
    }

    function getAffectedCubies(state, move) {
        const wholeCubeRotation = move.layers.length === 3;
        return state.filter(cubie => {
            const coordinate = move.axis === "x" ? cubie.x : move.axis === "y" ? cubie.y : cubie.z;
            const isCenter = Object.keys(cubie.stickers).length === 1;
            const isTurnedFaceCenter = isCenter && move.face && cubie.stickers[move.face];
            // A regular face turn keeps the five other centers fixed, but the
            // turned face's center still belongs to the animated layer. Wide,
            // slice, and whole-cube turns carry every center in their layers.
            return move.layers.includes(coordinate) &&
                (wholeCubeRotation || move.movesCenters || !isCenter || isTurnedFaceCenter);
        });
    }

    function mapLocalVectorToWorld(frame, vector) {
        return [0, 1, 2].map(index =>
            frame.x[index] * vector[0] +
            frame.y[index] * vector[1] +
            frame.z[index] * vector[2]
        );
    }

    function removeCubeRotations(sequence) {
        const frame = {
            x: [1, 0, 0],
            y: [0, 1, 0],
            z: [0, 0, 1]
        };
        const mappedMoves = [];
        for (const token of sequence.trim().split(/\s+/)) {
            const move = parseMove(token);
            if (!move) throw new Error(`Cannot map unsupported PLL move ${token}.`);
            if (["x", "y", "z"].includes(token[0])) {
                const oldFrame = {
                    x: [...frame.x],
                    y: [...frame.y],
                    z: [...frame.z]
                };
                const localBasis = {
                    x: [1, 0, 0],
                    y: [0, 1, 0],
                    z: [0, 0, 1]
                };
                for (const axis of ["x", "y", "z"]) {
                    frame[axis] = mapLocalVectorToWorld(
                        oldFrame,
                        rotateVector(localBasis[axis], move.axis, -move.quarterTurns)
                    );
                }
                continue;
            }

            const axisVector = frame[move.axis];
            const axisIndex = axisVector.findIndex(value => Math.abs(value) === 1);
            if (axisIndex < 0) throw new Error(`Cannot determine the PLL move axis for ${token}.`);
            const worldAxis = ["x", "y", "z"][axisIndex];
            const axisDirection = axisVector[axisIndex];
            const worldLayers = move.layers.map(layer => layer * axisDirection).sort((left, right) => left - right);
            const worldQuarterTurns = ((move.quarterTurns * axisDirection) % 4 + 4) % 4;
            let mappedToken = null;
            for (const candidateBase of Object.keys(moveDefinitions)) {
                if (["x", "y", "z"].includes(candidateBase)) continue;
                for (const suffix of ["", "2", "'"]) {
                    const candidateToken = `${candidateBase}${suffix}`;
                    const candidate = parseMove(candidateToken);
                    const candidateLayers = candidate.layers.slice().sort((left, right) => left - right);
                    if (candidate.axis === worldAxis &&
                        candidateLayers.join(",") === worldLayers.join(",") &&
                        ((candidate.quarterTurns % 4) + 4) % 4 === worldQuarterTurns) {
                        mappedToken = candidateToken;
                        break;
                    }
                }
                if (mappedToken) break;
            }
            if (!mappedToken) throw new Error(`Cannot map PLL move ${token} into the yellow-top orientation.`);
            mappedMoves.push(mappedToken);
        }
        return mappedMoves.join(" ");
    }

    function renderAlgorithm(sequence) {
        const container = document.getElementById("algorithm-code");
        container.replaceChildren();
        for (const token of sequence.trim().split(/\s+/).filter(Boolean)) {
            const move = parseMove(token);
            if (!move) continue;
            const button = document.createElement("button");
            button.className = "algorithm-move";
            button.type = "button";
            button.textContent = token.replace("'", "′");
            const direction = token.includes("2") ? (token.includes("'") ? "halfway around counterclockwise" : "halfway around") : token.includes("'") ? "counterclockwise" : "clockwise";
            button.setAttribute("aria-label", `Animate ${button.textContent}: ${move.label}, ${direction}`);
            button.addEventListener("click", () => enqueue(token));
            container.appendChild(button);
        }
    }

    function renderCase(caseItem, solutionIndex, displayAlgorithm) {
        const categoryCases = cases.filter(item => item.category === caseItem.category);
        const caseNumber = categoryCases.findIndex(item => item.id === caseItem.id) + 1;
        document.getElementById("case-category").textContent = caseItem.category;
        document.getElementById("case-index").textContent = `CASE ${String(caseNumber).padStart(2, "0")} / ${String(categoryCases.length).padStart(2, "0")}`;
        document.getElementById("progress-fill").style.width = `${(caseNumber / categoryCases.length) * 100}%`;
        document.getElementById("case-kicker").textContent = caseItem.kicker;
        document.getElementById("case-title").textContent = caseItem.name;
        renderCaseTitlePreview(caseItem, cubies);
        document.getElementById("case-description").textContent = caseItem.description;
        document.getElementById("case-recognition").textContent = caseItem.recognition;
        const algorithmChoice = document.getElementById("algorithm-choice");
        algorithmChoice.replaceChildren();
        caseItem.solutions.forEach((_, index) => {
            const option = document.createElement("option");
            option.value = String(index);
            const turnCount = getPreparedCase(caseItem, index).algorithm.trim().split(/\s+/).length;
            const solution = caseItem.solutions[index];
            option.textContent = `${turnCount} ${turnCount === 1 ? "turn" : "turns"} · option ${index + 1}${solution.isCustom ? " · Custom" : ""}`;
            algorithmChoice.appendChild(option);
        });
        algorithmChoice.value = String(solutionIndex);
        renderAlgorithmLearningStatuses(caseItem, solutionIndex);
        document.getElementById("algorithm-label").textContent = "Tap a turn to animate it on the cube";
        renderAlgorithm(displayAlgorithm);
        const customSolution = caseItem.solutions.find(solution => solution.isCustom);
        const customInput = document.getElementById("custom-algorithm-input");
        customInput.value = customSolution ? customSolution.moves : "";
        customInput.removeAttribute("aria-invalid");
        document.getElementById("delete-custom-algorithm").hidden = !customSolution;
        document.getElementById("custom-algorithm-status").textContent = customSolution
            ? "A custom algorithm is available in this case's solution list."
            : "Enter moves such as R, R', R2, M2', U2', r, or x.";
        document.querySelectorAll(".case-card").forEach(card => {
            card.setAttribute("aria-pressed", String(card.dataset.caseId === caseItem.id));
        });
    }

    function applyCustomAlgorithm() {
        const input = document.getElementById("custom-algorithm-input");
        const status = document.getElementById("custom-algorithm-status");
        if (!selectedCase) {
            status.textContent = "Choose a case before adding a custom algorithm.";
            return;
        }

        const parsed = normalizeAlgorithm(input.value);
        if (!parsed.moves) {
            input.setAttribute("aria-invalid", "true");
            status.textContent = "Enter at least one move.";
            return;
        }
        if (parsed.invalidTokens.length > 0) {
            input.setAttribute("aria-invalid", "true");
            status.textContent = `Unsupported move notation: ${parsed.invalidTokens.join(", ")}.`;
            return;
        }

        const moves = parsed.moves;
        input.removeAttribute("aria-invalid");
        selectedCase.solutions = selectedCase.solutions.filter(solution => !solution.isCustom);
        selectedCase.solutions.unshift({ moves, isCustom: true });
        if (accountProgressUserId) {
            if (!accountProgressReady) pendingAccountCustomChanges[selectedCase.id] = moves;
            saveAccountProgress();
        } else {
            guestCustomAlgorithms[selectedCase.id] = moves;
        }
        loadCase(selectedCase, 0);
        renderCaseGrid();
        status.textContent = "Custom algorithm saved as option 1.";
    }

    function deleteCustomAlgorithm() {
        const status = document.getElementById("custom-algorithm-status");
        const input = document.getElementById("custom-algorithm-input");
        if (!selectedCase) {
            status.textContent = "Choose a case before deleting a custom algorithm.";
            return;
        }

        const solutionIndex = selectedCase.solutions.findIndex(solution => solution.isCustom);
        if (solutionIndex < 0) {
            status.textContent = "This case does not have a custom algorithm.";
            return;
        }

        selectedCase.solutions.splice(solutionIndex, 1);
        delete guestCustomAlgorithms[selectedCase.id];
        if (accountProgressUserId) {
            if (!accountProgressReady) {
                pendingAccountCustomChanges[selectedCase.id] = null;
            } else {
                saveAccountProgress();
            }
        }

        input.value = "";
        input.removeAttribute("aria-invalid");
        document.getElementById("delete-custom-algorithm").hidden = true;
        loadCase(selectedCase);
        renderCaseGrid();
        status.textContent = "Custom algorithm deleted.";
    }

    function navigateCase(direction) {
        const currentCase = pendingCase || selectedCase;
        if (!currentCase) return;
        const categoryCases = cases.filter(item => item.category === currentCase.category);
        const currentIndex = categoryCases.findIndex(item => item.id === currentCase.id);
        if (currentIndex < 0 || categoryCases.length === 0) return;
        const nextIndex = (currentIndex + direction + categoryCases.length) % categoryCases.length;
        document.getElementById("case-search").value = "";
        renderCaseGrid();
        loadCase(categoryCases[nextIndex]);
    }

    function getAlgorithmStartingView(sequence, caseItem = null, solutionIndex = 0) {
        if (caseItem?.category === "CROSS") return { x: 28, y: -34, z: 0, label: "bottom + front + right" };
        if (caseItem && ["pll-ua", "pll-ub"].includes(caseItem.id)) {
            const state = getPreparedCase(caseItem, solutionIndex).state;
            const bars = ["F", "R", "B", "L"].filter(face => {
                const colors = [0, 1, 2].map(column => colorAtFacelet(state, face, 0, column));
                return colors.every(color => color === colors[0]);
            });
            if (bars.length === 1) {
                const barViews = {
                    F: { y: -34, label: "front + right" },
                    R: { y: -124, label: "back + right" },
                    B: { y: 146, label: "back + left" },
                    L: { y: 56, label: "front + left" }
                };
                return { x: defaultViewRotation.x, z: 0, ...barViews[bars[0]], barFacingYou: true };
            }
        }
        const weights = { R: 0, L: 0, F: 0, B: 0 };
        sequence.trim().split(/\s+/).forEach((token, index) => {
            const face = token[0].toUpperCase();
            if (!(face in weights)) return;
            // Favor the opening grip, while keeping the rest of the algorithm visible.
            weights[face] += (index < 6 ? 1.5 : 1) * (token[0] === face ? 1 : 1.15);
        });
        const views = [
            { y: -34, front: "F", side: "R", label: "front + right" },
            { y: 34, front: "F", side: "L", label: "front + left" },
            { y: -146, front: "B", side: "R", label: "back + right" },
            { y: 146, front: "B", side: "L", label: "back + left" }
        ];
        let best = views[0];
        let bestScore = -Infinity;
        for (const view of views) {
            // Prefer the usual front view unless back turns clearly dominate.
            const score = weights[view.front] * 0.83 + weights[view.side] * 0.56
                + (view.front === "F" ? 0.75 : 0);
            if (score > bestScore) {
                best = view;
                bestScore = score;
            }
        }
        return { x: defaultViewRotation.x, y: best.y, z: 0, label: best.label };
    }

    function loadCase(caseItem, solutionIndex = getPreferredSolutionIndex(caseItem)) {
        if (tutorialMode) return;
        moveQueue.length = 0;
        if (!caseItem.solutions[solutionIndex]) {
            throw new Error(`Unknown solution ${solutionIndex} for ${caseItem.id}.`);
        }
        if (busy) {
            pendingCase = caseItem;
            pendingAlgorithmIndex = solutionIndex;
            cubeStatus.textContent = `Loading ${caseItem.name}…`;
            return;
        }
        pendingCase = null;
        selectedCase = caseItem;
        document.getElementById("cube-workspace").classList.toggle("cross-mode", caseItem.category === "CROSS");
        selectedAlgorithmIndex = solutionIndex;
        cubeRoot.replaceChildren();
        makeCube();
        const algorithm = caseItem.solutions[solutionIndex].moves;
        inverseAlgorithm(getPreparedCase(caseItem, solutionIndex).setupAlgorithm).forEach(applyMoveToState);
        activeAlgorithmSequence = algorithm;
        isPlayingAlgorithm = false;
        const startingView = getAlgorithmStartingView(algorithm, caseItem, solutionIndex);
        Object.assign(viewRotation, { x: startingView.x, y: startingView.y, z: startingView.z });
        viewAlignment = { x: 0, y: 0, z: 0 };
        updateCubeView();
        casePermutationArrows = caseItem.category === "PLL" ? getCasePermutationArrows(activeAlgorithmSequence) : [];
        renderCubeViews();
        renderCase(caseItem, solutionIndex, activeAlgorithmSequence);
        const frontColor = colorLabels[colorAtFacelet(cubies, "F", 1, 1)];
        const topColor = colorLabels[colorAtFacelet(cubies, "U", 1, 1)];
        document.getElementById("algorithm-starting-view").textContent =
            `Starting view: ${startingView.label}.${startingView.barFacingYou ? " The solved bar faces you." : ""} Hold ${topColor} on top; ${frontColor} is the front face. Follow any x, y, or z moves shown.`;
        cubeStatus.textContent = `${caseItem.name} case loaded`;
    }

    function enqueue(sequence) {
        if (pendingCase) return;
        const tokens = sequence.trim().split(/\s+/).filter(Boolean);
        for (const token of tokens) {
            if (parseMove(token)) moveQueue.push(token);
        }
        processQueue();
    }

    function getMoveDelay() {
        if (!tutorialMode) return Number(document.getElementById("turn-gap").value);
        if (!document.getElementById("tutorial-delay-enabled").checked) return 0;
        return Number(document.getElementById("tutorial-move-delay").value);
    }

    function updateTutorialHighlights() {
        let nextHighlight = null;
        tutorialHighlightSegments.forEach(segment => {
            if (tutorialMoveIndex >= segment.startIndex && tutorialMoveIndex <= segment.endIndex) {
                nextHighlight = segment;
            }
        });
        if (activeTutorialHighlight === nextHighlight) return;
        activeTutorialHighlight = nextHighlight;
        cubies.forEach(drawCubie);

        const note = document.getElementById("tutorial-highlight-note");
        note.hidden = !nextHighlight;
        if (!nextHighlight) return;
        if (nextHighlight.cornerId || nextHighlight.pieceId) {
            note.textContent = nextHighlight.message;
            return;
        }
        const colorNames = {
            [faces.R.color]: "orange",
            [faces.L.color]: "red",
            [faces.F.color]: "green",
            [faces.B.color]: "blue"
        };
        const colorName = colorNames[nextHighlight.color] || "matching";
        note.textContent =
            `Match the ${colorName} sticker on this white edge with the ${colorName} center, then turn ${nextHighlight.sideFace} twice to move it into the white cross.`;
    }

    function updateTutorialMoveControls() {
        const busyWithMoves = busy || moveQueue.length > 0;
        document.getElementById("tutorial-move-back").disabled =
            !tutorialMode || busyWithMoves || tutorialMoveIndex === 0;
        document.getElementById("tutorial-move-next").disabled =
            !tutorialMode || busyWithMoves || tutorialMoveIndex >= tutorialMoveTokens.length;
        document.getElementById("tutorial-move-progress").textContent =
            `${tutorialMoveIndex} / ${tutorialMoveTokens.length} moves`;
    }

    function stepTutorialMove(direction) {
        if (!tutorialMode) return;
        if (busy || moveQueue.length > 0) {
            cubeStatus.textContent = "Wait for the current turns to finish.";
            return;
        }
        let moveToken;
        if (direction > 0) {
            if (tutorialMoveIndex >= tutorialMoveTokens.length) {
                cubeStatus.textContent = "There are no more moves in this step.";
                return;
            }
            const token = tutorialMoveTokens[tutorialMoveIndex];
            moveToken = token;
            tutorialMoveIndex++;
            isPlayingBeginnerStage = tutorialMoveIndex === tutorialMoveTokens.length;
            isPlayingTutorialPlayback = false;
            preserveCompletedTutorialMoves = isPlayingBeginnerStage;
        } else {
            if (tutorialMoveIndex === 0) {
                cubeStatus.textContent = "There are no earlier moves in this step.";
                return;
            }
            const token = tutorialMoveTokens[tutorialMoveIndex - 1];
            moveToken = inverseAlgorithm(token)[0];
            tutorialMoveIndex--;
            isPlayingBeginnerStage = false;
            isPlayingTutorialPlayback = false;
            preserveCompletedTutorialMoves = false;
        }
        updateTutorialHighlights();
        enqueue(moveToken);
        updateTutorialMoveControls();
    }

    function processQueue() {
        if (busy || moveQueue.length === 0) return;
        const generation = playbackGeneration;
        busy = true;
        updateTutorialMoveControls();
        const token = moveQueue.shift();
        if (tutorialMode && isPlayingTutorialPlayback && tutorialMoveIndex < tutorialMoveTokens.length) {
            tutorialMoveIndex++;
            updateTutorialHighlights();
            updateTutorialMoveControls();
        }
        const move = parseMove(token);
        const selected = getAffectedCubies(cubies, move);
        const layer = document.createElement("div");
        layer.className = "turn-layer";
        cubeRoot.appendChild(layer);
        for (const cubie of selected) layer.appendChild(cubie.element);
        const cssQuarterTurns = move.axis === "y" ? move.quarterTurns : -move.quarterTurns;
        const cssAngle = cssQuarterTurns * 90;
        const axisName = move.axis.toUpperCase();
        layer.style.transform = `rotate${axisName}(0deg)`;
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                layer.style.transform = `rotate${axisName}(${cssAngle}deg)`;
            });
        });
        cubeStatus.textContent = `Turning ${token.replace("'", "′")}`;
        const duration = matchMedia("(prefers-reduced-motion: reduce)").matches ? 220 : 520;
        window.setTimeout(() => {
            if (generation !== playbackGeneration) return;
            selected.forEach(cubie => {
                rotateCubie(cubie, move);
                cubeRoot.appendChild(cubie.element);
                drawCubie(cubie);
            });
            layer.remove();
            renderCubeViews();
            if (pendingCase) {
                busy = false;
                const nextCase = pendingCase;
                const nextAlgorithmIndex = pendingAlgorithmIndex;
                pendingCase = null;
                loadCase(nextCase, nextAlgorithmIndex);
                return;
            }
            if (moveQueue.length > 0) {
                const gap = getMoveDelay();
                cubeStatus.textContent = gap > 0 ? `Next move in ${gap} ms` : "Next move";
                window.setTimeout(() => {
                    if (generation !== playbackGeneration) return;
                    busy = false;
                    if (pendingCase) {
                        const nextCase = pendingCase;
                        const nextAlgorithmIndex = pendingAlgorithmIndex;
                        pendingCase = null;
                        loadCase(nextCase, nextAlgorithmIndex);
                        return;
                    }
                    processQueue();
                }, gap);
                return;
            }
            cubeStatus.textContent = "Ready to explore";
            if (isPlayingAlgorithm && selectedCase && selectedCase.category === "PLL") {
                viewAlignment = getYellowTopViewAlignment(cubies);
                updateCubeView();
            }
            isPlayingAlgorithm = false;
            busy = false;
            if (isPlayingBeginnerStage) {
                const preserveCompletedMoves =
                    preserveCompletedTutorialMoves ||
                    (isPlayingTutorialPlayback && tutorialMoveIndex === tutorialMoveTokens.length);
                isPlayingBeginnerStage = false;
                isPlayingTutorialPlayback = false;
                preserveCompletedTutorialMoves = false;
                loadBeginnerDemo(preserveCompletedMoves);
            } else if (tutorialMode) {
                updateTutorialMoveControls();
                cubeStatus.textContent = `${tutorialMoveIndex} of ${tutorialMoveTokens.length} moves applied`;
            }
        }, duration);
    }

    const caseGrid = document.getElementById("case-grid");
    const caseDialog = document.getElementById("case-dialog");

    function createBeginnerScramble() {
        const faceNames = ["U", "D", "L", "R", "F", "B"];
        const suffixes = ["", "'", "2"];
        const scramble = [];
        while (scramble.length < 20) {
            const previousFace = scramble.length > 0 ? scramble[scramble.length - 1][0] : "";
            const availableFaces = faceNames.filter(face => face !== previousFace);
            const face = availableFaces[Math.floor(Math.random() * availableFaces.length)];
            const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
            scramble.push(`${face}${suffix}`);
        }
        return scramble;
    }

    const daisySearchMoves = ["U", "U'", "U2", "D", "D'", "D2", "L", "L'", "L2", "R", "R'", "R2", "F", "F'", "F2", "B", "B'", "B2"];

    function buildDaisySearchTables() {
        const edgePositions = [];
        for (let x = -1; x <= 1; x++) {
            for (let y = -1; y <= 1; y++) {
                for (let z = -1; z <= 1; z++) {
                    if ([x, y, z].filter(value => value !== 0).length === 2) edgePositions.push([x, y, z]);
                }
            }
        }
        const positionKey = position => position.join(",");
        const positionIndices = new Map(edgePositions.map((position, index) => [positionKey(position), index]));
        const orientationVectors = edgePositions.map(([x, y, z]) => {
            const vectors = [];
            if (x !== 0) vectors.push([x, 0, 0]);
            if (y !== 0) vectors.push([0, y, 0]);
            if (z !== 0) vectors.push([0, 0, z]);
            return vectors;
        });
        const transitions = new Uint8Array(edgePositions.length * 2 * daisySearchMoves.length);

        for (let positionIndex = 0; positionIndex < edgePositions.length; positionIndex++) {
            for (let orientation = 0; orientation < 2; orientation++) {
                const stateIndex = positionIndex * 2 + orientation;
                daisySearchMoves.forEach((token, moveIndex) => {
                    const move = parseMove(token);
                    const position = edgePositions[positionIndex];
                    const coordinateIndex = move.axis === "x" ? 0 : move.axis === "y" ? 1 : 2;
                    if (!move.layers.includes(position[coordinateIndex])) {
                        transitions[stateIndex * daisySearchMoves.length + moveIndex] = stateIndex;
                        return;
                    }
                    const nextPosition = rotateVector(position, move.axis, move.quarterTurns);
                    const nextPositionIndex = positionIndices.get(positionKey(nextPosition));
                    const nextWhiteNormal = rotateVector(orientationVectors[positionIndex][orientation], move.axis, move.quarterTurns);
                    const nextOrientation = orientationVectors[nextPositionIndex].findIndex(vector =>
                        vector.every((value, index) => value === nextWhiteNormal[index])
                    );
                    transitions[stateIndex * daisySearchMoves.length + moveIndex] = nextPositionIndex * 2 + nextOrientation;
                });
            }
        }

        const stateCount = 1 << 20;
        const parents = new Int32Array(stateCount);
        parents.fill(-1);
        const nextMoves = new Int8Array(stateCount);
        nextMoves.fill(-1);
        const queue = new Uint32Array(stateCount);
        const inverseMoveIndices = daisySearchMoves.map(token => {
            const inverse = token.includes("2") ? token : token.endsWith("'") ? token.slice(0, -1) : `${token}'`;
            return daisySearchMoves.indexOf(inverse);
        });
        const goalStates = edgePositions
            .map((position, index) => ({ position, index }))
            .filter(({ position }) => position[1] === 1 && (position[0] !== 0 || position[2] !== 0))
            .map(({ index }) => index * 2 + orientationVectors[index].findIndex(vector => vector[0] === 0 && vector[1] === 1 && vector[2] === 0));
        let queueEnd = 0;

        function addGoalPermutations(depth, usedMask, key) {
            if (depth === 4) {
                parents[key] = key;
                queue[queueEnd++] = key;
                return;
            }
            goalStates.forEach((goalState, index) => {
                if (usedMask & (1 << index)) return;
                addGoalPermutations(depth + 1, usedMask | (1 << index), key | (goalState << (depth * 5)));
            });
        }
        addGoalPermutations(0, 0, 0);

        let queueStart = 0;
        while (queueStart < queueEnd) {
            const key = queue[queueStart++];
            const state0 = key & 31;
            const state1 = (key >>> 5) & 31;
            const state2 = (key >>> 10) & 31;
            const state3 = (key >>> 15) & 31;
            for (let moveIndex = 0; moveIndex < daisySearchMoves.length; moveIndex++) {
                const nextKey =
                    transitions[state0 * daisySearchMoves.length + moveIndex] |
                    (transitions[state1 * daisySearchMoves.length + moveIndex] << 5) |
                    (transitions[state2 * daisySearchMoves.length + moveIndex] << 10) |
                    (transitions[state3 * daisySearchMoves.length + moveIndex] << 15);
                if (parents[nextKey] !== -1) continue;
                parents[nextKey] = key;
                nextMoves[nextKey] = inverseMoveIndices[moveIndex];
                queue[queueEnd++] = nextKey;
            }
        }
        return { positionIndices, orientationVectors, parents, nextMoves };
    }

    function getDaisyEdgeStateIndex(cubie, tables) {
        const positionIndex = tables.positionIndices.get(`${cubie.x},${cubie.y},${cubie.z}`);
        const whiteFace = Object.keys(cubie.stickers).find(face => cubie.stickers[face] === faces.D.color);
        if (positionIndex === undefined || !whiteFace) {
            throw new Error("Could not locate a white edge while preparing the daisy demo.");
        }
        const orientation = tables.orientationVectors[positionIndex].findIndex(vector =>
            vector.every((value, index) => value === normals[whiteFace][index])
        );
        if (orientation < 0) throw new Error("Could not determine a white edge's orientation.");
        return positionIndex * 2 + orientation;
    }

    function getDaisySolution(state) {
        const tables = daisySearchTables || (daisySearchTables = buildDaisySearchTables());
        const whiteEdges = state.filter(cubie =>
            Object.keys(cubie.stickers).length === 2 &&
            Object.values(cubie.stickers).includes(faces.D.color)
        );
        if (whiteEdges.length !== 4) throw new Error(`Expected four white edges for the daisy demo, found ${whiteEdges.length}.`);
        const edgeStates = whiteEdges.map(cubie => getDaisyEdgeStateIndex(cubie, tables));
        let key = edgeStates[0] | (edgeStates[1] << 5) | (edgeStates[2] << 10) | (edgeStates[3] << 15);
        if (tables.parents[key] === -1) throw new Error("Could not find a daisy solution for this cube state.");

        const moves = [];
        while (tables.parents[key] !== key) {
            const moveIndex = tables.nextMoves[key];
            if (moveIndex < 0) throw new Error("The daisy solution path is incomplete.");
            moves.push(daisySearchMoves[moveIndex]);
            key = tables.parents[key];
        }
        return moves.join(" ");
    }

    function getTopEdgeSideFace(cubie) {
        if (cubie.y !== 1) return null;
        if (cubie.x === 1) return "R";
        if (cubie.x === -1) return "L";
        if (cubie.z === 1) return "F";
        if (cubie.z === -1) return "B";
        return null;
    }

    function applyMoveToStateCopy(state, token) {
        const move = parseMove(token);
        if (!move) throw new Error(`Unsupported tutorial move ${token}.`);
        getAffectedCubies(state, move).forEach(cubie => rotateCubie(cubie, move));
    }

    function getWhiteCrossDemoPlan(state) {
        const whiteEdges = state.filter(cubie =>
            Object.keys(cubie.stickers).length === 2 &&
            Object.values(cubie.stickers).includes(faces.D.color)
        );
        if (whiteEdges.length !== 4) {
            throw new Error(`Expected four white edges for the cross demo, found ${whiteEdges.length}.`);
        }
        if (!whiteEdges.every(edge =>
            edge.y === 1 &&
            Object.keys(edge.stickers).find(face => edge.stickers[face] === faces.D.color) === "U"
        )) {
            return { moves: getPatternSolution(state, "white-cross"), highlights: [] };
        }

        const working = cloneCubeState(state);
        const edgeIds = whiteEdges.map(edge => edge.id);
        const moves = [];
        const highlights = [];
        const rotations = [[], ["U"], ["U2"], ["U'"]];

        edgeIds.forEach(edgeId => {
            let matchedRotation = null;
            let matchedSideFace = null;
            for (const rotation of rotations) {
                const candidate = cloneCubeState(working);
                rotation.forEach(token => applyMoveToStateCopy(candidate, token));
                const edge = candidate.find(cubie => cubie.id === edgeId);
                const sideFace = getTopEdgeSideFace(edge);
                if (sideFace && edge.stickers[sideFace] === faces[sideFace].color) {
                    matchedRotation = rotation;
                    matchedSideFace = sideFace;
                    break;
                }
            }
            if (matchedRotation === null || matchedSideFace === null) {
                throw new Error(`Could not align white edge ${edgeId} with its center.`);
            }

            const startIndex = moves.length;
            matchedRotation.forEach(token => {
                moves.push(token);
                applyMoveToStateCopy(working, token);
            });
            const edge = working.find(cubie => cubie.id === edgeId);
            const sideFace = getTopEdgeSideFace(edge);
            const center = working.find(cubie =>
                Object.keys(cubie.stickers).length === 1 &&
                cubie.stickers[sideFace] === faces[sideFace].color
            );
            if (!center) throw new Error(`Could not find the ${sideFace} center for white edge ${edgeId}.`);

            moves.push(`${sideFace}2`);
            applyMoveToStateCopy(working, `${sideFace}2`);
            highlights.push({
                startIndex,
                endIndex: moves.length,
                edgeId,
                centerId: center.id,
                color: edge.stickers[sideFace],
                sideFace
            });
        });

        const crossSolved = edgeIds.every(edgeId => {
            const edge = working.find(cubie => cubie.id === edgeId);
            const whiteFace = Object.keys(edge.stickers).find(face => edge.stickers[face] === faces.D.color);
            const homePosition = [0, 0, 0];
            Object.values(edge.stickers).forEach(color => {
                const homeFace = Object.keys(faces).find(face => faces[face].color === color);
                normals[homeFace].forEach((value, index) => { homePosition[index] += value; });
            });
            return whiteFace === "D" &&
                edge.x === homePosition[0] &&
                edge.y === homePosition[1] &&
                edge.z === homePosition[2];
        });
        if (!crossSolved) throw new Error("The daisy-to-cross plan did not align all four white edges.");
        return { moves: moves.join(" "), highlights };
    }

    const patternPlannerCache = new Map();
    const rightCornerInsert = "R U R' U'";
    const leftCornerInsert = "L' U' L U";
    const rightMiddleInsert = "U R U' R' U' F' U F";
    const leftMiddleInsert = "U' L' U L U F U' F'";
    const yellowCrossAlgorithm = "F R U R' U' F'";
    const cornerCycleAlgorithm = "U R U' L' U R' U' L";
    const yellowEdgeAlgorithm = "R U R' U R U2 R' U";
    const cornerTwistTwice = `${rightCornerInsert} ${rightCornerInsert}`;
    const cornerTwistFourTimes = `${cornerTwistTwice} ${cornerTwistTwice}`;
    // Six Righties restore the cube, so inverse pairs can be shown as forward Righties.
    const cornerTwistInverseAliases = {
        [inverseAlgorithm(cornerTwistTwice).join(" ")]: cornerTwistFourTimes,
        [inverseAlgorithm(cornerTwistFourTimes).join(" ")]: cornerTwistTwice
    };
    const cornerCycleMacros = [
        cornerCycleAlgorithm,
        `U ${cornerCycleAlgorithm} U'`,
        `U' ${cornerCycleAlgorithm} U`,
        `U2 ${cornerCycleAlgorithm} U2`
    ];
    const cornerTwistMacros = ["D", "D'", "D2", cornerTwistTwice, cornerTwistFourTimes];
    const tutorialPatternConfigs = {
        "white-cross": { piece: "edge", color: "white", goal: "exact", macros: daisySearchMoves },
        "yellow-cross": { piece: "edge", color: "yellow", goal: "oriented", macros: ["U", "U'", "U2", yellowCrossAlgorithm] },
        "yellow-corner-orientation": {
            piece: "corner",
            color: "yellow",
            goal: "exact",
            frameRotation: "x2",
            inverseMacroAliases: cornerTwistInverseAliases,
            macros: cornerTwistMacros
        },
        "place-corners": { piece: "corner", color: "yellow", goal: "positioned", macros: cornerCycleMacros },
        "yellow-edges": {
            piece: "edge",
            color: "yellow",
            goal: "exact",
            macros: ["U", "U'", "U2", yellowEdgeAlgorithm]
        }
    };

    function getTutorialPieceSpecs(state, config) {
        const white = faces.D.color;
        const yellow = faces.U.color;
        const faceForColor = new Map(Object.entries(faces).map(([face, definition]) => [definition.color, face]));
        const pieceStickerCount = config.piece === "edge" ? 2 : 3;
        const frameRotation = config.frameRotation ? parseMove(config.frameRotation) : null;
        if (config.frameRotation && !frameRotation) throw new Error(`Unsupported planner frame rotation ${config.frameRotation}.`);
        return state
            .filter(cubie => {
                if (Object.keys(cubie.stickers).length !== pieceStickerCount) return false;
                const colors = Object.values(cubie.stickers);
                return colors.includes(config.color === "white" ? white : yellow);
            })
            .sort((left, right) => left.id.localeCompare(right.id))
            .map(cubie => {
                const colors = Object.values(cubie.stickers);
                const markerColor = config.color === "white" ? white : yellow;
                const homePosition = [0, 0, 0];
                colors.forEach(color => {
                    const homeFace = faceForColor.get(color);
                    if (!homeFace) throw new Error(`Could not identify the home face for cubie color ${color}.`);
                    normals[homeFace].forEach((value, index) => { homePosition[index] += value; });
                });
                const markerFace = faceForColor.get(markerColor);
                const homeNormal = normals[markerFace];
                return {
                    id: cubie.id,
                    markerColor,
                    homePosition: frameRotation
                        ? rotateVector(homePosition, frameRotation.axis, frameRotation.quarterTurns)
                        : homePosition,
                    homeNormal: frameRotation
                        ? rotateVector(homeNormal, frameRotation.axis, frameRotation.quarterTurns)
                        : homeNormal
                };
            });
    }

    function buildPatternPlanner(config, pieces) {
        const positionDimensionCount = config.piece === "edge" ? 2 : 3;
        const positions = [];
        for (let x = -1; x <= 1; x++) {
            for (let y = -1; y <= 1; y++) {
                for (let z = -1; z <= 1; z++) {
                    if ([x, y, z].filter(value => value !== 0).length === positionDimensionCount) positions.push([x, y, z]);
                }
            }
        }
        const positionKey = position => position.join(",");
        const positionIndices = new Map(positions.map((position, index) => [positionKey(position), index]));
        const orientationVectors = positions.map(position => {
            const vectors = [];
            if (position[0] !== 0) vectors.push([position[0], 0, 0]);
            if (position[1] !== 0) vectors.push([0, position[1], 0]);
            if (position[2] !== 0) vectors.push([0, 0, position[2]]);
            return vectors;
        });
        const orientationCount = positionDimensionCount;
        const actions = [];
        const actionIndices = new Map();
        const inverseMacroAliases = config.inverseMacroAliases || {};
        config.macros.forEach(macro => {
            const tokens = macro.split(/\s+/).filter(Boolean);
            [tokens, inverseAlgorithm(tokens.join(" "))].forEach(action => {
                const actionKey = action.join(" ");
                const canonicalAction = (inverseMacroAliases[actionKey] || actionKey).split(/\s+/);
                const canonicalKey = canonicalAction.join(" ");
                if (actionIndices.has(canonicalKey)) return;
                actionIndices.set(canonicalKey, actions.length);
                actions.push(canonicalAction);
            });
        });
        const inverseActionIndices = actions.map(action => {
            const inverseKey = inverseAlgorithm(action.join(" ")).join(" ");
            return actionIndices.get(inverseMacroAliases[inverseKey] || inverseKey);
        });
        const transitions = new Uint8Array(positions.length * orientationCount * actions.length);

        for (let positionIndex = 0; positionIndex < positions.length; positionIndex++) {
            for (let orientation = 0; orientation < orientationCount; orientation++) {
                const stateIndex = positionIndex * orientationCount + orientation;
                actions.forEach((action, actionIndex) => {
                    let position = positions[positionIndex];
                    let stickerNormal = orientationVectors[positionIndex][orientation];
                    action.forEach(token => {
                        const move = parseMove(token);
                        const coordinateIndex = move.axis === "x" ? 0 : move.axis === "y" ? 1 : 2;
                        if (!move.layers.includes(position[coordinateIndex])) return;
                        position = rotateVector(position, move.axis, move.quarterTurns);
                        stickerNormal = rotateVector(stickerNormal, move.axis, move.quarterTurns);
                    });
                    const nextPositionIndex = positionIndices.get(positionKey(position));
                    const nextOrientation = orientationVectors[nextPositionIndex].findIndex(vector =>
                        vector.every((value, index) => value === stickerNormal[index])
                    );
                    transitions[stateIndex * actions.length + actionIndex] = nextPositionIndex * orientationCount + nextOrientation;
                });
            }
        }

        const goalStates = pieces.map(piece => {
            if (config.goal === "oriented" || config.goal === "positioned") return null;
            const positionIndex = positionIndices.get(positionKey(piece.homePosition));
            const orientation = orientationVectors[positionIndex].findIndex(vector =>
                vector.every((value, index) => value === piece.homeNormal[index])
            );
            return positionIndex * orientationCount + orientation;
        });
        const orientedGoalStates = config.goal === "oriented"
            ? positions
                .map((position, index) => ({ position, index }))
                .filter(({ position }) => position[1] === 1)
                .map(({ index }) => index * orientationCount + orientationVectors[index].findIndex(vector => vector[0] === 0 && vector[1] === 1 && vector[2] === 0))
            : null;
        const goalOptionsByPiece = config.goal === "oriented"
            ? pieces.map(() => orientedGoalStates)
            : config.goal === "positioned"
                ? pieces.map(piece => {
                    const positionIndex = positionIndices.get(positionKey(piece.homePosition));
                    return orientationVectors[positionIndex].map((_, orientation) =>
                        positionIndex * orientationCount + orientation
                    );
                })
                : null;
        const stateCount = 1 << 20;
        const parents = new Int32Array(stateCount);
        parents.fill(-1);
        const nextActions = new Int8Array(stateCount);
        nextActions.fill(-1);
        const queue = new Uint32Array(stateCount);
        let queueEnd = 0;

        function addGoalPermutations(depth, usedMask, key) {
            if (depth === pieces.length) {
                parents[key] = key;
                queue[queueEnd++] = key;
                return;
            }
            const options = goalOptionsByPiece ? goalOptionsByPiece[depth] : [goalStates[depth]];
            options.forEach((goalState, index) => {
                const goalOptionsAreUnique = config.goal === "oriented";
                if (goalOptionsAreUnique && (usedMask & (1 << index))) return;
                addGoalPermutations(
                    depth + 1,
                    goalOptionsAreUnique ? usedMask | (1 << index) : usedMask,
                    key | (goalState << (depth * 5))
                );
            });
        }
        addGoalPermutations(0, 0, 0);

        let queueStart = 0;
        while (queueStart < queueEnd) {
            const key = queue[queueStart++];
            const states = [
                key & 31,
                (key >>> 5) & 31,
                (key >>> 10) & 31,
                (key >>> 15) & 31
            ];
            for (let actionIndex = 0; actionIndex < actions.length; actionIndex++) {
                const nextKey = states.reduce((packedKey, state, pieceIndex) =>
                    packedKey | (transitions[state * actions.length + actionIndex] << (pieceIndex * 5)), 0);
                if (parents[nextKey] !== -1) continue;
                parents[nextKey] = key;
                nextActions[nextKey] = inverseActionIndices[actionIndex];
                queue[queueEnd++] = nextKey;
            }
        }
        return { positionIndices, orientationVectors, orientationCount, actions, parents, nextActions };
    }

    function getPatternStateIndices(state, pieces, tables, stepId) {
        const faceForColor = new Map(Object.entries(faces).map(([face, definition]) => [definition.color, face]));
        return pieces.map(piece => {
            const cubie = state.find(item => item.id === piece.id);
            const positionIndex = tables.positionIndices.get(`${cubie.x},${cubie.y},${cubie.z}`);
            const markerFace = Object.keys(cubie.stickers).find(face => cubie.stickers[face] === piece.markerColor);
            if (positionIndex === undefined || !markerFace || !faceForColor.has(piece.markerColor)) {
                throw new Error(`Could not locate a piece while planning ${stepId}.`);
            }
            const orientation = tables.orientationVectors[positionIndex].findIndex(vector =>
                vector.every((value, index) => value === normals[markerFace][index])
            );
            if (orientation < 0) throw new Error(`Could not determine a piece orientation while planning ${stepId}.`);
            return positionIndex * tables.orientationCount + orientation;
        });
    }

    function getPatternSolution(state, stepId) {
        const config = tutorialPatternConfigs[stepId];
        if (!config) throw new Error(`No beginner solving plan is configured for ${stepId}.`);
        const workingState = config.frameRotation ? cloneCubeState(state) : state;
        if (config.frameRotation) {
            const frameRotation = parseMove(config.frameRotation);
            if (!frameRotation || frameRotation.layers.length !== 3) {
                throw new Error(`Planner frame rotation ${config.frameRotation} must rotate the whole cube.`);
            }
            workingState.forEach(cubie => rotateCubie(cubie, frameRotation));
        }
        const pieces = getTutorialPieceSpecs(workingState, config);
        if (pieces.length !== 4) throw new Error(`Expected four pieces for ${stepId}, found ${pieces.length}.`);
        let tables = patternPlannerCache.get(stepId);
        if (!tables) {
            tables = buildPatternPlanner(config, pieces);
            patternPlannerCache.set(stepId, tables);
        }

        const stateIndices = getPatternStateIndices(workingState, pieces, tables, stepId);
        let key = stateIndices.reduce((packedKey, stateIndex, pieceIndex) =>
            packedKey | (stateIndex << (pieceIndex * 5)), 0);
        if (tables.parents[key] === -1) throw new Error(`Could not find a solution for the ${stepId} pieces.`);

        const moves = [];
        while (tables.parents[key] !== key) {
            const actionIndex = tables.nextActions[key];
            if (actionIndex < 0) throw new Error(`The ${stepId} solution path is incomplete.`);
            moves.push(...tables.actions[actionIndex]);
            key = tables.parents[key];
        }
        return moves.join(" ");
    }

    // Prefer no regrip, then a quarter turn, and only then a half turn.
    const tutorialYRotations = [[], ["y"], ["y'"], ["y2"]];

    function getTutorialReferenceRotation(state) {
        // Last-layer planners use the original color frame. Restore it once
        // after the middle layer, not after every individual insertion.
        const front = state.find(piece => Object.keys(piece.stickers).length === 1 &&
            Object.values(piece.stickers).includes(faces.F.color));
        return tutorialYRotations.find(tokens => {
            const center = cloneCubeState([front])[0];
            tokens.forEach(token => rotateCubie(center, parseMove(token)));
            return center.z === 1;
        });
    }

    function getNextWhiteCornerInsertion(state) {
        const white = faces.D.color;
        const corners = state.filter(piece => Object.keys(piece.stickers).length === 3 &&
            Object.values(piece.stickers).includes(white));
        const solved = (piece, cube) => Object.entries(piece.stickers).every(([face, color]) =>
            cube.some(center => Object.keys(center.stickers).length === 1 && center.stickers[face] === color));
        const placedCount = corners.filter(piece => solved(piece, state)).length;
        if (placedCount === 4) return null;
        const target = corners.find(piece => !solved(piece, state));
        const colors = Object.values(target.stickers).filter(color => color !== white);
        const centerIds = state.filter(piece => Object.keys(piece.stickers).length === 1 &&
            colors.includes(Object.values(piece.stickers)[0])).map(piece => piece.id);
        const names = colors.map(color => colorLabels[color]).join(" and ");
        const working = cloneCubeState(state);
        const moves = [], highlights = [];
        const apply = (cube, tokens) => tokens.forEach(token =>
            getAffectedCubies(cube, parseMove(token)).forEach(piece => rotateCubie(piece, parseMove(token))));
        const add = (tokens, message) => {
            const startIndex = moves.length;
            apply(working, tokens);
            moves.push(...tokens);
            if (tokens.length === 0) return;
            highlights.push({ startIndex, endIndex: moves.length, cornerId: target.id,
                colors, centerIds, message });
        };
        const findTarget = cube => cube.find(piece => piece.id === target.id);
        const home = cube => {
            const position = [0, 0, 0];
            cube.filter(piece => Object.keys(piece.stickers).length === 1 &&
                Object.values(target.stickers).includes(Object.values(piece.stickers)[0]))
                .forEach(center => { position[0] += center.x; position[1] += center.y; position[2] += center.z; });
            return position;
        };
        // Either visible front slot can eject a trapped corner without a regrip.
        if (target.y === -1) {
            const rotation = tutorialYRotations.find(tokens => {
                const copy = cloneCubeState(working); apply(copy, tokens);
                return findTarget(copy).z === 1;
            });
            add(rotation, `Find the glowing white–${names} corner. Bring it to the front before lifting it out.`);
            const right = findTarget(working).x === 1;
            add((right ? rightCornerInsert : leftCornerInsert).split(" "),
                `Lift this misplaced corner to the top with one complete ${right ? "Righty" : "Lefty"}.`);
        }
        // Compare only forward Righty/Lefty repetitions, never inverse triggers.
        const options = [];
        for (const rotation of tutorialYRotations) {
            for (const [side, algorithm, label] of [[1, rightCornerInsert, "Righty"], [-1, leftCornerInsert, "Lefty"]]) {
                const copy = cloneCubeState(working); apply(copy, rotation);
                const slot = home(copy);
                if (slot[0] !== side || slot[2] !== 1) continue;
                const alignment = [[], ["U"], ["U2"], ["U'"]].find(tokens => {
                    const aligned = cloneCubeState(copy); apply(aligned, tokens);
                    const piece = findTarget(aligned);
                    return piece.y === 1 && piece.x === side && piece.z === 1;
                });
                if (!alignment) continue;
                apply(copy, alignment);
                for (let count = 1; count <= 5; count++) {
                    apply(copy, algorithm.split(" "));
                    if (solved(findTarget(copy), copy)) {
                        options.push({ rotation, alignment, count, algorithm, label, side });
                        break;
                    }
                }
            }
        }
        options.sort((a, b) => a.rotation.length - b.rotation.length ||
            Number(a.rotation.includes("y2")) - Number(b.rotation.includes("y2")) || a.count - b.count);
        const choice = options[0];
        if (!choice) throw new Error("Could not align the white corner for a forward insertion.");
        const slotName = choice.side === 1 ? "front-right" : "front-left";
        add(choice.rotation, `Rotate the whole cube: show the ${names} centers and the ${slotName} slot at the front.`);
        add(choice.alignment, `Turn only the top: put the glowing corner above the slot between the glowing ${names} centers.`);
        for (let count = 0; count < choice.count; count++) {
            add(choice.algorithm.split(" "), `${choice.label} ${count + 1} of ${choice.count}: insert the glowing white–${names} corner at ${slotName}. Finish all four moves.`);
        }
        return { cornerId: target.id, moves: moves.join(" "), highlights,
            algorithm: choice.label, repetitions: choice.count, slotName };
    }

    function getNextMiddleInsertion(state) {
        const solved = (piece, cube) => Object.entries(piece.stickers).every(([face, color]) =>
            cube.some(center => Object.keys(center.stickers).length === 1 && center.stickers[face] === color));
        const edges = state.filter(piece => Object.keys(piece.stickers).length === 2 &&
            !Object.values(piece.stickers).some(color => color === faces.D.color || color === faces.U.color));
        const unsolved = edges.filter(piece => !solved(piece, state));
        if (!unsolved.length) return null;
        const target = unsolved.find(piece => piece.y === 1) || unsolved[0];
        const colors = Object.values(target.stickers);
        const names = colors.map(color => colorLabels[color]).join(" and ");
        const centerIds = state.filter(piece => Object.keys(piece.stickers).length === 1 &&
            colors.includes(Object.values(piece.stickers)[0])).map(piece => piece.id);
        const working = cloneCubeState(state);
        const moves = [], highlights = [];
        const apply = (cube, tokens) => tokens.forEach(token =>
            getAffectedCubies(cube, parseMove(token)).forEach(piece => rotateCubie(piece, parseMove(token))));
        const add = (tokens, message) => {
            const startIndex = moves.length;
            apply(working, tokens);
            moves.push(...tokens);
            if (tokens.length === 0) return;
            highlights.push({ startIndex, endIndex: moves.length, pieceId: target.id, colors, centerIds, message });
        };
        if (target.y === 0) {
            const rotation = tutorialYRotations.find(tokens => {
                const copy = cloneCubeState(working); apply(copy, tokens);
                const piece = copy.find(piece => piece.id === target.id);
                return piece.z === 1;
            });
            add(rotation, `Bring the glowing ${names} edge to the front so you can see it come out.`);
            const right = working.find(piece => piece.id === target.id).x === 1;
            add((right ? rightMiddleInsert : leftMiddleInsert).split(" "),
                "Lift this misplaced middle edge into the top layer; the white layer will be restored by the complete algorithm.");
        }
        let choice = null;
        for (const rotation of tutorialYRotations) {
            for (const alignment of [[], ["U"], ["U2"], ["U'"]]) {
                const copy = cloneCubeState(working); apply(copy, rotation); apply(copy, alignment);
                const edge = copy.find(piece => piece.id === target.id);
                const front = copy.find(piece => Object.keys(piece.stickers).length === 1 && piece.stickers.F);
                if (edge.z !== 1 || edge.y !== 1 || edge.stickers.F !== front.stickers.F) continue;
                const side = copy.find(piece => Object.keys(piece.stickers).length === 1 && Object.values(piece.stickers).includes(edge.stickers.U));
                if (!side || Math.abs(side.x) !== 1) continue;
                choice = { rotation, alignment, side: side.x };
                break;
            }
            if (choice) break;
        }
        if (!choice) throw new Error("Could not align a middle-layer edge above its matching front center.");
        const slotName = choice.side === 1 ? "front-right" : "front-left";
        add(choice.rotation, `Face the glowing ${names} centers: the destination is the ${slotName} middle slot.`);
        add(choice.alignment, `Align the glowing edge's front sticker with its matching center. Its top color points to the ${slotName} slot.`);
        add((choice.side === 1 ? rightMiddleInsert : leftMiddleInsert).split(" "),
            `Insert only the ${names} edge at ${slotName}. Watch the glowing piece move into the slot between its two matching centers.`);
        if (edges.every(piece => solved(working.find(item => item.id === piece.id), working))) {
            add(getTutorialReferenceRotation(working),
                "All middle edges are solved. Restore the reference orientation for the next stage.");
        }
        return { colors, placedCount: edges.length - unsolved.length, moves: moves.join(" "), highlights };
    }

    function getBeginnerDemoAlgorithm(step) {
        if (step.id === "middle-layer") return getNextMiddleInsertion(cubies)?.moves || "";
        if (step.id === "daisy") return getDaisySolution(cubies);
        if (step.id === "white-cross") return getWhiteCrossDemoPlan(cubies).moves;
        if (step.id === "white-corners") {
            const cornerPlan = getNextWhiteCornerInsertion(cubies);
            return cornerPlan ? cornerPlan.moves : "";
        }
        const solution = getPatternSolution(cubies, step.id);
        if (step.id !== "yellow-corner-orientation" || !solution) return solution;
        return `x2 ${solution} x2`;
    }

    function renderBeginnerStepList() {
        const container = document.getElementById("beginner-step-list");
        container.replaceChildren();
        beginnerSteps.forEach((step, index) => {
            const button = document.createElement("button");
            button.className = "step-card";
            button.type = "button";
            button.setAttribute("aria-current", index === activeBeginnerStep ? "step" : "false");

            const top = document.createElement("span");
            top.className = "step-card-top";
            const number = document.createElement("span");
            number.textContent = `STEP ${String(index + 1).padStart(2, "0")}`;
            const stage = document.createElement("span");
            stage.textContent = index < 2 ? "White layer" : index < 4 ? "First 2 layers" : "Last layer";
            const title = document.createElement("strong");
            title.textContent = step.shortTitle;
            const summary = document.createElement("small");
            summary.textContent = step.title;
            top.append(number, stage);
            button.append(top, title, summary);
            button.addEventListener("click", () => selectBeginnerStep(index));
            container.appendChild(button);
        });
    }

    function selectBeginnerStep(index) {
        if (tutorialMode && (busy || moveQueue.length > 0)) {
            cubeStatus.textContent = "Wait for the current turns to finish.";
            return;
        }
        if (!Number.isInteger(index) || index < 0 || index >= beginnerSteps.length) return;
        if (index > activeBeginnerStep + 1) {
            cubeStatus.textContent = "Complete one step at a time.";
            return;
        }
        if (index > activeBeginnerStep && getBeginnerDemoAlgorithm(beginnerSteps[activeBeginnerStep])) {
            cubeStatus.textContent = `Finish ${beginnerSteps[activeBeginnerStep].shortTitle} before moving on.`;
            return;
        }
        activeBeginnerStep = index;
        renderBeginnerStepList();
        if (tutorialMode) loadBeginnerDemo();
    }

    function loadCornerPracticeDemo(plan) {
        const practice = document.getElementById("corner-practice");
        practice.hidden = activeBeginnerStep !== beginnerSteps.findIndex(step => step.id === "white-corners");
        if (cornerLoopTimer !== null) window.clearTimeout(cornerLoopTimer);
        cornerLoopTimer = null;

        const title = document.getElementById("corner-practice-title");
        const description = document.getElementById("corner-practice-description");
        if (!plan) {
            title.textContent = "White corners complete";
            description.textContent = "The white corners are complete. The Right alg and Left alg cards above show the two reusable insertions.";
            return;
        }

        const target = cubies.find(cubie => cubie.id === plan.cornerId);
        const whiteStickerFace = Object.keys(target.stickers).find(face => target.stickers[face] === faces.D.color);
        const faceNames = { U: "up", D: "down", L: "left", R: "right", F: "front", B: "back" };
        const layer = target.y === 1 ? "top" : "bottom";
        const whiteColor = faces.D.color;
        const cornerColors = Object.values(target.stickers).filter(color => color !== whiteColor);
        const colorNames = cornerColors.map(color => colorLabels[color] || color).join(" and ");
        title.textContent = `Insert the white + ${colorNames} corner`;
        description.textContent = `Find the white, ${colorNames} corner in the ${layer} layer (white currently faces ${faceNames[whiteStickerFace]}). Its two non-white stickers and the matching ${colorNames} centers glow on the main cube. Play the solution to bring its slot to the ${plan.slotName}, align the corner above those centers, then insert with ${plan.repetitions} complete ${plan.algorithm} algorithm${plan.repetitions === 1 ? "" : "s"}.`;
        startCornerLoop();
    }

    function startCornerLoop() {
        const rightMoves = ["R", "U", "R'", "U'"];
        const leftMoves = ["L'", "U'", "L", "U"];
        let moveIndex = 0;
        cornerMiniStates.right = createSolvedCubeState();
        cornerMiniStates.left = createSolvedCubeState();
        renderMiniCube(document.getElementById("corner-mini-right"), cornerMiniStates.right);
        renderMiniCube(document.getElementById("corner-mini-left"), cornerMiniStates.left);
        document.querySelectorAll(".corner-algorithm-card").forEach(card => card.classList.add("is-playing"));
        const showMove = () => {
            document.querySelectorAll("[data-loop-move]").forEach(element => {
                element.classList.toggle("is-active", element.dataset.loopMove === rightMoves[moveIndex]);
            });
            document.getElementById("corner-loop-move").textContent = rightMoves[moveIndex].replace("'", "′");
            document.querySelector('[data-corner-move="right"]').textContent = rightMoves[moveIndex].replace("'", "′");
            document.querySelector('[data-corner-move="left"]').textContent = leftMoves[moveIndex].replace("'", "′");
            document.getElementById("corner-loop-caption").textContent = `Righty: ${rightMoves.map(move => move.replace("'", "′")).join(" ")} · Lefty: ${leftMoves.map(move => move.replace("'", "′")).join(" ")}`;
        };
        const playMove = () => {
            const rightMove = rightMoves[moveIndex];
            const leftMove = leftMoves[moveIndex];
            showMove();
            animateMiniMove("right", rightMove, () => {
                animateMiniMove("left", leftMove, () => {
                    moveIndex = (moveIndex + 1) % rightMoves.length;
                    cornerLoopTimer = window.setTimeout(playMove, matchMedia("(prefers-reduced-motion: reduce)").matches ? 120 : 220);
                });
            });
        };
        playMove();
    }

    function renderMiniCube(root, state) {
        root.replaceChildren();
        state.forEach(cubie => {
            const element = document.createElement("div");
            element.className = "cubie";
            cubie.element = element;
            element.style.transform = `translate(-50%, -50%) translate3d(${cubie.x * 19}px, ${-cubie.y * 19}px, ${cubie.z * 19}px)`;
            Object.entries(cubie.stickers).forEach(([face, color]) => {
                const sticker = document.createElement("i");
                sticker.className = `sticker sticker-${face}`;
                sticker.style.backgroundColor = color;
                sticker.setAttribute("aria-hidden", "true");
                element.appendChild(sticker);
            });
            root.appendChild(element);
        });
    }

    function animateMiniMove(side, token, onComplete) {
        const state = cornerMiniStates[side];
        const move = parseMove(token);
        const selected = getAffectedCubies(state, move);
        const root = document.getElementById(`corner-mini-${side}`);
        const layer = document.createElement("div");
        layer.className = "corner-mini-turn-layer";
        root.appendChild(layer);
        selected.forEach(cubie => layer.appendChild(cubie.element));
        const cssQuarterTurns = move.axis === "y" ? move.quarterTurns : -move.quarterTurns;
        layer.style.transform = "rotateX(0deg)";
        requestAnimationFrame(() => {
            layer.style.transform = `rotate${move.axis.toUpperCase()}(${cssQuarterTurns * 90}deg)`;
        });
        window.setTimeout(() => {
            selected.forEach(cubie => rotateCubie(cubie, move));
            renderMiniCube(root, state);
            onComplete();
        }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 30 : 480);
    }

    function loadBeginnerDemo(preserveCompletedMoves = false) {
        if (busy || moveQueue.length > 0) {
            cubeStatus.textContent = "Wait for the current turns to finish.";
            return;
        }
        const step = beginnerSteps[activeBeginnerStep];
        const whiteCrossPlan = step.id === "white-cross" ? getWhiteCrossDemoPlan(cubies) : null;
        const cornerPlan = step.id === "white-corners" ? getNextWhiteCornerInsertion(cubies) : null;
        const middlePlan = step.id === "middle-layer" ? getNextMiddleInsertion(cubies) : null;
        tutorialHighlightSegments = whiteCrossPlan ? whiteCrossPlan.highlights : cornerPlan ? cornerPlan.highlights : middlePlan ? middlePlan.highlights : [];
        const nextSequence = whiteCrossPlan
            ? whiteCrossPlan.moves
            : step.id === "white-corners"
                ? cornerPlan ? cornerPlan.moves : ""
            : step.id === "middle-layer"
                ? middlePlan ? middlePlan.moves : ""
            : getBeginnerDemoAlgorithm(step);
        const completedTokens = tutorialMoveTokens;
        const completedIndex = tutorialMoveIndex;
        if (preserveCompletedMoves && !nextSequence && completedTokens.length > 0 && completedIndex === completedTokens.length) {
            tutorialMoveTokens = completedTokens;
            tutorialMoveIndex = completedIndex;
            activeAlgorithmSequence = completedTokens.join(" ");
        } else {
            activeAlgorithmSequence = nextSequence;
            tutorialMoveTokens = activeAlgorithmSequence.trim().split(/\s+/).filter(Boolean);
            tutorialMoveIndex = 0;
        }
        updateTutorialHighlights();
        loadCornerPracticeDemo(cornerPlan);
        renderCubeViews();

        document.getElementById("tutorial-demo-step").textContent =
            `STEP ${String(activeBeginnerStep + 1).padStart(2, "0")} / ${String(beginnerSteps.length).padStart(2, "0")}`;
        document.getElementById("tutorial-demo-title").textContent = step.title;
        document.getElementById("tutorial-demo-description").textContent = step.description;
        if (middlePlan) {
            const names = middlePlan.colors.map(color => colorLabels[color]).join(" and ");
            document.getElementById("tutorial-demo-description").textContent = `${middlePlan.placedCount} of 4 middle edges solved. Next: the ${names} edge. Play this insertion to solve only this edge; the next pair will be highlighted afterward.`;
        }
        document.getElementById("tutorial-demo-tip").textContent = step.tip;
        document.getElementById("tutorial-demo-moves").textContent = tutorialMoveTokens.join(" ").replace(/'/g, "′");
        document.getElementById("tutorial-demo-move-label").textContent = middlePlan ? "Moves for this edge pair" : "Moves for this step";
        document.getElementById("tutorial-previous").disabled = activeBeginnerStep === 0;
        document.getElementById("tutorial-next").disabled = activeBeginnerStep === beginnerSteps.length - 1;
        document.getElementById("tutorial-scramble").hidden = step.id !== "daisy";
        updateTutorialMoveControls();
        cubeStatus.textContent = nextSequence ? `${step.shortTitle} demo ready` : `${step.shortTitle} complete`;
    }

    function startBeginnerTutorial(newScramble) {
        if (busy || moveQueue.length > 0) {
            cubeStatus.textContent = "Wait for the current turns to finish.";
            return;
        }
        if (newScramble) beginnerDaisyScramble = createBeginnerScramble();
        activeBeginnerStep = 0;
        moveQueue.length = 0;
        pendingCase = null;
        isPlayingAlgorithm = false;
        isPlayingBeginnerStage = false;
        isPlayingTutorialPlayback = false;
        preserveCompletedTutorialMoves = false;
        tutorialMoveTokens = [];
        tutorialMoveIndex = 0;
        tutorialHighlightSegments = [];
        activeTutorialHighlight = null;
        cubeRoot.replaceChildren();
        makeCube();
        beginnerDaisyScramble.forEach(applyMoveToState);
        casePermutationArrows = [];
        viewRotation.x = defaultViewRotation.x;
        viewRotation.y = defaultViewRotation.y;
        viewRotation.z = 0;
        viewAlignment = { x: 0, y: 0, z: 0 };
        updateCubeView();
        renderCubeViews();
        renderBeginnerStepList();
        loadBeginnerDemo();
    }

    function openBeginnerDemo() {
        window.location.hash = "beginner";
    }

    function stopPlayback() {
        playbackGeneration++;
        moveQueue.length = 0;
        pendingCase = null;
        busy = false;
        isPlayingAlgorithm = false;
        isPlayingBeginnerStage = false;
        isPlayingTutorialPlayback = false;
        preserveCompletedTutorialMoves = false;
        tutorialHighlightSegments = [];
        activeTutorialHighlight = null;
        if (cornerLoopTimer !== null) window.clearTimeout(cornerLoopTimer);
        cornerLoopTimer = null;
    }

    function enterBeginnerPage() {
        if (tutorialMode) return;
        stopPlayback();
        if (caseDialog.open) caseDialog.close();
        tutorialMode = true;
        const workspace = document.getElementById("cube-workspace");
        document.getElementById("beginner-workspace").appendChild(workspace);
        workspace.classList.remove("cross-mode");
        workspace.classList.add("tutorial-mode");
        document.getElementById("tutorial-cube-guide").hidden = false;
        document.getElementById("case-dialog-title").textContent = "Beginner tutorial";
        document.getElementById("cube-title").textContent = "Beginner tutorial cube";
        document.getElementById("cube-workspace").setAttribute("aria-label", "Beginner tutorial and 3D cube");
        startBeginnerTutorial(true);
    }

    function leaveBeginnerPage() {
        if (!tutorialMode) return;
        stopPlayback();
        tutorialMode = false;
        const workspace = document.getElementById("cube-workspace");
        workspace.classList.remove("tutorial-mode");
        caseDialog.appendChild(workspace);
        document.getElementById("tutorial-cube-guide").hidden = true;
        document.getElementById("case-dialog-title").textContent = "Case and cube";
        document.getElementById("cube-title").textContent = "Case on the cube";
        workspace.setAttribute("aria-label", "Algorithm case and 3D cube");
        if (selectedCase) loadCase(selectedCase, selectedAlgorithmIndex);
    }

    function scrambleBeginnerDaisyDemo() {
        startBeginnerTutorial(true);
    }

    function renderCaseGrid() {
        const query = document.getElementById("case-search").value.trim().toLowerCase();
        caseGrid.dataset.category = activeCategory;
        const visibleCases = cases.filter(caseItem => {
            const solutionText = caseItem.solutions.map(solution => solution.moves).join(" ");
            const text = `${caseItem.name} ${caseItem.kicker} ${caseItem.description} ${solutionText}`.toLowerCase();
            return caseItem.category === activeCategory && text.includes(query);
        });
        caseGrid.replaceChildren();
        if (visibleCases.length === 0) {
            const empty = document.createElement("p");
            empty.className = "empty-cases";
            empty.textContent = "No cases match that search.";
            caseGrid.appendChild(empty);
            return;
        }
        visibleCases.forEach(caseItem => {
            const card = document.createElement("article");
            const canTrackLearning = caseItem.category !== "CROSS";
            const learningStatus = canTrackLearning ? getCaseLearningStatus(caseItem) : "not-seen";
            card.className = `case-card${learningStatus === "known" ? " is-solved" : learningStatus === "learning" ? " is-learning" : ""}`;
            card.dataset.caseId = caseItem.id;
            card.classList.toggle("is-selected", selectedCase !== null && selectedCase.id === caseItem.id);
            const openButton = document.createElement("button");
            openButton.type = "button";
            openButton.className = "case-card-open";
            openButton.setAttribute("aria-label", `Open ${caseItem.name} animation`);

            const meta = document.createElement("span");
            meta.className = "case-card-meta";
            meta.innerHTML = `<span>${caseItem.category}</span><span>${caseItem.kicker.split("·")[0].trim()}</span>`;
            const titleRow = document.createElement("div");
            titleRow.className = "case-card-title-row";
            const preview = document.createElement("div");
            preview.className = `case-card-preview ${caseItem.category.toLowerCase()}`;
            preview.setAttribute("aria-hidden", "true");
            preview.appendChild(createCasePatternGrid(caseItem, getCasePreviewState(caseItem)));
            const title = document.createElement("strong");
            title.className = "case-card-title";
            title.textContent = caseItem.name;
            titleRow.append(preview, title);
            const pattern = document.createElement("span");
            pattern.className = "case-card-pattern";
            pattern.textContent = caseItem.recognition;
            const algorithm = document.createElement("code");
            algorithm.className = "case-card-alg";
            const turnCount = getPreparedCase(caseItem, getPreferredSolutionIndex(caseItem)).algorithm.trim().split(/\s+/).length;
            algorithm.textContent = caseItem.category === "CROSS"
                ? caseItem.solutions[0].moves : `${turnCount} ${turnCount === 1 ? "turn" : "turns"}`;
            const completion = document.createElement("span");
            completion.className = "case-card-completion";
            completion.textContent = learningStatus === "known" ? "Solved · Know one solution" : "Learning";
            completion.hidden = learningStatus === "not-seen";
            openButton.append(meta, titleRow);
            if (caseItem.category !== "CROSS") openButton.appendChild(pattern);
            openButton.appendChild(algorithm);
            if (canTrackLearning) openButton.appendChild(completion);
            openButton.addEventListener("click", () => {
                loadCase(caseItem);
                caseDialog.showModal();
            });
            card.appendChild(openButton);
            if (canTrackLearning) {
                const quickStatus = document.createElement("button");
                quickStatus.type = "button";
                quickStatus.className = `case-quick-status ${learningStatus}`;
                quickStatus.textContent = learningStatus === "known" ? "✓ Learned" : learningStatus === "learning" ? "I know this" : "Start learning";
                const action = learningStatus === "known" ? "Reset learning status" : learningStatus === "learning" ? "I know this — mark as learned" : "Start learning";
                quickStatus.setAttribute("aria-label", `${action}: ${caseItem.name}`);
                quickStatus.title = action;
                quickStatus.addEventListener("click", () => {
                    if (learningStatus === "known") {
                        caseItem.solutions.forEach((_, index) => saveAlgorithmLearningState(caseItem, index, "not-seen"));
                    } else {
                        const learningIndex = caseItem.solutions.findIndex((_, index) => getAlgorithmLearningState(caseItem, index).id === "learning");
                        saveAlgorithmLearningState(caseItem, learningIndex < 0 ? 0 : learningIndex, learningStatus === "learning" ? "known" : "learning");
                    }
                    if (selectedCase?.id === caseItem.id) renderAlgorithmLearningStatuses(caseItem, selectedAlgorithmIndex);
                    renderCaseGrid();
                    caseGrid.querySelector(`[data-case-id="${caseItem.id}"] .case-quick-status`)?.focus();
                });
                card.appendChild(quickStatus);
            }
            caseGrid.appendChild(card);
        });
    }

    function setCategory(category) {
        activeCategory = category;
        const stageCopy = {
            CROSS: ["Step 1 · Cross", ""],
            F2L: ["Step 2 · First two layers", "Pair a white corner with its matching edge, then insert them together. Start slowly and look for your next pair as you finish the current one."],
            OLL: ["Step 3 · Orient the last layer", "Match the yellow pattern, then orient the last layer without disturbing your solved first two layers."],
            PLL: ["Step 4 · Permute the last layer", "Recognize the side-color pattern and move the final pieces into place to finish your solve."]
        };
        document.getElementById("cfop-stage-title").textContent = stageCopy[category][0];
        document.getElementById("cfop-stage-copy").textContent = stageCopy[category][1];
        document.getElementById("cfop-stage-copy").hidden = category === "CROSS";
        document.querySelectorAll(".case-tab").forEach(tab => {
            const isActive = tab.dataset.category === category;
            tab.classList.toggle("active", isActive);
            tab.setAttribute("aria-pressed", String(isActive));
        });
        document.getElementById("case-search").value = "";
        renderCaseGrid();
        const firstCase = cases.find(caseItem => caseItem.category === category);
        if (firstCase) loadCase(firstCase);
    }

    document.querySelectorAll(".case-tab").forEach(tab => {
        tab.addEventListener("click", () => { window.location.hash = `cfop/${tab.dataset.category.toLowerCase()}`; });
    });
    function showPage() {
        const route = window.location.hash.slice(1).toLowerCase();
        const isBeginner = route === "beginner";
        const isCfop = route.startsWith("cfop") || ["case-library", "algorithms"].includes(route);
        if (!isBeginner) leaveBeginnerPage();
        document.getElementById("home").hidden = isCfop || isBeginner;
        document.getElementById("case-library").hidden = !isCfop;
        document.getElementById("beginner-page").hidden = !isBeginner;
        document.querySelectorAll("[data-nav]").forEach(link => {
            if (link.dataset.nav === (isBeginner ? "beginner" : isCfop ? "cfop" : "home")) link.setAttribute("aria-current", "page");
            else link.removeAttribute("aria-current");
        });
        if (isBeginner) enterBeginnerPage();
        if (isCfop) {
            const requested = route.split("/")[1]?.toUpperCase();
            setCategory(["CROSS", "F2L", "OLL", "PLL"].includes(requested) ? requested : activeCategory);
        }
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    window.addEventListener("hashchange", showPage);
    document.getElementById("home-beginner").addEventListener("click", openBeginnerDemo);
    document.getElementById("algorithm-choice").addEventListener("change", event => {
        const solutionIndex = Number(event.currentTarget.value);
        if (selectedCase && Number.isInteger(solutionIndex) && selectedCase.solutions[solutionIndex]) {
            rememberAlgorithmSelection(selectedCase, solutionIndex);
            loadCase(selectedCase, solutionIndex);
            renderCaseGrid();
        }
    });
    document.getElementById("apply-custom-algorithm").addEventListener("click", applyCustomAlgorithm);
    document.getElementById("delete-custom-algorithm").addEventListener("click", deleteCustomAlgorithm);
    document.getElementById("custom-algorithm-input").addEventListener("keydown", event => {
        if (event.key === "Enter") {
            event.preventDefault();
            applyCustomAlgorithm();
        }
    });
    document.getElementById("turn-gap").addEventListener("input", event => {
        document.getElementById("turn-gap-value").textContent = `${event.currentTarget.value} ms`;
    });
    const tutorialDelayInput = document.getElementById("tutorial-move-delay");
    const tutorialDelayEnabled = document.getElementById("tutorial-delay-enabled");
    function updateTutorialDelayControl() {
        tutorialDelayInput.disabled = !tutorialDelayEnabled.checked;
        document.getElementById("tutorial-delay-value").textContent =
            tutorialDelayEnabled.checked ? `${tutorialDelayInput.value} ms` : "Off";
    }
    tutorialDelayInput.addEventListener("input", updateTutorialDelayControl);
    tutorialDelayEnabled.addEventListener("change", updateTutorialDelayControl);
    updateTutorialDelayControl();
    document.getElementById("previous-case").addEventListener("click", () => navigateCase(-1));
    document.getElementById("next-case").addEventListener("click", () => navigateCase(1));
    document.getElementById("case-search").addEventListener("input", renderCaseGrid);
    document.getElementById("close-case-dialog").addEventListener("click", () => caseDialog.close());
    document.getElementById("open-beginner-tutorial").addEventListener("click", openBeginnerDemo);
    document.getElementById("tutorial-previous").addEventListener("click", () => selectBeginnerStep(activeBeginnerStep - 1));
    document.getElementById("tutorial-next").addEventListener("click", () => selectBeginnerStep(activeBeginnerStep + 1));
    document.getElementById("tutorial-play").addEventListener("click", () => {
        const remainingMoves = tutorialMoveTokens.slice(tutorialMoveIndex);
        if (remainingMoves.length === 0) {
            cubeStatus.textContent = `${beginnerSteps[activeBeginnerStep].shortTitle} is already complete.`;
            return;
        }
        isPlayingBeginnerStage = tutorialMode;
        isPlayingTutorialPlayback = tutorialMode;
        preserveCompletedTutorialMoves = false;
        enqueue(remainingMoves.join(" "));
    });
    document.getElementById("tutorial-move-back").addEventListener("click", () => stepTutorialMove(-1));
    document.getElementById("tutorial-move-next").addEventListener("click", () => stepTutorialMove(1));
    document.getElementById("tutorial-reset").addEventListener("click", () => startBeginnerTutorial(false));
    document.getElementById("tutorial-scramble").addEventListener("click", scrambleBeginnerDaisyDemo);
    document.querySelectorAll(".move-button").forEach(button => button.addEventListener("click", () => {
        if (tutorialMode) {
            isPlayingBeginnerStage = true;
            isPlayingTutorialPlayback = false;
            preserveCompletedTutorialMoves = false;
        }
        enqueue(button.dataset.move);
    }));
    function updateCubeView() {
        cubeOrbit.style.transform = `rotateX(${viewRotation.x}deg) rotateY(${viewRotation.y}deg) rotateZ(${viewRotation.z || 0}deg) rotateX(${viewAlignment.x}deg) rotateY(${viewAlignment.y}deg) rotateZ(${viewAlignment.z}deg)`;
    }

    function rotateCubeView(deltaX, deltaY) {
        viewRotation.x += deltaX;
        viewRotation.y += deltaY;
        updateCubeView();
    }

    document.getElementById("rotate-cube-left").addEventListener("click", () => rotateCubeView(0, -90));
    document.getElementById("rotate-cube-right").addEventListener("click", () => rotateCubeView(0, 90));
    document.getElementById("rotate-cube-up").addEventListener("click", () => rotateCubeView(90, 0));
    document.getElementById("rotate-cube-down").addEventListener("click", () => rotateCubeView(-90, 0));
    document.getElementById("reset-cube-view").addEventListener("click", () => {
        const startingView = !tutorialMode && selectedCase
            ? getAlgorithmStartingView(selectedCase.solutions[selectedAlgorithmIndex].moves, selectedCase, selectedAlgorithmIndex)
            : { ...defaultViewRotation, z: 0 };
        Object.assign(viewRotation, { x: startingView.x, y: startingView.y, z: startingView.z });
        updateCubeView();
    });

    let activePointer = null;
    cubeStage.addEventListener("pointerdown", event => {
        if (event.button !== 0 || activePointer !== null) return;
        activePointer = {
            id: event.pointerId,
            x: event.clientX,
            y: event.clientY,
            viewX: viewRotation.x,
            viewY: viewRotation.y
        };
        cubeStage.setPointerCapture(event.pointerId);
        cubeStage.classList.add("is-dragging");
    });
    cubeStage.addEventListener("pointermove", event => {
        if (!activePointer || event.pointerId !== activePointer.id) return;
        viewRotation.x = activePointer.viewX - (event.clientY - activePointer.y) * 0.5;
        viewRotation.y = activePointer.viewY + (event.clientX - activePointer.x) * 0.5;
        updateCubeView();
    });
    function finishCubeViewDrag(event) {
        if (!activePointer || event.pointerId !== activePointer.id) return;
        activePointer = null;
        cubeStage.classList.remove("is-dragging");
    }
    cubeStage.addEventListener("pointerup", finishCubeViewDrag);
    cubeStage.addEventListener("pointercancel", finishCubeViewDrag);
    document.getElementById("play-algorithm").addEventListener("click", () => {
        if (selectedCase && !pendingCase) {
            isPlayingAlgorithm = true;
            enqueue(activeAlgorithmSequence);
        }
    });
    document.getElementById("reset-cube").addEventListener("click", () => {
        if (selectedCase) loadCase(selectedCase, selectedAlgorithmIndex);
    });

    makeCube();
    renderBeginnerStepList();
    renderCaseGrid();
    loadCase(cases.find(caseItem => caseItem.id === "cross-top"));
    showPage();
    const account = window.CUBE_CLUB_ACCOUNT;
    if (account && typeof account.onSessionChange === "function") {
        account.onSessionChange(handleAccountSessionChange);
    }
    window.addEventListener("resize", () => {
        if (!busy && moveQueue.length === 0) cubies.forEach(drawCubie);
    });
})();
