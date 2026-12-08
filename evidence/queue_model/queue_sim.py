"""
Queue model for H2 (individual verification at the classroom door).
Reproducible: Python 3 standard library only, fixed seed.

Run:   python3 queue_sim.py               (prints table, writes queue_sim_results.csv)
       python3 queue_sim.py --seed 7      (different seed, to show results are stable)

INPUTS (label: [F] fact from brief, [A] assumption)
  [F] Arrival counts per bucket for one 60-student classroom, Day A and Day B.
  [A] Clock times are read at minute resolution, so bucket "7:55-7:59" covers
      7:55:00-7:59:59 (300 s), "8:00-8:02" = 8:00:00-8:02:59 (180 s),
      "8:03-8:05" = 8:03:00-8:05:59 (180 s).
  [A] Students "before 7:55" are all waiting at the door at 7:55:00 (t = 0).
  [A] Arrival shape inside a bucket:
        uniform     -> each arrival time ~ Uniform(bucket start, bucket end)
        front       -> 8:00-8:02 bucket only: 60% ~ U(8:00:00, 8:00:59),
                       40% ~ U(8:01:00, 8:02:59)  (stands in for a bus/lift burst)
  [A] Students arriving after 8:05:59 are excluded (they are late by definition
      and are logged separately; they do not affect the on-time queue).
  [A] One server (the faculty member) starts at 7:55:00, first come first served,
      no breaks.
  [A] Service time per student ~ Uniform(0.6*mean, 1.4*mean). The mean is a
      PLACEHOLDER until Trial 1 measures it.

STATUS RULE MODELLED
  Status is decided by ARRIVAL time at the entrance (= time of joining the queue
  for a door process). Processing time never decides status.
  Primary cutoff  : arrival <= 8:05:59 is on time (t <= 660 s).
  Sensitivity case (--strict): arrival <= 8:05:00 (t <= 600 s). Under this reading
      the brief's "8:03-8:05" bucket is taken as 8:03:00-8:05:00 (120 s), so all 10/14
      students in it are still on time but arrive in a shorter window.

OUTPUTS PER SIMULATED MORNING
  processed_after_cutoff : on-time students whose processing finished after the
                           cutoff, i.e. who WOULD be wrongly marked absent if
                           processing time decided status. Must get a "queued" flag.
  queue_at_cutoff        : students still waiting (not yet started) at the cutoff.
  max_wait_s             : longest time any student waited before service began.
  T1 hands_on            : total faculty service work (sum of service times).
  T4 elapsed             : first service start (7:55:00) -> last service END.
  Every student in the model arrived by the cutoff, so all are PRESENT whatever
  their processing time; processed_after_cutoff only counts who WOULD be wrongly
  marked absent under a (rejected) processing-time rule. Built-in asserts check
  that completion is never capped at the cutoff and T4 >= T1.
  door_until             : clock time the faculty member finishes the last student,
                           i.e. when they can start teaching.

WHY door_until IS ABOUT 8:06 EVEN AT 6 s/STUDENT
  Total service work at 6 s is about 56 x 6 = 336 s (5.6 min), but students keep
  arriving until 8:05:59. The server cannot finish before the last arrival, so the
  finish time is about (last arrival) + (its service), around 8:06:0x. Hands-on time
  (~5.6 min) and elapsed time at the door (7:55 -> ~8:06, ~11 min) are different
  metrics, and both must be reported.
"""
import argparse, csv, random, statistics

BUCKETS = {"A": [8, 22, 16, 10], "B": [3, 9, 30, 14]}  # [F] before7:55, 7:55-59, 8:00-02, 8:03-05


def arrivals(counts, shape, rng, last_end=660.0):
    t = [0.0] * counts[0]
    t += [rng.uniform(0, 300) for _ in range(counts[1])]
    if shape == "uniform":
        t += [rng.uniform(300, 480) for _ in range(counts[2])]
    else:
        n1 = round(counts[2] * 0.6)
        t += [rng.uniform(300, 360) for _ in range(n1)]
        t += [rng.uniform(360, 480) for _ in range(counts[2] - n1)]
    t += [rng.uniform(480, last_end) for _ in range(counts[3])]
    return sorted(t)


def one_morning(counts, mean_s, shape, cutoff, rng):
    free_at = 0.0
    after = queue_at_cut = 0
    max_wait = hands_on = 0.0
    arr = arrivals(counts, shape, rng, last_end=cutoff)
    assert all(x <= cutoff for x in arr), "every modelled student arrived by the cutoff (= present)"
    first_start = None
    for a in arr:
        start = max(a, free_at)
        if first_start is None:
            first_start = start
        svc = rng.uniform(0.6 * mean_s, 1.4 * mean_s)
        free_at = start + svc
        # self-check: completion is a real service end, never capped at the cutoff
        assert free_at >= a + 0.6 * mean_s
        hands_on += svc
        max_wait = max(max_wait, start - a)
        if free_at > cutoff:
            after += 1
        if start > cutoff:
            queue_at_cut += 1
    # self-check: faculty is not free before the LAST student's service has finished
    assert free_at >= arr[-1] + 0.6 * mean_s
    elapsed = free_at - first_start          # T4: first service start -> last service end
    assert elapsed >= hands_on - 1e-9        # elapsed can never be shorter than total work (T1)
    return after, queue_at_cut, max_wait, hands_on, free_at, elapsed


def clock(sec_after_755):
    s = int(round(sec_after_755)) + 7 * 3600 + 55 * 60
    return f"{s // 3600}:{(s % 3600) // 60:02d}:{s % 60:02d}"


def pct(v, q):
    v = sorted(v)
    return v[min(len(v) - 1, int(q * len(v)))]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--seed", type=int, default=20261208)
    ap.add_argument("--runs", type=int, default=5000)
    ap.add_argument("--strict", action="store_true", help="cutoff 8:05:00 instead of 8:05:59")
    ap.add_argument("--means", default="6,8,10,15")
    ap.add_argument("--out", default="queue_sim_results.csv")
    a = ap.parse_args()
    cutoff = 600.0 if a.strict else 660.0
    rng = random.Random(a.seed)
    rows = []
    print(f"seed={a.seed} runs={a.runs} cutoff={clock(cutoff)}")
    for day in "AB":
        for shape in ("uniform", "front"):
            for m in [float(x) for x in a.means.split(",")]:
                r = [one_morning(BUCKETS[day], m, shape, cutoff, rng) for _ in range(a.runs)]
                after, qcut, wait, hands, done, elapsed = zip(*r)
                row = dict(day=day, shape=shape, mean_service_s=m,
                           processed_after_cutoff_median=statistics.median(after),
                           processed_after_cutoff_p95=pct(after, .95),
                           queue_at_cutoff_median=statistics.median(qcut),
                           max_wait_s_median=round(statistics.median(wait)),
                           max_wait_s_p95=round(pct(wait, .95)),
                           T1_hands_on_min_median=round(statistics.median(hands) / 60, 2),
                           T4_elapsed_min_median=round(statistics.median(elapsed) / 60, 2),
                           door_until_median=clock(statistics.median(done)),
                           door_until_p95=clock(pct(done, .95)))
                rows.append(row)
                print(row)
    with open(a.out, "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0]))
        w.writeheader()
        w.writerows(rows)


if __name__ == "__main__":
    main()
