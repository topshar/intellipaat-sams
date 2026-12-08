# Smart Attendance Management System (SAMS)
Intellipaat APM assignment: a simple attendance system for 10 classrooms × 60 students, with no new hardware and a budget under ₹10,000.

## Run the app
1. Download this repo (Code → Download ZIP) and unzip it.
2. Open the `app` folder and double-click **Attendance.html**.
   It opens in any browser. No install, no login, works without internet.

## How to use
1. **Take attendance:** pick a room and press **I've arrived** (records the teacher's time).
2. Everyone starts as present. Tap a student to mark them **absent**.
3. Add **late students** with their arrival time.
4. Type the **headcount**. The app shows whether it matches the list.
5. Press **Pick 3 students** for a random ID check, tap the result, then **Submit**.
6. **Dashboard:** all 10 rooms at a glance, with problems in red.
7. **History:** every action with time. Download it as CSV.

## Rules built in
- Teacher is due by **7:55 AM**.
- Students arriving by **8:05 AM** count as present.
- After 8:05 they count as **absent**, and their arrival time is still recorded.
- Data is saved in the browser on that computer.

## What's in this repo
| Folder | Contents |
|---|---|
| `app/` | The attendance app |
| `deck/` | Presentation (8 slides + appendix) |
| `plan/` | Full reasoning and analysis |
| `evidence/` | Experiment kit, trial results, photos, queue model |

## Notes
- All names, roll numbers and IDs are fictional.
- Figures are labelled: `[F]` fact from brief, `[M]` measured, `[E]` estimate, `[A]` assumption.
- This is a prototype. It has no shared server, so each computer keeps its own data.
