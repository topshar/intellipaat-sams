# Speaker script: Smart Attendance (simple version)

About 1 to 1.5 minutes per slide, roughly 10 minutes in total. Short sentences: say them in your own words. The same text is in each slide's speaker notes.

## Slide 1: The real problem: nobody can trust the attendance record

Thank you. Let me start with the problem.

We have 600 students in 10 classrooms. All classes start at 8 o'clock.

Management has two worries. First, some teachers may come late. Second, some students come late, and sometimes a friend answers 'present' for someone who isn't there.

Today the teacher writes down their own arrival time, and the teacher takes the attendance. So the person being checked is also the person writing the record. That is why nobody fully trusts it.

I split the problem into two parts. On the left are people and rules problems. For example, nobody has agreed what 'arrived' means, and nobody ever double-checks. On the right are technology problems. There is no time-stamped record, nothing works when the internet goes down, and there is no single screen for all 10 rooms.

The rules along the bottom come from the brief: teacher in by 7:55, students allowed until 8:05, at most 5 minutes for attendance, ₹10,000, no new machines, and no student phones required.

So my main message is this: an app alone won't fix it. About half of the fix is simple rules and surprise checks.

## Slide 2: Most students arrive in the last few minutes

This is the arrival data the operations team gave us, for two days in the same classroom.

On Day A, students arrive fairly evenly. On Day B, 30 students arrive between 8:00 and 8:02. That's about 10 students a minute, and it's an average, so the real rush may be even sharper.

Why does this matter? If the teacher checks each student one by one at the door, the line builds up fast. To finish 56 students in 5 minutes, each check must take less than 5.4 seconds.

In my own test, checking one card at a time took about 11.7 seconds per student, twice as slow. With that speed, on Day B about 14 students who arrived on time would still be waiting in line at 8:05.

So my rule is simple: if you reached the door by 8:05, you are present, even if we record you a bit later because of the line. The time you arrived decides it, not the time we typed it.

The real limit here is one person doing the checking. It isn't the software.

## Slide 3: Four ways to take attendance, and the one I chose

I compared four ways to take student attendance.

One: calling out names. Everyone knows it, but it's slow, and a friend can just say 'present'. I rejected it.

Two: checking every student's ID card at the door. It's the hardest to cheat, but it creates a line and my test showed it's too slow. I keep it only as a backup and a comparison.

Three: students scan a code on their phone. It's fast, but 18 out of 60 students in one class have no usable phone, the internet can fail, and codes get forwarded on WhatsApp. Rejected for now.

Four, the one I chose: students sign a printed sheet. The teacher marks only the missing students in a simple app, counts heads, and checks three random ID cards. It needs no phones and no internet. In my test, the app part took 90 seconds for a 60-student list.

Its weakness is that a friend can still sign for someone. We will catch that only sometimes, and I say so openly.

For teachers, no method proves they were in the room every day. So we use a login on the classroom computer, plus surprise visits by the program team.

## Slide 4: How a normal morning works

Here is a normal morning, from 7:50 to about 8:10.

The teacher arrives and logs in on the classroom's own computer. That gives us a signal that the class has started. It isn't proof.

From 8 o'clock the teacher starts teaching, and the sign-in sheet goes around. Students sit anywhere and sign next to their own name. No phone is needed.

At 8:06 the teacher counts heads, marks the names with no signature as absent, and saves. If the count and the list don't match, the app asks for a reason.

Anyone who comes after 8:05 signs the late line with the time. They are marked absent, but their arrival time is kept, exactly as the brief says.

Later, at a natural break, the teacher checks three random students' ID cards.

Management sees every room on one screen by 8:10. And if the internet is down, everything is saved on the computer and sent later.

## Slide 5: When something looks wrong, we check before we blame

Real life is messy, so here is what happens when something goes wrong.

Case one: a teacher's login says 7:54, but the program team saw them walk in at 8:06. Both can be true, because a login is not proof of where someone is. We check which computer was used and when the first student signed, and we talk to both sides. The record is marked 'disputed', and nobody is punished automatically.

Case two: the teacher marked 60 present, but staff counted only 54 at 8:10. This could be cheating. It could also be students who stepped out, late students counted in, or simply a counting mistake. We check the history log and the sheet, and recount by name with ID cards.

Forgot a phone? Not a problem: teachers log in on the classroom computer, and students never need a phone. Students change seats? Doesn't matter, because we go by name, not seat. Internet down? Data is saved and sent later.

And every change is saved in a history that can't be deleted. That is how we tell a mistake from cheating.

## Slide 6: My test: marking only missing students was much faster

This is the part I tested myself. I used only made-up names.

Test one was on paper, one card at a time. 12 cards took 2 minutes 20 seconds. That's about 12 seconds per student, so 60 students would take around 12 minutes. That is an estimate, and it's far over the 5-minute limit.

Things also went wrong. The cards got mixed up, and some were counted twice. Writing names by hand every day is not practical.

So I changed the method. In test two I used a ready-made list of 60 names in the app and marked only the missing and late students, did the headcount and checked three IDs. That took 1 minute 30 seconds. This also changed my recommendation: checking each student at the door is now only a backup.

The test also found a real bug. I ran it in the evening, so the app showed everyone as late. We fixed the rule: after 8:05 means absent, with the arrival time saved.

To be honest about the limits: I did both tests alone, they were not the same size, and there were no real students. I did not test cheating.

## Slide 7: Start small: one classroom for two weeks

I would not launch in all 10 rooms at once.

First, one classroom. For a few days we just watch the current process. Then we run the new one for two weeks.

We build only six simple screens: teacher login, the student list, the headcount, the random ID check, the management dashboard, and a form for surprise visits. We leave out phone apps, face recognition and automatic punishment.

Success means: attendance is done in under 5 minutes, our count matches a surprise count on at least 9 out of 10 checked days, records are saved by 8:10 on almost every day, and offline data is sent within 15 minutes.

We measure all of this with the app's own timestamps and history log, the surprise-visit form and the sync log, so no extra staff are needed.

We stop and rethink if attendance takes more than 5 minutes, if counts often don't match, or if any day's data is lost.

Cost: printing and folders come to about ₹3,900 to ₹7,800 in the first year. That's an estimate, so I'll confirm it with a real print-shop price. It fits inside ₹10,000 even if the budget is yearly.

## Slide 8: Final answer: I can't fully get all three, so here is my trade-off

Now the final question: can we make something management trusts, teachers actually use, and students can't easily cheat?

My honest answer is: not all three fully, with ₹10,000 and no new hardware. So I chose an order.

First, teachers must actually use it. If it's slow or annoying, people will find ways around it. That's why it takes about 90 seconds and needs no phone.

Second, management trust comes from checks, not from claiming proof. The history log, the headcount, the surprise visits, and a clear 'disputed' label all show how much each record can be trusted.

Third, cheating becomes harder and easier to spot, but not impossible.

On the left is what my solution cannot reliably solve. A friend can sign for someone while another student forgets to sign, and the count still matches. A random check catches a one-time cheat only about 5 times in 100. A login does not prove the teacher was in the room every day.

To improve, I would run the pilot and measure how often the records disagree with the surprise checks. If cheating shows up, we check more names or add a door check during the rush. That's how I'd turn an imperfect problem into a product that works. Thank you.

## If they ask a hard question

- **"Why not face recognition or fingerprints?"** New hardware isn't allowed, and it would cost far more than ₹10,000. Face data is also a privacy risk.
- **"Can't students still cheat?"** Yes, sometimes, and I say so on slide 8. The system makes cheating harder and visible, and the surprise checks tell us how often it happens.
- **"How do you know 90 seconds is real?"** I timed it myself on a 60-name list (screenshots in A5). It was a solo test with no real students, so it is a first measurement, not a final number.
- **"Where do the 14 students in line come from?"** A small simulation using my measured 11.7 seconds per student. The code and seed are in the evidence folder (A2), so anyone can rerun it.
- **"What did you use AI for?"** Claude helped me plan, write the simulation and build the test app. I rejected several of its suggestions (A1) and ran the tests myself.
