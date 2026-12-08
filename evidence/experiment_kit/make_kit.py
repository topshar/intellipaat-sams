import random
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
from reportlab.lib.units import mm
W,H=A4
import os
OUT=os.path.dirname(os.path.abspath(__file__))+'/'
first=["Aarav","Bhavna","Chetan","Divya","Eshan","Farah","Gautam","Hema","Imran","Jaya","Karan","Lavanya","Manish","Nisha","Omkar","Pooja","Rahul","Sneha","Tarun","Uma","Varun","Wasim","Yamini","Zubin","Anjali","Bharat","Charu","Deepak","Ekta","Firoz"]
last=["Rao","Shetty","Iyer","Nair","Menon","Gowda","Kulkarni","Reddy","Pillai","Hegde"]
rng=random.Random(42)
names=[]
for i in range(60):
    names.append(f"{first[i%30]} {last[(i*3 + i//30)%10]}")
# make unique
assert len(set(names))==60, len(set(names))
roster=[(f"R{i+1:03d}",names[i]) for i in range(60)]
active_rolls=["R004","R009","R017","R021","R028","R033","R038","R042","R047","R051","R055","R059"]
face=list("KMPTVXBDGHNQ")  # stand-in "face" codes
S={f"S{i+1:02d}":(active_rolls[i],dict(roster)[active_rolls[i]],face[i]) for i in range(12)}
idno={k:f"FX-{7300+i*37}" for i,k in enumerate(S)}

def foot(c,txt="ALL NAMES AND NUMBERS ARE FICTIONAL - created for a classroom simulation only"):
    c.setFont("Helvetica-Oblique",7); c.drawCentredString(W/2,8*mm,txt)

# ---------- KIT PDF ----------
c=canvas.Canvas(OUT+"experiment_kit.pdf",pagesize=A4)
# Page 1: cards + tokens
c.setFont("Helvetica-Bold",12); c.drawString(15*mm,H-15*mm,"Page 1 - 12 student ID cards (left) and 12 'person tokens' (right). Cut along the lines.")
c.setFont("Helvetica",8); c.drawString(15*mm,H-20*mm,"The token stands in for the student's face. Identity check = the FACE code on the card matches the code on the token held up with it.")
cw,ch=60*mm,21*mm; tw=40*mm
for i,(k,(roll,nm,f)) in enumerate(S.items()):
    y=H-26*mm-(i+1)*ch
    c.rect(15*mm,y,cw,ch); c.rect(15*mm+cw+20*mm,y,tw,ch)
    c.setFont("Helvetica-Bold",8); c.drawString(17*mm,y+ch-5*mm,"FICTIONAL STUDENT ID")
    c.setFont("Helvetica-Bold",11); c.drawString(17*mm,y+ch-10*mm,nm)
    c.setFont("Helvetica",8); c.drawString(17*mm,y+ch-14.5*mm,f"Roll {roll}   ID {idno[k]}")
    c.drawString(17*mm,y+ch-18.5*mm,"Photo:")
    c.setFont("Helvetica-Bold",16); c.drawString(28*mm,y+ch-19.5*mm,f)
    c.setFont("Helvetica",6); c.drawRightString(15*mm+cw-2*mm,y+2*mm,k)
    c.setFont("Helvetica",7); c.drawString(15*mm+cw+22*mm,y+ch-5*mm,"PERSON TOKEN (face)")
    c.setFont("Helvetica-Bold",26); c.drawCentredString(15*mm+cw+20*mm+tw/2,y+4*mm,f)
    c.setFont("Helvetica",6); c.drawRightString(15*mm+cw+20*mm+tw-2*mm,y+2*mm,k)
foot(c); c.showPage()

def roster_page(title,cols,widths,sub,late=False):
    c.setFont("Helvetica-Bold",11); c.drawString(12*mm,H-11*mm,title)
    c.setFont("Helvetica",7.5); c.drawString(12*mm,H-15*mm,sub)
    x0=12*mm; top=H-19*mm; rh=3.85*mm
    xs=[x0]
    for w in widths: xs.append(xs[-1]+w*mm)
    c.setFont("Helvetica-Bold",7.5)
    for j,col in enumerate(cols): c.drawString(xs[j]+1*mm,top-rh+1.2*mm,col)
    c.setFont("Helvetica",7.5)
    for i,(roll,nm) in enumerate(roster):
        y=top-(i+2)*rh
        c.drawString(xs[0]+1*mm,y+1.2*mm,roll); c.drawString(xs[1]+1*mm,y+1.2*mm,nm)
    n=len(roster)+1
    for i in range(n+1): c.line(xs[0],top-i*rh,xs[-1],top-i*rh)
    for x in xs: c.line(x,top,x,top-n*rh)
    yb=top-n*rh-5*mm
    if late:
        c.setFont("Helvetica-Bold",8); c.drawString(x0,yb,"LATE LINE (arrived after the cutoff) - roll no. / name / clock time / signature")
        for k in range(3): c.line(x0,yb-(k+1)*5*mm,xs[-1],yb-(k+1)*5*mm)
        yb-=20*mm
    c.setFont("Helvetica",7.5); c.drawString(x0,yb,"Headcount: ______   Signatures counted: ______   Match? Y / N   Submitted at: ________   Faculty initials: ____")
    foot(c); c.showPage()

roster_page("Page 2 - H1 sign-in sheet (60-name roster, one A4 side - tests the compact daily-sheet design)",
            ["Roll","Name","Signature / initials"],[14,45,126],
            "Students: find YOUR row and sign. Do not sign for anyone else. Cutoff = 8:05:59 (simulated).",late=True)
roster_page("Page 3 - H2 door log (faculty marks each student as they are verified at the door)",
            ["Roll","Name","Time","Face=card? Y/N","Marked P / L / A","Note"],[14,45,22,26,26,52],
            "Faculty: find the name, compare token code with card 'Photo' code, write time, mark P (present) / L (late) / A (absent).")

def obs_page(title,blocks):
    c.setFont("Helvetica-Bold",12); c.drawString(12*mm,H-12*mm,title)
    y=H-18*mm
    for kind,arg in blocks:
        if kind=="txt":
            c.setFont("Helvetica",8.5)
            for line in arg.split("\n"): c.drawString(12*mm,y,line); y-=4.6*mm
        elif kind=="h":
            y-=2*mm; c.setFont("Helvetica-Bold",9.5); c.drawString(12*mm,y,arg); y-=5*mm
        elif kind=="table":
            cols,widths,rows=arg; rh=6*mm; xs=[12*mm]
            for w in widths: xs.append(xs[-1]+w*mm)
            c.setFont("Helvetica-Bold",7.5)
            for j,col in enumerate(cols): c.drawString(xs[j]+1*mm,y-4.3*mm,col)
            c.setFont("Helvetica",7.5)
            for i in range(rows+2):
                c.line(xs[0],y-i*rh,xs[-1],y-i*rh)
            for x in xs: c.line(x,y,x,y-(rows+1)*rh)
            for r in range(rows): c.drawString(xs[0]+1*mm,y-(r+2)*rh+1.8*mm,str(r+1))
            y-=(rows+1)*rh+4*mm
        elif kind=="lines":
            for k in range(arg): c.line(12*mm,y-2*mm,W-12*mm,y-2*mm); y-=6*mm
            y-=2*mm
    foot(c); c.showPage()

obs_page("Page 4 - Observation sheet, Trial 1: H2 individual verification at the door",[
 ("txt","Date: ________  Start clock time: ________  Run type:  [ ] volunteer as faculty   [ ] SOLO SIMULATION (labelled)\nRoster used: 60-name door log (page 3)   Arrival order used: ORDER-1 from the run-sheet\nTiming: phone stopwatch, press LAP when each student's processing is finished. Write raw laps; do not round."),
 ("table",(["#","Card shown (roll)","Token code","Lap (s)","Face=card?","Marked","Slowdown / note"],[8,28,18,18,20,18,76],13)),
 ("h","Totals (raw)"),
 ("txt","T1 hands-on = sum of laps: ______ s     T4 elapsed (first start -> last finish): ______ s     Mean s/student: ______\nProxy attempt (S09 card shown with someone else's token): caught?  Y / N    Late student logged with time?  Y / N"),
 ("h","Errors vs answer key (fill AFTER the trial)"),
 ("txt","Wrongly present: ____  Wrongly absent: ____  Missed entries: ____  Wrong time: ____  Proxy missed: ____"),
 ("h","Where it slowed down (write live, with stopwatch time)"),("lines",4),
 ("h","Change I will make before Trial 2, and why (decide from what slowed down)"),("lines",3)])

obs_page("Page 5 - Observation sheet, Trial 2: H1 sheet + headcount + exceptions + random check",[
 ("txt","Date: ________  Start clock time: ________  Run type:  [ ] volunteer   [ ] SOLO SIMULATION     Arrival/signing order: ORDER-2\nPHASE A (student side): LAP after each signature. This is STUDENT time, not faculty time."),
 ("table",(["#","Card (roll)","Lap (s)","Signed right row?","Signed for whom","Note"],[8,28,18,30,34,68],13)),
 ("txt","PHASE B (faculty hands-on = T1): stopwatch from 'start headcount' to 'record submitted'.\n  Headcount ____ s   Mark unsigned as absent ____ s   Reconcile ____ s   Submit ____ s   T1 total ____ s\n  Headcount = ____  Signatures = ____  Match? Y / N    Students marked absent: ________________"),
 ("txt","PHASE C (random identity check = T2, timed separately): draw 3 numbers 1..(number marked present) with a random app.\n  Drawn: ______ / ______ / ______   Outcome each (confirmed / not available / no ID / mismatch / not done): ____ / ____ / ____\n  T2 = ______ s"),
 ("h","Errors vs answer key (fill AFTER)"),
 ("txt","S09 recorded as: ____ (truth: absent)   S08 recorded as: ____ (truth: present)   Swap visible in headcount? Y / N\nOther wrongly present: ____  Other wrongly absent: ____  Wrong-row signatures: ____  Late logged with time? Y / N"),
 ("h","Where it slowed down (live)"),("lines",3),
 ("h","Did the change from Trial 1 help? Evidence:"),("lines",2)])
c.save()

# ---------- ANSWER KEY (separate, keep hidden from 'faculty') ----------
order1=["S03","S12","S01","S07","S05","S10x","S02","S08","S09p","S06","S04","S11L"]
order2=["S06","S02","S07","S04","S12","S01","S09p","S05","S03","S08n","S11L","S10x"]
k=canvas.Canvas(OUT+"answer_key_HIDDEN.pdf",pagesize=A4)
k.setFont("Helvetica-Bold",13); k.drawString(15*mm,H-15*mm,"ANSWER KEY - keep hidden from the person playing faculty")
rows=[("Key","Roll","Name","Face","Truth","H1: main sheet","H2: at the door")]
truth={"S07":("On time","Signs OWN row + S09's row","Own card; re-joins later with S09 card"),
"S08":("On time","Does NOT sign (forgets)","Own card + own token"),
"S09":("ABSENT","Row signed by S07 (proxy)","S07 shows S09 card + token B"),
"S10":("ABSENT","Not signed","Nobody comes"),
"S11":("LATE (after cutoff)","Late line + clock time","After close grace: log time, L")}
for key,(roll,nm,f) in S.items():
    t=truth.get(key,("On time","Signs own row","Own card + own token"))
    h2=t[2]
    rows.append((key,roll,nm,f,t[0],t[1],h2))
y=H-25*mm; xs=[15,27,42,74,84,113,160]
for r in rows:
    k.setFont("Helvetica-Bold" if r[0]=="Key" else "Helvetica",7.5)
    for j,v in enumerate(r): k.drawString(xs[j]*mm,y,v)
    y-=5.5*mm
y-=4*mm
k.setFont("Helvetica",8.5)
txt=f"""Consistency: present at cutoff = S01-S08 + S12 = 9.  Main-sheet signatures = 8 genuine + 1 proxy (S09) = 9.
Headcount 9 = signatures 9, so the swap is INVISIBLE to the headcount by design.  Absent: S09, S10.  Late: S11.  9 + 2 + 1 = 12.
Without other controls H1 records S09 present (wrong) and S08 absent (wrong).

ARRIVAL ORDER-1 (Trial 1, H2 door):  {'  '.join(order1)}
ARRIVAL/SIGNING ORDER-2 (Trial 2, H1 sheet):  {'  '.join(order2)}
  x = absent, nobody comes (skip).  p = S09 card presented by S07 holding token {S['S07'][2]} (proxy attempt).
  n = S08 sits down WITHOUT signing (in Trial 2; still counted in the headcount).  L = arrives after the cutoff.
  In Trial 2, S07 signs own row when S07 comes up AND signs S09's row at the 'S09p' position.

Random-check note: in the test, 3 of 9 present are drawn, so P(draw S09) = 33%, far higher than 3/56 = 5.4% in a real class.
The test shows the mechanics; it does NOT measure a detection rate."""
for line in txt.split("\n"): k.drawString(15*mm,y,line); y-=5*mm
y-=4*mm; k.setFont("Helvetica-Bold",9); k.drawString(15*mm,y,"Roster of the 12 active students among the 60 names (for grading after each trial)"); y-=6*mm
k.setFont("Helvetica",8)
for key,(roll,nm,f) in S.items(): k.drawString(15*mm,y,f"{key} = {roll} {nm} | face {f} | ID {idno[key]}"); y-=4.5*mm
foot(k); k.save()
print("ok")
