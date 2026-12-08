const pptxgen = require("pptxgenjs");
// Rebuild: npm install pptxgenjs && node build_deck.js
// applyTheme is optional (writes the theme colours into the file); skipped if the helper is not present.
let applyTheme = async () => {};
try { ({ applyTheme } = require(process.env.APPLY_THEME || "./apply_theme.js")); } catch (e) { /* optional */ }

const THEME = {
  name: "SAMS",
  headFontFace: "Calibri",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "0F1B2D", lt1: "FFFFFF", dk2: "34445C", lt2: "F3F5F9",
    accent1: "1F8A7A", accent2: "2B5FA8", accent3: "D98E04", accent4: "B83A3A",
    accent5: "E6F2EF", accent6: "FFF4DC", hlink: "2B5FA8", folHlink: "6B4FA0",
  },
};
const HEX = { navy: "0F1B2D", slate: "34445C", muted: "5D6B80", line: "D5DBE5", bg: "F3F5F9", teal: "1F8A7A", blue: "2B5FA8", amber: "D98E04", red: "B83A3A", tealT: "E6F2EF", amberT: "FFF4DC", blueT: "E8EFFA", redT: "FBEAEA", white: "FFFFFF" };

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.33 x 7.5
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = "Smart Attendance Management System - APM assignment";
const C = pres.SchemeColor;

pres.defineSlideMaster({
  title: "CONTENT",
  background: { color: HEX.white },
  slideNumber: { x: 12.5, y: 7.05, w: 0.5, h: 0.3, fontSize: 10, color: HEX.muted, align: "right" },
  objects: [
    { text: { text: "Smart Attendance Management System  ·  APM assignment  ·  all student data fictional", options: { x: 0.5, y: 7.05, w: 8, h: 0.3, fontSize: 9, color: HEX.muted } } },
  ],
});

let n = 0;
function base(eyebrow, title, sub, section) {
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: section });
  s.addText(eyebrow, { x: 0.5, y: 0.3, w: 12, h: 0.3, fontSize: 11, bold: true, color: HEX.teal, charSpacing: 1, margin: 0, isTextBox: true });
  s.addText(title, { x: 0.5, y: 0.6, w: 12.3, h: 0.65, fontSize: 28, bold: true, color: HEX.navy, margin: 0, isTextBox: true, valign: "middle" });
  if (sub) s.addText(sub, { x: 0.5, y: 1.27, w: 12.3, h: 0.35, fontSize: 13, color: HEX.muted, margin: 0, isTextBox: true });
  return s;
}
function card(s, x, y, w, h, head, body, opt = {}) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: opt.fill || HEX.white }, line: { color: opt.lineColor || HEX.line, width: 0.75 }, objectName: "card" });
  const runs = [];
  if (head) runs.push({ text: head, options: { bold: true, fontSize: opt.headSize || 13, color: opt.headColor || HEX.navy, breakLine: true, paraSpaceAfter: 4 } });
  const items = Array.isArray(body) ? body : [body];
  items.forEach((t, i) => {
    const o = { fontSize: opt.size || 11.5, color: HEX.slate, paraSpaceAfter: 3 };
    if (opt.bullets) o.bullet = { indent: 12 };
    if (i < items.length - 1) o.breakLine = true;
    if (typeof t === "object") runs.push({ text: t.text, options: Object.assign(o, t.options) });
    else runs.push({ text: t, options: o });
  });
  s.addText(runs, { x: x + 0.12, y: y + 0.08, w: w - 0.24, h: h - 0.16, valign: "top", margin: 2, isTextBox: true, fit: "none" });
}
function pending(s, x, y, w, h, text) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.06, fill: { color: HEX.amberT }, line: { color: HEX.amber, width: 1, dashType: "dash" } });
  s.addText(text, { x: x + 0.1, y, w: w - 0.2, h, fontSize: 11, color: "7A5200", bold: true, valign: "middle", align: "center", isTextBox: true });
}
const th = (t) => ({ text: t, options: { bold: true, color: HEX.white, fill: { color: HEX.navy }, fontSize: 11 } });
const td = (t, o = {}) => ({ text: t, options: Object.assign({ fontSize: 10.5, color: HEX.slate }, o) });
const PEND = { fill: { color: HEX.amberT }, color: "7A5200", bold: true };

// ================= MAIN SLIDES (plain language) =================
const SCRIPT = require("./script.json");
const notesFor = (k) => SCRIPT.find((x) => x.slide === k).say.join("\n\n");
const big = (s, x, y, w, h, top, bottom, fill, topColor) => {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: fill || HEX.bg }, line: { color: fill || HEX.bg } });
  s.addText([{ text: top, options: { fontSize: 26, bold: true, color: topColor || HEX.navy, breakLine: true } }, { text: bottom, options: { fontSize: 13, color: HEX.slate } }], { x: x + 0.15, y: y + 0.1, w: w - 0.3, h: h - 0.2, valign: "top", isTextBox: true, margin: 2 });
};

// 1. PROBLEM
pres.addSection({ title: "Presentation" });
let s = base("SMART ATTENDANCE · INTELLIPAAT APM ASSIGNMENT", "The real problem: nobody can trust the attendance record", "Today the teacher writes their own arrival time and takes the attendance. The person being checked is also the person writing the record.", "Presentation");
card(s, 0.5, 1.8, 6.05, 2.55, "People and rules problems (fix with rules)", [
  "Nobody has agreed what “arrived” means: building, room, or teaching?",
  "Nobody double-checks what teachers report",
  "Calling 60 names is slow, and a friend can answer “present”",
  "No clear rule for a student who reaches the door at 8:05",
], { bullets: true, headColor: HEX.amber, size: 15.5, headSize: 16 });
card(s, 6.75, 1.8, 6.05, 2.55, "Technology problems (fix with the tool)", [
  "No time-stamped record of who did what",
  "Nothing to compare the attendance against",
  "Nothing works when the internet is down",
  "No single screen for all 10 rooms",
], { bullets: true, headColor: HEX.blue, size: 15.5, headSize: 16 });
const chips1 = [["600", "students in 10 rooms of 60"], ["7:55", "teacher must be in class"], ["8:05", "students counted present until"], ["5 min", "most time for attendance"], ["₹10,000", "no new machines"], ["No phone", "needed; internet may fail"]];
chips1.forEach((c, i) => {
  const x = 0.5 + i * 2.07;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 4.55, w: 1.92, h: 1.2, rectRadius: 0.08, fill: { color: HEX.bg }, line: { color: HEX.bg } });
  s.addText([{ text: c[0], options: { fontSize: 22, bold: true, color: HEX.navy, breakLine: true } }, { text: c[1], options: { fontSize: 11, color: HEX.muted } }], { x: x + 0.08, y: 4.6, w: 1.76, h: 1.1, valign: "top", margin: 2, isTextBox: true });
});
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.5, y: 5.95, w: 12.3, h: 0.85, rectRadius: 0.08, fill: { color: HEX.navy } });
s.addText([{ text: "My main message: ", options: { bold: true, color: "8FD6C8" } }, { text: "an app alone won't fix this. About half the fix is simple rules and surprise checks.", options: { color: HEX.white } }], { x: 0.7, y: 5.95, w: 11.9, h: 0.85, fontSize: 16, valign: "middle", isTextBox: true });
s.addNotes(notesFor(1));

// 2. DATA
s = base("ARRIVAL DATA", "Most students arrive in the last few minutes", "Same 60-student classroom, two days (data from the brief).", "Presentation");
s.addChart(pres.charts.BAR, [
  { name: "Day A", labels: ["Before 7:55", "7:55–7:59", "8:00–8:02", "8:03–8:05", "After 8:05"], values: [8, 22, 16, 10, 4] },
  { name: "Day B", labels: ["Before 7:55", "7:55–7:59", "8:00–8:02", "8:03–8:05", "After 8:05"], values: [3, 9, 30, 14, 4] },
], { x: 0.5, y: 1.65, w: 6.2, h: 4.9, barDir: "col", barGrouping: "clustered", chartColors: [THEME.colors.accent2, THEME.colors.accent3], showValue: true, dataLabelPosition: "outEnd", dataLabelFontSize: 12, dataLabelColor: HEX.slate, showLegend: true, legendPos: "t", legendFontSize: 12, catAxisLabelFontSize: 12, valAxisLabelFontSize: 10, catAxisLabelColor: HEX.muted, valAxisLabelColor: HEX.muted, valGridLine: { color: "E3E7EE", size: 0.5 }, catGridLine: { style: "none" }, showTitle: true, title: "Students reaching the classroom door", titleFontSize: 14, titleColor: HEX.navy, catAxisLabelFontFace: "+mn-lt", valAxisLabelFontFace: "+mn-lt", dataLabelFontFace: "+mn-lt", legendFontFace: "+mn-lt", titleFontFace: "+mn-lt" });
big(s, 6.95, 1.7, 2.85, 1.85, "10 a minute", "Day B: 30 students between 8:00 and 8:02 (an average; the real rush may be sharper)");
big(s, 9.95, 1.7, 2.85, 1.85, "5.4 sec", "the most one door check can take to fit 56 students into 5 minutes");
big(s, 6.95, 3.7, 2.85, 1.85, "11.7 sec", "per student in my paper test: about 2× too slow", HEX.redT, HEX.red);
big(s, 9.95, 3.7, 2.85, 1.85, "~14", "on-time students still in line at 8:05 on Day B at that speed (model estimate)", HEX.redT, HEX.red);
card(s, 6.95, 5.7, 5.85, 0.95, null, [{ text: "Rule: reached the door by 8:05 = present, ", options: { bold: true, color: HEX.teal, breakLine: false } }, { text: "even if the line means we record you later. The bottleneck is one person checking, not the software." }], { size: 12.5, fill: HEX.tealT, lineColor: HEX.tealT });
s.addNotes(notesFor(2));

// 3. OPTIONS
s = base("OPTIONS", "Four ways to take attendance, and the one I chose", "Each one has a weakness. The weakness decides how it's used. Full comparison: Appendix A6.", "Presentation");
const o = [
  [th("Method"), th("Good"), th("Problem"), th("Decision")],
  [td("Call out names (roll call)", { bold: true, fontSize: 13 }), td("Everyone knows it", { fontSize: 13 }), td("Slow; a friend can answer “present”", { fontSize: 13 }), td("No", { fontSize: 13, bold: true, color: HEX.red })],
  [td("Check every student's ID at the door", { bold: true, fontSize: 13 }), td("Hardest to cheat", { fontSize: 13 }), td("Creates a line; too slow in my test (11.7 s each)", { fontSize: 13 }), td("Backup only", { fontSize: 13, bold: true, color: HEX.amber })],
  [td("Students scan a code on their phone", { bold: true, fontSize: 13 }), td("Fast", { fontSize: 13 }), td("18 of 60 have no phone; internet fails; codes get forwarded", { fontSize: 13 }), td("No", { fontSize: 13, bold: true, color: HEX.red })],
  [td("Students sign a sheet; teacher marks only the missing names in an app; headcount; 3 random ID checks", { bold: true, fontSize: 13 }), td("No phone or internet needed; 90 s in my test", { fontSize: 13 }), td("A friend can still sign for someone; caught only sometimes", { fontSize: 13 }), td("Chosen", { fontSize: 13, bold: true, color: HEX.teal })],
];
s.addTable(o, { x: 0.5, y: 1.75, w: 12.3, colW: [4.2, 2.9, 3.7, 1.5], rowH: [0.42, 0.65, 0.65, 0.65, 0.95], border: { type: "solid", color: HEX.line, pt: 0.5 }, valign: "middle", fill: { color: HEX.white } });
card(s, 0.5, 5.3, 12.3, 1.3, "Teachers being on time: no method proves it every day", "We use a login on the classroom's own computer (a signal) plus surprise visits by the program team to 2 random rooms a day (a check). GPS or a QR code was rejected: neither shows which room someone is in, and both are easy to fake or share.", { size: 13, headSize: 14, fill: HEX.blueT, lineColor: HEX.blueT });
s.addNotes(notesFor(3));

// 4. WORKFLOW
s = base("A NORMAL MORNING", "How a normal morning works", "Works without phones and without internet. Student attendance and teacher arrival are kept separate.", "Presentation");
const tms = ["7:50–7:55", "8:00–8:05", "8:06", "After 8:05", "During class"];
const ln4 = [
  ["Teacher", HEX.blue, ["Logs in on the classroom computer", "Starts teaching; sheet goes around", "Counts heads, marks missing names, saves", "Adds late students with their time", "Checks 3 random students' ID cards"]],
  ["Students", HEX.teal, ["Arrive and sit anywhere", "Sign next to their own name", "Stay seated for the count", "Sign the late line with the time (counted absent)", "If picked, show ID card"]],
  ["Management", HEX.amber, ["Sees which rooms have started", "Sees any room that is offline", "Each room's record appears as it is saved", "By 8:10: present, absent, late and warnings for all 10 rooms", "Program team visits 2 random rooms"]],
];
const X0 = 2.2, CW = 2.12;
tms.forEach((t, i) => { s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: X0 + i * CW, y: 1.75, w: CW - 0.1, h: 0.45, rectRadius: 0.05, fill: { color: i === 2 ? HEX.red : HEX.navy } }); s.addText(t, { x: X0 + i * CW, y: 1.75, w: CW - 0.1, h: 0.45, fontSize: 13, bold: true, color: HEX.white, align: "center", valign: "middle", isTextBox: true }); });
ln4.forEach((ln, r) => {
  const y = 2.3 + r * 1.35;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.5, y, w: 1.6, h: 1.25, rectRadius: 0.06, fill: { color: ln[1] } });
  s.addText(ln[0], { x: 0.5, y, w: 1.6, h: 1.25, fontSize: 14, bold: true, color: HEX.white, align: "center", valign: "middle", isTextBox: true });
  ln[2].forEach((t, i) => { if (!t) return; s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: X0 + i * CW, y, w: CW - 0.1, h: 1.25, rectRadius: 0.06, fill: { color: HEX.bg }, line: { color: HEX.bg } }); s.addText(t, { x: X0 + i * CW + 0.06, y, w: CW - 0.22, h: 1.25, fontSize: 12.5, color: HEX.slate, valign: "middle", isTextBox: true, margin: 2 }); });
});
card(s, 0.5, 6.4, 12.3, 0.55, null, [{ text: "Internet down? ", options: { bold: true, color: HEX.navy, breakLine: false } }, { text: "Everything is saved on the classroom computer and sent when the connection is back. There is no “mark everyone present” button." }], { size: 12.5 });
s.addNotes(notesFor(4));

// 5. WHEN THINGS GO WRONG
s = base("WHEN THINGS GO WRONG", "When something looks wrong, we check before we blame", "Each case from the brief. A warning is a reason to look, not proof of cheating. Detailed version: Appendix A7.", "Presentation");
const cases = [
  ["Teacher's login says 7:54, but the program team saw them come in at 8:06", "Both can be true: a login is not proof of where someone is. Check which computer was used and when the first student signed, and talk to both. Mark it “disputed”, with no automatic punishment.", HEX.redT],
  ["Teacher marked 60 present; staff counted 54 at 8:10", "Could be cheating, students who stepped out, late students counted in, or a counting mistake. Check the history log and the sheet, then recount by name with ID cards.", HEX.redT],
  ["No phone, or phone forgotten", "Not a problem: teachers log in on the classroom computer, and students never need a phone.", HEX.tealT],
  ["Students change seats or move to the lab", "Doesn't matter: the sheet goes by name, not by seat.", HEX.tealT],
  ["Internet down from 7:57 to 8:11 in 3 rooms", "Saved on the classroom computer and sent later. The dashboard shows “offline”.", HEX.tealT],
  ["Someone changes records afterwards", "Every change is kept in a history that can't be deleted; a change after saving needs a reason.", HEX.tealT],
];
// two big cases on top, four small below
card(s, 0.5, 1.75, 6.05, 2.25, cases[0][0], cases[0][1], { size: 15, headSize: 15.5, fill: cases[0][2], lineColor: cases[0][2] });
card(s, 6.75, 1.75, 6.05, 2.25, cases[1][0], cases[1][1], { size: 15, headSize: 15.5, fill: cases[1][2], lineColor: cases[1][2] });
[2, 3, 4, 5].forEach((k, j) => card(s, 0.5 + j * 3.1, 4.2, 2.95, 2.0, cases[k][0], cases[k][1], { size: 14, headSize: 14, fill: cases[k][2], lineColor: cases[k][2] }));
s.addText("Golden rule: one mismatch is a flag to investigate, never an automatic verdict.", { x: 0.5, y: 6.4, w: 12.3, h: 0.45, fontSize: 14, bold: true, color: HEX.navy, margin: 0, isTextBox: true });
s.addNotes(notesFor(5));

// 6. EXPERIMENT
s = base("MY TEST", "My test: marking only missing students was much faster", "Measured by me with made-up names. Photos and screenshots: Appendix A5.", "Presentation");
big(s, 0.5, 1.75, 6.05, 1.75, "2 min 20 s for 12", "Test 1, paper, one card at a time ≈ 11.7 s each → about 12 min for 60 students (estimate). Too slow.", HEX.redT, HEX.red);
big(s, 6.75, 1.75, 6.05, 1.75, "1 min 30 s for 60", "Test 2, app with a ready-made list: marked only the 8 missing and 4 late students, counted heads, checked 3 IDs. Within 5 minutes.", HEX.tealT, HEX.teal);
card(s, 0.5, 3.7, 4.0, 2.2, "What went wrong in test 1", ["Cards got mixed up", "Some cards were counted twice", "Writing names by hand every day isn't practical"], { size: 15, headSize: 15.5, bullets: true });
card(s, 4.65, 3.7, 4.0, 2.2, "What I changed, and why", "I switched to a ready-made list in the app, so the teacher marks only who's missing. My recommendation changed too: checking each student at the door is now a backup only.", { size: 15, headSize: 15.5 });
card(s, 8.8, 3.7, 4.0, 2.2, "A real bug the test found", "I ran it in the evening, so the app showed everyone as late. Fixed: after 8:05 = absent, with the arrival time saved.", { size: 15, headSize: 15.5 });
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.5, y: 6.05, w: 12.3, h: 0.8, rectRadius: 0.06, fill: { color: HEX.amberT }, line: { color: HEX.amberT } });
s.addText([{ text: "Honest limits: ", options: { bold: true, color: "7A5200" } }, { text: "I ran both tests alone. They were not the same size (12 cards vs a 60-name list), there were no real students, and I did not test cheating." }], { x: 0.65, y: 6.05, w: 12.0, h: 0.8, fontSize: 13, color: HEX.slate, valign: "middle", isTextBox: true });
s.addNotes(notesFor(6));

// 7. MVP & MEASURES
s = base("FIRST VERSION & PILOT", "Start small: one classroom for two weeks", "Watch the current process for a few days, then run the new one for two weeks.", "Presentation");
card(s, 0.5, 1.75, 4.0, 3.1, "What we build first (6 screens)", ["Teacher login", "Student list: mark missing / late", "Headcount check", "Random ID check", "Dashboard for all rooms", "Surprise-visit form"], { size: 15.5, headSize: 15.5, bullets: true });
card(s, 0.5, 5.0, 4.0, 1.85, "What we leave out", "Phone app for students, face recognition, new devices, automatic punishment.", { size: 15, headSize: 15.5 });
card(s, 4.7, 1.75, 4.0, 3.1, "It works if…", ["Attendance takes under 5 minutes", "Our count matches a surprise count on at least 9 of 10 checked days", "Saved by 8:10 on almost every day", "Offline data sent within 15 minutes"], { size: 15, headSize: 15.5, bullets: true, fill: HEX.tealT, lineColor: HEX.tealT });
card(s, 8.9, 1.75, 3.9, 3.1, "We stop and rethink if…", ["Attendance takes over 5 minutes", "Counts often don't match", "Any day's data is lost", "Teachers keep skipping steps"], { size: 15, headSize: 15.5, bullets: true, fill: HEX.redT, lineColor: HEX.redT, headColor: HEX.red });
card(s, 4.7, 5.0, 4.0, 1.85, "How we measure it", "The app's own timestamps and history log, the surprise-visit form, and the sync log. No extra staff needed.", { size: 13.5, headSize: 15, fill: HEX.blueT, lineColor: HEX.blueT });
big(s, 8.9, 5.0, 3.9, 1.85, "≈ ₹3,900–7,800", "in year one: printing + folders (estimate; to confirm with a print-shop price). Fits ₹10,000 even per year. Build: about 3–5 developer-weeks (estimate).");
s.addNotes(notesFor(7));

// 8. FINAL ANSWER
s = base("FINAL QUESTION", "Final answer: I can't fully get all three, so here is my trade-off", "Trusted by management, used by teachers, hard for students to cheat: with ₹10,000 and no new hardware, not all three fully.", "Presentation");
const pr = [["1", "Teachers will use it", "About 90 seconds, no phone. If it's slow, people work around it."], ["2", "Management can trust it", "Through checks, not claimed proof: history log, headcount, surprise visits, “disputed” labels."], ["3", "Students can't easily cheat", "Cheating gets harder and easier to spot, but not impossible."]];
pr.forEach((p, i) => {
  const x = 0.5 + i * 4.15;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.75, w: 4.0, h: 1.5, rectRadius: 0.08, fill: { color: HEX.bg }, line: { color: HEX.bg } });
  s.addShape(pres.shapes.OVAL, { x: x + 0.15, y: 1.9, w: 0.5, h: 0.5, fill: { color: HEX.teal } });
  s.addText(p[0], { x: x + 0.15, y: 1.9, w: 0.5, h: 0.5, fontSize: 16, bold: true, color: HEX.white, align: "center", valign: "middle", isTextBox: true });
  s.addText([{ text: p[1], options: { bold: true, fontSize: 15, color: HEX.navy, breakLine: true } }, { text: p[2], options: { fontSize: 12.5, color: HEX.slate } }], { x: x + 0.75, y: 1.82, w: 3.15, h: 1.38, valign: "top", isTextBox: true, margin: 2 });
});
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.5, y: 3.45, w: 6.05, h: 3.4, rectRadius: 0.08, fill: { color: HEX.redT }, line: { color: HEX.redT } });
s.addText([
  { text: "What My Proposed Solution Cannot Reliably Solve", options: { bold: true, fontSize: 15, color: HEX.red, breakLine: true, paraSpaceAfter: 6 } },
  { text: "A friend signs for someone while another student forgets to sign: the count still matches", options: { bullet: { indent: 12 }, breakLine: true, paraSpaceAfter: 4 } },
  { text: "A random check catches a one-time cheat only about 5 times in 100", options: { bullet: { indent: 12 }, breakLine: true, paraSpaceAfter: 4 } },
  { text: "A login doesn't prove the teacher was in the room every day", options: { bullet: { indent: 12 }, breakLine: true, paraSpaceAfter: 4 } },
  { text: "The teacher does their own headcount", options: { bullet: { indent: 12 }, breakLine: true, paraSpaceAfter: 4 } },
  { text: "Tested with made-up names, not 60 real students", options: { bullet: { indent: 12 } } },
], { x: 0.65, y: 3.55, w: 5.75, h: 3.2, fontSize: 15, color: HEX.slate, valign: "top", isTextBox: true, margin: 2 });
card(s, 6.75, 3.45, 6.05, 1.6, "Evidence I'll collect", "How often records disagree with surprise checks · real time taken with 60 students · ID-check results · a real printing price.", { size: 14.5, headSize: 15 });
card(s, 6.75, 5.2, 6.05, 1.65, "How I'll improve it", "If cheating shows up, check more names or add a door check during the 8:00–8:05 rush. If it's too slow, split the sheet by rows. Grow from 1 room to 10 only when the pilot passes.", { size: 14.5, headSize: 15, fill: HEX.tealT, lineColor: HEX.tealT });
s.addNotes(notesFor(8));

// ================= APPENDIX =================
pres.addSection({ title: "Appendix: supporting evidence" });
s = base("APPENDIX A1", "AI use disclosure", "Required by the brief: tools used, a suggestion rejected or changed, the assumption personally tested, and figures estimated rather than measured.", "Appendix: supporting evidence");
card(s, 0.5, 1.75, 6.05, 2.0, "Tools and purpose", ["Claude (Anthropic): structuring the plan, critique rounds, queue-model code, printable experiment kit, the attendance web-app prototype used in Trial 2, deck drafting.", "I ran both trials myself, reviewed every AI draft and rejected parts of it (below)."], { size: 12.5, bullets: true });
card(s, 6.75, 1.75, 6.05, 2.0, "Assumption I personally tested", "Exception-based marking fits the 5-minute limit; card-by-card checking does not. Trial 1: 140 s for 12 cards (11.7 s each). Trial 2: 90 s on a 60-name roster in the app. Solo simulations; photos and screenshots in A5; raw summary in evidence/trial_data.", { size: 11.5, fill: HEX.tealT, lineColor: HEX.tealT });
card(s, 0.5, 3.9, 12.3, 1.75, "AI suggestions I rejected or significantly changed (from my review rounds)", [
  "AI v1 used the headcount as the proxy control. I rejected it: a count cannot catch a one-for-one swap. Changed to random ID checks plus a stated residual risk.",
  "AI v1 priced stationery at ₹1,500–3,000/month, which is ₹18,000–36,000 a year and would break the cap. Replaced with a per-side formula under the strict annual reading.",
  "AI v2 reported precise simulation outputs with no code or seed, and used hands-on time to make H2 pass the 5-minute limit. I required reproducible code and both readings of the limit.",
], { size: 12, bullets: true });
card(s, 0.5, 5.8, 12.3, 1.0, "Figures estimated, not measured", "Development 3–5 dev-weeks; ops 20 min/day; support 2 h/week; printing ₹1–2/side; one-time ₹1,000–2,000; queue-model service times 6–15 s (11.7 s is measured, but on paper, not at a door); the 60-student scale-ups; PMT capacity of 2 rooms/day; T1/T2 targets.", { size: 10.5 });

s = base("APPENDIX A2", "Queue model for the door check (reproducible)", "evidence/queue_sim.py · Python 3 standard library · seed 20261208 · 5,000 simulated mornings per scenario · built-in checks on every run.", "Appendix: supporting evidence");
card(s, 0.5, 1.75, 5.0, 4.95, "Specification", [
  "Arrivals [F]: bucket counts. Pre-7:55 students wait at 7:55:00.",
  "Within a bucket [A]: Uniform(start, end); “front-loaded” case puts 60% of 8:00–8:02 into its first minute.",
  "Service [A]: one server from 7:55:00, first come first served, Uniform(0.6–1.4 × mean). Means are placeholders until Trial 1.",
  "Rule: arrival ≤ cutoff = present. The metric counts who a (rejected) processing-time rule would wrongly mark absent.",
  "Checks: completion is never capped at the cutoff; the faculty member is free only after the last service; T4 ≥ T1.",
  "Rerun: python3 queue_sim.py [--strict] [--seed N]",
], { size: 12, bullets: true });
s.addTable([
  [th("Mean s/student"), th("T1 hands-on"), th("Day B T4 elapsed"), th("Day A wrongly-absent*"), th("Day B wrongly-absent*"), th("Day B last service ends")],
  [td("6"), td("5.6 min"), td("11.0 min"), td("0 (p95 2)"), td("0 (p95 2)"), td("8:05:59")],
  [td("8"), td("7.5 min"), td("11.1 min"), td("0 (p95 2)"), td("2 (p95 4)"), td("8:06:08")],
  [td("10"), td("9.3 min"), td("12.5 min"), td("1 (p95 2)"), td("9 (p95 12)"), td("8:07:29")],
  [td("15"), td("14.0 min"), td("16.2 min"), td("13 (p95 15)"), td("21 (p95 23)"), td("8:11:10")],
  [td("11.7 (Trial 1)", { bold: true }), td("10.9 min", { bold: true }), td("13.7 min", { bold: true }), td("1 (p95 3)", { bold: true }), td("14 (p95 17)", { bold: true }), td("8:08:42", { bold: true })],
], { x: 5.7, y: 1.75, w: 7.1, colW: [1.05, 1.0, 1.2, 1.3, 1.3, 1.25], rowH: 0.45, border: { type: "solid", color: HEX.line, pt: 0.5 }, valign: "middle" });
s.addText("*Medians, uniform arrivals, cutoff 8:05:59. Last row: Trial 1's measured 11.67 s per card used as a stand-in for a door check (python3 queue_sim.py --means 11.667). All present by rule; the column shows the harm a processing-time rule would cause. Strict 8:05:00 cutoff is worse on Day B (8 s → 8, 10 s → 15): queue_sim_results_strict.csv. Why about 8:06 even at 6 s: students keep arriving until 8:05:59, so the last service ends after the last arrival. Hands-on T1 (5.6 min) already exceeds 5 minutes, and elapsed T4 is about 11 min, so H2 fails the elapsed reading at any speed.", { x: 5.7, y: 4.6, w: 7.1, h: 2.1, fontSize: 10.5, color: HEX.slate, margin: 0, isTextBox: true, valign: "top" });

s = base("APPENDIX A3", "Assumptions, interpretations and open questions", "[F] fact from the brief · [A] assumption · [E] estimate · [M] measured · [Q] open question.", "Appendix: supporting evidence");
s.addTable([
  [th("Item"), th("Label"), th("What I use"), th("Why / what would change it")],
  [td("Grace cutoff"), td("[A]"), td("Arrival ≤ 8:05:59 = present; 8:05:00 as sensitivity case"), td("The brief's whole-minute buckets suggest minute resolution")],
  [td("5-minute limit"), td("[Q]"), td("Both readings shown: hands-on (T1) and elapsed (T4)"), td("Under the elapsed reading H2 fails at any speed")],
  [td("₹10,000 period"), td("[Q]"), td("Primary design fits ₹10,000 per year, all-in"), td("One-time reading shown in A4")],
  [td("Room device exists"), td("[Q]"), td("Each classroom has a projector PC or similar"), td("If not, the faculty signal becomes much weaker")],
  [td("ID cards have photos"), td("[Q]"), td("Yes"), td("If not, the random check is weak and is called weak")],
  [td("Students are adults"), td("[A]"), td("Yes"), td("Brief bans data from minors")],
  [td("Arrival shape inside buckets"), td("[A]"), td("Uniform, plus a front-loaded case"), td("Real bunching (bus, lift) is unknown")],
  [td("PMT capacity"), td("[E]"), td("2 rooms/day of walk-throughs"), td("Would set how often each faculty member is sampled")],
  [td("Faculty definition of “arrived”"), td("[A]"), td("Entered the assigned room (Sit. 3)"), td("Management to confirm")],
], { x: 0.5, y: 1.75, w: 12.3, colW: [2.6, 0.8, 4.4, 4.5], rowH: 0.47, border: { type: "solid", color: HEX.line, pt: 0.5 }, valign: "middle" });

s = base("APPENDIX A4", "Cost: one-time cash, recurring cash and effort kept separate", "All prices are assumptions, to confirm with a real local quote.", "Appendix: supporting evidence");
s.addTable([
  [th("Item"), th("Formula"), th("Strict: ₹10,000/yr all-in"), th("Loose: ₹10,000 one-time")],
  [td("Daily one-side sheet (H1/H3)"), td("1 side × 10 rooms × ~24 days × 12 = 2,880 sides × ₹1–2 [A]"), td("₹2,880–5,760 / yr (counts)"), td("recurring opex, outside cap")],
  [td("Folders / clipboards (one-time)"), td("10 × price [A], only if not already available"), td("₹1,000–2,000 [E]"), td("₹1,000–2,000 [E]")],
  [td("Weekly grid alternative"), td("about 1,030 sides/yr × ₹1–2"), td("₹1,000–2,100 / yr"), td("opex")],
  [td("Absence notices"), td("₹0 via existing free channel [A]; SMS fallback = absentees × days × price"), td("₹0 (fallback to price)"), td("same")],
  [td("Hosting"), td("existing server / free tier [A]"), td("₹0"), td("₹0")],
  [td("H1/H3 total, first year", { bold: true }), td(""), td("≈ ₹3,880–7,760: fits if ≤ ₹2/side", { bold: true }), td("fits easily")],
  [td("H2 door check"), td("no printing"), td("≈ ₹0 recurring"), td("≈ ₹0")],
  [td("Development (effort, not cash)"), td("3–5 developer-weeks [E] × internal rate"), td("reported separately"), td("reported separately")],
  [td("Ops audits and support (effort)"), td("about 20 min/day + 2 h/week [E]"), td("existing staff time"), td("existing staff time")],
], { x: 0.5, y: 1.75, w: 12.3, colW: [3.0, 4.6, 2.5, 2.2], rowH: 0.45, border: { type: "solid", color: HEX.line, pt: 0.5 }, valign: "middle" });
s.addText("Daily sheet vs weekly grid: the grid is cheaper, but earlier signatures sit on the same page (easier to copy), and one lost sheet loses a week of evidence. The daily sheet is primary if the real quote fits.", { x: 0.5, y: 6.45, w: 12.3, h: 0.5, fontSize: 10.5, italic: true, color: HEX.muted, margin: 0, isTextBox: true });

s = base("APPENDIX A5", "Raw experiment evidence", "Exactly as recorded. Trial 1 on paper (left); Trial 2 in the attendance app (right). Fictional names only.", "Appendix: supporting evidence");
const PH = "../evidence/photos/";
s.addImage({ path: PH + "trial1_cards_setup.jpeg", x: 0.5, y: 1.75, w: 2.0, h: 2.67, altText: "Trial 1 setup: 12 handwritten fictional name cards" });
s.addImage({ path: PH + "trial1_PA_list.jpeg", x: 2.65, y: 1.75, w: 2.0, h: 2.67, altText: "Trial 1 P/A tick list: 8 present, 4 absent" });
s.addImage({ path: PH + "trial2_late_and_headcount.png", x: 4.95, y: 1.75, w: 3.85, h: 1.95, altText: "Trial 2: four late arrivals added; headcount 52 matches" });
s.addImage({ path: PH + "trial2_id_check.png", x: 8.95, y: 1.75, w: 3.85, h: 1.82, altText: "Trial 2: ID check of 3 random students, all matched" });
s.addImage({ path: PH + "trial2_dashboard.png", x: 4.95, y: 3.9, w: 3.85, h: 1.67, altText: "Trial 2: all-rooms dashboard; room 102 present 52 absent 8 late 4" });
s.addImage({ path: PH + "trial2_audit_log.png", x: 8.95, y: 3.9, w: 3.85, h: 1.78, altText: "Trial 2: audit log including the Harini Sinha ID result correction" });
s.addText([
  { text: "Trial 1: ", options: { bold: true, color: HEX.navy } }, { text: "140 s, 12 cards, 8 P / 4 A (Sami, Varun, Max, Bharath absent).", options: { breakLine: true } },
  { text: "Trial 2: ", options: { bold: true, color: HEX.navy } }, { text: "90 s (stopwatch stopped 8:54:30 PM), 60-name roster, 52 P / 8 A / 4 L, headcount matched, 3 ID checks; submitted 8:57 PM.", options: { breakLine: true } },
  { text: "Notes: ", options: { bold: true, color: HEX.navy } }, { text: "both trials were solo simulations. Trial 1: cards got mixed and some were repeated; handwriting names is slow and impractical daily. Trial 2: the stopwatch stopped at 8:54:30 PM, before submission (8:57 PM); the Harini “wrong person” entry was a deliberate test of the correction path." },
], { x: 0.5, y: 5.8, w: 12.3, h: 1.1, fontSize: 11, color: HEX.slate, margin: 0, isTextBox: true, valign: "top" });


s = base("APPENDIX A6", "Detailed option comparison", "H1 = sheet + headcount + random ID checks; H2 = door ID check; H3 = on-time group sheet + individual late log. Trial results: slide 6.", "Appendix: supporting evidence");
const opt = [
  [th("Approach"), th("Proxy resistance"), th("Faculty time"), th("Phone / internet"), th("Main weakness"), th("Role")],
  [td("Digitised roll call", { bold: true }), td("Low (a voice can answer for someone)"), td("High, scales with 60 names"), td("No / no"), td("Digitises the root cause; can't capture arrival time" ), td("Rejected")],
  [td("H2  Door ID + face check", { bold: true }), td("Highest of the low-cost options"), td("56 × s per student; door stays open about 11 min elapsed"), td("No / no"), td("Single-server queue; must be ≤ 5.357 s/student to fit 5 min hands-on" ), td("Benchmark (Trial 1)")],
  [td("Phone rotating code", { bold: true }), td("Medium (codes get relayed)"), td("Low for phone users"), td("Yes / yes"), td("18/60 have no usable phone; outages; a second workflow is needed anyway" ), td("Rejected for MVP")],
  [td("H1  Sheet + headcount + random ID checks", { bold: true }), td("Low–medium: swaps are caught only by chance"), td("Headcount + a few taps (to measure)"), td("No / no"), td("A signature is a claim; one proxy plus one missing signature still matches the count" ), td("Candidate (Trial 2)")],
  [td("H3  On-time group sheet + individual late log", { bold: true }), td("Same as H1"), td("Same as H1"), td("No / no"), td("H1's weaknesses; framed around the timestamp requirement, not paper" ), td("Design alternative")],
];
s.addTable(opt, { x: 0.5, y: 1.75, w: 12.3, colW: [2.5, 2.1, 2.2, 1.3, 2.9, 1.3], rowH: 0.52, border: { type: "solid", color: HEX.line, pt: 0.5 }, valign: "middle" });
card(s, 0.5, 5.05, 6.05, 1.55, "Faculty presence: nothing proves it daily", "Daily signal = login on the room's own device + time of first in-room activity. Sampled truth = PMT walk-throughs on about 2 rooms/day (about once a week per faculty member). Dispute evidence = CCTV or entry log, if it exists [Q]. Rejected: GPS or a QR code as “proof” (not room-level, easy to share).", { size: 11, fill: HEX.blueT, lineColor: HEX.blueT });
card(s, 6.75, 5.05, 6.05, 1.55, "Decision after the experiment (rule fixed in advance)", "Time test: the exception-based app flow took 90 s on a 60-name roster (passes 300 s); card-by-card checking took 11.7 s per student (fails 5.357 s). So H1/H3 goes to pilot and H2 stays a benchmark. Proxy resistance was not tested and remains the main risk.", { size: 11, fill: HEX.tealT, lineColor: HEX.tealT });


s = base("APPENDIX A7", "When things go wrong: detailed handling", "Each situation from the brief, what the product does, and how a person investigates it.", "Appendix: supporting evidence");
const wr = [
  [th("Situation"), th("What the product does"), th("How we investigate before concluding")],
  [td("Faculty check-in at 7:54, but PMT saw them enter at 8:06 (Sit. 3)", { bold: true }), td("Check-in only counts from the room's own device; a phone check-in is labelled “unverified location”. The record shows a confidence label."), td("Both can be authentic: one is a device action, the other a human sighting. Compare device ID and room, time of first in-room activity (first signature, session start), PMT note time, CCTV/entry log if it exists. Outcome: “disputed”, no automatic penalty.")],
  [td("60 marked present, ops counts 54 at 8:10 (Sit. 5)", { bold: true }), td("The headcount must be entered and match, or a reason is required; every tap is logged (bulk vs individual, time, device)."), td("Hypotheses: proxy signatures; faculty marked everyone; students stepped out 8:06–8:10; late arrivals counted; ops miscount; sync duplicate. Check: audit log, sheet photo, headcount entered, recount by name with ID, ask the 6 named students.")],
  [td("18 of 60 have no usable phone (Sit. 1)", { bold: true }), td("No student phone is used at all."), td("Not applicable by design.")],
  [td("Seats change, labs reshuffle (Sit. 2)", { bold: true }), td("The roster is by roll number; seats are never used."), td("Wrong-row signatures show up in reconciliation.")],
  [td("Internet down 7:57–8:11 in 3 rooms (Sit. 4)", { bold: true }), td("Local capture and timestamps; sync queue; dashboard shows those rooms “offline since 7:57”."), td("After sync: compare clock offset; flag if > 2 min.")],
  [td("Faculty forgot phone / room device down", { bold: true }), td("Login is on the room device, no phone needed. If the device is down: paper sheet + photo, entered later as “late entry”."), td("Late entries are visible as such on the dashboard.")],
  [td("Fraudulent or edited records", { bold: true }), td("Edits after submission need a reason; pattern flags; random ID check records one of 5 outcomes."), td("Only “identity mismatch” opens a fraud investigation. “Not available” and “no ID” are never treated as proxy by default.")],
];
s.addTable(wr, { x: 0.5, y: 1.75, w: 12.3, colW: [2.9, 4.2, 5.2], rowH: [0.34, 0.8, 0.8, 0.4, 0.4, 0.45, 0.55, 0.55], border: { type: "solid", color: HEX.line, pt: 0.5 }, valign: "middle" });


pres.writeFile({ fileName: "SAMS_APM_deck.pptx" }).then(async (f) => { await applyTheme(f, THEME); console.log("written", f); });
