// Main algorithms: https://jperm.net/algs/oll and https://jperm.net/algs/pll
// Alternatives: highest community-voted distinct sequences on SpeedCubeDB, checked 2026-11-28.
// Votes measure community preference, not global usage. Equivalent adjacent turns and
// leading/trailing cube rotations are ignored when excluding duplicate sequences.
window.CUBE_ALGORITHM_VARIANTS = {
    "oll-01": [
        {
            "label": "J Perm",
            "moves": "R U2 R' R' F R F' U2 R' F R F'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-01:0:R U2 R' R' F R F' U2 R' F R F'",
            "legacyLearningKey": "oll-01:0:R U2 R' R' F R F' U2 R' F R F'"
        },
        {
            "label": "Community alternative 1",
            "moves": "y R U' R2 D' r U' r' D R2 U R'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_1",
            "communityVotes": 34,
            "communityRank": 2,
            "learningKey": "oll-01:community:y R U' R2 D' r U' r' D R2 U R'"
        },
        {
            "label": "Community alternative 2",
            "moves": "f R U R' U' R f' U' r' U' R U M'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_1",
            "communityVotes": 12,
            "communityRank": 3,
            "learningKey": "oll-01:community:f R U R' U' R f' U' r' U' R U M'"
        }
    ],
    "oll-02": [
        {
            "label": "J Perm",
            "moves": "r U r' U2 r U2 R' U2 R U' r'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-02:0:r U r' U2 r U2 R' U2 R U' r'",
            "legacyLearningKey": "oll-02:0:r U r' U2 r U2 R' U2 R U' r'"
        },
        {
            "label": "Community alternative 1",
            "moves": "y' R U' R2 D' r U r' D R2 U R'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_2",
            "communityVotes": 90,
            "communityRank": 1,
            "learningKey": "oll-02:community:y' R U' R2 D' r U r' D R2 U R'"
        },
        {
            "label": "Community alternative 2",
            "moves": "F R U R' U' S R U R' U' f'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_2",
            "communityVotes": 68,
            "communityRank": 2,
            "learningKey": "oll-02:community:F R U R' U' S R U R' U' f'"
        }
    ],
    "oll-03": [
        {
            "label": "J Perm",
            "moves": "r' R2 U R' U r U2 r' U M'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-03:0:r' R2 U R' U r U2 r' U M'",
            "legacyLearningKey": "oll-03:0:r' R2 U R' U r U2 r' U M'"
        },
        {
            "label": "Community alternative 1",
            "moves": "y' f R U R' U' f' U' F R U R' U' F'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_3",
            "communityVotes": 43,
            "communityRank": 1,
            "learningKey": "oll-03:2:y' f R U R' U' f' U' F R U R' U' F'",
            "legacyLearningKey": "oll-03:2:y' f R U R' U' f' U' F R U R' U' F'"
        },
        {
            "label": "Community alternative 2",
            "moves": "y R' F2 R2 U2 R' F R U2 R2 F2 R",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_3",
            "communityVotes": 37,
            "communityRank": 2,
            "learningKey": "oll-03:community:y R' F2 R2 U2 R' F R U2 R2 F2 R"
        }
    ],
    "oll-04": [
        {
            "label": "J Perm",
            "moves": "M U' r U2 r' U' R U' R' M'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-04:0:M U' r U2 r' U' R U' R' M'",
            "legacyLearningKey": "oll-04:0:M U' r U2 r' U' R U' R' M'"
        },
        {
            "label": "Community alternative 1",
            "moves": "y' R' F2 R2 U2 R' F' R U2 R2 F2 R",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_4",
            "communityVotes": 43,
            "communityRank": 1,
            "learningKey": "oll-04:community:y' R' F2 R2 U2 R' F' R U2 R2 F2 R"
        },
        {
            "label": "Community alternative 2",
            "moves": "y' f R U R' U' f' U F R U R' U' F'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_4",
            "communityVotes": 28,
            "communityRank": 2,
            "learningKey": "oll-04:2:y' f R U R' U' f' U F R U R' U' F'",
            "legacyLearningKey": "oll-04:2:y' f R U R' U' f' U F R U R' U' F'"
        }
    ],
    "oll-05": [
        {
            "label": "J Perm",
            "moves": "l' U2 L U L' U l",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-05:0:l' U2 L U L' U l",
            "legacyLearningKey": "oll-05:0:l' U2 L U L' U l"
        },
        {
            "label": "Community alternative 1",
            "moves": "r' U2 R U R' U r",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_5",
            "communityVotes": 81,
            "communityRank": 1,
            "learningKey": "oll-05:community:r' U2 R U R' U r"
        },
        {
            "label": "Community alternative 2",
            "moves": "y2 R' F2 r U r' F R",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_5",
            "communityVotes": 23,
            "communityRank": 3,
            "learningKey": "oll-05:community:y2 R' F2 r U r' F R"
        }
    ],
    "oll-06": [
        {
            "label": "J Perm",
            "moves": "r U2 R' U' R U' r'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-06:0:r U2 R' U' R U' r'",
            "legacyLearningKey": "oll-06:0:r U2 R' U' R U' r'"
        },
        {
            "label": "Community alternative 1",
            "moves": "F U' R2 D R' U' R D' R2 U F'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_6",
            "communityVotes": 3,
            "communityRank": 2,
            "learningKey": "oll-06:community:F U' R2 D R' U' R D' R2 U F'"
        },
        {
            "label": "Community alternative 2",
            "moves": "y2 l U2 L' U' L U' l'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_6",
            "communityVotes": 3,
            "communityRank": 3,
            "learningKey": "oll-06:community:y2 l U2 L' U' L U' l'"
        }
    ],
    "oll-07": [
        {
            "label": "J Perm",
            "moves": "r U R' U R U2 r'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-07:0:r U R' U R U2 r'",
            "legacyLearningKey": "oll-07:0:r U R' U R U2 r'"
        },
        {
            "label": "Community alternative 1",
            "moves": "S' R U R' U R U2 R' U S",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_7",
            "communityVotes": 8,
            "communityRank": 2,
            "learningKey": "oll-07:community:S' R U R' U R U2 R' U S"
        },
        {
            "label": "Community alternative 2",
            "moves": "L' U2 L U2 L F' L' F",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_7",
            "communityVotes": 6,
            "communityRank": 3,
            "learningKey": "oll-07:community:L' U2 L U2 L F' L' F"
        }
    ],
    "oll-08": [
        {
            "label": "J Perm",
            "moves": "l' U' L U' L' U2 l",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-08:0:l' U' L U' L' U2 l",
            "legacyLearningKey": "oll-08:0:l' U' L U' L' U2 l"
        },
        {
            "label": "Community alternative 1",
            "moves": "y2 r' U' R U' R' U2 r",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_8",
            "communityVotes": 54,
            "communityRank": 1,
            "learningKey": "oll-08:2:y2 r' U' R U' R' U2 r",
            "legacyLearningKey": "oll-08:2:y2 r' U' R U' R' U2 r"
        },
        {
            "label": "Community alternative 2",
            "moves": "R U2 R' U2 R' F R F'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_8",
            "communityVotes": 28,
            "communityRank": 3,
            "learningKey": "oll-08:1:R U2 R' U2 R' F R F'",
            "legacyLearningKey": "oll-08:1:R U2 R' U2 R' F R F'"
        }
    ],
    "oll-09": [
        {
            "label": "J Perm",
            "moves": "R U R' U' R' F R2 U R' U' F'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-09:0:R U R' U' R' F R2 U R' U' F'",
            "legacyLearningKey": "oll-09:0:R U R' U' R' F R2 U R' U' F'"
        },
        {
            "label": "Community alternative 1",
            "moves": "R U2 R' U' S' R U' R' S",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_9",
            "communityVotes": 22,
            "communityRank": 2,
            "learningKey": "oll-09:community:R U2 R' U' S' R U' R' S"
        },
        {
            "label": "Community alternative 2",
            "moves": "y' L' U' L U' L F' L' F L' U2 L",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_9",
            "communityVotes": 8,
            "communityRank": 3,
            "learningKey": "oll-09:community:y' L' U' L U' L F' L' F L' U2 L"
        }
    ],
    "oll-10": [
        {
            "label": "J Perm",
            "moves": "R U R' U R' F R F' R U2 R'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-10:0:R U R' U R' F R F' R U2 R'",
            "legacyLearningKey": "oll-10:0:R U R' U R' F R F' R U2 R'"
        },
        {
            "label": "Community alternative 1",
            "moves": "y F U F' R' F R U' R' F' R",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_10",
            "communityVotes": 17,
            "communityRank": 2,
            "learningKey": "oll-10:community:y F U F' R' F R U' R' F' R"
        },
        {
            "label": "Community alternative 2",
            "moves": "y M' R' U2 R U R' U R U M",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_10",
            "communityVotes": 9,
            "communityRank": 3,
            "learningKey": "oll-10:community:y M' R' U2 R U R' U R U M"
        }
    ],
    "oll-11": [
        {
            "label": "J Perm",
            "moves": "r U R' U R' F R F' R U2 r'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-11:0:r U R' U R' F R F' R U2 r'",
            "legacyLearningKey": "oll-11:0:r U R' U R' F R F' R U2 r'"
        },
        {
            "label": "Community alternative 1",
            "moves": "r' R2 U R' U R U2 R' U M'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_11",
            "communityVotes": 46,
            "communityRank": 1,
            "learningKey": "oll-11:community:r' R2 U R' U R U2 R' U M'"
        },
        {
            "label": "Community alternative 2",
            "moves": "M R U R' U R U2 R' U M'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_11",
            "communityVotes": 30,
            "communityRank": 3,
            "learningKey": "oll-11:community:M R U R' U R U2 R' U M'"
        }
    ],
    "oll-12": [
        {
            "label": "J Perm",
            "moves": "M' R' U' R U' R' U2 R U' R r'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-12:0:M' R' U' R U' R' U2 R U' R r'",
            "legacyLearningKey": "oll-12:0:M' R' U' R U' R' U2 R U' R r'"
        },
        {
            "label": "Community alternative 1",
            "moves": "y' M' R' U' R U' R' U2 R U' M",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_12",
            "communityVotes": 37,
            "communityRank": 1,
            "learningKey": "oll-12:community:y' M' R' U' R U' R' U2 R U' M"
        },
        {
            "label": "Community alternative 2",
            "moves": "F R U R' U' F' U F R U R' U' F'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_12",
            "communityVotes": 30,
            "communityRank": 2,
            "learningKey": "oll-12:community:F R U R' U' F' U F R U R' U' F'"
        }
    ],
    "oll-13": [
        {
            "label": "J Perm",
            "moves": "F U R U' R2 F' R U R U' R'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-13:0:F U R U' R2 F' R U R U' R'",
            "legacyLearningKey": "oll-13:0:F U R U' R2 F' R U R U' R'"
        },
        {
            "label": "Community alternative 1",
            "moves": "F U R U2 R' U' R U R' F'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_13",
            "communityVotes": 48,
            "communityRank": 1,
            "learningKey": "oll-13:community:F U R U2 R' U' R U R' F'"
        },
        {
            "label": "Community alternative 2",
            "moves": "r U' r' U' r U r' F' U F",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_13",
            "communityVotes": 28,
            "communityRank": 3,
            "learningKey": "oll-13:community:r U' r' U' r U r' F' U F"
        }
    ],
    "oll-14": [
        {
            "label": "J Perm",
            "moves": "R' F R U R' F' R F U' F'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-14:0:R' F R U R' F' R F U' F'",
            "legacyLearningKey": "oll-14:0:R' F R U R' F' R F U' F'"
        },
        {
            "label": "Community alternative 1",
            "moves": "r U R' U' r' F R2 U R' U' F'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_14",
            "communityVotes": 30,
            "communityRank": 2,
            "learningKey": "oll-14:community:r U R' U' r' F R2 U R' U' F'"
        },
        {
            "label": "Community alternative 2",
            "moves": "l' U l U l' U' l F U' F'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_14",
            "communityVotes": 9,
            "communityRank": 3,
            "learningKey": "oll-14:community:l' U l U l' U' l F U' F'"
        }
    ],
    "oll-15": [
        {
            "label": "J Perm",
            "moves": "l' U' l L' U' L U l' U l",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-15:0:l' U' l L' U' L U l' U l",
            "legacyLearningKey": "oll-15:0:l' U' l L' U' L U l' U l"
        },
        {
            "label": "Community alternative 1",
            "moves": "r' U' r R' U' R U r' U r",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_15",
            "communityVotes": 41,
            "communityRank": 1,
            "learningKey": "oll-15:community:r' U' r R' U' R U r' U r"
        },
        {
            "label": "Community alternative 2",
            "moves": "r' U' M' U' R U r' U r",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_15",
            "communityVotes": 14,
            "communityRank": 3,
            "learningKey": "oll-15:community:r' U' M' U' R U r' U r"
        }
    ],
    "oll-16": [
        {
            "label": "J Perm",
            "moves": "r U r' R U R' U' r U' r'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-16:0:r U r' R U R' U' r U' r'",
            "legacyLearningKey": "oll-16:0:r U r' R U R' U' r U' r'"
        },
        {
            "label": "Community alternative 1",
            "moves": "r U M U R' U' r U' r'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_16",
            "communityVotes": 11,
            "communityRank": 2,
            "learningKey": "oll-16:community:r U M U R' U' r U' r'"
        },
        {
            "label": "Community alternative 2",
            "moves": "y2 R' F R U R' U' F' R U' R' U2 R",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_16",
            "communityVotes": 7,
            "communityRank": 3,
            "learningKey": "oll-16:community:y2 R' F R U R' U' F' R U' R' U2 R"
        }
    ],
    "oll-17": [
        {
            "label": "J Perm",
            "moves": "F R' F' R2 r' U R U' R' U' M'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-17:0:F R' F' R2 r' U R U' R' U' M'",
            "legacyLearningKey": "oll-17:0:F R' F' R2 r' U R U' R' U' M'"
        },
        {
            "label": "Community alternative 1",
            "moves": "R U R' U R' F R F' U2 R' F R F'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_17",
            "communityVotes": 59,
            "communityRank": 1,
            "learningKey": "oll-17:community:R U R' U R' F R F' U2 R' F R F'"
        },
        {
            "label": "Community alternative 2",
            "moves": "y2 F R' F' R U S' R U' R' S",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_17",
            "communityVotes": 52,
            "communityRank": 2,
            "learningKey": "oll-17:community:y2 F R' F' R U S' R U' R' S"
        }
    ],
    "oll-18": [
        {
            "label": "J Perm",
            "moves": "r U R' U R U2 r' r' U' R U' R' U2 r",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-18:0:r U R' U R U2 r' r' U' R U' R' U2 r",
            "legacyLearningKey": "oll-18:0:r U R' U R U2 r' r' U' R U' R' U2 r"
        },
        {
            "label": "Community alternative 1",
            "moves": "y R U2 R2 F R F' U2 M' U R U' r'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_18",
            "communityVotes": 43,
            "communityRank": 1,
            "learningKey": "oll-18:community:y R U2 R2 F R F' U2 M' U R U' r'"
        },
        {
            "label": "Community alternative 2",
            "moves": "y F S' R U' R' S R U2 R' U' F'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_18",
            "communityVotes": 23,
            "communityRank": 3,
            "learningKey": "oll-18:community:y F S' R U' R' S R U2 R' U' F'"
        }
    ],
    "oll-19": [
        {
            "label": "J Perm",
            "moves": "r' R U R U R' U' M' R' F R F'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-19:0:r' R U R U R' U' M' R' F R F'",
            "legacyLearningKey": "oll-19:0:r' R U R U R' U' M' R' F R F'"
        },
        {
            "label": "Community alternative 1",
            "moves": "y S' R U R' S U' R' F R F'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_19",
            "communityVotes": 49,
            "communityRank": 1,
            "learningKey": "oll-19:community:y S' R U R' S U' R' F R F'"
        },
        {
            "label": "Community alternative 2",
            "moves": "M U R U R' U' M' R' F R F'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_19",
            "communityVotes": 38,
            "communityRank": 2,
            "learningKey": "oll-19:community:M U R U R' U' M' R' F R F'"
        }
    ],
    "oll-20": [
        {
            "label": "J Perm",
            "moves": "r U R' U' M2 U R U' R' U' M'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-20:0:r U R' U' M2 U R U' R' U' M'",
            "legacyLearningKey": "oll-20:0:r U R' U' M2 U R U' R' U' M'"
        },
        {
            "label": "Community alternative 1",
            "moves": "M' U2 M U2 M' U M U2 M' U2 M",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_20",
            "communityVotes": 42,
            "communityRank": 2,
            "learningKey": "oll-20:community:M' U2 M U2 M' U M U2 M' U2 M"
        },
        {
            "label": "Community alternative 2",
            "moves": "S' R U R' S U' M' U R U' r'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_20",
            "communityVotes": 28,
            "communityRank": 3,
            "learningKey": "oll-20:community:S' R U R' S U' M' U R U' r'"
        }
    ],
    "oll-21": [
        {
            "label": "J Perm",
            "moves": "R U2 R' U' R U R' U' R U' R'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-21:0:R U2 R' U' R U R' U' R U' R'",
            "legacyLearningKey": "oll-21:0:R U2 R' U' R U R' U' R U' R'"
        },
        {
            "label": "Community alternative 1",
            "moves": "R U R' U R U' R' U R U2 R'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_21",
            "communityVotes": 83,
            "communityRank": 1,
            "learningKey": "oll-21:community:R U R' U R U' R' U R U2 R'"
        },
        {
            "label": "Community alternative 2",
            "moves": "y F R U R' U' R U R' U' R U R' U' F'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_21",
            "communityVotes": 40,
            "communityRank": 3,
            "learningKey": "oll-21:community:y F R U R' U' R U R' U' R U R' U' F'"
        }
    ],
    "oll-22": [
        {
            "label": "J Perm",
            "moves": "R U2 R2 U' R2 U' R2 U2 R",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-22:0:R U2 R2 U' R2 U' R2 U2 R",
            "legacyLearningKey": "oll-22:0:R U2 R2 U' R2 U' R2 U2 R"
        },
        {
            "label": "Community alternative 1",
            "moves": "f R U R' U' S' R U R' U' F'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_22",
            "communityVotes": 19,
            "communityRank": 2,
            "learningKey": "oll-22:community:f R U R' U' S' R U R' U' F'"
        },
        {
            "label": "Community alternative 2",
            "moves": "R' U2 R2 U R2 U R2 U2 R'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_22",
            "communityVotes": 18,
            "communityRank": 3,
            "learningKey": "oll-22:community:R' U2 R2 U R2 U R2 U2 R'"
        }
    ],
    "oll-23": [
        {
            "label": "J Perm",
            "moves": "R2 D' R U2 R' D R U2 R",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-23:0:R2 D' R U2 R' D R U2 R",
            "legacyLearningKey": "oll-23:0:R2 D' R U2 R' D R U2 R"
        },
        {
            "label": "Community alternative 1",
            "moves": "R2 D R' U2 R D' R' U2 R'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_23",
            "communityVotes": 106,
            "communityRank": 1,
            "learningKey": "oll-23:community:R2 D R' U2 R D' R' U2 R'"
        },
        {
            "label": "Community alternative 2",
            "moves": "R U R' U R U2 R2 U' R U' R' U2 R",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_23",
            "communityVotes": 13,
            "communityRank": 3,
            "learningKey": "oll-23:community:R U R' U R U2 R2 U' R U' R' U2 R"
        }
    ],
    "oll-24": [
        {
            "label": "J Perm",
            "moves": "r U R' U' r' F R F'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-24:0:r U R' U' r' F R F'",
            "legacyLearningKey": "oll-24:0:r U R' U' r' F R F'"
        },
        {
            "label": "Community alternative 1",
            "moves": "y2 R' F' r U R U' r' F",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_24",
            "communityVotes": 15,
            "communityRank": 2,
            "learningKey": "oll-24:community:y2 R' F' r U R U' r' F"
        },
        {
            "label": "Community alternative 2",
            "moves": "y R U R D R' U' R D' R2",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_24",
            "communityVotes": 14,
            "communityRank": 3,
            "learningKey": "oll-24:1:y R U R D R' U' R D' R2",
            "legacyLearningKey": "oll-24:1:y R U R D R' U' R D' R2"
        }
    ],
    "oll-25": [
        {
            "label": "J Perm",
            "moves": "F' r U R' U' r' F R",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-25:0:F' r U R' U' r' F R",
            "legacyLearningKey": "oll-25:0:F' r U R' U' r' F R"
        },
        {
            "label": "Community alternative 1",
            "moves": "R U2 R D R' U2 R D' R2",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_25",
            "communityVotes": 98,
            "communityRank": 1,
            "learningKey": "oll-25:community:R U2 R D R' U2 R D' R2"
        },
        {
            "label": "Community alternative 2",
            "moves": "F R' F' r U R U' r'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_25",
            "communityVotes": 67,
            "communityRank": 3,
            "learningKey": "oll-25:community:F R' F' r U R U' r'"
        }
    ],
    "oll-26": [
        {
            "label": "J Perm",
            "moves": "R U2 R' U' R U' R'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-26:0:R U2 R' U' R U' R'",
            "legacyLearningKey": "oll-26:0:R U2 R' U' R U' R'"
        },
        {
            "label": "Community alternative 1",
            "moves": "R' U' R U' R' U2 R",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_26",
            "communityVotes": 45,
            "communityRank": 2,
            "learningKey": "oll-26:community:R' U' R U' R' U2 R"
        },
        {
            "label": "Community alternative 2",
            "moves": "y2 L' U' L U' L' U2 L",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_26",
            "communityVotes": 24,
            "communityRank": 3,
            "learningKey": "oll-26:community:y2 L' U' L U' L' U2 L"
        }
    ],
    "oll-27": [
        {
            "label": "J Perm",
            "moves": "R U R' U R U2 R'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-27:0:R U R' U R U2 R'",
            "legacyLearningKey": "oll-27:0:R U R' U R U2 R'"
        },
        {
            "label": "Community alternative 1",
            "moves": "y' R' U2 R U R' U R",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_27",
            "communityVotes": 15,
            "communityRank": 2,
            "learningKey": "oll-27:1:y' R' U2 R U R' U R",
            "legacyLearningKey": "oll-27:1:y' R' U2 R U R' U R"
        },
        {
            "label": "Community alternative 2",
            "moves": "y L' U2 L U L' U L",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_27",
            "communityVotes": 8,
            "communityRank": 3,
            "learningKey": "oll-27:community:y L' U2 L U L' U L"
        }
    ],
    "oll-28": [
        {
            "label": "J Perm",
            "moves": "r U R' U' r' R U R U' R'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-28:0:r U R' U' r' R U R U' R'",
            "legacyLearningKey": "oll-28:0:r U R' U' r' R U R U' R'"
        },
        {
            "label": "Community alternative 1",
            "moves": "r U R' U' M U R U' R'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_28",
            "communityVotes": 113,
            "communityRank": 1,
            "learningKey": "oll-28:community:r U R' U' M U R U' R'"
        },
        {
            "label": "Community alternative 2",
            "moves": "R' F R S R' F' R S'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_28",
            "communityVotes": 26,
            "communityRank": 3,
            "learningKey": "oll-28:community:R' F R S R' F' R S'"
        }
    ],
    "oll-29": [
        {
            "label": "J Perm",
            "moves": "R U R' U' R U' R' F' U' F R U R'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-29:0:R U R' U' R U' R' F' U' F R U R'",
            "legacyLearningKey": "oll-29:0:R U R' U' R U' R' F' U' F R U R'"
        },
        {
            "label": "Community alternative 1",
            "moves": "r2 D' r U r' D r2 U' r' U' r",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_29",
            "communityVotes": 60,
            "communityRank": 1,
            "learningKey": "oll-29:community:r2 D' r U r' D r2 U' r' U' r"
        },
        {
            "label": "Community alternative 2",
            "moves": "y S' R U R' U' R' F R F' U S",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_29",
            "communityVotes": 25,
            "communityRank": 3,
            "learningKey": "oll-29:community:y S' R U R' U' R' F R F' U S"
        }
    ],
    "oll-30": [
        {
            "label": "J Perm",
            "moves": "F R' F R2 U' R' U' R U R' F2",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-30:0:F R' F R2 U' R' U' R U R' F2",
            "legacyLearningKey": "oll-30:0:F R' F R2 U' R' U' R U R' F2"
        },
        {
            "label": "Community alternative 1",
            "moves": "y2 F U R U2 R' U' R U2 R' U' F'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_30",
            "communityVotes": 49,
            "communityRank": 1,
            "learningKey": "oll-30:community:y2 F U R U2 R' U' R U2 R' U' F'"
        },
        {
            "label": "Community alternative 2",
            "moves": "y' r' D' r U' r' D r2 U' r' U r U r'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_30",
            "communityVotes": 49,
            "communityRank": 2,
            "learningKey": "oll-30:community:y' r' D' r U' r' D r2 U' r' U r U r'"
        }
    ],
    "oll-31": [
        {
            "label": "J Perm",
            "moves": "R' U' F U R U' R' F' R",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-31:0:R' U' F U R U' R' F' R",
            "legacyLearningKey": "oll-31:0:R' U' F U R U' R' F' R"
        },
        {
            "label": "Community alternative 1",
            "moves": "y S R U R' U' f' U' F",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_31",
            "communityVotes": 14,
            "communityRank": 2,
            "learningKey": "oll-31:community:y S R U R' U' f' U' F"
        },
        {
            "label": "Community alternative 2",
            "moves": "y2 S' L' U' L U L F' L' f",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_31",
            "communityVotes": 13,
            "communityRank": 3,
            "learningKey": "oll-31:community:y2 S' L' U' L U L F' L' f"
        }
    ],
    "oll-32": [
        {
            "label": "J Perm",
            "moves": "L U F' U' L' U L F L'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-32:0:L U F' U' L' U L F L'",
            "legacyLearningKey": "oll-32:0:L U F' U' L' U L F L'"
        },
        {
            "label": "Community alternative 1",
            "moves": "S R U R' U' R' F R f'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_32",
            "communityVotes": 75,
            "communityRank": 1,
            "learningKey": "oll-32:community:S R U R' U' R' F R f'"
        },
        {
            "label": "Community alternative 2",
            "moves": "R U B' U' R' U R B R'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_32",
            "communityVotes": 14,
            "communityRank": 3,
            "learningKey": "oll-32:community:R U B' U' R' U R B R'"
        }
    ],
    "oll-33": [
        {
            "label": "J Perm",
            "moves": "R U R' U' R' F R F'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-33:0:R U R' U' R' F R F'",
            "legacyLearningKey": "oll-33:0:R U R' U' R' F R F'"
        },
        {
            "label": "Community alternative 1",
            "moves": "y2 L' U' L U L F' L' F",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_33",
            "communityVotes": 5,
            "communityRank": 2,
            "learningKey": "oll-33:community:y2 L' U' L U L F' L' F"
        },
        {
            "label": "Community alternative 2",
            "moves": "y2 r' F' r U r U' r' F",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_33",
            "communityVotes": 4,
            "communityRank": 3,
            "learningKey": "oll-33:community:y2 r' F' r U r U' r' F"
        }
    ],
    "oll-34": [
        {
            "label": "J Perm",
            "moves": "R U R2 U' R' F R U R U' F'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-34:0:R U R2 U' R' F R U R U' F'",
            "legacyLearningKey": "oll-34:0:R U R2 U' R' F R U R U' F'"
        },
        {
            "label": "Community alternative 1",
            "moves": "y f R f' U' r' U' R U M'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_34",
            "communityVotes": 80,
            "communityRank": 1,
            "learningKey": "oll-34:community:y f R f' U' r' U' R U M'"
        },
        {
            "label": "Community alternative 2",
            "moves": "F R U R' U' R' F' r U R U' r'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_34",
            "communityVotes": 32,
            "communityRank": 3,
            "learningKey": "oll-34:community:F R U R' U' R' F' r U R U' r'"
        }
    ],
    "oll-35": [
        {
            "label": "J Perm",
            "moves": "R U2 R' R' F R F' R U2 R'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-35:0:R U2 R' R' F R F' R U2 R'",
            "legacyLearningKey": "oll-35:0:R U2 R' R' F R F' R U2 R'"
        },
        {
            "label": "Community alternative 1",
            "moves": "f R U R' U' f' R U R' U R U2 R'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_35",
            "communityVotes": 6,
            "communityRank": 2,
            "learningKey": "oll-35:community:f R U R' U' f' R U R' U R U2 R'"
        },
        {
            "label": "Community alternative 2",
            "moves": "R U2 R' d' R' F R U' R' F' R",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_35",
            "communityVotes": 3,
            "communityRank": 3,
            "learningKey": "oll-35:community:R U2 R' d' R' F R U' R' F' R"
        }
    ],
    "oll-36": [
        {
            "label": "J Perm",
            "moves": "L' U' L U' L' U L U L F' L' F",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-36:0:L' U' L U' L' U L U L F' L' F",
            "legacyLearningKey": "oll-36:0:L' U' L U' L' U L U L F' L' F"
        },
        {
            "label": "Community alternative 1",
            "moves": "y R U R2 F' U' F U R2 U2 R'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_36",
            "communityVotes": 59,
            "communityRank": 1,
            "learningKey": "oll-36:community:y R U R2 F' U' F U R2 U2 R'"
        },
        {
            "label": "Community alternative 2",
            "moves": "y2 R U R' F' R U R' U' R' F R U' R' F R F'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_36",
            "communityVotes": 37,
            "communityRank": 3,
            "learningKey": "oll-36:community:y2 R U R' F' R U R' U' R' F R U' R' F R F'"
        }
    ],
    "oll-37": [
        {
            "label": "J Perm",
            "moves": "F R' F' R U R U' R'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-37:0:F R' F' R U R U' R'",
            "legacyLearningKey": "oll-37:0:F R' F' R U R U' R'"
        },
        {
            "label": "Community alternative 1",
            "moves": "F R U' R' U' R U R' F'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_37",
            "communityVotes": 70,
            "communityRank": 2,
            "learningKey": "oll-37:1:F R U' R' U' R U R' F'",
            "legacyLearningKey": "oll-37:1:F R U' R' U' R U R' F'"
        },
        {
            "label": "Community alternative 2",
            "moves": "y F' r U r' U' r' F r",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_37",
            "communityVotes": 9,
            "communityRank": 3,
            "learningKey": "oll-37:community:y F' r U r' U' r' F r"
        }
    ],
    "oll-38": [
        {
            "label": "J Perm",
            "moves": "R U R' U R U' R' U' R' F R F'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-38:0:R U R' U R U' R' U' R' F R F'",
            "legacyLearningKey": "oll-38:0:R U R' U R U' R' U' R' F R F'"
        },
        {
            "label": "Community alternative 1",
            "moves": "y F R U' R' S U' R U R' f'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_38",
            "communityVotes": 7,
            "communityRank": 2,
            "learningKey": "oll-38:community:y F R U' R' S U' R U R' f'"
        },
        {
            "label": "Community alternative 2",
            "moves": "r U R' U' r' F R U R U' R' F'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_38",
            "communityVotes": 2,
            "communityRank": 3,
            "learningKey": "oll-38:community:r U R' U' r' F R U R U' R' F'"
        }
    ],
    "oll-39": [
        {
            "label": "J Perm",
            "moves": "L F' L' U' L U F U' L'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-39:0:L F' L' U' L U F U' L'",
            "legacyLearningKey": "oll-39:0:L F' L' U' L U F U' L'"
        },
        {
            "label": "Community alternative 1",
            "moves": "y' f' r U r' U' r' F r S",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_39",
            "communityVotes": 47,
            "communityRank": 1,
            "learningKey": "oll-39:community:y' f' r U r' U' r' F r S"
        },
        {
            "label": "Community alternative 2",
            "moves": "y' R U R' F' U' F U R U2 R'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_39",
            "communityVotes": 43,
            "communityRank": 2,
            "learningKey": "oll-39:community:y' R U R' F' U' F U R U2 R'"
        }
    ],
    "oll-40": [
        {
            "label": "J Perm",
            "moves": "R' F R U R' U' F' U R",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-40:0:R' F R U R' U' F' U R",
            "legacyLearningKey": "oll-40:0:R' F R U R' U' F' U R"
        },
        {
            "label": "Community alternative 1",
            "moves": "y' f R' F' R U R U' R' S'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_40",
            "communityVotes": 40,
            "communityRank": 2,
            "learningKey": "oll-40:community:y' f R' F' R U R U' R' S'"
        },
        {
            "label": "Community alternative 2",
            "moves": "R r D r' U r D' r' U' R'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_40",
            "communityVotes": 2,
            "communityRank": 3,
            "learningKey": "oll-40:community:R r D r' U r D' r' U' R'"
        }
    ],
    "oll-41": [
        {
            "label": "J Perm",
            "moves": "R U R' U R U2 R' F R U R' U' F'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-41:0:R U R' U R U2 R' F R U R' U' F'",
            "legacyLearningKey": "oll-41:0:R U R' U R U2 R' F R U R' U' F'"
        },
        {
            "label": "Community alternative 1",
            "moves": "y2 F U R2 D R' U' R D' R2 F'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_41",
            "communityVotes": 21,
            "communityRank": 2,
            "learningKey": "oll-41:community:y2 F U R2 D R' U' R D' R2 F'"
        },
        {
            "label": "Community alternative 2",
            "moves": "y' S U' R' F' U' F U R S'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_41",
            "communityVotes": 12,
            "communityRank": 3,
            "learningKey": "oll-41:community:y' S U' R' F' U' F U R S'"
        }
    ],
    "oll-42": [
        {
            "label": "J Perm",
            "moves": "R' U' R U' R' U2 R F R U R' U' F'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-42:0:R' U' R U' R' U2 R F R U R' U' F'",
            "legacyLearningKey": "oll-42:0:R' U' R U' R' U2 R F R U R' U' F'"
        },
        {
            "label": "Community alternative 1",
            "moves": "y F S' R U R' U' F' U S",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_42",
            "communityVotes": 26,
            "communityRank": 2,
            "learningKey": "oll-42:community:y F S' R U R' U' F' U S"
        },
        {
            "label": "Community alternative 2",
            "moves": "y R' F R F' R' F R F' R U R' U' R U R'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_42",
            "communityVotes": 24,
            "communityRank": 3,
            "learningKey": "oll-42:community:y R' F R F' R' F R F' R U R' U' R U R'"
        }
    ],
    "oll-43": [
        {
            "label": "J Perm",
            "moves": "F' U' L' U L F",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-43:0:F' U' L' U L F",
            "legacyLearningKey": "oll-43:0:F' U' L' U L F"
        },
        {
            "label": "Community alternative 1",
            "moves": "y R' U' F' U F R",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_43",
            "communityVotes": 65,
            "communityRank": 1,
            "learningKey": "oll-43:community:y R' U' F' U F R"
        },
        {
            "label": "Community alternative 2",
            "moves": "f' L' U' L U f",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_43",
            "communityVotes": 25,
            "communityRank": 3,
            "learningKey": "oll-43:community:f' L' U' L U f"
        }
    ],
    "oll-44": [
        {
            "label": "J Perm",
            "moves": "F U R U' R' F'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-44:0:F U R U' R' F'",
            "legacyLearningKey": "oll-44:0:F U R U' R' F'"
        },
        {
            "label": "Community alternative 1",
            "moves": "f R U R' U' f'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_44",
            "communityVotes": 76,
            "communityRank": 1,
            "learningKey": "oll-44:community:f R U R' U' f'"
        },
        {
            "label": "Community alternative 2",
            "moves": "y R U B U' B' R'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_44",
            "communityVotes": 6,
            "communityRank": 3,
            "learningKey": "oll-44:community:y R U B U' B' R'"
        }
    ],
    "oll-45": [
        {
            "label": "J Perm",
            "moves": "F R U R' U' F'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-45:0:F R U R' U' F'",
            "legacyLearningKey": "oll-45:0:F R U R' U' F'"
        },
        {
            "label": "Community alternative 1",
            "moves": "y R' F' U' F U R",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_45",
            "communityVotes": 17,
            "communityRank": 2,
            "learningKey": "oll-45:community:y R' F' U' F U R"
        },
        {
            "label": "Community alternative 2",
            "moves": "y2 f U R U' R' f'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_45",
            "communityVotes": 5,
            "communityRank": 3,
            "learningKey": "oll-45:community:y2 f U R U' R' f'"
        }
    ],
    "oll-46": [
        {
            "label": "J Perm",
            "moves": "R' U' R' F R F' U R",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-46:0:R' U' R' F R F' U R",
            "legacyLearningKey": "oll-46:0:R' U' R' F R F' U R"
        },
        {
            "label": "Community alternative 1",
            "moves": "R' F' U' F R U' R' U2 R",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_46",
            "communityVotes": 6,
            "communityRank": 2,
            "learningKey": "oll-46:community:R' F' U' F R U' R' U2 R"
        },
        {
            "label": "Community alternative 2",
            "moves": "y F R U R' U' F' U' R U R' U R U2 R'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_46",
            "communityVotes": 5,
            "communityRank": 3,
            "learningKey": "oll-46:community:y F R U R' U' F' U' R U R' U R U2 R'"
        }
    ],
    "oll-47": [
        {
            "label": "J Perm",
            "moves": "R' U' R' F R F' R' F R F' U R",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-47:0:R' U' R' F R F' R' F R F' U R",
            "legacyLearningKey": "oll-47:0:R' U' R' F R F' R' F R F' U R"
        },
        {
            "label": "Community alternative 1",
            "moves": "y' F R' F' R U2 R U' R' U R U2 R'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_47",
            "communityVotes": 41,
            "communityRank": 1,
            "learningKey": "oll-47:community:y' F R' F' R U2 R U' R' U R U2 R'"
        },
        {
            "label": "Community alternative 2",
            "moves": "F' L' U' L U L' U' L U F",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_47",
            "communityVotes": 40,
            "communityRank": 2,
            "learningKey": "oll-47:1:F' L' U' L U L' U' L U F",
            "legacyLearningKey": "oll-47:1:F' L' U' L U L' U' L U F"
        }
    ],
    "oll-48": [
        {
            "label": "J Perm",
            "moves": "F R U R' U' R U R' U' F'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-48:0:F R U R' U' R U R' U' F'",
            "legacyLearningKey": "oll-48:0:F R U R' U' R U R' U' F'"
        },
        {
            "label": "Community alternative 1",
            "moves": "y2 f U R U' R' U R U' R' f'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_48",
            "communityVotes": 8,
            "communityRank": 2,
            "learningKey": "oll-48:community:y2 f U R U' R' U R U' R' f'"
        },
        {
            "label": "Community alternative 2",
            "moves": "F l F l' U' l F l' U' F'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_48",
            "communityVotes": 6,
            "communityRank": 3,
            "learningKey": "oll-48:community:F l F l' U' l F l' U' F'"
        }
    ],
    "oll-49": [
        {
            "label": "J Perm",
            "moves": "r U' r2 U r2 U r2 U' r",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-49:0:r U' r2 U r2 U r2 U' r",
            "legacyLearningKey": "oll-49:0:r U' r2 U r2 U r2 U' r"
        },
        {
            "label": "Community alternative 1",
            "moves": "l U' l2 U l2 U l2 U' l",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_49",
            "communityVotes": 15,
            "communityRank": 2,
            "learningKey": "oll-49:community:l U' l2 U l2 U l2 U' l"
        },
        {
            "label": "Community alternative 2",
            "moves": "R B' R2 F R2 B R2 F' R",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_49",
            "communityVotes": 8,
            "communityRank": 3,
            "learningKey": "oll-49:community:R B' R2 F R2 B R2 F' R"
        }
    ],
    "oll-50": [
        {
            "label": "J Perm",
            "moves": "r' U r2 U' r2 U' r2 U r'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-50:0:r' U r2 U' r2 U' r2 U r'",
            "legacyLearningKey": "oll-50:0:r' U r2 U' r2 U' r2 U r'"
        },
        {
            "label": "Community alternative 1",
            "moves": "y2 R' F R2 B' R2 F' R2 B R'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_50",
            "communityVotes": 11,
            "communityRank": 2,
            "learningKey": "oll-50:community:y2 R' F R2 B' R2 F' R2 B R'"
        },
        {
            "label": "Community alternative 2",
            "moves": "y' R U2 R' U' R U' R' F R U R' U' F'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_50",
            "communityVotes": 11,
            "communityRank": 3,
            "learningKey": "oll-50:community:y' R U2 R' U' R U' R' F R U R' U' F'"
        }
    ],
    "oll-51": [
        {
            "label": "J Perm",
            "moves": "F U R U' R' U R U' R' F'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-51:0:F U R U' R' U R U' R' F'",
            "legacyLearningKey": "oll-51:0:F U R U' R' U R U' R' F'"
        },
        {
            "label": "Community alternative 1",
            "moves": "f R U R' U' R U R' U' f'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_51",
            "communityVotes": 56,
            "communityRank": 2,
            "learningKey": "oll-51:community:f R U R' U' R U R' U' f'"
        },
        {
            "label": "Community alternative 2",
            "moves": "y' R' U' R' F R F' R U' R' U2 R",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_51",
            "communityVotes": 5,
            "communityRank": 3,
            "learningKey": "oll-51:community:y' R' U' R' F R F' R U' R' U2 R"
        }
    ],
    "oll-52": [
        {
            "label": "J Perm",
            "moves": "R U R' U R U' B U' B' R'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-52:0:R U R' U R U' B U' B' R'",
            "legacyLearningKey": "oll-52:0:R U R' U R U' B U' B' R'"
        },
        {
            "label": "Community alternative 1",
            "moves": "y2 R' F' U' F U' R U R' U R",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_52",
            "communityVotes": 58,
            "communityRank": 1,
            "learningKey": "oll-52:1:y2 R' F' U' F U' R U R' U R",
            "legacyLearningKey": "oll-52:1:y2 R' F' U' F U' R U R' U R"
        },
        {
            "label": "Community alternative 2",
            "moves": "R U R' U R d' R U' R' F'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_52",
            "communityVotes": 19,
            "communityRank": 3,
            "learningKey": "oll-52:community:R U R' U R d' R U' R' F'"
        }
    ],
    "oll-53": [
        {
            "label": "J Perm",
            "moves": "l' U2 L U L' U' L U L' U l",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-53:0:l' U2 L U L' U' L U L' U l",
            "legacyLearningKey": "oll-53:0:l' U2 L U L' U' L U L' U l"
        },
        {
            "label": "Community alternative 1",
            "moves": "r' U' R U' R' U R U' R' U2 r",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_53",
            "communityVotes": 34,
            "communityRank": 1,
            "learningKey": "oll-53:community:r' U' R U' R' U R U' R' U2 r"
        },
        {
            "label": "Community alternative 2",
            "moves": "y2 l' U' L U' L' U L U' L' U2 l",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_53",
            "communityVotes": 25,
            "communityRank": 2,
            "learningKey": "oll-53:community:y2 l' U' L U' L' U L U' L' U2 l"
        }
    ],
    "oll-54": [
        {
            "label": "J Perm",
            "moves": "r U2 R' U' R U R' U' R U' r'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-54:0:r U2 R' U' R U R' U' R U' r'",
            "legacyLearningKey": "oll-54:0:r U2 R' U' R U R' U' R U' r'"
        },
        {
            "label": "Community alternative 1",
            "moves": "r U R' U R U' R' U R U2 r'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_54",
            "communityVotes": 46,
            "communityRank": 1,
            "learningKey": "oll-54:community:r U R' U R U' R' U R U2 r'"
        },
        {
            "label": "Community alternative 2",
            "moves": "y' r U r' R U R' U' R U R' U' r U' r'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_54",
            "communityVotes": 4,
            "communityRank": 3,
            "learningKey": "oll-54:community:y' r U r' R U R' U' R U R' U' r U' r'"
        }
    ],
    "oll-55": [
        {
            "label": "J Perm",
            "moves": "R' F R U R U' R2 F' R2 U' R' U R U R'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-55:0:R' F R U R U' R2 F' R2 U' R' U R U R'",
            "legacyLearningKey": "oll-55:0:R' F R U R U' R2 F' R2 U' R' U R U R'"
        },
        {
            "label": "Community alternative 1",
            "moves": "y R' F U R U' R2 F' R2 U R' U' R",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_55",
            "communityVotes": 51,
            "communityRank": 1,
            "learningKey": "oll-55:community:y R' F U R U' R2 F' R2 U R' U' R"
        },
        {
            "label": "Community alternative 2",
            "moves": "R U2 R2 U' R U' R' U2 F R F'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_55",
            "communityVotes": 27,
            "communityRank": 3,
            "learningKey": "oll-55:community:R U2 R2 U' R U' R' U2 F R F'"
        }
    ],
    "oll-56": [
        {
            "label": "J Perm",
            "moves": "r' U' r U' R' U R U' R' U R r' U r",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-56:0:r' U' r U' R' U R U' R' U R r' U r",
            "legacyLearningKey": "oll-56:0:r' U' r U' R' U R U' R' U R r' U r"
        },
        {
            "label": "Community alternative 1",
            "moves": "r U r' U R U' R' U R U' R' r U' r'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_56",
            "communityVotes": 34,
            "communityRank": 1,
            "learningKey": "oll-56:1:r U r' U R U' R' U R U' R' r U' r'",
            "legacyLearningKey": "oll-56:1:r U r' U R U' R' U R U' R' r U' r'"
        },
        {
            "label": "Community alternative 2",
            "moves": "r U r' U R U' R' M' U R U2 r'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_56",
            "communityVotes": 32,
            "communityRank": 2,
            "learningKey": "oll-56:community:r U r' U R U' R' M' U R U2 r'"
        }
    ],
    "oll-57": [
        {
            "label": "J Perm",
            "moves": "R U R' U' M' U R U' r'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/oll",
            "learningKey": "oll-57:0:R U R' U' M' U R U' r'",
            "legacyLearningKey": "oll-57:0:R U R' U' M' U R U' r'"
        },
        {
            "label": "Community alternative 1",
            "moves": "y R U' R' S' R U R' S",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_57",
            "communityVotes": 12,
            "communityRank": 2,
            "learningKey": "oll-57:community:y R U' R' S' R U R' S"
        },
        {
            "label": "Community alternative 2",
            "moves": "y R U R' S' R U' R' S",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/OLL/OLL_57",
            "communityVotes": 10,
            "communityRank": 3,
            "learningKey": "oll-57:community:y R U R' S' R U' R' S"
        }
    ],
    "pll-h": [
        {
            "label": "J Perm",
            "moves": "M2 U M2 U2 M2 U M2",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/pll",
            "learningKey": "pll-h:0:M2 U M2 U2 M2 U M2",
            "legacyLearningKey": "pll-h:0:M2 U M2 U2 M2 U M2"
        },
        {
            "label": "Community alternative 1",
            "moves": "M2 U' M2 U2 M2 U' M2",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/H",
            "communityVotes": 141,
            "communityRank": 2,
            "learningKey": "pll-h:1:M2 U' M2 U2 M2 U' M2",
            "legacyLearningKey": "pll-h:1:M2 U' M2 U2 M2 U' M2"
        },
        {
            "label": "Community alternative 2",
            "moves": "R2 S2 R2 U' R2 S2 R2",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/H",
            "communityVotes": 18,
            "communityRank": 3,
            "learningKey": "pll-h:community:R2 S2 R2 U' R2 S2 R2"
        }
    ],
    "pll-z": [
        {
            "label": "J Perm",
            "moves": "M' U M2 U M2 U M' U2 M2",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/pll",
            "learningKey": "pll-z:0:M' U M2 U M2 U M' U2 M2",
            "legacyLearningKey": "pll-z:0:M' U M2 U M2 U M' U2 M2"
        },
        {
            "label": "Community alternative 1",
            "moves": "M' U' M2 U' M2 U' M' U2 M2",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Z",
            "communityVotes": 94,
            "communityRank": 1,
            "learningKey": "pll-z:community:M' U' M2 U' M2 U' M' U2 M2"
        },
        {
            "label": "Community alternative 2",
            "moves": "M2 U M2 U M' U2 M2 U2 M'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Z",
            "communityVotes": 83,
            "communityRank": 2,
            "learningKey": "pll-z:community:M2 U M2 U M' U2 M2 U2 M'"
        }
    ],
    "pll-ua": [
        {
            "label": "J Perm",
            "moves": "M2 U M U2 M' U M2",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/pll",
            "learningKey": "pll-ua:0:M2 U M U2 M' U M2",
            "legacyLearningKey": "pll-ua:0:M2 U M U2 M' U M2"
        },
        {
            "label": "Community alternative 1",
            "moves": "R U R' U R' U' R2 U' R' U R' U R",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Ua",
            "communityVotes": 120,
            "communityRank": 2,
            "learningKey": "pll-ua:community:R U R' U R' U' R2 U' R' U R' U R"
        },
        {
            "label": "Community alternative 2",
            "moves": "y R2 U' S' U2 S U' R2",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Ua",
            "communityVotes": 81,
            "communityRank": 3,
            "learningKey": "pll-ua:community:y R2 U' S' U2 S U' R2"
        }
    ],
    "pll-ub": [
        {
            "label": "J Perm",
            "moves": "M2 U' M U2 M' U' M2",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/pll",
            "learningKey": "pll-ub:0:M2 U' M U2 M' U' M2",
            "legacyLearningKey": "pll-ub:0:M2 U' M U2 M' U' M2"
        },
        {
            "label": "Community alternative 1",
            "moves": "R' U R' U' R' U' R' U R U R2",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Ub",
            "communityVotes": 59,
            "communityRank": 2,
            "learningKey": "pll-ub:community:R' U R' U' R' U' R' U R U R2"
        },
        {
            "label": "Community alternative 2",
            "moves": "R2' U R U R' U' R' U' R' U R'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Ub",
            "communityVotes": 55,
            "communityRank": 3,
            "learningKey": "pll-ub:community:R2' U R U R' U' R' U' R' U R'"
        }
    ],
    "pll-aa": [
        {
            "label": "J Perm",
            "moves": "x L2 D2 L' U' L D2 L' U L'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/pll",
            "learningKey": "pll-aa:0:x L2 D2 L' U' L D2 L' U L'",
            "legacyLearningKey": "pll-aa:0:L2 B2 L' F' L B2 L' F L'"
        },
        {
            "label": "Community alternative 1",
            "moves": "x R' U R' D2 R U' R' D2 R2 x'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Aa",
            "communityVotes": 203,
            "communityRank": 1,
            "learningKey": "pll-aa:community:x R' U R' D2 R U' R' D2 R2 x'"
        },
        {
            "label": "Community alternative 2",
            "moves": "l' U R' D2 R U' R' D2 R2 x'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Aa",
            "communityVotes": 45,
            "communityRank": 3,
            "learningKey": "pll-aa:community:l' U R' D2 R U' R' D2 R2 x'"
        }
    ],
    "pll-ab": [
        {
            "label": "J Perm",
            "moves": "x' L2 D2 L U L' D2 L U' L",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/pll",
            "learningKey": "pll-ab:0:x' L2 D2 L U L' D2 L U' L",
            "legacyLearningKey": "pll-ab:0:L2 F2 L B L' F2 L B' L"
        },
        {
            "label": "Community alternative 1",
            "moves": "x R2 D2 R U R' D2 R U' R x'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Ab",
            "communityVotes": 164,
            "communityRank": 1,
            "learningKey": "pll-ab:community:x R2 D2 R U R' D2 R U' R x'"
        },
        {
            "label": "Community alternative 2",
            "moves": "y' x L U' L D2 L' U L D2 L2",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Ab",
            "communityVotes": 32,
            "communityRank": 2,
            "learningKey": "pll-ab:community:y' x L U' L D2 L' U L D2 L2"
        }
    ],
    "pll-e": [
        {
            "label": "J Perm",
            "moves": "x' L' U L D' L' U' L D L' U' L D' L' U L D",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/pll",
            "learningKey": "pll-e:0:x' L' U L D' L' U' L D L' U' L D' L' U L D",
            "legacyLearningKey": "pll-e:0:L' B L F' L' B' L F L' B' L F' L' B L F"
        },
        {
            "label": "Community alternative 1",
            "moves": "y x' R U' R' D R U R' D' R U R' D R U' R' D' x",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/E",
            "communityVotes": 167,
            "communityRank": 1,
            "learningKey": "pll-e:community:y x' R U' R' D R U R' D' R U R' D R U' R' D' x"
        },
        {
            "label": "Community alternative 2",
            "moves": "y R' U' R' D' R U' R' D R U R' D' R U R' D R2",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/E",
            "communityVotes": 46,
            "communityRank": 2,
            "learningKey": "pll-e:community:y R' U' R' D' R U' R' D R U R' D' R U R' D R2"
        }
    ],
    "pll-f": [
        {
            "label": "J Perm",
            "moves": "R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/pll",
            "learningKey": "pll-f:0:R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R",
            "legacyLearningKey": "pll-f:0:R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R"
        },
        {
            "label": "Community alternative 1",
            "moves": "y R' F R f' R' F R2 U R' U' R' F' R2 U R' S",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/F",
            "communityVotes": 56,
            "communityRank": 2,
            "learningKey": "pll-f:community:y R' F R f' R' F R2 U R' U' R' F' R2 U R' S"
        },
        {
            "label": "Community alternative 2",
            "moves": "R' U R U' R2 F' U' F U R F R' F' R2",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/F",
            "communityVotes": 43,
            "communityRank": 3,
            "learningKey": "pll-f:community:R' U R U' R2 F' U' F U R F R' F' R2"
        }
    ],
    "pll-ja": [
        {
            "label": "J Perm",
            "moves": "x R2 F R F' R U2 r' U r U2",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/pll",
            "learningKey": "pll-ja:0:x R2 F R F' R U2 r' U r U2",
            "legacyLearningKey": "pll-ja:0:x R2 F R F' R U2 r' U r U2 x'"
        },
        {
            "label": "Community alternative 1",
            "moves": "L' U' L F L' U' L U L F' L2 U L",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Ja",
            "communityVotes": 68,
            "communityRank": 2,
            "learningKey": "pll-ja:community:L' U' L F L' U' L U L F' L2 U L"
        },
        {
            "label": "Community alternative 2",
            "moves": "y R' U L' U2 R U' R' U2 R L",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Ja",
            "communityVotes": 67,
            "communityRank": 3,
            "learningKey": "pll-ja:community:y R' U L' U2 R U' R' U2 R L"
        }
    ],
    "pll-jb": [
        {
            "label": "J Perm",
            "moves": "R U R' F' R U R' U' R' F R2 U' R'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/pll",
            "learningKey": "pll-jb:0:R U R' F' R U R' U' R' F R2 U' R'",
            "legacyLearningKey": "pll-jb:0:R U R' F' R U R' U' R' F R2 U' R'"
        },
        {
            "label": "Community alternative 1",
            "moves": "R U2 R' U' R U2 L' U R' U' L",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Jb",
            "communityVotes": 13,
            "communityRank": 2,
            "learningKey": "pll-jb:community:R U2 R' U' R U2 L' U R' U' L"
        },
        {
            "label": "Community alternative 2",
            "moves": "r' F R F' r U2 R' U R U2 R'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Jb",
            "communityVotes": 8,
            "communityRank": 3,
            "learningKey": "pll-jb:community:r' F R F' r U2 R' U R U2 R'"
        }
    ],
    "pll-ra": [
        {
            "label": "J Perm",
            "moves": "R U' R' U' R U R D R' U' R D' R' U2 R'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/pll",
            "learningKey": "pll-ra:0:R U' R' U' R U R D R' U' R D' R' U2 R'",
            "legacyLearningKey": "pll-ra:0:R U' R' U' R U R D R' U' R D' R' U2 R'"
        },
        {
            "label": "Community alternative 1",
            "moves": "y R U R' F' R U2 R' U2 R' F R U R U2 R'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Ra",
            "communityVotes": 65,
            "communityRank": 2,
            "learningKey": "pll-ra:community:y R U R' F' R U2 R' U2 R' F R U R U2 R'"
        },
        {
            "label": "Community alternative 2",
            "moves": "L U2 L' U2 L F' L' U' L U L F L2",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Ra",
            "communityVotes": 32,
            "communityRank": 3,
            "learningKey": "pll-ra:community:L U2 L' U2 L F' L' U' L U L F L2"
        }
    ],
    "pll-rb": [
        {
            "label": "J Perm",
            "moves": "R2 F R U R U' R' F' R U2 R' U2 R",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/pll",
            "learningKey": "pll-rb:0:R2 F R U R U' R' F' R U2 R' U2 R",
            "legacyLearningKey": "pll-rb:0:R2 F R U R U' R' F' R U2 R' U2 R"
        },
        {
            "label": "Community alternative 1",
            "moves": "R' U2 R U2 R' F R U R' U' R' F' R2",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Rb",
            "communityVotes": 113,
            "communityRank": 1,
            "learningKey": "pll-rb:community:R' U2 R U2 R' F R U R' U' R' F' R2"
        },
        {
            "label": "Community alternative 2",
            "moves": "R' U2 R' D' R U' R' D R U R U' R' U' R",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Rb",
            "communityVotes": 51,
            "communityRank": 3,
            "learningKey": "pll-rb:2:R' U2 R' D' R U' R' D R U R U' R' U' R",
            "legacyLearningKey": "pll-rb:2:R' U2 R' D' R U' R' D R U R U' R' U' R"
        }
    ],
    "pll-t": [
        {
            "label": "J Perm",
            "moves": "R U R' U' R' F R2 U' R' U' R U R' F'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/pll",
            "learningKey": "pll-t:0:R U R' U' R' F R2 U' R' U' R U R' F'",
            "legacyLearningKey": "pll-t:0:R U R' U' R' F R2 U' R' U' R U R' F'"
        },
        {
            "label": "Community alternative 1",
            "moves": "l b d' L' U' F U2 L' U' L' U L U' f' S M r u E U' R'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/T",
            "communityVotes": 38,
            "communityRank": 2,
            "learningKey": "pll-t:community:l b d' L' U' F U2 L' U' L' U L U' f' S M r u E U' R'"
        },
        {
            "label": "Community alternative 2",
            "moves": "R U R' U' R' F R2 U' R' U F' L' U L",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/T",
            "communityVotes": 19,
            "communityRank": 3,
            "learningKey": "pll-t:community:R U R' U' R' F R2 U' R' U F' L' U L"
        }
    ],
    "pll-y": [
        {
            "label": "J Perm",
            "moves": "F R U' R' U' R U R' F' R U R' U' R' F R F'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/pll",
            "learningKey": "pll-y:0:F R U' R' U' R U R' F' R U R' U' R' F R F'",
            "legacyLearningKey": "pll-y:0:F R U' R' U' R U R' F' R U R' U' R' F R F'"
        },
        {
            "label": "Community alternative 1",
            "moves": "F R' F R2 U' R' U' R U R' F' R U R' U' F'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Y",
            "communityVotes": 59,
            "communityRank": 2,
            "learningKey": "pll-y:1:F R' F R2 U' R' U' R U R' F' R U R' U' F'",
            "legacyLearningKey": "pll-y:1:F R' F R2 U' R' U' R U R' F' R U R' U' F'"
        },
        {
            "label": "Community alternative 2",
            "moves": "R2 U' R2 U' R2 U F U F' R2 F U' F'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Y",
            "communityVotes": 15,
            "communityRank": 3,
            "learningKey": "pll-y:community:R2 U' R2 U' R2 U F U F' R2 F U' F'"
        }
    ],
    "pll-v": [
        {
            "label": "J Perm",
            "moves": "R' U R' U' y R' F' R2 U' R' U R' F R F",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/pll",
            "learningKey": "pll-v:0:R' U R' U' y R' F' R2 U' R' U R' F R F",
            "legacyLearningKey": "pll-v:0:R' U R' U' B' R' B2 U' B' U B' R B R"
        },
        {
            "label": "Community alternative 1",
            "moves": "R' U R' U' R D' R' D R' U D' R2 U' R2 D R2",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/V",
            "communityVotes": 105,
            "communityRank": 1,
            "learningKey": "pll-v:1:R' U R' U' R D' R' D R' U D' R2 U' R2 D R2",
            "legacyLearningKey": "pll-v:1:R' U R' U' R D' R' D R' U D' R2 U' R2 D R2"
        },
        {
            "label": "Community alternative 2",
            "moves": "R' U R U' R' f' U' R U2 R' U' R U' R' f R",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/V",
            "communityVotes": 96,
            "communityRank": 2,
            "learningKey": "pll-v:community:R' U R U' R' f' U' R U2 R' U' R U' R' f R"
        }
    ],
    "pll-na": [
        {
            "label": "J Perm",
            "moves": "R U R' U R U R' F' R U R' U' R' F R2 U' R' U2 R U' R'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/pll",
            "learningKey": "pll-na:0:R U R' U R U R' F' R U R' U' R' F R2 U' R' U2 R U' R'",
            "legacyLearningKey": "pll-na:0:R U R' U R U R' F' R U R' U' R' F R2 U' R' U2 R U' R'"
        },
        {
            "label": "Community alternative 1",
            "moves": "F' R U R' U' R' F R2 F U' R' U' R U F' R'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Na",
            "communityVotes": 62,
            "communityRank": 2,
            "learningKey": "pll-na:community:F' R U R' U' R' F R2 F U' R' U' R U F' R'"
        },
        {
            "label": "Community alternative 2",
            "moves": "R F U' R' U R U F' R2 F' R U R U' R' F",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Na",
            "communityVotes": 40,
            "communityRank": 3,
            "learningKey": "pll-na:community:R F U' R' U R U F' R2 F' R U R U' R' F"
        }
    ],
    "pll-nb": [
        {
            "label": "J Perm",
            "moves": "R' U R U' R' F' U' F R U R' F R' F' R U' R",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/pll",
            "learningKey": "pll-nb:0:R' U R U' R' F' U' F R U R' F R' F' R U' R",
            "legacyLearningKey": "pll-nb:0:R' U R U' R' F' U' F R U R' F R' F' R U' R"
        },
        {
            "label": "Community alternative 1",
            "moves": "r' D' F r U' r' F' D r2 U r' U' r' F r F'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Nb",
            "communityVotes": 112,
            "communityRank": 2,
            "learningKey": "pll-nb:community:r' D' F r U' r' F' D r2 U r' U' r' F r F'"
        },
        {
            "label": "Community alternative 2",
            "moves": "R' U L' U2 R U' L R' U L' U2 R U' L",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Nb",
            "communityVotes": 34,
            "communityRank": 3,
            "learningKey": "pll-nb:community:R' U L' U2 R U' L R' U L' U2 R U' L"
        }
    ],
    "pll-ga": [
        {
            "label": "J Perm",
            "moves": "R2 U R' U R' U' R U' R2 U' D R' U R D'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/pll",
            "learningKey": "pll-ga:0:R2 U R' U R' U' R U' R2 U' D R' U R D'",
            "legacyLearningKey": "pll-ga:0:R2 U R' U R' U' R U' R2 U' D R' U R D'"
        },
        {
            "label": "Community alternative 1",
            "moves": "R2 U R' U R' U' R U' R2 D U' R' U R D'",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Ga",
            "communityVotes": 119,
            "communityRank": 1,
            "learningKey": "pll-ga:community:R2 U R' U R' U' R U' R2 D U' R' U R D'"
        },
        {
            "label": "Community alternative 2",
            "moves": "R2 u R' U R' U' R u' R2 F' U F",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Ga",
            "communityVotes": 22,
            "communityRank": 2,
            "learningKey": "pll-ga:community:R2 u R' U R' U' R u' R2 F' U F"
        }
    ],
    "pll-gb": [
        {
            "label": "J Perm",
            "moves": "R' U' R U D' R2 U R' U R U' R U' R2 D",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/pll",
            "learningKey": "pll-gb:0:R' U' R U D' R2 U R' U R U' R U' R2 D",
            "legacyLearningKey": "pll-gb:0:R' U' R U D' R2 U R' U R U' R U' R2 D"
        },
        {
            "label": "Community alternative 1",
            "moves": "D R' U' R U D' R2 U R' U R U' R U' R2",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Gb",
            "communityVotes": 146,
            "communityRank": 1,
            "learningKey": "pll-gb:community:D R' U' R U D' R2 U R' U R U' R U' R2"
        },
        {
            "label": "Community alternative 2",
            "moves": "y F' U' F R2 u R' U R U' R u' R2",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Gb",
            "communityVotes": 58,
            "communityRank": 3,
            "learningKey": "pll-gb:1:y F' U' F R2 u R' U R U' R u' R2",
            "legacyLearningKey": "pll-gb:1:R' U' R B2 u B' U B U' B u' B2"
        }
    ],
    "pll-gc": [
        {
            "label": "J Perm",
            "moves": "R2 U' R U' R U R' U R2 U D' R U' R' D",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/pll",
            "learningKey": "pll-gc:0:R2 U' R U' R U R' U R2 U D' R U' R' D",
            "legacyLearningKey": "pll-gc:0:R2 U' R U' R U R' U R2 U D' R U' R' D"
        },
        {
            "label": "Community alternative 1",
            "moves": "R2 U' R U' R U R' U R2 D' U R U' R' D",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Gc",
            "communityVotes": 104,
            "communityRank": 1,
            "learningKey": "pll-gc:community:R2 U' R U' R U R' U R2 D' U R U' R' D"
        },
        {
            "label": "Community alternative 2",
            "moves": "y2 R2 F2 R U2 R U2 R' F R U R' U' R' F R2",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Gc",
            "communityVotes": 92,
            "communityRank": 2,
            "learningKey": "pll-gc:1:y2 R2 F2 R U2 R U2 R' F R U R' U' R' F R2",
            "legacyLearningKey": "pll-gc:1:L2 B2 L U2 L U2 L' B L U L' U' L' B L2"
        }
    ],
    "pll-gd": [
        {
            "label": "J Perm",
            "moves": "R U R' U' D R2 U' R U' R' U R' U R2 D'",
            "sourceName": "J Perm",
            "sourceUrl": "https://jperm.net/algs/pll",
            "learningKey": "pll-gd:0:R U R' U' D R2 U' R U' R' U R' U R2 D'",
            "legacyLearningKey": "pll-gd:0:R U R' U' D R2 U' R U' R' U R' U R2 D'"
        },
        {
            "label": "Community alternative 1",
            "moves": "D' R U R' U' D R2 U' R U' R' U R' U R2",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Gd",
            "communityVotes": 36,
            "communityRank": 2,
            "learningKey": "pll-gd:community:D' R U R' U' D R2 U' R U' R' U R' U R2"
        },
        {
            "label": "Community alternative 2",
            "moves": "R U R' y' R2 u' R U' R' U R' u R2",
            "sourceName": "SpeedCubeDB",
            "sourceUrl": "https://speedcubedb.com/a/3x3/PLL/Gd",
            "communityVotes": 16,
            "communityRank": 3,
            "learningKey": "pll-gd:1:R U R' y' R2 u' R U' R' U R' u R2",
            "legacyLearningKey": "pll-gd:1:R U R' F2 u' F U' F' U F' u F2"
        }
    ]
};

// Keep custom-algorithm learning keys compatible with the previous library.
window.CUBE_ALGORITHM_LEGACY_CUSTOM_INDICES = {
    "oll-01": 1,
    "oll-02": 3,
    "oll-03": 3,
    "oll-04": 3,
    "oll-05": 2,
    "oll-06": 1,
    "oll-07": 1,
    "oll-08": 3,
    "oll-09": 1,
    "oll-10": 2,
    "oll-11": 2,
    "oll-12": 1,
    "oll-13": 2,
    "oll-14": 1,
    "oll-15": 2,
    "oll-16": 1,
    "oll-17": 2,
    "oll-18": 2,
    "oll-19": 1,
    "oll-20": 2,
    "oll-21": 2,
    "oll-22": 1,
    "oll-23": 2,
    "oll-24": 2,
    "oll-25": 2,
    "oll-26": 2,
    "oll-27": 2,
    "oll-28": 1,
    "oll-29": 1,
    "oll-30": 2,
    "oll-31": 1,
    "oll-32": 2,
    "oll-33": 1,
    "oll-34": 2,
    "oll-35": 1,
    "oll-36": 2,
    "oll-37": 2,
    "oll-38": 1,
    "oll-39": 2,
    "oll-40": 1,
    "oll-41": 1,
    "oll-42": 1,
    "oll-43": 2,
    "oll-44": 2,
    "oll-45": 1,
    "oll-46": 1,
    "oll-47": 3,
    "oll-48": 1,
    "oll-49": 1,
    "oll-50": 1,
    "oll-51": 2,
    "oll-52": 3,
    "oll-53": 3,
    "oll-54": 2,
    "oll-55": 2,
    "oll-56": 3,
    "oll-57": 1,
    "pll-h": 2,
    "pll-z": 4,
    "pll-ua": 3,
    "pll-ub": 4,
    "pll-aa": 4,
    "pll-ab": 4,
    "pll-e": 2,
    "pll-f": 1,
    "pll-ja": 3,
    "pll-jb": 1,
    "pll-ra": 3,
    "pll-rb": 3,
    "pll-t": 1,
    "pll-y": 2,
    "pll-v": 5,
    "pll-na": 2,
    "pll-nb": 2,
    "pll-ga": 2,
    "pll-gb": 2,
    "pll-gc": 3,
    "pll-gd": 2
};
