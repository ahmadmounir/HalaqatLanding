// LANDING Uzbek world for the student / parent pictures, made from mock-api-en.mjs (the English film's fake API, see
// its header) so the pictures match the staff ones (../names.mjs): Nur Qur’on maktabi, the student Yusuf Saidov, the parent
// Ahmad Saidov, Ustoz Muhammad Salimov, Maryam Saidova / Ustoz Fotima Aliyeva.
// Usage: node mock-api-uz.mjs [port]
// Made-up demo data only, read-only, never the real backend or database. Same numbers, dates, surahs and marks as the Arabic film.
// Recitation texts are written the way the real backend writes them for a Uzbek reader
// (RecitationContentFormatter: the surah's Uzbek name from QuranMetaData/surah_names.json, "31-40", parts joined with ", ").
// Uzbek is Latin script with ‘ (U+2018) and ’ (U+2019), never Cyrillic.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {fileURLToPath} from 'node:url';

const PORT = Number(process.argv[2] || 5391);
const ORIGIN = process.env.UI_ORIGIN || 'http://localhost:3055';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const PAGES = 'D:/Ahmad/Work/Hafiz/HalaqatUI/public/mushaf/pages';
const LOG = fs.createWriteStream(process.env.MOCK_LOG || path.join(os.tmpdir(), 'hafiz-landing-learners-requests.log'), {flags: 'a'});

/* ------------------------------------------------------------------ helpers */
const ok = (data, paging) => ({success: true, statusCode: 200, message: null, data, ...(paging ? {paging} : {})});
const page = (n) => JSON.parse(fs.readFileSync(`${PAGES}/page-${String(n).padStart(3, '0')}.json`, 'utf8'));
const wordsOf = (n) => page(n).lines.filter((l) => l.type === 'words').flatMap((l) => l.words).filter((w) => !w.end);
/** pick words of page n by index (stable), as marks */
const marks = (n, picks) => {
  const w = wordsOf(n);
  return picks.map(([i, type]) => ({wordId: w[i].id, location: `${w[i].surah}:${w[i].ayah}:${w[i].pos}`, type}));
};

/* ------------------------------------------------------------------ people */
const STUDENT_ID = 'stu-yusuf';
const DAUGHTER_ID = 'stu-maryam';
const PARENT_ID = 'par-ahmad';
const TENANT = 'Nur Qur’on maktabi';
const SEASON = 'Kuzgi semestr 2026';
const SEASON_2025A = 'Kuzgi semestr 2025';
const SEASON_2025B = 'Bahorgi semestr 2026';
const HALAQA = 'Fajr halqasi';
const ADVISOR_NAME = 'Ustoz Muhammad Salimov';
let ROLE = 'Student';

const settings = {enableSmartMushaf: true, allowTeachersManageStudents: true, allowStudentsViewGroupMembers: true, enableStudentSubscriptions: true, pageNumbering: 'turkish'};
const studentProfile = {
  userId: STUDENT_ID, role: 'Student', firstName: 'Yusuf', lastName: 'Saidov', email: 'yusuf@example.com', emailVerified: true,
  phone: '+998900000001', gender: 'Male', hasTelegram: true, notificationChannels: ['telegram', 'webpush'], advisorId: 'tch-mohammad',
  tenantId: 'demo', tenantName: TENANT, tenantCountryCode: 'UZ', tenantSettings: settings, isSubscribed: true, subscribedSeasons: 3,
};
const parentProfile = {
  userId: PARENT_ID, role: 'Parent', firstName: 'Ahmad', lastName: 'Saidov', email: 'ahmad.saidov@example.com', emailVerified: true,
  phone: '+998900000002', gender: 'Male', hasTelegram: true, notificationChannels: ['telegram', 'webpush'], advisorId: null,
  tenantId: 'demo', tenantName: TENANT, tenantCountryCode: 'UZ', tenantSettings: settings, isSubscribed: false, subscribedSeasons: 0,
};

/* ------------------------------------------------------------------ logs */
const nabaMarks = marks(582, [[6, 'reminder'], [17, 'minor'], [29, 'reminder'], [41, 'mistake'], [55, 'reminder'], [70, 'minor']]);
const mulkMarks = [...marks(562, [[12, 'reminder'], [48, 'minor']]), ...marks(563, [[20, 'reminder'], [61, 'mistake']]), ...marks(564, [[33, 'reminder']])];
const qalamMarks = [...marks(564, [[90, 'minor']]), ...marks(565, [[15, 'reminder'], [40, 'reminder']])];

const range = (type, from, to, surah) => ({type, from, to, ...(surah ? {surah} : {})});
const L = (o) => ({
  studentId: STUDENT_ID, teacherName: ADVISOR_NAME, completed: true,
  hifzContent: null, hifzAssignments: null, hifzPageCount: 0, hifzReminders: 0, hifzMistakes: 0, hifzMinorMistakes: 0, hifzFinalScore: 0, hifzMistakesDetails: null,
  revContent: null, revAssignments: null, revPageCount: 0, revReminders: 0, revMistakes: 0, revMinorMistakes: 0, revFinalScore: 0, revMistakesDetails: null,
  extraPoint: 0, notes: null, createdAt: `${o.date}T15:00:00Z`, ...o,
});
const cnt = (m, t) => m.filter((x) => x.type === t).length;
const withCounts = (pfx, m) => ({[`${pfx}Reminders`]: cnt(m, 'reminder'), [`${pfx}MinorMistakes`]: cnt(m, 'minor'), [`${pfx}Mistakes`]: cnt(m, 'mistake'), [`${pfx}MistakesDetails`]: m});

const LOGS = [
  L({id: 'log-next', date: '2026-11-10', completed: false,
    hifzContent: 'Naba 31-40', hifzAssignments: [range('ayah', 31, 40, 78)], hifzPageCount: 1,
    revContent: 'Mulk', revAssignments: [range('surah', 67, 67)], revPageCount: 3}),
  L({id: 'log-1108', date: '2026-11-08',
    hifzContent: 'Naba 1-30', hifzAssignments: [range('ayah', 1, 30, 78)], hifzPageCount: 1, ...withCounts('hifz', nabaMarks), hifzFinalScore: 94,
    revContent: 'Mulk', revAssignments: [range('surah', 67, 67)], revPageCount: 3, ...withCounts('rev', mulkMarks), revFinalScore: 92,
    notes: 'Barakalla, Yusuf! 12-oyatda eslatma kerak bo‘lgan joylarga e’tibor ber.'}),
  L({id: 'log-1105', date: '2026-11-05',
    hifzContent: 'Noziot 27-46', hifzAssignments: [range('ayah', 27, 46, 79)], hifzPageCount: 1, hifzReminders: 1, hifzFinalScore: 99,
    revContent: 'Qalam', revAssignments: [range('surah', 68, 68)], revPageCount: 2, ...withCounts('rev', qalamMarks), revFinalScore: 96}),
  L({id: 'log-1103', date: '2026-11-03', completed: false,
    hifzContent: 'Noziot 1-26', hifzAssignments: [range('ayah', 1, 26, 79)], hifzPageCount: 1,
    revContent: 'Hoqqa', revAssignments: [range('surah', 69, 69)], revPageCount: 2}),
  L({id: 'log-1101', date: '2026-11-01',
    hifzContent: 'Abasa', hifzAssignments: [range('surah', 80, 80)], hifzPageCount: 1, hifzReminders: 2, hifzMinorMistakes: 1, hifzFinalScore: 96,
    revContent: 'Maorij', revAssignments: [range('surah', 70, 70)], revPageCount: 2, revReminders: 1, revFinalScore: 99}),
  L({id: 'log-1029', date: '2026-10-29',
    hifzContent: 'Takvir', hifzAssignments: [range('surah', 81, 81)], hifzPageCount: 1, hifzFinalScore: 100,
    revContent: 'Nuh', revAssignments: [range('surah', 71, 71)], revPageCount: 2, revReminders: 2, revFinalScore: 98, extraPoint: 1}),
  L({id: 'log-1027', date: '2026-10-27',
    hifzContent: 'Infitor', hifzAssignments: [range('surah', 82, 82)], hifzPageCount: 1, hifzReminders: 1, hifzFinalScore: 99,
    revContent: 'Jin', revAssignments: [range('surah', 72, 72)], revPageCount: 2, revMinorMistakes: 2, revFinalScore: 96}),
  L({id: 'log-1025', date: '2026-10-25',
    hifzContent: 'Mutaffifin 1-20', hifzAssignments: [range('ayah', 1, 20, 83)], hifzPageCount: 1, hifzReminders: 3, hifzFinalScore: 97,
    revContent: 'Muzzammil', revAssignments: [range('surah', 73, 73)], revPageCount: 2, revReminders: 1, revFinalScore: 99}),
  L({id: 'log-1022', date: '2026-10-22',
    hifzContent: 'Mutaffifin 21-36', hifzAssignments: [range('ayah', 21, 36, 83)], hifzPageCount: 1, hifzMistakes: 1, hifzFinalScore: 96,
    revContent: 'Muddassir', revAssignments: [range('surah', 74, 74)], revPageCount: 2, revReminders: 2, revFinalScore: 98}),
  L({id: 'log-1020', date: '2026-10-20',
    hifzContent: 'Inshiqoq', hifzAssignments: [range('surah', 84, 84)], hifzPageCount: 1, hifzFinalScore: 100,
    revContent: 'Qiyomat', revAssignments: [range('surah', 75, 75)], revPageCount: 2, revFinalScore: 100}),
];

// words on the same page marked in OLDER recitations (shown lighter while log-1108 is open)
const olderNaba = marks(582, [[12, 'reminder'], [47, 'minor'], [63, 'reminder'], [84, 'mistake']]);
const MISTAKES = [
  ...nabaMarks.map((m, i) => ({...m, count: i === 3 ? 3 : i === 1 ? 2 : 1})),
  ...olderNaba.map((m, i) => ({...m, count: i === 3 ? 2 : 1})),
  ...mulkMarks.map((m, i) => ({...m, count: i === 3 ? 2 : 1})),
  ...qalamMarks.map((m) => ({...m, count: 1})),
];

const next = LOGS[0];
const HOME = {
  hifzPagesCount: 34, revPagesCount: 120, accuracy: 96.4, absenceCount: 1, sessionsCompleted: 41, isHafiz: false, isTilawa: false,
  nextRecitation: {logId: next.id, date: next.date, dayName: 'Tuesday', hifz: next.hifzContent, hifzPagesCount: 1, rev: next.revContent, revPagesCount: 3},
};
const HOME_MARYAM = {
  hifzPagesCount: 21, revPagesCount: 64, accuracy: 98.1, absenceCount: 0, sessionsCompleted: 28, isHafiz: false, isTilawa: false,
  nextRecitation: {logId: 'mlog-next', date: '2026-11-10', dayName: 'Tuesday', hifz: 'G‘oshiya', hifzPagesCount: 1, rev: 'Toriq', revPagesCount: 1},
};

/* ------------------------------------------------------------------ group, advisor, subscription */
const GROUP = {
  groupName: HALAQA,
  students: [
    {name: 'Yusuf Saidov', completed: false, isSubscribed: true, subscribedSeasons: 3},
    {name: 'Umar Xolidov', completed: true, isSubscribed: true, subscribedSeasons: 6},
    {name: 'Salmon Aliyev', completed: true, isSubscribed: false},
    {name: 'Zayd Mahmudov', completed: false, isSubscribed: true, subscribedSeasons: 1},
    {name: 'Anas Sulaymonov', completed: true, isSubscribed: false},
    {name: 'Hamza Yusupov', completed: true, isSubscribed: false},
    {name: 'Bilol Umarov', completed: false, isSubscribed: false},
  ],
};
const ADVISOR = {advisorId: 'tch-mohammad', fullName: ADVISOR_NAME, email: 'muhammad.salimov@example.com', phone: '+998900000003'};
const SUB = {enabled: true, isSubscribed: true, seasonName: SEASON, contactPhone: '+998900000004', canViewStatistics: true, preview: null};

/* ------------------------------------------------------------------ journey */
const seasons = [
  {seasonId: 's-2025a', name: SEASON_2025A, startDate: '2025-09-01', endDate: '2026-01-31', isInProgress: false, dataQuality: 'Exact', groupName: HALAQA,
    sessionsTotal: 58, sessionsCompleted: 52, completionRate: 89.7, hifzPages: 18, revPages: 96, totalPages: 114, avgScore: 93.2, attendanceRate: 94.8, hasExpectedDays: true, absentDays: 3, totalMistakes: 41},
  {seasonId: 's-2025b', name: SEASON_2025B, startDate: '2026-02-15', endDate: '2026-06-30', isInProgress: false, dataQuality: 'Exact', groupName: HALAQA,
    sessionsTotal: 60, sessionsCompleted: 56, completionRate: 93.3, hifzPages: 22, revPages: 118, totalPages: 140, avgScore: 95.1, attendanceRate: 96.7, hasExpectedDays: true, absentDays: 2, totalMistakes: 33},
  {seasonId: 's-2026a', name: SEASON, startDate: '2026-09-01', endDate: '2027-01-31', isInProgress: true, dataQuality: 'Exact', groupName: HALAQA,
    sessionsTotal: 30, sessionsCompleted: 28, completionRate: 93.3, hifzPages: 12, revPages: 54, totalPages: 66, avgScore: 96.4, attendanceRate: 96.7, hasExpectedDays: true, absentDays: 1, totalMistakes: 14},
];
const days = [];
for (let d = new Date('2026-09-01T00:00:00Z'); d <= new Date('2026-11-09T00:00:00Z'); d.setUTCDate(d.getUTCDate() + 1)) {
  const wd = d.getUTCDay(); // 0 Sun, 2 Tue, 4 Thu
  if (wd === 0 || wd === 2 || wd === 4) {
    const iso = d.toISOString().slice(0, 10);
    days.push({date: iso, completed: !['2026-09-17', '2026-11-03'].includes(iso), pending: false});
  }
}
const JOURNEY = {
  studentName: 'Yusuf Saidov', isSubscribed: true,
  membership: {subscribedSeasons: 3, firstSubscribedSeasonName: SEASON_2025A, tier: 'silver', nextTierAt: 6},
  summary: {memberSince: '2025-09-01', firstSessionDate: '2025-09-02', seasonsCount: 3, sessionsTotal: 148, sessionsCompleted: 136, completionRate: 91.9,
    hifzPages: 52, revPages: 268, totalPages: 320, avgScore: 94.8, attendanceRate: 96.1, hasExpectedDays: true, totalMistakes: 88, totalReminders: 214,
    perfectSessions: 23, currentStreak: 3, longestStreak: 19, longestStreakEndedOn: '2026-05-20'},
  seasons,
  monthly: [
    ['2025-09', 4, 18, 11, 12], ['2025-10', 4, 22, 13, 13], ['2025-11', 3, 20, 12, 13], ['2025-12', 4, 21, 11, 12], ['2026-01', 3, 15, 5, 8],
    ['2026-02', 3, 16, 7, 7], ['2026-03', 5, 26, 13, 13], ['2026-04', 5, 25, 12, 13], ['2026-05', 5, 28, 13, 14], ['2026-06', 4, 23, 11, 13],
    ['2026-09', 4, 18, 12, 13], ['2026-10', 6, 26, 12, 13], ['2026-11', 2, 10, 4, 4],
  ].map(([month, h, r, c, t]) => ({month, hifzPages: h, revPages: r, sessionsCompleted: c, sessionsTotal: t})),
  calendar: {seasonName: SEASON, startDate: '2026-09-01', endDate: '2027-01-31', days},
  milestones: [
    {key: 'firstSession', value: null, reachedOn: '2025-09-02'},
    {key: 'sessions', value: 100, reachedOn: '2026-05-12'},
    {key: 'pages', value: 300, reachedOn: '2026-10-22'},
    {key: 'streak', value: 15, reachedOn: '2026-05-14'},
    {key: 'perfectScore', value: null, reachedOn: '2025-10-08'},
  ],
  hasApproximateData: false,
};

/* Quran map: surahs 67-114 known (juz 29-30), 78 partial; a few due. */
const SURAH_AYAHS = JSON.parse(fs.readFileSync('D:/Ahmad/Work/Hafiz/HalaqatUI/public/mushaf/chapters.json', 'utf8'));
const ayahCount = (n) => {
  const c = Array.isArray(SURAH_AYAHS) ? SURAH_AYAHS.find((x) => (x.id ?? x.number) === n) : SURAH_AYAHS[n];
  return c?.verses_count ?? c?.ayahs ?? c?.versesCount ?? 20;
};
const DUE = {67: 30, 68: 18, 71: 12};
const surahs = Array.from({length: 114}, (_, i) => {
  const n = i + 1, total = ayahCount(n);
  if (n < 67) return {number: n, totalAyahs: total, knownAyahs: 0, dueAyahs: 0, status: 'none', freshness: null, lastTouchedOn: null, daysSinceOldestTouch: null};
  if (n === 78) return {number: n, totalAyahs: total, knownAyahs: 30, dueAyahs: 0, status: 'partial', freshness: 'fresh', lastTouchedOn: '2026-11-08', daysSinceOldestTouch: 1};
  if (n > 78 && n < 85) return {number: n, totalAyahs: total, knownAyahs: total, dueAyahs: 0, status: 'complete', freshness: 'fresh', lastTouchedOn: '2026-10-25', daysSinceOldestTouch: 15};
  if (n >= 85) return {number: n, totalAyahs: total, knownAyahs: total, dueAyahs: 0, status: 'complete', freshness: n % 7 === 0 ? 'due' : 'fresh', lastTouchedOn: '2026-10-01', daysSinceOldestTouch: n % 7 === 0 ? 40 : 20};
  const due = DUE[n] ?? 0;
  return {number: n, totalAyahs: total, knownAyahs: total, dueAyahs: due, status: 'complete', freshness: due ? (n === 71 ? 'stale' : 'due') : 'fresh', lastTouchedOn: '2026-09-20', daysSinceOldestTouch: due ? 52 : 18};
});
const juz = Array.from({length: 30}, (_, i) => {
  const n = i + 1;
  if (n < 29) return {number: n, totalAyahs: 200, knownAyahs: 0, dueAyahs: 0, status: 'none', freshness: null, lastTouchedOn: null, daysSinceOldestTouch: null};
  return n === 29
    ? {number: n, totalAyahs: 431, knownAyahs: 431, dueAyahs: 60, status: 'complete', freshness: 'due', lastTouchedOn: '2026-11-08', daysSinceOldestTouch: 52}
    : {number: n, totalAyahs: 564, knownAyahs: 535, dueAyahs: 0, status: 'partial', freshness: 'fresh', lastTouchedOn: '2026-11-08', daysSinceOldestTouch: 20};
});
const QMAP = {
  summary: {knownAyahs: 966, totalAyahs: 6236, knownPages: 52, totalPages: 604, surahsComplete: 47, juzComplete: 1, dueSurahs: 3, lastActivityOn: '2026-11-08'},
  surahs, juz,
  dueForRevision: [
    {surah: 71, knownAyahs: 28, dueAyahs: 28, daysSinceOldestTouch: 52, page: 570},
    {surah: 67, knownAyahs: 30, dueAyahs: 30, daysSinceOldestTouch: 45, page: 562},
    {surah: 68, knownAyahs: 52, dueAyahs: 18, daysSinceOldestTouch: 38, page: 564},
  ],
  dueAfterDays: 30, staleAfterDays: 60,
};
const WEAK = {
  hasWordLevelData: true, reminders: 214, minorMistakes: 52, mistakes: 36,
  spots: [
    {surah: 78, ayah: 12, page: 582, reminders: 3, minorMistakes: 1, mistakes: 1, flaggedSessions: 3, recitedSessions: 4, lastSeenOn: '2026-11-08'},
    {surah: 67, ayah: 15, page: 563, reminders: 2, minorMistakes: 1, mistakes: 1, flaggedSessions: 2, recitedSessions: 5, lastSeenOn: '2026-11-08'},
    {surah: 68, ayah: 42, page: 565, reminders: 2, minorMistakes: 0, mistakes: 0, flaggedSessions: 2, recitedSessions: 3, lastSeenOn: '2026-11-05'},
    {surah: 74, ayah: 31, page: 576, reminders: 2, minorMistakes: 1, mistakes: 0, flaggedSessions: 2, recitedSessions: 3, lastSeenOn: '2026-10-22'},
  ],
  surahs: [
    {surah: 67, weightedMarks: 14, flaggedAyahs: 6, knownAyahs: 30},
    {surah: 78, weightedMarks: 11, flaggedAyahs: 5, knownAyahs: 30},
    {surah: 74, weightedMarks: 8, flaggedAyahs: 4, knownAyahs: 56},
    {surah: 68, weightedMarks: 6, flaggedAyahs: 3, knownAyahs: 52},
  ],
  monthly: [['2026-06', 22, 24], ['2026-09', 18, 22], ['2026-10', 14, 32], ['2026-11', 9, 14]].map(([month, w, p]) => ({month, weightedMarks: w, pages: p, marksPerPage: +(w / p).toFixed(2)})),
};
const GOAL = {
  hasGoal: true, kind: 'pages_by_date', targetPages: 20, targetDate: '2027-01-31', startedOn: '2026-10-01', progressPages: 8, remainingPages: 12,
  recentPacePerWeek: 1.6, requiredPacePerWeek: 1.4, projectedFinishDate: '2027-01-23', status: 'onTrack',
  weeks: [['2026-09-28', 1, false], ['2026-10-05', 2, true], ['2026-10-12', 1, false], ['2026-10-19', 2, true], ['2026-10-26', 2, true], ['2026-11-02', 2, true]].map(([weekStart, pages, reached]) => ({weekStart, pages, reached})),
};
const RECAP = {
  seasonId: 's-2025b', name: SEASON_2025B, startDate: '2026-02-15', endDate: '2026-06-30', isInProgress: false, dataQuality: 'Exact',
  studentName: 'Yusuf Saidov', organizationName: TENANT, groupName: HALAQA, sessionsCompleted: 56, sessionsTotal: 60, completionRate: 93.3,
  avgScore: 95.1, attendanceRate: 96.7, hasExpectedDays: true, hifzPages: 22, revPages: 118, totalPages: 140, mistakes: 33, reminders: 81,
  perfectSessions: 11, bestMonth: {month: '2026-05', pages: 33}, longestStreak: 19, longestStreakEndedOn: '2026-05-20', newAyahs: 311, newPages: 22,
  topSurahs: [{surah: 67, ayahs: 30}, {surah: 68, ayahs: 52}, {surah: 69, ayahs: 52}, {surah: 70, ayahs: 44}, {surah: 71, ayahs: 28}],
  vsPrevious: {previousName: SEASON_2025A, pagesDelta: 26, completionDelta: 3.6, scoreDelta: 1.9, attendanceDelta: 1.9},
  seasons: seasons.map((s) => ({seasonId: s.seasonId, name: s.name, isInProgress: s.isInProgress})).reverse(),
};
const NUDGES = [
  {kind: 'session_tomorrow', refKey: '2026-11-10', count: 3, surahs: [], pages: 0, seasonId: 's-2026a', seasonName: SEASON},
  {kind: 'revision_due', refKey: 'rev-1', count: 3, surahs: [71, 67, 68], pages: 0, seasonId: null, seasonName: null},
];

/* ------------------------------------------------------------------ inbox */
// "now" of this world is 2026-11-09 15:30 UTC (= 18:30 Istanbul of the Turkish/Arabic shots; the English capture browser
// shows it in Europe/London, see shoot.mjs)
const ago = (h) => new Date(Date.parse('2026-11-09T14:00:00Z') - h * 3600e3).toISOString();
const INBOX_STUDENT = [
  {id: 'n1', kind: 'recitation_ready', body: 'Seshanba kungi yod topshirishing tayyor: yodlash Naba 31-40, takrorlash Mulk.', senderName: null, isRead: false, createdAt: ago(1)},
  {id: 'n2', kind: 'message', body: 'Mashaolloh, Yusuf, bugun juda yaxshi o‘qiding. Shunday davom et!', senderName: ADVISOR_NAME, isRead: false, createdAt: ago(3)},
  {id: 'n3', kind: 'recitation_tomorrow', body: 'Eslatma: yod topshirishing ertaga, seshanba kuni. Yodlash: Naba 31-40, takrorlash: Mulk.', senderName: null, isRead: true, createdAt: ago(20)},
  {id: 'n4', kind: 'revision_due', body: 'Nuh, Mulk va Qalam suralarini takrorlash vaqti keldi.', senderName: null, isRead: true, createdAt: ago(46)},
  {id: 'n5', kind: 'message', body: 'Eslatma: oylik imtihon kelasi payshanba kuni, inshaolloh.', senderName: 'Nur Qur’on maktabi ma’muriyati', isRead: true, createdAt: ago(70)},
];
const INBOX_PARENT = [
  {id: 'p1', kind: 'parent_result', body: 'O‘g‘lingiz Yusufning yod topshirishi baholandi: yodlash 94, takrorlash 92.', senderName: null, isRead: false, createdAt: ago(1)},
  {id: 'p2', kind: 'message', body: 'Assalomu alaykum! Yusuf bu hafta juda yaxshi o‘qidi, mashaolloh.', senderName: ADVISOR_NAME, isRead: false, createdAt: ago(5)},
  {id: 'p3', kind: 'parent_missed', body: 'Qizingiz Maryam bugun yod topshirmadi.', senderName: null, isRead: true, createdAt: ago(50)},
];

/* ------------------------------------------------------------------ parent */
const CHILDREN = [
  {studentId: STUDENT_ID, firstName: 'Yusuf', lastName: 'Saidov', gender: 'Male', groupName: HALAQA, advisorName: ADVISOR_NAME, isHafiz: false, isSubscribed: true, subscribedSeasons: 3, home: HOME},
  {studentId: DAUGHTER_ID, firstName: 'Maryam', lastName: 'Saidova', gender: 'Female', groupName: 'Nur halqasi', advisorName: 'Ustoz Fotima Aliyeva', isHafiz: false, isSubscribed: true, subscribedSeasons: 2, home: HOME_MARYAM},
];

/* ------------------------------------------------------------------ routes */
const pageOf = (arr, q) => {
  const size = Number(q.get('pageSize') || 10), idx = Number(q.get('pageIndex') || 1);
  const status = q.get('status');
  let items = arr;
  if (status === 'completed') items = arr.filter((x) => x.completed);
  if (status === 'notCompleted' || status === 'incomplete') items = arr.filter((x) => !x.completed);
  const total = items.length;
  const start = (idx - 1) * size;
  return ok(items.slice(start, start + size), {pageIndex: idx, pageSize: size, totalItems: total, totalPages: Math.ceil(total / size), hasPrevious: idx > 1, hasNext: start + size < total});
};

function route(method, p, q) {
  const profile = ROLE === 'Parent' ? parentProfile : studentProfile;
  if (p === '/profile') return ok(profile);
  if (p === '/inbox/unread-count') return ok({count: 2});
  if (p === '/inbox') return ok(ROLE === 'Parent' ? INBOX_PARENT : INBOX_STUDENT, {pageIndex: 1, pageSize: 20, totalItems: 5, totalPages: 1, hasPrevious: false, hasNext: false});
  if (p.startsWith('/inbox/')) return ok(null);
  if (p === '/push/config') return ok({available: true, publicKey: 'BFakeKeyForDemoOnly', devices: 1});
  if (p === '/telegram/status') return ok({hasTelegram: true, isVerified: true});
  if (p === '/countries/list') return ok([]);
  if (p === '/student-ui') return ok(HOME);
  if (p === '/student-ui/logs') return pageOf(LOGS, q);
  if (p.startsWith('/student-ui/logs/')) return ok(LOGS.find((l) => l.id === p.split('/').pop()) ?? LOGS[1]);
  if (p === '/student-ui/mistakes') return ok(MISTAKES);
  if (p === '/student-ui/group') return ok(GROUP);
  if (p === '/student-ui/advisor') return ok(ADVISOR);
  if (p === '/student-ui/subscription') return ok(SUB);
  if (p === '/student-ui/journey') return ok(JOURNEY);
  if (p === '/student-ui/quran-map') return ok(QMAP);
  if (p === '/student-ui/weak-spots') return ok(WEAK);
  if (p === '/student-ui/goal') return ok(GOAL);
  if (p === '/student-ui/recap') return ok(RECAP);
  if (p === '/student-ui/nudges') return ok(NUDGES);
  if (p === '/student-ui/nudge-settings') return ok({enabled: true, telegramLinked: true});
  if (p === '/parent/children') return ok(CHILDREN);
  const m = p.match(/^\/parent\/children\/([^/]+)(\/.*)?$/);
  if (m) {
    const kid = m[1], rest = m[2] || '';
    const isY = kid === STUDENT_ID;
    if (rest === '') return ok(isY ? HOME : HOME_MARYAM);
    if (rest === '/logs') return pageOf(isY ? LOGS : LOGS.map((l) => ({...l, studentId: DAUGHTER_ID, teacherName: 'Ustoz Fotima Aliyeva'})), q);
    if (rest.startsWith('/logs/')) return ok(LOGS.find((l) => l.id === rest.split('/').pop()) ?? LOGS[1]);
    if (rest === '/mistakes') return ok(MISTAKES);
    if (rest === '/advisor') return ok(isY ? ADVISOR : {advisorId: 'tch-fatima', fullName: 'Ustoz Fotima Aliyeva', email: 'fotima.aliyeva@example.com', phone: '+998900000005'});
    if (rest === '/subscription') return ok(SUB);
    if (rest === '/journey') return ok(JOURNEY);
    if (rest === '/quran-map') return ok(QMAP);
    if (rest === '/weak-spots') return ok(WEAK);
    if (rest === '/goal') return ok(GOAL);
    if (rest === '/recap') return ok(RECAP);
  }
  if (p === '/invitations/lookup') return ok({status: 'valid', kind: 'new_account', organization: TENANT, email: 'yusuf@example.com', firstName: 'Yusuf', lastName: 'Saidov', role: 'Student', phone: null, countryCode: 'UZ', needsPassword: true, expiresAt: '2026-11-16T00:00:00Z'});
  if (p === '/notifications/send' || p === '/notifications/send-custom') return ok(null);
  if (p === '/activity/pages') return ok(null); // the app's page-time report (nothing is kept)
  if (p === '/geo/country') return ok({country: 'UZ'}); // public forms start the phone field from the visitor's country
  return null;
}

http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const p = url.pathname.replace(/^\/v1/, '');
  res.setHeader('Access-Control-Allow-Origin', req.headers.origin || ORIGIN);
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, Accept-Language, X-Time-Zone');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
  // role from the fake (unsigned) demo token the screenshot browser puts in localStorage
  try {
    const tok = (req.headers.authorization || '').replace('Bearer ', '');
    const payload = JSON.parse(Buffer.from(tok.split('.')[1], 'base64url').toString());
    ROLE = payload.role || 'Student';
  } catch { ROLE = 'Student'; }
  const out = route(req.method, p, url.searchParams);
  LOG.write(`${new Date().toISOString()} ${req.method} ${p}${url.search} [${req.headers['accept-language'] || '-'}] -> ${out ? 'ok' : 'MISSING'}\n`);
  res.writeHead(200, {'Content-Type': 'application/json; charset=utf-8'});
  res.end(JSON.stringify(out ?? ok(null)));
}).listen(PORT, () => console.log(`uzbek mock api on ${PORT}`));
