// @ts-check
// The menu words in English, every part's under its name (js/core/strings.js menuWords()). English is the complete
// set: another language's file has the same words, and a word it lacks is taken from here.

import { DAYS, MONTHS } from "../core/words.js";
import { INITIALS_MAX, MAX_PROFILES } from "../store/profiles.js";
import { MAX_ADDED } from "../core/library.js";

export default {
  // Backup and restore (js/features/backup.js)
  backup: {
    months: MONTHS.en,
    never: "Not saved yet",
    /** @param {string} d */
    last: function (d) {
      return "Last saved " + d;
    },
    saved: "Backup file saved",
    shared: "Backup file ready",
    remindFirst: "Your settings and routine are kept only on this phone. Save a backup file now and then, in case the phone clears website data.",
    remindOwn:
      "Your routine is now your own, and it is kept only on this phone. Save a backup file so it is not lost if the app is deleted or the phone clears website data.",
    /** @param {string} d */
    remind: function (d) {
      return "Your last backup file was saved on " + d + ". Save a new one?";
    },
    ask: "Restore from this file?",
    /** @param {string} d @param {string} v */
    from: function (d, v) {
      return "Saved on " + d + (v ? " (version " + v + ")" : "") + ".";
    },
    inFile: "People in the file: ",
    added: "New on this phone: ",
    replaced: "Replaced by the file's copy (settings and routine): ",
    removed: "Removed from this phone: ",
    /** @param {string} n */
    then: function (n) {
      return "Reading next: " + n + ".";
    },
    restore: "Restore",
    cancel: "Cancel",
    ok: "OK",
    done: "Restored from the backup file",
    bad: "This file can't be restored",
    unsaved: "The backup could not be saved on this phone. Try again, or keep the backup file.",
    problems: {
      "not-json": "This is not a Nitya Upasana backup file (.nitya).",
      "not-nitya": "This is not a Nitya Upasana backup file (.nitya).",
      newer: "This file was saved by a newer version of the app. Check for updates (Settings → About, tap the version line) and try again.",
      kind: "This .nitya file is not a full backup.",
      checksum: "This file has been changed or damaged since it was saved (its checksum does not match), so nothing was restored.",
      empty: "This backup has no people in it.",
      read: "The file could not be read.",
    },
  },
  // People on this phone: the badge and the profile sheet (js/features/profiles.js)
  profiles: {
    title: "Who is reading?",
    add: "Add a person",
    info: "Each person keeps their own text size, languages, theme and routine on this phone.",
    now: "Reading now",
    edit: "Edit",
    addTitle: "Add a person",
    editTitle: "Edit: ",
    name: "Name",
    initials: "Letters on the badge",
    initialsHint: "Up to " + INITIALS_MAX + ". Left empty, they come from the name.",
    colour: "Colour",
    save: "Save",
    cancel: "Cancel",
    del: "Delete this person",
    /** @param {string} n */
    ask: function (n) {
      return "Delete " + n + "? Their settings and routine will be removed from this phone. A backup file saved earlier still has them.";
    },
    yes: "Delete",
    close: "Close",
    empty: "Please type a name.",
    taken: "Someone on this phone already has this name.",
    full: "There is room for " + MAX_PROFILES + " people.",
    /** @param {string} n */
    switched: function (n) {
      return "Now reading: " + n;
    },
    /** @param {string} n */
    deleted: function (n) {
      return n + " was deleted";
    },
    chip: "Profile: ",
    // the first person on a new phone, until they give their name
    me: "Me",
  },
  // The Library by category and the categories sheet (js/features/library.js)
  library: {
    open: "Edit categories",
    // Book order | A–Z at the top of the list
    order: "Order of the texts",
    bookOrder: "Book order",
    aToZ: "A–Z",
    title: "Categories",
    texts: "Texts",
    textsInfo: "Choose the category each text is listed under.",
    info: "Kept on this phone for everyone who reads here, and saved in backup files. The words of the texts never change.",
    add: "Add a category",
    rename: "Rename",
    addTitle: "Add a category",
    renameTitle: "Rename: ",
    mrName: "Name in Marathi",
    enName: "Name in English",
    hint: "One is enough: it is used for both.",
    save: "Save",
    cancel: "Cancel",
    /** @param {string} n */
    reset: function (n) {
      return "Use the original name: " + n;
    },
    del: "Delete this category",
    builtIn: "Built in: it can be renamed on this phone, not deleted.",
    /** @param {string} n */
    ask: function (n) {
      return "Delete " + n + "? Its texts go back to the categories they came with.";
    },
    yes: "Delete",
    close: "Close",
    empty: "Please type a name.",
    taken: "Another category already has this name.",
    full: "There is room for " + MAX_ADDED + " categories of your own.",
    /** @param {number} n */
    count: function (n) {
      return n === 0 ? "No texts yet (not shown in the Library)" : n === 1 ? "1 text" : n + " texts";
    },
    /** @param {string} t @param {string} c */
    moved: function (t, c) {
      return t + ": now in " + c;
    },
    /** @param {string} t */
    catFor: function (t) {
      return "Category for " + t;
    },
    /** @param {string} n */
    added: function (n) {
      return n + " added";
    },
    /** @param {string} n */
    renamed: function (n) {
      return "Renamed: " + n;
    },
    /** @param {string} n */
    deleted: function (n) {
      return n + " deleted";
    },
  },
  // Home: the date, the sessions and their texts (js/features/today-card.js)
  today: {
    days: DAYS.en,
    months: MONTHS.en,
    sessions: {
      morning: "Morning",
      afternoon: "Afternoon",
      evening: "Evening",
    },
    tabs: "Session",
    unset: "Nothing set",
    /** @param {number} n */
    texts: function (n) {
      return n + (n === 1 ? " text" : " texts");
    },
    none: "Nothing planned",
    /** @param {string} s */
    empty: function (s) {
      return "Nothing is planned for " + s.toLowerCase() + " yet. ";
    },
    add: "Add texts",
    edit: "Edit",
    /** @param {string} s */
    editL: function (s) {
      return "Edit routine: " + s;
    },
    end: "Today",
    ended: "End of the session",
    prev: "Previous day",
    next: "Next day",
    today: "Today",
    tomorrow: "Tomorrow",
    yesterday: "Yesterday",
    /** @param {number} n */
    later: function (n) {
      return "In " + n + " days";
    },
    /** @param {number} n */
    ago: function (n) {
      return n + " days ago";
    },
  },
  // Welcome: once, on a new phone, two steps over Home (js/features/welcome.js); app: the name under नित्य उपासना, in
  // the menu language's letters (not shown with Marathi menus, where the title already is)
  welcome: {
    title: "Welcome to Nitya Upasana",
    app: "Nitya Upasana",
    what: "Your daily chants, aartis and stotras. Each time, it opens on what to chant now.",
    facts: ["Works offline", "Stays on your phone", "No sign-up", "Can follow your chanting"],
    first: "Texts in",
    second: "and English",
    name: "What should we call you?",
    namePh: "Your name",
    nameNote: "Shown on your routine and printouts. It stays on this phone.",
    next: "Next",
    guest: "Continue as Guest",
    back: "Back",
    routine: "Choose a daily routine",
    routineNote: "Pick by the time you have. You can change it any day.",
    own: "You have made your routine your own: it stays as it is.",
    change: "Change it any time",
    editTip: "beside Morning or Evening: add or remove texts",
    badgeTip: "your badge at the top: switch routine or change your name",
    start: "Start",
    /** @param {string} n */
    done: function (n) {
      return "Welcome, " + n;
    },
  },

  // The routine builder and its Add texts picker (js/features/routine-builder.js)
  routine: {
    /** @param {string} n */
    title: function (n) {
      return n + "’s routine";
    },
    /** The first person's, while they are still named "Me" */
    mine: "Your routine",
    sessions: {
      morning: "Morning",
      afternoon: "Afternoon",
      evening: "Evening",
    },
    sessionG: "Session",
    modes: { fixed: "Same every day", weekday: "Different by weekday" },
    modeG: "Which days",
    days: DAYS.en,
    short: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    dayG: "Day",
    /** @param {number} n */
    texts: function (n) {
      return n + (n === 1 ? " text" : " texts");
    },
    /** @param {string} s @param {number | null} d */
    what: function (s, d) {
      return d === null ? s + ", every day" : this.days[d] + " " + s.toLowerCase();
    },
    copy: "Copy to other days…",
    /** @param {string} w */
    copyTo: function (w) {
      return "Copy " + w + "’s list to:";
    },
    copyGo: "Copy",
    cancel: "Cancel",
    /** @param {string[]} d */
    copied: function (d) {
      return d.length ? "Copied to " + d.join(", ") : "No day chosen";
    },
    /** @param {string} t */
    up: function (t) {
      return "Move " + t + " up";
    },
    /** @param {string} t */
    down: function (t) {
      return "Move " + t + " down";
    },
    /** @param {string} t */
    remove: function (t) {
      return "Remove " + t;
    },
    /** @param {string} t @param {number} i @param {number} n */
    moved: function (t, i, n) {
      return t + " moved to " + i + " of " + n;
    },
    /** @param {string} t */
    removed: function (t) {
      return t + " removed";
    },
    /** @param {string} t @param {number} n */
    added: function (t, n) {
      return t + " added, " + n + " of " + n;
    },
    /** @param {string} w */
    empty: function (w) {
      return "No texts for " + w + " yet. Add texts to start.";
    },
    hint: "Alt+↑/↓ moves with a keyboard",
    add: "Add texts",
    /** @param {string} w */
    addTo: function (w) {
      return "Add texts to " + w;
    },
    search: "Search (Marathi or English)",
    none: "Nothing found",
    done: "Done",
    /** @param {number} n */
    found: function (n) {
      return n === 1 ? "1 text found" : n + " texts found";
    },
    /** @param {string} d */
    toFixed: function (d) {
      return d + "’s list is now used every day";
    },
    toWeek: "Each weekday can now have its own list",
    /** @param {string} d */
    fixAsk: function (d) {
      return "Use " + d + "’s list every day? The other days’ own lists will be removed.";
    },
    fixGo: "Use every day",
    // The ready-made routines (content/routines.json), at the top of the builder
    bases: {
      short: "Short",
      daily: "Daily",
      full: "Full",
      extended: "Extended",
    },
    baseG: "Ready-made routine",
    baseInfo: {
      short: "The Atharvashirsha and the everyday aartis in the morning, the aartis in the evening",
      daily: "The Atharvashirsha, Purusha Suktam and Shri Sukta and the day’s aartis in the morning, the day’s aartis in the evening",
      full: "Daily, with each day’s ashtaks and stotras",
      extended: "Full, with the Laghunyasa, Shri Rudra and Durga Suktam and the longer stotras",
    },
    /** @param {number} a @param {number} b */
    perDay: function (a, b) {
      return (a === b ? a : a + "–" + b) + " texts a day";
    },
    /** @param {string} b */
    follow: function (b) {
      return "You follow " + b + ". Texts added to it later come to you too.";
    },
    /** @param {string} b */
    own: function (b) {
      return "Your own routine, made from " + b + ". It stays as you made it.";
    },
    /** @param {string} b */
    goBack: function (b) {
      return "Go back to " + b;
    },
    /** @param {string} b */
    replaceAsk: function (b) {
      return "Use " + b + " in place of your own routine? Your changes will be removed.";
    },
    /** @param {string} b */
    use: function (b) {
      return "Use " + b;
    },
    /** @param {string} b */
    now: function (b) {
      return "Now following " + b;
    },
    /** Settings → Routine: the one followed @param {string} b */
    setting: function (b) {
      return b;
    },
    /** Settings → Routine: their own, and which it came from @param {string} b */
    ownSetting: function (b) {
      return "Your own, from " + b;
    },
  },
  // The print builder's What step: Texts, Today, Routine (js/print/what.js)
  printWhat: {
    what: "What to print",
    search: "Search the Library",
    all: "All texts",
    selectAll: "Select all",
    clear: "Clear",
    none: "No text matches",
    /** @param {number} n */
    texts: function (n) {
      return n + (n === 1 ? " text" : " texts");
    },
    pick: "Pick at least one text",
    tabs: { texts: "Library", routine: "Routine" },
    who: "Routine",
    when: "When",
    /** The day Home shows, when it is today @param {string} d the weekday */
    today: function (d) {
      return "Today · " + d;
    },
    week: "Whole week",
    sessions: "Sessions",
    allS: "All",
    order: "Printed once each, in routine order",
    nothing: "No texts on the days and at the times chosen",
  },
  // The Vedic calendar: the line on Home, the calendar page, This week and 15 days (js/features/vedic-calendar.js)
  calendar: {
    /** A clock time: "7:45 am" @param {number} h 0–23 @param {string} mi the minutes, two digits */
    clock: function (h, mi) {
      return ((h + 11) % 12) + 1 + ":" + mi + (h >= 12 ? " pm" : " am");
    },
    /** A day in a list: "Tue 28 Jul" @param {number} wd the weekday (0 = Sunday) @param {number} d @param {number} m (0 = January) */
    dayLabel: function (wd, d, m) {
      return DAYS.en[wd].slice(0, 3) + " " + d + " " + MONTHS.en[m].slice(0, 3);
    },
    open: " (open the Vedic calendar)",
    sunrise: "Sunrise",
    sunset: "Sunset",
    noRise: "No moonrise this day",
    /** "until 1:21 am", with the weekday when it ends on another day: "until Mon 1:21 am"
     * @param {number} d that weekday (0 = Sunday), or -1 @param {string} time */
    until: function (d, time) {
      return "until " + (d >= 0 ? DAYS.en[d].slice(0, 3) + " " : "") + time;
    },
    amanta: "amanta",
    today: "today",
    loc: "Use my location",
    // Home, where the time zone names no city: the card's place, a tap uses the phone's location
    noLoc: "Use your location to see the Vedic calendar",
    pic: "show the picture full screen",
    prev: "Previous month",
    nextM: "Next month",
    thisMonth: "This month",
    key: ["Shukla paksha", "Krishna paksha", "Purnima", "Amavasya"],
    keyNote: "Tithi at sunrise · + a tithi that begins and ends before the next sunrise (kshaya)",
    vriddhi: "same tithi as the day before (vriddhi)",
    kshaya: "kshaya tithi: ",
    near: "Close to sunrise: a printed calendar may give the neighbouring tithi.",
    /** @param {string} p */
    note: function (p) {
      return "Worked out on this phone for " + p + ". Tap a day to see its details.";
    },
    /** What the day card shows, for screen readers: "Showing 18 October: …"
     * @param {number} d the day of the month @param {number} m the month (0 = January) @param {string} what */
    showing: function (d, m, what) {
      return "Showing " + d + " " + MONTHS.en[m] + ": " + what;
    },
    week: "This week",
    /** Home's Coming up (#upw): the next three from the day shown */
    coming: "Coming up",
    day: "Day",
    month: "Month",
    up: "15 days",
    prevDay: "Previous day",
    nextDay: "Next day",
    prevU: "Previous 15 days",
    nextU: "Next 15 days",
    todayB: "Today",
    view: "Show",
    upTitle: "The next 15 days",
    nextWeek: "Next week",
    uYesterday: "Yesterday",
    /** @param {number} n */
    uAgo: function (n) {
      return n + " days ago";
    },
    uToday: "Today",
    uTomorrow: "Tomorrow",
    /** @param {number} n */
    uIn: function (n) {
      return "in " + n + " days";
    },
    /** @param {number} a @param {number} b */
    uDays: function (a, b) {
      return "Day " + a + (a === b ? "" : "–" + b);
    },
    /** @param {string} d */
    uUntil: function (d) {
      return "until " + d;
    },
    uNone: "Nothing is marked on these days.",
    kinds: {
      fest: "Festivals",
      sk: "Sankashti",
      pradosh: "Pradosh",
      hol: "Holidays",
    },
    /** Settings: the public holidays Home's Coming up shows (P.hol), by the groups of content/holidays.json */
    holHome: "Show holidays from",
    groups: { us: "USA", in: "India", mh: "Maharashtra", ka: "Karnataka" },
  },
  // The top bar (js/features/bars.js)
  bar: {
    /** The title's spoken name: what it does, then the words shown @param {string} t */
    home: function (t) {
      return "Home: " + t;
    },
    find: "Find a text or a line",
  },
  // Listen (js/features/listen.js): the ear in the bottom bar and its panel
  listen: {
    download: "Download",
    notNow: "Not now",
    /** @param {string} mb */
    ask: function (mb) {
      return "Follow hears the chanting and shows where it is. The first time, it downloads " + mb + " MB (Wi-Fi is best). What it hears stays on this phone.";
    },
    downloading: "Downloading Follow…",
    starting: "Starting Follow…",
    listening: "Listening…",
    /** @param {string} t  the text's title, as HTML */
    following: function (t) {
      return "Following " + t;
    },
    stop: "Stop",
    close: "Close",
    noMic: "Follow needs the microphone. Allow it for this site in the phone's settings, then try again.",
    offline: "No internet. Follow downloads once; try again when online.",
    failed: "Follow could not start on this phone.",
    /** @param {string} n  minutes */
    idle: function (n) {
      return "Follow stopped: no chanting heard for " + n + " minutes. Tap Follow to start again.";
    },
    // Settings → About: where Follow runs its model on this device (title, a line under it, a badge)
    // (in the reader's words since 2026-11-15, not GPU and CPU: fast where the phone's graphics chip runs it)
    gpu: "Follow: fast mode",
    gpuNote: "About 3× faster, lighter on battery",
    gpuBadge: "Fast",
    cpu: "Follow: standard mode",
    cpuNote: "Works on every phone, uses more battery",
    cpuBadge: "Standard",
    // About, when fast mode did not work on this phone (js/features/fast-mode-report.js): a title, a line, a button,
    // and what a screen reader hears once the report is copied (where the phone has no share sheet)
    fastFailed: "Fast mode did not work on this phone",
    fastFailedNote: "Standard mode is used instead. Sharing the report helps get fast mode working here.",
    shareReport: "Share report",
    reportCopied: "Report copied",
    // Settings → About → Follow: how Follow went the last few times (js/features/follow-report.js)
    followReportNote: "Stays on this phone. Tap to share.",
    // the row's title is the link that shares: the title seen, Share heard first
    shareLink: '<span class="sr">Share: </span>How Follow went',
    // When Follow can't go on in this page (js/features/listen.js offerRestart): the GPU failed, or the model stopped
    // answering; Restart opens the app again, which then offers Start
    gpuFailed: "Fast mode did not work on this phone. Restart the app to carry on in standard mode.",
    stuck: "Follow stopped answering. Restart the app to start it again.",
    // the microphone on, yet sending no sound even once opened again (js/features/listen.js deaf()); with Restart
    noSound: "The microphone is sending no sound. Tap Restart. If it happens again, close the app fully (swipe it away) and open it again.",
    restart: "Restart",
    again: "Follow is ready to start.",
    start: "Start",
    stalled: "The download stopped coming in. Check the internet and try again; what came in is kept.",
    /** @param {string} mb */
    noSpace: function (mb) {
      return "Not enough space on this phone: Follow needs about " + mb + " MB more. Free some space, then try again.";
    },
    // Settings → About → Follow: the download, a switch, and the memory, a row with Free memory while the model is
    // loaded; each asks first in a pop-up
    // (js/features/follow-model.js)
    dlTitle: "Keep on this phone",
    /** @param {string} mb */
    dlOn: function (mb) {
      return "Downloaded · " + mb + " MB";
    },
    /** @param {string} mb */
    dlOff: function (mb) {
      return "Not downloaded · " + mb + " MB";
    },
    /** @param {string} p  percent */
    dlBusy: function (p) {
      return "Downloading… " + p + "%";
    },
    memTitle: "Using memory now",
    memNote: "In use now. Frees itself after 2 min.",
    memUse: "In use while Follow listens",
    stopFirst: "Stop Follow first to change this.",
    askRemove: "Remove Follow's download?",
    /** @param {string} mb */
    askRemoveText: function (mb) {
      return "This frees " + mb + " MB on this phone. The next time you tap Follow, it asks before downloading it again.";
    },
    remove: "Remove",
    askDownload: "Download Follow now?",
    /** @param {string} mb */
    askDownloadText: function (mb) {
      return mb + " MB, kept on this phone so Follow starts without waiting. Wi-Fi is best.";
    },
    askFree: "Free Follow's memory?",
    askFreeText: "The download stays on this phone. The next time you tap Follow, it takes a few seconds more to start.",
    freeMemory: "Free memory",
    cancel: "Cancel",
    freed: "Follow's memory freed",
    /** @param {string} mb */
    removed: function (mb) {
      return "Download removed · " + mb + " MB freed";
    },
    doneDownload: "Follow downloaded",
    // Settings → About → Follow: the check of this phone, shown once unlocked (five taps on the version), in plain
    // words; its results are shared in English (js/features/follow-check.js)
    checkTitle: "Check Follow on this phone",
    /** @param {string} n  minutes */
    checkNote: function (n) {
      return "Takes about " + n + " minutes.";
    },
    /** @param {string} mb */
    checkNeeds: function (mb) {
      return "This needs a " + mb + " MB download first.";
    },
    checkGo: "Download and check",
    /** @param {string} n  the step @param {string} m  of how many */
    checking: function (n, m) {
      return "Checking… " + n + " of " + m;
    },
    checkKeepOpen: "The app will restart. Please keep it open.",
    checkDone: "Check finished",
    checkThanks: "Thank you! Please share the results.",
    shareResults: "Share results",
    resultsCopied: "Results copied",
    checkShown: "The Follow check is now available below.",
  },
  // The bottom bar's Prev and Next (js/features/bottom-bar.js): the arrow stays, the word may be left out on small phones
  bottomBar: {
    prev: "‹ Prev",
    next: "Next ›",
  },
  // A piece's fold button (js/core/apply.js)
  fold: {
    open: "Show this piece",
    fold: "Fold this piece",
  },
  // The reading sheet (js/features/reading-sheet.js) and Settings → Languages (js/features/languages.js)
  languages: {
    both: "Both",
    second: "+ Second language",
    none: "None",
    // English's two spellings in the language list: English · Simple (Sukhkarta), English · Scholarly (sukhakartā)
    simple: "Simple",
    scholarly: "Scholarly",
    refrain: "↻ Refrain",
    close: "Close",
    reset: "Reset text size",
    /** @param {string} pct */
    size: function (pct) {
      return "Text size " + pct + "%";
    },
  },
  // Dhrupad once or after every verse (js/features/dhrupad-button.js)
  dhrupad: {
    once: "Dhrupad shown once",
    every: "Dhrupad after every verse",
  },
  // Settings (js/features/settings-panel.js)
  settings: {
    /** @param {string} why */
    failed: function (why) {
      return "Could not finish the change (" + why + ")";
    },
  },
  // The full-screen picture (js/features/picture-viewer.js)
  pictureViewer: {
    hint: "Pinch or double-tap to zoom",
  },
  // The Books tab's clouds (js/features/pdfs.js)
  pdfs: {
    saved: "saved on this phone",
    online: "online only",
  },
  // Offline use and Check for updates (js/features/offline.js): Settings → About
  offline: {
    state: {
      idle: "Offline ready",
      save: "Saving for offline…",
      off: "Saved copy in use",
    },
    // the version line in Settings → About: what Check for updates found (under the version), and the round
    // button's name in each state
    update: {
      check: "Check for updates",
      busy: "Looking for a new version…",
      ok: "You have the latest version",
      off: "No internet · tap to try again",
      restart: "Saved. Close the app and open it again",
      failed: "Couldn't save the new version · tap to try again",
    },
    button: {
      check: "Check for updates",
      busy: "Checking…",
      ok: "Check again",
      off: "Try again",
      restart: "How to finish the update",
      failed: "Try again",
    },
    version: "Version",
    how: "How?",
    // How? after an update saved on Safari, iPhone or iPad: how to close the app and open it again, for each device
    finish: {
      title: "Finish the update",
      /** @param {string} v the new version ("1.39.3") */
      saved: function (v) {
        return "Version " + v + " is saved on this device";
      },
      device: "Your device",
      kept: "Your settings stay as they are.",
      ok: "Got it",
      close: "Close",
      iphone: {
        s1: "Swipe up from the bottom of the screen and pause",
        h1: "Your open apps appear side by side.",
        s2: "Swipe this app up and away",
        h2: "Or Safari, if the site is open there. Nothing is lost.",
        s3: "Tap its icon on the Home Screen",
        h3: "It opens with the new version.",
      },
      ipad: {
        s1: "Swipe up from the bottom of the screen and pause",
        h1: "On an iPad with a Home button, press it twice.",
        s2: "Swipe this app up and away",
        h2: "Or Safari, if the site is open there. Nothing is lost.",
        s3: "Tap its icon on the Home Screen",
        h3: "It opens with the new version.",
      },
      mac: {
        s1: "Press ⌘Q to quit",
        h1: "Safari, or this app if you added it to the Dock.",
        s2: "Open it again",
        h2: "From the Dock, or open Safari and this site.",
      },
    },
    usingSaved: "No internet. Using the saved copy.",
    loading: "New version, loading…",
    notSaved: "The new version couldn't be saved. This one stays in use.",
    notSavedWhy: "Update not saved",
    /** @param {string} v the new version ("v1.37.17") */
    reopen: function (v) {
      return "Updated to " + v + ". Close the app and open it again to finish.";
    },
  },
  // Search and Recent (js/features/search.js)
  search: {
    /** @param {string} name */
    remove: function (name) {
      return "Remove: " + name;
    },
    nothing: "Nothing found",
    /** How many lines were found; -1: 40 or more @param {number} n */
    lines: function (n) {
      return (n < 0 ? "40 or more" : n) + (n == 1 ? " result" : " results");
    },
    /** Texts and lines found @param {number} t @param {number} n the lines; -1: 40 or more */
    both: function (t, n) {
      return t + (t == 1 ? " text" : " texts") + " and " + (n < 0 ? "40 or more" : n) + (n == 1 ? " line" : " lines");
    },
    texts: "Texts",
    linesHead: "Lines",
  },
  // The install page (js/features/install-page.js): {more} {share} {menu} {lines} are the browser's buttons, drawn
  // by the script
  install: {
    what: "Daily prayers: Vedic chants, aartis and ashtaks, with the Vedic calendar. Works without internet.",
    install: "Install the app",
    installDesk: "Install on this computer",
    oneTap: "One tap puts it on your home screen like any other app. Free: no app store, no sign-in.",
    orMenu: "Or from the browser's menu",
    add: "Add it to your Home Screen",
    addMac: "Add it to your Dock",
    steps: {
      ios26: [
        'Tap {more} in the address bar at the bottom (or {share} <b lang="en">Share</b>, if you see it)',
        'Tap {share} <b lang="en">Share</b>',
        'Scroll down and tap <b lang="en">Add to Home Screen</b> (or <b lang="en">View More</b> first)',
        'Leave <b lang="en">Open as Web App</b> on, then tap <b lang="en">Add</b>',
      ],
      ios: ["Tap {share} at the bottom of the screen", 'Scroll down and tap <b lang="en">Add to Home Screen</b>', 'Tap <b lang="en">Add</b> at the top right'],
      ipad: ["Tap {share} at the top right", 'Tap <b lang="en">Add to Home Screen</b>', 'Tap <b lang="en">Add</b>'],
      iosBrowser: [
        "Tap {share} at the top right, beside the address",
        'Tap <b lang="en">Add to Home Screen</b> (scroll down if it isn\'t there)',
        'Tap <b lang="en">Add</b>',
      ],
      android: ["Tap {menu} at the top right", 'Tap <b lang="en">Install app</b> or <b lang="en">Add to Home screen</b>', 'Tap <b lang="en">Install</b>'],
      samsung: ["Tap {lines} at the bottom right", 'Tap <b lang="en">Add page to</b>, then <b lang="en">Home screen</b>', 'Tap <b lang="en">Add</b>'],
      androidFirefox: ["Tap {menu} at the top right", 'Tap <b lang="en">Add app to Home screen</b>', 'Tap <b lang="en">Add</b>'],
      desktop: ["Click the install icon at the right of the address bar, or open the browser's menu", 'Click <b lang="en">Install</b>'],
      mac: ['Click <b lang="en">File</b> in the menu bar, or {share} in Safari\'s toolbar', 'Click <b lang="en">Add to Dock…</b>, then <b lang="en">Add</b>'],
    },
    safariFirst: "First, open this page in Safari",
    safariWhy: "This app's own browser can't add apps to your Home Screen. Safari can, in a few taps.",
    safariOld: 'Tap ⋯ or the compass and choose <b lang="en">Open in Safari</b>. Or copy the link and paste it into Safari.',
    openSafari: "Open in Safari",
    chromeFirst: "First, open this page in Chrome",
    chromeWhy: "This app's own browser can't install apps. Chrome can, in one tap.",
    openChrome: "Open in Chrome",
    copy: "Copy link",
    copied: "Link copied: paste it into the browser's address bar",
    firefox: "Firefox can't install apps. Open this page in Chrome, Edge or Safari, or put it on your phone with the code below.",
    phone: "On your phone?",
    phoneHow: "Point its camera at this code: the same page opens with the steps for that phone.",
    done: "It's on your home screen",
    doneHow: "Open it from there: it works without internet.",
    added: "I've added it",
    addedHow: "Now open it from its icon on your Home Screen. You set your name and routine there.",
    later: "Not now, read in the browser",
    close: "Close",
  },
  // Share (js/features/share.js): the message for the group chat
  share: {
    tip: "\nTap the link: it shows how to put the app on your phone in a few taps.",
    /** @param {string} title */
    plain: function (title) {
      return title;
    },
    copied: "Message copied",
  },
  // Print (js/features/print.js): the Print pop-up in the menu language, the printout's own words in its language
  print: {
    langs: {
      mr: "Marathi",
      kn: "Kannada",
      te: "Telugu",
      gu: "Gujarati",
      en: "English",
    },
    portrait: "Portrait",
    landscape: "Landscape",
    both: "Both",
    /** @param {string} l1 @param {string} l2 */
    stacked: function (l1, l2) {
      return "Portrait: " + l1 + " above " + l2;
    },
    side: "Landscape, side by side",
    preview: "Preview of the first page",
    /** @param {string} paper */
    use: function (paper) {
      return "Use " + paper;
    },
    cancel: "Cancel",
    linkCopied: "Link copied: paste it into Safari",
    gone: "The texts chosen are no longer in the Library: choose again.",
    /** The printout's first page, under the name @param {number} m the month (0 = January) @param {number} y */
    cover: function (m, y) {
      return "Nitya Upasana · " + MONTHS.en[m] + " " + y;
    },
    week: "The week at a glance",
    contents: "Contents",
    /** About how many pages @param {number} n */
    about: function (n) {
      return "about " + n + (+n === 1 ? " page" : " pages");
    },
    // the hints under Dhrupad and Page, short enough for one line on a phone; n: about how many pages more than the
    // recommended choice (0: not known)
    onceHint: "Fewest pages: the refrain once, at the top.",
    /** @param {number} n */
    everyHint: function (n) {
      return +n > 0 ? "As sung: about " + n + (+n === 1 ? " page" : " pages") + " more than Once." : "The refrain after every verse, as sung.";
    },
    upHint: "Best for one language: most per page.",
    /** @param {number} n */
    landHint: function (n) {
      return +n > 0 ? "Larger lines: about " + n + (+n === 1 ? " page" : " pages") + " more." : "Larger, wider lines.";
    },
    /** @param {string} l2 the other language */
    sideHint: function (l2) {
      return "Each line beside its " + l2 + ", rows in step.";
    },
    // the cover and the closing page of a printout of more than one text (js/print/write.js)
    /** How many texts @param {number} n */
    texts: function (n) {
      return n + (+n === 1 ? " text" : " texts");
    },
    sources: "Sources",
    /** The day it was printed @param {string} d */
    printed: function (d) {
      return "Printed " + d;
    },
  },
  // The page's own words (index.html: data-w="page.…", filled by fillWords(), js/core/strings.js); {icon} is the
  // icon written in the page, kept where each language puts it
  // Go to (js/features/where.js): the top bar's title in a long text or a session, and its sheet (#goto)
  goto: {
    title: "Go to",
    here: "You are here",
    /** @param {string} where  the text and the places the reading is in */
    open: function (where) {
      return "Go to: " + where;
    },
    /** @param {string} name  a heading or a text of the session */
    more: function (name) {
      return "Show the places in " + name;
    },
    /** @param {string} n  the verse number typed */
    none: function (n) {
      return "No verse " + n + " here";
    },
  },
  page: {
    appAddToHomeScreen: 'App<span class="sr"> (add to Home Screen)</span>',
    share: "Share",
    qrCode: 'QR<span class="sr"> code</span>',
    help: "Help",
    back: "Back",
    chants: "Chants",
    books: "Books",
    recent: "Recent",
    clear: "Clear",
    nothingFound: "Nothing found",
    nothingHint: "Try fewer letters or another spelling. Marathi and English letters both work.",
    reading: "Reading",
    goTo: "Go to",
    verseNumber: "Verse number",
    go: "Go",
    screen: "Screen",
    more: "You",
    preview: "Preview",
    languageAndText: "Language and text",
    mainLanguage: "Main language",
    largeText: "Large text",
    secondLanguage: "Second language",
    smallerUnderEachLine: "Smaller, under each line",
    show: "Show",
    textSize: "Text size",
    textFont: "Text font",
    traditional: "Traditional",
    modern: "Modern",
    bold: "Bold",
    dhrupad: "Dhrupad",
    once: "Once",
    everyVerse: "Every verse",
    layout: "Layout",
    n1Column: "1 column",
    n2Columns: "2 columns",
    menusAndButtons: "Menus and buttons",
    theme: "Theme",
    auto: "Auto",
    light: "Light",
    sepia: "Sepia",
    dark: "Dark",
    highContrast: "High contrast",
    // Settings → Reading: a recording played here or in YouTube (js/features/play.js)
    recordings: "Recordings",
    playInApp: "Play in the app",
    playInAppHint: "A recording plays here, above the text. Off: no recordings are shown",
    keepScreenOn: "Keep screen on",
    afterLastTouch: "Minutes after the last touch",
    chantingPace: "Chanting pace",
    paceHint: "How long texts and sessions take",
    paceAuto: "Auto",
    paceQuick: "Quick",
    paceSteady: "Steady",
    paceSlow: "Slow",
    paceForget: "Forget what was learned",
    off: "Off",
    profile: "Profile",
    backup: "Backup",
    thisBrowserCanTSave: "This browser can't save here. Use Save a backup file before closing.",
    whoIsReading: "Who is reading",
    routine: "Routine",
    theTextsForEachSession: "The texts for each session, in order",
    saveABackupFile: "Save a backup file",
    restoreFromAFile: "Restore from a file",
    aNityaFileSavedBefore: "A .nitya file saved before",
    about: "About",
    contact: "Contact",
    termsOfUse: "Terms of use",
    thisApp: "This app",
    helpAndHowToUse: "Help and how to use",
    addToHomeScreen: "Add to Home Screen",
    nityaUpasana: "Nitya Upasana",
    notNow: "Not now",
    scanWithTheCameraTo: "Scan with the camera to open",
    close: "Close",
    whatToPrint: "‹ What to print",
    printPdf: "Print / PDF",
    whatToPrint2: "What to print",
    howToPrint: "How to print",
    language: "Language",
    dhrupad2: 'Dhrupad (<span lang="mr">धृ</span>)',
    once2: "Once",
    page: "Page",
    printFont: "Print font",
    everyTextStartsOnA: 'Long texts start on a new page; short ones follow on. Paper: <b class="prpaper">Letter</b>',
    coverAndClosingPage: "Cover and closing page",
    forLandscapePickItIn: "For Landscape, pick it in Safari's dialog too.",
    pickA4PaperInSafari: 'Pick <span class="przp">A4</span> paper in Safari\'s dialog too.',
    chromePrintsItBest: "Chrome prints it best, with page numbers.",
    safariPrintsSmaller: "Safari prints a little smaller and without page numbers.",
    recommended: "Recommended",
    readyPrintNow: "Ready: Print now",
    openInSafari: "Open in Safari",
    copyLink: "Copy link",
    printingDoesNotOpenFrom:
      "Printing does not open from the Home Screen app on iPhone. Tap <b>Open in Safari</b>: your choices go with it and the printout is made ready there. If Safari does not open, copy the link and paste it into Safari.",
    thisBrowserDidNotOpen:
      "This browser did not open the print dialog. Tap the browser's <b>Share</b> button and choose <b>Print</b>. If this page opened inside another app, tap <b>Open in Safari</b>: your choices go with it.",
    nextHowToPrint: "Next: how to print ›",
    print: "Print",
    home: "Home",
    listen: "Follow",
    library: "Library",
    vedicCalendar: "Vedic calendar",
    smaller: " smaller",
    larger: " larger",
    allSettings: "All settings",
    settings: "Settings",
    fontThemeLayout: "Font, theme, layout",
    defaultSize: "↺ Default size",
  },
  // Dates in the menu language: the names, and the dates the Vedic calendar writes (js/features/vedic-calendar.js)
  dates: {
    days: DAYS.en,
    daysShort: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    months: MONTHS.en,
    monthsShort: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    /** "Tuesday, 28 July" @param {number} wd the weekday (0 = Sunday) @param {number} d @param {number} m the month (0 = January) */
    day: function (wd, d, m) {
      return DAYS.en[wd] + ", " + d + " " + MONTHS.en[m];
    },
    /** "Tuesday, 28 July 2026" @param {number} wd @param {number} d @param {number} m @param {number} y */
    dayYear: function (wd, d, m, y) {
      return DAYS.en[wd] + ", " + d + " " + MONTHS.en[m] + " " + y;
    },
    /** "July 2026" @param {number} m @param {number} y */
    monthYear: function (m, y) {
      return MONTHS.en[m] + " " + y;
    },
    /** A lunar month starting within the month: " from 5 Oct" @param {number} d @param {number} m */
    from: function (d, m) {
      return " from " + d + " " + MONTHS.en[m].slice(0, 3);
    },
    /** What a screen reader hears before a day of the month: " July, Tuesday, " @param {number} m @param {number} wd */
    before: function (m, wd) {
      return " " + MONTHS.en[m] + ", " + DAYS.en[wd] + ", ";
    },
  },
  // The launch animation (js/features/launch.js): the first opening of the day
  launch: {
    skip: "Tap to skip",
    // played again from the top bar's picture: the line under it, ✕, and its picture as a button
    again: "Tap the picture to see it full screen",
    close: "Close",
    picture: "Show the picture full screen",
  },
  // The language's own name, in its own letters: Settings → Menus and buttons (js/features/settings-panel.js)
  language: {
    name: "English",
  },
  // The Sankashti line on Home, its place and its dates (js/features/sankashti.js); the Share message's date and time
  sankashti: {
    name: "Sankashti Chaturthi",
    angName: "Sankashti Chaturthi (Angaraki)",
    /** @param {string} name */
    today: function (name) {
      return name + " today";
    },
    /** @param {string} time */
    moonrise: function (time) {
      return "Moonrise <b>" + time + "</b>";
    },
    /** "Tue, Oct 28" (with the year when not this year: "Tue, Oct 28, 2027")
     * @param {number} wd the weekday (0 = Sunday) @param {number} d @param {number} m (0 = January) @param {number} y or 0 */
    day: function (wd, d, m, y) {
      return DAYS.en[wd].slice(0, 3) + ", " + MONTHS.en[m].slice(0, 3) + " " + d + (y ? ", " + y : "");
    },
    /** A moonrise: "8:47 pm" @param {number} h 0–23 @param {string} mi two digits */
    time: function (h, mi) {
      return ((h + 11) % 12) + 1 + ":" + mi + (h >= 12 ? " pm" : " am");
    },
    late: " (after midnight)",
    yourPlace: "Your location",
    /** @param {string} place */
    near: function (place) {
      return "near " + place;
    },
    /** @param {string} place */
    place: function (place) {
      return "Place: " + place;
    },
    noGeo: "Location is not available in this browser",
    noPlace: "Could not get your location",
  },
  // How long a text or a session takes to chant (js/features/routine-time.js, js/core/timing.js)
  time: {
    /** @param {number} n */
    min: function (n) {
      return n + " min";
    },
    /** @param {number} n */
    about: function (n) {
      return "about " + n + " min";
    },
    /** @param {number} a @param {number} b */
    range: function (a, b) {
      return a + "–" + b + " min";
    },
    /** the same, in words for screen readers @param {number} n */
    aboutL: function (n) {
      return "about " + n + (n === 1 ? " minute" : " minutes");
    },
    /** @param {number} a @param {number} b */
    rangeL: function (a, b) {
      return a + " to " + b + " minutes";
    },
    /** @param {string} s  a time, as above */
    left: function (s) {
      return s + " left";
    },
    /** a day's time, all its sessions @param {string} s */
    total: function (s) {
      return "in all " + s;
    },
    /** @param {string} s  the minutes heard */
    learned: function (s) {
      return "Your own pace, learned from Follow (" + s + " heard).";
    },
    /** @param {string} s */
    learning: function (s) {
      return "Shown as a range until Follow has heard you chant a little longer (" + s + " so far), or pick a pace.";
    },
    range0: "Shown as a range until Follow has heard you chant for a few minutes, or pick a pace.",
    chosen: "Times follow the pace picked here.",
    forgot: "Forgotten. Times show as a range again.",
    week: "Each day's time, all sessions",
    /** a routine's time a day @param {string} s */
    aDay: function (s) {
      return s + " a day";
    },
  },
  // Wikipedia, named for screen readers in this language, by the Wikipedia's language: a link's spoken name says which
  // one it opens (js/core/wiki.js wikiLabel)
  wiki: {
    mr: "Marathi Wikipedia",
    hi: "Hindi Wikipedia",
    en: "Wikipedia",
    kn: "Kannada Wikipedia",
    te: "Telugu Wikipedia",
    gu: "Gujarati Wikipedia",
    tab: "opens in a new tab",
  },
  // The words the site adds to a text, in its languages (js/text/content.js, js/render.js): the dhrupad's label and
  // marker, Previous / Next under it, its language, and its credit's words. A text shown in Kannada, Telugu or Gujarati
  // letters takes that language's own words here, never Marathi's written in its letters (js/render.js SCR.el)
  text: {
    // the dhrupad's label: its word, and how it is sung (js/render.js refrainLabel())
    refrainWord: "Refrain",
    refrainHow: "(sung after every verse)",
    // the switch between a text's versions (the Hanuman Chalisa: Tulsidas | Popular)
    version: "Version",
    // who sings, in a text marked with it: the switch under the heading (solo or group), the part this person sings,
    // and each turn's label (js/features/who-sings.js)
    who: {
      sing: "Singing",
      solo: "Solo",
      group: "Group",
      part: "My part",
      lead: "Lead",
      chorus: "Chorus",
      together: "Together",
    },
    refrainNote: "Refrain",
    prev: "Previous",
    next: "Next",
    by: "By",
    // a name in a sentence, at {name}, so each language puts it where it goes
    attributed: "Attributed to {name}",
    also: "(also credited to {name})",
    compiledBy: "A compilation:",
    traditional: "Traditional",
    // the card at the top of a text with a recording: "Listen: Jagjit Singh" (js/text/content.js listenCards())
    listen: "Listen",
    lang: { sa: "Sanskrit", mr: "Marathi", hi: "Hindi" },
  },
  // Play mode (js/features/play.js): a recording played here from a text's Listen card, on through a session
  play: {
    bar: "Player",
    // one recording: what it does, with no count
    playingOne: "Playing",
    pausedOne: "Paused",
    /** @param {string} i @param {string} n */
    playing: function (i, n) {
      return "Playing " + i + " of " + n;
    },
    /** @param {string} i @param {string} n */
    paused: function (i, n) {
      return "Paused · " + i + " of " + n;
    },
    /** @param {string} name */
    next: function (name) {
      return "next: " + name;
    },
    last: "the last one",
    prev: "Previous",
    pause: "Pause",
    resume: "Play",
    nextButton: "Next",
    stop: "Stop",
    /** the Listen card's play button @param {string} who */
    here: function (who) {
      return "Play here: " + who;
    },
    stopped: "Stopped · tap ▶ to carry on",
    /** @param {string} names */
    skipped: function (names) {
      return "Skipped, no recording: " + names;
    },
    /** @param {string} name */
    cant: function (name) {
      return "Can’t play " + name + " now: going on to the next";
    },
    /** a text played alone, no next to go on to @param {string} name */
    cantOne: function (name) {
      return "Can’t play " + name + " here now";
    },
    locked: "Paused when the phone was locked · tap ▶ to carry on",
    tap: "Tap ▶ to start",
    /** @param {string} n */
    done: function (n) {
      return "All " + n + " recordings played";
    },
    noYouTube: "YouTube did not load: is the internet on?",
  },
};
