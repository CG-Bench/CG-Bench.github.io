const benchmark = {
  "human": {"n": 2417, "correct": 2156, "miou": 32.8, "passed": 1277},
  "agents": [
    {
      "name": "Gemini 4 Neon",
      "harness": "Antigravity",
      "metrics": {
        "All domains": {
          "n": 2417,
          "correct": 871,
          "miou": 28.564733233274303,
          "passed": 393
        },
        "Animal & Pet": {
          "n": 92,
          "correct": 36,
          "miou": 29.988393938747894,
          "passed": 15
        },
        "Art & Culture": {
          "n": 235,
          "correct": 82,
          "miou": 32.24074879176165,
          "passed": 42
        },
        "Driving": {
          "n": 80,
          "correct": 27,
          "miou": 29.470203501609394,
          "passed": 13
        },
        "Electonic/Social Gaming": {
          "n": 215,
          "correct": 69,
          "miou": 25.24990814391208,
          "passed": 29
        },
        "Embodied Expert": {
          "n": 201,
          "correct": 70,
          "miou": 20.38955890740993,
          "passed": 25
        },
        "GUI": {
          "n": 183,
          "correct": 64,
          "miou": 21.565706940741123,
          "passed": 20
        },
        "Humor/funny": {
          "n": 65,
          "correct": 24,
          "miou": 30.508459388588015,
          "passed": 9
        },
        "Instruction & Knowledge": {
          "n": 168,
          "correct": 75,
          "miou": 32.51807050173981,
          "passed": 42
        },
        "Life Record": {
          "n": 449,
          "correct": 148,
          "miou": 34.63851831038659,
          "passed": 85
        },
        "Music & TV show": {
          "n": 255,
          "correct": 108,
          "miou": 27.74646858353304,
          "passed": 45
        },
        "News": {
          "n": 47,
          "correct": 15,
          "miou": 23.782330522251605,
          "passed": 5
        },
        "Security & Health": {
          "n": 58,
          "correct": 21,
          "miou": 30.66727111810947,
          "passed": 10
        },
        "Special Scenes": {
          "n": 151,
          "correct": 55,
          "miou": 25.423183881055227,
          "passed": 24
        },
        "Sports & Exercise": {
          "n": 218,
          "correct": 77,
          "miou": 27.82008181022845,
          "passed": 29
        }
      },
      "passCounts": [
        695,
        619,
        501,
        393,
        303,
        222,
        167,
        120,
        70,
        32
      ],
      "localized": 959
    },
    {
      "name": "GPT-6.3 Astra",
      "harness": "Codex",
      "metrics": {
        "All domains": {
          "n": 2417,
          "correct": 866,
          "miou": 27.40493145606852,
          "passed": 385
        },
        "Animal & Pet": {
          "n": 92,
          "correct": 35,
          "miou": 27.57044320912189,
          "passed": 11
        },
        "Art & Culture": {
          "n": 235,
          "correct": 90,
          "miou": 29.120706326969092,
          "passed": 47
        },
        "Driving": {
          "n": 80,
          "correct": 24,
          "miou": 28.344262411403477,
          "passed": 11
        },
        "Electonic/Social Gaming": {
          "n": 215,
          "correct": 67,
          "miou": 23.241805605223103,
          "passed": 27
        },
        "Embodied Expert": {
          "n": 201,
          "correct": 75,
          "miou": 23.655520682599008,
          "passed": 37
        },
        "GUI": {
          "n": 183,
          "correct": 66,
          "miou": 21.313785553161363,
          "passed": 17
        },
        "Humor/funny": {
          "n": 65,
          "correct": 28,
          "miou": 30.95714603074474,
          "passed": 10
        },
        "Instruction & Knowledge": {
          "n": 168,
          "correct": 72,
          "miou": 29.686158087980335,
          "passed": 34
        },
        "Life Record": {
          "n": 449,
          "correct": 153,
          "miou": 31.854904486691932,
          "passed": 87
        },
        "Music & TV show": {
          "n": 255,
          "correct": 105,
          "miou": 26.771567840017767,
          "passed": 43
        },
        "News": {
          "n": 47,
          "correct": 14,
          "miou": 22.949214236522515,
          "passed": 6
        },
        "Security & Health": {
          "n": 58,
          "correct": 17,
          "miou": 31.316640946915047,
          "passed": 7
        },
        "Special Scenes": {
          "n": 151,
          "correct": 48,
          "miou": 25.335084207000403,
          "passed": 21
        },
        "Sports & Exercise": {
          "n": 218,
          "correct": 72,
          "miou": 27.928871706291176,
          "passed": 27
        }
      },
      "passCounts": [
        722,
        625,
        496,
        385,
        281,
        210,
        152,
        112,
        66,
        32
      ],
      "localized": 913
    },
    {
      "name": "Claude Opus 5.5",
      "harness": "Claude Code",
      "metrics": {
        "All domains": {
          "n": 2417,
          "correct": 634,
          "miou": 23.80300484766887,
          "passed": 246
        },
        "Animal & Pet": {
          "n": 92,
          "correct": 22,
          "miou": 24.405919433857477,
          "passed": 5
        },
        "Art & Culture": {
          "n": 235,
          "correct": 55,
          "miou": 27.332328567830473,
          "passed": 23
        },
        "Driving": {
          "n": 80,
          "correct": 22,
          "miou": 26.297642852766035,
          "passed": 10
        },
        "Electonic/Social Gaming": {
          "n": 215,
          "correct": 58,
          "miou": 19.012473284085324,
          "passed": 19
        },
        "Embodied Expert": {
          "n": 201,
          "correct": 43,
          "miou": 17.954417352335334,
          "passed": 17
        },
        "GUI": {
          "n": 183,
          "correct": 56,
          "miou": 18.63750554222649,
          "passed": 15
        },
        "Humor/funny": {
          "n": 65,
          "correct": 22,
          "miou": 29.4871665322121,
          "passed": 8
        },
        "Instruction & Knowledge": {
          "n": 168,
          "correct": 54,
          "miou": 26.653127864401043,
          "passed": 22
        },
        "Life Record": {
          "n": 449,
          "correct": 118,
          "miou": 27.57617953660942,
          "passed": 62
        },
        "Music & TV show": {
          "n": 255,
          "correct": 71,
          "miou": 23.21821840693925,
          "passed": 29
        },
        "News": {
          "n": 47,
          "correct": 10,
          "miou": 20.069372624977152,
          "passed": 2
        },
        "Security & Health": {
          "n": 58,
          "correct": 13,
          "miou": 24.078442136212068,
          "passed": 2
        },
        "Special Scenes": {
          "n": 151,
          "correct": 38,
          "miou": 23.461118164171328,
          "passed": 14
        },
        "Sports & Exercise": {
          "n": 218,
          "correct": 52,
          "miou": 23.27176934646669,
          "passed": 18
        }
      },
      "passCounts": [
        416,
        378,
        304,
        246,
        185,
        138,
        98,
        66,
        41,
        20
      ],
      "localized": 824
    }
  ],
  "original": [
    [
      "Videochat2",
      "7B",
      16,
      16,
      35.5,
      19.1,
      1.07,
      1.91,
      0.91,
      53.8,
      18.4
    ],
    [
      "VideoLLaMA",
      "7B",
      32,
      32,
      36.5,
      18,
      1.14,
      1.93,
      0.74,
      49.3,
      16
    ],
    [
      "Video-LLaVA",
      "7B",
      8,
      8,
      33.4,
      16.8,
      1.01,
      1.89,
      0.64,
      50.3,
      12
    ],
    [
      "ST-LLM",
      "7B",
      32,
      64,
      39.1,
      24.7,
      2.13,
      2.83,
      1.27,
      63.2,
      20
    ],
    [
      "Chat-UniVi-v1.5",
      "13B",
      32,
      64,
      41.2,
      26.7,
      1.91,
      2.45,
      1.29,
      64.7,
      21.8
    ],
    [
      "ShareGPT4Video",
      "16B",
      16,
      16,
      40.9,
      27.1,
      2.07,
      2.39,
      1.02,
      66.4,
      21.5
    ],
    [
      "Qwen-VL-Chat",
      "7B",
      4,
      4,
      37.7,
      20.7,
      0.93,
      1.06,
      0.52,
      54.9,
      20.1
    ],
    [
      "ViLA",
      "8B",
      14,
      14,
      41.4,
      28.1,
      1.98,
      2.51,
      1.43,
      67.8,
      23.8
    ],
    [
      "InternVL-Chat-v1.5",
      "20B",
      10,
      10,
      42,
      28.5,
      1.85,
      2.48,
      1.09,
      67.9,
      22.9
    ],
    [
      "MiniCPM-v2.6",
      "8B",
      32,
      32,
      44.4,
      29.9,
      2.27,
      2.41,
      0.94,
      67.3,
      26.3
    ],
    [
      "Kangaroo",
      "8B",
      32,
      64,
      46.4,
      31.2,
      2.32,
      2.97,
      1.54,
      67.2,
      25.9
    ],
    [
      "LLaVA-OneVision",
      "7B",
      16,
      16,
      43.7,
      30.9,
      1.56,
      1.72,
      1.19,
      70.7,
      25
    ],
    [
      "Video-CCAM",
      "14B",
      32,
      96,
      42.9,
      29.1,
      2.76,
      3.57,
      1.85,
      67.8,
      24.8
    ],
    [
      "LongVA",
      "7B",
      32,
      128,
      42.6,
      28.7,
      2.91,
      3.15,
      1.32,
      67.4,
      24.2
    ],
    [
      "VITA",
      "8x7B",
      32,
      32,
      47.4,
      33,
      2.99,
      3.16,
      2.15,
      69.6,
      28
    ],
    [
      "Qwen2-VL",
      "72B",
      32,
      128,
      57.8,
      45.3,
      3.64,
      5.11,
      3.17,
      78.4,
      33.7
    ],
    [
      "InternVL2.5",
      "72B",
      32,
      32,
      59.5,
      44.2,
      3.9,
      5.05,
      2.46,
      74.3,
      34.2
    ],
    [
      "GPT-4o-08-06",
      "-",
      32,
      128,
      58.6,
      44.9,
      5.73,
      8.12,
      4.33,
      76.6,
      39.2
    ],
    [
      "GPT-4mini-08-06",
      "-",
      32,
      128,
      48.4,
      32.6,
      3.68,
      5.07,
      2.13,
      67.4,
      24.9
    ],
    [
      "Gemini-1.5-Pro",
      "-",
      32,
      128,
      50.9,
      37.8,
      3.85,
      5.61,
      2.64,
      74.3,
      28.7
    ],
    [
      "Gemini-1.5-Flash",
      "-",
      32,
      128,
      48.4,
      33.5,
      3.43,
      5.1,
      2.49,
      69.2,
      24.6
    ],
    [
      "Claude3.5-Sonnet",
      "-",
      32,
      50,
      56.5,
      40.3,
      4.17,
      5.99,
      2.73,
      71.3,
      35.6
    ]
  ]
};
