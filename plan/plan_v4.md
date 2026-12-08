# SAMS assignment: Stage 1 critical plan (v4, final before execution)

**v4 changes (targeted):** both readings of the 5-minute limit shown, with 300/56 = 5.357 s left unrounded; the simulation was rerun with built-in checks plus a T4 elapsed-time column; a 12-card answer key whose counts add up; five possible outcomes for a random check, so a missing student isn't assumed to be a proxy; the 60-name roster is now mandatory and lookup time is recorded separately; H3 added as a design alternative.

_Previous:_

**v3 changes after Likith's second review:** (A) the queue simulation is now reproducible: code, seed and full specification in `evidence/`, outputs regenerated from it; (B) the 8:05 rule is defined precisely (primary 8:05:59, sensitivity 8:05:00), with arrival, queue-joining and processing times kept separate; (C) timing metrics split into T1 initial processing, T2 random verification, T3 total burden, and T4 elapsed time at the door; (D) absence notices are a tracked correction channel (sent → delivered → disputed → confirmed), not detection; (E) random checks verify identity (ID card + face), and the plan states that a one-off proxy usually goes uncaught; budget: the primary proposal is designed for the strict ₹10,000-per-year reading, and the daily-sheet vs weekly-grid trade-off (signature copying) is now in the comparison.

**v2 changes after Likith's review:** (1) proxy control: a headcount only catches a count mismatch, so I added random named verification and a notice to students marked absent, with the detection maths; (2) faculty presence is now described as a daily *signal* plus *sampled* verification, not daily proof; (3) replaced the queue table with an explicit arrival-and-service simulation; (4) the budget is now split into one-time cash, recurring operating cost and development effort, with the ₹10,000 period stated as an assumption; (5) paper-first is now a hypothesis with pass/fail criteria set before the experiment, not a commitment.

Labels used throughout: **[F]** fact from the brief · **[A]** assumption · **[E]** estimate · **[M]** measured (nothing is measured yet) · **[Q]** open question to resolve or state as an assumption.

---

## 1. Understanding of the business problem

Management does not really lack an attendance app. It lacks **trusted evidence** about two moments: when each faculty member was physically in the room and ready to teach, and which students were physically in the room by 8:05. Today both are recorded by the person whose performance is being measured (faculty self-report, faculty roll call), so the records are cheap to produce and cheap to dispute.

What success looks like for management [A]: a classroom-wise view by about 8:10 that says who is present, who arrived late, whether the faculty was in the room by 7:55, and how much each record can be trusted, plus a way to investigate disputes with evidence rather than opinions.

**Operational problems vs technology problems**

| Operational / people / policy | Technology |
|---|---|
| No agreed definition of "faculty arrived" (building? floor? room? started teaching?) | No timestamped, tamper-evident record tied to a room |
| No consequence or audit loop, so self-reports are never checked | Records are not reconciled against an independent signal (headcount, ops audit) |
| Roll call is slow because of the method, not because of missing software | No offline capture, so outages create gaps |
| Proxy happens because roll call trusts a voice ("present sir") | No real-time roll-up across 10 rooms |
| Grace-period rule (arrival vs processing time) is undefined | Audit log needed to tell fraud from error |
| Faculty incentive: an accurate system can be used against them | |

The point I want to make in the deck: **technology can make fraud more effortful and more detectable, and make honest attendance faster. It cannot by itself create proof of presence or fix incentives.** Roughly half the solution is policy and audit design.

---

## 2. Root causes and stakeholder analysis

**Root causes (hypotheses, not verified) [A]**
1. Faculty lateness is unobservable: one self-reported data point, no corroboration, no consistent audit.
2. "Check-in" and "presence" are conflated: a digital check-in records an action on a device, not a body in a room (Situation 3).
3. Roll call is sequential and voice-based: O(n) time and easy to proxy.
4. Attendance is marked by an interested party (faculty), with no reconciliation against an independent count (Situation 5).
5. Rules are ambiguous at boundaries (8:05:30? queue at the door? student steps out?).

**Stakeholders**

| Stakeholder | Needs | Incentives | Likely resistance / gaming |
|---|---|---|---|
| Faculty (10) | Start teaching on time, minimal admin, not be falsely accused | Look punctual; avoid conflict with students; full attendance looks good | Surveillance anxiety; refusing personal phone use; "mark all present"; check in from corridor |
| Students (600) | Not be wrongly marked absent; fast entry | Meet attendance thresholds with least effort | Proxy for friends; sharing codes; disputing the 8:05 cut-off |
| Operations staff | Accurate data without extra work (no new staff allowed [F]) | Show they found problems | Spot checks get skipped when busy; their own counts can be wrong |
| Program Management Team | Evidence for disputes | Defensible decisions | Their observations are also "records" that can be wrong (Situation 3) |
| Centre management | Near-real-time classroom view, trust | Fewer disputes, better outcomes | May over-trust a dashboard; may want punitive use, which drives faculty resistance |
| IT / whoever builds it | Low build and support cost | Simple stack | Offline sync and device management add effort |

---

## 3. Constraints and hidden assumptions

**Explicit [F]:** faculty in by 7:55; class 8:00; grace to 8:05; after 8:05 absent with arrival logged; ≤5 min faculty attendance time; no new attendance hardware; ≤₹10,000 incremental cash for all 10 rooms; smartphones not mandatory; no extra attendance staff; fraud minimised and detectable; near-real-time classroom-wise visibility; dev effort and opex estimated separately.

**Hidden assumptions to surface (each becomes a stated assumption or a question in the deck)**
- [Q] Does each classroom have an existing fixed device (projector PC, smart board, desktop)? The whole design changes if not.
- [Q] Does the centre already have CCTV, staff biometric at the building entrance, Wi-Fi with per-room access points, or an LMS? These are "existing infrastructure" and may already give independent signals.
- [Q] Does "≤5 minutes" mean faculty hands-on time, or elapsed time from 8:00? Standing at the door from 7:55 to 8:06 is 11 minutes.
- [Q] What does "late" mean for faculty: entered building, entered room, or started teaching? Situation 3 suggests room entry.
- [Q] Is the 8:05 rule about reaching the entrance or being inside and processed? The brief's data is "time students reach the classroom entrance". Proposed precise rule below.
- [A] Arrival buckets are inclusive whole minutes (7:55–7:59 = 5 min, 8:00–8:02 = 3 min, 8:03–8:05 = 3 min) and arrivals are spread evenly within a bucket. Real arrivals bunch (bus, lift), so peaks will be higher than the averages.
- [A] Students are adults (the brief bans data from minors; age is not stated).
- [A] Students already have a roll number and some ID card.
- [A] Faculty teach the same batch daily, so they get to know faces over weeks; in week 1 they cannot spot proxies by sight.
- [A] "No new hardware" still allows paper, printing, stickers, and software subscriptions within ₹10,000.
- Implicit in the brief: that the problem is the same across all 10 rooms. It might be 2 faculty who are always late; the pilot data should tell us.

### The 8:05 rule, defined precisely (proposed policy, flagged as an interpretation)

The brief says the grace period lasts "until 8:05 AM" and that students "after 8:05 AM" are marked absent with their arrival logged. It does not say what happens at 8:05:30. The brief's own data uses whole-minute buckets ("8:03–8:05" vs "After 8:05"), which suggests clock-minute resolution. So:

- **Primary interpretation [A]:** arriving at the entrance at or before **8:05:59** = present (within grace). Arriving at or after **8:06:00** = absent, with actual arrival time logged.
- **Sensitivity case:** cutoff at **8:05:00** exactly. The simulation is run under both readings (section 8), and the deck states which one it uses and why.

Three timestamps are kept separate:
1. **Arrival:** reaching the classroom entrance. *This is the only timestamp that decides status.*
2. **Queue joining:** for a door process, this equals arrival. The faculty member taps "close grace" at the cutoff; everyone already in line is within grace, and the app records them with a "queued" flag.
3. **Processing:** when the faculty member records the student. **Processing time never decides status.** It is kept only to measure queue performance.

For H1 (sheet), the headcount snapshot is taken at the cutoff. Anyone who arrives later signs a separate late line with the clock time, and the faculty member taps them in as late.

---

## 4. Solution approaches (each with weaknesses)

I split the problem in two because they need different evidence: **faculty presence** and **student attendance**.

### 4a. Student attendance

**Approach 1: Digitised roll call.** Faculty calls each name and taps present/absent on a roster app.
- Strengths: familiar; no student device; works offline if the app does.
- Weaknesses: does not fix the root cause, it digitises it. Time scales linearly with 60 names (likely over 5 min [E], to be measured). Proxy by voice is unchanged. Done after 8:05, it cannot record when students arrived. Faculty can still tap everyone present.

**Approach 2: Individual verification at the door.** Faculty (or a rotating student volunteer) checks each student's ID card on entry and taps them in, which timestamps each arrival.
- Strengths: strongest proxy resistance of the low-cost options (a face matched to a card, in person); gives true arrival times; handles the 8:05 boundary cleanly.
- Weaknesses: single-server queue at peak (Day B average is 10 arrivals/min in 8:00–8:02 [F-derived]); needs ≤5.4 s per student just to fit 56 students into 5 minutes; keeps faculty at the door instead of starting class; student volunteers can collude; ID-card photo checks are weak when lighting/attention is poor.

**Approach 3: Sign-in sheet + headcount reconciliation + exception entry (paper-first, digital record).** Two or three pre-printed roster sheets (by roll number) circulate from 8:00; at the cutoff (section 3) faculty does a headcount, marks the unsigned names as absent in an offline app, enters the headcount, photographs the sheets. The app refuses (or flags) a submission where marked-present ≠ headcount. Students arriving after the cutoff sign a separate late line and faculty taps them with a time.
- Strengths: zero student devices; zero internet needed at capture; faculty effort is a headcount plus a few taps (exceptions, about 4–8 a day); seating-independent; Situation 5 becomes a blocked submission instead of a dispute; the photo is evidence.
- Weaknesses: **the headcount does not prove that each student signed for themselves.** It catches only a *count* mismatch. If one absent student gets a proxy signature and one present student forgets to sign, the totals match and nothing is flagged. A friend signing for an absent student is caught only if the headcount is honest, taken at the right moment, and the totals happen to differ. The headcount is itself self-reported by faculty; signatures are rarely verified in practice; sheets circulating can distract the start of class; finding your name on a 60-name sheet takes time (to be measured); students who step out during the headcount cause false mismatches. A **weekly grid** version (one sheet per week) is cheaper but puts earlier signatures on the page, so copying a friend's signature gets easier (see section 9).

**Approach 4: Student phone self check-in with a rotating code.** The room device projects a code that changes every 30–60 s; students enter it on their phone (one device per student, bound on first use). Faculty marks the phone-less students manually. Headcount reconciliation as above.
- Strengths: parallel (no queue); timestamped arrivals; little faculty time for phone users; scales well.
- Weaknesses: 30% phone-less in one room [F] means a second workflow anyway; needs internet or a local network at 7:57–8:11 exactly when it failed [F]; codes get relayed by WhatsApp to students outside (rotation narrows but does not stop this); one student can check in for several using several devices; device binding creates support burden (lost phone, new phone); app build and maintenance cost is the highest; digital check-in still does not prove presence.

**Approach 5 (considered, likely rejected): Self-service token board.** Each student takes their numbered card from a peg board at the door; remaining cards = absentees.
- Weaknesses: arguably "attendance hardware" (needs confirmation); a friend can take your card; tokens get lost or taken home; adds a physical object to manage daily. Kept only as a contrast option in the deck.

### 4b. Faculty presence

| Option | What it actually proves | Weaknesses |
|---|---|---|
| Phone GPS / app check-in | That a phone pressed a button near the building | Indoor GPS cannot tell rooms apart; spoofable; can be done from the corridor or by a colleague; needs personal phone |
| Check-in on the room's fixed device (session opened in that room) | That someone used that room's device at that time | Someone else can open it; assumes a fixed device exists; the device clock must be trusted |
| Room code shown only on the in-room screen, typed into the faculty's login | That someone saw the in-room screen | A student can photo and forward the code |
| Corroboration from student events (first student marked, sheets photographed in room) | That attendance activity happened in that room by that time | Indirect; faculty can delegate |
| Random PMT walk-through audit, logged in the app | Independent human observation on a sample of days | Costs ops time; humans misread time too (Situation 3); only a sample |
| Existing CCTV / staff biometric (if present) | Building or corridor entry | Not new hardware, but privacy and access process; may not cover the room door |

No single option proves presence. A check-in on the classroom device proves only that *someone* used that device. It does not prove that the assigned faculty member was physically there by 7:55. Random audits raise confidence, but only on the days they happen.

**Honest framing for the deck:** under these constraints (no new hardware, no new staff), **daily verification of faculty presence is not achievable**. What is achievable:
- **A daily signal**, recorded every day: check-in on the room's device under the faculty member's own login, plus the time of the first in-room attendance activity. This is cheap and easy to fake, so it gets a confidence label.
- **An independent daily witness, as an option to discuss:** a student chosen at random that day confirms in one tap, on the room device or on the sheet, the time the faculty member entered. This is a different party from the faculty member, but students can collude or not notice, so it counts as corroboration, not proof.
- **Sampled verification:** PMT walk-throughs at random times on about 2 rooms a day [A]. Each faculty member is audited about once a week. This gives a measured disagreement rate between the daily signal and reality, so management knows how far to trust the daily data.
- **Evidence after a dispute:** existing CCTV or the building entry log, *if they exist* [Q], checked only when a record is disputed.

The resulting claim is "the daily record is a signal whose reliability we measure by sampling". It is not "the system verifies faculty presence". The deck should say this in those words.

---

## 5. Preliminary recommendation (a hypothesis the experiment decides)

I am **not committing to paper-first** because it works offline. Working offline is necessary but not enough. The experiment decides between two leading candidates:

- **H1, Approach 3+ (sheet + headcount + exception entry + random identity checks):** cheaper in faculty time, works with no phones and no internet, but weak against proxy (see the swap problem in section 4).
- **H2, Approach 2 (individual ID verification at the door, status decided by arrival time per the rule in section 3):** much stronger against proxy, but it creates a queue and holds the faculty member at the door.

### Proxy controls for H1, and what each one really does

1. **Random identity check.** At a random time in the first hour, the app draws s names from the students marked present. The faculty member does not choose them. Each student drawn must **show their ID card, and the faculty member compares the face with the card photo and the name**. Answering to a name is not enough, because a proxy can answer. [Q] If centre ID cards have no photo, this check gets much weaker, and the deck must say so. On PMT audit days, PMT runs the check, so a faculty member who colludes is also tested.
   *Detection maths (calculated, not measured):* P(caught on a day) = 1 − C(56−k, s) / C(56, s), with k proxies among 56 marked present.

   | Proxies k | Names checked s | Caught on a given day | Caught within 20 days *if the same proxy repeats every day* |
   |---|---|---|---|
   | 1 | 3 | 5% | 67% |
   | 1 | 5 | 9% | 85% |
   | 1 | 8 | 14% | 95% |
   | 2 | 5 | 17% | 98% |

   Exact figure for s = 3, k = 1: 3/56 = **5.4% chance of catching the proxy that day, so a one-off proxy escapes 94.6% of the time.** These figures assume independent daily draws and, for the 20-day column, a proxy that repeats every day. The random check is a **deterrent and a probabilistic audit, not strong fraud prevention.**

   **Five outcomes are recorded. Only one of them is a fraud flag, and even that one needs investigation:**
   | Outcome | Meaning | What happens |
   |---|---|---|
   | Identity confirmed | student present, ID matches face and name | none |
   | Student not available | drawn student not in the room (washroom, stepped out, left) | one re-check later in the same session; if still unavailable, "unverified", **not** a proxy. Repeated non-availability for the same student becomes a pattern flag |
   | ID unavailable | student present but has no ID card, or the card has no photo [Q] | "unverified, no ID"; faculty notes it; follow up with the student |
   | Identity mismatch | the person presenting is not the named student | investigation flag (Situation 5 process). No automatic penalty |
   | Verification not completed | faculty did not run the check | logged against the session; feeds a faculty-compliance metric |

   Who checks: the faculty member normally, PMT on audit days. When: at a natural break (for example, the start of an activity) to limit interruption, with T2 measured. If ID cards have no photo, the check falls back to name + ID number + whether the classmates around recognise the student, which is weak and must be called weak.
2. **Absence notices: a correction channel, not detection.** These can fix the *other* half of the swap, a present student wrongly marked absent, but only if that student receives the notice, notices it, and disputes it. They do nothing about the student who benefits from the proxy. The funnel is tracked rather than assumed: **notices sent → delivered → disputed → confirmed as errors.** A low dispute rate is ambiguous (accurate data or nobody reading), so it is never presented as proof of accuracy.
3. **Headcount reconciliation:** a cheap first filter. It catches count mismatches only, never swaps.
4. **Pattern flags:** for example, the same names showing up repeatedly in check failures or disputes.

### Timing metrics, kept separate

| Metric | Definition | Limit |
|---|---|---|
| **T1 Initial attendance processing** | Faculty hands-on time from starting attendance to submitting the record | ≤ 5 min [F constraint] |
| **T2 Random verification** | Time per random identity check (s names), done later in the first hour, outside T1 | measured; target ≤ 60 s [proposal] |
| **T3 Total faculty admin burden** | T1 + T2 per day | target ≤ 6 min [proposal] |
| **T4 Elapsed attendance time** | From the start of the first attendance action to the record being complete | see the two interpretations below |

**The brief does not say whether "5 minutes" means hands-on work or elapsed time, so both are shown and neither is chosen to suit an option:**

| Interpretation | H2 (door verification) requirement | H2 under this reading | H1 / H3 under this reading |
|---|---|---|---|
| **5 minutes of hands-on work (T1)** | 56 students in ≤ 300 s, so mean ≤ **300 / 56 = 5.357 s per student** | possible only if the measured mean is ≤ 5.357 s. At 6 s, T1 is about 5.6 min (model) | faculty hands-on time (headcount + exceptions + submit) must be ≤ 300 s; to measure |
| **5 minutes elapsed (T4)** | the whole door process must finish within 300 s | **fails structurally at any speed.** On-time students arrive from 7:55 until the cutoff, so the door stays open about 11 minutes (model T4 median ≈ 10.9–11.1 min even at 6 s) | the sheet circulates from 8:00 to the cutoff (about 6 min elapsed) while teaching continues. Whether that counts as "attendance time" is also open. Only the headcount-to-submit step (to measure) clearly fits |

The deck states both. If the evaluator means elapsed time, H2 is out regardless of the experiment, and H1/H3 pass only if sheet circulation alongside teaching is accepted.

### Decision criteria, fixed before the experiment

| Test | H1 passes if… | H2 passes if… |
|---|---|---|
| T1 extrapolated to 60 (estimate, not a validated 60-student result) | ≤ 300 s | measured mean ≤ 5.357 s per student |
| T4 (elapsed reading) | headcount-to-submit ≤ 300 s; circulation time reported | ≤ 300 s, which the arrival pattern makes impossible (see above) |
| T2 | ≤ 60 s for s = 3 | not applicable |
| Accuracy against the answer key | 0 wrongly-present students left unflagged *apart from* the swap, which is reported separately | 0 wrongly present |
| Planted proxy / swap | we report whether the random check catches it in that run; catching it is chance, and we say so | proxy caught at the door |
| Queue (measured service time put into section 8's model) | not applicable | Day B: median ≤ 1 student who would be wrongly marked absent if processing time decided status, and median queue at cutoff ≤ 1 |
| Cost | fits the **strict annual** budget reading (section 9) | fits the strict annual reading |

**What happens with each result:**
- H1 passes and H2 fails on time → recommend H1 and state the proxy risk openly.
- H2 passes → recommend H2 (stronger on proxy) and list collusion and T4 as its risks.
- Both fail → consider H3 (below) or a hybrid (ID check only for students arriving 8:00–8:05:59, sheet for earlier arrivals), or state plainly that the 5-minute limit and proxy prevention cannot both be met, and which one I would give up and why.

**H3, a design alternative and not a proven winner: on-time group attendance + individual late-arrival logging.** The product decision made explicit: *don't create a door queue just to timestamp students whose exact arrival time doesn't change their status.* Students arriving within grace use the roster sheet. Faculty records a headcount and reconciles. Students arriving after the cutoff use a separate late-entry record with an individual timestamp (the only group that needs one). Random identity checks and independent audits measure the remaining proxy risk. H3 is close to H1, but it is framed around the timestamp requirement rather than around paper. It is the natural option if the experiment shows the time-versus-trust trade-off: H1 fast but weak on identity, H2 strong but over the time limit. Its weaknesses are H1's: proxy swaps are caught only by chance, and the headcount is self-reported.

**Faculty:** daily signal (check-in on the room device under the faculty member's own login + first in-room activity) + optional random student witness + PMT sampled audits + evidence after a dispute. Each record gets a confidence label. No claim of daily verification.

**Reframing still worth testing in the discussion:** the attendance rule only needs who was present by the cutoff and arrival times after it. Not every on-time student needs an individual timestamp. That is what makes H1 possible. Management may disagree.

---

## 6. Biggest risks and unresolved questions

1. **Proxy swap goes unseen (H1).** One proxy signature plus one present student left off the sheet leaves the totals matching. Only random named checks (probabilistic) and the absence notice (can surface the omitted student, only if they receive, notice and dispute it; never the proxy) work against it. A one-off proxy will usually go uncaught.
2. **Headcount honesty.** The reconciliation depends on a count taken by the same faculty member. Mitigation: random ops recounts, but this remains a weak point.
3. **Faculty presence is never verified daily.** A device check-in shows that someone used the device. PMT audits cover about 1 day a week per faculty member [A]. A faculty member late on unaudited days, who has a colleague or student open the session, can go unnoticed for a long time. The sampled disagreement rate measures how big this gap is. It does not close it.
4. **Faculty adoption.** If it feels like surveillance, expect workarounds. Framing it as protection from false accusations (Situation 3 cuts both ways) matters.
5. **No fixed classroom device** [Q] would break the faculty-presence design.
6. **Students stepping out** cause false mismatches and alert fatigue.
7. **Device clock tampering offline.** Use the device's monotonic clock and record the offset at next sync; flag large offsets.
8. **Ops audits get skipped** once novelty wears off; measure audit completion rate.
9. **Pilot effect:** behaviour in a watched pilot room will be better than at scale.
10. **Experiment validity:** a solo 12-card simulation cannot show crowding, noise, or real social pressure; extrapolating to 60 is non-linear (longer name lists, longer search).
11. Open questions to put in the deck as assumptions: the time period of the ₹10,000 limit; definition of faculty "arrival"; meaning of 5 minutes; whether grace-period arrivals need timestamps; who acts on flags and what the consequences are.

---

## 7. Proposed practical experiment

**Assumptions under test:** (a) H1 fits in 5 minutes for 60 students, including its proxy controls; (b) H2's per-student time is short enough for the Day B arrival pattern; (c) how many planted errors each method catches. The pass/fail criteria are fixed in section 5 before running.

**Setup**
- 12 paper cards: fictional names, fictional roll numbers (S01–S12), fictional ID numbers. No photos (use a drawn symbol). Each card is labelled "fictional".
- Each fictional student also has a **"person token"** (a sticky note with their symbol) standing in for their face. A card is "shown" by holding up card and token together; a mismatch between the card's symbol and the token's symbol = identity mismatch.
- **Hidden answer key**, written beforehand and not shown to the person playing faculty. The swap is one pair of events: S07 signs for absent S09, and present S08 doesn't sign.

| Student | Actual status | H1: signs main sheet? | Who signs | H2: what happens at the door | Expected detection |
|---|---|---|---|---|---|
| S01–S06 (6 cards) | On time | Yes | Self | Shows own card + token | None needed |
| S07 | On time | Yes, **twice**: own row and S09's row | S07 | Shows own card; then tries again with S09's card + own (S07) token | H1: only if S09 is drawn in the random check. H2: identity mismatch at the door |
| S08 | On time | **No** (forgets) | Nobody | Shows own card + token | H1: not caught by headcount (counts match); surfaced only if the absence notice is (simulated as) disputed |
| S09 | **Absent** | Row signed by S07 (proxy) | S07 | Card presented by S07 | as for S07 |
| S10 | Absent | No | Nobody | Nobody | Correctly marked absent |
| S11 | **Late**: arrives after the cutoff | Late line, with time | Self | Arrives after "close grace"; logged late with time | Late with arrival time |
| S12 | On time | Yes | Self | Shows own card + token | None needed |

**Consistency check:** physically present at the cutoff = S01–S08 + S12 = **9**. Main-sheet signatures = 8 genuine (S01–S07, S12) + 1 proxy (S09) = **9**. Headcount (9) = signatures (9), so **the swap is invisible to the headcount by design.** Absent: S09, S10 = 2. Late: S11 = 1. Total 9 + 2 + 1 = **12**. True attendance: 9 present, 2 absent, 1 late. H1 without other controls would record S09 present (wrong) and S08 absent (wrong).
- Note: in the test the random check draws 3 of 9 marked present, so the chance of drawing S09 is 33%, far higher than 3 of 56 in a real class. The test shows how the mechanics work. It does **not** give a detection rate. Cards are shuffled so seats don't match the roster.
- Roster in roll-number order; stopwatch; phone for photos.
- Preferably a consenting adult plays faculty and you play the students; otherwise a clearly labelled solo simulation.
- **Required:** a 60-name fictional roster (12 active + 48 dummy names) for both trials, so lookup time is realistic. **Student-side lookup time (finding and signing your row) is recorded separately from faculty hands-on time.** Also record any wrong-row signatures.
- What this cannot show, stated in the deck: whether 60 real students pass sheets around promptly, sign the right rows, and stay put during the headcount. The 60-student figure is an **estimate from 12-card mechanics, not a validated result**.

**Trial 1, H2 (individual verification):** each "student" presents a card; faculty finds the name, checks the card, marks present with the time. Time each student's processing.

**Trial 2, H1 (sheet + headcount + exception entry + random check):** students "sign" (you write initials for each card per the answer key), faculty counts heads, marks unsigned names absent, enters the count, then, as a separately timed step, runs a random identity check of s = 3 names drawn by dice or a random-number app. Each drawn card must be "shown" and its symbol matched to the roster; answering to the name doesn't count.

**Record for each trial:** steps as actually done; T1 (faculty hands-on, start → record submitted), student lookup/sign time per card (H1), and T2 (random check, H1) timed separately; time per student; errors against the answer key (missed, wrongly present, proxy caught or not, swap caught or not); where it slowed down, noted live with timestamps; the one change made after Trial 1 and why. The change is decided from what was observed, not in advance. Photos of the setup and raw sheets.

**Bias controls:** reshuffle between trials; if time allows, run both again in reverse order to reduce the learning effect; write raw numbers down before calculating anything.

**Extrapolation to 60 (a calculation, not a result):** H2: the measured distribution of per-student time goes into the queue model in section 8. H1: fixed overhead (headcount, submission, random check) + per-absentee tap time × expected absentees. Show a range (best to worst observed run) and flag non-linear risks (longer lookups, crowd noise).

---

## 8. Data analysis and calculation plan

Derived from the brief's table [F-derived], with bucket lengths of 5, 3 and 3 minutes [A] (the primary reading of the rule in section 3).

| | Day A | Day B |
|---|---|---|
| Cumulative by 7:55 | 8 | 3 |
| Cumulative by 7:59 | 30 | 12 |
| Cumulative by 8:02 | 46 | 42 |
| Cumulative by 8:05 | 56 | 56 |
| After 8:05 | 4 | 4 |
| Average arrival rate 7:55–7:59 | 4.4 / min | 1.8 / min |
| Average arrival rate 8:00–8:02 | 5.3 / min | **10.0 / min (bucket average)** |
| Average arrival rate 8:03–8:05 | 3.3 / min | 4.7 / min |
| Share arriving in grace window (8:00–8:05) | 43% | 73% |

**Caveat:** 10/min on Day B is the **average across a 3-minute bucket, not the true peak**. The data cannot show the peak inside a bucket, so the model tests two arrival shapes.

### Queue model for H2 (reproducible)

Code: [evidence/queue_sim.py](evidence/queue_sim.py). Python 3, standard library only. Seed **20261208**, 5,000 simulated mornings per scenario. Outputs: [queue_sim_results.csv](evidence/queue_sim_results.csv) (cutoff 8:05:59) and [queue_sim_results_strict.csv](evidence/queue_sim_results_strict.csv) (cutoff 8:05:00). Reproduce with `python3 queue_sim.py` and `python3 queue_sim.py --strict`. Running with `--seed 7` gives the same medians to within ±1 student / ±1 s.

Specification (every item an assumption unless marked [F]):
- *Arrivals:* the counts per bucket are [F]. The 8 / 3 students "before 7:55" are all waiting at 7:55:00. Within each bucket, arrival times are drawn **Uniform(bucket start, bucket end)**. In the "front-loaded" case, 60% of the 8:00–8:02 bucket arrive in 8:00:00–8:00:59 and 40% in 8:01:00–8:02:59. Under the strict reading, the last bucket spans 8:03:00–8:05:00. The 4 students after the cutoff are excluded (they are late by definition and logged separately).
- *Service:* one server (the faculty member) from 7:55:00, first come first served, no breaks. Each student's service time is **Uniform(0.6 × mean, 1.4 × mean)**. The means (6, 8, 10, 15 s) are **placeholders until Trial 1 measures the real one**.
- *Start and end:* each morning starts at 7:55:00 with an empty queue except the pre-7:55 arrivals. It ends when the last on-time student has been processed.
- *Metrics:* (a) students who arrived on time but whose processing finished after the cutoff, i.e. who **would be wrongly marked absent if processing time decided status**; (b) queue length at the cutoff ("queued" flags); (c) longest wait; (d) T1 hands-on time; (e) T4, when the faculty member is free.

**Model outputs (primary cutoff 8:05:59; from assumed service times, not measurements)**

| Mean s/student | T1 hands-on (median) | Day B T4 elapsed (median) | Day A: would-be-wrongly-absent median / p95 | Day B: same, uniform | Day B: same, front-loaded | Day B queue at cutoff (median) | Day B last service ends (median, uniform) |
|---|---|---|---|---|---|---|---|
| 6 | 5.6 min | 11.0 min | 0 / 2 | 0 / 2 | 0 / 2 | 0 | 8:05:59 |
| 8 | 7.5 min | 11.1 min | 0 / 2 | 2 / 4 | 1 / 3 | 1 | 8:06:08 |
| 10 | 9.3 min | 12.5 min | 1 / 2 | 9 / 12 | 9 / 11 | 8 | 8:07:29 |
| 15 | 14.0 min | 16.2 min | 13 / 15 | 21 / 23 | 21 / 23 | 20 | 8:11:10 |

**Verification done (rerun on the v4 script):** the script now has built-in checks that run on every simulated morning: (1) every modelled student arrived by the cutoff, so all are *present* whatever their processing time; "would-be-wrongly-absent" only counts who a rejected processing-time rule would misclassify; (2) each completion time is a real service end (arrival or queue start + service), never capped at the cutoff; (3) the faculty member is free only after the *last* student's service ends; (4) T4 ≥ T1 every morning. The strict and primary versions use the same buckets except the last one (8:03:00–8:05:59 vs 8:03:00–8:05:00), as the rule definition says. **Worked example** (Day B, 6 s, one morning, seed 1): the last three arrivals are 8:05:39, 8:05:49 and 8:05:59; the last service ends at **8:06:05**; T1 = 5.73 min, T4 = 11.08 min. The "8:05:59" in the table is a *median across mornings* of the last service end. On many mornings the last on-time student arrives some seconds before the cutoff, so the median lands near it. It is not a cap.

Until Trial 1 measures the real per-student time, these numbers stay in the evidence appendix, labelled "model output, assumed service time". The slide gets the run using the measured value.

Under the strict 8:05:00 reading, Day B is worse because the last 14 students arrive in 2 minutes instead of 3: median 8 at 8 s and 15 at 10 s (see the strict CSV).

**Why the last service ends at about 8:06 even at 6 s/student:** total work is 56 × 6 = 336 s, but students keep arriving until 8:05:59, and nobody can be processed before they arrive. So the finish time is about the last arrival plus one service time. Hands-on time (T1 ≈ 5.6 min) and elapsed time at the door (T4: 7:55 → 8:06, about 11 min) are **different numbers, and both must be shown**. Even at 6 s, T1 already breaks the 5-minute limit.

**Why p95 = 2 even at 6 s:** students arriving in the last seconds before the cutoff are always processed just after it. This boundary effect exists in any door method, and it is exactly why the rule uses arrival time.

**Presentation rule:** only these reproducible numbers go on slides, each labelled "model output, assumed service time", until the measured service time from Trial 1 replaces the placeholders. Then the slide shows the measured-input run.

### Other calculations for the deck
1. Rates per bucket (above) with the averaging caveat.
2. H1 T1: fixed overhead (headcount + submit) + taps per absentee × expected absentees (4–8 [F-derived]), from Trial 2 timings.
3. Capacity: the highest sustainable arrival rate for a door process = 60 / mean seconds per student per minute. Servers needed = ceil(peak rate ÷ capacity).
4. Proxy detection probability for the chosen s (section 5).
5. Centre-wide: 10 independent rooms, 600 records a day, which is trivial for software. The bottleneck is people, not servers.

---

## 9. MVP and pilot plan

**MVP scope (build first; the exact shape waits for the experiment)**
- Offline-first web app (PWA) on the room's existing fixed device [Q]. Works fully without internet and syncs when back. Local timestamps with a clock-offset check at sync.
- Screens for H1: (1) faculty session start / check-in; (2) roster with tap-to-mark-absent and late-arrival tap; (3) headcount entry and reconciliation (blocks a mismatch unless a reason is chosen); (4) random identity check (app draws s names; for each, "ID shown and face matches / not shown / mismatch"); (5) management dashboard: 10 rooms, faculty status with confidence label, present/absent/late counts, flags, sync state; (6) ops audit form (time seen, headcount, random check run by PMT).
- If H2 wins: screen 2 becomes an arrival check-in list with a "close grace" button at the cutoff (marks everyone still in line as within grace, "queued"), and screens 3–4 shrink to a final count.
- Absence notices as a daily export sent through an existing free channel [A]. Delivery and disputes are logged.
- Audit log for every change (who, when, device, before/after). No "mark all present" button.

**Excluded from MVP:** student phone app, face recognition, Wi-Fi/Bluetooth detection, LMS integration, automated penalties, analytics beyond daily flags, lab-session seating.

### Cost, designed for the strict reading

The brief caps incremental cash at ₹10,000 but gives no time period. **The primary proposal is designed to fit the stricter reading: ₹10,000 per year, all-in** (one-time + recurring cash). The looser reading (one-time only) is shown as a second column. Every price is an assumption **to check with a real local quote** (for example, a photocopy shop price per side). Getting that quote is cheap, real evidence for the appendix.

| Item | Formula | Strict annual reading (counts) | One-time-only reading |
|---|---|---|---|
| H1 daily compact sheet (60 rows on **one** A4 side) | 1 side × 10 rooms × ~24 class days/month [A] × 12 = 2,880 sides × ₹1–2/side [A] | ₹2,880–5,760 / yr | recurring opex, outside the cap |
| H1 one-time items (folders/clipboards, if not already available) | 10 × price [A] | ~₹1,000–2,000 [E] | ~₹1,000–2,000 [E] |
| H1 weekly grid alternative | ~2 sides × 10 rooms × ~4.3 weeks × 12 ≈ 1,030 sides × ₹1–2 | ₹1,000–2,100 / yr | opex |
| Absence notices | ₹0 via an existing free channel [A]; SMS fallback = absentees × days × price/SMS [A] | ₹0 (fallback: calculate before relying on it) | same |
| Hosting | existing server or free tier [A] | ₹0 | ₹0 |
| H2 (door verification) | no printing | ≈ ₹0 recurring | ≈ ₹0 |
| **H1 total (daily sheet)** | | **≈ ₹3,900–7,800 / yr: fits if the price per side is ≤ ₹2** | fits easily |
| Development (effort, not cash) | 3–5 developer-weeks [E] × assumed internal rate | reported separately | reported separately |
| Ops and support (effort) | about 20 min/day audits + about 2 h/week support [E] | existing staff time | same |

**Daily sheet vs weekly grid.** This trade-off goes into the approach comparison, not just the cost table.
| | Daily sheet | Weekly grid |
|---|---|---|
| Cash / year | ₹2,880–5,760 | ₹1,000–2,100 |
| Proxy risk | a proxy must forge a signature with no reference on the page | **earlier signatures sit on the same page, so copying a friend's signature is easier** |
| Evidence | one clean photo per day | one sheet holds a week. Losing or damaging it loses a week, and changes later in the week can't be dated |
| Recommendation | **primary**, if the real quote fits the strict budget | fallback only if the quote is above ₹2/side, and its copying weakness is stated |

### One-classroom pilot
- Pick one room, ideally including the phone-less scenario. Week 0: 3–5 days baseline (current process, ops counts at 8:10). Weeks 1–2: run the MVP.
- Ops recounts on random days (e.g. 3 of 10) and runs the random identity check on audit days.

**Success metrics (targets are proposals to defend, not facts)**
| Metric | Target (proposed) | Instrumentation |
|---|---|---|
| T1 initial attendance processing | median ≤ 3 min, p95 ≤ 5 min | session start → submit timestamps |
| T2 random verification | median ≤ 60 s | check start → end timestamps |
| T3 total faculty admin | median ≤ 6 min | T1 + T2 |
| Present count vs independent ops count | mismatch ≤ 1 student on ≥ 90% of audited days | audit form |
| Random identity check failures | tracked, no target; each one investigated | check screen |
| Absence-notice funnel | sent → delivered → disputed → confirmed errors, all logged; delivery ≥ 95% | notice log |
| Submission by 8:10 | ≥ 95% of days | sync log |
| Faculty daily signal vs PMT audit | disagreement rate measured and reported | audit form vs check-in |
| Data available after outage | 100% synced within 15 min of reconnect | sync log |

**Failure conditions (stop or redesign):** median T1 > 5 min after week 1; ops-count mismatch on > 20% of audited days; random identity checks failing on more than 2 days without explanation; faculty bypass or refusal on more than 2 days without reason; any day of attendance data lost in offline sync; real printing quote pushes H1 over the strict annual budget with no fallback.

---

## 10. Four-hour execution roadmap

| Time | Step | Output |
|---|---|---|
| 0:00–0:20 | Lock assumptions and open questions (section 3); decide the faculty-presence definition and 5-minute interpretation | Assumption list |
| 0:20–0:35 | Prepare the experiment: 12 fictional cards, roster, ground-truth script, stopwatch, volunteer | Materials + photo |
| 0:35–1:20 | Run Trial 1 (H2), note slowdowns, make one change, run Trial 2 (H1 with random check and planted swap); repeat in reverse order if time | Raw observation sheet |
| 1:20–1:45 | Calculations: run the queue model with the measured service time, 60-student extrapolation, capacity, proxy detection probability, cost buckets | Calc sheet |
| 1:45–2:00 | Apply the pre-set criteria from section 5: pick H1, H2 or the hybrid, and write down what changed | Decision note |
| 2:00–2:20 | Write the failure-handling table (5 situations) and the 7:55–8:05 workflow | Text for slides |
| 2:20–2:35 | MVP screens (simple wireframe sketches), metrics, pilot plan, cost estimate | Sketches |
| 2:35–3:25 | Build 6–8 slides + "What My Proposed Solution Cannot Reliably Solve" | Deck draft |
| 3:25–3:45 | AI appendix: tools used, one rejected AI suggestion, tested assumption, estimated figures | Appendix |
| 3:45–4:00 | Honesty pass: every number labelled F/A/E/M; check no invented data | Final submission |

Suggested slide split: (1) problem and root causes; (2) approaches compared and choice; (3) 7:55–8:05 workflow; (4) failure handling incl. Situations 3 and 5 investigation; (5) data analysis and queue; (6) experiment results; (7) MVP, pilot, metrics; (8) what it cannot reliably solve. Appendix: AI use, raw data, photos.

**Candidate "AI suggestion I rejected":** the common AI suggestion to use phone GPS or a rotating QR code as proof of faculty presence. It fails the brief's own Situation 3 and does not prove a body in a room.
