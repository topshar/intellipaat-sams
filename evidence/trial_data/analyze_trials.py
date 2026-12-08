"""
Turn the raw experiment data into the numbers used on slides 2, 6 and A2.
Nothing here invents data: if a CSV is empty, the script says so and stops.

Fill in (from the paper observation sheets, unrounded):
  trial1_h2_door_laps.csv            one row per student processed at the door
  trial2_h1_student_signing_laps.csv one row per signature (student-side time)
  trial2_h1_faculty_phases.csv       faculty phase timings (T1 phases + T2)
  trial2_h1_outcomes.csv             counts and answer-key outcomes

Run:  python3 analyze_trials.py
"""
import csv, os, random, statistics, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "queue_model"))
import queue_sim as q  # noqa: E402

LIMIT_S = 300.0
PER_STUDENT_LIMIT = LIMIT_S / 56  # 5.357142... s, kept unrounded


def rows(name):
    with open(os.path.join(HERE, name), newline="") as f:
        return [r for r in csv.DictReader(f)]


def nums(rs, col):
    out = []
    for r in rs:
        v = (r.get(col) or "").strip()
        if v:
            out.append(float(v))
    return out


def trial1():
    laps = nums(rows("trial1_h2_door_laps.csv"), "lap_seconds")
    if not laps:
        print("Trial 1: no data yet (trial1_h2_door_laps.csv is empty).")
        return
    mean = statistics.mean(laps)
    print(f"Trial 1 (H2 door check), n={len(laps)} laps [MEASURED]")
    print(f"  T1 in trial = {sum(laps):.1f} s; mean {mean:.2f} s; min {min(laps):.1f}; max {max(laps):.1f}")
    print(f"  Extrapolated T1 for 56 students = {56 * mean:.0f} s [ESTIMATE from 12-card mechanics]")
    print(f"  Hands-on limit needs mean <= {PER_STUDENT_LIMIT:.3f} s -> {'PASS' if mean <= PER_STUDENT_LIMIT else 'FAIL'}")
    print("  Elapsed-time reading: FAIL at any speed (door open from 7:55 until the cutoff).")
    for day in "AB":
        rng = random.Random(20261208)
        res = [q.one_morning(q.BUCKETS[day], mean, "uniform", 660.0, rng) for _ in range(5000)]
        after = sorted(r[0] for r in res)
        qcut = sorted(r[1] for r in res)
        print(f"  Queue model, Day {day}, measured mean: would-be-wrongly-absent median {statistics.median(after):.0f} "
              f"(p95 {after[int(.95 * len(after)) - 1]}), queue at cutoff median {statistics.median(qcut):.0f} [MODEL, measured input]")


def trial2():
    sign = nums(rows("trial2_h1_student_signing_laps.csv"), "lap_seconds")
    phases = {r["phase"]: (r.get("seconds") or "").strip() for r in rows("trial2_h1_faculty_phases.csv")}
    out = {r["field"]: (r.get("value") or "").strip() for r in rows("trial2_h1_outcomes.csv")}
    t1_parts = ["headcount", "mark_unsigned_absent", "reconcile", "submit"]
    if not sign and not any(phases.get(p) for p in t1_parts):
        print("Trial 2: no data yet.")
        return
    print("Trial 2 (H1 sheet + headcount) [MEASURED]")
    if sign:
        print(f"  Student signing (student time, not faculty): mean {statistics.mean(sign):.2f} s, n={len(sign)}")
    if all(phases.get(p) for p in t1_parts):
        t1 = sum(float(phases[p]) for p in t1_parts)
        print(f"  Faculty T1 in trial = {t1:.1f} s")
        absent = out.get("students_marked_absent")
        if absent:
            n_abs = len([x for x in absent.replace(";", ",").split(",") if x.strip()])
            per_tap = float(phases["mark_unsigned_absent"]) / max(n_abs, 1)
            present = float(out.get("headcount") or 9)
            # headcount time scales with heads counted (assumed linear); reconcile and submit treated as fixed
            head60 = float(phases["headcount"]) * 56 / present
            fixed = head60 + float(phases["reconcile"]) + float(phases["submit"])
            lo, hi = fixed + 4 * per_tap, fixed + 8 * per_tap
            print(f"  Extrapolated T1 for 60 (56 heads, 4-8 absentees) = {lo:.0f}-{hi:.0f} s "
                  "[ESTIMATE: headcount scaled linearly from the trial; a real 60-person count was not tested]")
            print(f"  T1 <= 300 s -> {'PASS' if hi <= LIMIT_S else 'CHECK: upper end exceeds 300 s'}")
    if phases.get("random_check_T2"):
        t2 = float(phases["random_check_T2"])
        print(f"  T2 random check = {t2:.1f} s -> {'PASS' if t2 <= 60 else 'FAIL'} (target <= 60 s)")
    print(f"  S09 recorded as: {out.get('S09_recorded_as') or '?'} (truth absent); "
          f"S08 recorded as: {out.get('S08_recorded_as') or '?'} (truth present)")
    print(f"  Headcount {out.get('headcount') or '?'} vs signatures {out.get('signatures_counted') or '?'} "
          "(expected equal: the swap is invisible to the count)")


if __name__ == "__main__":
    trial1()
    print()
    trial2()
