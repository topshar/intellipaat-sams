# Smart Attendance Management System: Intellipaat APM assignment

## How to run the attendance app
1. Open the `app` folder.
2. Double-click **`Attendance.html`**. It opens in any web browser. You don't need to install anything, have internet or log in.
3. Pick a room, press "I've arrived", tap the missing students, add late arrivals, enter the headcount, run the 3-student ID check, then submit. The **Dashboard** tab shows all 10 rooms, and the **History** tab shows every action (you can download it as CSV).

Rules built into the app (from the brief): the teacher is due by **7:55**. Students who arrive by **8:05** count as present. After 8:05 they count as **absent**, and their arrival time is kept. Data stays in that browser on that computer. All names are fictional. More detail: `app/README.txt`.

## How to present
Open `deck/SAMS_APM_deck.pptx` (8 main slides, then appendix A1–A7) and follow `SPEAKER_SCRIPT.md`. The same script is in the speaker notes.

Submission folder. **All student names, roll numbers and IDs are fictional.** Every figure is labelled as measured, estimated, an assumption or a fact from the brief.

## Contents

| Path | What it is |
|---|---|
| `deck/SAMS_APM_deck.pptx` | 8 main slides in plain language (speaker notes on each), plus appendix A1–A7 with the technical detail |
| `SPEAKER_SCRIPT.md` | Slide-by-slide speaking script (about 1 min per slide) + answers to likely questions |
| `deck/script.json` | Source of the script; the build puts it into the speaker notes |
| `deck/build_deck.js` | Script that rebuilds the deck (`npm install pptxgenjs && node build_deck.js`) |
| `plan/plan_v4.md` | Full reasoning: problem, options, decision criteria fixed before the experiment, queue model, MVP, metrics |
| `evidence/queue_model/` | `queue_sim.py` (reproducible, seed 20261208) and its output CSVs for the 8:05:59 and strict 8:05:00 cutoffs |
| `evidence/experiment_kit/` | Printable kit (12 fictional cards + tokens, 60-name roster, door log, observation sheets), hidden answer key, run-sheet, generator script |
| `evidence/trial_data/` | Empty CSV templates for raw trial data + `analyze_trials.py` (turns raw laps into slide numbers and pass/fail against the pre-set criteria) |
| `evidence/photos/` | Trial 1 photos (cards, P/A list) and Trial 2 app screenshots |
| `app/Attendance.html` | The single-file attendance app used in Trial 2 (open in a browser; data stays in the browser) |

## Slide map to the brief

| Brief question | Slide |
|---|---|
| 1. What exactly is the problem? (operational vs technology) | 1 |
| Data analysis challenge (patterns, per-minute rate, 8:05 queue rule, capacity) | 2 (+ A2) |
| 2. Possible solutions, choice and rejections | 3 (+ A6) |
| 3. Workflow 7:55–8:05 for faculty, students, management | 4 |
| 4. What happens when things go wrong (Situations 1–5) | 5 (+ A7) |
| 5. What did the experiment reveal? | 6 (+ A5) |
| 6. MVP and one-classroom pilot | 7 |
| 7. Metrics, targets, instrumentation, failure conditions | 7 |
| Final question (trade-off) + "What My Proposed Solution Cannot Reliably Solve" | 8 |
| AI use appendix | A1 |

## Experiment status
Both trials ran on 2026-12-08: Trial 1 on paper, 12 cards, 140 s; Trial 2 in the app, 60-name roster, 90 s. The facts as reported are in `evidence/trial_data/trial_results_reported.csv`. Per-card laps were not recorded, so `analyze_trials.py` has no lap data to read.

## Remaining steps
1. Get a real photocopy price per side and update slide 7 and A4 (currently an assumption of ₹1–2 per side).

Both trials were solo simulations. In Trial 2 the stopwatch stopped at 8:54:30 PM, before submission at 8:57 PM. The Harini "wrong person" entry was a deliberate test of the correction path.

## Label legend
`[F]` fact from the brief · `[A]` assumption · `[E]` estimate · `[M]` measured · `[Q]` open question
