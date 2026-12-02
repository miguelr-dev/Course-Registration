import type { HelpTopic } from '../data/types';

export type { HelpTopic };

/** Context-sensitive help: one topic per screen, with field-level notes and whether each field is mandatory. */
export const HELP: Record<string, HelpTopic> = {
  login: {
    title: 'Sign in', summary: 'Sign in with your SDSU email address. Anyone with an @sdsu.edu address can create an account; other addresses are refused. New accounts start as students; an administrator can widen access from Authorized Users. Every transaction you complete afterwards is recorded with your name, date and time.',
    fields: [['Email', 'Mandatory. Must end in @sdsu.edu.'], ['Password', 'Mandatory. Validated by the sign-in service before you reach any screen. Use "Forgot password" on the sign-in page, or ask a system administrator to reset it.']],
  },
  dashboard: {
    title: 'Student dashboard', summary: 'Your schedule for the current term, your running units total, and the major courses you can register for right now: on your approved outline, prerequisites completed, and seats still open. Register one course at a time.',
    fields: [['Register', 'Adds the course after all rules pass: prerequisites, seats, time conflicts, the 18-unit maximum, program restrictions.'], ['Drop', 'Removes a course from your schedule and records who did it. After the add/drop deadline it opens a drop request instead: a dropped course cannot be added back, so the registrar drops it once your advisor or instructor approves.'], ['Send a request', 'Sends a request to your major advisor, an instructor or the registrar: drop a course, schedule a meeting, or anything else. Mandatory: To, Request and Message (up to 500 characters); Course is mandatory for a drop. It is saved to your student record and cannot be changed or deleted.']],
  },
  search: {
    title: 'Course search & registration', summary: 'Search current offerings by course ID or title, filtered by department and term. Use * for any run of characters and ? for one character. Expand a row for the description and your prerequisite status; select a row to confirm registration in the side panel.',
    fields: [['Course ID or title', 'Optional. Wildcards allowed, e.g. CS 3*.'], ['Department', 'Optional. Limits results to one department.'], ['Seats available only', 'Optional. Hides full sections.'], ['Registration type', 'Mandatory on confirm: letter grade, credit/no credit, or audit.'], ['Register for student', 'Registrar and administrators only. Choose the student to register; staff can register students after the deadline.'], ['Approve override', 'Registrar and administrators only. Mandatory to register a student who is missing a prerequisite or is outside the course\u2019s declared majors. The reason is recorded in the transaction log and the student\u2019s notes; every other rule still applies.']],
  },
  record: {
    title: 'Electronic student record', summary: 'General student information, courses completed here and elsewhere, current enrollment, GPA, and notes. Notes are append-only: each entry is stamped with the date, time and employee ID of its author and can never be deleted.',
    fields: [['Edit student information', 'Returns to the student information entry to add optional details (middle name, minor) or change earlier entries. Students may update their own telephone and address, and fill in key information that is still missing. Cancel and restore discards the changes.'], ['Key student information', 'Last name, telephone, address and date of birth. Until all four are entered, registration, major outline changes and course history entry are blocked.'], ['Add completed / transfer course', 'Staff only. Course ID, title, semester (e.g. Fall 2025), units and grade; transfer courses also need the university, its location and, if any, the equivalent course here. Correct fixes an entry; entries are never deleted.'], ['First, middle and last name', 'First and last are mandatory; middle is optional. Hyphenated names are accepted in any part, e.g. Okafor-Reyes.'], ['Telephone', 'Mandatory. 10 digits including area code.'], ['Address', 'Mandatory. Street, city, state and ZIP.'], ['Date of birth', 'Mandatory.'], ['Major', 'Mandatory. Undeclared is allowed.'], ['Minor', 'Optional. Must be outside the major’s department.'], ['Category', 'Mandatory when adding a note.'], ['Note', 'Mandatory. Free text; keep to the facts. Notes are listed oldest first and can never be changed or deleted.'], ['Send a request', 'Students only. Sends a request to your major advisor, an instructor or the registrar; it is added to your notes, marked Student request.'], ['Drop', 'Registrar and administrators, Current tab. Drops a course for the student, including after the add/drop deadline once a drop request is approved.'], ['Print record', 'Prints the record with optional course detail, this university only or all courses, and the overall GPA.']],
  },
  outline: {
    title: 'Approved major outline', summary: 'The courses selected from the major for one student, each with a status of approved, dropped or waived and the date of that status. Only a major advisor or authorized department user may change it. Entries are never deleted; every change is added to the history.',
    fields: [['Status', 'Mandatory per entry: approved, dropped or waived.'], ['Reason', 'Optional. Recorded in the change history.'], ['Add course', 'Adds a course from the major as Approved.']],
  },
  fci: {
    title: 'Faculty & course information', summary: 'Query by faculty ID, faculty name, course ID or course title. Faculty results show the courses that person is authorized to teach; course results show the faculty authorized to teach it. Wildcards * and ? are accepted. The registrar can add a course or edit an existing one (title, description, units, level, department, prerequisites and the faculty qualified to teach it), and add or edit a faculty member (name, position, office, phone, hours, assigned department, departments taught in and the courses they are qualified to teach). Course and faculty IDs cannot be changed once saved, and someone teaching a section this term stays qualified for that course.',
    fields: [['Search by', 'Mandatory. Chooses which field the query matches.'], ['Query', 'Optional. Blank lists everything in the chosen department.'], ['Course ID', 'Mandatory when adding. Department code, a space and a 3-digit number, e.g. CS 310.'], ['Prerequisites', 'Optional. Existing course IDs separated by commas; a course cannot require itself or create a loop.'], ['Faculty qualified to teach', 'Optional. Tick each faculty member authorized to teach the course.'], ['Faculty ID', 'Mandatory when adding faculty. F- followed by 5 digits, e.g. F-10231.'], ['Faculty name', 'Mandatory. First and last name; hyphenated names are accepted.'], ['Position, office, office phone, office hours', 'Mandatory. Phone is 10 digits with area code.'], ['Departments taught in', 'Optional. The assigned department is always included.'], ['Courses qualified to teach', 'Optional. Courses this person is teaching this term cannot be removed.']],
  },
  grades: {
    title: 'Course grades', summary: 'Grade entry for a course you are the primary instructor of. Grades may only be entered during the end-of-term window unless you hold special update privileges. If anyone other than the instructor changes a grade, the system records who did it and when.',
    fields: [['Grade', 'Letter grade, CR/NC or AU depending on the registration type. Changed grades are highlighted and are not recorded until you choose Save grades; Cancel and restore (or Esc) returns them to their saved values.'], ['Note', 'Optional. Attached to that student’s grade.'], ['General notes', 'Optional. Notes about the course not tied to a student.']],
  },
  schedule: {
    title: 'Class schedule', summary: 'The sections offered this term, by department, with days, times, room, instructor and seats, plus the term calendar. The registrar adds and edits sections and sets the registration deadline and grade-entry window. After the deadline students can no longer register; the registrar still can.',
    fields: [['Schedule number', 'Mandatory. 5 digits, unique, cannot be changed once saved.'], ['Course', 'Mandatory. A catalog course; it cannot change once students are registered.'], ['Days', 'Mandatory. M, T, W, Th, F in weekday order, e.g. MWF or TTh.'], ['Starts / Ends', 'Mandatory. Between 7:00 AM and 10:00 PM; the room and the instructor must be free.'], ['Location', 'Mandatory. Press F4 or Alt+↓ for the list of rooms.'], ['Instructor', 'Mandatory. Only faculty qualified to teach the course are offered.'], ['Seats', 'Mandatory. 1 to 500, and not fewer than the students already registered.'], ['Registration closes / Grade entry', 'Registration must close before grade entry opens.']],
  },
  majors: {
    title: 'Majors and requirements', summary: 'Every major and minor with its department, units required, required courses, electives and advisors. Everyone with Major Requirements access can read it; the registrar adds and edits majors. Print the required courses for any major from Reports.',
    fields: [['Major ID', 'Mandatory when adding, e.g. CS-BS or MATH-MIN; cannot be changed once saved.'], ['Title, Department', 'Mandatory.'], ['Units required / in the major', 'Mandatory. Units in the major cannot exceed units required.'], ['Required courses / Electives', 'Catalog courses; a course can be in one list only.'], ['Advisors', 'Advisor, faculty or registrar accounts who may approve outlines for this major.']],
  },
  users: {
    title: 'Authorized users', summary: 'Three tabs: Users, Value lists and Help screens. Value lists hold the allowed values and validation limits used across SignMeUp (for example the grade list and the maximum units per term); Help screens edit the help shown on each screen, or restore the built-in text. Maintain who can use SignMeUp: name, employee number (students use their student ID), job title, role, allowable access areas, and password. Manage user changes nothing until you choose Save changes; Cancel and restore discards the edits. Passwords go straight to the sign-in service and are never stored, shown again or printed. Adding a user with an @sdsu.edu address assigns that role the first time the address signs in. Print user report prints the whole system or one subsystem, without passwords.',
    fields: [['Role', 'Mandatory. Student accounts are numbered by student ID and open that student’s record.'], ['Employee number / Student ID', 'Mandatory. 5 to 8 digits for employees; exactly 8 for students.'], ['Email', 'Mandatory. An @sdsu.edu address not already assigned.'], ['Job title', 'Mandatory.'], ['Access areas', 'Mandatory. At least one subsystem.'], ['New password', 'Optional when adding; used to initialize or reset a password. At least 10 characters with letters and digits. Generate creates one to give to the user.'], ['Report scope', 'Optional. Whole system, or only users with access to one subsystem.']],
  },
};

const norm = (s: string) => s.toLowerCase().replace(/[*:…]/g, '').replace(/\s+/g, ' ').trim();

/**
 * Field-level help (GEN-11): the help entry for the field whose label is `label`, matched against the
 * screen's topic. Entries may cover several fields ("Starts / Ends", "First, middle and last name").
 * The text always says whether the field is mandatory, taken from the entry or, failing that, from the
 * form's own required marker.
 */
export function fieldHelpFor(topic: HelpTopic, label: string, mandatory: boolean): { name: string; text: string; entry?: string } {
  const l = norm(label);
  let best: { score: number; name: string; text: string } | null = null;
  for (const [name, text] of topic.fields) {
    const n = norm(name);
    const parts = n.split(/\s*(?:\/|,|·|\band\b)\s*/).filter(Boolean);
    const words = l.split(' ');
    const score = n === l ? 4 : parts.includes(l) ? 3 : n.includes(l) || l.includes(n) ? 2 : words.every((w) => n.includes(w)) ? 1 : 0;
    if (score > (best?.score ?? 0)) best = { score, name, text };
  }
  const status = mandatory ? 'Mandatory.' : 'Optional.';
  if (!best) return { name: label, text: status };
  return { name: label, entry: best.name, text: /\b(mandatory|optional)\b/i.test(best.text) ? best.text : `${status} ${best.text}` };
}
