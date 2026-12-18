# CG-Bench

Open `index.html` directly or serve this folder as a static website. The site uses relative paths, locally bundled fonts and short, silent video excerpts. It has no build, analytics, authentication or inference dependencies.

## Results

The [CG-Bench 1.1 release](https://huggingface.co/datasets/CG-Bench/CG-Bench/blob/main/cgbench_1_1.json) uses the original 2,417-question subset. The three agent runs were evaluated on all 2,417 questions across 1,010 videos. The models used to select the split and the agents scored on it are different evaluations.

The `human` record in `results.js` contains the supplied aggregate reference for 2,417 questions. It uses 2,156 correct answers, 32.8% mean IoU and 1,277 correct answers with temporal IoU above 0.3. The counts determine MCQ and joint accuracy. Human scores cover the full 1.1 release. The chart on evidence uses correct answers as its denominator for each participant. The leaderboard divides joint passes by all questions. No individual human responses were available to calculate domain or threshold breakdowns.

The `agents` records contain per-agent totals and 14 domain breakdowns. Each record stores question count, correct answer count, mean temporal IoU as a percentage and joint pass count. Joint passes require a correct option and temporal IoU strictly above 0.3. Domain names use the source spelling internally. The sensitivity table uses joint counts for thresholds from 0.0 through 0.9 in steps of 0.1, in that order. A missing citation has zero IoU. No per-question prediction files or run logs are bundled.

The original results are the 22 rows of the [published CG-Bench Mini leaderboard](https://cg-bench.github.io/leaderboard/), accessed December 18, 2026. The original columns in the data are model, parameter count, clue frames, long frames, clue accuracy, long accuracy, mIoU, recall at IoU, accuracy at IoU, CRR and open-ended accuracy. The interactive table displays the metric columns. Scoring and question sets differ across releases.

## Paper and visual demonstrations

The navigation and the research section link to the [original paper](https://arxiv.org/abs/2412.12075). The research section also links to its PDF. The CG-Bench 1.1 results are reported separately.

The first screen uses question 1628 from [video PCSqrpAWq1s](https://www.youtube.com/watch?v=PCSqrpAWq1s). The lead still is from 10:37 and the play button opens the human-annotated interval at 10:36–10:40. Six four-second clips cover 10:24–10:48. Each poster is sampled one second into the indicated interval. The question is abbreviated and the released answer stays fixed. Selecting a clip compares its interval with the human reference at 10:36–10:40. This interactive citation is illustrative and does not represent an agent. The six choices are disjoint, so this example only demonstrates IoU zero and one. The detailed demo below allows partial overlap.

The detailed demo uses [source video I6kNd0SX7z4](https://www.youtube.com/watch?v=I6kNd0SX7z4), question 6299. The comparison shortens the question. The interactive test prints the original wording. All timestamps refer to the original recording. The displayed answer and intervals are from the evaluated runs. The interactive test uses a 12-second excerpt and the released human interval of 470 to 473 seconds. No changes to the test affect the published scores.

The video excerpts and frames are included for academic evaluation. Original creators retain their rights. See the [dataset terms](https://huggingface.co/datasets/CG-Bench/CG-Bench). DM Sans and Newsreader are distributed with their SIL Open Font Licenses in `assets/fonts`.
