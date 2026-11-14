# CUI Connect: 10-minute demo

**Live demo:** https://cui-connect.onrender.com
**Code:** https://github.com/abdullahasghar966/cui-connect

CUI Connect is a real-time university platform for COMSATS University Islamabad: Slack-style chat with enforced communication rules, plus the rest of campus life (timetable, QR attendance, marks and GPA, exams, coursework with live quizzes, registration, fees, events, a digital ID card). It's a full-stack TypeScript app: React 19, Node.js, Express 5, **Socket.IO** and MongoDB, with 324 unit/integration tests and 49 browser tests.

## How to sign in

No sign-up needed. The sign-in page lists **demo accounts**: click any of them to sign in instantly (the shared password, `Comsats@2026`, is shown there too). The demo campus resets every night, so feel free to click everything; if another visitor already tried a step today, its button may read slightly differently (noted below).

**Tip: be two people at once.** Most features are real-time, and the best way to see that is with two windows side by side: a normal window and a **private/incognito** window (each keeps its own sign-in).

## A guided tour (about 10 minutes)

**1. A student's day (1 min).** Sign in as **Hira Khan (BCS-7A)**. *Home* shows her next class, unread chats and campus events. Open **Academics → Timetable**, **Results** (marks, projected grades, GPA and CGPA) and **You → ID card**.

**2. Live QR attendance (2 min, needs a phone).** Window A: **Dr. Imran Haider** → *Academics → Attendance* → **Take attendance** on *Advanced Web Technologies · BCS-7A* (or **Attendance is open** if it was already started today; for a fresh roll, use *Professional Practices · BCS-7B* with **Usman Tariq** as the student). A QR code appears that changes every 10 seconds. On your **phone**, first open https://cui-connect.onrender.com and tap **Hira Khan** (sign in before scanning: the code changes every 10 seconds), then point the phone camera at the code and open the link. Her name turns green on the teacher's list instantly.

**3. A live quiz (2 min).** Window A: **Dr. Imran** → *Academics → Coursework* → *Advanced Web Technologies* → *Quizzes* → *Quick check: Socket.IO rooms* → **Start live quiz** (if it has already been run today, **New quiz** makes another in a minute). Window B: **Hira** opens *Coursework* and joins from the live banner. Answer the questions: the teacher sees the answers arrive as live bars, then a ranking.

**4. Communication rules (2 min).** As **Hira**, open *CS Department Notices*: she can read but not post, and the box explains why. In window A, **Dr. Imran** opens the *Advanced Web Technologies · BCS-7A* chat and presses **Lock**: Hira's message box becomes read-only on the spot. As **Usman Tariq (BCS-7B)**, notice that none of the BCS-7A conversations exist for him.

**5. Registration with live seats (1 min).** As **Hira**: *Academics → Registration* → **Add all for BCS-7A** → **Send to my batch advisor**. As **Dr. Imran**: *Registration → Plans to approve* → approve it, and Hira's page updates by itself.

**6. Offices at work (1 min).** **Accounts Office** → *Services → Fee desk*: find **Usman Tariq**'s overdue challan and **Mark paid**; Usman's *Fees* page turns green live. **Student Affairs** → *Campus → Events*: approve Ali's *BCS-7A Class Dinner*.

**7. The admin's view (1 min).** **IT Services Admin** → *Admin console*: live counters and a feed of every blocked attempt, users, the university structure and the audit log. Admins manage structure but can't read private messages.

## What to look at in the code

| File | Why it's interesting |
|---|---|
| [`packages/shared/src/policy.ts`](../packages/shared/src/policy.ts) | Every communication rule as pure, unit-tested functions, shared by the server (which enforces them) and the browser (which only explains them) |
| [`apps/server/src/realtime/handlers.ts`](../apps/server/src/realtime/handlers.ts) | Socket.IO events with acknowledgements, rate limits and idempotent retries |
| [`apps/server/src/services/attendance.ts`](../apps/server/src/services/attendance.ts) | Rotating HMAC tokens behind the QR attendance |
| [`apps/server/src/services/registration.ts`](../apps/server/src/services/registration.ts) | Atomic seat-taking, so the last seat goes to exactly one student |
| [`apps/server/src/services/evaluation.ts`](../apps/server/src/services/evaluation.ts) | Anonymous teacher evaluation that can't be traced back to a student |
| [`docs/ARCHITECTURE.md`](ARCHITECTURE.md) | Diagrams, the event list, the data model and the design decisions |

## Run it on your own computer

Requirements: Node.js 22.12 or newer. No database to install: an embedded MongoDB starts automatically.

```bash
git clone https://github.com/abdullahasghar966/cui-connect.git
cd cui-connect
npm install
npm run dev
```

Open http://localhost:5173 and click a demo account. `npm test` runs the 324 unit and integration tests; `npm run e2e` runs the 49 browser tests.
