// @ts-check
// The menu words in Kannada (ಕನ್ನಡ), every part's under its name, as in js/strings/en.js (js/core/strings.js).
// Digits stay as they are (1, 2, 3): Kannada menus on phones write them so.

import { DAYS, MONTHS } from "../core/words.js";
import { INITIALS_MAX, MAX_PROFILES } from "../store/profiles.js";
import { MAX_ADDED } from "../core/library.js";

/** "ಬೆಳಿಗ್ಗೆ 7:45": the part of the day, then the time @param {number} h 0–23 @param {string} mi */
function clock(h, mi) {
  var part = h < 4 ? "ರಾತ್ರಿ" : h < 6 ? "ಮುಂಜಾನೆ" : h < 12 ? "ಬೆಳಿಗ್ಗೆ" : h < 16 ? "ಮಧ್ಯಾಹ್ನ" : h < 20 ? "ಸಂಜೆ" : "ರಾತ್ರಿ";
  return part + " " + (((h + 11) % 12) + 1) + ":" + mi;
}

/** "1 ಪಠ್ಯ", "3 ಪಠ್ಯಗಳು" @param {number} n */
function texts(n) {
  return n + (n === 1 ? " ಪಠ್ಯ" : " ಪಠ್ಯಗಳು");
}

export default {
  // Backup and restore (js/features/backup.js)
  backup: {
    months: MONTHS.kn,
    never: "ಇನ್ನೂ ಉಳಿಸಿಲ್ಲ",
    /** @param {string} d */
    last: function (d) {
      return "ಕೊನೆಯದಾಗಿ ಉಳಿಸಿದ್ದು " + d;
    },
    saved: "ಬ್ಯಾಕಪ್ ಫೈಲ್ ಉಳಿಸಲಾಗಿದೆ",
    shared: "ಬ್ಯಾಕಪ್ ಫೈಲ್ ಸಿದ್ಧವಾಗಿದೆ",
    remindFirst: "ನಿಮ್ಮ ಸೆಟ್ಟಿಂಗ್‌ಗಳು ಮತ್ತು ದಿನಚರಿ ಈ ಫೋನಿನಲ್ಲಿ ಮಾತ್ರ ಇವೆ. ಫೋನ್ ವೆಬ್‌ಸೈಟ್ ಡೇಟಾವನ್ನು ಅಳಿಸಿದರೂ ಉಳಿಯಲು, ಆಗಾಗ ಬ್ಯಾಕಪ್ ಫೈಲ್ ಉಳಿಸಿ.",
    remindOwn:
      "ನಿಮ್ಮ ದಿನಚರಿ ಈಗ ನಿಮ್ಮದೇ, ಮತ್ತು ಅದು ಈ ಫೋನಿನಲ್ಲಿ ಮಾತ್ರ ಇದೆ. ಆ್ಯಪ್ ಅಳಿಸಿದರೂ ಅಥವಾ ಫೋನ್ ವೆಬ್‌ಸೈಟ್ ಡೇಟಾವನ್ನು ಅಳಿಸಿದರೂ ಕಳೆದುಹೋಗದಂತೆ ಬ್ಯಾಕಪ್ ಫೈಲ್ ಉಳಿಸಿ.",
    /** @param {string} d */
    remind: function (d) {
      return "ನಿಮ್ಮ ಕೊನೆಯ ಬ್ಯಾಕಪ್ ಫೈಲ್ ಅನ್ನು " + d + " ರಂದು ಉಳಿಸಲಾಗಿತ್ತು. ಹೊಸದನ್ನು ಉಳಿಸುವಿರಾ?";
    },
    ask: "ಈ ಫೈಲ್‌ನಿಂದ ಮರುಸ್ಥಾಪಿಸುವುದೇ?",
    /** @param {string} d @param {string} v */
    from: function (d, v) {
      return d + " ರಂದು ಉಳಿಸಲಾಗಿದೆ" + (v ? " (ಆವೃತ್ತಿ " + v + ")" : "") + ".";
    },
    inFile: "ಫೈಲ್‌ನಲ್ಲಿರುವವರು: ",
    added: "ಈ ಫೋನಿನಲ್ಲಿ ಹೊಸಬರು: ",
    replaced: "ಫೈಲ್‌ನ ಪ್ರತಿಯಿಂದ ಬದಲಾಯಿಸಲಾಗಿದೆ (ಸೆಟ್ಟಿಂಗ್‌ಗಳು ಮತ್ತು ದಿನಚರಿ): ",
    removed: "ಈ ಫೋನಿನಿಂದ ತೆಗೆದುಹಾಕಲಾಗಿದೆ: ",
    /** @param {string} n */
    then: function (n) {
      return "ಮುಂದೆ ಓದುವವರು: " + n + ".";
    },
    restore: "ಮರುಸ್ಥಾಪಿಸಿ",
    cancel: "ರದ್ದುಮಾಡಿ",
    ok: "ಸರಿ",
    done: "ಬ್ಯಾಕಪ್ ಫೈಲ್‌ನಿಂದ ಮರುಸ್ಥಾಪಿಸಲಾಗಿದೆ",
    bad: "ಈ ಫೈಲ್‌ನಿಂದ ಮರುಸ್ಥಾಪಿಸಲು ಆಗುವುದಿಲ್ಲ",
    unsaved: "ಬ್ಯಾಕಪ್ ಅನ್ನು ಈ ಫೋನಿನಲ್ಲಿ ಉಳಿಸಲು ಆಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ, ಅಥವಾ ಬ್ಯಾಕಪ್ ಫೈಲ್ ಅನ್ನು ಇಟ್ಟುಕೊಳ್ಳಿ.",
    problems: {
      "not-json": "ಇದು ನಿತ್ಯ ಉಪಾಸನಾ ಬ್ಯಾಕಪ್ ಫೈಲ್ (.nitya) ಅಲ್ಲ.",
      "not-nitya": "ಇದು ನಿತ್ಯ ಉಪಾಸನಾ ಬ್ಯಾಕಪ್ ಫೈಲ್ (.nitya) ಅಲ್ಲ.",
      newer: "ಈ ಫೈಲ್ ಅನ್ನು ಆ್ಯಪ್‌ನ ಹೊಸ ಆವೃತ್ತಿ ಉಳಿಸಿದೆ. ಅಪ್‌ಡೇಟ್‌ಗಳಿಗಾಗಿ ಪರಿಶೀಲಿಸಿ (ಸೆಟ್ಟಿಂಗ್‌ಗಳು → ಕುರಿತು, ಆವೃತ್ತಿಯ ಸಾಲನ್ನು ಒತ್ತಿ) ಮತ್ತು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      kind: "ಈ .nitya ಫೈಲ್ ಪೂರ್ಣ ಬ್ಯಾಕಪ್ ಅಲ್ಲ.",
      checksum: "ಉಳಿಸಿದ ನಂತರ ಈ ಫೈಲ್ ಬದಲಾಗಿದೆ ಅಥವಾ ಹಾಳಾಗಿದೆ (ಅದರ ಚೆಕ್‌ಸಮ್ ಹೊಂದುವುದಿಲ್ಲ), ಆದ್ದರಿಂದ ಏನನ್ನೂ ಮರುಸ್ಥಾಪಿಸಿಲ್ಲ.",
      empty: "ಈ ಬ್ಯಾಕಪ್‌ನಲ್ಲಿ ಯಾರೂ ಇಲ್ಲ.",
      read: "ಫೈಲ್ ಅನ್ನು ಓದಲು ಆಗಲಿಲ್ಲ.",
    },
  },
  // People on this phone: the badge and the profile sheet (js/features/profiles.js)
  profiles: {
    title: "ಯಾರು ಓದುತ್ತಿದ್ದಾರೆ?",
    add: "ವ್ಯಕ್ತಿಯನ್ನು ಸೇರಿಸಿ",
    info: "ಪ್ರತಿಯೊಬ್ಬರೂ ತಮ್ಮದೇ ಅಕ್ಷರದ ಗಾತ್ರ, ಭಾಷೆಗಳು, ಥೀಮ್ ಮತ್ತು ದಿನಚರಿಯನ್ನು ಈ ಫೋನಿನಲ್ಲಿ ಇಟ್ಟುಕೊಳ್ಳುತ್ತಾರೆ.",
    now: "ಈಗ ಓದುತ್ತಿರುವವರು",
    edit: "ಬದಲಿಸಿ",
    addTitle: "ವ್ಯಕ್ತಿಯನ್ನು ಸೇರಿಸಿ",
    editTitle: "ಬದಲಿಸಿ: ",
    name: "ಹೆಸರು",
    initials: "ಬ್ಯಾಡ್ಜ್ ಮೇಲಿನ ಅಕ್ಷರಗಳು",
    initialsHint: INITIALS_MAX + " ಅಕ್ಷರಗಳವರೆಗೆ. ಖಾಲಿ ಬಿಟ್ಟರೆ ಹೆಸರಿನಿಂದ ತೆಗೆದುಕೊಳ್ಳಲಾಗುತ್ತದೆ.",
    colour: "ಬಣ್ಣ",
    save: "ಉಳಿಸಿ",
    cancel: "ರದ್ದುಮಾಡಿ",
    del: "ಈ ವ್ಯಕ್ತಿಯನ್ನು ಅಳಿಸಿ",
    /** @param {string} n */
    ask: function (n) {
      return n + " ಅವರನ್ನು ಅಳಿಸುವುದೇ? ಅವರ ಸೆಟ್ಟಿಂಗ್‌ಗಳು ಮತ್ತು ದಿನಚರಿ ಈ ಫೋನಿನಿಂದ ತೆಗೆದುಹಾಕಲ್ಪಡುತ್ತವೆ. ಹಿಂದೆ ಉಳಿಸಿದ ಬ್ಯಾಕಪ್ ಫೈಲ್‌ನಲ್ಲಿ ಅವು ಇನ್ನೂ ಇರುತ್ತವೆ.";
    },
    yes: "ಅಳಿಸಿ",
    close: "ಮುಚ್ಚಿ",
    empty: "ದಯವಿಟ್ಟು ಹೆಸರನ್ನು ಬರೆಯಿರಿ.",
    taken: "ಈ ಫೋನಿನಲ್ಲಿ ಈಗಾಗಲೇ ಈ ಹೆಸರಿನವರು ಇದ್ದಾರೆ.",
    full: MAX_PROFILES + " ಜನರಿಗೆ ಮಾತ್ರ ಸ್ಥಳವಿದೆ.",
    /** @param {string} n */
    switched: function (n) {
      return "ಈಗ ಓದುತ್ತಿರುವವರು: " + n;
    },
    /** @param {string} n */
    deleted: function (n) {
      return n + " ಅವರನ್ನು ಅಳಿಸಲಾಗಿದೆ";
    },
    chip: "ಪ್ರೊಫೈಲ್: ",
    me: "ನಾನು",
  },
  // The Library by category and the categories sheet (js/features/library.js)
  library: {
    open: "ವಿಭಾಗಗಳನ್ನು ಬದಲಿಸಿ",
    // Book order | A–Z at the top of the list
    order: "ಪಠ್ಯಗಳ ಕ್ರಮ",
    bookOrder: "ಮೂಲ ಕ್ರಮ",
    aToZ: "ಅಕಾರಾದಿ",
    title: "ವಿಭಾಗಗಳು",
    texts: "ಪಠ್ಯಗಳು",
    textsInfo: "ಪ್ರತಿ ಪಠ್ಯವು ಯಾವ ವಿಭಾಗದಲ್ಲಿ ಇರಬೇಕು ಎಂದು ಆರಿಸಿ.",
    info: "ಇಲ್ಲಿ ಓದುವ ಎಲ್ಲರಿಗಾಗಿ ಈ ಫೋನಿನಲ್ಲಿ ಇಡಲಾಗುತ್ತದೆ, ಮತ್ತು ಬ್ಯಾಕಪ್ ಫೈಲ್‌ಗಳಲ್ಲಿ ಉಳಿಸಲಾಗುತ್ತದೆ. ಪಠ್ಯಗಳ ಪದಗಳು ಎಂದಿಗೂ ಬದಲಾಗುವುದಿಲ್ಲ.",
    add: "ವಿಭಾಗವನ್ನು ಸೇರಿಸಿ",
    rename: "ಹೆಸರು ಬದಲಿಸಿ",
    addTitle: "ವಿಭಾಗವನ್ನು ಸೇರಿಸಿ",
    renameTitle: "ಹೆಸರು ಬದಲಿಸಿ: ",
    mrName: "ಮರಾಠಿಯಲ್ಲಿ ಹೆಸರು",
    enName: "ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಹೆಸರು",
    hint: "ಒಂದು ಸಾಕು: ಅದನ್ನೇ ಎರಡಕ್ಕೂ ಬಳಸಲಾಗುತ್ತದೆ.",
    save: "ಉಳಿಸಿ",
    cancel: "ರದ್ದುಮಾಡಿ",
    /** @param {string} n */
    reset: function (n) {
      return "ಮೂಲ ಹೆಸರನ್ನು ಬಳಸಿ: " + n;
    },
    del: "ಈ ವಿಭಾಗವನ್ನು ಅಳಿಸಿ",
    builtIn: "ಅಂತರ್ಗತ: ಈ ಫೋನಿನಲ್ಲಿ ಹೆಸರು ಬದಲಿಸಬಹುದು, ಅಳಿಸಲಾಗದು.",
    /** @param {string} n */
    ask: function (n) {
      return n + " ಅಳಿಸುವುದೇ? ಅದರ ಪಠ್ಯಗಳು ಮೊದಲು ಇದ್ದ ವಿಭಾಗಗಳಿಗೆ ಮರಳುತ್ತವೆ.";
    },
    yes: "ಅಳಿಸಿ",
    close: "ಮುಚ್ಚಿ",
    empty: "ದಯವಿಟ್ಟು ಹೆಸರನ್ನು ಬರೆಯಿರಿ.",
    taken: "ಇನ್ನೊಂದು ವಿಭಾಗಕ್ಕೆ ಈಗಾಗಲೇ ಈ ಹೆಸರಿದೆ.",
    full: "ನಿಮ್ಮದೇ ಆದ " + MAX_ADDED + " ವಿಭಾಗಗಳಿಗೆ ಸ್ಥಳವಿದೆ.",
    /** @param {number} n */
    count: function (n) {
      return n === 0 ? "ಇನ್ನೂ ಪಠ್ಯಗಳಿಲ್ಲ (ಸಂಗ್ರಹದಲ್ಲಿ ತೋರಿಸುವುದಿಲ್ಲ)" : texts(n);
    },
    /** @param {string} t @param {string} c */
    moved: function (t, c) {
      return t + ": ಈಗ " + c + " ವಿಭಾಗದಲ್ಲಿ";
    },
    /** @param {string} t */
    catFor: function (t) {
      return t + ": ವಿಭಾಗ";
    },
    /** @param {string} n */
    added: function (n) {
      return n + " ಸೇರಿಸಲಾಗಿದೆ";
    },
    /** @param {string} n */
    renamed: function (n) {
      return "ಹೆಸರು ಬದಲಾಗಿದೆ: " + n;
    },
    /** @param {string} n */
    deleted: function (n) {
      return n + " ಅಳಿಸಲಾಗಿದೆ";
    },
  },
  // Home: the date, the sessions and their texts (js/features/today-card.js)
  today: {
    days: DAYS.kn,
    months: MONTHS.kn,
    sessions: { morning: "ಬೆಳಿಗ್ಗೆ", afternoon: "ಮಧ್ಯಾಹ್ನ", evening: "ಸಂಜೆ" },
    tabs: "ಸಮಯ",
    unset: "ಏನೂ ನಿಗದಿಯಾಗಿಲ್ಲ",
    texts: texts,
    none: "ಏನೂ ಯೋಜಿಸಿಲ್ಲ",
    /** @param {string} s */
    empty: function (s) {
      return s + " ಸಮಯಕ್ಕೆ ಇನ್ನೂ ಏನೂ ಯೋಜಿಸಿಲ್ಲ. ";
    },
    add: "ಪಠ್ಯಗಳನ್ನು ಸೇರಿಸಿ",
    edit: "ಬದಲಿಸಿ",
    /** @param {string} s */
    editL: function (s) {
      return "ದಿನಚರಿ ಬದಲಿಸಿ: " + s;
    },
    end: "ಇಂದು",
    ended: "ಈ ಸಮಯ ಮುಗಿಯಿತು",
    prev: "ಹಿಂದಿನ ದಿನ",
    next: "ಮುಂದಿನ ದಿನ",
    today: "ಇಂದು",
    tomorrow: "ನಾಳೆ",
    yesterday: "ನಿನ್ನೆ",
    /** @param {number} n */
    later: function (n) {
      return n + " ದಿನಗಳಲ್ಲಿ";
    },
    /** @param {number} n */
    ago: function (n) {
      return n + " ದಿನಗಳ ಹಿಂದೆ";
    },
  },
  welcome: {
    title: "ನಿತ್ಯ ಉಪಾಸನಾಗೆ ಸ್ವಾಗತ",
    app: "ನಿತ್ಯ ಉಪಾಸನಾ",
    what: "ದಿನನಿತ್ಯದ ಸ್ತೋತ್ರಗಳು, ಆರತಿಗಳು ಮತ್ತು ಮಂತ್ರಗಳು. ತೆರೆದ ಕೂಡಲೇ ಈಗ ಏನು ಪಠಿಸಬೇಕೆಂದು ತೋರಿಸುತ್ತದೆ.",
    facts: ["ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆಯೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ", "ಮಾಹಿತಿ ನಿಮ್ಮ ಫೋನಿನಲ್ಲೇ ಇರುತ್ತದೆ", "ಖಾತೆ ತೆರೆಯುವ ಅಗತ್ಯವಿಲ್ಲ", "ನಿಮ್ಮ ಪಠಣದ ಜೊತೆ ಸಾಲನ್ನು ತೋರಿಸುತ್ತದೆ"],
    first: "ಪಠ್ಯ",
    second: "ಮತ್ತು ಇಂಗ್ಲಿಷ್",
    name: "ನಿಮ್ಮ ಹೆಸರೇನು?",
    namePh: "ನಿಮ್ಮ ಹೆಸರು",
    nameNote: "ನಿಮ್ಮ ದಿನಚರಿ ಮತ್ತು ಮುದ್ರಿತ ಪ್ರತಿಯಲ್ಲಿ ಕಾಣುತ್ತದೆ. ಇದು ಈ ಫೋನಿನಲ್ಲೇ ಇರುತ್ತದೆ.",
    next: "ಮುಂದೆ",
    guest: "ಅತಿಥಿಯಾಗಿ ಮುಂದುವರಿಯಿರಿ",
    back: "ಹಿಂದೆ",
    routine: "ದಿನನಿತ್ಯದ ದಿನಚರಿ ಆರಿಸಿ",
    routineNote: "ನಿಮ್ಮಲ್ಲಿರುವ ಸಮಯಕ್ಕೆ ತಕ್ಕಂತೆ ಆರಿಸಿ. ಯಾವಾಗ ಬೇಕಾದರೂ ಬದಲಿಸಬಹುದು.",
    own: "ನೀವು ನಿಮ್ಮ ದಿನಚರಿಯನ್ನು ನೀವೇ ರಚಿಸಿದ್ದೀರಿ: ಅದು ಹಾಗೆಯೇ ಇರುತ್ತದೆ.",
    change: "ಯಾವಾಗ ಬೇಕಾದರೂ ಬದಲಿಸಿ",
    editTip: "ಬೆಳಿಗ್ಗೆ ಅಥವಾ ಸಂಜೆಯ ಪಕ್ಕದಲ್ಲಿ: ಪಠ್ಯಗಳನ್ನು ಸೇರಿಸಿ ಅಥವಾ ತೆಗೆಯಿರಿ",
    badgeTip: "ಮೇಲಿನ ನಿಮ್ಮ ಬ್ಯಾಡ್ಜ್: ದಿನಚರಿ ಅಥವಾ ಹೆಸರು ಬದಲಿಸಿ",
    start: "ಪ್ರಾರಂಭಿಸಿ",
    /** @param {string} n */
    done: function (n) {
      return "ಸ್ವಾಗತ, " + n;
    },
  },

  // The routine builder and its Add texts picker (js/features/routine-builder.js)
  routine: {
    /** @param {string} n */
    title: function (n) {
      return n + " ಅವರ ದಿನಚರಿ";
    },
    /** The first person's, while they are still named "Me" */
    mine: "ನನ್ನ ದಿನಚರಿ",
    sessions: { morning: "ಬೆಳಿಗ್ಗೆ", afternoon: "ಮಧ್ಯಾಹ್ನ", evening: "ಸಂಜೆ" },
    sessionG: "ಸಮಯ",
    modes: { fixed: "ಪ್ರತಿದಿನ ಒಂದೇ", weekday: "ವಾರದ ದಿನಕ್ಕೆ ತಕ್ಕಂತೆ ಬೇರೆ" },
    modeG: "ಯಾವ ದಿನಗಳು",
    days: DAYS.kn,
    short: ["ಭಾನು", "ಸೋಮ", "ಮಂಗಳ", "ಬುಧ", "ಗುರು", "ಶುಕ್ರ", "ಶನಿ"],
    dayG: "ದಿನ",
    texts: texts,
    /** @param {string} s @param {number | null} d */
    what: function (s, d) {
      return d === null ? "ಪ್ರತಿದಿನ " + s : this.days[d] + " " + s;
    },
    copy: "ಇತರ ದಿನಗಳಿಗೆ ನಕಲಿಸಿ…",
    /** @param {string} w */
    copyTo: function (w) {
      return w + ": ಈ ಪಟ್ಟಿಯನ್ನು ಇಲ್ಲಿಗೆ ನಕಲಿಸಿ:";
    },
    copyGo: "ನಕಲಿಸಿ",
    cancel: "ರದ್ದುಮಾಡಿ",
    /** @param {string[]} d */
    copied: function (d) {
      return d.length ? d.join(", ") + " ದಿನಗಳಿಗೆ ನಕಲಿಸಲಾಗಿದೆ" : "ಯಾವ ದಿನವನ್ನೂ ಆರಿಸಿಲ್ಲ";
    },
    /** @param {string} t */
    up: function (t) {
      return t + " ಮೇಲೆ ಸರಿಸಿ";
    },
    /** @param {string} t */
    down: function (t) {
      return t + " ಕೆಳಗೆ ಸರಿಸಿ";
    },
    /** @param {string} t */
    remove: function (t) {
      return t + " ತೆಗೆದುಹಾಕಿ";
    },
    /** @param {string} t @param {number} i @param {number} n */
    moved: function (t, i, n) {
      return t + " ಈಗ " + n + " ರಲ್ಲಿ " + i + "ನೇ ಸ್ಥಾನದಲ್ಲಿ";
    },
    /** @param {string} t */
    removed: function (t) {
      return t + " ತೆಗೆದುಹಾಕಲಾಗಿದೆ";
    },
    /** @param {string} t @param {number} n */
    added: function (t, n) {
      return t + " ಸೇರಿಸಲಾಗಿದೆ, " + n + " ರಲ್ಲಿ " + n + "ನೇ";
    },
    /** @param {string} w */
    empty: function (w) {
      return w + ": ಇನ್ನೂ ಪಠ್ಯಗಳಿಲ್ಲ. ಆರಂಭಿಸಲು ಪಠ್ಯಗಳನ್ನು ಸೇರಿಸಿ.";
    },
    hint: "ಕೀಬೋರ್ಡ್‌ನಲ್ಲಿ Alt+↑/↓ ಸರಿಸುತ್ತದೆ",
    add: "ಪಠ್ಯಗಳನ್ನು ಸೇರಿಸಿ",
    /** @param {string} w */
    addTo: function (w) {
      return w + ": ಪಠ್ಯಗಳನ್ನು ಸೇರಿಸಿ";
    },
    search: "ಹುಡುಕಿ (ಮರಾಠಿ ಅಥವಾ ಇಂಗ್ಲಿಷ್)",
    none: "ಏನೂ ಸಿಗಲಿಲ್ಲ",
    done: "ಮುಗಿಯಿತು",
    /** @param {number} n */
    found: function (n) {
      return n === 1 ? "1 ಪಠ್ಯ ಸಿಕ್ಕಿದೆ" : n + " ಪಠ್ಯಗಳು ಸಿಕ್ಕಿವೆ";
    },
    /** @param {string} d */
    toFixed: function (d) {
      return d + ": ಈ ಪಟ್ಟಿಯನ್ನು ಈಗ ಪ್ರತಿದಿನ ಬಳಸಲಾಗುತ್ತದೆ";
    },
    toWeek: "ಈಗ ವಾರದ ಪ್ರತಿ ದಿನಕ್ಕೂ ತನ್ನದೇ ಪಟ್ಟಿ ಇರಬಹುದು",
    /** @param {string} d */
    fixAsk: function (d) {
      return d + ": ಈ ಪಟ್ಟಿಯನ್ನು ಪ್ರತಿದಿನ ಬಳಸುವುದೇ? ಇತರ ದಿನಗಳ ಸ್ವಂತ ಪಟ್ಟಿಗಳು ತೆಗೆದುಹಾಕಲ್ಪಡುತ್ತವೆ.";
    },
    fixGo: "ಪ್ರತಿದಿನ ಬಳಸಿ",
    bases: {
      short: "ಸಂಕ್ಷಿಪ್ತ",
      daily: "ದೈನಿಕ",
      full: "ಪೂರ್ಣ",
      extended: "ವಿಸ್ತೃತ",
    },
    baseG: "ಸಿದ್ಧ ದಿನಚರಿ",
    baseInfo: {
      short: "ಬೆಳಿಗ್ಗೆ ಅಥರ್ವಶೀರ್ಷ ಮತ್ತು ದಿನನಿತ್ಯದ ಆರತಿಗಳು, ಸಂಜೆ ಆರತಿಗಳು",
      daily: "ಬೆಳಿಗ್ಗೆ ಅಥರ್ವಶೀರ್ಷ, ಪುರುಷಸೂಕ್ತ, ಶ್ರೀಸೂಕ್ತ ಮತ್ತು ಆ ದಿನದ ಆರತಿಗಳು, ಸಂಜೆ ಆ ದಿನದ ಆರತಿಗಳು",
      full: "ದೈನಿಕ, ಜೊತೆಗೆ ಪ್ರತಿ ದಿನದ ಅಷ್ಟಕಗಳು ಮತ್ತು ಸ್ತೋತ್ರಗಳು",
      extended: "ಪೂರ್ಣ, ಜೊತೆಗೆ ಲಘುನ್ಯಾಸ, ಶ್ರೀರುದ್ರ, ದುರ್ಗಾಸೂಕ್ತ ಮತ್ತು ದೀರ್ಘ ಸ್ತೋತ್ರಗಳು",
    },
    /** @param {number} a @param {number} b */
    perDay: function (a, b) {
      return "ದಿನಕ್ಕೆ " + (a === b ? a : a + "–" + b) + " ಪಠ್ಯಗಳು";
    },
    /** @param {string} b */
    follow: function (b) {
      return "ನೀವು " + b + " ಅನುಸರಿಸುತ್ತೀರಿ. ಅದಕ್ಕೆ ಮುಂದೆ ಸೇರಿಸುವ ಪಠ್ಯಗಳು ನಿಮಗೂ ಬರುತ್ತವೆ.";
    },
    /** @param {string} b */
    own: function (b) {
      return b + " ಇಂದ ಮಾಡಿದ ನಿಮ್ಮದೇ ದಿನಚರಿ. ನೀವು ಮಾಡಿದಂತೆಯೇ ಉಳಿಯುತ್ತದೆ.";
    },
    /** @param {string} b */
    goBack: function (b) {
      return "ಮತ್ತೆ " + b + " ಬಳಸಿ";
    },
    /** @param {string} b */
    replaceAsk: function (b) {
      return "ನಿಮ್ಮ ದಿನಚರಿಯ ಬದಲು " + b + " ಬಳಸಬೇಕೆ? ನಿಮ್ಮ ಬದಲಾವಣೆಗಳು ಹೋಗುತ್ತವೆ.";
    },
    /** @param {string} b */
    use: function (b) {
      return b + " ಬಳಸಿ";
    },
    /** @param {string} b */
    now: function (b) {
      return "ಈಗ " + b + " ದಿನಚರಿ";
    },
    /** Settings → Routine: the one followed @param {string} b */
    setting: function (b) {
      return b;
    },
    /** Settings → Routine: their own, and which it came from @param {string} b */
    ownSetting: function (b) {
      return "ನಿಮ್ಮದೇ, " + b + " ಇಂದ";
    },
  },
  // The print builder's What step: Texts, Today, Routine (js/print/what.js)
  printWhat: {
    what: "ಏನನ್ನು ಮುದ್ರಿಸಬೇಕು",
    search: "ಸಂಗ್ರಹದಲ್ಲಿ ಹುಡುಕಿ",
    all: "ಎಲ್ಲ ಪಠ್ಯಗಳು",
    selectAll: "ಎಲ್ಲವನ್ನೂ ಆರಿಸಿ",
    clear: "ತೆರವುಗೊಳಿಸಿ",
    none: "ಯಾವ ಪಠ್ಯವೂ ಹೊಂದುವುದಿಲ್ಲ",
    texts: texts,
    pick: "ಕನಿಷ್ಠ ಒಂದು ಪಠ್ಯವನ್ನು ಆರಿಸಿ",
    tabs: { texts: "ಸಂಗ್ರಹ", routine: "ದಿನಚರಿ" },
    who: "ದಿನಚರಿ",
    when: "ಯಾವಾಗ",
    /** The day Home shows, when it is today @param {string} d the weekday */
    today: function (d) {
      return "ಇಂದು · " + d;
    },
    week: "ಇಡೀ ವಾರ",
    sessions: "ಸಮಯಗಳು",
    allS: "ಎಲ್ಲ",
    order: "ಪ್ರತಿಯೊಂದೂ ಒಮ್ಮೆ, ದಿನಚರಿಯ ಕ್ರಮದಲ್ಲಿ",
    nothing: "ಆರಿಸಿದ ದಿನಗಳಲ್ಲಿ ಮತ್ತು ಸಮಯಗಳಲ್ಲಿ ಪಠ್ಯಗಳಿಲ್ಲ",
  },
  // The Vedic calendar: the line on Home, the calendar page, This week and 15 days (js/features/vedic-calendar.js)
  calendar: {
    clock: clock,
    /** "ಮಂಗಳವಾರ 28 ಜುಲೈ" @param {number} wd @param {number} d @param {number} m */
    dayLabel: function (wd, d, m) {
      return DAYS.kn[wd] + " " + d + " " + MONTHS.kn[m];
    },
    open: " (ಪಂಚಾಂಗ ತೆರೆಯಿರಿ)",
    sunrise: "ಸೂರ್ಯೋದಯ",
    sunset: "ಸೂರ್ಯಾಸ್ತ",
    noRise: "ಈ ದಿನ ಚಂದ್ರೋದಯವಿಲ್ಲ",
    /** @param {number} d @param {string} time */
    until: function (d, time) {
      return (d >= 0 ? DAYS.kn[d] + " " : "") + time + " ವರೆಗೆ";
    },
    amanta: "ಅಮಾಂತ",
    today: "ಇಂದು",
    loc: "ನನ್ನ ಸ್ಥಳ ಬಳಸಿ",
    // Home, where the time zone names no city: the card's place, a tap uses the phone's location
    noLoc: "ಪಂಚಾಂಗ ನೋಡಲು ನಿಮ್ಮ ಸ್ಥಳ ಬಳಸಿ",
    pic: "ಚಿತ್ರವನ್ನು ಪೂರ್ಣ ಪರದೆಯಲ್ಲಿ ತೋರಿಸಿ",
    prev: "ಹಿಂದಿನ ತಿಂಗಳು",
    nextM: "ಮುಂದಿನ ತಿಂಗಳು",
    thisMonth: "ಈ ತಿಂಗಳು",
    key: ["ಶುಕ್ಲ ಪಕ್ಷ", "ಕೃಷ್ಣ ಪಕ್ಷ", "ಹುಣ್ಣಿಮೆ", "ಅಮಾವಾಸ್ಯೆ"],
    keyNote: "ಸೂರ್ಯೋದಯದ ತಿಥಿ · + ಮುಂದಿನ ಸೂರ್ಯೋದಯಕ್ಕೆ ಮೊದಲೇ ಆರಂಭವಾಗಿ ಮುಗಿಯುವ (ಕ್ಷಯ) ತಿಥಿ",
    vriddhi: "ಹಿಂದಿನ ದಿನದ ಅದೇ ತಿಥಿ (ವೃದ್ಧಿ)",
    kshaya: "ಕ್ಷಯ ತಿಥಿ: ",
    near: "ಸೂರ್ಯೋದಯಕ್ಕೆ ತುಂಬಾ ಹತ್ತಿರ: ಮುದ್ರಿತ ಪಂಚಾಂಗದಲ್ಲಿ ಪಕ್ಕದ ತಿಥಿ ಇರಬಹುದು.",
    /** @param {string} p */
    note: function (p) {
      return "ಈ ಫೋನಿನಲ್ಲಿ " + p + " ಗಾಗಿ ಲೆಕ್ಕ ಹಾಕಲಾಗಿದೆ. ವಿವರಗಳನ್ನು ನೋಡಲು ಒಂದು ದಿನವನ್ನು ಒತ್ತಿ.";
    },
    /** @param {number} d @param {number} m @param {string} what */
    showing: function (d, m, what) {
      return d + " " + MONTHS.kn[m] + ": " + what;
    },
    week: "ಈ ವಾರ",
    /** Home's Coming up (#upw): the next three from the day shown */
    coming: "ಮುಂದಿನ ದಿನಗಳಲ್ಲಿ",
    day: "ದಿನ",
    month: "ತಿಂಗಳು",
    up: "15 ದಿನಗಳು",
    prevDay: "ಹಿಂದಿನ ದಿನ",
    nextDay: "ಮುಂದಿನ ದಿನ",
    prevU: "ಹಿಂದಿನ 15 ದಿನಗಳು",
    nextU: "ಮುಂದಿನ 15 ದಿನಗಳು",
    todayB: "ಇಂದು",
    view: "ತೋರಿಸಿ",
    upTitle: "ಮುಂದಿನ 15 ದಿನಗಳು",
    nextWeek: "ಮುಂದಿನ ವಾರ",
    uYesterday: "ನಿನ್ನೆ",
    /** @param {number} n */
    uAgo: function (n) {
      return n + " ದಿನಗಳ ಹಿಂದೆ";
    },
    uToday: "ಇಂದು",
    uTomorrow: "ನಾಳೆ",
    /** @param {number} n */
    uIn: function (n) {
      return n + " ದಿನಗಳಲ್ಲಿ";
    },
    /** @param {number} a @param {number} b */
    uDays: function (a, b) {
      return "ದಿನ " + a + (a === b ? "" : "–" + b);
    },
    /** @param {string} d */
    uUntil: function (d) {
      return d + " ವರೆಗೆ";
    },
    uNone: "ಈ ದಿನಗಳಲ್ಲಿ ಏನೂ ಗುರುತಿಸಿಲ್ಲ.",
    kinds: {
      fest: "ಹಬ್ಬಗಳು",
      sk: "ಸಂಕಷ್ಟಿ",
      pradosh: "ಪ್ರದೋಷ",
      hol: "ರಜಾದಿನಗಳು",
    },
    /** Settings: the public holidays Home's Coming up shows (P.hol), by the groups of content/holidays.json */
    holHome: "ರಜಾದಿನಗಳನ್ನು ತೋರಿಸಿ",
    groups: { us: "ಅಮೆರಿಕ", in: "ಭಾರತ", mh: "ಮಹಾರಾಷ್ಟ್ರ", ka: "ಕರ್ನಾಟಕ" },
  },
  // The top bar (js/features/bars.js)
  bar: {
    /** @param {string} t */
    home: function (t) {
      return "ಮುಖಪುಟ: " + t;
    },
    find: "ಪಠ್ಯ ಅಥವಾ ಸಾಲನ್ನು ಹುಡುಕಿ",
  },
  // The bottom bar's Prev and Next (js/features/bottom-bar.js)
  listen: {
    download: "ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
    notNow: "ಈಗ ಬೇಡ",
    /** @param {string} mb */
    ask: function (mb) {
      return "‘ಜೊತೆ’ ಪಠಣವನ್ನು ಕೇಳಿ ಅದು ಎಲ್ಲಿದೆ ಎಂದು ತೋರಿಸುತ್ತದೆ. ಮೊದಲ ಬಾರಿ " + mb + " MB ಡೌನ್‌ಲೋಡ್ ಆಗುತ್ತದೆ (Wi-Fi ಉತ್ತಮ). ಕೇಳಿದ್ದು ಈ ಫೋನಿನಲ್ಲೇ ಉಳಿಯುತ್ತದೆ.";
    },
    downloading: "‘ಜೊತೆ’ ಡೌನ್‌ಲೋಡ್ ಆಗುತ್ತಿದೆ…",
    starting: "‘ಜೊತೆ’ ಪ್ರಾರಂಭವಾಗುತ್ತಿದೆ…",
    listening: "ಆಲಿಸುತ್ತಿದೆ…",
    /** @param {string} t  the text's title, as HTML */
    following: function (t) {
      return "ಈಗ: " + t;
    },
    stop: "ನಿಲ್ಲಿಸಿ",
    close: "ಮುಚ್ಚಿ",
    noMic: "‘ಜೊತೆ’ಗೆ ಮೈಕ್ರೋಫೋನ್ ಬೇಕು. ಫೋನಿನ ಸೆಟ್ಟಿಂಗ್ಸ್‌ನಲ್ಲಿ ಈ ಸೈಟ್‌ಗೆ ಅನುಮತಿ ನೀಡಿ, ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    offline: "ಇಂಟರ್ನೆಟ್ ಇಲ್ಲ. ‘ಜೊತೆ’ ಒಮ್ಮೆ ಮಾತ್ರ ಡೌನ್‌ಲೋಡ್ ಆಗುತ್ತದೆ; ಇಂಟರ್ನೆಟ್ ಇರುವಾಗ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    failed: "ಈ ಫೋನಿನಲ್ಲಿ ‘ಜೊತೆ’ ಪ್ರಾರಂಭವಾಗಲಿಲ್ಲ.",
    /** @param {string} n  minutes */
    idle: function (n) {
      return "‘ಜೊತೆ’ ನಿಂತಿದೆ: " + n + " ನಿಮಿಷ ಯಾವುದೇ ಜಪ ಕೇಳಿಸಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಲು ‘ಜೊತೆ’ ಒತ್ತಿ.";
    },
    gpu: "‘ಜೊತೆ’: ವೇಗದ ವಿಧಾನ",
    gpuNote: "ಸುಮಾರು ೩ ಪಟ್ಟು ವೇಗ, ಕಡಿಮೆ ಬ್ಯಾಟರಿ ಬಳಕೆ",
    gpuBadge: "ವೇಗ",
    cpu: "‘ಜೊತೆ’: ಸಾಮಾನ್ಯ ವಿಧಾನ",
    cpuNote: "ಪ್ರತಿ ಫೋನ್‌ನಲ್ಲೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ, ಹೆಚ್ಚು ಬ್ಯಾಟರಿ ಬಳಸುತ್ತದೆ",
    cpuBadge: "ಸಾಮಾನ್ಯ",
    fastFailed: "ಈ ಫೋನಿನಲ್ಲಿ ವೇಗದ ವಿಧಾನ ಕೆಲಸ ಮಾಡಲಿಲ್ಲ",
    fastFailedNote: "ಬದಲಿಗೆ ಸಾಮಾನ್ಯ ವಿಧಾನ ಬಳಸಲಾಗುತ್ತದೆ. ವರದಿಯನ್ನು ಕಳುಹಿಸಿದರೆ ಇಲ್ಲಿ ವೇಗದ ವಿಧಾನ ಕೆಲಸ ಮಾಡುವಂತೆ ಮಾಡಲು ಸಹಾಯವಾಗುತ್ತದೆ.",
    shareReport: "ವರದಿ ಕಳುಹಿಸಿ",
    reportCopied: "ವರದಿ ನಕಲಿಸಲಾಗಿದೆ",
    // Settings → About → Follow: how Follow went the last few times (js/features/follow-report.js)
    followReportNote: "ಈ ಫೋನಿನಲ್ಲೇ ಇರುತ್ತದೆ. ಕಳುಹಿಸಲು ಟ್ಯಾಪ್ ಮಾಡಿ.",
    // the row's title is the link that shares: the title seen, Share heard first
    shareLink: '<span class="sr">ಕಳುಹಿಸಿ: </span>‘ಜೊತೆ’ ಹೇಗೆ ನಡೆಯಿತು',
    gpuFailed: "ಈ ಫೋನಿನಲ್ಲಿ ವೇಗದ ವಿಧಾನ ಕೆಲಸ ಮಾಡಲಿಲ್ಲ. ಸಾಮಾನ್ಯ ವಿಧಾನದಲ್ಲಿ ಮುಂದುವರಿಯಲು ಆ್ಯಪ್ ಅನ್ನು ಮರುಪ್ರಾರಂಭಿಸಿ.",
    stuck: "‘ಜೊತೆ’ ಪ್ರತಿಕ್ರಿಯಿಸುವುದನ್ನು ನಿಲ್ಲಿಸಿದೆ. ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಲು ಆ್ಯಪ್ ಅನ್ನು ಮರುಪ್ರಾರಂಭಿಸಿ.",
    noSound: "ಮೈಕ್ರೋಫೋನ್‌ನಿಂದ ಧ್ವನಿ ಬರುತ್ತಿಲ್ಲ. ‘ಮರುಪ್ರಾರಂಭಿಸಿ’ ಒತ್ತಿ. ಮತ್ತೆ ಹಾಗೆಯೇ ಆದರೆ ಆ್ಯಪ್ ಅನ್ನು ಪೂರ್ತಿಯಾಗಿ ಮುಚ್ಚಿ (ಮೇಲಕ್ಕೆ ಸರಿಸಿ) ಮತ್ತೆ ತೆರೆಯಿರಿ.",
    restart: "ಮರುಪ್ರಾರಂಭಿಸಿ",
    again: "‘ಜೊತೆ’ ಪ್ರಾರಂಭಿಸಲು ಸಿದ್ಧವಾಗಿದೆ.",
    start: "ಪ್ರಾರಂಭಿಸಿ",
    stalled: "ಡೌನ್‌ಲೋಡ್ ನಿಂತುಹೋಯಿತು. ಇಂಟರ್ನೆಟ್ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ; ಬಂದ ಭಾಗ ಉಳಿದಿದೆ.",
    /** @param {string} mb */
    noSpace: function (mb) {
      return "ಈ ಫೋನಿನಲ್ಲಿ ಸಾಕಷ್ಟು ಸ್ಥಳವಿಲ್ಲ: ‘ಜೊತೆ’ಗೆ ಸುಮಾರು " + mb + " MB ಹೆಚ್ಚು ಬೇಕು. ಸ್ವಲ್ಪ ಸ್ಥಳ ಖಾಲಿ ಮಾಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.";
    },
    dlTitle: "ಈ ಫೋನಿನಲ್ಲಿ ಇಡಿ",
    /** @param {string} mb */
    dlOn: function (mb) {
      return "ಡೌನ್‌ಲೋಡ್ ಆಗಿದೆ · " + mb + " MB";
    },
    /** @param {string} mb */
    dlOff: function (mb) {
      return "ಡೌನ್‌ಲೋಡ್ ಆಗಿಲ್ಲ · " + mb + " MB";
    },
    /** @param {string} p  percent */
    dlBusy: function (p) {
      return "ಡೌನ್‌ಲೋಡ್ ಆಗುತ್ತಿದೆ… " + p + "%";
    },
    memTitle: "ಈಗ ಮೆಮೊರಿ ಬಳಕೆಯಲ್ಲಿದೆ",
    memNote: "ಈಗ ಬಳಕೆಯಲ್ಲಿದೆ. 2 ನಿಮಿಷಗಳ ನಂತರ ತಾನಾಗಿ ಖಾಲಿಯಾಗುತ್ತದೆ.",
    memUse: "‘ಜೊತೆ’ ಆಲಿಸುವಾಗ ಬಳಕೆಯಲ್ಲಿದೆ",
    stopFirst: "ಇದನ್ನು ಬದಲಾಯಿಸಲು ಮೊದಲು ‘ಜೊತೆ’ ನಿಲ್ಲಿಸಿ.",
    askRemove: "‘ಜೊತೆ’ಯ ಡೌನ್‌ಲೋಡ್ ತೆಗೆದುಹಾಕಬೇಕೆ?",
    /** @param {string} mb */
    askRemoveText: function (mb) {
      return "ಇದರಿಂದ ಈ ಫೋನಿನಲ್ಲಿ " + mb + " MB ಖಾಲಿಯಾಗುತ್ತದೆ. ಮುಂದಿನ ಬಾರಿ ‘ಜೊತೆ’ ಒತ್ತಿದಾಗ ಮತ್ತೆ ಡೌನ್‌ಲೋಡ್ ಮಾಡುವ ಮೊದಲು ಅದು ಕೇಳುತ್ತದೆ.";
    },
    remove: "ತೆಗೆದುಹಾಕಿ",
    askDownload: "‘ಜೊತೆ’ ಈಗ ಡೌನ್‌ಲೋಡ್ ಮಾಡಬೇಕೆ?",
    /** @param {string} mb */
    askDownloadText: function (mb) {
      return mb + " MB, ಈ ಫೋನಿನಲ್ಲಿ ಉಳಿಯುತ್ತದೆ, ಹಾಗಾಗಿ ‘ಜೊತೆ’ ಕಾಯದೆ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ. Wi-Fi ಉತ್ತಮ.";
    },
    askFree: "‘ಜೊತೆ’ಯ ಮೆಮೊರಿ ಖಾಲಿ ಮಾಡಬೇಕೆ?",
    askFreeText: "ಡೌನ್‌ಲೋಡ್ ಈ ಫೋನಿನಲ್ಲೇ ಉಳಿಯುತ್ತದೆ. ಮುಂದಿನ ಬಾರಿ ‘ಜೊತೆ’ ಒತ್ತಿದಾಗ ಪ್ರಾರಂಭವಾಗಲು ಕೆಲವು ಸೆಕೆಂಡು ಹೆಚ್ಚು ಬೇಕಾಗುತ್ತದೆ.",
    freeMemory: "ಮೆಮೊರಿ ಖಾಲಿ ಮಾಡಿ",
    cancel: "ರದ್ದುಮಾಡಿ",
    freed: "‘ಜೊತೆ’ಯ ಮೆಮೊರಿ ಖಾಲಿಯಾಯಿತು",
    /** @param {string} mb */
    removed: function (mb) {
      return "ಡೌನ್‌ಲೋಡ್ ತೆಗೆದುಹಾಕಲಾಗಿದೆ · " + mb + " MB ಖಾಲಿ";
    },
    doneDownload: "‘ಜೊತೆ’ ಡೌನ್‌ಲೋಡ್ ಆಯಿತು",
    checkTitle: "ಈ ಫೋನಿನಲ್ಲಿ ‘ಜೊತೆ’ ಪರೀಕ್ಷಿಸಿ",
    /** @param {string} n  minutes */
    checkNote: function (n) {
      return "ಸುಮಾರು " + n + " ನಿಮಿಷ ಬೇಕಾಗುತ್ತದೆ.";
    },
    /** @param {string} mb */
    checkNeeds: function (mb) {
      return "ಮೊದಲು " + mb + " MB ಡೌನ್‌ಲೋಡ್ ಮಾಡಬೇಕು.";
    },
    checkGo: "ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ಪರೀಕ್ಷಿಸಿ",
    /** @param {string} n  the step @param {string} m  of how many */
    checking: function (n, m) {
      return "ಪರೀಕ್ಷಿಸಲಾಗುತ್ತಿದೆ… " + m + " ರಲ್ಲಿ " + n;
    },
    checkKeepOpen: "ಆ್ಯಪ್ ತಾನಾಗಿಯೇ ಮರುಪ್ರಾರಂಭವಾಗುತ್ತದೆ. ದಯವಿಟ್ಟು ಅದನ್ನು ತೆರೆದೇ ಇಡಿ.",
    checkDone: "ಪರೀಕ್ಷೆ ಮುಗಿದಿದೆ",
    checkThanks: "ಧನ್ಯವಾದಗಳು! ದಯವಿಟ್ಟು ಫಲಿತಾಂಶ ಕಳುಹಿಸಿ.",
    shareResults: "ಫಲಿತಾಂಶ ಕಳುಹಿಸಿ",
    resultsCopied: "ಫಲಿತಾಂಶ ನಕಲಿಸಲಾಗಿದೆ",
    checkShown: "‘ಜೊತೆ’ ಪರೀಕ್ಷೆ ಈಗ ಕೆಳಗೆ ಲಭ್ಯವಿದೆ.",
  },
  bottomBar: {
    prev: "‹ ಹಿಂದೆ",
    next: "ಮುಂದೆ ›",
  },
  // A piece's fold button (js/core/apply.js)
  fold: {
    open: "ಈ ಭಾಗವನ್ನು ತೋರಿಸಿ",
    fold: "ಈ ಭಾಗವನ್ನು ಮಡಚಿ",
  },
  // The reading sheet (js/features/reading-sheet.js) and Settings → Languages (js/features/languages.js)
  languages: {
    both: "ಎರಡೂ",
    second: "+ ಎರಡನೇ ಭಾಷೆ",
    none: "ಯಾವುದೂ ಇಲ್ಲ",
    simple: "ಸರಳ",
    scholarly: "ಶಾಸ್ತ್ರೀಯ",
    refrain: "↻ ಪಲ್ಲವಿ",
    close: "ಮುಚ್ಚಿ",
    reset: "ಅಕ್ಷರದ ಗಾತ್ರ ಮರುಹೊಂದಿಸಿ",
    /** @param {string} pct */
    size: function (pct) {
      return "ಅಕ್ಷರದ ಗಾತ್ರ " + pct + "%";
    },
  },
  // Dhrupad once or after every verse (js/features/dhrupad-button.js)
  dhrupad: {
    once: "ಧ್ರುಪದ ಒಮ್ಮೆ ತೋರಿಸಲಾಗಿದೆ",
    every: "ಪ್ರತಿ ಪದ್ಯದ ನಂತರ ಧ್ರುಪದ",
  },
  // Settings (js/features/settings-panel.js)
  settings: {
    /** @param {string} why */
    failed: function (why) {
      return "ಬದಲಾವಣೆಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಲು ಆಗಲಿಲ್ಲ (" + why + ")";
    },
  },
  // The full-screen picture (js/features/picture-viewer.js)
  pictureViewer: {
    hint: "ಹಿಗ್ಗಿಸಲು ಎರಡು ಬೆರಳಿನಿಂದ ಅಗಲಿಸಿ ಅಥವಾ ಎರಡು ಬಾರಿ ಒತ್ತಿ",
  },
  // The Books tab's clouds (js/features/pdfs.js)
  pdfs: {
    saved: "ಈ ಫೋನಿನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ",
    online: "ಆನ್‌ಲೈನ್ ಮಾತ್ರ",
  },
  // Offline use and Check for updates (js/features/offline.js): Settings → About
  offline: {
    state: {
      idle: "ಆಫ್‌ಲೈನ್‌ಗೆ ಸಿದ್ಧ",
      save: "ಆಫ್‌ಲೈನ್‌ಗಾಗಿ ಉಳಿಸಲಾಗುತ್ತಿದೆ…",
      off: "ಉಳಿಸಿದ ಪ್ರತಿ ಬಳಕೆಯಲ್ಲಿದೆ",
    },
    // the version line in Settings → About: what Check for updates found (under the version), and the round
    // button's name in each state
    update: {
      check: "ಅಪ್‌ಡೇಟ್‌ಗಳಿಗಾಗಿ ಪರಿಶೀಲಿಸಿ",
      busy: "ಹೊಸ ಆವೃತ್ತಿಗಾಗಿ ಹುಡುಕಲಾಗುತ್ತಿದೆ…",
      ok: "ನಿಮ್ಮಲ್ಲಿ ಇತ್ತೀಚಿನ ಆವೃತ್ತಿ ಇದೆ",
      off: "ಇಂಟರ್ನೆಟ್ ಇಲ್ಲ · ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಲು ಒತ್ತಿ",
      restart: "ಉಳಿಸಲಾಗಿದೆ. ಆ್ಯಪ್ ಮುಚ್ಚಿ ಮತ್ತೆ ತೆರೆಯಿರಿ",
      failed: "ಹೊಸ ಆವೃತ್ತಿಯನ್ನು ಉಳಿಸಲಾಗಲಿಲ್ಲ · ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಲು ಒತ್ತಿ",
    },
    button: {
      check: "ಅಪ್‌ಡೇಟ್‌ಗಳಿಗಾಗಿ ಪರಿಶೀಲಿಸಿ",
      busy: "ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ…",
      ok: "ಮತ್ತೆ ಪರಿಶೀಲಿಸಿ",
      off: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
      restart: "ಅಪ್‌ಡೇಟ್ ಪೂರ್ಣಗೊಳಿಸುವುದು ಹೇಗೆ",
      failed: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
    },
    version: "ಆವೃತ್ತಿ",
    how: "ಹೇಗೆ?",
    // How? after an update saved on Safari, iPhone or iPad: how to close the app and open it again, for each device
    finish: {
      title: "ಅಪ್‌ಡೇಟ್ ಪೂರ್ಣಗೊಳಿಸಿ",
      /** @param {string} v the new version ("1.39.3") */
      saved: function (v) {
        return "ಆವೃತ್ತಿ " + v + " ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ";
      },
      device: "ನಿಮ್ಮ ಸಾಧನ",
      kept: "ನಿಮ್ಮ ಸೆಟ್ಟಿಂಗ್‌ಗಳು ಹಾಗೆಯೇ ಇರುತ್ತವೆ.",
      ok: "ಸರಿ",
      close: "ಮುಚ್ಚಿ",
      iphone: {
        s1: "ಪರದೆಯ ಕೆಳಗಿನಿಂದ ಮೇಲಕ್ಕೆ ಸರಿಸಿ ನಿಲ್ಲಿಸಿ",
        h1: "ತೆರೆದಿರುವ ಆ್ಯಪ್‌ಗಳು ಪಕ್ಕಪಕ್ಕದಲ್ಲಿ ಕಾಣುತ್ತವೆ.",
        s2: "ಈ ಆ್ಯಪ್ ಅನ್ನು ಮೇಲಕ್ಕೆ ಸರಿಸಿ ಮುಚ್ಚಿ",
        h2: "ಅಥವಾ ಸೈಟ್ ಅಲ್ಲಿ ತೆರೆದಿದ್ದರೆ Safari. ಏನೂ ಕಳೆದುಹೋಗುವುದಿಲ್ಲ.",
        s3: "ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ನಲ್ಲಿ ಅದರ ಐಕಾನ್ ಒತ್ತಿ",
        h3: "ಅದು ಹೊಸ ಆವೃತ್ತಿಯೊಂದಿಗೆ ತೆರೆಯುತ್ತದೆ.",
      },
      ipad: {
        s1: "ಪರದೆಯ ಕೆಳಗಿನಿಂದ ಮೇಲಕ್ಕೆ ಸರಿಸಿ ನಿಲ್ಲಿಸಿ",
        h1: "ಹೋಮ್ ಬಟನ್ ಇರುವ iPad ನಲ್ಲಿ ಅದನ್ನು ಎರಡು ಬಾರಿ ಒತ್ತಿ.",
        s2: "ಈ ಆ್ಯಪ್ ಅನ್ನು ಮೇಲಕ್ಕೆ ಸರಿಸಿ ಮುಚ್ಚಿ",
        h2: "ಅಥವಾ ಸೈಟ್ ಅಲ್ಲಿ ತೆರೆದಿದ್ದರೆ Safari. ಏನೂ ಕಳೆದುಹೋಗುವುದಿಲ್ಲ.",
        s3: "ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ನಲ್ಲಿ ಅದರ ಐಕಾನ್ ಒತ್ತಿ",
        h3: "ಅದು ಹೊಸ ಆವೃತ್ತಿಯೊಂದಿಗೆ ತೆರೆಯುತ್ತದೆ.",
      },
      mac: {
        s1: "ಮುಚ್ಚಲು ⌘Q ಒತ್ತಿ",
        h1: "Safari, ಅಥವಾ Dock ಗೆ ಸೇರಿಸಿದ್ದರೆ ಈ ಆ್ಯಪ್.",
        s2: "ಅದನ್ನು ಮತ್ತೆ ತೆರೆಯಿರಿ",
        h2: "Dock ನಿಂದ, ಅಥವಾ Safari ತೆರೆದು ಈ ಸೈಟ್.",
      },
    },
    usingSaved: "ಇಂಟರ್ನೆಟ್ ಇಲ್ಲ. ಉಳಿಸಿದ ಪ್ರತಿಯನ್ನು ಬಳಸಲಾಗುತ್ತಿದೆ.",
    loading: "ಹೊಸ ಆವೃತ್ತಿ, ತೆರೆಯುತ್ತಿದೆ…",
    notSaved: "ಹೊಸ ಆವೃತ್ತಿಯನ್ನು ಉಳಿಸಲಾಗಲಿಲ್ಲ. ಇದೇ ಆವೃತ್ತಿ ಬಳಕೆಯಲ್ಲಿರುತ್ತದೆ.",
    notSavedWhy: "ಅಪ್‌ಡೇಟ್ ಉಳಿಸಲಾಗಲಿಲ್ಲ",
    /** @param {string} v the new version ("v1.37.17") */
    reopen: function (v) {
      return "ಆವೃತ್ತಿ " + v + " ಉಳಿಸಲಾಗಿದೆ. ಪೂರ್ಣಗೊಳಿಸಲು ಆ್ಯಪ್ ಮುಚ್ಚಿ ಮತ್ತೆ ತೆರೆಯಿರಿ.";
    },
  },
  // Search and Recent (js/features/search.js)
  search: {
    /** @param {string} name */
    remove: function (name) {
      return "ತೆಗೆದುಹಾಕಿ: " + name;
    },
    nothing: "ಏನೂ ಸಿಗಲಿಲ್ಲ",
    /** @param {number} n -1: 40 or more */
    lines: function (n) {
      return (n < 0 ? "40 ಅಥವಾ ಹೆಚ್ಚು" : n) + (n == 1 ? " ಫಲಿತಾಂಶ" : " ಫಲಿತಾಂಶಗಳು");
    },
    /** @param {number} t @param {number} n the lines; -1: 40 or more */
    both: function (t, n) {
      return texts(t) + " ಮತ್ತು " + (n < 0 ? "40 ಅಥವಾ ಹೆಚ್ಚು" : n) + (n == 1 ? " ಸಾಲು" : " ಸಾಲುಗಳು");
    },
    texts: "ಪಠ್ಯಗಳು",
    linesHead: "ಸಾಲುಗಳು",
  },
  install: {
    what: "ದಿನನಿತ್ಯದ ಉಪಾಸನೆ: ವೇದಮಂತ್ರಗಳು, ಆರತಿಗಳು, ಅಷ್ಟಕಗಳು ಮತ್ತು ಪಂಚಾಂಗ. ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆಯೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ.",
    install: "ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ",
    installDesk: "ಈ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ",
    oneTap: "ಒಂದೇ ಒತ್ತಿನಲ್ಲಿ ಇತರ ಆ್ಯಪ್‌ಗಳಂತೆ ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ಗೆ ಬರುತ್ತದೆ. ಉಚಿತ: ಆ್ಯಪ್ ಸ್ಟೋರ್ ಇಲ್ಲ, ಸೈನ್-ಇನ್ ಇಲ್ಲ.",
    orMenu: "ಅಥವಾ ಬ್ರೌಸರ್‌ನ ಮೆನುವಿನಿಂದ",
    add: "ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ಗೆ ಸೇರಿಸಿ",
    addMac: "Dock ಗೆ ಸೇರಿಸಿ",
    steps: {
      ios26: [
        'ಕೆಳಗಿನ ವಿಳಾಸ ಪಟ್ಟಿಯಲ್ಲಿ {more} ಒತ್ತಿ (ಅಥವಾ {share} <b lang="en">Share</b> ಕಾಣಿಸಿದರೆ ಅದನ್ನು)',
        '{share} <b lang="en">Share</b> ಒತ್ತಿ',
        'ಕೆಳಗೆ ಸರಿಸಿ <b lang="en">Add to Home Screen</b> ಒತ್ತಿ (ಅಥವಾ ಮೊದಲು <b lang="en">View More</b>)',
        '<b lang="en">Open as Web App</b> ಆನ್ ಇರಲಿ, ನಂತರ <b lang="en">Add</b> ಒತ್ತಿ',
      ],
      ios: ["ಪರದೆಯ ಕೆಳಗೆ {share} ಒತ್ತಿ", 'ಕೆಳಗೆ ಸರಿಸಿ <b lang="en">Add to Home Screen</b> ಒತ್ತಿ', 'ಮೇಲೆ ಬಲಭಾಗದಲ್ಲಿ <b lang="en">Add</b> ಒತ್ತಿ'],
      ipad: ["ಮೇಲೆ ಬಲಭಾಗದಲ್ಲಿ {share} ಒತ್ತಿ", '<b lang="en">Add to Home Screen</b> ಒತ್ತಿ', '<b lang="en">Add</b> ಒತ್ತಿ'],
      iosBrowser: [
        "ಮೇಲೆ ಬಲಭಾಗದಲ್ಲಿ, ವಿಳಾಸದ ಪಕ್ಕ {share} ಒತ್ತಿ",
        '<b lang="en">Add to Home Screen</b> ಒತ್ತಿ (ಕಾಣದಿದ್ದರೆ ಕೆಳಗೆ ಸರಿಸಿ)',
        '<b lang="en">Add</b> ಒತ್ತಿ',
      ],
      android: [
        "ಮೇಲೆ ಬಲಭಾಗದಲ್ಲಿ {menu} ಒತ್ತಿ",
        '<b lang="en">Install app</b> ಅಥವಾ <b lang="en">Add to Home screen</b> ಒತ್ತಿ',
        '<b lang="en">Install</b> ಒತ್ತಿ',
      ],
      samsung: ["ಕೆಳಗೆ ಬಲಭಾಗದಲ್ಲಿ {lines} ಒತ್ತಿ", '<b lang="en">Add page to</b>, ನಂತರ <b lang="en">Home screen</b> ಒತ್ತಿ', '<b lang="en">Add</b> ಒತ್ತಿ'],
      androidFirefox: ["ಮೇಲೆ ಬಲಭಾಗದಲ್ಲಿ {menu} ಒತ್ತಿ", '<b lang="en">Add app to Home screen</b> ಒತ್ತಿ', '<b lang="en">Add</b> ಒತ್ತಿ'],
      desktop: ["ವಿಳಾಸ ಪಟ್ಟಿಯ ಬಲತುದಿಯ ಇನ್‌ಸ್ಟಾಲ್ ಚಿಹ್ನೆ ಕ್ಲಿಕ್ ಮಾಡಿ, ಅಥವಾ ಬ್ರೌಸರ್‌ನ ಮೆನು ತೆರೆಯಿರಿ", '<b lang="en">Install</b> ಕ್ಲಿಕ್ ಮಾಡಿ'],
      mac: [
        'ಮೆನು ಬಾರ್‌ನ <b lang="en">File</b> ಅಥವಾ Safari ಟೂಲ್‌ಬಾರ್‌ನ {share} ಕ್ಲಿಕ್ ಮಾಡಿ',
        '<b lang="en">Add to Dock…</b>, ನಂತರ <b lang="en">Add</b> ಕ್ಲಿಕ್ ಮಾಡಿ',
      ],
    },
    safariFirst: "ಮೊದಲು ಈ ಪುಟವನ್ನು Safari ಯಲ್ಲಿ ತೆರೆಯಿರಿ",
    safariWhy: "ಈ ಆ್ಯಪ್‌ನ ಸ್ವಂತ ಬ್ರೌಸರ್ ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ಗೆ ಆ್ಯಪ್ ಸೇರಿಸಲಾರದು. Safari ಕೆಲವು ಒತ್ತುಗಳಲ್ಲಿ ಸೇರಿಸುತ್ತದೆ.",
    safariOld: '⋯ ಅಥವಾ ದಿಕ್ಸೂಚಿ ಚಿಹ್ನೆ ಒತ್ತಿ <b lang="en">Open in Safari</b> ಆರಿಸಿ. ಅಥವಾ ಲಿಂಕ್ ಕಾಪಿ ಮಾಡಿ Safari ಯಲ್ಲಿ ಅಂಟಿಸಿ.',
    openSafari: "Safari ಯಲ್ಲಿ ತೆರೆಯಿರಿ",
    chromeFirst: "ಮೊದಲು ಈ ಪುಟವನ್ನು Chrome ನಲ್ಲಿ ತೆರೆಯಿರಿ",
    chromeWhy: "ಈ ಆ್ಯಪ್‌ನ ಸ್ವಂತ ಬ್ರೌಸರ್ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಲಾರದು. Chrome ಒಂದೇ ಒತ್ತಿನಲ್ಲಿ ಮಾಡುತ್ತದೆ.",
    openChrome: "Chrome ನಲ್ಲಿ ತೆರೆಯಿರಿ",
    copy: "ಲಿಂಕ್ ಕಾಪಿ ಮಾಡಿ",
    copied: "ಲಿಂಕ್ ಕಾಪಿ ಆಯಿತು: ಬ್ರೌಸರ್‌ನ ವಿಳಾಸ ಪಟ್ಟಿಯಲ್ಲಿ ಅಂಟಿಸಿ",
    firefox: "Firefox ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಲಾರದು. ಈ ಪುಟವನ್ನು Chrome, Edge ಅಥವಾ Safari ಯಲ್ಲಿ ತೆರೆಯಿರಿ, ಅಥವಾ ಕೆಳಗಿನ ಕೋಡ್‌ನಿಂದ ಫೋನಿಗೆ ತೆಗೆದುಕೊಳ್ಳಿ.",
    phone: "ಫೋನಿನಲ್ಲಿ ಬೇಕೇ?",
    phoneHow: "ಫೋನಿನ ಕ್ಯಾಮೆರಾವನ್ನು ಈ ಕೋಡ್‌ಗೆ ಹಿಡಿಯಿರಿ: ಆ ಫೋನಿನ ಹಂತಗಳೊಂದಿಗೆ ಇದೇ ಪುಟ ತೆರೆಯುತ್ತದೆ.",
    done: "ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ಗೆ ಬಂದಿದೆ",
    doneHow: "ಅಲ್ಲಿಂದ ತೆರೆಯಿರಿ: ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆಯೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ.",
    added: "ಸೇರಿಸಿದ್ದೇನೆ",
    addedHow: "ಈಗ ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ನ ಅದರ ಚಿಹ್ನೆಯಿಂದ ತೆರೆಯಿರಿ. ನಿಮ್ಮ ಹೆಸರು ಮತ್ತು ಉಪಾಸನಾಕ್ರಮವನ್ನು ಅಲ್ಲಿ ಹೊಂದಿಸಿ.",
    later: "ಈಗ ಬೇಡ, ಬ್ರೌಸರ್‌ನಲ್ಲೇ ಓದಿ",
    close: "ಮುಚ್ಚಿ",
  },
  // Share (js/features/share.js): the message for the group chat
  share: {
    tip: "\nಲಿಂಕ್ ತೆರೆಯಿರಿ: ಆ್ಯಪ್ ಅನ್ನು ಫೋನಿಗೆ ಹೇಗೆ ಹಾಕುವುದೆಂದು ಅಲ್ಲೇ ತೋರಿಸುತ್ತದೆ.",
    /** @param {string} title */
    plain: function (title) {
      return title;
    },
    copied: "ಸಂದೇಶ ನಕಲಾಗಿದೆ",
  },
  // Print (js/features/print.js): the Print pop-up in the menu language, the printout's own words in its language
  print: {
    langs: {
      mr: "ಮರಾಠಿ",
      kn: "ಕನ್ನಡ",
      te: "ತೆಲುಗು",
      gu: "ಗುಜರಾತಿ",
      en: "ಇಂಗ್ಲಿಷ್",
    },
    portrait: "ಲಂಬ",
    landscape: "ಅಡ್ಡ",
    both: "ಎರಡೂ",
    /** @param {string} l1 @param {string} l2 */
    stacked: function (l1, l2) {
      return "ಲಂಬ: ಮೇಲೆ " + l1 + ", ಕೆಳಗೆ " + l2;
    },
    side: "ಅಡ್ಡ, ಅಕ್ಕಪಕ್ಕದಲ್ಲಿ",
    preview: "ಮೊದಲ ಪುಟದ ಮುನ್ನೋಟ",
    /** @param {string} paper */
    use: function (paper) {
      return paper + " ಬಳಸಿ";
    },
    cancel: "ರದ್ದುಮಾಡಿ",
    linkCopied: "ಲಿಂಕ್ ನಕಲಾಗಿದೆ: ಅದನ್ನು Safari ಯಲ್ಲಿ ಅಂಟಿಸಿ",
    gone: "ಆರಿಸಿದ ಪಠ್ಯಗಳು ಈಗ ಸಂಗ್ರಹದಲ್ಲಿಲ್ಲ: ಮತ್ತೆ ಆರಿಸಿ.",
    /** @param {number} m @param {number} y */
    cover: function (m, y) {
      return "ನಿತ್ಯ ಉಪಾಸನಾ · " + MONTHS.kn[m] + " " + y;
    },
    week: "ವಾರದ ನೋಟ",
    contents: "ಪರಿವಿಡಿ",
    /** @param {number} n */
    about: function (n) {
      return "ಸುಮಾರು " + n + (+n === 1 ? " ಪುಟ" : " ಪುಟಗಳು");
    },
    onceHint: "ಕಡಿಮೆ ಪುಟಗಳು: ಧ್ರುಪದ ಮೇಲೆ ಒಮ್ಮೆ.",
    /** @param {number} n */
    everyHint: function (n) {
      return +n > 0 ? "ಹಾಡುವಂತೆ: ‘ಒಮ್ಮೆ’ ಗಿಂತ ಸುಮಾರು " + n + (+n === 1 ? " ಪುಟ" : " ಪುಟಗಳು") + " ಹೆಚ್ಚು." : "ಹಾಡುವಂತೆ ಪ್ರತಿ ಪದ್ಯದ ನಂತರ ಧ್ರುಪದ.";
    },
    upHint: "ಒಂದು ಭಾಷೆಗೆ ಉತ್ತಮ: ಪುಟದಲ್ಲಿ ಹೆಚ್ಚು ಪಠ್ಯ.",
    /** @param {number} n */
    landHint: function (n) {
      return +n > 0 ? "ದೊಡ್ಡ ಸಾಲುಗಳು: ಸುಮಾರು " + n + (+n === 1 ? " ಪುಟ" : " ಪುಟಗಳು") + " ಹೆಚ್ಚು." : "ದೊಡ್ಡ, ಅಗಲವಾದ ಸಾಲುಗಳು.";
    },
    /** @param {string} l2 */
    sideHint: function (l2) {
      return "ಪ್ರತಿ ಸಾಲಿನ ಪಕ್ಕ ಅದರ " + l2 + " ಸಾಲು, ಜೊತೆಯಾಗಿ.";
    },
    // the cover and the closing page of a printout of more than one text (js/print/write.js)
    /** How many texts @param {number} n */
    texts: function (n) {
      return n + " ಪಠ್ಯಗಳು";
    },
    sources: "ಮೂಲಗಳು",
    /** The day it was printed @param {string} d */
    printed: function (d) {
      return "ಮುದ್ರಣ: " + d;
    },
  },
  // The page's own words (index.html: data-w="page.…"); {icon} is the icon written in the page
  // Go to (js/features/where.js): the top bar's title in a long text or a session, and its sheet (#goto)
  goto: {
    title: "ಇಲ್ಲಿಗೆ ಹೋಗಿ",
    here: "ನೀವು ಇಲ್ಲಿದ್ದೀರಿ",
    /** @param {string} where  the text and the places the reading is in */
    open: function (where) {
      return "ಇಲ್ಲಿಗೆ ಹೋಗಿ: " + where;
    },
    /** @param {string} name  a heading or a text of the session */
    more: function (name) {
      return name + " ಇಲ್ಲಿನ ಸ್ಥಳಗಳನ್ನು ತೋರಿಸಿ";
    },
    /** @param {string} n  the verse number typed */
    none: function (n) {
      return "ಶ್ಲೋಕ " + n + " ಇಲ್ಲಿ ಇಲ್ಲ";
    },
  },
  page: {
    appAddToHomeScreen: 'ಆ್ಯಪ್<span class="sr"> (ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ಗೆ ಸೇರಿಸಿ)</span>',
    share: "ಹಂಚಿಕೊಳ್ಳಿ",
    qrCode: 'QR<span class="sr"> ಕೋಡ್</span>',
    help: "ಸಹಾಯ",
    back: "ಹಿಂದೆ",
    chants: "ಪಾಠ",
    books: "ಪುಸ್ತಕಗಳು",
    recent: "ಇತ್ತೀಚಿನವು",
    clear: "ತೆರವುಗೊಳಿಸಿ",
    nothingFound: "ಏನೂ ಸಿಗಲಿಲ್ಲ",
    nothingHint: "ಕಡಿಮೆ ಅಕ್ಷರಗಳು ಅಥವಾ ಬೇರೆ ಕಾಗುಣಿತ ಪ್ರಯತ್ನಿಸಿ. ಮರಾಠಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಅಕ್ಷರಗಳು ಎರಡೂ ನಡೆಯುತ್ತವೆ.",
    reading: "ಓದು",
    goTo: "ಇಲ್ಲಿಗೆ ಹೋಗಿ",
    verseNumber: "ಶ್ಲೋಕ ಸಂಖ್ಯೆ",
    go: "ಹೋಗಿ",
    screen: "ಪರದೆ",
    more: "ನೀವು",
    preview: "ಮುನ್ನೋಟ",
    languageAndText: "ಭಾಷೆ ಮತ್ತು ಪಠ್ಯ",
    mainLanguage: "ಮುಖ್ಯ ಭಾಷೆ",
    largeText: "ದೊಡ್ಡ ಅಕ್ಷರ",
    secondLanguage: "ಎರಡನೇ ಭಾಷೆ",
    smallerUnderEachLine: "ಚಿಕ್ಕದಾಗಿ, ಪ್ರತಿ ಸಾಲಿನ ಕೆಳಗೆ",
    show: "ತೋರಿಸಿ",
    textSize: "ಅಕ್ಷರದ ಗಾತ್ರ",
    textFont: "ಅಕ್ಷರಶೈಲಿ",
    traditional: "ಸಾಂಪ್ರದಾಯಿಕ",
    modern: "ಆಧುನಿಕ",
    bold: "ದಪ್ಪ",
    dhrupad: "ಧ್ರುಪದ",
    once: "ಒಮ್ಮೆ",
    everyVerse: "ಪ್ರತಿ ಪದ್ಯ",
    layout: "ವಿನ್ಯಾಸ",
    n1Column: "1 ಕಾಲಮ್",
    n2Columns: "2 ಕಾಲಮ್‌ಗಳು",
    menusAndButtons: "ಮೆನುಗಳು ಮತ್ತು ಬಟನ್‌ಗಳು",
    theme: "ಥೀಮ್",
    auto: "ಸ್ವಯಂ",
    light: "ತಿಳಿ",
    sepia: "ಸೆಪಿಯಾ",
    dark: "ಗಾಢ",
    highContrast: "ಹೆಚ್ಚಿನ ಕಾಂಟ್ರಾಸ್ಟ್",
    // Settings → Reading: a recording played here or in YouTube (js/features/play.js)
    recordings: "ಧ್ವನಿಮುದ್ರಣಗಳು",
    playInApp: "ಆ್ಯಪ್‌ನಲ್ಲೇ ನುಡಿಸಿ",
    playInAppHint: "ಧ್ವನಿಮುದ್ರಣ ಇಲ್ಲೇ, ಪಠ್ಯದ ಮೇಲೆ ನುಡಿಸುತ್ತದೆ. ಆಫ್ ಇದ್ದರೆ ಧ್ವನಿಮುದ್ರಣಗಳು ಕಾಣುವುದಿಲ್ಲ",
    keepScreenOn: "ಪರದೆ ಆನ್ ಇರಲಿ",
    afterLastTouch: "ಕೊನೆಯ ಸ್ಪರ್ಶದ ನಂತರ, ನಿಮಿಷಗಳು",
    chantingPace: "ಪಠಣದ ವೇಗ",
    paceHint: "ಪಠ್ಯಗಳು ಮತ್ತು ಸಮಯಗಳಿಗೆ ಬೇಕಾಗುವ ಕಾಲ",
    paceAuto: "ಸ್ವಯಂ",
    paceQuick: "ವೇಗ",
    paceSteady: "ಮಧ್ಯಮ",
    paceSlow: "ನಿಧಾನ",
    paceForget: "ಕಲಿತ ವೇಗವನ್ನು ಮರೆಯಿರಿ",
    off: "ಆಫ್",
    profile: "ಪ್ರೊಫೈಲ್",
    backup: "ಬ್ಯಾಕಪ್",
    thisBrowserCanTSave: "ಈ ಬ್ರೌಸರ್ ಇಲ್ಲಿ ಉಳಿಸಲಾರದು. ಮುಚ್ಚುವ ಮೊದಲು ಬ್ಯಾಕಪ್ ಫೈಲ್ ಉಳಿಸಿ.",
    whoIsReading: "ಯಾರು ಓದುತ್ತಿದ್ದಾರೆ",
    routine: "ದಿನಚರಿ",
    theTextsForEachSession: "ಪ್ರತಿ ಸಮಯದ ಪಠ್ಯಗಳು, ಕ್ರಮವಾಗಿ",
    saveABackupFile: "ಬ್ಯಾಕಪ್ ಫೈಲ್ ಉಳಿಸಿ",
    restoreFromAFile: "ಫೈಲ್‌ನಿಂದ ಮರುಸ್ಥಾಪಿಸಿ",
    aNityaFileSavedBefore: "ಹಿಂದೆ ಉಳಿಸಿದ .nitya ಫೈಲ್",
    about: "ಕುರಿತು",
    contact: "ಸಂಪರ್ಕ",
    termsOfUse: "ಬಳಕೆಯ ನಿಯಮಗಳು",
    thisApp: "ಈ ಆ್ಯಪ್",
    helpAndHowToUse: "ಸಹಾಯ ಮತ್ತು ಬಳಸುವ ವಿಧಾನ",
    addToHomeScreen: "ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ಗೆ ಸೇರಿಸಿ",
    nityaUpasana: "ನಿತ್ಯ ಉಪಾಸನಾ",
    notNow: "ಈಗ ಬೇಡ",
    scanWithTheCameraTo: "ತೆರೆಯಲು ಕ್ಯಾಮೆರಾದಿಂದ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ",
    close: "ಮುಚ್ಚಿ",
    whatToPrint: "‹ ಏನನ್ನು ಮುದ್ರಿಸಬೇಕು",
    printPdf: "ಮುದ್ರಿಸಿ / PDF",
    whatToPrint2: "ಏನನ್ನು ಮುದ್ರಿಸಬೇಕು",
    howToPrint: "ಹೇಗೆ ಮುದ್ರಿಸಬೇಕು",
    language: "ಭಾಷೆ",
    dhrupad2: 'ಧ್ರುಪದ (<span lang="mr">धृ</span>)',
    once2: "ಒಮ್ಮೆ",
    page: "ಪುಟ",
    printFont: "ಮುದ್ರಣದ ಅಕ್ಷರಶೈಲಿ",
    everyTextStartsOnA: 'ದೀರ್ಘ ಪಠ್ಯಗಳು ಹೊಸ ಪುಟದಲ್ಲಿ ಆರಂಭವಾಗುತ್ತವೆ; ಚಿಕ್ಕವು ಅದೇ ಪುಟದಲ್ಲಿ ಮುಂದುವರಿಯುತ್ತವೆ. ಕಾಗದ: <b class="prpaper">Letter</b>',
    coverAndClosingPage: "ಮುಖಪುಟ ಮತ್ತು ಕೊನೆಯ ಪುಟ",
    forLandscapePickItIn: "ಅಡ್ಡ ಮುದ್ರಣಕ್ಕೆ, Safari ಯ ಸಂವಾದದಲ್ಲೂ ಅದನ್ನೇ ಆರಿಸಿ.",
    pickA4PaperInSafari: 'Safari ಯ ಸಂವಾದದಲ್ಲೂ <span class="przp">A4</span> ಕಾಗದವನ್ನು ಆರಿಸಿ.',
    chromePrintsItBest: "Chrome ಇದನ್ನು ಪುಟ ಸಂಖ್ಯೆಗಳೊಂದಿಗೆ ಅತ್ಯುತ್ತಮವಾಗಿ ಮುದ್ರಿಸುತ್ತದೆ.",
    safariPrintsSmaller: "Safari ಸ್ವಲ್ಪ ಚಿಕ್ಕದಾಗಿ, ಪುಟ ಸಂಖ್ಯೆಗಳಿಲ್ಲದೆ ಮುದ್ರಿಸುತ್ತದೆ.",
    recommended: "ಶಿಫಾರಸು",
    readyPrintNow: "ಸಿದ್ಧ: ಈಗ ಮುದ್ರಿಸಿ",
    openInSafari: "Safari ಯಲ್ಲಿ ತೆರೆಯಿರಿ",
    copyLink: "ಲಿಂಕ್ ನಕಲಿಸಿ",
    printingDoesNotOpenFrom:
      "iPhone ನಲ್ಲಿ ಹೋಮ್ ಸ್ಕ್ರೀನ್ ಆ್ಯಪ್‌ನಿಂದ ಮುದ್ರಣ ತೆರೆಯುವುದಿಲ್ಲ. <b>Safari ಯಲ್ಲಿ ತೆರೆಯಿರಿ</b> ಒತ್ತಿ: ನಿಮ್ಮ ಆಯ್ಕೆಗಳು ಜೊತೆಗೆ ಹೋಗುತ್ತವೆ ಮತ್ತು ಮುದ್ರಣ ಅಲ್ಲಿ ಸಿದ್ಧವಾಗುತ್ತದೆ. Safari ತೆರೆಯದಿದ್ದರೆ, ಲಿಂಕ್ ನಕಲಿಸಿ Safari ಯಲ್ಲಿ ಅಂಟಿಸಿ.",
    thisBrowserDidNotOpen:
      'ಈ ಬ್ರೌಸರ್ ಮುದ್ರಣ ಸಂವಾದವನ್ನು ತೆರೆಯಲಿಲ್ಲ. ಬ್ರೌಸರ್‌ನ <b lang="en">Share</b> ಬಟನ್ ಒತ್ತಿ <b lang="en">Print</b> ಆರಿಸಿ. ಈ ಪುಟ ಬೇರೆ ಆ್ಯಪ್‌ನೊಳಗೆ ತೆರೆದಿದ್ದರೆ, <b>Safari ಯಲ್ಲಿ ತೆರೆಯಿರಿ</b> ಒತ್ತಿ: ನಿಮ್ಮ ಆಯ್ಕೆಗಳು ಜೊತೆಗೆ ಹೋಗುತ್ತವೆ.',
    nextHowToPrint: "ಮುಂದೆ: ಹೇಗೆ ಮುದ್ರಿಸಬೇಕು ›",
    print: "ಮುದ್ರಿಸಿ",
    home: "ಮುಖಪುಟ",
    listen: "ಜೊತೆ",
    library: "ಸಂಗ್ರಹ",
    vedicCalendar: "ಪಂಚಾಂಗ",
    smaller: " ಚಿಕ್ಕದು",
    larger: " ದೊಡ್ಡದು",
    allSettings: "ಎಲ್ಲ ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
    settings: "ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
    fontThemeLayout: "ಅಕ್ಷರಶೈಲಿ, ಥೀಮ್, ವಿನ್ಯಾಸ",
    defaultSize: "↺ ಮೂಲ ಗಾತ್ರ",
  },
  // Dates in the menu language (js/features/vedic-calendar.js)
  dates: {
    days: DAYS.kn,
    daysShort: ["ಭಾನು", "ಸೋಮ", "ಮಂಗಳ", "ಬುಧ", "ಗುರು", "ಶುಕ್ರ", "ಶನಿ"],
    months: MONTHS.kn,
    monthsShort: MONTHS.kn,
    /** @param {number} wd @param {number} d @param {number} m */
    day: function (wd, d, m) {
      return DAYS.kn[wd] + ", " + d + " " + MONTHS.kn[m];
    },
    /** @param {number} wd @param {number} d @param {number} m @param {number} y */
    dayYear: function (wd, d, m, y) {
      return DAYS.kn[wd] + ", " + d + " " + MONTHS.kn[m] + " " + y;
    },
    /** @param {number} m @param {number} y */
    monthYear: function (m, y) {
      return MONTHS.kn[m] + " " + y;
    },
    /** @param {number} d @param {number} m */
    from: function (d, m) {
      return " (" + d + " " + MONTHS.kn[m] + " ರಿಂದ)";
    },
    /** @param {number} m @param {number} wd */
    before: function (m, wd) {
      return " " + MONTHS.kn[m] + ", " + DAYS.kn[wd] + ", ";
    },
  },
  // The launch animation (js/features/launch.js): the first opening of the day
  launch: {
    skip: "ಮುಂದೆ ಹೋಗಲು ಟ್ಯಾಪ್ ಮಾಡಿ",
    // played again from the top bar's picture: the line under it, ✕, and its picture as a button
    again: "ಚಿತ್ರವನ್ನು ಪೂರ್ಣ ಪರದೆಯಲ್ಲಿ ನೋಡಲು ಅದನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ",
    close: "ಮುಚ್ಚಿ",
    picture: "ಚಿತ್ರವನ್ನು ಪೂರ್ಣ ಪರದೆಯಲ್ಲಿ ತೋರಿಸಿ",
  },
  // The language's own name, in its own letters: Settings → Menus and buttons (js/features/settings-panel.js)
  language: {
    name: "ಕನ್ನಡ",
  },
  // The Sankashti line on Home, its place and its dates (js/features/sankashti.js)
  sankashti: {
    name: "ಸಂಕಷ್ಟಿ ಚತುರ್ಥಿ",
    angName: "ಅಂಗಾರಕ ಸಂಕಷ್ಟಿ ಚತುರ್ಥಿ",
    /** @param {string} name */
    today: function (name) {
      return "ಇಂದು " + name;
    },
    /** @param {string} time */
    moonrise: function (time) {
      return "ಚಂದ್ರೋದಯ <b>" + time + "</b>";
    },
    /** @param {number} wd @param {number} d @param {number} m @param {number} y */
    day: function (wd, d, m, y) {
      return DAYS.kn[wd] + ", " + d + " " + MONTHS.kn[m] + (y ? " " + y : "");
    },
    /** @param {number} h @param {string} mi */
    time: function (h, mi) {
      return (h >= 20 || h < 4 ? "ರಾತ್ರಿ " : h >= 16 ? "ಸಂಜೆ " : "") + (((h + 11) % 12) + 1) + ":" + mi;
    },
    late: " (ಮಧ್ಯರಾತ್ರಿಯ ನಂತರ)",
    yourPlace: "ನಿಮ್ಮ ಸ್ಥಳ",
    /** @param {string} place */
    near: function (place) {
      return place + " ಹತ್ತಿರ";
    },
    /** @param {string} place */
    place: function (place) {
      return "ಸ್ಥಳ: " + place;
    },
    noGeo: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸ್ಥಳ ಲಭ್ಯವಿಲ್ಲ",
    noPlace: "ನಿಮ್ಮ ಸ್ಥಳ ಸಿಗಲಿಲ್ಲ",
  },
  // How long a text or a session takes to chant (js/features/routine-time.js, js/core/timing.js)
  time: {
    /** @param {number} n */
    min: function (n) {
      return n + " ನಿಮಿಷ";
    },
    /** @param {number} n */
    about: function (n) {
      return "ಸುಮಾರು " + n + " ನಿಮಿಷ";
    },
    /** @param {number} a @param {number} b */
    range: function (a, b) {
      return a + "–" + b + " ನಿಮಿಷ";
    },
    /** @param {number} n */
    aboutL: function (n) {
      return "ಸುಮಾರು " + n + " ನಿಮಿಷಗಳು";
    },
    /** @param {number} a @param {number} b */
    rangeL: function (a, b) {
      return a + " ರಿಂದ " + b + " ನಿಮಿಷಗಳು";
    },
    /** @param {string} s */
    left: function (s) {
      return s + " ಉಳಿದಿದೆ";
    },
    /** @param {string} s */
    total: function (s) {
      return "ಒಟ್ಟು " + s;
    },
    /** @param {string} s */
    learned: function (s) {
      return "ನಿಮ್ಮದೇ ವೇಗ, Follow ಕೇಳಿ ಕಲಿತದ್ದು (" + s + " ಕೇಳಿದೆ).";
    },
    /** @param {string} s */
    learning: function (s) {
      return "Follow ನಿಮ್ಮ ಪಠಣವನ್ನು ಇನ್ನೂ ಸ್ವಲ್ಪ ಕೇಳುವವರೆಗೆ ಸಮಯವನ್ನು ಅಂದಾಜಾಗಿ ತೋರಿಸಲಾಗುತ್ತದೆ (ಇಲ್ಲಿಯವರೆಗೆ " + s + "), ಅಥವಾ ವೇಗವನ್ನು ಆರಿಸಿ.";
    },
    range0: "Follow ನಿಮ್ಮ ಪಠಣವನ್ನು ಕೆಲವು ನಿಮಿಷ ಕೇಳುವವರೆಗೆ ಸಮಯವನ್ನು ಅಂದಾಜಾಗಿ ತೋರಿಸಲಾಗುತ್ತದೆ, ಅಥವಾ ವೇಗವನ್ನು ಆರಿಸಿ.",
    chosen: "ಸಮಯವನ್ನು ಇಲ್ಲಿ ಆರಿಸಿದ ವೇಗದಲ್ಲಿ ಎಣಿಸಲಾಗುತ್ತದೆ.",
    forgot: "ಮರೆತಿದೆ. ಸಮಯವನ್ನು ಮತ್ತೆ ಅಂದಾಜಾಗಿ ತೋರಿಸಲಾಗುತ್ತದೆ.",
    week: "ಪ್ರತಿ ದಿನದ ಸಮಯ, ಎಲ್ಲ ಹೊತ್ತುಗಳು",
    /** @param {string} s */
    aDay: function (s) {
      return "ದಿನಕ್ಕೆ " + s;
    },
  },
  // Wikipedia, named for screen readers (js/core/wiki.js wikiLabel)
  wiki: {
    mr: "ಮರಾಠಿ ವಿಕಿಪೀಡಿಯ",
    hi: "ಹಿಂದಿ ವಿಕಿಪೀಡಿಯ",
    en: "ಇಂಗ್ಲಿಷ್ ವಿಕಿಪೀಡಿಯ",
    kn: "ವಿಕಿಪೀಡಿಯ",
    te: "ತೆಲುಗು ವಿಕಿಪೀಡಿಯ",
    gu: "ಗುಜರಾತಿ ವಿಕಿಪೀಡಿಯ",
    tab: "ಹೊಸ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ತೆರೆಯುತ್ತದೆ",
  },
  // The words the site adds to a text (js/strings/en.js)
  text: {
    refrainWord: "ಧ್ರುಪದ",
    refrainHow: "(ಪ್ರತಿ ಚರಣದ ನಂತರ ಹೇಳಿ)",
    version: "ಪಾಠಭೇದ",
    // who sings, in a text marked with it: the switch under the heading (solo or group), the part this person sings,
    // and each turn's label (js/features/who-sings.js)
    who: {
      sing: "ಗಾಯನ",
      solo: "ಸೋಲೋ",
      group: "ಸಮೂಹ",
      part: "ನನ್ನ ಭಾಗ",
      lead: "ಗಾಯಕ",
      chorus: "ಕೋರಸ್",
      together: "ಎಲ್ಲರೂ",
    },
    refrainNote: "↻ ಧ್ರುಪದ",
    prev: "ಹಿಂದಿನ",
    next: "ಮುಂದಿನ",
    by: "ರಚನೆ :",
    // a name in a sentence, at {name}, so each language puts it where it goes
    attributed: "{name} ಅವರದೆಂದು ಹೇಳಲಾಗುತ್ತದೆ",
    also: "(ಇವರದೆಂದೂ ಹೇಳಲಾಗುತ್ತದೆ : {name})",
    compiledBy: "ಸಂಕಲನ :",
    traditional: "ಸಾಂಪ್ರದಾಯಿಕ",
    // the card at the top of a text with a recording: "Listen: Jagjit Singh" (js/text/content.js listenCards())
    listen: "ಕೇಳಿ",
    lang: { sa: "ಸಂಸ್ಕೃತ", mr: "ಮರಾಠಿ", hi: "ಹಿಂದಿ" },
  },
  // Play mode (js/features/play.js): a recording played here from a text's Listen card, on through a session
  play: {
    bar: "ಪ್ಲೇಯರ್",
    // one recording: what it does, with no count
    playingOne: "ನುಡಿಸುತ್ತಿದೆ",
    pausedOne: "ನಿಲ್ಲಿಸಲಾಗಿದೆ",
    /** @param {string} i @param {string} n */
    playing: function (i, n) {
      return n + " ರಲ್ಲಿ " + i + " ನುಡಿಸುತ್ತಿದೆ";
    },
    /** @param {string} i @param {string} n */
    paused: function (i, n) {
      return "ನಿಲ್ಲಿಸಲಾಗಿದೆ · " + n + " ರಲ್ಲಿ " + i;
    },
    /** @param {string} name */
    next: function (name) {
      return "ಮುಂದೆ: " + name;
    },
    last: "ಕೊನೆಯದು",
    prev: "ಹಿಂದಿನ",
    pause: "ನಿಲ್ಲಿಸಿ",
    resume: "ನುಡಿಸಿ",
    nextButton: "ಮುಂದಿನ",
    stop: "ಮುಗಿಸಿ",
    /** @param {string} who */
    here: function (who) {
      return "ಇಲ್ಲೇ ಕೇಳಿ: " + who;
    },
    stopped: "ಮುಗಿಸಲಾಗಿದೆ · ಮುಂದುವರಿಸಲು ▶ ಒತ್ತಿ",
    /** @param {string} names */
    skipped: function (names) {
      return "ಧ್ವನಿಮುದ್ರಣವಿಲ್ಲ, ಬಿಡಲಾಗಿದೆ: " + names;
    },
    /** @param {string} name */
    cant: function (name) {
      return name + " ಈಗ ನುಡಿಸಲಾಗುತ್ತಿಲ್ಲ: ಮುಂದಿನದಕ್ಕೆ ಹೋಗುತ್ತಿದೆ";
    },
    /** a text played alone, no next to go on to @param {string} name */
    cantOne: function (name) {
      return name + " ಈಗ ಇಲ್ಲಿ ನುಡಿಸಲಾಗುತ್ತಿಲ್ಲ";
    },
    locked: "ಫೋನ್ ಲಾಕ್ ಆದಾಗ ನಿಂತಿತು · ಮುಂದುವರಿಸಲು ▶ ಒತ್ತಿ",
    tap: "ಆರಂಭಿಸಲು ▶ ಒತ್ತಿ",
    /** @param {string} n */
    done: function (n) {
      return "ಎಲ್ಲ " + n + " ಧ್ವನಿಮುದ್ರಣಗಳು ಮುಗಿದವು";
    },
    noYouTube: "YouTube ತೆರೆಯಲಿಲ್ಲ: ಇಂಟರ್ನೆಟ್ ಆನ್ ಇದೆಯೇ?",
  },
};
