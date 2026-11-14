# CUI Connect: user guide

**Live site:** https://cui-connect.onrender.com

This guide walks through every feature in the order you'll use them: build the campus as the admin, hand out accounts, then chat, moderate and watch the boundaries work. Section 6 covers the university features (timetable, attendance, marks, exams, coursework, registration, fees, campus life, ID card).

> **Good to know about the free hosting.** After 15 minutes with nobody online, the site sleeps. The next visitor waits about a minute while it wakes up. Nothing is lost: all data lives in MongoDB Atlas. Once people are chatting, it stays awake.

---

## 1. Build your campus (admin)

Sign in as the administrator you created on the setup page. The **Admin console → Overview** page shows a **Set up your campus** checklist. Follow it top to bottom: each step needs the one before it, and each ticks itself off when done.

The example below creates **8 people from different posts**, enough to show every communication boundary.

| # | Person | Post | How they sign in |
|---|---|---|---|
| 1 | You | IT Services admin | your email |
| 2 | Kamran Akhtar | Director's Office (staff) | `director@…` |
| 3 | Sadia Rehman | Examination Office (staff) | `exam@…` |
| 4 | Dr. Ayesha Siddiqui | HOD, Computer Science (faculty) | `ayesha@…` |
| 5 | Dr. Imran Haider | Lecturer, batch advisor of BCS-7A, teaches AWT (faculty) | `imran@…` |
| 6 | Ali Raza | Student, BCS-7A, class representative | `FA23-BCS-001` or email |
| 7 | Hira Khan | Student, BCS-7A | `FA23-BCS-002` or email |
| 8 | Usman Tariq | Student, BCS-7B, class representative | `FA23-BCS-031` or email |

Use real email addresses for real people. Each person gets an **initial password** from you and changes it after signing in (section 2).

### Step 1: Department
**Structure → Departments.** Code `CS`, name `Department of Computer Science` → **Add**.

Automatically created: **CS Department Notices**, **CS Faculty Lounge**, **CS CR Council**.

### Step 2: Faculty and staff
**Users → Add user**, once per person:

- **Dr. Ayesha:** Role *Faculty*, Department *CS*, Designation *Professor*, tick **Head of Department**.
- **Dr. Imran:** Role *Faculty*, Department *CS*, Designation *Lecturer*.
- **Kamran:** Role *Staff*, Office *Director's Office*.
- **Sadia:** Role *Staff*, Office *Examination Office*.

Fill **Full name**, **Email** and an **Initial password** (at least 8 characters) for each.

### Step 3: Sections
**Structure → Sections.**

- Department *CS*, Program `BCS`, Intake `FA23`, Name `BCS-7A`, Batch advisor *Dr. Imran* → **Add**.
- The same again for `BCS-7B` with batch advisor *Dr. Ayesha*.

Each section gets a class group (**BCS-7A Class**, **BCS-7B Class**). The batch advisor moderates it.

### Step 4: Students
**Users → Add user**, Role *Student*:

- **Ali:** Registration number `FA23-BCS-001`, Section *BCS-7A*, tick **Class representative (CR)**.
- **Hira:** `FA23-BCS-002`, Section *BCS-7A*.
- **Usman:** `FA23-BCS-031`, Section *BCS-7B*, tick **CR**.

**Many students at once:** **Users → Import CSV**. The first line names the columns:

```
name,email,role,department,section,regNo,designation,office,isCR,isHOD,password
Ali Raza,ali@example.com,student,CS,BCS-7A,FA23-BCS-001,,,true,,
Hira Khan,hira@example.com,student,CS,BCS-7A,FA23-BCS-002,,,,,
```

Rows without a password get the **Default password** you type in the dialog.

### Step 5: Courses
**Structure → Course offerings.** Code `CSC337`, Title `Advanced Web Technologies`, Section *BCS-7A*, Instructor *Dr. Imran* → **Add**.

Every BCS-7A student is enrolled automatically, and the group **Advanced Web Technologies · BCS-7A** appears in their sidebar.

**Repeaters and drops:** click the student-count button on a course row to open the enrollment manager. Use **Find a student to enroll** to add a student from another section, or the remove button to take someone out. Their sidebar changes instantly.

### Step 6 (optional): Societies and committees
**Groups & rules → New group.**

- **Society (open to join).** Example: `ACM CUI Chapter`. Anyone can find it under *Browse societies* and join.
- **Custom group (committee, office cell…).** Example: `Exam Coordination Cell`. Members are invited only. You choose:
  - **Who may be a member** (e.g. only staff and students).
  - **Who can post:** all members, only moderators, or chosen roles (e.g. only *Staff*, so the Exam Office posts and CRs read).

Then select the group and add people with **Find a person to add**, as Member, Moderator or Owner.

### Formats the forms expect
| Field | Format | Example |
|---|---|---|
| Department code | 2–6 letters | `CS`, `EE`, `SE` |
| Section name | Program-SemesterLetter | `BCS-7A` |
| Intake | FA or SP + year | `FA23` |
| Registration number | Intake-Program-Number | `FA23-BCS-001` |
| Course code | 3 letters + 3 digits | `CSC337` |
| Password | at least 8 characters | |

---

## 2. Give people their accounts

Send each person, privately: the site link, their **email or registration number**, and their **initial password**. When they sign in:

1. **Account menu** (their avatar at the bottom left) → **Change password**.
2. Enter the current password and a new one. They stay signed in on that device; any other device is signed out.

**Forgotten password:** **Users → ⋯ → Reset password** (admin). This signs them out everywhere.

---

## 3. Chatting (everyone)

**Sidebar.** Conversations are grouped into *Announcements*, *Courses*, *Class & department*, *Societies & groups* and *Direct messages*. Click a section title to collapse it. Green numbers are unread messages.

**Unreads home.** The **Chats** page lists every conversation with new messages and a preview of the latest one.

**Jump anywhere.** Press **Ctrl + K** (⌘ + K on Mac), type part of a name, and press Enter.

**Sending.**
- **Enter** sends; **Shift + Enter** starts a new line.
- Messages appear instantly for everyone in the group.
- A red **New** line marks where your unread messages start.

**Live signals.**
- *"Hira is typing…"* appears while someone types.
- Green dots on avatars show who is online.
- In direct messages, **Delivered** turns into **Seen** when the other person reads it.

**Why can't I post here?** In a read-only channel, the message box is replaced by a sentence explaining who can post (e.g. *Notices: only the HOD and the department office can post*). The header shows the same rule.

**Delete a message.** Hover over it → **⋯ (Message options)** → **Delete message**.
- Authors can delete their own messages for 15 minutes.
- Moderators can delete any message.

**Direct messages.** **New message** (pencil icon at the top of the sidebar) lists **only the people you're allowed to message**. For students that's their instructors, batch advisor, HOD, classmates, department peers, people who share a group, and the offices. Anyone may always reply to someone who messaged them first.

**Societies.** **Browse societies** → **Join**. To leave, open the society → **⋯ (More options)** → **Leave group**. Official groups (class, course, department) can't be left: they come from the university records.

**Members panel.** Click the member count (avatars at the top right) to see who's in the group, their roles and who's online. Open the **⋯** next to a person → **Send direct message**.

**Appearance.** Account menu → **Light**, **Dark** or **Match system**. The site also works on phones: open the same link in the phone's browser.

---

## 4. Moderating (instructors, batch advisors, HODs, group owners)

You moderate a group when you own it or are its moderator. For example: the instructor of a course, the batch advisor of a section, the HOD of department notices, the Director's Office in the campus channel, or the owner of a society.

| Action | Where | Effect |
|---|---|---|
| **Lock / Unlock** | **Lock** button in the group header | Locked: only moderators can post (announcement-only). Students' message boxes switch to read-only instantly |
| **Mute** | Members panel → person → **Mute for 15 minutes / 1 hour / 1 day** | They can read but not post until the time runs out; **Unmute** ends it early |
| **Change role** | Members panel → **Make moderator** / **Remove moderator role** | Moderators can lock, mute and delete |
| **Remove** | Members panel → **Remove from group** | The group disappears from their sidebar at once (custom groups and societies) |
| **Delete any message** | Message options → **Delete message** | Removed for everyone, live |

---

## 5. Admin console (IT Services)

**Overview**
- Live counters: students, faculty, staff, groups, messages, **Online now**, **Blocked / min**.
- **Blocked attempts** streams every boundary violation as it happens (e.g. *"Hira Khan was blocked from posting in CS Department Notices"*).
- The group-rules and direct-message-rules tables are the policy in plain words.

**Users.** Search by name, email or registration number, filter by role, and use **⋯** on a row:

| Action | Effect |
|---|---|
| **Edit details** | Name, email, designation, office. For students, change the **Section**: their class and course groups swap live |
| **Make class representative / Remove CR role** | Adds or removes the CR Council group live |
| **Appoint as HOD** | Replaces the current HOD; ownership of department notices, lounge and CR council moves with it |
| **Reset password** | Sets a new password and signs them out everywhere |
| **Deactivate / Reactivate** | Deactivating signs them out immediately with a message; they can't sign in again until reactivated |

**Structure.** Departments, sections (change a **Batch advisor** from the dropdown at any time), course offerings and the enrollment manager.

**Groups & rules.** Every group except private chats. Select one to:
- change **Who can post**, **Who may be a member** and **How people join**;
- tick **Locked**;
- add or remove members and set their roles.

Changes apply to everyone online immediately.

**Audit log.**
- Every administrative change and every blocked attempt, live.
- Tick **Blocked attempts only** to see just the boundary violations.
- Message text is **never** recorded, and admins **cannot read direct messages**.

---

## 6. University features

After signing in, everyone lands on **Home**: today's classes, what's due, unpaid fees and coming events. The app rail on the left has **Chats**, **Academics**, **Campus**, **Services** and **You** (on phones, Campus, Services and You are in the account menu). Who sees what depends on the person's post; pages they can't use simply don't appear.

### 6.1 Academic setup (admin, once per campus)
**Admin console → Academic setup** has four tabs. Fill them in this order:

1. **Terms:** the current term (e.g. `FA26`) with its start and end dates, and the minimum attendance (default 80%).
2. **Rooms:** classrooms, labs and halls with block, floor and capacity (exam rows × columns for seating).
3. **Course catalog:** every course with credits, prerequisites, CLOs and outline (one at a time or **Import CSV**).
4. **Degree programmes:** the semester-by-semester plan of each programme (used by degree progress and registration).

Then the department office (or the admin) builds each section's week in **Academics → Timetable → Edit**.

### 6.2 Academics

| Page | Students | Teachers and offices |
|---|---|---|
| **Timetable** | Your week; cancelled or moved classes are marked; holidays and exam weeks show why there are no classes | Cancel or move one class (students are told); department offices edit the timetable |
| **Courses** | Search the catalog; a course page shows sections, prerequisites, outline and grading | The same |
| **Attendance** | Per-course percentage, "you can miss N more", class-by-class record | **Take attendance** shows a QR code that changes every 10 seconds; students scan it and appear on your list live. Mark present / late / absent / leave by hand; close to mark the rest absent |
| **Results** | Marks as they're published, projected grade, "what do I need", GPA and CGPA | **Marks** opens a spreadsheet per course: add assessments, enter marks (Enter moves down), publish, set weights, finalise grades |
| **Transcript / Progress** | Printable transcript; progress against your degree plan | **Student records**: the students you teach or advise (HODs: the department; Exam Office: everyone) |
| **Exams** | Your papers with room, row and seat | Exam Office: add papers (clashes are checked as you type), publish the date sheet, assign seats, print charts |
| **Coursework** | Hand in files for assignments, read feedback, open materials, join live quizzes | New assignment, Add material, grade and return work; **New quiz** and run it live (lobby, timer, answers, ranking, save as marks) |
| **Calendar** | My calendar: classes, papers, deadlines, events, appointments | Director's Office: add holidays, exam periods, deadlines |
| **Rooms** | Which rooms are free now or later | The same |
| **Teachers** | Directory; **Book office hours** (15-minute slots) | Edit your office and hours; see your appointments |
| **Registration** | When it's open: pick next term's courses, see live seats and checks, send to your advisor | Advisors approve or return plans; offices offer courses or **Fill from degree plans** |
| **Evaluation** | Rate each teacher anonymously (8 questions, 2 comments) | Results appear after the Director's Office closes evaluation, and only with 3 or more answers |

### 6.3 Campus
- **Events:** browse, mark **Going** or **Interested**; limited places count down live. Anyone can propose an event; Student Affairs approve it (offices publish directly).
- **Campus map:** buildings, offices with opening hours ("Open now"), and each room's status.
- **Jobs:** internships and jobs from Student Affairs; save them for a reminder 2 days before the deadline.
- **Lost & found:** report a lost or found item (with a photo); answer "This is mine" or "I found it"; handovers happen at Student Affairs.
- **Transport:** bus routes and times; **Follow from this stop** shows your next bus and today's delay notices.

### 6.4 Services
- **Requests:** leave (goes to your batch advisor; approving it turns those days' absences into leave), transcript, bonafide letter, new ID card. Each has a status timeline and replies.
- **Complaints:** sent to Student Affairs.
- **Fees:** your challans with due date and late fee; **Print** gives the three-copy bank challan. The Accounts Office uses the **Fee desk** to issue challans and record payments.
- **Inbox** (offices and advisors): requests waiting for you.

### 6.5 You
- **Profile:** add a photo (shown next to your name everywhere) and change your password.
- **ID card:** your digital card with a QR code. Anyone can scan it, without signing in, to see that it's valid. If you lose your phone, ask Student Affairs for a new card: the old QR stops working.
- **Notifications:** choose per kind: app and phone, only in the app, or off (IT announcements are always on). Turn on **Phone notifications** for this device; on iPhone, add the site to the Home Screen first.

---

## 7. Demo: prove the boundaries work (viva checklist)

Open the site in a normal window and a **private/incognito** window, or on a phone, to be two people at once.

1. **Read-only notices.** Hira opens *CS Department Notices*: she can read but the box says only the HOD and department office can post. Dr. Ayesha posts and Hira sees it instantly.
2. **Faculty lounge is private.** Hira's sidebar has no *CS Faculty Lounge*. In *Groups & rules*, try adding her: refused.
3. **Sections are isolated.** Usman (BCS-7B) never sees *BCS-7A Class* or its messages.
4. **Direct-message rules.** Hira → **New message**: her instructor, HOD, classmates and the offices are listed; the IT admin is not. (Add a faculty member from another department to show that unrelated faculty are hidden too.) Kamran (Director's Office) can message anyone.
5. **Live lock.** Dr. Imran presses **Lock** in the AWT course: Hira's message box changes to read-only without refreshing. **Unlock** restores it.
6. **Live mute.** Dr. Imran mutes Hira in *BCS-7A Class* for 15 minutes; her posts are refused until he unmutes her.
7. **Live membership.** Admin makes Hira a **CR**: *CS CR Council* appears in her sidebar while she watches.
8. **Repeater.** Admin enrolls Usman (BCS-7B) in *Advanced Web Technologies · BCS-7A* from the enrollment manager: the course group appears in his sidebar.
9. **Session revocation.** Admin **deactivates** Hira while she's online: she's signed out with a message.
10. **Audit.** Every refusal above appears live in **Overview → Blocked attempts** and the **Audit log**.

**University features, live** (with the demo campus: `npm run dev` locally):

11. **QR attendance.** Dr. Imran → **Academics → Attendance → Take attendance**. Hira scans the code with her phone (or opens the check-in link): her name appears on his list at once. Wait 20 seconds and the old code is refused.
12. **Live quiz.** Dr. Imran → **Coursework → Quizzes** → the draft *Quick check: Socket.IO rooms* → **Start live quiz**. Hira joins and answers; the bars move on his screen and she sees "Correct!".
13. **Registration.** Hira → **Registration** → **Add all for BCS-7A** → **Send**. Dr. Imran approves it and her page updates.
14. **Last place.** Hira takes the last place in the ACM contest under **Campus → Events**; a second student sees "Full" instantly.
15. **Anonymous evaluation.** Hira evaluates AWT. Dr. Imran can't see anything until the Director's Office closes evaluation; then he sees averages and comments, never names.
16. **ID card.** Open Usman's ID-card link in a signed-out window: **Valid card**. Student Affairs complete his lost-card request: the same link now says **Not a valid card**.

---

## 8. Troubleshooting

| Problem | Fix |
|---|---|
| The site takes about a minute to open | It was asleep (free plan). Wait; it wakes up |
| "Too many sign-in attempts" | 20 sign-ins per minute per network; wait a minute |
| "You are sending messages too quickly" | Bursts of 8 messages, then 2 per second |
| Someone forgot their password | Admin: **Users → ⋯ → Reset password** |
| "This account has been deactivated" | Admin: **Users → ⋯ → Reactivate** |
| A message box is missing | That person isn't allowed to post there; the sentence in its place says who can |
