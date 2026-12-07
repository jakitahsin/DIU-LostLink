/* =====================================================================
   DIU LostLink — Interactive Presentation
   script.js
   ---------------------------------------------------------------------
   PART A — EDITABLE CONFIGURATION  (change names, photos, text, data)
   PART B — Icons, logo and illustration builders
   PART C — Slide renderers
   PART D — Presentation engine (navigation, timer, notes, fullscreen)
   PART E — Ambient particle / network background
   ===================================================================== */
'use strict';

/* =====================================================================
   PART A — EDITABLE CONFIGURATION
   ===================================================================== */

const CONFIG = {
  totalMinutes: 7,                          // target length shown on the timer
  ownershipVerificationImplemented: false,  // set true if step 06 is built into your system
  controlsAutoHideMs: 2600,                 // control bar hides after this idle time
  workflowAutoPlayMs: 5000,                 // time per step on slide 06 auto-play
  searchDemoText: 'black backpack',         // text typed in the slide 04 dashboard demo
};

/* ---- Team (Slide 02, Slide 09, presenter notes) --------------------
   Order = speaking order (Presenter 1 speaks first).
   No photos: each card shows the member's initials.                 */
const teamMembers = [
  {
    name: 'Jaki Tahsin',
    id: '253-35-603',
    department: 'Software Engineering',
    designation: 'Frontend Developer & UI/UX Designer',
    responsibility: 'User interface design, website layout, frontend development, and user experience.',
    skills: ['UI/UX Design', 'Frontend', 'Prototyping'],
  },
  {
    name: 'Pritom Sarker',
    id: '253-35-221',
    department: 'Software Engineering',
    designation: 'System Analyst',
    responsibility: 'Requirement analysis, system design, workflow planning, and documentation.',
    skills: ['Requirements', 'System Design', 'Documentation'],
  },
  {
    name: 'Musfiq Faisal',
    id: '253-35-496',
    department: 'Software Engineering',
    designation: 'Backend Developer & Database Engineer',
    responsibility: 'Backend functionality, database management, and system integration.',
    skills: ['Backend', 'Database', 'Integration'],
  },
];

/* ---- Slide 03 — problems ---- */
const problems = [
  { icon: 'backpack',  title: 'Belongings Go Missing',     text: 'Students sometimes lose personal belongings around campus.' },
  { icon: 'unlink',    title: 'No Central Platform',       text: 'There is no single digital place to report lost or found items.' },
  { icon: 'hourglass', title: 'Owners Are Hard to Find',   text: 'Finding the rightful owner of an item takes time.' },
  { icon: 'chat',      title: 'Scattered Information',     text: 'Posts get spread across different groups and channels.' },
  { icon: 'claim',     title: 'Claims Are Hard to Track',  text: 'Tracking and managing item claims becomes difficult.' },
];

/* ---- Slide 04 — solution points + concept dashboard sample data ---- */
const solutionPoints = [
  'Report lost belongings',
  'Report found belongings',
  'Browse available item records',
  'Search for specific items',
  'Submit claims for found items',
];

const mockDashboard = {
  nav: [
    { icon: 'dash',      label: 'Dashboard', active: true },
    { icon: 'lost',      label: 'Report Lost' },
    { icon: 'found',     label: 'Report Found' },
    { icon: 'listLost',  label: 'Lost Items' },
    { icon: 'gridFound', label: 'Found Items' },
    { icon: 'claimed',   label: 'Claimed Items' },
    { icon: 'stats',     label: 'Statistics' },
  ],
  // Sample values for the concept UI only
  stats: [
    { label: 'Lost items',   value: 24, bar: '72%' },
    { label: 'Found items',  value: 18, bar: '56%' },
    { label: 'Claimed',      value: 11, bar: '38%' },
    { label: 'Open records', value: 31, bar: '84%' },
  ],
  items: [
    { icon: 'backpack', name: 'Black Backpack',  meta: 'Classroom block · 2 days ago', status: 'lost' },
    { icon: 'idcard',   name: 'Student ID Card', meta: 'Library · Today',             status: 'found' },
    { icon: 'laptop',   name: 'Laptop Charger',  meta: 'Computer lab · Yesterday',    status: 'found' },
    { icon: 'key',      name: 'Key Ring',        meta: 'Cafeteria · 3 days ago',      status: 'lost' },
    { icon: 'bottle',   name: 'Water Bottle',    meta: 'Playground · Last week',      status: 'claimed' },
    { icon: 'backpack', name: 'Black Backpack',  meta: 'Auditorium · Today',          status: 'found' },
  ],
};

/* ---- Slide 05 — the nine implemented functions ---- */
const features = [
  { icon: 'lost',      group: 'Reporting',  name: 'Report a Lost Item',    line: 'Submit details of a belonging you have lost.',
    detail: 'Students fill in a simple form describing the lost item — what it is and where and when it was last seen — so others can recognise it.' },
  { icon: 'found',     group: 'Reporting',  name: 'Report a Found Item',   line: 'Record an item you found on campus.',
    detail: 'Anyone who finds an item on campus can record it, so the item becomes visible to the student who lost it.' },
  { icon: 'listLost',  group: 'Browsing',   name: 'View All Lost Items',   line: 'Browse every lost item that has been reported.',
    detail: 'Shows every reported lost item in one list, so a finder can check whether someone is already looking for an item.' },
  { icon: 'gridFound', group: 'Browsing',   name: 'View All Found Items',  line: 'Browse found items waiting for their owners.',
    detail: 'Shows every found item in one place, so students can check whether their belonging has already been found.' },
  { icon: 'search',    group: 'Finding',    name: 'Search for an Item',    line: 'Find a specific item quickly by keyword.',
    detail: 'Search the item records by keyword to find a specific item quickly, instead of scrolling through every record.' },
  { icon: 'claim',     group: 'Claiming',   name: 'Claim a Found Item',    line: 'Request an item that belongs to you.',
    detail: 'When a student recognises their belonging in the found list, they can submit a claim for that item.' },
  { icon: 'claimed',   group: 'Claiming',   name: 'View Claimed Items',    line: 'See which items have already been claimed.',
    detail: 'Lists the items that have been claimed, giving a clear record of the cases that are already resolved.' },
  { icon: 'trash',     group: 'Management', name: 'Delete an Item Record', line: 'Remove records that are no longer needed.',
    detail: 'Removes item records that are outdated, duplicated or entered by mistake, keeping the item lists clean and accurate.' },
  { icon: 'stats',     group: 'Insights',   name: 'View Statistics',       line: 'See totals of lost, found and claimed items.',
    detail: 'Shows summary counts of lost, found and claimed items, giving a quick overview of activity on the platform.' },
];

/* ---- Slide 06 — workflow ---- */
const workflowSteps = [
  { icon: 'lost',    title: 'Student Reports a Lost or Found Item', short: 'Student reports an item',
    text: 'A student submits the details of a lost or found item through the report form.' },
  { icon: 'doc',     title: 'The Item Record Is Created',           short: 'Item record is created',
    text: 'The system saves the report as a new item record, so it appears in the item lists.' },
  { icon: 'search',  title: 'Other Students Browse or Search',      short: 'Others browse or search',
    text: 'Students browse the lost and found lists, or search by keyword to find a specific item.' },
  { icon: 'target',  title: 'A Matching Item Is Identified',        short: 'A match is identified',
    text: 'A student recognises an item in the records that matches the belonging they lost.' },
  { icon: 'claim',   title: 'A Claim Request Is Submitted',         short: 'Claim request submitted',
    text: 'The student submits a claim request for the found item.' },
  { icon: 'shield',  title: 'Ownership Is Checked',                 short: 'Ownership is checked', proposed: true,
    text: 'Before the item is handed over, ownership is checked with the claimant — for example by asking them to describe the item.' },
  { icon: 'return',  title: 'The Item Is Returned to Its Owner',    short: 'Item returned to owner',
    text: 'The item is handed back to its rightful owner and the record shows it as claimed.' },
];

/* ---- Slide 07 — institutional benefits ---- */
const benefits = [
  { icon: 'smile',  title: 'Better Student Experience', text: 'Students can report and search for belongings more conveniently.' },
  { icon: 'layers', title: 'Centralized Management',    text: 'Lost and found information can be organized in one place.' },
  { icon: 'clock',  title: 'Time Efficiency',           text: 'Students can spend less time searching for missing belongings.' },
  { icon: 'chat',   title: 'Improved Communication',    text: 'The platform helps connect students who lose and find items.' },
  { icon: 'campus', title: 'Digital Campus Development', text: 'Supports a more organized and technology-friendly campus.' },
];

/* ---- Slide 07 — ILLUSTRATIVE DEMO DATA (not real DIU numbers) ---- */
const demoChartData = {
  kpis: [
    { label: 'Lost reports',     value: 128 },
    { label: 'Found reports',    value: 96 },
    { label: 'Claims submitted', value: 64 },
  ],
  months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  lost:   [14, 19, 16, 24, 21, 27],
  found:  [10, 15, 13, 19, 17, 22],
  categories: [
    { label: 'Electronics', value: 28 },
    { label: 'ID Cards',    value: 24 },
    { label: 'Bags',        value: 18 },
    { label: 'Books',       value: 16 },
    { label: 'Others',      value: 14 },
  ],
};

/* ---- Slide 08 — FUTURE SCOPE (not implemented yet) ---- */
const roadmap = [
  { icon: 'mail',      title: 'Email Notifications',          text: 'Alert students when a possible match is reported or a claim is updated.' },
  { icon: 'imageScan', title: 'Image-Based Item Matching',    text: 'Compare item photos to suggest possible matches automatically.' },
  { icon: 'phone',     title: 'Mobile Application',           text: 'Report and search for items directly from a smartphone.' },
  { icon: 'shield',    title: 'Admin Verification Dashboard', text: 'Let authorised staff review claims and confirm ownership.' },
  { icon: 'qr',        title: 'QR-Based Item Identification', text: 'QR tags on belongings link directly to the owner’s record.' },
  { icon: 'network',   title: 'Multi-Campus Support',         text: 'Extend LostLink to more campuses and connect them in one network.' },
];

/* ---- Speaker notes — {m1} {m2} {m3} are replaced with member names ---- */
const speakerNotes = [
  { title: 'Introduction', presenter: 1, seconds: 40,
    say: 'Good morning, respected sir/madam. We are a team of three Software Engineering students from Daffodil International University. Today, we are proud to present DIU LostLink — a Lost and Found Management System for our campus. Our promise is simple: Lost Today. Found Tomorrow. In the next seven minutes, we will show you the problem, our solution, how it works, and why it can help DIU.',
    points: ['Say the product name and tagline clearly', 'Mention the Department of Software Engineering', 'Give a one-line overview of what is coming'],
    transition: 'First, let me introduce the people behind LostLink.' },
  { title: 'Meet Our Team', presenter: 1, seconds: 45,
    say: 'I am {m1}, the Frontend Developer and UI/UX Designer. I designed the user interface, the website layout, and the user experience, and built the frontend. {m2} is our System Analyst, who handled requirement analysis, system design, workflow planning, and documentation. {m3} is our Backend Developer and Database Engineer, who built the backend functionality, managed the database, and integrated the system.',
    points: ['One sentence per member — keep it short', 'Click a card to spotlight that member while you introduce them; click again to clear', 'Mention that all three will present a part'],
    transition: 'Now, let’s understand why we built this system.' },
  { title: 'The Problem', presenter: 1, seconds: 50,
    say: 'Every lost item has a story. Imagine a student leaves a backpack in a classroom, or drops an ID card near the library. What happens next? Today, there is no centralized digital platform to report lost or found items. Information gets scattered across different groups and notice boards. Finding the rightful owner takes time, and tracking who claimed which item is difficult.',
    points: ['Tell it as a short, relatable story', 'Cover the five problem cards', 'Do not quote statistics — these are common situations, not measured data'],
    transition: 'So how can we solve this? {m2} will now introduce our solution.' },
  { title: 'Our Solution', presenter: 2, seconds: 50,
    say: 'Thank you, {m1}. Our solution is DIU LostLink — one campus, one platform, one connection. It is a centralized Lost and Found Management System. With LostLink, students can report lost belongings, report found belongings, browse item records, search for a specific item, and submit a claim for a found item. On the right is a concept view of the dashboard — notice how one simple search connects a lost backpack with a found one.',
    points: ['One platform replaces scattered posts', 'Name the five core actions', 'Point at the search demo highlighting the matching items'],
    transition: 'Let’s look at the features in more detail.' },
  { title: 'Key Features', presenter: 2, seconds: 55,
    say: 'LostLink has nine core functions. For reporting, students can report a lost item or a found item. For browsing, anyone can view all lost items and all found items. For finding and claiming, students can search for an item, claim a found item, and view claimed items. And for management, records can be deleted when they are no longer needed, and statistics give a quick overview of activity.',
    points: ['Group the nine features into four ideas', 'Click one or two cards (e.g. Search, Claim) to open the explanation panel', 'Keep the pace — do not read every card'],
    transition: 'Now let me show how these features work together, step by step.' },
  { title: 'How It Works', presenter: 2, seconds: 45,
    say: 'Here is the complete journey. One: a student reports a lost or found item. Two: the item record is created. Three: other students browse or search the records. Four: a matching item is identified. Five: a claim request is submitted. Six: ownership is checked — at this stage we propose this as a manual verification step. And seven: the item is returned to its rightful owner.',
    points: ['Steps auto-advance — click any step to take control', 'Be honest that step 06 is a proposed manual verification step', 'If verification is already built, set ownershipVerificationImplemented: true in script.js and update this line'],
    transition: 'That is how an item goes from lost to found. Now {m3} will explain why DIU needs LostLink.' },
  { title: 'Why DIU Needs LostLink', presenter: 3, seconds: 55,
    say: 'Thank you, {m2}. So why does DIU need LostLink? First, a better student experience — reporting and searching becomes easy. Second, centralized management — all lost and found information is organized in one place. Third, time efficiency — students spend less time searching. Fourth, improved communication — the platform connects people who lose items with people who find them. And fifth, it supports a more organized, technology-friendly campus. The dashboard on the right uses illustrative demo data only — it shows the kind of insight the university could see once the system is in use.',
    points: ['Speak from the university’s point of view', 'Five benefits, one line each', 'Clearly say the chart values are demo data, not real DIU numbers'],
    transition: 'And this is only the beginning.' },
  { title: 'Future Scope', presenter: 3, seconds: 40,
    say: 'Today, LostLink is a campus solution. Tomorrow, it can grow into a bigger network. In the future, we would like to add email notifications, image-based item matching, a mobile application, an admin verification dashboard, QR-based item identification, and multi-campus support. These are future ideas — not part of the current system — but they show where LostLink can go next.',
    points: ['Everything on this slide is FUTURE SCOPE', 'Show a clear growth path', 'Keep it brief and confident'],
    transition: 'Let me conclude our presentation.' },
  { title: 'Thank You & Questions', presenter: 3, seconds: 30,
    say: 'DIU LostLink makes it simple to report, find, and return lost belongings. Lost Today. Found Tomorrow. We believe it can make our campus more organized and connected. Thank you for your time and attention. We are happy to answer your questions.',
    points: ['All three members stand together', 'Answer questions honestly — if something is future scope, say so', 'Thank the teacher again at the end'],
    transition: '' },
];

/* =====================================================================
   PART B — ICONS, LOGO, ILLUSTRATIONS
   ===================================================================== */

/* =====================================================================
   COLOUR MODES — art, charts and background follow the active mode.
   Page colours live in style-blue.css and style-purple.css.
   ===================================================================== */
const THEMES = {
  blue: {
    label: 'Blue',
    pin: ['#3DF2CF', '#19D6B5', '#1E7FD9'], orbit: ['#42C8F5', '#19D6B5'], orbitDot: '#42C8F5',
    logoBldg: '#5E93C9', logoWin: '#BFE3FF', core: '#071426', check: '#19D6B5',
    face: ['#EEF5FC', '#A9C0D8'], face2: ['#F4F8FC', '#BFD1E3'], side: ['#9BB3CC', '#6F8AA8'], glass: ['#3B93E8', '#14407E'],
    accent: ['#19D6B5', '#42C8F5'], ground: '#19D6B5', lit: '#8BE6FF', link: '#42C8F5', linkDot: '#42C8F5',
    roof: '#F4F8FC', roofStroke: 'none', canopy2: '#42C8F5', steps: ['#C9D8E8', '#9FB6CC'], gline: '#42C8F5', glineOp: '.35',
    rings: ['#19D6B5', '#42C8F5'], tree: ['#0E3B4E', '#129C86', '#17B79C', '#10A68C', '#5FEBD2'],
    lensFill: '#42C8F5', lensOp: '.14', lensStroke: '#F4F8FC', magRing: '#42C8F5', magRingOp: '.35', handle: '#F4F8FC', glint: '#FFFFFF', glintOp: '.7', magCheck: '#19D6B5',
    sGround: '#19D6B5', sGroundOp: '.28', sSpot: '#42C8F5', sSpotOp: '.22', hood0: '#1E7FA8', hood1: '#14506F', legs: '#0B2A47', shoe: '#F4F8FC', shoeStroke: 'none',
    arm1: '#14506F', arm2: '#1E7FA8', phone: '#42C8F5', hair: '#0D1B2A', lanyard: '#42C8F5', card: '#F4F8FC', cardStroke: 'none', band: '#19D6B5', cardInk: '#A6B7C9',
    barLost: '#42C8F5', barFound: '#19D6B5', donutTrack: 'rgba(166,183,201,.1)', cats: ['#19D6B5', '#42C8F5', '#2B8FD6', '#8BEBD8', '#A6B7C9'],
    road: ['#19D6B5', '#42C8F5'],
    particles: ['25,214,181', '66,200,245'], linkRgb: '66,200,245', linkAlpha: .2, dotAlpha: .45, dotPulse: .3,
  },
  purple: {
    label: 'Purple',
    pin: ['#D3A6FF', '#9A63D8', '#542780'], orbit: ['#C084FC', '#8154B5'], orbitDot: '#C084FC',
    logoBldg: '#B79BE3', logoWin: '#FFFFFF', core: '#3A1A5C', check: '#C084FC',
    face: ['#FFFFFF', '#EADCFA'], face2: ['#FFFFFF', '#F1E6FD'], side: ['#D9C6F2', '#BFA5E6'], glass: ['#B08AE6', '#6A3B9C'],
    accent: ['#C084FC', '#8154B5'], ground: '#C084FC', lit: '#F3E8FF', link: '#C084FC', linkDot: '#8154B5',
    roof: '#FFFFFF', roofStroke: '#E4D5F5', canopy2: '#C084FC', steps: ['#E4D5F5', '#D3BEEE'], gline: '#C084FC', glineOp: '.6',
    rings: ['#C084FC', '#8154B5'], tree: ['#8E6BBF', '#B48BE6', '#C9A6F4', '#A77BDD', '#FFFFFF'],
    lensFill: '#FFFFFF', lensOp: '.55', lensStroke: '#542780', magRing: '#C084FC', magRingOp: '.6', handle: '#542780', glint: '#C084FC', glintOp: '.8', magCheck: '#8154B5',
    sGround: '#C084FC', sGroundOp: '.35', sSpot: '#FFFFFF', sSpotOp: '.9', hood0: '#8154B5', hood1: '#542780', legs: '#30283A', shoe: '#FFFFFF', shoeStroke: '#E4D5F5',
    arm1: '#542780', arm2: '#8154B5', phone: '#C084FC', hair: '#30283A', lanyard: '#8154B5', card: '#FFFFFF', cardStroke: '#E4D5F5', band: '#C084FC', cardInk: '#D8C4F2',
    barLost: '#C084FC', barFound: '#542780', donutTrack: '#F3E8FF', cats: ['#542780', '#8154B5', '#A974E6', '#C084FC', '#DCC8F6'],
    road: ['#C084FC', '#542780'],
    particles: ['192,132,252', '129,84,181'], linkRgb: '129,84,181', linkAlpha: .14, dotAlpha: .3, dotPulse: .15,
  },
};
let themeName = document.documentElement.dataset.mode === 'blue' ? 'blue' : 'purple';
let T = THEMES[themeName];

const ICONS = {
  lost: '<path d="M12 21s-6.5-5.7-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 15.3 12 21 12 21z"/><path d="M10.1 8.3a1.95 1.95 0 1 1 2.8 1.8c-.6.3-.9.8-.9 1.4"/><circle cx="12" cy="13.9" r=".55" fill="currentColor"/>',
  found: '<path d="M3.5 7.5 12 3.5l8.5 4v9L12 20.5l-8.5-4z"/><path d="m3.5 7.5 8.5 4 8.5-4M12 11.5v9"/>',
  listLost: '<rect x="3.5" y="4" width="17" height="16" rx="2.5"/><path d="M8 9h8M8 13h8M8 17h5"/>',
  gridFound: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
  claim: '<path d="M9 3.5h6a1 1 0 0 1 1 1V6H8V4.5a1 1 0 0 1 1-1z"/><path d="M16 5h2a1.5 1.5 0 0 1 1.5 1.5v12A1.5 1.5 0 0 1 18 20H6a1.5 1.5 0 0 1-1.5-1.5v-12A1.5 1.5 0 0 1 6 5h2"/><path d="m8.8 13 2.2 2.2 4.2-4.4"/>',
  claimed: '<circle cx="12" cy="12" r="8.5"/><path d="m8.3 12.2 2.5 2.5 5-5.2"/>',
  trash: '<path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l.8 12.2a1.5 1.5 0 0 0 1.5 1.3h6.4a1.5 1.5 0 0 0 1.5-1.3L17.5 7"/><path d="M10 11v6M14 11v6"/>',
  stats: '<path d="M4 20h16"/><rect x="5.5" y="11" width="3" height="6.5" rx="1"/><rect x="10.5" y="6" width="3" height="11.5" rx="1"/><rect x="15.5" y="13.5" width="3" height="4" rx="1"/>',
  mail: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="m3.8 7 8.2 6 8.2-6"/>',
  imageScan: '<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16"/><circle cx="10" cy="10" r="1.6"/><path d="m7 17 3.5-3.5 2.5 2.5 1.5-1.5L17 17"/>',
  phone: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
  shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6z"/><path d="m8.8 12 2.2 2.2 4.2-4.4"/>',
  qr: '<rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1"/><path d="M14 14h2.5v2.5H14zM18 18h2.5v2.5H18zM18 14h2.5M14 18v2.5"/>',
  network: '<circle cx="12" cy="5" r="2.2"/><circle cx="5" cy="18" r="2.2"/><circle cx="19" cy="18" r="2.2"/><path d="M10.9 6.9 6.1 16M13.1 6.9l4.8 9.1M7.2 18h9.6"/>',
  user: '<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20.5c.8-3.8 3.9-6 7.5-6s6.7 2.2 7.5 6"/>',
  smile: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14.2c.9 1.3 2.1 2 3.5 2s2.6-.7 3.5-2"/><path d="M9 9.6h.01M15 9.6h.01" stroke-width="2.4"/>',
  layers: '<path d="m12 3.5 8.5 4.5-8.5 4.5L3.5 8z"/><path d="m3.5 12 8.5 4.5 8.5-4.5"/><path d="m3.5 16 8.5 4.5 8.5-4.5"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  chat: '<path d="M5 4.5h14a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-8l-4.5 3.5v-3.5H5A1.5 1.5 0 0 1 3.5 15V6A1.5 1.5 0 0 1 5 4.5z"/><path d="M8 9h8M8 12.5h5"/>',
  campus: '<path d="M3.5 20.5h17M5.5 20.5V9l6.5-4.5L18.5 9v11.5"/><path d="M9.5 20.5v-5h5v5M9 11.5h.01M12 11.5h.01M15 11.5h.01" stroke-width="2"/>',
  doc: '<path d="M14 3.5H7A1.5 1.5 0 0 0 5.5 5v14A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3.5V8h4.5M9 12.5h6M9 16h4"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  return: '<path d="M9 14 4.5 9.5 9 5"/><path d="M4.5 9.5h10a5 5 0 0 1 0 10H11"/>',
  backpack: '<path d="M7 9a5 5 0 0 1 10 0v10.5a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z"/><path d="M10 4.5V4a2 2 0 0 1 4 0v.5M9.5 14h5v3h-5z"/>',
  idcard: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><circle cx="8.5" cy="11" r="2"/><path d="M5.8 15.8c.5-1.3 1.6-2 2.7-2s2.2.7 2.7 2M13.5 10h4.5M13.5 13.5h3"/>',
  laptop: '<rect x="5" y="5" width="14" height="10" rx="1.5"/><path d="M3 18.5h18"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m10.8 12.2 8.2-8.2M16 7l2.5 2.5M14 9l1.8 1.8"/>',
  bottle: '<path d="M10 3h4v3l1.5 2.2V19a1.5 1.5 0 0 1-1.5 1.5h-4A1.5 1.5 0 0 1 8.5 19V8.2L10 6z"/><path d="M8.5 12h7"/>',
  dash: '<rect x="3.5" y="3.5" width="7" height="9" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="5" rx="1.5"/><rect x="13.5" y="11.5" width="7" height="9" rx="1.5"/><rect x="3.5" y="15.5" width="7" height="5" rx="1.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  unlink: '<path d="M10.5 13.5a3.5 3.5 0 0 0 5 0l3-3a3.5 3.5 0 0 0-5-5l-.8.8M13.5 10.5a3.5 3.5 0 0 0-5 0l-3 3a3.5 3.5 0 0 0 5 5l.8-.8"/><path d="M4 4l2 2M20 20l-2-2"/>',
  hourglass: '<path d="M7 3.5h10M7 20.5h10M8 3.5v3a4 4 0 0 0 8 0v-3M8 20.5v-3a4 4 0 0 1 8 0v3"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01" stroke-width="2"/>',
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  rocket: '<path d="M12 15c-1.5-1.5-2.5-3.3-2.5-6C9.5 6 11 4 12 3c1 1 2.5 3 2.5 6 0 2.7-1 4.5-2.5 6z"/><path d="M9.5 11 6 14l1 4 3-2M14.5 11l3.5 3-1 4-3-2"/>',
  arrowR: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowL: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  restart: '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.5 4.5v4h4"/>',
  expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  collapse: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',
  notes: '<rect x="4.5" y="3.5" width="15" height="17" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  play: '<path d="M7 5v14l12-7z"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
};

const icon = (name, cls = '') =>
  `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`;

const pad = (n) => String(n).padStart(2, '0');
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const escapeHTML = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* Logo icon: campus buildings + location pin + magnifying glass + check */
let logoCount = 0;
function logoIconSVG() {
  const u = `lg${++logoCount}`;
  return `
  <svg viewBox="0 0 120 120" role="img" aria-label="DIU LostLink logo">
    <defs>
      <linearGradient id="${u}p" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${T.pin[0]}"/><stop offset=".5" stop-color="${T.pin[1]}"/><stop offset="1" stop-color="${T.pin[2]}"/>
      </linearGradient>
      <linearGradient id="${u}o" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="${T.orbit[0]}" stop-opacity="0"/><stop offset=".55" stop-color="${T.orbit[0]}"/><stop offset="1" stop-color="${T.orbit[1]}" stop-opacity=".2"/>
      </linearGradient>
    </defs>
    <g fill="${T.logoBldg}"><rect x="12" y="58" width="26" height="46" rx="2"/><rect x="82" y="48" width="28" height="56" rx="2"/></g>
    <g fill="${T.logoWin}" opacity=".9">
      <rect x="16" y="64" width="5" height="5" rx="1"/><rect x="24" y="64" width="5" height="5" rx="1"/>
      <rect x="16" y="74" width="5" height="5" rx="1"/><rect x="24" y="74" width="5" height="5" rx="1"/>
      <rect x="16" y="84" width="5" height="5" rx="1"/><rect x="24" y="84" width="5" height="5" rx="1"/>
      <rect x="94" y="54" width="5" height="5" rx="1"/><rect x="102" y="54" width="5" height="5" rx="1"/>
      <rect x="94" y="64" width="5" height="5" rx="1"/><rect x="102" y="64" width="5" height="5" rx="1"/>
      <rect x="94" y="74" width="5" height="5" rx="1"/><rect x="102" y="74" width="5" height="5" rx="1"/>
      <rect x="94" y="84" width="5" height="5" rx="1"/><rect x="102" y="84" width="5" height="5" rx="1"/>
    </g>
    <path d="M8 96 C 30 118, 98 114, 114 76" fill="none" stroke="url(#${u}o)" stroke-width="4" stroke-linecap="round"/>
    <circle cx="114" cy="76" r="3.5" fill="${T.orbitDot}"/>
    <path d="M60 110 C60 110 28 78 28 50 A32 32 0 1 1 92 50 C92 78 60 110 60 110Z" fill="url(#${u}p)"/>
    <circle cx="60" cy="50" r="22" fill="${T.core}"/>
    <circle cx="57" cy="47" r="11" fill="none" stroke="#F4F8FC" stroke-width="4"/>
    <path d="M65 55 L72.5 62.5" stroke="#F4F8FC" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M52 47.5 l3.8 3.8 l6.6 -7.4" fill="none" stroke="${T.check}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}

/* Conceptual DIU campus illustration (not an official building photo) */
function campusSVG(u, { magnifier = true, pin = true } = {}) {
  let winIndex = 0;
  const windows = (x0, y0, cols, rows, dx, dy, w, h) => {
    let s = '';
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i = winIndex++;
        const x = x0 + c * dx;
        const y = y0 + r * dy;
        s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="url(#${u}gl)"/>`;
        if ((i * 7 + (i >> 2)) % 9 === 0) {
          s += `<rect class="cs-win lw" style="--d:${(1 + (i % 11) * 0.38).toFixed(2)}s" x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${T.lit}"/>`;
        }
      }
    }
    return s;
  };

  const tree = (cx, base, r, d) => `
    <g class="cs-tree" style="--d:${d}s">
      <rect x="${cx - 3}" y="${base - r * 1.2}" width="6" height="${r * 1.2}" fill="${T.tree[0]}"/>
      <circle cx="${cx}" cy="${base - r * 1.9}" r="${r}" fill="${T.tree[1]}"/>
      <circle cx="${cx - r * .6}" cy="${base - r * 1.45}" r="${r * .72}" fill="${T.tree[2]}"/>
      <circle cx="${cx + r * .55}" cy="${base - r * 1.5}" r="${r * .78}" fill="${T.tree[3]}"/>
      <circle cx="${cx - r * .25}" cy="${base - r * 2.35}" r="${r * .45}" fill="${T.tree[4]}" opacity=".55"/>
    </g>`;

  let panels = '';
  for (let i = 0; i < 7; i++) panels += `<rect x="${268 + i * 44}" y="372" width="30" height="66" rx="3" fill="url(#${u}gl)"/>`;

  return `
  <svg class="campus" viewBox="0 -90 820 640" aria-hidden="true">
    <defs>
      <linearGradient id="${u}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${T.face[0]}"/><stop offset="1" stop-color="${T.face[1]}"/></linearGradient>
      <linearGradient id="${u}f2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${T.face2[0]}"/><stop offset="1" stop-color="${T.face2[1]}"/></linearGradient>
      <linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${T.side[0]}"/><stop offset="1" stop-color="${T.side[1]}"/></linearGradient>
      <linearGradient id="${u}gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${T.glass[0]}"/><stop offset="1" stop-color="${T.glass[1]}"/></linearGradient>
      <linearGradient id="${u}ac" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${T.accent[0]}"/><stop offset="1" stop-color="${T.accent[1]}"/></linearGradient>
      <linearGradient id="${u}pin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${T.pin[0]}"/><stop offset=".5" stop-color="${T.pin[1]}"/><stop offset="1" stop-color="${T.pin[2]}"/></linearGradient>
      <radialGradient id="${u}gr" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${T.ground}" stop-opacity=".35"/><stop offset="1" stop-color="${T.ground}" stop-opacity="0"/></radialGradient>
    </defs>

    <ellipse class="cs-ground" cx="410" cy="506" rx="430" ry="40" fill="url(#${u}gr)"/>

    ${pin ? `<!-- network connections -->
    <g fill="none" stroke="${T.link}" stroke-width="1.6" stroke-dasharray="5 7" stroke-linecap="round">
      <path class="cs-link" style="--d:1.7s" d="M415 -10 C 300 -70, 170 40, 165 150"/>
      <path class="cs-link" style="--d:1.9s" d="M415 -10 C 530 -70, 650 60, 655 172"/>
      <path class="cs-link" style="--d:2.1s" d="M415 -10 C 520 -110, 760 -60, 800 60"/>
      <path class="cs-link" style="--d:2.3s" d="M415 -10 C 300 -110, 60 -60, 30 60"/>
    </g>
    <g fill="${T.linkDot}">
      <circle class="cs-link" style="--d:2.4s" cx="165" cy="150" r="4"/>
      <circle class="cs-link" style="--d:2.5s" cx="655" cy="172" r="4"/>
      <circle class="cs-link" style="--d:2.6s" cx="800" cy="60" r="4"/>
      <circle class="cs-link" style="--d:2.7s" cx="30" cy="60" r="4"/>
    </g>` : ''}

    <!-- left tower -->
    <g class="cs-bldg" style="--d:.15s">
      <rect x="260" y="176" width="22" height="324" fill="url(#${u}s)"/>
      <rect x="70" y="170" width="190" height="330" fill="url(#${u}f)"/>
      <rect x="64" y="160" width="202" height="12" rx="3" fill="${T.roof}" stroke="${T.roofStroke}"/>
      ${windows(86, 188, 6, 11, 28, 28, 20, 16)}
    </g>

    <!-- right tower -->
    <g class="cs-bldg" style="--d:.28s">
      <rect x="540" y="196" width="20" height="304" fill="url(#${u}s)"/>
      <rect x="560" y="190" width="190" height="310" fill="url(#${u}f)"/>
      <rect x="554" y="180" width="202" height="12" rx="3" fill="${T.roof}" stroke="${T.roofStroke}"/>
      ${windows(576, 208, 6, 10, 28, 28, 20, 16)}
    </g>

    <!-- centre tower -->
    <g class="cs-bldg" style="--d:.4s">
      <rect x="290" y="100" width="250" height="400" fill="url(#${u}f)"/>
      <rect x="284" y="88" width="262" height="14" rx="3" fill="${T.roof}" stroke="${T.roofStroke}"/>
      <rect x="316" y="102" width="48" height="398" fill="url(#${u}gl)"/>
      <path d="M328 102V500M340 102V500M352 102V500" stroke="#FFFFFF" stroke-opacity=".16"/>
      ${windows(384, 122, 5, 11, 30, 30, 22, 18)}
    </g>

    <!-- front podium with curved canopy -->
    <g class="cs-bldg" style="--d:.6s">
      <path d="M250 500 V352 Q415 306 580 352 V500 Z" fill="url(#${u}f2)"/>
      ${panels}
      <path d="M232 354 Q415 296 598 354" stroke="url(#${u}ac)" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M338 452 Q415 436 492 452" stroke="${T.canopy2}" stroke-width="5" fill="none" stroke-linecap="round"/>
      <rect x="384" y="456" width="62" height="44" fill="url(#${u}gl)"/>
      <path d="M415 456V500" stroke="#FFFFFF" stroke-opacity=".35"/>
      <rect x="362" y="498" width="106" height="5" fill="${T.steps[0]}"/>
      <rect x="350" y="503" width="130" height="5" fill="${T.steps[1]}"/>
    </g>

    ${tree(118, 508, 24, .9)}${tree(196, 508, 20, 1)}${tree(250, 508, 15, 1.05)}
    ${tree(600, 508, 16, 1.1)}${tree(662, 508, 26, .95)}${tree(752, 508, 21, 1.05)}

    <path class="cs-ground" d="M0 508 H820" stroke="${T.gline}" stroke-opacity="${T.glineOp}" stroke-width="1.5"/>

    ${pin ? `<!-- glowing location pin above the campus -->
    <ellipse class="cs-ring" style="--d:2s"   cx="415" cy="88" rx="38" ry="9" fill="none" stroke="${T.rings[0]}" stroke-width="2"/>
    <ellipse class="cs-ring" style="--d:2.9s" cx="415" cy="88" rx="38" ry="9" fill="none" stroke="${T.rings[1]}" stroke-width="2"/>
    <g transform="translate(415 86) scale(1.3) translate(-60 -110)">
      <g class="cs-pin">
        <path d="M60 110 C60 110 28 78 28 50 A32 32 0 1 1 92 50 C92 78 60 110 60 110Z" fill="url(#${u}pin)"/>
        <circle cx="60" cy="50" r="22" fill="${T.core}"/>
        <circle cx="57" cy="47" r="11" fill="none" stroke="#F4F8FC" stroke-width="4"/>
        <path d="M65 55 L72.5 62.5" stroke="#F4F8FC" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M52 47.5 l3.8 3.8 l6.6 -7.4" fill="none" stroke="${T.check}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </g>` : ''}

    ${magnifier ? `
    <!-- scanning magnifying glass -->
    <g class="cs-mag">
      <circle r="36" fill="${T.lensFill}" fill-opacity="${T.lensOp}" stroke="${T.lensStroke}" stroke-width="6"/>
      <circle r="44" fill="none" stroke="${T.magRing}" stroke-opacity="${T.magRingOp}" stroke-width="1.5"/>
      <path d="M26 26 L54 54" stroke="${T.handle}" stroke-width="12" stroke-linecap="round"/>
      <path d="M-20 -14 A26 26 0 0 1 4 -26" stroke="${T.glint}" stroke-opacity="${T.glintOp}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path class="cs-check" d="M-13 1 l8 8 l17 -19" stroke="${T.magCheck}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    </g>` : ''}
  </svg>`;
}

/* Student illustration (slide 03) */
function studentSVG() {
  return `
<svg viewBox="0 0 600 540" class="student-svg">
    <defs>
      <radialGradient id="pGround" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="${T.sGround}" stop-opacity="${T.sGroundOp}"/>
        <stop offset="1" stop-color="${T.sGround}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="pSpot" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${T.sSpot}" stop-opacity="${T.sSpotOp}"/>
        <stop offset="1" stop-color="${T.sSpot}" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="pHoodie" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${T.hood0}"/>
        <stop offset="1" stop-color="${T.hood1}"/>
      </linearGradient>
    </defs>

    <!-- campus silhouette -->
    <g class="ps-campus">
      <rect x="40" y="150" width="150" height="320" rx="4"/>
      <rect x="210" y="90" width="180" height="380" rx="4"/>
      <rect x="410" y="170" width="150" height="300" rx="4"/>
      <g class="ps-win">
        <rect x="60" y="175" width="110" height="6" rx="3"/><rect x="60" y="205" width="110" height="6" rx="3"/>
        <rect x="60" y="235" width="110" height="6" rx="3"/><rect x="60" y="265" width="110" height="6" rx="3"/>
        <rect x="232" y="115" width="136" height="6" rx="3"/><rect x="232" y="145" width="136" height="6" rx="3"/>
        <rect x="232" y="175" width="136" height="6" rx="3"/><rect x="232" y="205" width="136" height="6" rx="3"/>
        <rect x="430" y="195" width="110" height="6" rx="3"/><rect x="430" y="225" width="110" height="6" rx="3"/>
        <rect x="430" y="255" width="110" height="6" rx="3"/><rect x="430" y="285" width="110" height="6" rx="3"/>
      </g>
    </g>

    <polygon points="300,0 175,470 425,470" fill="url(#pSpot)" class="ps-spot"/>
    <ellipse cx="300" cy="470" rx="260" ry="36" fill="url(#pGround)"/>

    <!-- the student -->
    <g class="ps-student">
      <rect x="283" y="380" width="15" height="84" rx="7" fill="${T.legs}"/>
      <rect x="303" y="380" width="15" height="84" rx="7" fill="${T.legs}"/>
      <ellipse cx="288" cy="466" rx="14" ry="6" fill="${T.shoe}" stroke="${T.shoeStroke}"/>
      <ellipse cx="314" cy="466" rx="14" ry="6" fill="${T.shoe}" stroke="${T.shoeStroke}"/>
      <path d="M258 304 Q300 286 342 304 L350 392 Q300 404 250 392 Z" fill="url(#pHoodie)"/>
      <path d="M262 306 Q248 350 252 386" stroke="${T.arm1}" stroke-width="16" stroke-linecap="round" fill="none"/>
      <path d="M338 308 Q356 336 334 346" stroke="${T.arm2}" stroke-width="15" stroke-linecap="round" fill="none"/>
      <rect x="318" y="320" width="18" height="30" rx="4" fill="${T.phone}" class="ps-phone"/>
      <rect x="293" y="282" width="14" height="16" rx="5" fill="#D9AE8C"/>
      <circle cx="300" cy="262" r="28" fill="#E8C3A2"/>
      <path d="M272 258 Q274 228 302 230 Q330 230 330 256 Q318 244 300 246 Q284 246 272 258Z" fill="${T.hair}"/>
      <circle cx="310" cy="266" r="2.6" fill="${T.hair}"/>
      <circle cx="292" cy="266" r="2.6" fill="${T.hair}"/>
      <path d="M294 279 Q301 275 308 279" stroke="${T.hair}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    </g>

    <!-- missing backpack (dashed outline) -->
    <g class="ps-missing">
      <path d="M432 470 V412 a28 28 0 0 1 56 0 V470 Z" />
      <path d="M450 392 v-8 a10 10 0 0 1 20 0 v8" />
      <rect x="444" y="430" width="32" height="20" rx="4"/>
      <text x="460" y="372" text-anchor="middle">?</text>
    </g>

    <!-- dropped ID card -->
    <g class="ps-card" transform="rotate(-14 150 450)">
      <path d="M150 420 Q160 392 182 404" fill="none" stroke="${T.lanyard}" stroke-width="2" opacity=".6"/>
      <rect x="128" y="424" width="50" height="34" rx="5" fill="${T.card}" stroke="${T.cardStroke}"/>
      <rect x="128" y="424" width="50" height="9" rx="4" fill="${T.band}"/>
      <circle cx="141" cy="445" r="6" fill="${T.cardInk}"/>
      <rect x="152" y="440" width="20" height="3.5" rx="1.75" fill="${T.cardInk}"/>
      <rect x="152" y="447" width="14" height="3.5" rx="1.75" fill="${T.cardInk}"/>
    </g>

    <!-- question marks -->
    <text x="246" y="214" class="ps-q ps-q1">?</text>
    <text x="350" y="200" class="ps-q ps-q2">?</text>
    <text x="300" y="176" class="ps-q ps-q3">?</text>
  </svg>`;
}

/* =====================================================================
   PART C — SLIDE RENDERERS
   ===================================================================== */

function renderLogos() {
  $$('[data-logo="icon"]').forEach((el) => { el.innerHTML = logoIconSVG(); });
}

function renderIcons(root = document) {
  $$('[data-icon]', root).forEach((el) => { el.innerHTML = icon(el.dataset.icon); });
}

const initials = (name) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');

function renderTeam() {
  const grid = $('#teamGrid');
  grid.innerHTML = teamMembers.map((m, i) => `
    <article class="member glass" tabindex="0" role="button" aria-pressed="false"
      aria-label="${escapeHTML(m.name)}, ${escapeHTML(m.designation)}. Press to spotlight."
      style="--d:${(.3 + i * .14).toFixed(2)}s">
      <div class="avatar"><div class="avatar__inner"><span class="avatar__initials">${escapeHTML(initials(m.name))}</span></div></div>
      <h3 class="member__name">${escapeHTML(m.name)}</h3>
      <p class="member__id">ID: ${escapeHTML(m.id)}</p>
      <p class="member__dept">Department of ${escapeHTML(m.department)}</p>
      <p class="member__role">${escapeHTML(m.designation)}</p>
      <div class="member__rule"></div>
      <p class="member__resp">${escapeHTML(m.responsibility)}</p>
      <ul class="member__skills">${(m.skills || []).map((k, j) => `<li style="--k:${j}">${escapeHTML(k)}</li>`).join('')}</ul>
    </article>`).join('');

  const cards = $$('.member', grid);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Spotlight: click (or Enter/Space) a card to focus on that member; again to clear
  const spotlight = (card) => {
    const on = !card.classList.contains('is-spot');
    cards.forEach((c) => { c.classList.toggle('is-spot', on && c === card); c.setAttribute('aria-pressed', String(on && c === card)); });
    grid.classList.toggle('has-spot', on);
  };

  cards.forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.setProperty('--mx', `${x * 100}%`);
      card.style.setProperty('--my', `${y * 100}%`);
      if (!reduce) {
        card.style.setProperty('--rx', `${((.5 - y) * 8).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${((x - .5) * 10).toFixed(2)}deg`);
      }
    });
    card.addEventListener('pointerleave', () => { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
    card.addEventListener('click', (e) => { e.stopPropagation(); spotlight(card); });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); spotlight(card); }
    });
  });
}

function renderProblems() {
  const delays = [.7, .95, .55, .8, 1.05];
  $('#problemCards').innerHTML = problems.map((p, i) => `
    <article class="problem-card glass pc${i + 1}" style="--d:${delays[i]}s">
      <span class="icon-tile">${icon(p.icon)}</span>
      <div><h3>${escapeHTML(p.title)}</h3><p>${escapeHTML(p.text)}</p></div>
    </article>`).join('');
}

function renderSolution() {
  $('#solutionPoints').innerHTML = solutionPoints.map((p, i) => `
    <li style="--d:${(.35 + i * .1).toFixed(2)}s"><span class="tick">${icon('check')}</span>${escapeHTML(p)}</li>`).join('');

  $('#mockNav').innerHTML = mockDashboard.nav.map((n) => `
    <span class="${n.active ? 'is-on' : ''}">${icon(n.icon)}${escapeHTML(n.label)}</span>`).join('');

  $('#mockStats').innerHTML = mockDashboard.stats.map((s) => `
    <div class="mstat"><b data-count="${s.value}">0</b><span>${escapeHTML(s.label)}</span><i style="--w:${s.bar}"></i></div>`).join('');

  const query = CONFIG.searchDemoText.toLowerCase();
  $('#mockItems').innerHTML = mockDashboard.items.map((it) => `
    <div class="mitem ${it.name.toLowerCase().includes(query) ? 'match-candidate' : ''}">
      <div class="mitem__thumb">${icon(it.icon)}</div>
      <span class="mitem__status mitem__status--${it.status}">${it.status[0].toUpperCase() + it.status.slice(1)}</span>
      <b>${escapeHTML(it.name)}</b><small>${escapeHTML(it.meta)}</small>
    </div>`).join('');
}

/* Slide 04 — typing search demo */
let searchTimers = [];
function startSearchDemo() {
  resetSearchDemo();
  const typed = $('#mockTyped');
  const items = $('#mockItems');
  const text = CONFIG.searchDemoText;
  [...text].forEach((ch, i) => {
    searchTimers.push(setTimeout(() => { typed.textContent += ch; }, 1700 + i * 85));
  });
  searchTimers.push(setTimeout(() => {
    $$('.match-candidate', items).forEach((el) => el.classList.add('is-match'));
    items.classList.add('is-filtering');
  }, 1700 + text.length * 85 + 300));
}
function resetSearchDemo() {
  searchTimers.forEach(clearTimeout);
  searchTimers = [];
  $('#mockTyped').textContent = '';
  $('#mockItems').classList.remove('is-filtering');
  $$('.is-match').forEach((el) => el.classList.remove('is-match'));
}

/* Slide 05 — feature gallery */
let selectedFeature = 0;
function renderFeatures() {
  $('#featureGrid').innerHTML = features.map((f, i) => `
    <button class="feature glass" type="button" role="listitem" data-i="${i}" style="--d:${(.3 + i * .07).toFixed(2)}s" aria-label="${escapeHTML(f.name)}">
      <span class="feature__num">${pad(i + 1)}</span>
      <span class="icon-tile">${icon(f.icon)}</span>
      <h3>${escapeHTML(f.name)}</h3>
      <p>${escapeHTML(f.line)}</p>
    </button>`).join('');
  $$('.feature').forEach((btn) => btn.addEventListener('click', () => selectFeature(+btn.dataset.i)));
  selectFeature(0);
}

function selectFeature(i) {
  selectedFeature = i;
  const f = features[i];
  $$('.feature').forEach((b, j) => b.classList.toggle('is-selected', j === i));
  $('#featurePanel').innerHTML = `
    <div class="fp-anim">
      <span class="icon-tile fp__icon">${icon(f.icon)}</span>
      <p class="fp__count">FEATURE ${pad(i + 1)} / ${pad(features.length)}</p>
      <h3 class="fp__title">${escapeHTML(f.name)}</h3>
      <p class="fp__text">${escapeHTML(f.detail)}</p>
    </div>
    <div class="fp__group">
      <span>${escapeHTML(f.group)}</span>
      <span class="fp__dots">${features.map((_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('')}</span>
    </div>`;
}

/* Slide 06 — workflow */
let currentStep = 0;
let flowTimer = null;
let flowAuto = true;

function renderWorkflow() {
  const track = $('#flowTrack');
  const stepsHTML = workflowSteps.map((s, i) => {
    const flag = s.proposed && !CONFIG.ownershipVerificationImplemented
      ? '<span class="badge badge--proposed step__flag">Proposed</span>' : '';
    return `
    <button class="step" type="button" data-i="${i}" style="--d:${(.35 + i * .12).toFixed(2)}s" aria-label="Step ${i + 1}: ${escapeHTML(s.title)}">
      ${flag}
      <span class="step__node">${icon(s.icon)}<span class="step__num">${pad(i + 1)}</span></span>
      <span class="step__label">${escapeHTML(s.short)}</span>
    </button>`;
  }).join('');
  track.insertAdjacentHTML('beforeend', stepsHTML);
  $$('.step', track).forEach((b) => b.addEventListener('click', () => { setFlowAuto(false); selectStep(+b.dataset.i); }));
  $('#flowPlay').addEventListener('click', () => {
    setFlowAuto(!flowAuto);
    if (flowAuto) { if (currentStep >= workflowSteps.length - 1) selectStep(0); scheduleFlow(); }
  });
  selectStep(0);
}

function selectStep(i) {
  currentStep = i;
  const s = workflowSteps[i];
  $$('.step').forEach((b, j) => {
    b.classList.toggle('is-current', j === i);
    b.classList.toggle('is-done', j < i);
  });
  const pct = (i / (workflowSteps.length - 1)) * 100;
  $('#flowFill').style.width = `${pct}%`;
  $('#flowTrack').style.setProperty('--fill', `${pct}%`);

  const proposed = s.proposed && !CONFIG.ownershipVerificationImplemented;
  $('#flowDetail').innerHTML = `
    <div class="fd__num grad">${pad(i + 1)}</div>
    <div class="fp-anim">
      <p class="fd__kicker">STEP ${pad(i + 1)} OF ${pad(workflowSteps.length)}</p>
      <h3 class="fd__title">${escapeHTML(s.title)}${proposed ? '<span class="badge badge--proposed">Proposed manual verification step</span>' : ''}</h3>
      <p class="fd__text">${escapeHTML(s.text)}${proposed ? ' This step is proposed and carried out manually — it is not an automated feature of the current system.' : ''}</p>
    </div>`;
}

function setFlowAuto(on) {
  flowAuto = on;
  const btn = $('#flowPlay');
  btn.innerHTML = `${icon(on ? 'pause' : 'play')}<span class="flow__play-label">${on ? 'Auto-play on' : 'Auto-play off'}</span>`;
  if (!on) { clearTimeout(flowTimer); flowTimer = null; }
}

function scheduleFlow() {
  clearTimeout(flowTimer);
  if (!flowAuto) return;
  flowTimer = setTimeout(() => {
    if (currentStep < workflowSteps.length - 1) { selectStep(currentStep + 1); scheduleFlow(); }
    else setFlowAuto(false);
  }, CONFIG.workflowAutoPlayMs);
}

function startWorkflow() { selectStep(0); setFlowAuto(true); scheduleFlow(); }
function stopWorkflow() { clearTimeout(flowTimer); flowTimer = null; }

/* Slide 07 — benefits + analytics (ILLUSTRATIVE DEMO DATA) */
function renderBenefits() {
  $('#benefitList').innerHTML = benefits.map((b, i) => `
    <li class="benefit" style="--d:${(.3 + i * .12).toFixed(2)}s">
      <span class="icon-tile">${icon(b.icon)}</span>
      <div><h3><span>${pad(i + 1)}</span>${escapeHTML(b.title)}</h3><p>${escapeHTML(b.text)}</p></div>
    </li>`).join('');
}

function renderAnalytics() {
  const d = demoChartData;

  // Grouped bar chart
  const W = 420, H = 196, left = 28, right = 6, top = 8, bottom = 26;
  const plotW = W - left - right, plotH = H - top - bottom;
  const max = Math.ceil(Math.max(...d.lost, ...d.found) / 10) * 10;
  const gw = plotW / d.months.length;
  const bw = 16;
  let bars = '';
  [0, max / 2, max].forEach((v) => {
    const y = top + plotH - (v / max) * plotH;
    bars += `<line class="gridline" x1="${left}" x2="${W - right}" y1="${y}" y2="${y}"/><text x="${left - 8}" y="${y + 4}" text-anchor="end">${v}</text>`;
  });
  d.months.forEach((m, i) => {
    const cx = left + gw * i + gw / 2;
    const hl = (d.lost[i] / max) * plotH;
    const hf = (d.found[i] / max) * plotH;
    bars += `<rect x="${cx - bw - 2}" y="${top + plotH - hl}" width="${bw}" height="${hl}" rx="4" fill="${T.barLost}" style="--d:${(.8 + i * .08).toFixed(2)}s"/>`;
    bars += `<rect x="${cx + 2}" y="${top + plotH - hf}" width="${bw}" height="${hf}" rx="4" fill="${T.barFound}" style="--d:${(.88 + i * .08).toFixed(2)}s"/>`;
    bars += `<text x="${cx}" y="${H - 6}" text-anchor="middle">${m}</text>`;
  });

  // Donut
  const total = d.categories.reduce((a, c) => a + c.value, 0);
  let acc = 0;
  const segs = d.categories.map((c, i) => {
    const pct = (c.value / total) * 100;
    const seg = `<circle class="seg" cx="60" cy="60" r="50" pathLength="100" stroke="${T.cats[i % T.cats.length]}"
      stroke-dasharray="${Math.max(pct - 1.2, 0)} ${100 - Math.max(pct - 1.2, 0)}" stroke-dashoffset="${-acc}" style="--d:${(1 + i * .12).toFixed(2)}s"/>`;
    acc += pct;
    return seg;
  }).join('');

  $('#analytics').innerHTML = `
    <div class="an__head">
      <div>
        <h3>Campus Lost &amp; Found Insights</h3>
        <p>What the Statistics view could show the university</p>
      </div>
      <span class="badge badge--demo">${icon('info')} Illustrative demo data</span>
    </div>
    <div class="an__kpis">
      ${d.kpis.map((k) => `<div class="kpi"><span>${escapeHTML(k.label)}</span><b data-count="${k.value}">0</b><i></i></div>`).join('')}
    </div>
    <div class="an__charts">
      <div class="an__card">
        <h4>Items reported per month</h4>
        <svg class="bars" viewBox="0 0 ${W} ${H}" aria-label="Bar chart of demo data">${bars}</svg>
        <div class="an__legend"><span><i style="background:${T.barLost}"></i>Lost</span><span><i style="background:${T.barFound}"></i>Found</span></div>
      </div>
      <div class="an__card donut-wrap">
        <h4>Item categories</h4>
        <div class="donut-box">
          <svg class="donut" viewBox="0 0 120 120" aria-label="Donut chart of demo data">
            <circle cx="60" cy="60" r="50" fill="none" stroke="${T.donutTrack}" stroke-width="16"/>${segs}
          </svg>
          <div class="donut-center"><b>${d.categories.length}</b><span>categories</span></div>
        </div>
        <div class="donut-legend">${d.categories.map((c, i) => `<span><i style="background:${T.cats[i % T.cats.length]}"></i>${escapeHTML(c.label)}</span>`).join('')}</div>
      </div>
    </div>
    <p class="an__foot">${icon('info')} ILLUSTRATIVE DEMO DATA — sample values for demonstration only. Not real DIU usage or recovery figures.</p>`;
}

/* Slide 08 — roadmap */
function renderRoadmap() {
  const start = { x: 110, y: 590 };
  const end = { x: 1500, y: 590 };
  const xs = [300, 520, 740, 960, 1180, 1400];
  const pts = xs.map((x, i) => ({ x, y: i % 2 === 0 ? 566 : 614, up: i % 2 === 0 }));
  const all = [start, ...pts, end];

  // Smooth path (Catmull-Rom → cubic Bézier)
  let d = `M${all[0].x} ${all[0].y}`;
  for (let i = 0; i < all.length - 1; i++) {
    const p0 = all[i - 1] || all[i];
    const p1 = all[i];
    const p2 = all[i + 1];
    const p3 = all[i + 2] || p2;
    const c1x = p1.x + (p2.x - p0.x) / 6, c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6, c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2.x} ${p2.y}`;
  }

  const gap = 36;
  let html = `
    <svg class="rm-svg" viewBox="0 0 1600 900" aria-hidden="true">
      <defs><linearGradient id="rmGrad" x1="0" x2="1"><stop offset="0" stop-color="${T.road[0]}"/><stop offset="1" stop-color="${T.road[1]}"/></linearGradient></defs>
      <path class="rm-path-bg" d="${d}"/>
      <path class="rm-path" d="${d}" pathLength="1"/>
    </svg>
    <div class="rm-end rm-end--start" style="left:${start.x}px;top:${start.y}px;--d:.3s">
      <div class="rm-end__dot">${icon('flag')}</div>
      <div class="rm-end__label"><b>Today</b>DIU LostLink — current system</div>
    </div>
    <div class="rm-end rm-end--end" style="left:${end.x}px;top:${end.y}px;--d:2.8s">
      <div class="rm-end__label"><b>Tomorrow</b>A connected campus network</div>
      <div class="rm-end__dot">${icon('rocket')}</div>
    </div>`;

  pts.forEach((p, i) => {
    const r = roadmap[i];
    const delay = (.7 + i * .32).toFixed(2);
    html += `<span class="rm-dot" style="left:${p.x}px;top:${p.y}px;--d:${delay}s"></span>`;
    html += p.up
      ? `<span class="rm-stem rm-stem--up" style="left:${p.x}px;top:${p.y - gap}px;height:${gap - 12}px;--d:${delay}s"></span>`
      : `<span class="rm-stem" style="left:${p.x}px;top:${p.y + 12}px;height:${gap - 12}px;--d:${delay}s"></span>`;
    html += `
      <article class="rm-card glass ${p.up ? 'rm-card--up' : 'rm-card--down'}" style="left:${p.x}px;top:${p.up ? p.y - gap : p.y + gap}px;--d:${(+delay + .1).toFixed(2)}s">
        <div class="rm-card__top"><span class="icon-tile">${icon(r.icon)}</span><span class="badge badge--future">Future Scope</span></div>
        <h3><span>${pad(i + 1)}</span>${escapeHTML(r.title)}</h3>
        <p>${escapeHTML(r.text)}</p>
      </article>`;
  });
  $('#roadmap').innerHTML = html;
}

/* Slide 09 — names */
function renderFinalTeam() {
  $('#finalTeam').innerHTML = teamMembers.map((m) => `<span class="chip"><i></i>${escapeHTML(m.name)}</span>`).join('');
}

/* Count-up numbers */
function countUp(root) {
  $$('[data-count]', root).forEach((el, i) => {
    const target = +el.dataset.count;
    const startAt = performance.now() + 500 + i * 90;
    const dur = 1300;
    const tick = (now) => {
      const t = Math.min(Math.max((now - startAt) / dur, 0), 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(tick);
    };
    el.textContent = '0';
    requestAnimationFrame(tick);
  });
}

/* =====================================================================
   PART D — PRESENTATION ENGINE
   ===================================================================== */

const stage = $('#stage');
const slides = $$('.slide', stage);
const controls = $('#controls');
const notesPanel = $('#notes');
let current = -1;
let leaveTimers = new Map();

const enterHooks = {
  3: (s) => { countUp(s); startSearchDemo(); },
  5: () => startWorkflow(),
  6: (s) => countUp(s),
};
const leaveHooks = {
  3: () => resetSearchDemo(),
  5: () => stopWorkflow(),
};

/* Background tone per slide: base = lavender, light = very light purple, deep = closing */
const slideTones = ['base', 'light', 'base', 'light', 'base', 'light', 'base', 'light', 'deep'];

function isCompact() { return window.innerWidth <= 860; }

function fitStage() {
  if (isCompact()) { stage.style.setProperty('--scale', 1); return; }
  const s = Math.min(window.innerWidth / 1600, window.innerHeight / 900);
  stage.style.setProperty('--scale', s.toFixed(4));
}

function goTo(target) {
  target = Math.max(0, Math.min(slides.length - 1, target));
  if (target === current) return;
  const dir = current === -1 || target > current ? 1 : -1;
  stage.style.setProperty('--dir', dir);

  if (current >= 0) {
    const old = slides[current];
    if (leaveHooks[current]) leaveHooks[current](old);
    old.classList.remove('is-active');
    old.classList.add('is-leaving');
    clearTimeout(leaveTimers.get(old));
    leaveTimers.set(old, setTimeout(() => old.classList.remove('is-leaving'), 600));
  }

  current = target;
  const s = slides[current];
  clearTimeout(leaveTimers.get(s));
  s.classList.remove('is-leaving');
  void s.offsetWidth; // restart CSS animations
  s.classList.add('is-active');
  s.scrollTop = 0;
  if (enterHooks[current]) enterHooks[current](s);

  document.body.dataset.tone = slideTones[current] || 'base';
  slideEnteredAt = Date.now();
  updateChrome();
  history.replaceState(null, '', `#${current + 1}`);
}

const next = () => goTo(current + 1);
const prev = () => goTo(current - 1);

function updateChrome() {
  $('#counterNow').textContent = pad(current + 1);
  $('#counterTotal').textContent = pad(slides.length);
  $('#progressBar').style.width = `${((current + 1) / slides.length) * 100}%`;
  $$('.dot').forEach((d, i) => {
    d.classList.toggle('is-active', i === current);
    d.setAttribute('aria-selected', i === current);
  });
  $('#btnPrev').disabled = current === 0;
  $('#btnNext').disabled = current === slides.length - 1;
  renderNotes();
}

function renderDots() {
  $('#dots').innerHTML = slides.map((s, i) =>
    `<button class="dot" type="button" role="tab" data-i="${i}" title="${pad(i + 1)} · ${escapeHTML(s.dataset.title)}" aria-label="Go to slide ${i + 1}: ${escapeHTML(s.dataset.title)}"></button>`).join('');
  $$('.dot').forEach((d) => d.addEventListener('click', () => goTo(+d.dataset.i)));
}

/* ---- Presenter notes ---- */
let slideEnteredAt = Date.now();
const fmt = (sec) => `${Math.floor(sec / 60)}:${pad(Math.floor(sec % 60))}`;
const fillNames = (txt) => txt
  .replace(/\{m1\}/g, teamMembers[0].name)
  .replace(/\{m2\}/g, teamMembers[1].name)
  .replace(/\{m3\}/g, teamMembers[2].name);

function renderNotes() {
  const n = speakerNotes[current];
  if (!n) return;
  const m = teamMembers[n.presenter - 1];
  $('#notesSlide').textContent = `Slide ${pad(current + 1)} · ${n.title}`;
  $('#notesMeta').innerHTML = `
    <span class="chip">Presenter ${n.presenter} — ${escapeHTML(m.name)}</span>
    <span class="chip">Suggested ${fmt(n.seconds)}</span>
    <span class="chip chip--time" id="notesOnSlide">On slide 0:00</span>`;
  $('#notesBody').innerHTML = `
    <h4>What to say</h4>
    <div class="notes__say"><p>${escapeHTML(fillNames(n.say))}</p></div>
    <h4>Key points</h4>
    <ul>${n.points.map((p) => `<li>${escapeHTML(p)}</li>`).join('')}</ul>
    ${n.transition ? `<h4>Transition</h4><p class="notes__transition">“${escapeHTML(fillNames(n.transition))}”</p>` : ''}`;

  const groups = [1, 2, 3].map((p) => {
    const idx = speakerNotes.map((x, i) => (x.presenter === p ? i : -1)).filter((i) => i >= 0);
    const secs = idx.reduce((a, i) => a + speakerNotes[i].seconds, 0);
    return { p, idx, secs };
  });
  const total = speakerNotes.reduce((a, x) => a + x.seconds, 0);
  $('#notesPlan').innerHTML = groups.map((g) => `
    <div class="${g.p === n.presenter ? 'is-current' : ''}">
      <span>Presenter ${g.p} · Slides ${g.idx.map((i) => pad(i + 1)).join(', ')}</span><b>${fmt(g.secs)}</b>
    </div>`).join('') + `<div><span>Total speaking plan</span><b>${fmt(total)}</b></div>`;
  tickNotesClock();
}

function tickNotesClock() {
  const el = $('#notesOnSlide');
  if (!el) return;
  const secs = (Date.now() - slideEnteredAt) / 1000;
  el.textContent = `On slide ${fmt(secs)}`;
  el.classList.toggle('is-over', secs > speakerNotes[current].seconds);
}

function toggleNotes(force) {
  const open = typeof force === 'boolean' ? force : !notesPanel.classList.contains('is-open');
  notesPanel.classList.toggle('is-open', open);
  notesPanel.setAttribute('aria-hidden', String(!open));
  $('#btnNotes').classList.toggle('is-on', open);
  showControls();
}

/* ---- Timer ---- */
const timer = { running: false, startedAt: 0, elapsed: 0 };
function timerSeconds() { return (timer.elapsed + (timer.running ? Date.now() - timer.startedAt : 0)) / 1000; }
function startTimer() { if (!timer.running) { timer.running = true; timer.startedAt = Date.now(); } }
function pauseTimer() { if (timer.running) { timer.elapsed += Date.now() - timer.startedAt; timer.running = false; } }
function resetTimer() { timer.running = false; timer.elapsed = 0; renderTimer(); }
function toggleTimer() { timer.running ? pauseTimer() : startTimer(); renderTimer(); }

function renderTimer() {
  const s = timerSeconds();
  const limit = CONFIG.totalMinutes * 60;
  const btn = $('#btnTimer');
  $('#timerText').textContent = `${pad(Math.floor(s / 60))}:${pad(Math.floor(s % 60))}`;
  $('.timer-target').textContent = `/ ${pad(CONFIG.totalMinutes)}:00`;
  btn.classList.toggle('is-running', timer.running);
  btn.classList.toggle('is-warn', s > limit - 30 && s <= limit);
  btn.classList.toggle('is-over', s > limit);
}

setInterval(() => { renderTimer(); tickNotesClock(); }, 500);

/* ---- Controls auto-hide ---- */
let hideTimer = null;
function showControls() {
  controls.classList.add('is-visible');
  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => {
    if (!controls.matches(':hover') && !notesPanel.classList.contains('is-open')) controls.classList.remove('is-visible');
  }, CONFIG.controlsAutoHideMs);
}

/* ---- Fullscreen ---- */
function toggleFullscreen() {
  if (!document.fullscreenElement) {
    (document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen)
      ?.call(document.documentElement).catch?.(() => {});
  } else {
    (document.exitFullscreen || document.webkitExitFullscreen)?.call(document);
  }
}
document.addEventListener('fullscreenchange', () => {
  const fs = !!document.fullscreenElement;
  document.body.classList.toggle('is-fullscreen', fs);
  $('#btnFull').innerHTML = icon(fs ? 'collapse' : 'expand');
  $('#btnFull').classList.toggle('is-on', fs);
  setTimeout(fitStage, 60);
});

function restart() {
  resetTimer();
  toggleNotes(false);
  goTo(0);
  if (current === 0) { const s = slides[0]; s.classList.remove('is-active'); void s.offsetWidth; s.classList.add('is-active'); }
}

/* ---- Input ---- */
let interacted = false;
function firstInteraction() { if (!interacted) { interacted = true; startTimer(); renderTimer(); } }

document.addEventListener('keydown', (e) => {
  if (e.target instanceof Element && e.target.closest('input, textarea, [contenteditable]')) return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  firstInteraction();
  switch (e.key) {
    case 'ArrowRight': case 'PageDown': case ' ': case 'Spacebar':
      e.preventDefault(); next(); break;
    case 'ArrowLeft': case 'PageUp':
      e.preventDefault(); prev(); break;
    case 'Home': e.preventDefault(); goTo(0); break;
    case 'End': e.preventDefault(); goTo(slides.length - 1); break;
    case 'f': case 'F': toggleFullscreen(); break;
    case 'n': case 'N': toggleNotes(); break;
    case 't': case 'T': toggleTimer(); break;
    case 'r': case 'R': restart(); break;
    case 'c': case 'C': toggleTheme(); break;
    case 'Escape': if (notesPanel.classList.contains('is-open')) toggleNotes(false); break;
    default:
      if (/^[1-9]$/.test(e.key)) goTo(+e.key - 1);
  }
});
// Stop Space from also "clicking" a focused button
document.addEventListener('keyup', (e) => { if (e.key === ' ') e.preventDefault(); });

document.addEventListener('mousemove', showControls, { passive: true });
document.addEventListener('pointerdown', firstInteraction, { passive: true });

let touchStart = null;
document.addEventListener('touchstart', (e) => {
  const t = e.changedTouches[0];
  touchStart = { x: t.clientX, y: t.clientY };
}, { passive: true });
document.addEventListener('touchend', (e) => {
  if (!touchStart || (e.target instanceof Element && e.target.closest('.notes, .controls'))) return;
  const t = e.changedTouches[0];
  const dx = t.clientX - touchStart.x;
  const dy = t.clientY - touchStart.y;
  if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) { dx < 0 ? next() : prev(); }
  touchStart = null;
}, { passive: true });

$('#btnNext').addEventListener('click', next);
$('#btnPrev').addEventListener('click', prev);
$('#btnFull').addEventListener('click', toggleFullscreen);
$('#btnNotes').addEventListener('click', () => toggleNotes());
$('#btnNotesClose').addEventListener('click', () => toggleNotes(false));
$('#btnTimer').addEventListener('click', toggleTimer);
$('#btnRestart').addEventListener('click', restart);
$('#btnTheme').addEventListener('click', toggleTheme);
controls.addEventListener('mouseleave', showControls);
window.addEventListener('resize', fitStage);

/* ---- Colour mode (Blue / Purple) ---- */
function renderThemedArt() {
  renderLogos();
  $('#introScene').innerHTML = campusSVG('c1', { magnifier: true });
  $('#thanksScene').innerHTML = campusSVG('c9', { magnifier: false, pin: false });
  $('#problemScene').innerHTML = studentSVG();
  renderAnalytics();
  renderRoadmap();
}

function updateThemeButton() {
  const btn = $('#btnTheme');
  if (!btn) return;
  $('#themeLabel').textContent = T.label;
  btn.setAttribute('aria-label', `Colour mode: ${T.label}. Click to switch.`);
}

function setTheme(name) {
  if (!THEMES[name] || name === themeName) return;
  themeName = name;
  T = THEMES[name];
  const root = document.documentElement;
  root.dataset.mode = name;
  $('#css-blue').disabled = name !== 'blue';
  $('#css-purple').disabled = name !== 'purple';
  $('#favicon').href = `assets/favicon-${name}.svg`;
  try { localStorage.setItem('lostlink-theme', name); } catch (e) { /* storage blocked: mode still works */ }

  root.classList.remove('theme-switching');
  void root.offsetWidth;
  root.classList.add('theme-switching');
  setTimeout(() => root.classList.remove('theme-switching'), 600);

  renderThemedArt();
  if (current === 6) countUp(slides[6]);
  updateThemeButton();
  showControls();
}

function toggleTheme() { setTheme(themeName === 'blue' ? 'purple' : 'blue'); }

/* =====================================================================
   PART E — AMBIENT BACKGROUND (particles + network lines)
   ===================================================================== */
function initBackground() {
  const canvas = $('#bgCanvas');
  const ctx = canvas.getContext('2d');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0, h = 0, dpr = 1, pts = [];
  let mx = 0, my = 0, ox = 0, oy = 0;
  const LINK = 150;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(55, Math.max(24, (w * h) / 28000)));
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - .5) * .16,
      vy: (Math.random() - .5) * .16,
      r: Math.random() * 1.6 + .5,
      c: Math.random() > .5 ? 0 : 1,
      tw: Math.random() * Math.PI * 2,
    }));
  }

  function frame(t) {
    ctx.clearRect(0, 0, w, h);
    ox += (mx - ox) * .04; oy += (my - oy) * .04;
    for (const p of pts) {
      if (!reduce) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < -20) p.x = w + 20; else if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20; else if (p.y > h + 20) p.y = -20;
      }
    }
    ctx.lineWidth = 1;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      for (let j = i + 1; j < pts.length; j++) {
        const b = pts[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist2 = dx * dx + dy * dy;
        if (dist2 < LINK * LINK) {
          const alpha = (1 - Math.sqrt(dist2) / LINK) * T.linkAlpha;
          ctx.strokeStyle = `rgba(${T.linkRgb},${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x + ox * a.r, a.y + oy * a.r);
          ctx.lineTo(b.x + ox * b.r, b.y + oy * b.r);
          ctx.stroke();
        }
      }
    }
    for (const p of pts) {
      const glow = T.dotAlpha + Math.sin(t / 1200 + p.tw) * T.dotPulse;
      ctx.fillStyle = `rgba(${T.particles[p.c]},${glow.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(p.x + ox * p.r, p.y + oy * p.r, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!reduce) requestAnimationFrame(frame);
  }

  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => {
    mx = (e.clientX / w - .5) * -12;
    my = (e.clientY / h - .5) * -12;
  }, { passive: true });
  resize();
  requestAnimationFrame(frame);
}

/* =====================================================================
   BOOT
   ===================================================================== */
(function boot() {
  renderIcons();
  renderThemedArt();
  renderTeam();
  renderProblems();
  renderSolution();
  renderFeatures();
  renderWorkflow();
  renderBenefits();
  renderFinalTeam();
  renderDots();
  initBackground();
  fitStage();
  renderTimer();
  updateThemeButton();

  const fromHash = parseInt(location.hash.slice(1), 10);
  goTo(Number.isFinite(fromHash) ? fromHash - 1 : 0);
})();
