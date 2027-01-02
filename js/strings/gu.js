// @ts-check
// The menu words in Gujarati (ગુજરાતી), every part's under its name, as in js/strings/en.js (js/core/strings.js).
// Digits stay as they are (1, 2, 3): Gujarati menus on phones write them so.

import { DAYS, MONTHS } from "../core/words.js";
import { INITIALS_MAX, MAX_PROFILES } from "../store/profiles.js";
import { MAX_ADDED } from "../core/library.js";

/** "સવારે 7:45": the part of the day, then the time @param {number} h 0–23 @param {string} mi */
function clock(h, mi) {
  var part = h < 4 ? "રાત્રે" : h < 6 ? "વહેલી સવારે" : h < 12 ? "સવારે" : h < 16 ? "બપોરે" : h < 20 ? "સાંજે" : "રાત્રે";
  return part + " " + (((h + 11) % 12) + 1) + ":" + mi;
}

/** "1 પાઠ", "3 પાઠ" (one word for both) @param {number} n */
function texts(n) {
  return n + " પાઠ";
}

export default {
  // Backup and restore (js/features/backup.js)
  backup: {
    months: MONTHS.gu,
    never: "હજી સાચવ્યું નથી",
    /** @param {string} d */
    last: function (d) {
      return "છેલ્લે સાચવ્યું " + d;
    },
    saved: "બેકઅપ ફાઇલ સાચવી",
    shared: "બેકઅપ ફાઇલ તૈયાર છે",
    remindFirst: "તમારી સેટિંગ્સ અને દિનચર્યા ફક્ત આ ફોનમાં છે. ફોન વેબસાઇટ ડેટા ભૂંસી નાખે તો પણ બચે તે માટે, વખતોવખત બેકઅપ ફાઇલ સાચવો.",
    remindOwn:
      "તમારી દિનચર્યા હવે તમારી પોતાની છે, અને તે ફક્ત આ ફોનમાં છે. ઍપ કાઢી નાખો કે ફોન વેબસાઇટ ડેટા ભૂંસી નાખે તો પણ તે ન ખોવાય તે માટે બેકઅપ ફાઇલ સાચવો.",
    /** @param {string} d */
    remind: function (d) {
      return "તમારી છેલ્લી બેકઅપ ફાઇલ " + d + " ના રોજ સાચવી હતી. નવી સાચવવી છે?";
    },
    ask: "આ ફાઇલમાંથી પાછું લાવવું છે?",
    /** @param {string} d @param {string} v */
    from: function (d, v) {
      return d + " ના રોજ સાચવી" + (v ? " (આવૃત્તિ " + v + ")" : "") + ".";
    },
    inFile: "ફાઇલમાં છે તે લોકો: ",
    added: "આ ફોનમાં નવા: ",
    replaced: "ફાઇલની નકલથી બદલ્યું (સેટિંગ્સ અને દિનચર્યા): ",
    removed: "આ ફોનમાંથી કાઢ્યું: ",
    /** @param {string} n */
    then: function (n) {
      return "હવે પછી વાંચનાર: " + n + ".";
    },
    restore: "પાછું લાવો",
    cancel: "રદ કરો",
    ok: "બરાબર",
    done: "બેકઅપ ફાઇલમાંથી પાછું લાવ્યા",
    bad: "આ ફાઇલમાંથી પાછું લાવી શકાતું નથી",
    unsaved: "બેકઅપ આ ફોનમાં સાચવી શકાયો નહીં. ફરી પ્રયત્ન કરો, અથવા બેકઅપ ફાઇલ રાખી મૂકો.",
    problems: {
      "not-json": "આ નિત્ય ઉપાસના બેકઅપ ફાઇલ (.nitya) નથી.",
      "not-nitya": "આ નિત્ય ઉપાસના બેકઅપ ફાઇલ (.nitya) નથી.",
      newer: "આ ફાઇલ ઍપની નવી આવૃત્તિએ સાચવી છે. અપડેટ માટે તપાસો (સેટિંગ્સ → વિશે, આવૃત્તિની લીટી દબાવો) અને ફરી પ્રયત્ન કરો.",
      kind: "આ .nitya ફાઇલ પૂરો બેકઅપ નથી.",
      checksum: "સાચવ્યા પછી આ ફાઇલ બદલાઈ છે અથવા બગડી છે (તેનો ચેકસમ મળતો નથી), તેથી કંઈ પાછું લાવ્યા નથી.",
      empty: "આ બેકઅપમાં કોઈ નથી.",
      read: "ફાઇલ વાંચી શકાઈ નહીં.",
    },
  },
  // People on this phone: the badge and the profile sheet (js/features/profiles.js)
  profiles: {
    title: "કોણ વાંચે છે?",
    add: "વ્યક્તિ ઉમેરો",
    info: "દરેક જણ પોતાનું અક્ષરનું કદ, ભાષાઓ, થીમ અને દિનચર્યા આ ફોનમાં રાખે છે.",
    now: "હમણાં વાંચનાર",
    edit: "બદલો",
    addTitle: "વ્યક્તિ ઉમેરો",
    editTitle: "બદલો: ",
    name: "નામ",
    initials: "બેજ પરના અક્ષરો",
    initialsHint: INITIALS_MAX + " અક્ષરો સુધી. ખાલી રાખો તો નામમાંથી લેવાશે.",
    colour: "રંગ",
    save: "સાચવો",
    cancel: "રદ કરો",
    del: "આ વ્યક્તિને કાઢી નાખો",
    /** @param {string} n */
    ask: function (n) {
      return n + " ને કાઢી નાખવા છે? તેમની સેટિંગ્સ અને દિનચર્યા આ ફોનમાંથી નીકળી જશે. અગાઉ સાચવેલી બેકઅપ ફાઇલમાં તે હજી રહેશે.";
    },
    yes: "કાઢી નાખો",
    close: "બંધ કરો",
    empty: "કૃપા કરી નામ લખો.",
    taken: "આ ફોનમાં આ નામનું કોઈ પહેલેથી છે.",
    full: "ફક્ત " + MAX_PROFILES + " લોકો માટે જગ્યા છે.",
    /** @param {string} n */
    switched: function (n) {
      return "હમણાં વાંચનાર: " + n;
    },
    /** @param {string} n */
    deleted: function (n) {
      return n + " ને કાઢી નાખ્યા";
    },
    chip: "પ્રોફાઇલ: ",
    me: "હું",
  },
  // The Library by category and the categories sheet (js/features/library.js)
  library: {
    open: "વિભાગો બદલો",
    // Book order | A–Z at the top of the list
    order: "રચનાઓનો ક્રમ",
    bookOrder: "મૂળ ક્રમ",
    aToZ: "અકારાદિ",
    title: "વિભાગો",
    texts: "પાઠ",
    textsInfo: "દરેક પાઠ કયા વિભાગમાં હોય તે પસંદ કરો.",
    info: "અહીં વાંચનારા બધા માટે આ ફોનમાં રખાય છે, અને બેકઅપ ફાઇલોમાં સચવાય છે. પાઠના શબ્દો કદી બદલાતા નથી.",
    add: "વિભાગ ઉમેરો",
    rename: "નામ બદલો",
    addTitle: "વિભાગ ઉમેરો",
    renameTitle: "નામ બદલો: ",
    mrName: "મરાઠીમાં નામ",
    enName: "અંગ્રેજીમાં નામ",
    hint: "એક પૂરતું છે: તે જ બંને માટે વપરાશે.",
    save: "સાચવો",
    cancel: "રદ કરો",
    /** @param {string} n */
    reset: function (n) {
      return "મૂળ નામ વાપરો: " + n;
    },
    del: "આ વિભાગ કાઢી નાખો",
    builtIn: "મૂળથી છે: આ ફોનમાં નામ બદલી શકાય, કાઢી ન શકાય.",
    /** @param {string} n */
    ask: function (n) {
      return n + " કાઢી નાખવો છે? તેના પાઠ જે વિભાગોમાં હતા ત્યાં પાછા જશે.";
    },
    yes: "કાઢી નાખો",
    close: "બંધ કરો",
    empty: "કૃપા કરી નામ લખો.",
    taken: "બીજા વિભાગનું આ નામ પહેલેથી છે.",
    full: "તમારા પોતાના " + MAX_ADDED + " વિભાગો માટે જગ્યા છે.",
    /** @param {number} n */
    count: function (n) {
      return n === 0 ? "હજી પાઠ નથી (સંગ્રહમાં દેખાતો નથી)" : texts(n);
    },
    /** @param {string} t @param {string} c */
    moved: function (t, c) {
      return t + ": હવે " + c + " વિભાગમાં";
    },
    /** @param {string} t */
    catFor: function (t) {
      return t + ": વિભાગ";
    },
    /** @param {string} n */
    added: function (n) {
      return n + " ઉમેર્યો";
    },
    /** @param {string} n */
    renamed: function (n) {
      return "નામ બદલ્યું: " + n;
    },
    /** @param {string} n */
    deleted: function (n) {
      return n + " કાઢી નાખ્યો";
    },
  },
  // Home: the date, the sessions and their texts (js/features/today-card.js)
  today: {
    days: DAYS.gu,
    months: MONTHS.gu,
    sessions: { morning: "સવાર", afternoon: "બપોર", evening: "સાંજ" },
    tabs: "સમય",
    unset: "કંઈ નક્કી નથી",
    texts: texts,
    none: "કંઈ યોજેલું નથી",
    /** @param {string} s */
    empty: function (s) {
      return s + " માટે હજી કંઈ યોજેલું નથી. ";
    },
    add: "પાઠ ઉમેરો",
    edit: "બદલો",
    /** @param {string} s */
    editL: function (s) {
      return "દિનચર્યા બદલો: " + s;
    },
    end: "આજ",
    ended: "આ સમય પૂરો થયો",
    prev: "આગલો દિવસ",
    next: "પછીનો દિવસ",
    today: "આજે",
    tomorrow: "આવતીકાલે",
    yesterday: "ગઈકાલે",
    /** @param {number} n */
    later: function (n) {
      return n + " દિવસમાં";
    },
    /** @param {number} n */
    ago: function (n) {
      return n + " દિવસ પહેલાં";
    },
  },
  welcome: {
    title: "નિત્ય ઉપાસનામાં સ્વાગત",
    app: "નિત્ય ઉપાસના",
    what: "રોજના સ્તોત્રો, આરતીઓ અને મંત્રો. ઍપ ખોલતાં જ હમણાં શું બોલવું તે દેખાય છે.",
    facts: ["ઇન્ટરનેટ વિના ચાલે છે", "માહિતી તમારા ફોનમાં જ રહે છે", "ખાતું ખોલવાની જરૂર નથી", "તમારા પાઠ સાથે પંક્તિ બતાવે છે"],
    first: "પાઠ",
    second: "અને અંગ્રેજી",
    name: "તમારું નામ શું છે?",
    namePh: "તમારું નામ",
    nameNote: "તમારી દિનચર્યા અને છાપેલી નકલ પર દેખાશે. તે આ ફોનમાં જ રહે છે.",
    next: "આગળ",
    guest: "મહેમાન તરીકે આગળ વધો",
    back: "પાછળ",
    routine: "રોજની દિનચર્યા પસંદ કરો",
    routineNote: "તમારી પાસેના સમય પ્રમાણે પસંદ કરો. ગમે ત્યારે બદલી શકાય.",
    own: "તમે તમારી દિનચર્યા જાતે બનાવી છે: તે એમ જ રહેશે.",
    change: "ગમે ત્યારે બદલો",
    editTip: "સવાર કે સાંજની બાજુમાં: પાઠ ઉમેરો કે કાઢો",
    badgeTip: "ઉપરનો તમારો બેજ: દિનચર્યા કે નામ બદલો",
    start: "શરૂ કરો",
    /** @param {string} n */
    done: function (n) {
      return "સ્વાગત, " + n;
    },
  },

  // The routine builder and its Add texts picker (js/features/routine-builder.js)
  routine: {
    /** @param {string} n */
    title: function (n) {
      return n + " ની દિનચર્યા";
    },
    /** The first person's, while they are still named "Me" */
    mine: "મારી દિનચર્યા",
    sessions: { morning: "સવાર", afternoon: "બપોર", evening: "સાંજ" },
    sessionG: "સમય",
    modes: { fixed: "દરરોજ એક જ", weekday: "વારે વારે જુદું" },
    modeG: "કયા દિવસો",
    days: DAYS.gu,
    short: ["રવિ", "સોમ", "મંગળ", "બુધ", "ગુરુ", "શુક્ર", "શનિ"],
    dayG: "દિવસ",
    texts: texts,
    /** @param {string} s @param {number | null} d */
    what: function (s, d) {
      return d === null ? "દરરોજ " + s : this.days[d] + " " + s;
    },
    copy: "બીજા દિવસોમાં નકલ કરો…",
    /** @param {string} w */
    copyTo: function (w) {
      return w + ": આ યાદીની નકલ આમાં કરો:";
    },
    copyGo: "નકલ કરો",
    cancel: "રદ કરો",
    /** @param {string[]} d */
    copied: function (d) {
      return d.length ? d.join(", ") + " માં નકલ કરી" : "કોઈ દિવસ પસંદ કર્યો નથી";
    },
    /** @param {string} t */
    up: function (t) {
      return t + " ઉપર ખસેડો";
    },
    /** @param {string} t */
    down: function (t) {
      return t + " નીચે ખસેડો";
    },
    /** @param {string} t */
    remove: function (t) {
      return t + " કાઢો";
    },
    /** @param {string} t @param {number} i @param {number} n */
    moved: function (t, i, n) {
      return t + " હવે " + n + " માંથી " + i + " મા સ્થાને";
    },
    /** @param {string} t */
    removed: function (t) {
      return t + " કાઢ્યો";
    },
    /** @param {string} t @param {number} n */
    added: function (t, n) {
      return t + " ઉમેર્યો, " + n + " માંથી " + n + " મો";
    },
    /** @param {string} w */
    empty: function (w) {
      return w + ": હજી પાઠ નથી. શરૂ કરવા પાઠ ઉમેરો.";
    },
    hint: "કીબોર્ડ પર Alt+↑/↓ ખસેડે છે",
    add: "પાઠ ઉમેરો",
    /** @param {string} w */
    addTo: function (w) {
      return w + ": પાઠ ઉમેરો";
    },
    search: "શોધો (મરાઠી કે અંગ્રેજી)",
    none: "કંઈ મળ્યું નહીં",
    done: "થઈ ગયું",
    /** @param {number} n */
    found: function (n) {
      return n + " પાઠ મળ્યા";
    },
    /** @param {string} d */
    toFixed: function (d) {
      return d + ": આ યાદી હવે દરરોજ વપરાશે";
    },
    toWeek: "હવે અઠવાડિયાના દરેક દિવસની પોતાની યાદી હોઈ શકે",
    /** @param {string} d */
    fixAsk: function (d) {
      return d + ": આ યાદી દરરોજ વાપરવી છે? બીજા દિવસોની પોતાની યાદીઓ નીકળી જશે.";
    },
    fixGo: "દરરોજ વાપરો",
    bases: {
      short: "સંક્ષિપ્ત",
      daily: "દૈનિક",
      full: "પૂર્ણ",
      extended: "વિસ્તૃત",
    },
    baseG: "તૈયાર દિનચર્યા",
    baseInfo: {
      short: "સવારે અથર્વશીર્ષ અને રોજની આરતીઓ, સાંજે આરતીઓ",
      daily: "સવારે અથર્વશીર્ષ, પુરુષસૂક્ત, શ્રીસૂક્ત અને તે વારની આરતીઓ, સાંજે તે વારની આરતીઓ",
      full: "દૈનિક, સાથે દરેક વારના અષ્ટક અને સ્તોત્રો",
      extended: "પૂર્ણ, સાથે લઘુન્યાસ, શ્રીરુદ્ર, દુર્ગાસૂક્ત અને લાંબા સ્તોત્રો",
    },
    /** @param {number} a @param {number} b */
    perDay: function (a, b) {
      return "રોજ " + (a === b ? a : a + "–" + b) + " પાઠ";
    },
    /** @param {string} b */
    follow: function (b) {
      return "તમે " + b + " અનુસરો છો. તેમાં પછી ઉમેરાતા પાઠ તમને પણ મળશે.";
    },
    /** @param {string} b */
    own: function (b) {
      return b + " પરથી બનાવેલી તમારી પોતાની દિનચર્યા. તમે બનાવી તેવી જ રહેશે.";
    },
    /** @param {string} b */
    goBack: function (b) {
      return "ફરી " + b + " વાપરો";
    },
    /** @param {string} b */
    replaceAsk: function (b) {
      return "તમારી દિનચર્યાને બદલે " + b + " વાપરવી છે? તમારા ફેરફારો જશે.";
    },
    /** @param {string} b */
    use: function (b) {
      return b + " વાપરો";
    },
    /** @param {string} b */
    now: function (b) {
      return "હવે " + b + " દિનચર્યા";
    },
    /** Settings → Routine: the one followed @param {string} b */
    setting: function (b) {
      return b;
    },
    /** Settings → Routine: their own, and which it came from @param {string} b */
    ownSetting: function (b) {
      return "તમારી પોતાની, " + b + " પરથી";
    },
  },
  // The print builder's What step: Texts, Today, Routine (js/print/what.js)
  printWhat: {
    what: "શું છાપવું",
    search: "સંગ્રહમાં શોધો",
    all: "બધા પાઠ",
    selectAll: "બધું પસંદ કરો",
    clear: "સાફ કરો",
    none: "કોઈ પાઠ મળતો નથી",
    texts: texts,
    pick: "ઓછામાં ઓછો એક પાઠ પસંદ કરો",
    tabs: { texts: "સંગ્રહ", routine: "દિનચર્યા" },
    who: "દિનચર્યા",
    when: "ક્યારે",
    /** The day Home shows, when it is today @param {string} d the weekday */
    today: function (d) {
      return "આજે · " + d;
    },
    week: "આખું અઠવાડિયું",
    sessions: "સમય",
    allS: "બધું",
    order: "દરેક એક વાર, દિનચર્યાના ક્રમમાં",
    nothing: "પસંદ કરેલા દિવસો અને સમયે પાઠ નથી",
  },
  // The Vedic calendar: the line on Home, the calendar page, This week and 15 days (js/features/vedic-calendar.js)
  calendar: {
    clock: clock,
    /** "મંગળવાર 28 જુલાઈ" @param {number} wd @param {number} d @param {number} m */
    dayLabel: function (wd, d, m) {
      return DAYS.gu[wd] + " " + d + " " + MONTHS.gu[m];
    },
    open: " (પંચાંગ ખોલો)",
    sunrise: "સૂર્યોદય",
    sunset: "સૂર્યાસ્ત",
    noRise: "આ દિવસે ચંદ્રોદય નથી",
    /** @param {number} d @param {string} time */
    until: function (d, time) {
      return (d >= 0 ? DAYS.gu[d] + " " : "") + time + " સુધી";
    },
    amanta: "અમાંત",
    today: "આજે",
    loc: "મારું સ્થાન વાપરો",
    // Home, where the time zone names no city: the card's place, a tap uses the phone's location
    noLoc: "પંચાંગ જોવા તમારું સ્થાન વાપરો",
    pic: "ચિત્ર આખા પડદે બતાવો",
    prev: "આગલો મહિનો",
    nextM: "પછીનો મહિનો",
    thisMonth: "આ મહિને",
    key: ["શુક્લ પક્ષ", "કૃષ્ણ પક્ષ", "પૂનમ", "અમાસ"],
    keyNote: "સૂર્યોદય વખતની તિથિ · + પછીના સૂર્યોદય પહેલાં શરૂ થઈ પૂરી થતી (ક્ષય) તિથિ",
    vriddhi: "આગલા દિવસની જ તિથિ (વૃદ્ધિ)",
    kshaya: "ક્ષય તિથિ: ",
    near: "સૂર્યોદયની ઘણી નજીક: છાપેલા પંચાંગમાં બાજુની તિથિ હોઈ શકે.",
    /** @param {string} p */
    note: function (p) {
      return "આ ફોન પર " + p + " માટે ગણ્યું છે. વિગતો જોવા કોઈ દિવસ દબાવો.";
    },
    /** @param {number} d @param {number} m @param {string} what */
    showing: function (d, m, what) {
      return d + " " + MONTHS.gu[m] + ": " + what;
    },
    week: "આ અઠવાડિયે",
    /** Home's Coming up (#upw): the next three from the day shown */
    coming: "આવતા દિવસોમાં",
    day: "દિવસ",
    month: "મહિનો",
    up: "15 દિવસ",
    prevDay: "આગલો દિવસ",
    nextDay: "પછીનો દિવસ",
    prevU: "આગલા 15 દિવસ",
    nextU: "પછીના 15 દિવસ",
    todayB: "આજ",
    view: "બતાવો",
    upTitle: "પછીના 15 દિવસ",
    nextWeek: "આવતું અઠવાડિયું",
    uYesterday: "ગઈકાલે",
    /** @param {number} n */
    uAgo: function (n) {
      return n + " દિવસ પહેલાં";
    },
    uToday: "આજે",
    uTomorrow: "આવતીકાલે",
    /** @param {number} n */
    uIn: function (n) {
      return n + " દિવસમાં";
    },
    /** @param {number} a @param {number} b */
    uDays: function (a, b) {
      return "દિવસ " + a + (a === b ? "" : "–" + b);
    },
    /** @param {string} d */
    uUntil: function (d) {
      return d + " સુધી";
    },
    uNone: "આ દિવસોમાં કંઈ નોંધ્યું નથી.",
    kinds: { fest: "તહેવારો", sk: "સંકષ્ટી", pradosh: "પ્રદોષ", hol: "રજાઓ" },
    /** Settings: the public holidays Home's Coming up shows (P.hol), by the groups of content/holidays.json */
    holHome: "રજાઓ બતાવો",
    groups: { us: "અમેરિકા", in: "ભારત", mh: "મહારાષ્ટ્ર", ka: "કર્ણાટક" },
  },
  // The top bar (js/features/bars.js)
  bar: {
    /** @param {string} t */
    home: function (t) {
      return "મુખ્ય પાનું: " + t;
    },
    find: "પાઠ કે લીટી શોધો",
  },
  // The bottom bar's Prev and Next (js/features/bottom-bar.js)
  listen: {
    download: "ડાઉનલોડ કરો",
    notNow: "હમણાં નહીં",
    /** @param {string} mb */
    ask: function (mb) {
      return "‘સાથે’ પાઠ સાંભળીને તે ક્યાં ચાલે છે તે બતાવે છે. પહેલી વાર " + mb + " MB ડાઉનલોડ થશે (Wi-Fi સારું). સાંભળેલું આ ફોનમાં જ રહે છે.";
    },
    downloading: "‘સાથે’ ડાઉનલોડ થાય છે…",
    starting: "‘સાથે’ શરૂ થાય છે…",
    listening: "સાંભળે છે…",
    /** @param {string} t  the text's title, as HTML */
    following: function (t) {
      return "હમણાં: " + t;
    },
    stop: "થોભો",
    close: "બંધ કરો",
    noMic: "‘સાથે’ માટે માઇક્રોફોન જોઈએ. ફોનના સેટિંગ્સમાં આ સાઇટને મંજૂરી આપો, પછી ફરી પ્રયાસ કરો.",
    offline: "ઇન્ટરનેટ નથી. ‘સાથે’ એક જ વાર ડાઉનલોડ થાય છે; ઇન્ટરનેટ હોય ત્યારે ફરી પ્રયાસ કરો.",
    failed: "આ ફોનમાં ‘સાથે’ શરૂ ન થઈ શક્યું.",
    /** @param {string} n  minutes */
    idle: function (n) {
      return "‘સાથે’ બંધ થયું: " + n + " મિનિટ સુધી જાપ સંભળાયો નહીં. ફરી શરૂ કરવા ‘સાથે’ દબાવો.";
    },
    gpu: "‘સાથે’: ઝડપી રીત",
    gpuNote: "લગભગ ૩ ગણું ઝડપી, બેટરી ઓછી વાપરે",
    gpuBadge: "ઝડપી",
    cpu: "‘સાથે’: સામાન્ય રીત",
    cpuNote: "દરેક ફોન પર ચાલે, બેટરી વધુ વાપરે",
    cpuBadge: "સામાન્ય",
    fastFailed: "આ ફોન પર ઝડપી રીત ચાલી નહીં",
    fastFailedNote: "તેના બદલે સામાન્ય રીત વપરાય છે. અહેવાલ મોકલવાથી અહીં ઝડપી રીત ચાલુ કરવામાં મદદ મળશે.",
    shareReport: "અહેવાલ મોકલો",
    reportCopied: "અહેવાલ કૉપિ થયો",
    // Settings → About → Follow: how Follow went the last few times (js/features/follow-report.js)
    followReportNote: "આ ફોન પર જ રહે છે. મોકલવા ટૅપ કરો.",
    // the row's title is the link that shares: the title seen, Share heard first
    shareLink: '<span class="sr">મોકલો: </span>‘સાથે’ કેવું ચાલ્યું',
    gpuFailed: "આ ફોન પર ઝડપી રીત ચાલી નહીં. સામાન્ય રીતે આગળ વધવા ઍપ ફરી શરૂ કરો.",
    stuck: "‘સાથે’ જવાબ આપતું બંધ થયું. તેને ફરી શરૂ કરવા ઍપ ફરી શરૂ કરો.",
    noSound: "માઇક્રોફોનમાંથી અવાજ આવતો નથી. ‘ફરી શરૂ કરો’ દબાવો. ફરી એવું થાય તો ઍપ પૂરી બંધ કરો (ઉપર સરકાવીને) અને ફરી ખોલો.",
    restart: "ફરી શરૂ કરો",
    again: "‘સાથે’ શરૂ થવા તૈયાર છે.",
    start: "શરૂ કરો",
    stalled: "ડાઉનલોડ અટકી ગયું. ઇન્ટરનેટ તપાસીને ફરી પ્રયાસ કરો; આવેલો ભાગ સાચવેલો છે.",
    /** @param {string} mb */
    noSpace: function (mb) {
      return "આ ફોનમાં પૂરતી જગ્યા નથી: ‘સાથે’ને લગભગ " + mb + " MB વધુ જોઈએ. થોડી જગ્યા ખાલી કરીને ફરી પ્રયાસ કરો.";
    },
    dlTitle: "આ ફોનમાં રાખો",
    /** @param {string} mb */
    dlOn: function (mb) {
      return "ડાઉનલોડ થયેલું · " + mb + " MB";
    },
    /** @param {string} mb */
    dlOff: function (mb) {
      return "ડાઉનલોડ નથી થયું · " + mb + " MB";
    },
    /** @param {string} p  percent */
    dlBusy: function (p) {
      return "ડાઉનલોડ થાય છે… " + p + "%";
    },
    memTitle: "હમણાં મેમરી વપરાય છે",
    memNote: "હમણાં વપરાશમાં. 2 મિનિટ પછી જાતે ખાલી થાય છે.",
    memUse: "‘સાથે’ સાંભળે ત્યારે વપરાશમાં",
    stopFirst: "આ બદલવા પહેલાં ‘સાથે’ બંધ કરો.",
    askRemove: "‘સાથે’નું ડાઉનલોડ કાઢી નાખવું છે?",
    /** @param {string} mb */
    askRemoveText: function (mb) {
      return "આથી આ ફોનમાં " + mb + " MB ખાલી થશે. હવે પછી ‘સાથે’ દબાવશો ત્યારે ફરી ડાઉનલોડ કરતાં પહેલાં તે પૂછશે.";
    },
    remove: "કાઢી નાખો",
    askDownload: "‘સાથે’ હમણાં ડાઉનલોડ કરવું છે?",
    /** @param {string} mb */
    askDownloadText: function (mb) {
      return mb + " MB, આ ફોનમાં સાચવાશે જેથી ‘સાથે’ રાહ જોયા વિના શરૂ થાય. Wi-Fi સારું.";
    },
    askFree: "‘સાથે’ની મેમરી ખાલી કરવી છે?",
    askFreeText: "ડાઉનલોડ આ ફોનમાં જ રહેશે. હવે પછી ‘સાથે’ દબાવશો ત્યારે શરૂ થવામાં થોડી સેકંડ વધુ લાગશે.",
    freeMemory: "મેમરી ખાલી કરો",
    cancel: "રદ કરો",
    freed: "‘સાથે’ની મેમરી ખાલી થઈ",
    /** @param {string} mb */
    removed: function (mb) {
      return "ડાઉનલોડ કાઢી નાખ્યું · " + mb + " MB ખાલી";
    },
    doneDownload: "‘સાથે’ ડાઉનલોડ થયું",
    checkTitle: "આ ફોનમાં ‘સાથે’ તપાસો",
    /** @param {string} n  minutes */
    checkNote: function (n) {
      return "લગભગ " + n + " મિનિટ લાગશે.";
    },
    /** @param {string} mb */
    checkNeeds: function (mb) {
      return "પહેલાં " + mb + " MB ડાઉનલોડ કરવું પડશે.";
    },
    checkGo: "ડાઉનલોડ કરીને તપાસો",
    /** @param {string} n  the step @param {string} m  of how many */
    checking: function (n, m) {
      return "તપાસી રહ્યા છીએ… " + m + " માંથી " + n;
    },
    checkKeepOpen: "ઍપ જાતે ફરી શરૂ થશે. કૃપા કરીને તેને ખુલ્લી રાખો.",
    checkDone: "તપાસ પૂરી થઈ",
    checkThanks: "આભાર! કૃપા કરીને પરિણામ મોકલો.",
    shareResults: "પરિણામ મોકલો",
    resultsCopied: "પરિણામ કૉપિ થયું",
    checkShown: "‘સાથે’ની તપાસ હવે નીચે ઉપલબ્ધ છે.",
  },
  bottomBar: {
    prev: "‹ પાછળ",
    next: "આગળ ›",
  },
  // A piece's fold button (js/core/apply.js)
  fold: {
    open: "આ ભાગ બતાવો",
    fold: "આ ભાગ વાળી દો",
  },
  // The reading sheet (js/features/reading-sheet.js) and Settings → Languages (js/features/languages.js)
  languages: {
    both: "બંને",
    second: "+ બીજી ભાષા",
    none: "કોઈ નહીં",
    simple: "સરળ",
    scholarly: "શાસ્ત્રીય",
    refrain: "↻ ધ્રુવપદ",
    close: "બંધ કરો",
    reset: "અક્ષરનું કદ મૂળ કરો",
    /** @param {string} pct */
    size: function (pct) {
      return "અક્ષરનું કદ " + pct + "%";
    },
  },
  // Dhrupad once or after every verse (js/features/dhrupad-button.js)
  dhrupad: {
    once: "ધ્રુપદ એક વાર બતાવ્યું",
    every: "દરેક કડી પછી ધ્રુપદ",
  },
  // Settings (js/features/settings-panel.js)
  settings: {
    /** @param {string} why */
    failed: function (why) {
      return "ફેરફાર પૂરો થઈ શક્યો નહીં (" + why + ")";
    },
  },
  // The full-screen picture (js/features/picture-viewer.js)
  pictureViewer: {
    hint: "મોટું કરવા બે આંગળીથી પહોળું કરો અથવા બે વાર દબાવો",
  },
  // The Books tab's clouds (js/features/pdfs.js)
  pdfs: {
    saved: "આ ફોનમાં સાચવ્યું",
    online: "ફક્ત ઑનલાઇન",
  },
  // Offline use and Check for updates (js/features/offline.js): Settings → About
  offline: {
    state: {
      idle: "ઑફલાઇન માટે તૈયાર",
      save: "ઑફલાઇન માટે સાચવે છે…",
      off: "સાચવેલી નકલ વપરાય છે",
    },
    // the version line in Settings → About: what Check for updates found (under the version), and the round
    // button's name in each state
    update: {
      check: "અપડેટ માટે તપાસો",
      busy: "નવી આવૃત્તિ શોધે છે…",
      ok: "તમારી પાસે સૌથી નવી આવૃત્તિ છે",
      off: "ઇન્ટરનેટ નથી · ફરી પ્રયત્ન માટે દબાવો",
      restart: "સચવાઈ ગઈ. ઍપ બંધ કરીને ફરી ખોલો",
      failed: "નવી આવૃત્તિ સચવાઈ નહીં · ફરી પ્રયત્ન માટે દબાવો",
    },
    button: {
      check: "અપડેટ માટે તપાસો",
      busy: "તપાસે છે…",
      ok: "ફરી તપાસો",
      off: "ફરી પ્રયત્ન કરો",
      restart: "અપડેટ કેવી રીતે પૂરું કરવું",
      failed: "ફરી પ્રયત્ન કરો",
    },
    version: "આવૃત્તિ",
    how: "કેવી રીતે?",
    // How? after an update saved on Safari, iPhone or iPad: how to close the app and open it again, for each device
    finish: {
      title: "અપડેટ પૂરું કરો",
      /** @param {string} v the new version ("1.39.3") */
      saved: function (v) {
        return "આવૃત્તિ " + v + " આ ઉપકરણ પર સચવાઈ ગઈ";
      },
      device: "તમારું ઉપકરણ",
      kept: "તમારી સેટિંગ્સ જેમ છે તેમ રહેશે.",
      ok: "સમજાયું",
      close: "બંધ કરો",
      iphone: {
        s1: "સ્ક્રીનના તળિયેથી ઉપર સરકાવીને થોભો",
        h1: "ખુલ્લી ઍપ બાજુબાજુમાં દેખાશે.",
        s2: "આ ઍપને ઉપર સરકાવીને બંધ કરો",
        h2: "અથવા સાઇટ ત્યાં ખુલ્લી હોય તો Safari. કંઈ ખોવાતું નથી.",
        s3: "હોમ સ્ક્રીન પર તેનું આઇકન દબાવો",
        h3: "તે નવી આવૃત્તિ સાથે ખૂલશે.",
      },
      ipad: {
        s1: "સ્ક્રીનના તળિયેથી ઉપર સરકાવીને થોભો",
        h1: "હોમ બટનવાળા iPad પર તેને બે વાર દબાવો.",
        s2: "આ ઍપને ઉપર સરકાવીને બંધ કરો",
        h2: "અથવા સાઇટ ત્યાં ખુલ્લી હોય તો Safari. કંઈ ખોવાતું નથી.",
        s3: "હોમ સ્ક્રીન પર તેનું આઇકન દબાવો",
        h3: "તે નવી આવૃત્તિ સાથે ખૂલશે.",
      },
      mac: {
        s1: "બંધ કરવા ⌘Q દબાવો",
        h1: "Safari, અથવા Dock માં ઉમેરી હોય તો આ ઍપ.",
        s2: "તેને ફરી ખોલો",
        h2: "Dock માંથી, અથવા Safari ખોલીને આ સાઇટ.",
      },
    },
    usingSaved: "ઇન્ટરનેટ નથી. સાચવેલી નકલ વાપરીએ છીએ.",
    loading: "નવી આવૃત્તિ, ખૂલે છે…",
    notSaved: "નવી આવૃત્તિ સચવાઈ શકી નહીં. આ જ આવૃત્તિ વપરાશમાં રહેશે.",
    notSavedWhy: "અપડેટ સચવાયું નહીં",
    /** @param {string} v the new version ("v1.37.17") */
    reopen: function (v) {
      return "આવૃત્તિ " + v + " સચવાઈ ગઈ. પૂરું કરવા ઍપ બંધ કરીને ફરી ખોલો.";
    },
  },
  // Search and Recent (js/features/search.js)
  search: {
    /** @param {string} name */
    remove: function (name) {
      return "કાઢો: " + name;
    },
    nothing: "કંઈ મળ્યું નહીં",
    /** @param {number} n -1: 40 or more */
    lines: function (n) {
      return (n < 0 ? "40 કે વધુ" : n) + " પરિણામ";
    },
    /** @param {number} t @param {number} n the lines; -1: 40 or more */
    both: function (t, n) {
      return texts(t) + " અને " + (n < 0 ? "40 કે વધુ" : n) + " લીટી";
    },
    texts: "પાઠ",
    linesHead: "લીટીઓ",
  },
  install: {
    what: "રોજની ઉપાસના: વેદમંત્રો, આરતીઓ, અષ્ટકો અને પંચાંગ. ઇન્ટરનેટ વિના પણ ચાલે છે.",
    install: "ઍપ ઇન્સ્ટોલ કરો",
    installDesk: "આ કમ્પ્યુટર પર ઇન્સ્ટોલ કરો",
    oneTap: "એક ટૅપમાં બીજી ઍપની જેમ હોમ સ્ક્રીન પર આવી જાય છે. મફત: ઍપ સ્ટોર નહીં, સાઇન-ઇન નહીં.",
    orMenu: "અથવા બ્રાઉઝરના મેનુમાંથી",
    add: "હોમ સ્ક્રીન પર ઉમેરો",
    addMac: "Dock માં ઉમેરો",
    steps: {
      ios26: [
        'નીચે સરનામાં પટ્ટીમાં {more} દબાવો (અથવા {share} <b lang="en">Share</b> દેખાય તો તે)',
        '{share} <b lang="en">Share</b> દબાવો',
        'નીચે સરકાવી <b lang="en">Add to Home Screen</b> દબાવો (અથવા પહેલાં <b lang="en">View More</b>)',
        '<b lang="en">Open as Web App</b> ચાલુ રાખી <b lang="en">Add</b> દબાવો',
      ],
      ios: ["સ્ક્રીનની નીચે {share} દબાવો", 'નીચે સરકાવી <b lang="en">Add to Home Screen</b> દબાવો', 'ઉપર જમણે <b lang="en">Add</b> દબાવો'],
      ipad: ["ઉપર જમણે {share} દબાવો", '<b lang="en">Add to Home Screen</b> દબાવો', '<b lang="en">Add</b> દબાવો'],
      iosBrowser: ["ઉપર જમણે, સરનામા પાસે {share} દબાવો", '<b lang="en">Add to Home Screen</b> દબાવો (ન દેખાય તો નીચે સરકાવો)', '<b lang="en">Add</b> દબાવો'],
      android: ["ઉપર જમણે {menu} દબાવો", '<b lang="en">Install app</b> કે <b lang="en">Add to Home screen</b> દબાવો', '<b lang="en">Install</b> દબાવો'],
      samsung: ["નીચે જમણે {lines} દબાવો", '<b lang="en">Add page to</b>, પછી <b lang="en">Home screen</b> દબાવો', '<b lang="en">Add</b> દબાવો'],
      androidFirefox: ["ઉપર જમણે {menu} દબાવો", '<b lang="en">Add app to Home screen</b> દબાવો', '<b lang="en">Add</b> દબાવો'],
      desktop: ["સરનામા પટ્ટીના જમણા છેડે ઇન્સ્ટોલ ચિહ્ન ક્લિક કરો, અથવા બ્રાઉઝરનું મેનુ ખોલો", '<b lang="en">Install</b> ક્લિક કરો'],
      mac: ['મેનુ બારમાં <b lang="en">File</b> અથવા Safari ટૂલબારમાં {share} ક્લિક કરો', '<b lang="en">Add to Dock…</b>, પછી <b lang="en">Add</b> ક્લિક કરો'],
    },
    safariFirst: "પહેલાં આ પાનું Safari માં ખોલો",
    safariWhy: "આ ઍપનું પોતાનું બ્રાઉઝર હોમ સ્ક્રીન પર ઍપ ઉમેરી શકતું નથી. Safari થોડા ટૅપમાં ઉમેરે છે.",
    safariOld: '⋯ કે હોકાયંત્ર ચિહ્ન દબાવી <b lang="en">Open in Safari</b> પસંદ કરો. અથવા લિંક કૉપિ કરી Safari માં પેસ્ટ કરો.',
    openSafari: "Safari માં ખોલો",
    chromeFirst: "પહેલાં આ પાનું Chrome માં ખોલો",
    chromeWhy: "આ ઍપનું પોતાનું બ્રાઉઝર ઍપ ઇન્સ્ટોલ કરી શકતું નથી. Chrome એક ટૅપમાં કરે છે.",
    openChrome: "Chrome માં ખોલો",
    copy: "લિંક કૉપિ કરો",
    copied: "લિંક કૉપિ થઈ: બ્રાઉઝરની સરનામા પટ્ટીમાં પેસ્ટ કરો",
    firefox: "Firefox ઍપ ઇન્સ્ટોલ કરી શકતું નથી. આ પાનું Chrome, Edge કે Safari માં ખોલો, અથવા નીચેના કોડથી ફોનમાં લો.",
    phone: "ફોનમાં જોઈએ છે?",
    phoneHow: "ફોનનો કૅમેરા આ કોડ સામે ધરો: એ ફોન માટેનાં પગલાં સાથે આ જ પાનું ખૂલશે.",
    done: "હોમ સ્ક્રીન પર આવી ગયું",
    doneHow: "ત્યાંથી ખોલો: ઇન્ટરનેટ વિના પણ ચાલે છે.",
    added: "મેં ઉમેર્યું",
    addedHow: "હવે હોમ સ્ક્રીન પરના તેના ચિહ્નથી ખોલો. તમારું નામ અને ઉપાસનાક્રમ ત્યાં નક્કી કરો.",
    later: "હમણાં નહીં, બ્રાઉઝરમાં જ વાંચો",
    close: "બંધ કરો",
  },
  // Share (js/features/share.js): the message for the group chat
  share: {
    tip: "\nલિંક ખોલો: ઍપ ફોનમાં કેવી રીતે લેવી તે ત્યાં જ બતાવે છે.",
    /** @param {string} title */
    plain: function (title) {
      return title;
    },
    copied: "સંદેશની નકલ થઈ",
  },
  // Print (js/features/print.js): the Print pop-up in the menu language, the printout's own words in its language
  print: {
    langs: {
      mr: "મરાઠી",
      kn: "કન્નડ",
      te: "તેલુગુ",
      gu: "ગુજરાતી",
      en: "અંગ્રેજી",
    },
    portrait: "ઊભું",
    landscape: "આડું",
    both: "બંને",
    /** @param {string} l1 @param {string} l2 */
    stacked: function (l1, l2) {
      return "ઊભું: ઉપર " + l1 + ", નીચે " + l2;
    },
    side: "આડું, બાજુ બાજુમાં",
    preview: "પહેલા પાનાની ઝલક",
    /** @param {string} paper */
    use: function (paper) {
      return paper + " વાપરો";
    },
    cancel: "રદ કરો",
    linkCopied: "લિંકની નકલ થઈ: તેને Safari માં ચોંટાડો",
    gone: "પસંદ કરેલા પાઠ હવે સંગ્રહમાં નથી: ફરી પસંદ કરો.",
    /** @param {number} m @param {number} y */
    cover: function (m, y) {
      return "નિત્ય ઉપાસના · " + MONTHS.gu[m] + " " + y;
    },
    week: "અઠવાડિયું એક નજરે",
    contents: "અનુક્રમણિકા",
    /** @param {number} n */
    about: function (n) {
      return "આશરે " + n + (+n === 1 ? " પાનું" : " પાનાં");
    },
    onceHint: "સૌથી ઓછાં પાનાં: ધ્રુપદ ઉપર એક વાર.",
    /** @param {number} n */
    everyHint: function (n) {
      return +n > 0 ? "ગવાય તેમ: ‘એક વાર’ કરતાં આશરે " + n + (+n === 1 ? " પાનું" : " પાનાં") + " વધુ." : "ગવાય તેમ દરેક કડી પછી ધ્રુપદ.";
    },
    upHint: "એક ભાષા માટે શ્રેષ્ઠ: પાને સૌથી વધુ લખાણ.",
    /** @param {number} n */
    landHint: function (n) {
      return +n > 0 ? "મોટી પંક્તિઓ: આશરે " + n + (+n === 1 ? " પાનું" : " પાનાં") + " વધુ." : "મોટી, પહોળી પંક્તિઓ.";
    },
    /** @param {string} l2 */
    sideHint: function (l2) {
      return "દરેક પંક્તિની બાજુમાં તેની " + l2 + " પંક્તિ, મેળમાં.";
    },
    // the cover and the closing page of a printout of more than one text (js/print/write.js)
    /** How many texts @param {number} n */
    texts: function (n) {
      return n + " પાઠ";
    },
    sources: "સ્ત્રોત",
    /** The day it was printed @param {string} d */
    printed: function (d) {
      return "મુદ્રણ: " + d;
    },
  },
  // The page's own words (index.html: data-w="page.…"); {icon} is the icon written in the page
  // Go to (js/features/where.js): the top bar's title in a long text or a session, and its sheet (#goto)
  goto: {
    title: "અહીં જાઓ",
    here: "તમે અહીં છો",
    /** @param {string} where  the text and the places the reading is in */
    open: function (where) {
      return "અહીં જાઓ: " + where;
    },
    /** @param {string} name  a heading or a text of the session */
    more: function (name) {
      return name + " માંનાં સ્થાનો બતાવો";
    },
    /** @param {string} n  the verse number typed */
    none: function (n) {
      return "શ્લોક " + n + " અહીં નથી";
    },
  },
  page: {
    appAddToHomeScreen: 'ઍપ<span class="sr"> (હોમ સ્ક્રીન પર ઉમેરો)</span>',
    share: "શેર કરો",
    qrCode: 'QR<span class="sr"> કોડ</span>',
    help: "મદદ",
    back: "પાછળ",
    chants: "પાઠ",
    books: "પુસ્તકો",
    recent: "તાજેતરના",
    clear: "સાફ કરો",
    nothingFound: "કંઈ મળ્યું નહીં",
    nothingHint: "ઓછા અક્ષરો અથવા જુદી જોડણી અજમાવો. મરાઠી અને અંગ્રેજી, બંને અક્ષરો ચાલે છે.",
    reading: "વાંચન",
    goTo: "અહીં જાઓ",
    verseNumber: "શ્લોક ક્રમાંક",
    go: "જાઓ",
    screen: "પડદો",
    more: "તમે",
    preview: "ઝલક",
    languageAndText: "ભાષા અને પાઠ",
    mainLanguage: "મુખ્ય ભાષા",
    largeText: "મોટા અક્ષર",
    secondLanguage: "બીજી ભાષા",
    smallerUnderEachLine: "નાના, દરેક લીટી નીચે",
    show: "બતાવો",
    textSize: "અક્ષરનું કદ",
    textFont: "અક્ષરની શૈલી",
    traditional: "પરંપરાગત",
    modern: "આધુનિક",
    bold: "ઘાટા",
    dhrupad: "ધ્રુપદ",
    once: "એક વાર",
    everyVerse: "દરેક કડી",
    layout: "ગોઠવણ",
    n1Column: "1 સ્તંભ",
    n2Columns: "2 સ્તંભ",
    menusAndButtons: "મેનુ અને બટન",
    theme: "થીમ",
    auto: "આપમેળે",
    light: "આછું",
    sepia: "સેપિયા",
    dark: "ઘેરું",
    highContrast: "વધુ કૉન્ટ્રાસ્ટ",
    // Settings → Reading: a recording played here or in YouTube (js/features/play.js)
    recordings: "રેકોર્ડિંગ",
    playInApp: "ઍપમાં જ વગાડો",
    playInAppHint: "રેકોર્ડિંગ અહીં જ, રચનાની ઉપર વાગે છે. બંધ હોય તો રેકોર્ડિંગ દેખાતાં નથી",
    keepScreenOn: "પડદો ચાલુ રાખો",
    afterLastTouch: "છેલ્લા સ્પર્શ પછી, મિનિટ",
    chantingPace: "પાઠની ગતિ",
    paceHint: "પાઠ અને સમય માટે લાગતો સમય",
    paceAuto: "આપમેળે",
    paceQuick: "ઝડપી",
    paceSteady: "મધ્યમ",
    paceSlow: "ધીમી",
    paceForget: "શીખેલી ગતિ ભૂલી જાઓ",
    off: "બંધ",
    profile: "પ્રોફાઇલ",
    backup: "બેકઅપ",
    thisBrowserCanTSave: "આ બ્રાઉઝર અહીં સાચવી શકતું નથી. બંધ કરતાં પહેલાં બેકઅપ ફાઇલ સાચવો.",
    whoIsReading: "કોણ વાંચે છે",
    routine: "દિનચર્યા",
    theTextsForEachSession: "દરેક સમયના પાઠ, ક્રમમાં",
    saveABackupFile: "બેકઅપ ફાઇલ સાચવો",
    restoreFromAFile: "ફાઇલમાંથી પાછું લાવો",
    aNityaFileSavedBefore: "અગાઉ સાચવેલી .nitya ફાઇલ",
    about: "વિશે",
    contact: "સંપર્ક",
    termsOfUse: "ઉપયોગની શરતો",
    thisApp: "આ ઍપ",
    helpAndHowToUse: "મદદ અને વાપરવાની રીત",
    addToHomeScreen: "હોમ સ્ક્રીન પર ઉમેરો",
    nityaUpasana: "નિત્ય ઉપાસના",
    notNow: "હમણાં નહીં",
    scanWithTheCameraTo: "ખોલવા કૅમેરાથી સ્કૅન કરો",
    close: "બંધ કરો",
    whatToPrint: "‹ શું છાપવું",
    printPdf: "છાપો / PDF",
    whatToPrint2: "શું છાપવું",
    howToPrint: "કેવી રીતે છાપવું",
    language: "ભાષા",
    dhrupad2: 'ધ્રુપદ (<span lang="mr">धृ</span>)',
    once2: "એક વાર",
    page: "પાનું",
    printFont: "છાપવાની અક્ષર શૈલી",
    everyTextStartsOnA: 'લાંબા પાઠ નવા પાને શરૂ થાય છે; ટૂંકા પાઠ એ જ પાને આગળ ચાલે છે. કાગળ: <b class="prpaper">Letter</b>',
    coverAndClosingPage: "મુખપૃષ્ઠ અને છેલ્લું પાનું",
    forLandscapePickItIn: "આડા માટે, Safari ના સંવાદમાં પણ તે જ પસંદ કરો.",
    pickA4PaperInSafari: 'Safari ના સંવાદમાં પણ <span class="przp">A4</span> કાગળ પસંદ કરો.',
    chromePrintsItBest: "Chrome તેને પાન નંબર સાથે સૌથી સારું છાપે છે.",
    safariPrintsSmaller: "Safari થોડું નાનું અને પાન નંબર વગર છાપે છે.",
    recommended: "ભલામણ",
    readyPrintNow: "તૈયાર: હમણાં છાપો",
    openInSafari: "Safari માં ખોલો",
    copyLink: "લિંકની નકલ કરો",
    printingDoesNotOpenFrom:
      "iPhone પર હોમ સ્ક્રીન ઍપમાંથી છાપવાનું ખૂલતું નથી. <b>Safari માં ખોલો</b> દબાવો: તમારી પસંદગીઓ સાથે જશે અને છાપવાનું ત્યાં તૈયાર થશે. Safari ન ખૂલે તો, લિંકની નકલ કરી Safari માં ચોંટાડો.",
    thisBrowserDidNotOpen:
      'આ બ્રાઉઝરે છાપવાનો સંવાદ ખોલ્યો નહીં. બ્રાઉઝરનું <b lang="en">Share</b> બટન દબાવી <b lang="en">Print</b> પસંદ કરો. આ પાનું બીજી ઍપની અંદર ખૂલ્યું હોય તો, <b>Safari માં ખોલો</b> દબાવો: તમારી પસંદગીઓ સાથે જશે.',
    nextHowToPrint: "આગળ: કેવી રીતે છાપવું ›",
    print: "છાપો",
    home: "મુખ્ય પાનું",
    listen: "સાથે",
    library: "સંગ્રહ",
    vedicCalendar: "પંચાંગ",
    smaller: " નાનું",
    larger: " મોટું",
    allSettings: "બધી સેટિંગ્સ",
    settings: "સેટિંગ્સ",
    fontThemeLayout: "અક્ષર શૈલી, થીમ, ગોઠવણ",
    defaultSize: "↺ મૂળ કદ",
  },
  // Dates in the menu language (js/features/vedic-calendar.js)
  dates: {
    days: DAYS.gu,
    daysShort: ["રવિ", "સોમ", "મંગળ", "બુધ", "ગુરુ", "શુક્ર", "શનિ"],
    months: MONTHS.gu,
    monthsShort: MONTHS.gu,
    /** @param {number} wd @param {number} d @param {number} m */
    day: function (wd, d, m) {
      return DAYS.gu[wd] + ", " + d + " " + MONTHS.gu[m];
    },
    /** @param {number} wd @param {number} d @param {number} m @param {number} y */
    dayYear: function (wd, d, m, y) {
      return DAYS.gu[wd] + ", " + d + " " + MONTHS.gu[m] + " " + y;
    },
    /** @param {number} m @param {number} y */
    monthYear: function (m, y) {
      return MONTHS.gu[m] + " " + y;
    },
    /** @param {number} d @param {number} m */
    from: function (d, m) {
      return " (" + d + " " + MONTHS.gu[m] + " થી)";
    },
    /** @param {number} m @param {number} wd */
    before: function (m, wd) {
      return " " + MONTHS.gu[m] + ", " + DAYS.gu[wd] + ", ";
    },
  },
  // The launch animation (js/features/launch.js): the first opening of the day
  launch: {
    skip: "આગળ વધવા ટૅપ કરો",
    // played again from the top bar's picture: the line under it, ✕, and its picture as a button
    again: "ચિત્ર પૂરી સ્ક્રીન પર જોવા તેના પર ટૅપ કરો",
    close: "બંધ કરો",
    picture: "ચિત્ર પૂરી સ્ક્રીન પર બતાવો",
  },
  // The language's own name, in its own letters: Settings → Menus and buttons (js/features/settings-panel.js)
  language: {
    name: "ગુજરાતી",
  },
  // The Sankashti line on Home, its place and its dates (js/features/sankashti.js)
  sankashti: {
    name: "સંકષ્ટી ચતુર્થી",
    angName: "અંગારકી સંકષ્ટી ચતુર્થી",
    /** @param {string} name */
    today: function (name) {
      return "આજે " + name;
    },
    /** @param {string} time */
    moonrise: function (time) {
      return "ચંદ્રોદય <b>" + time + "</b>";
    },
    /** @param {number} wd @param {number} d @param {number} m @param {number} y */
    day: function (wd, d, m, y) {
      return DAYS.gu[wd] + ", " + d + " " + MONTHS.gu[m] + (y ? " " + y : "");
    },
    /** @param {number} h @param {string} mi */
    time: function (h, mi) {
      return (h >= 20 || h < 4 ? "રાત્રે " : h >= 16 ? "સાંજે " : "") + (((h + 11) % 12) + 1) + ":" + mi;
    },
    late: " (મધરાત પછી)",
    yourPlace: "તમારું સ્થાન",
    /** @param {string} place */
    near: function (place) {
      return place + " નજીક";
    },
    /** @param {string} place */
    place: function (place) {
      return "સ્થાન: " + place;
    },
    noGeo: "આ બ્રાઉઝરમાં સ્થાન મળતું નથી",
    noPlace: "તમારું સ્થાન મળ્યું નહીં",
  },
  // How long a text or a session takes to chant (js/features/routine-time.js, js/core/timing.js)
  time: {
    /** @param {number} n */
    min: function (n) {
      return n + " મિનિટ";
    },
    /** @param {number} n */
    about: function (n) {
      return "આશરે " + n + " મિનિટ";
    },
    /** @param {number} a @param {number} b */
    range: function (a, b) {
      return a + "–" + b + " મિનિટ";
    },
    /** @param {number} n */
    aboutL: function (n) {
      return "આશરે " + n + " મિનિટ";
    },
    /** @param {number} a @param {number} b */
    rangeL: function (a, b) {
      return a + " થી " + b + " મિનિટ";
    },
    /** @param {string} s */
    left: function (s) {
      return s + " બાકી";
    },
    /** @param {string} s */
    total: function (s) {
      return "કુલ " + s;
    },
    /** @param {string} s */
    learned: function (s) {
      return "તમારી પોતાની ગતિ, Follow એ સાંભળીને શીખેલી (" + s + " સાંભળ્યું).";
    },
    /** @param {string} s */
    learning: function (s) {
      return "Follow તમારો પાઠ થોડો વધુ સમય સાંભળે ત્યાં સુધી સમય અંદાજે બતાવાય છે (અત્યાર સુધી " + s + "), અથવા ગતિ પસંદ કરો.";
    },
    range0: "Follow તમારો પાઠ થોડી મિનિટ સાંભળે ત્યાં સુધી સમય અંદાજે બતાવાય છે, અથવા ગતિ પસંદ કરો.",
    chosen: "સમય અહીં પસંદ કરેલી ગતિથી ગણાય છે.",
    forgot: "ભૂલી ગયા. સમય ફરી અંદાજે બતાવાય છે.",
    week: "દરેક દિવસનો સમય, બધા સમય",
    /** @param {string} s */
    aDay: function (s) {
      return "રોજ " + s;
    },
  },
  // Wikipedia, named for screen readers (js/core/wiki.js wikiLabel)
  wiki: {
    mr: "મરાઠી વિકિપીડિયા",
    hi: "હિન્દી વિકિપીડિયા",
    en: "અંગ્રેજી વિકિપીડિયા",
    kn: "કન્નડ વિકિપીડિયા",
    te: "તેલુગુ વિકિપીડિયા",
    gu: "વિકિપીડિયા",
    tab: "નવા ટૅબમાં ખૂલશે",
  },
  // The words the site adds to a text (js/strings/en.js)
  text: {
    refrainWord: "ધ્રુપદ",
    refrainHow: "(દરેક કડી પછી ગાવું)",
    version: "પાઠભેદ",
    // who sings, in a text marked with it: the switch under the heading (solo or group), the part this person sings,
    // and each turn's label (js/features/who-sings.js)
    who: {
      sing: "ગાયન",
      solo: "સોલો",
      group: "સમૂહ",
      part: "મારો ભાગ",
      lead: "ગાયક",
      chorus: "કોરસ",
      together: "સર્વ",
    },
    refrainNote: "↻ ધ્રુપદ",
    prev: "પાછલું",
    next: "આગલું",
    by: "રચના :",
    // a name in a sentence, at {name}, so each language puts it where it goes
    attributed: "{name} ની રચના મનાય છે",
    also: "(આમની રચના પણ મનાય છે : {name})",
    compiledBy: "સંકલન :",
    traditional: "પરંપરાગત",
    // the card at the top of a text with a recording: "Listen: Jagjit Singh" (js/text/content.js listenCards())
    listen: "સાંભળો",
    lang: { sa: "સંસ્કૃત", mr: "મરાઠી", hi: "હિન્દી" },
  },
  // Play mode (js/features/play.js): a recording played here from a text's Listen card, on through a session
  play: {
    bar: "પ્લેયર",
    // one recording: what it does, with no count
    playingOne: "વાગી રહ્યું છે",
    pausedOne: "અટકાવ્યું",
    /** @param {string} i @param {string} n */
    playing: function (i, n) {
      return n + " માંથી " + i + " વાગી રહ્યું છે";
    },
    /** @param {string} i @param {string} n */
    paused: function (i, n) {
      return "અટકાવ્યું · " + n + " માંથી " + i;
    },
    /** @param {string} name */
    next: function (name) {
      return "પછી: " + name;
    },
    last: "છેલ્લું",
    prev: "પાછલું",
    pause: "અટકાવો",
    resume: "વગાડો",
    nextButton: "આગળનું",
    stop: "બંધ કરો",
    /** @param {string} who */
    here: function (who) {
      return "અહીં જ સાંભળો: " + who;
    },
    stopped: "બંધ કર્યું · આગળ સાંભળવા ▶ દબાવો",
    /** @param {string} names */
    skipped: function (names) {
      return "રેકોર્ડિંગ નથી, છોડ્યું: " + names;
    },
    /** @param {string} name */
    cant: function (name) {
      return name + " અત્યારે વાગતું નથી: આગળનું વગાડે છે";
    },
    /** a text played alone, no next to go on to @param {string} name */
    cantOne: function (name) {
      return name + " અત્યારે અહીં વાગતું નથી";
    },
    locked: "ફોન લૉક થતાં અટક્યું · આગળ સાંભળવા ▶ દબાવો",
    tap: "શરૂ કરવા ▶ દબાવો",
    /** @param {string} n */
    done: function (n) {
      return "બધાં " + n + " રેકોર્ડિંગ પૂરાં થયાં";
    },
    noYouTube: "YouTube ખૂલ્યું નહીં: ઇન્ટરનેટ ચાલુ છે?",
  },
};
