// @ts-check
// The menu words in Marathi (मराठी), every part's under its name, as in js/strings/en.js (js/core/strings.js).

import { DAYS, dv, MONTHS, num } from "../core/words.js";
import { INITIALS_MAX, MAX_PROFILES } from "../store/profiles.js";
import { MAX_ADDED } from "../core/library.js";

export default {
  // Backup and restore (js/features/backup.js)
  backup: {
    months: MONTHS.mr,
    never: "अजून जतन केलेली नाही",
    /** @param {string} d */
    last: function (d) {
      return "शेवटची " + d + " रोजी";
    },
    saved: "बॅकअप फाइल जतन झाली",
    shared: "बॅकअप फाइल तयार",
    remindFirst: "तुमची सेटिंग्ज आणि दिनक्रम फक्त या फोनवर आहेत. फोनने वेबसाइटचा डेटा पुसला तर उपयोगी पडावी म्हणून अधूनमधून बॅकअप फाइल जतन करा.",
    remindOwn:
      "तुमचा दिनक्रम आता तुमचा स्वतःचा आहे, आणि तो फक्त या फोनवर आहे. ॲप काढले किंवा फोनने वेबसाइटचा डेटा पुसला तरी तो हरवू नये म्हणून बॅकअप फाइल जतन करा.",
    /** @param {string} d */
    remind: function (d) {
      return "शेवटची बॅकअप फाइल " + d + " रोजी जतन केली होती. नवी जतन करायची?";
    },
    ask: "या फाइलमधून परत आणायचे?",
    /** @param {string} d @param {string} v */
    from: function (d, v) {
      return d + " रोजी जतन केलेली" + (v ? " (आवृत्ती " + v + ")" : "") + ".";
    },
    inFile: "फाइलमधील व्यक्ती: ",
    added: "या फोनवर नव्या: ",
    replaced: "फाइलमधील प्रतीने बदलल्या जातील (सेटिंग्ज आणि दिनक्रम): ",
    removed: "या फोनवरून काढल्या जातील: ",
    /** @param {string} n */
    then: function (n) {
      return "पुढे वाचणार: " + n + ".";
    },
    restore: "परत आणा",
    cancel: "रद्द करा",
    ok: "ठीक आहे",
    done: "बॅकअप फाइलमधून परत आणले",
    bad: "ही फाइल वापरता येत नाही",
    unsaved: "बॅकअप या फोनवर जतन होऊ शकला नाही. पुन्हा प्रयत्न करा, किंवा बॅकअप फाइल जपून ठेवा.",
    problems: {
      "not-json": "ही नित्य उपासनेची बॅकअप फाइल (.nitya) नाही.",
      "not-nitya": "ही नित्य उपासनेची बॅकअप फाइल (.nitya) नाही.",
      newer: "ही फाइल ॲपच्या नव्या आवृत्तीने जतन केली आहे. अपडेट तपासा (सेटिंग्ज → माहिती, आवृत्तीची ओळ दाबा) आणि पुन्हा प्रयत्न करा.",
      kind: "ही .nitya फाइल पूर्ण बॅकअप नाही.",
      checksum: "जतन केल्यानंतर ही फाइल बदलली किंवा खराब झाली आहे (चेकसम जुळत नाही), त्यामुळे काहीही परत आणले नाही.",
      empty: "या बॅकअपमध्ये एकही व्यक्ती नाही.",
      read: "फाइल वाचता आली नाही.",
    },
  },
  // People on this phone: the badge and the profile sheet (js/features/profiles.js)
  profiles: {
    title: "कोण वाचत आहे?",
    add: "व्यक्ती जोडा",
    info: "प्रत्येकाचा अक्षरांचा आकार, भाषा, रंगसंगती आणि दिनक्रम या फोनवर वेगळ्या राहतात.",
    now: "आता वाचत आहे",
    edit: "बदला",
    addTitle: "व्यक्ती जोडा",
    editTitle: "बदला: ",
    name: "नाव",
    initials: "बॅजवरील अक्षरे",
    initialsHint: "जास्तीत जास्त " + "०१२३४५६७८९"[INITIALS_MAX] + ". रिकामे ठेवल्यास नावावरून.",
    colour: "रंग",
    save: "जतन करा",
    cancel: "रद्द करा",
    del: "ही व्यक्ती काढून टाका",
    /** @param {string} n */
    ask: function (n) {
      return n + " यांना काढून टाकायचे? त्यांची सेटिंग्ज आणि दिनक्रम या फोनवरून काढले जातील. आधी जतन केलेल्या बॅकअप फाइलमध्ये ते राहतील.";
    },
    yes: "काढून टाका",
    close: "बंद करा",
    empty: "कृपया नाव लिहा.",
    taken: "या फोनवर हे नाव आधीच आहे.",
    full: "जास्तीत जास्त " + dv(MAX_PROFILES) + " व्यक्ती ठेवता येतात.",
    /** @param {string} n */
    switched: function (n) {
      return "आता वाचत आहे: " + n;
    },
    /** @param {string} n */
    deleted: function (n) {
      return n + " काढले";
    },
    chip: "प्रोफाइल: ",
    me: "मी",
  },
  // The Library by category and the categories sheet (js/features/library.js)
  library: {
    open: "विभाग बदला",
    // Book order | A–Z at the top of the list
    order: "रचनांचा क्रम",
    bookOrder: "मूळ क्रम",
    aToZ: "अकारविल्हे",
    title: "विभाग",
    texts: "रचना",
    textsInfo: "प्रत्येक रचना कोणत्या विभागात दिसावी ते निवडा.",
    info: "हे या फोनवर इथे वाचणाऱ्या सर्वांसाठी राहते आणि बॅकअप फाइलमध्ये जतन होते. रचनांचे शब्द कधीही बदलत नाहीत.",
    add: "विभाग जोडा",
    rename: "नाव बदला",
    addTitle: "विभाग जोडा",
    renameTitle: "नाव बदला: ",
    mrName: "मराठी नाव",
    enName: "इंग्रजी नाव",
    hint: "एक पुरे: तेच दोन्हीसाठी वापरले जाईल.",
    save: "जतन करा",
    cancel: "रद्द करा",
    /** @param {string} n */
    reset: function (n) {
      return "मूळ नाव वापरा: " + n;
    },
    del: "हा विभाग काढून टाका",
    builtIn: "मूळचा विभाग: या फोनवर नाव बदलता येते, काढता येत नाही.",
    /** @param {string} n */
    ask: function (n) {
      return n + " काढून टाकायचा? त्यातील रचना आपापल्या मूळ विभागात परत जातील.";
    },
    yes: "काढून टाका",
    close: "बंद करा",
    empty: "कृपया नाव लिहा.",
    taken: "हे नाव दुसऱ्या विभागाला आधीच आहे.",
    full: "स्वतःचे जास्तीत जास्त " + dv(MAX_ADDED) + " विभाग ठेवता येतात.",
    /** @param {number} n */
    count: function (n) {
      return n === 0 ? "अजून एकही रचना नाही (संग्रहात दिसत नाही)" : dv(n) + " रचना";
    },
    /** @param {string} t @param {string} c */
    moved: function (t, c) {
      return t + ": आता " + c + " विभागात";
    },
    /** @param {string} t */
    catFor: function (t) {
      return t + " हिचा विभाग";
    },
    /** @param {string} n */
    added: function (n) {
      return n + " जोडला";
    },
    /** @param {string} n */
    renamed: function (n) {
      return "नवे नाव: " + n;
    },
    /** @param {string} n */
    deleted: function (n) {
      return n + " काढला";
    },
  },
  // Home: the date, the sessions and their texts (js/features/today-card.js)
  today: {
    days: DAYS.mr,
    months: MONTHS.mr,
    sessions: { morning: "सकाळ", afternoon: "दुपार", evening: "सायंकाळ" },
    tabs: "वेळ",
    unset: "काहीच नाही",
    /** @param {number} n */
    texts: function (n) {
      return dv(n) + " रचना";
    },
    none: "काही ठरलेले नाही",
    /** @param {string} s */
    empty: function (s) {
      return s + "साठी अजून काही ठरवलेले नाही. ";
    },
    add: "रचना जोडा",
    edit: "बदला",
    /** @param {string} s */
    editL: function (s) {
      return "बदला: " + s + "चा दिनक्रम";
    },
    end: "आज",
    ended: "या वेळेची उपासना पूर्ण",
    prev: "आधीचा दिवस",
    next: "पुढचा दिवस",
    today: "आज",
    tomorrow: "उद्या",
    yesterday: "काल",
    /** @param {number} n */
    later: function (n) {
      return dv(n) + " दिवसांनी";
    },
    /** @param {number} n */
    ago: function (n) {
      return dv(n) + " दिवसांपूर्वी";
    },
  },
  welcome: {
    title: "नित्य उपासनेत स्वागत",
    app: "नित्य उपासना",
    what: "रोजची स्तोत्रे, आरत्या आणि मंत्र. ॲप उघडताच आत्ता काय म्हणायचे ते दिसते.",
    facts: ["इंटरनेटशिवाय चालते", "माहिती तुमच्या फोनवरच राहते", "खाते उघडायची गरज नाही", "तुमच्या पठणासोबत ओळ दाखवते"],
    first: "पाठ",
    second: "आणि इंग्रजी",
    name: "तुमचे नाव काय?",
    namePh: "तुमचे नाव",
    nameNote: "तुमच्या दिनक्रमावर आणि छापील प्रतीवर दिसेल. ते या फोनवरच राहते.",
    next: "पुढे",
    guest: "पाहुणे म्हणून पुढे जा",
    back: "मागे",
    routine: "रोजचा दिनक्रम निवडा",
    routineNote: "तुमच्याकडे असलेल्या वेळेनुसार निवडा. केव्हाही बदलता येईल.",
    own: "तुम्ही तुमचा दिनक्रम स्वतः बनवला आहे: तो तसाच राहील.",
    change: "केव्हाही बदला",
    editTip: "सकाळ किंवा संध्याकाळ शेजारी: स्तोत्रे जोडा किंवा काढा",
    badgeTip: "वरचा तुमचा बॅज: दिनक्रम किंवा नाव बदला",
    start: "सुरू करा",
    /** @param {string} n */
    done: function (n) {
      return "स्वागत, " + n;
    },
  },

  // The routine builder and its Add texts picker (js/features/routine-builder.js)
  routine: {
    /** @param {string} n */
    title: function (n) {
      return "दिनक्रम: " + n;
    },
    /** The first person's, while they are still named "Me" */
    mine: "माझा दिनक्रम",
    sessions: { morning: "सकाळ", afternoon: "दुपार", evening: "सायंकाळ" },
    sessionG: "वेळ",
    modes: { fixed: "रोज तेच", weekday: "वारानुसार वेगळे" },
    modeG: "कोणते दिवस",
    days: DAYS.mr,
    short: ["रवि", "सोम", "मंगळ", "बुध", "गुरु", "शुक्र", "शनि"],
    dayG: "वार",
    /** @param {number} n */
    texts: function (n) {
      return dv(n) + " रचना";
    },
    /** @param {string} s @param {number | null} d */
    what: function (s, d) {
      return d === null ? "रोज " + s : this.days[d] + " " + s;
    },
    copy: "इतर वारांना हीच यादी…",
    /** @param {string} w */
    copyTo: function (w) {
      return w + "ची यादी या वारांना द्या:";
    },
    copyGo: "द्या",
    cancel: "रद्द करा",
    /** @param {string[]} d */
    copied: function (d) {
      return d.length ? d.join(", ") + " यांना दिली" : "एकही वार निवडला नाही";
    },
    /** @param {string} t */
    up: function (t) {
      return "वर हलवा: " + t;
    },
    /** @param {string} t */
    down: function (t) {
      return "खाली हलवा: " + t;
    },
    /** @param {string} t */
    remove: function (t) {
      return "काढा: " + t;
    },
    /** @param {string} t @param {number} i @param {number} n */
    moved: function (t, i, n) {
      return t + " " + dv(n) + " पैकी " + dv(i) + " वर हलवली";
    },
    /** @param {string} t */
    removed: function (t) {
      return t + " काढली";
    },
    /** @param {string} t @param {number} n */
    added: function (t, n) {
      return t + " जोडली, " + dv(n) + " पैकी " + dv(n);
    },
    /** @param {string} w */
    empty: function (w) {
      return w + "साठी अजून रचना नाहीत. सुरुवात करण्यासाठी रचना जोडा.";
    },
    hint: "कीबोर्डवर Alt+↑/↓ ने हलवा",
    add: "रचना जोडा",
    /** @param {string} w */
    addTo: function (w) {
      return w + "साठी रचना जोडा";
    },
    search: "शोधा (मराठी किंवा इंग्रजी)",
    none: "काही सापडले नाही",
    done: "झाले",
    /** @param {number} n */
    found: function (n) {
      return dv(n) + " रचना सापडल्या";
    },
    /** @param {string} d */
    toFixed: function (d) {
      return "आता रोज " + d + "चीच यादी";
    },
    toWeek: "आता प्रत्येक वाराची यादी वेगळी ठेवता येईल",
    /** @param {string} d */
    fixAsk: function (d) {
      return d + "ची यादी रोज वापरायची? इतर वारांच्या वेगळ्या याद्या काढल्या जातील.";
    },
    fixGo: "रोज वापरा",
    bases: {
      short: "संक्षिप्त",
      daily: "दैनिक",
      full: "पूर्ण",
      extended: "विस्तृत",
    },
    baseG: "तयार दिनक्रम",
    baseInfo: {
      short: "सकाळी अथर्वशीर्ष आणि रोजच्या आरत्या, सायंकाळी आरत्या",
      daily: "सकाळी अथर्वशीर्ष, पुरुषसूक्त, श्रीसूक्त आणि त्या वाराच्या आरत्या, सायंकाळी त्या वाराच्या आरत्या",
      full: "दैनिक, आणि प्रत्येक वाराची अष्टके व स्तोत्रे",
      extended: "पूर्ण, आणि लघुन्यास, श्रीरुद्र, दुर्गासूक्त व मोठी स्तोत्रे",
    },
    /** @param {number} a @param {number} b */
    perDay: function (a, b) {
      return "रोज " + (a === b ? dv(a) : dv(a) + "–" + dv(b)) + " रचना";
    },
    /** @param {string} b */
    follow: function (b) {
      return "तुम्ही " + b + " दिनक्रम पाळता. त्यात पुढे जोडलेल्या रचना तुमच्याकडेही येतील.";
    },
    /** @param {string} b */
    own: function (b) {
      return b + " वरून केलेला तुमचा स्वतःचा दिनक्रम. तुम्ही केला तसाच राहील.";
    },
    /** @param {string} b */
    goBack: function (b) {
      return "पुन्हा " + b + " घ्या";
    },
    /** @param {string} b */
    replaceAsk: function (b) {
      return "तुमच्या दिनक्रमाऐवजी " + b + " घ्यायचा? तुम्ही केलेले बदल जातील.";
    },
    /** @param {string} b */
    use: function (b) {
      return b + " घ्या";
    },
    /** @param {string} b */
    now: function (b) {
      return "आता " + b + " दिनक्रम";
    },
    /** Settings → Routine: the one followed @param {string} b */
    setting: function (b) {
      return b;
    },
    /** Settings → Routine: their own, and which it came from @param {string} b */
    ownSetting: function (b) {
      return "तुमचा स्वतःचा, " + b + " वरून";
    },
  },
  // The print builder's What step: Texts, Today, Routine (js/print/what.js)
  printWhat: {
    what: "काय प्रिंट करायचे",
    search: "संग्रहात शोधा",
    all: "सर्व रचना",
    selectAll: "सर्व निवडा",
    clear: "सर्व काढा",
    none: "अशी रचना नाही",
    /** @param {number} n */
    texts: function (n) {
      return num(n) + " रचना";
    },
    pick: "किमान एक रचना निवडा",
    tabs: { texts: "संग्रह", routine: "दिनक्रम" },
    who: "दिनक्रम",
    when: "केव्हा",
    /** The day Home shows, when it is today @param {string} d the weekday */
    today: function (d) {
      return "आज · " + d;
    },
    week: "पूर्ण आठवडा",
    sessions: "वेळ",
    allS: "सर्व",
    order: "प्रत्येक रचना एकदाच, दिनक्रमाच्या क्रमाने",
    nothing: "निवडलेल्या वारी आणि वेळी एकही रचना नाही",
  },
  // The Vedic calendar: the line on Home, the calendar page, This week and 15 days (js/features/vedic-calendar.js)
  calendar: {
    /** "सकाळी ७:४५": the part of the day, then the time @param {number} h @param {string} mi */
    clock: function (h, mi) {
      var part = h < 4 ? "रात्री" : h < 6 ? "पहाटे" : h < 12 ? "सकाळी" : h < 16 ? "दुपारी" : h < 20 ? "सायं." : "रात्री";
      return part + " " + dv(((h + 11) % 12) + 1) + ":" + dv(mi);
    },
    /** "मंगळवार २८ जुलै" @param {number} wd @param {number} d @param {number} m */
    dayLabel: function (wd, d, m) {
      return DAYS.mr[wd] + " " + dv(d) + " " + MONTHS.mr[m];
    },
    open: " (पंचांग उघडा)",
    sunrise: "सूर्योदय",
    sunset: "सूर्यास्त",
    noRise: "या दिवशी चंद्रोदय नाही",
    /** @param {number} d @param {string} time */
    until: function (d, time) {
      return (d >= 0 ? DAYS.mr[d] + "ी " : "") + time + " पर्यंत";
    },
    amanta: "अमान्त",
    today: "आज",
    loc: "माझे ठिकाण वापरा",
    // Home, where the time zone names no city: the card's place, a tap uses the phone's location
    noLoc: "पंचांग पाहण्यासाठी आपले ठिकाण वापरा",
    pic: "चित्र मोठे पाहा",
    prev: "मागचा महिना",
    nextM: "पुढचा महिना",
    thisMonth: "या महिन्यात",
    key: ["शुद्ध पक्ष", "वद्य पक्ष", "पौर्णिमा", "अमावास्या"],
    keyNote: "सूर्योदयाची तिथी · + पुढच्या सूर्योदयापूर्वीच संपणारी (क्षय) तिथी",
    vriddhi: "आदल्या दिवसाचीच तिथी (वृद्धी)",
    kshaya: "क्षय तिथी: ",
    near: "सूर्योदयाच्या अगदी जवळ: छापील पंचांगात शेजारची तिथी असू शकते.",
    /** @param {string} p */
    note: function (p) {
      return "हे पंचांग या फोनवर " + p + " साठी काढले आहे. तपशील पाहण्यासाठी एखादा दिवस निवडा.";
    },
    /** @param {number} d @param {number} m @param {string} what */
    showing: function (d, m, what) {
      return dv(d) + " " + MONTHS.mr[m] + ": " + what;
    },
    week: "या आठवड्यात",
    /** Home's Coming up (#upw): the next three from the day shown */
    coming: "येत्या दिवसांत",
    day: "दिवस",
    month: "महिना",
    up: "१५ दिवस",
    prevDay: "मागचा दिवस",
    nextDay: "पुढचा दिवस",
    prevU: "मागचे १५ दिवस",
    nextU: "पुढचे १५ दिवस",
    todayB: "आज",
    view: "दाखवा",
    upTitle: "पुढचे १५ दिवस",
    nextWeek: "पुढच्या आठवड्यात",
    uYesterday: "काल",
    /** @param {number} n */
    uAgo: function (n) {
      return dv(n) + " दिवसांपूर्वी";
    },
    uToday: "आज",
    uTomorrow: "उद्या",
    /** @param {number} n */
    uIn: function (n) {
      return dv(n) + " दिवसांनी";
    },
    /** @param {number} a @param {number} b */
    uDays: function (a, b) {
      return "दिवस " + dv(a) + (a === b ? "" : "–" + dv(b));
    },
    /** @param {string} d */
    uUntil: function (d) {
      return d + "पर्यंत";
    },
    uNone: "या दिवसांत काही नाही.",
    kinds: { fest: "सण", sk: "संकष्टी", pradosh: "प्रदोष", hol: "सुट्ट्या" },
    /** Settings: the public holidays Home's Coming up shows (P.hol), by the groups of content/holidays.json */
    holHome: "सुट्ट्या दाखवा",
    groups: { us: "अमेरिका", in: "भारत", mh: "महाराष्ट्र", ka: "कर्नाटक" },
  },
  bar: {
    /** @param {string} t */
    home: function (t) {
      return "मुख्य पान: " + t;
    },
    find: "रचना किंवा ओळ शोधा",
  },
  listen: {
    download: "डाउनलोड करा",
    notNow: "आता नको",
    /** @param {string} mb */
    ask: function (mb) {
      return "‘सोबत’ जप ऐकून तो कुठे चालला आहे ते दाखवते. पहिल्यांदा " + mb + " MB डाउनलोड होईल (Wi-Fi असताना करा). ऐकलेले सर्व या फोनवरच राहते.";
    },
    downloading: "‘सोबत’ डाउनलोड होत आहे…",
    starting: "‘सोबत’ सुरू होत आहे…",
    listening: "ऐकत आहे…",
    /** @param {string} t  the text's title, as HTML */
    following: function (t) {
      return "चालू आहे: " + t;
    },
    stop: "थांबा",
    close: "बंद करा",
    noMic: "‘सोबत’ साठी मायक्रोफोन लागतो. फोनच्या सेटिंग्जमध्ये या साइटला परवानगी द्या आणि पुन्हा प्रयत्न करा.",
    offline: "इंटरनेट नाही. ‘सोबत’ एकदाच डाउनलोड होते; इंटरनेट असताना पुन्हा प्रयत्न करा.",
    failed: "या फोनवर ‘सोबत’ सुरू होऊ शकले नाही.",
    /** @param {string} n  minutes */
    idle: function (n) {
      return "‘सोबत’ थांबले: " + n + " मिनिटे जप ऐकू आला नाही. पुन्हा सुरू करण्यासाठी ‘सोबत’ दाबा.";
    },
    gpu: "‘सोबत’: वेगवान पद्धत",
    gpuNote: "सुमारे ३ पट वेगवान, बॅटरी कमी वापरते",
    gpuBadge: "वेगवान",
    cpu: "‘सोबत’: साधारण पद्धत",
    cpuNote: "प्रत्येक फोनवर चालते, बॅटरी जास्त वापरते",
    cpuBadge: "साधारण",
    fastFailed: "या फोनवर वेगवान पद्धत चालली नाही",
    fastFailedNote: "त्याऐवजी साधारण पद्धत वापरली जाते. अहवाल पाठवल्यास इथे वेगवान पद्धत चालू करायला मदत होईल.",
    shareReport: "अहवाल पाठवा",
    reportCopied: "अहवाल कॉपी झाला",
    // Settings → About → Follow: how Follow went the last few times (js/features/follow-report.js)
    followReportNote: "याच फोनवर राहतो. पाठवण्यासाठी टॅप करा.",
    // the row's title is the link that shares: the title seen, Share heard first
    shareLink: '<span class="sr">पाठवा: </span>‘सोबत’ कसे झाले',
    gpuFailed: "या फोनवर वेगवान पद्धत चालली नाही. साधारण पद्धतीने पुढे जाण्यासाठी ॲप पुन्हा सुरू करा.",
    stuck: "‘सोबत’ प्रतिसाद देईनासे झाले. पुन्हा सुरू करण्यासाठी ॲप पुन्हा सुरू करा.",
    noSound: "मायक्रोफोनमधून आवाज येत नाही. ‘पुन्हा सुरू करा’ दाबा. पुन्हा असे झाले तर ॲप पूर्ण बंद करा (वर सरकवून) आणि पुन्हा उघडा.",
    restart: "पुन्हा सुरू करा",
    again: "‘सोबत’ सुरू करण्यास तयार आहे.",
    start: "सुरू करा",
    stalled: "डाउनलोड थांबले. इंटरनेट तपासून पुन्हा प्रयत्न करा; आलेला भाग जतन आहे.",
    /** @param {string} mb */
    noSpace: function (mb) {
      return "या फोनवर पुरेशी जागा नाही: ‘सोबत’ला आणखी सुमारे " + mb + " MB लागतील. थोडी जागा मोकळी करून पुन्हा प्रयत्न करा.";
    },
    dlTitle: "या फोनवर ठेवा",
    /** @param {string} mb */
    dlOn: function (mb) {
      return "डाउनलोड केलेले · " + mb + " MB";
    },
    /** @param {string} mb */
    dlOff: function (mb) {
      return "डाउनलोड केलेले नाही · " + mb + " MB";
    },
    /** @param {string} p  percent */
    dlBusy: function (p) {
      return "डाउनलोड होत आहे… " + p + "%";
    },
    memTitle: "आता मेमरी वापरात",
    memNote: "आता वापरात. २ मिनिटांनी आपोआप मोकळी होते.",
    memUse: "‘सोबत’ ऐकत असताना वापरात",
    stopFirst: "हे बदलण्यासाठी आधी ‘सोबत’ थांबवा.",
    askRemove: "‘सोबत’चे डाउनलोड काढायचे?",
    /** @param {string} mb */
    askRemoveText: function (mb) {
      return "यामुळे या फोनवरील " + mb + " MB जागा मोकळी होईल. पुढच्या वेळी ‘सोबत’ दाबल्यावर पुन्हा डाउनलोड करण्यापूर्वी ते विचारेल.";
    },
    remove: "काढा",
    askDownload: "‘सोबत’ आता डाउनलोड करायचे?",
    /** @param {string} mb */
    askDownloadText: function (mb) {
      return mb + " MB, या फोनवर जतन होईल म्हणजे ‘सोबत’ न थांबता सुरू होईल. Wi-Fi असताना करा.";
    },
    askFree: "‘सोबत’ची मेमरी मोकळी करायची?",
    askFreeText: "डाउनलोड या फोनवरच राहील. पुढच्या वेळी ‘सोबत’ दाबल्यावर सुरू व्हायला काही सेकंद जास्त लागतील.",
    freeMemory: "मेमरी मोकळी करा",
    cancel: "रद्द करा",
    freed: "‘सोबत’ची मेमरी मोकळी झाली",
    /** @param {string} mb */
    removed: function (mb) {
      return "डाउनलोड काढले · " + mb + " MB मोकळे";
    },
    doneDownload: "‘सोबत’ डाउनलोड झाले",
    checkTitle: "या फोनवर ‘सोबत’ तपासा",
    /** @param {string} n  minutes */
    checkNote: function (n) {
      return "सुमारे " + n + " मिनिटे लागतील.";
    },
    /** @param {string} mb */
    checkNeeds: function (mb) {
      return "आधी " + mb + " MB डाउनलोड करावे लागेल.";
    },
    checkGo: "डाउनलोड करून तपासा",
    /** @param {string} n  the step @param {string} m  of how many */
    checking: function (n, m) {
      return "तपासत आहे… " + m + " पैकी " + n;
    },
    checkKeepOpen: "ॲप आपोआप पुन्हा सुरू होईल. कृपया ते उघडेच ठेवा.",
    checkDone: "तपासणी पूर्ण झाली",
    checkThanks: "धन्यवाद! कृपया निकाल पाठवा.",
    shareResults: "निकाल पाठवा",
    resultsCopied: "निकाल कॉपी झाले",
    checkShown: "‘सोबत’ची तपासणी आता खाली उपलब्ध आहे.",
  },
  bottomBar: {
    prev: "‹ मागील",
    next: "पुढील ›",
  },
  fold: {
    open: "उघडा",
    fold: "मिटवा",
  },
  languages: {
    both: "दोन्ही",
    second: "+ दुसरी भाषा",
    none: "काहीही नाही",
    simple: "सोपे",
    scholarly: "शास्त्रीय",
    refrain: "↻ ध्रुपद",
    close: "बंद करा",
    reset: "मूळ आकार",
    /** @param {string} pct */
    size: function (pct) {
      return "अक्षरांचा आकार " + pct + "%";
    },
  },
  dhrupad: {
    once: "ध्रुपद एकदाच",
    every: "ध्रुपद प्रत्येक कडव्यानंतर",
  },
  settings: {
    /** @param {string} why */
    failed: function (why) {
      return "बदल पूर्ण झाला नाही (" + why + ")";
    },
  },
  pictureViewer: {
    hint: "मोठे करण्यासाठी दोन बोटांनी पसरा किंवा दोनदा टॅप करा",
  },
  pdfs: {
    saved: "या फोनवर जतन",
    online: "फक्त ऑनलाइन",
  },
  offline: {
    state: {
      idle: "ऑफलाइन तयार",
      save: "ऑफलाइनसाठी जतन…",
      off: "जतन केलेली प्रत",
    },
    // the version line in Settings → About: what Check for updates found (under the version), and the round
    // button's name in each state
    update: {
      check: "अपडेट तपासा",
      busy: "नवीन आवृत्ती शोधत आहे…",
      ok: "तुमच्याकडे नवीनतम आवृत्ती आहे",
      off: "इंटरनेट नाही · पुन्हा प्रयत्नासाठी दाबा",
      restart: "जतन झाली. ॲप बंद करून पुन्हा उघडा",
      failed: "नवीन आवृत्ती जतन झाली नाही · पुन्हा प्रयत्नासाठी दाबा",
    },
    button: {
      check: "अपडेट तपासा",
      busy: "तपासत आहे…",
      ok: "पुन्हा तपासा",
      off: "पुन्हा प्रयत्न करा",
      restart: "अपडेट पूर्ण कसे करायचे",
      failed: "पुन्हा प्रयत्न करा",
    },
    version: "आवृत्ती",
    how: "कसे?",
    // How? after an update saved on Safari, iPhone or iPad: how to close the app and open it again, for each device
    finish: {
      title: "अपडेट पूर्ण करा",
      /** @param {string} v the new version ("1.39.3") */
      saved: function (v) {
        return "आवृत्ती " + v + " या उपकरणावर जतन झाली";
      },
      device: "तुमचे उपकरण",
      kept: "तुमची सेटिंग्ज जशीच्या तशी राहतील.",
      ok: "समजले",
      close: "बंद करा",
      iphone: {
        s1: "स्क्रीनच्या तळापासून वर सरकवा आणि थांबा",
        h1: "उघडी ॲप्स शेजारी शेजारी दिसतील.",
        s2: "हे ॲप वर सरकवून बंद करा",
        h2: "किंवा साइट तिथे उघडी असल्यास Safari. काहीही हरवत नाही.",
        s3: "होम स्क्रीनवरील त्याचे चिन्ह दाबा",
        h3: "ते नवीन आवृत्तीसह उघडेल.",
      },
      ipad: {
        s1: "स्क्रीनच्या तळापासून वर सरकवा आणि थांबा",
        h1: "होम बटण असलेल्या iPad वर ते दोनदा दाबा.",
        s2: "हे ॲप वर सरकवून बंद करा",
        h2: "किंवा साइट तिथे उघडी असल्यास Safari. काहीही हरवत नाही.",
        s3: "होम स्क्रीनवरील त्याचे चिन्ह दाबा",
        h3: "ते नवीन आवृत्तीसह उघडेल.",
      },
      mac: {
        s1: "बंद करण्यासाठी ⌘Q दाबा",
        h1: "Safari, किंवा Dock मध्ये जोडले असल्यास हे ॲप.",
        s2: "ते पुन्हा उघडा",
        h2: "Dock मधून, किंवा Safari उघडून ही साइट.",
      },
    },
    usingSaved: "इंटरनेट नाही. जतन केलेली प्रत वापरत आहे.",
    loading: "नवीन आवृत्ती, उघडत आहे…",
    notSaved: "नवीन आवृत्ती जतन होऊ शकली नाही. हीच आवृत्ती वापरात राहील.",
    notSavedWhy: "अपडेट जतन झाले नाही",
    /** @param {string} v the new version ("v1.37.17") */
    reopen: function (v) {
      return "आवृत्ती " + v + " जतन झाली. पूर्ण करण्यासाठी ॲप बंद करून पुन्हा उघडा.";
    },
  },
  search: {
    /** @param {string} name */
    remove: function (name) {
      return "काढा: " + name;
    },
    nothing: "काही सापडले नाही",
    /** @param {number} n */
    lines: function (n) {
      return (n < 0 ? "४० किंवा अधिक" : dv(n)) + " ओळी सापडल्या";
    },
    /** @param {number} t @param {number} n */
    both: function (t, n) {
      return dv(t) + " रचना आणि " + (n < 0 ? "४० किंवा अधिक" : dv(n)) + " ओळी सापडल्या";
    },
    texts: "रचना",
    linesHead: "ओळी",
  },
  install: {
    what: "रोजची उपासना: वेदमंत्र, आरत्या, अष्टके आणि पंचांग. इंटरनेटशिवायही चालते.",
    install: "ॲप इन्स्टॉल करा",
    installDesk: "या संगणकावर इन्स्टॉल करा",
    oneTap: "एका टॅपमध्ये ते इतर ॲप्सप्रमाणे होम स्क्रीनवर येते. विनामूल्य: ॲप स्टोअर नाही, साइन-इन नाही.",
    orMenu: "किंवा ब्राउझरच्या मेनूतून",
    add: "होम स्क्रीनवर जोडा",
    addMac: "Dock मध्ये जोडा",
    steps: {
      ios26: [
        'खाली पत्त्याच्या पट्टीतील {more} दाबा (किंवा {share} <b lang="en">Share</b> दिसत असल्यास ते)',
        '{share} <b lang="en">Share</b> दाबा',
        'खाली स्क्रोल करून <b lang="en">Add to Home Screen</b> दाबा (किंवा आधी <b lang="en">View More</b>)',
        '<b lang="en">Open as Web App</b> चालू ठेवा, मग <b lang="en">Add</b> दाबा',
      ],
      ios: ["स्क्रीनच्या खाली {share} दाबा", 'खाली स्क्रोल करून <b lang="en">Add to Home Screen</b> दाबा', 'वर उजवीकडे <b lang="en">Add</b> दाबा'],
      ipad: ["वर उजवीकडे {share} दाबा", '<b lang="en">Add to Home Screen</b> दाबा', '<b lang="en">Add</b> दाबा'],
      iosBrowser: [
        "वर उजवीकडे, पत्त्याशेजारी {share} दाबा",
        '<b lang="en">Add to Home Screen</b> दाबा (दिसत नसल्यास खाली स्क्रोल करा)',
        '<b lang="en">Add</b> दाबा',
      ],
      android: ["वर उजवीकडे {menu} दाबा", '<b lang="en">Install app</b> किंवा <b lang="en">Add to Home screen</b> दाबा', '<b lang="en">Install</b> दाबा'],
      samsung: ["खाली उजवीकडे {lines} दाबा", '<b lang="en">Add page to</b>, मग <b lang="en">Home screen</b> दाबा', '<b lang="en">Add</b> दाबा'],
      androidFirefox: ["वर उजवीकडे {menu} दाबा", '<b lang="en">Add app to Home screen</b> दाबा', '<b lang="en">Add</b> दाबा'],
      desktop: ["पत्त्याच्या पट्टीच्या उजव्या टोकाचे इन्स्टॉल चिन्ह क्लिक करा, किंवा ब्राउझरचा मेनू उघडा", '<b lang="en">Install</b> क्लिक करा'],
      mac: [
        'मेनू बारमधील <b lang="en">File</b> किंवा Safari च्या टूलबारमधील {share} क्लिक करा',
        '<b lang="en">Add to Dock…</b>, मग <b lang="en">Add</b> क्लिक करा',
      ],
    },
    safariFirst: "आधी हे पान Safari मध्ये उघडा",
    safariWhy: "या ॲपचा स्वतःचा ब्राउझर होम स्क्रीनवर ॲप जोडू शकत नाही. Safari काही टॅपमध्ये जोडतो.",
    safariOld: '⋯ किंवा होकायंत्राचे चिन्ह दाबून <b lang="en">Open in Safari</b> निवडा. किंवा लिंक कॉपी करून Safari मध्ये पेस्ट करा.',
    openSafari: "Safari मध्ये उघडा",
    chromeFirst: "आधी हे पान Chrome मध्ये उघडा",
    chromeWhy: "या ॲपचा स्वतःचा ब्राउझर ॲप इन्स्टॉल करू शकत नाही. Chrome एका टॅपमध्ये करतो.",
    openChrome: "Chrome मध्ये उघडा",
    copy: "लिंक कॉपी करा",
    copied: "लिंक कॉपी झाली: ब्राउझरच्या पत्त्याच्या पट्टीत पेस्ट करा",
    firefox: "Firefox ॲप इन्स्टॉल करू शकत नाही. हे पान Chrome, Edge किंवा Safari मध्ये उघडा, किंवा खालचा कोड वापरून फोनवर घ्या.",
    phone: "फोनवर हवे?",
    phoneHow: "फोनचा कॅमेरा या कोडवर धरा: त्या फोनसाठीच्या पायऱ्यांसह हेच पान उघडेल.",
    done: "ते होम स्क्रीनवर आले",
    doneHow: "तिथून उघडा: ते इंटरनेटशिवायही चालते.",
    added: "मी जोडले",
    addedHow: "आता होम स्क्रीनवरील त्याच्या चिन्हावरून उघडा. तुमचे नाव आणि उपासनाक्रम तिथे ठरवा.",
    later: "आत्ता नको, ब्राउझरमध्येच वाचा",
    close: "बंद करा",
  },
  share: {
    tip: "\nलिंक उघडा: ॲप फोनवर कसे घ्यायचे ते तिथेच दाखवते.",
    /** @param {string} title */
    plain: function (title) {
      return title + " — पूजा आणि आरती";
    },
    copied: "संदेश कॉपी झाला",
  },
  print: {
    langs: {
      mr: "मराठी",
      kn: "कन्नड",
      te: "तेलुगू",
      gu: "गुजराती",
      en: "इंग्रजी",
    },
    portrait: "उभे",
    landscape: "आडवे",
    both: "दोन्ही",
    /** @param {string} l1 @param {string} l2 */
    stacked: function (l1, l2) {
      return "उभे: वर " + l1 + ", खाली " + l2;
    },
    side: "आडवे: शेजारी शेजारी",
    preview: "पहिल्या पानाची झलक",
    /** @param {string} paper */
    use: function (paper) {
      return paper + " वापरा";
    },
    cancel: "रद्द",
    linkCopied: "लिंक कॉपी झाली: Safari मध्ये पेस्ट करा",
    gone: "निवडलेल्या रचना आता संग्रहात नाहीत: पुन्हा निवडा.",
    /** @param {number} m @param {number} y */
    cover: function (m, y) {
      return "नित्य उपासना · " + MONTHS.mr[m] + " " + dv(y);
    },
    week: "आठवडा एका नजरेत",
    contents: "अनुक्रमणिका",
    /** @param {number} n */
    about: function (n) {
      return "सुमारे " + num(n) + (+n === 1 ? " पान" : " पाने");
    },
    onceHint: "सर्वात कमी पाने: ध्रुपद एकदाच, वर.",
    /** @param {number} n */
    everyHint: function (n) {
      return +n > 0 ? "म्हणतात तसे: ‘एकदाच’ पेक्षा सुमारे " + num(n) + (+n === 1 ? " पान" : " पाने") + " जास्त." : "प्रत्येक कडव्यानंतर ध्रुपद, म्हणतात तसे.";
    },
    upHint: "एका भाषेसाठी उत्तम: पानावर सर्वाधिक मजकूर.",
    /** @param {number} n */
    landHint: function (n) {
      return +n > 0 ? "मोठ्या ओळी: सुमारे " + num(n) + (+n === 1 ? " पान" : " पाने") + " जास्त." : "मोठ्या, रुंद ओळी.";
    },
    /** @param {string} l2 */
    sideHint: function (l2) {
      return "प्रत्येक ओळीशेजारी तिची " + l2 + " ओळ, जुळलेली.";
    },
    // the cover and the closing page of a printout of more than one text (js/print/write.js)
    /** How many texts @param {number} n */
    texts: function (n) {
      return dv(n) + " पाठ";
    },
    sources: "स्रोत",
    /** The day it was printed @param {string} d */
    printed: function (d) {
      return "मुद्रण : " + d;
    },
  },
  // Go to (js/features/where.js): the top bar's title in a long text or a session, and its sheet (#goto)
  goto: {
    title: "येथे जा",
    here: "आपण येथे आहात",
    /** @param {string} where  the text and the places the reading is in */
    open: function (where) {
      return "येथे जा: " + where;
    },
    /** @param {string} name  a heading or a text of the session */
    more: function (name) {
      return name + " मधील ठिकाणे दाखवा";
    },
    /** @param {string} n  the verse number typed */
    none: function (n) {
      return "श्लोक " + n + " येथे नाही";
    },
  },
  page: {
    appAddToHomeScreen: 'ॲप<span class="sr"> (होम स्क्रीनवर ठेवा)</span>',
    share: "शेअर",
    qrCode: 'QR<span class="sr"> कोड</span>',
    help: "मदत",
    back: "मागे",
    chants: "पाठ",
    books: "पोथी",
    recent: "अलीकडे",
    clear: "सर्व काढा",
    nothingFound: "काही सापडले नाही",
    nothingHint: "कमी अक्षरे किंवा वेगळे स्पेलिंग वापरून पाहा. मराठी आणि इंग्रजी, दोन्ही अक्षरे चालतात.",
    reading: "वाचन",
    goTo: "येथे जा",
    verseNumber: "श्लोक क्रमांक",
    go: "जा",
    screen: "स्क्रीन",
    more: "तुम्ही",
    preview: "नमुना",
    languageAndText: "भाषा आणि अक्षरे",
    mainLanguage: "मुख्य भाषा",
    largeText: "मोठ्या अक्षरांत",
    secondLanguage: "दुसरी भाषा",
    smallerUnderEachLine: "लहान, प्रत्येक ओळीखाली",
    show: "दाखवा",
    textSize: "अक्षरांचा आकार",
    textFont: "अक्षरशैली",
    traditional: "पारंपरिक",
    modern: "आधुनिक",
    bold: "ठळक",
    dhrupad: "ध्रुपद",
    once: "एकदा",
    everyVerse: "प्रत्येक कडव्यानंतर",
    layout: "मांडणी",
    n1Column: "१ स्तंभ",
    n2Columns: "२ स्तंभ",
    menusAndButtons: "मेनू आणि बटणे",
    theme: "रंगसंगती",
    auto: "आपोआप",
    light: "फिकट",
    sepia: "सेपिया",
    dark: "गडद",
    highContrast: "अधिक ठळक",
    // Settings → Reading: a recording played here or in YouTube (js/features/play.js)
    recordings: "रेकॉर्डिंग",
    playInApp: "अॅपमध्येच वाजवा",
    playInAppHint: "रेकॉर्डिंग इथेच, रचनेच्या वर वाजते. बंद असल्यास रेकॉर्डिंग दिसत नाहीत",
    keepScreenOn: "स्क्रीन चालू ठेवा",
    afterLastTouch: "शेवटच्या स्पर्शानंतर, मिनिटे",
    chantingPace: "पठणाची गती",
    paceHint: "रचना आणि सत्रांना लागणारा वेळ",
    paceAuto: "आपोआप",
    paceQuick: "जलद",
    paceSteady: "मध्यम",
    paceSlow: "संथ",
    paceForget: "शिकलेली गती विसरा",
    off: "बंद",
    profile: "प्रोफाइल",
    backup: "बॅकअप",
    thisBrowserCanTSave: "हा ब्राउझर इथे काहीही जतन करू शकत नाही. पान बंद करण्यापूर्वी बॅकअप फाइल जतन करा.",
    whoIsReading: "कोण वाचत आहे",
    routine: "दिनक्रम",
    theTextsForEachSession: "प्रत्येक वेळेच्या रचना आणि त्यांचा क्रम",
    saveABackupFile: "बॅकअप फाइल जतन करा",
    restoreFromAFile: "फाइलमधून परत आणा",
    aNityaFileSavedBefore: "आधी जतन केलेली .nitya फाइल",
    about: "माहिती",
    contact: "संपर्क",
    termsOfUse: "वापराच्या अटी",
    thisApp: "हे ॲप",
    helpAndHowToUse: "मदत आणि वापर",
    addToHomeScreen: "होम स्क्रीनवर ठेवा",
    nityaUpasana: "नित्य उपासना",
    notNow: "आता नको",
    scanWithTheCameraTo: "उघडण्यासाठी कॅमेऱ्याने स्कॅन करा",
    close: "बंद",
    whatToPrint: "‹ काय प्रिंट करायचे",
    printPdf: "प्रिंट / PDF",
    whatToPrint2: "काय प्रिंट करायचे",
    howToPrint: "कसे प्रिंट करायचे",
    language: "भाषा",
    dhrupad2: "ध्रुपद (धृ)",
    once2: "एकदाच",
    page: "पान",
    printFont: "प्रिंटची अक्षरशैली",
    everyTextStartsOnA: 'मोठी रचना नव्या पानावर सुरू होते; लहान रचना लगेच पुढे. कागद: <b class="prpaper">Letter</b>',
    coverAndClosingPage: "मुखपृष्ठ आणि शेवटचे पान",
    forLandscapePickItIn: 'आडव्या पानासाठी Safari च्या प्रिंट विंडोतही <span lang="en">Landscape</span> निवडा.',
    pickA4PaperInSafari: 'Safari च्या प्रिंट विंडोतही <span class="przp" lang="en">A4</span> कागद निवडा.',
    chromePrintsItBest: "Chrome मधून प्रिंट अधिक चांगली येते, पान क्रमांकांसह.",
    safariPrintsSmaller: "Safari थोडी लहान प्रिंट काढते, पान क्रमांकांशिवाय.",
    recommended: "सुचवलेले",
    readyPrintNow: "तयार आहे: प्रिंट करा",
    openInSafari: "Safari मध्ये उघडा",
    copyLink: "लिंक कॉपी करा",
    printingDoesNotOpenFrom:
      "iPhone वर होम स्क्रीनवरील ॲपमधून प्रिंट उघडत नाही. <b>Safari मध्ये उघडा</b> दाबा: तुमच्या निवडी सोबत जातात आणि तिथे प्रिंट तयार होते. Safari उघडले नाही तर लिंक कॉपी करा आणि Safari मध्ये पेस्ट करा.",
    thisBrowserDidNotOpen:
      "या ब्राउझरने प्रिंट विंडो उघडली नाही. ब्राउझरचे <b>शेअर</b> बटण दाबा आणि <b>प्रिंट</b> निवडा. दुसऱ्या ॲपमधून उघडले असल्यास <b>Safari मध्ये उघडा</b> दाबा: तुमच्या निवडी सोबत जातात.",
    nextHowToPrint: "पुढे: कसे प्रिंट करायचे ›",
    print: "प्रिंट",
    home: "मुख्यपृष्ठ",
    listen: "सोबत",
    library: "संग्रह",
    vedicCalendar: "पंचांग",
    smaller: " लहान",
    larger: " मोठे",
    allSettings: "सर्व सेटिंग्ज",
    settings: "सेटिंग्ज",
    fontThemeLayout: "अक्षरशैली, रंगसंगती, मांडणी",
    defaultSize: "↺ मूळ आकार",
  },
  dates: {
    days: DAYS.mr,
    daysShort: ["रवि", "सोम", "मंगळ", "बुध", "गुरु", "शुक्र", "शनि"],
    months: MONTHS.mr,
    monthsShort: MONTHS.mr,
    /** @param {number} wd @param {number} d @param {number} m */
    day: function (wd, d, m) {
      return DAYS.mr[wd] + ", " + dv(d) + " " + MONTHS.mr[m];
    },
    /** @param {number} wd @param {number} d @param {number} m @param {number} y */
    dayYear: function (wd, d, m, y) {
      return DAYS.mr[wd] + ", " + dv(d) + " " + MONTHS.mr[m] + " " + dv(y);
    },
    /** @param {number} m @param {number} y */
    monthYear: function (m, y) {
      return MONTHS.mr[m] + " " + dv(y);
    },
    /** @param {number} d @param {number} m */
    from: function (d, m) {
      return " (" + dv(d) + " " + MONTHS.mr[m] + "पासून)";
    },
    /** @param {number} m @param {number} wd */
    before: function (m, wd) {
      return " " + MONTHS.mr[m] + ", " + DAYS.mr[wd] + ", ";
    },
  },
  // The launch animation (js/features/launch.js): the first opening of the day
  launch: {
    skip: "पुढे जाण्यासाठी टॅप करा",
    // played again from the top bar's picture: the line under it, ✕, and its picture as a button
    again: "चित्र मोठे पाहण्यासाठी त्यावर टॅप करा",
    close: "बंद करा",
    picture: "चित्र पूर्ण स्क्रीनवर पाहा",
  },
  language: {
    name: "मराठी",
  },
  sankashti: {
    name: "संकष्टी चतुर्थी",
    angName: "अंगारकी संकष्टी चतुर्थी",
    /** @param {string} name */
    today: function (name) {
      return name + " आज";
    },
    /** @param {string} time */
    moonrise: function (time) {
      return "चंद्रोदय <b>" + time + "</b>";
    },
    /** @param {number} wd @param {number} d @param {number} m @param {number} y */
    day: function (wd, d, m, y) {
      return DAYS.mr[wd] + ", " + dv(d) + " " + MONTHS.mr[m] + (y ? " " + dv(y) : "");
    },
    /** @param {number} h @param {string} mi */
    time: function (h, mi) {
      return (h >= 20 || h < 4 ? "रात्री " : h >= 16 ? "सायं. " : "") + dv(((h + 11) % 12) + 1) + ":" + dv(mi);
    },
    late: " (मध्यरात्रीनंतर)",
    yourPlace: "तुमचे ठिकाण",
    /** @param {string} place */
    near: function (place) {
      return place + " जवळ";
    },
    /** @param {string} place */
    place: function (place) {
      return "ठिकाण: " + place;
    },
    noGeo: "हे ब्राउझर ठिकाण देऊ शकत नाही",
    noPlace: "ठिकाण मिळाले नाही",
  },
  // How long a text or a session takes to chant (js/features/routine-time.js, js/core/timing.js)
  time: {
    /** @param {number} n */
    min: function (n) {
      return dv(n) + " मि.";
    },
    /** @param {number} n */
    about: function (n) {
      return "सुमारे " + dv(n) + " मि.";
    },
    /** @param {number} a @param {number} b */
    range: function (a, b) {
      return dv(a) + "–" + dv(b) + " मि.";
    },
    /** @param {number} n */
    aboutL: function (n) {
      return "सुमारे " + dv(n) + " मिनिटे";
    },
    /** @param {number} a @param {number} b */
    rangeL: function (a, b) {
      return dv(a) + " ते " + dv(b) + " मिनिटे";
    },
    /** @param {string} s */
    left: function (s) {
      return s + " बाकी";
    },
    /** @param {string} s */
    total: function (s) {
      return "एकूण " + s;
    },
    /** @param {string} s */
    learned: function (s) {
      return "तुमची स्वतःची गती, Follow ने ऐकून शिकलेली (" + s + " ऐकले).";
    },
    /** @param {string} s */
    learning: function (s) {
      return "Follow ने तुमचे पठण आणखी थोडा वेळ ऐकेपर्यंत वेळ अंदाजे दाखवला जातो (आतापर्यंत " + s + "), किंवा गती निवडा.";
    },
    range0: "Follow ने तुमचे पठण काही मिनिटे ऐकेपर्यंत वेळ अंदाजे दाखवला जातो, किंवा गती निवडा.",
    chosen: "वेळ इथे निवडलेल्या गतीने मोजला जातो.",
    forgot: "विसरले. वेळ पुन्हा अंदाजे दाखवला जातो.",
    week: "प्रत्येक दिवसाचा वेळ, सर्व सत्रे",
    /** @param {string} s */
    aDay: function (s) {
      return "दररोज " + s;
    },
  },
  // Wikipedia, named for screen readers (js/core/wiki.js wikiLabel)
  wiki: {
    mr: "विकिपीडिया",
    hi: "हिंदी विकिपीडिया",
    en: "इंग्रजी विकिपीडिया",
    kn: "कन्नड विकिपीडिया",
    te: "तेलुगू विकिपीडिया",
    gu: "गुजराती विकिपीडिया",
    tab: "नवीन टॅबमध्ये उघडेल",
  },
  // The words the site adds to a text (js/strings/en.js)
  text: {
    refrainWord: "ध्रुपद",
    refrainHow: "(प्रत्येक कडव्यानंतर म्हणावे)",
    version: "पाठभेद",
    // who sings, in a text marked with it: the switch under the heading (solo or group), the part this person sings,
    // and each turn's label (js/features/who-sings.js)
    who: {
      sing: "गायन",
      solo: "सोलो",
      group: "समूह",
      part: "माझा भाग",
      lead: "गायक",
      chorus: "कोरस",
      together: "सर्व",
    },
    refrainNote: "↻ ध्रुपद",
    prev: "मागील",
    next: "पुढील",
    by: "रचना :",
    // a name in a sentence, at {name}, so each language puts it where it goes
    attributed: "{name} यांचे मानले जाते",
    also: "(अशीही मान्यता : {name})",
    compiledBy: "संकलन :",
    traditional: "पारंपरिक",
    // the card at the top of a text with a recording: "Listen: Jagjit Singh" (js/text/content.js listenCards())
    listen: "ऐका",
    lang: { sa: "संस्कृत", mr: "मराठी", hi: "हिंदी" },
  },
  // Play mode (js/features/play.js): a recording played here from a text's Listen card, on through a session
  play: {
    bar: "प्लेअर",
    // one recording: what it does, with no count
    playingOne: "वाजत आहे",
    pausedOne: "थांबवले",
    /** @param {string} i @param {string} n */
    playing: function (i, n) {
      return n + " पैकी " + i + " वाजत आहे";
    },
    /** @param {string} i @param {string} n */
    paused: function (i, n) {
      return "थांबवले · " + n + " पैकी " + i;
    },
    /** @param {string} name */
    next: function (name) {
      return "पुढे: " + name;
    },
    last: "शेवटची",
    prev: "मागील",
    pause: "थांबवा",
    resume: "वाजवा",
    nextButton: "पुढील",
    stop: "बंद करा",
    /** @param {string} who */
    here: function (who) {
      return "इथेच ऐका: " + who;
    },
    stopped: "बंद केले · पुढे ऐकण्यासाठी ▶ दाबा",
    /** @param {string} names */
    skipped: function (names) {
      return "रेकॉर्डिंग नाही, वगळले: " + names;
    },
    /** @param {string} name */
    cant: function (name) {
      return name + " आत्ता वाजत नाही: पुढची लावत आहे";
    },
    /** a text played alone, no next to go on to @param {string} name */
    cantOne: function (name) {
      return name + " आत्ता इथे वाजत नाही";
    },
    locked: "फोन लॉक झाल्यावर थांबले · पुढे ऐकण्यासाठी ▶ दाबा",
    tap: "सुरू करण्यासाठी ▶ दाबा",
    /** @param {string} n */
    done: function (n) {
      return "सर्व " + n + " रेकॉर्डिंग ऐकून झाली";
    },
    noYouTube: "YouTube उघडले नाही: इंटरनेट चालू आहे का?",
  },
};
