// @ts-check
// The menu words in Telugu (తెలుగు), every part's under its name, as in js/strings/en.js (js/core/strings.js).
// Digits stay as they are (1, 2, 3): Telugu menus on phones write them so.

import { DAYS, MONTHS } from "../core/words.js";
import { INITIALS_MAX, MAX_PROFILES } from "../store/profiles.js";
import { MAX_ADDED } from "../core/library.js";

/** "ఉదయం 7:45": the part of the day, then the time @param {number} h 0–23 @param {string} mi */
function clock(h, mi) {
  var part = h < 4 ? "రాత్రి" : h < 6 ? "తెల్లవారుజాము" : h < 12 ? "ఉదయం" : h < 16 ? "మధ్యాహ్నం" : h < 20 ? "సాయంత్రం" : "రాత్రి";
  return part + " " + (((h + 11) % 12) + 1) + ":" + mi;
}

/** "1 పాఠం", "3 పాఠాలు" @param {number} n */
function texts(n) {
  return n + (n === 1 ? " పాఠం" : " పాఠాలు");
}

export default {
  // Backup and restore (js/features/backup.js)
  backup: {
    months: MONTHS.te,
    never: "ఇంకా సేవ్ చేయలేదు",
    /** @param {string} d */
    last: function (d) {
      return "చివరిగా సేవ్ చేసింది " + d;
    },
    saved: "బ్యాకప్ ఫైల్ సేవ్ అయింది",
    shared: "బ్యాకప్ ఫైల్ సిద్ధంగా ఉంది",
    remindFirst: "మీ సెట్టింగ్‌లు, దినచర్య ఈ ఫోన్‌లో మాత్రమే ఉన్నాయి. ఫోన్ వెబ్‌సైట్ డేటాను తొలగించినా మిగిలి ఉండేలా, అప్పుడప్పుడు బ్యాకప్ ఫైల్ సేవ్ చేయండి.",
    remindOwn:
      "మీ దినచర్య ఇప్పుడు మీ సొంతం, అది ఈ ఫోన్‌లో మాత్రమే ఉంది. యాప్ తొలగించినా లేదా ఫోన్ వెబ్‌సైట్ డేటాను తొలగించినా పోకుండా ఉండేలా బ్యాకప్ ఫైల్ సేవ్ చేయండి.",
    /** @param {string} d */
    remind: function (d) {
      return "మీ చివరి బ్యాకప్ ఫైల్ " + d + " న సేవ్ అయింది. కొత్తది సేవ్ చేయాలా?";
    },
    ask: "ఈ ఫైల్ నుండి పునరుద్ధరించాలా?",
    /** @param {string} d @param {string} v */
    from: function (d, v) {
      return d + " న సేవ్ చేయబడింది" + (v ? " (వెర్షన్ " + v + ")" : "") + ".";
    },
    inFile: "ఫైల్‌లో ఉన్నవారు: ",
    added: "ఈ ఫోన్‌లో కొత్తవారు: ",
    replaced: "ఫైల్‌లోని ప్రతితో మార్చబడింది (సెట్టింగ్‌లు, దినచర్య): ",
    removed: "ఈ ఫోన్ నుండి తీసివేయబడింది: ",
    /** @param {string} n */
    then: function (n) {
      return "తర్వాత చదివేవారు: " + n + ".";
    },
    restore: "పునరుద్ధరించు",
    cancel: "రద్దు చేయి",
    ok: "సరే",
    done: "బ్యాకప్ ఫైల్ నుండి పునరుద్ధరించబడింది",
    bad: "ఈ ఫైల్ నుండి పునరుద్ధరించడం సాధ్యం కాదు",
    unsaved: "బ్యాకప్‌ను ఈ ఫోన్‌లో సేవ్ చేయలేకపోయాం. మళ్లీ ప్రయత్నించండి, లేదా బ్యాకప్ ఫైల్‌ను ఉంచుకోండి.",
    problems: {
      "not-json": "ఇది నిత్య ఉపాసన బ్యాకప్ ఫైల్ (.nitya) కాదు.",
      "not-nitya": "ఇది నిత్య ఉపాసన బ్యాకప్ ఫైల్ (.nitya) కాదు.",
      newer:
        "ఈ ఫైల్‌ను యాప్ యొక్క కొత్త వెర్షన్ సేవ్ చేసింది. అప్‌డేట్‌ల కోసం చూడండి (సెట్టింగ్‌లు → గురించి, వెర్షన్ పంక్తిని నొక్కండి), మళ్లీ ప్రయత్నించండి.",
      kind: "ఈ .nitya ఫైల్ పూర్తి బ్యాకప్ కాదు.",
      checksum: "సేవ్ చేసిన తర్వాత ఈ ఫైల్ మారింది లేదా పాడైంది (దాని చెక్‌సమ్ సరిపోలడం లేదు), కాబట్టి ఏదీ పునరుద్ధరించబడలేదు.",
      empty: "ఈ బ్యాకప్‌లో ఎవరూ లేరు.",
      read: "ఫైల్‌ను చదవలేకపోయాం.",
    },
  },
  // People on this phone: the badge and the profile sheet (js/features/profiles.js)
  profiles: {
    title: "ఎవరు చదువుతున్నారు?",
    add: "వ్యక్తిని జోడించు",
    info: "ప్రతి ఒక్కరూ తమ సొంత అక్షర పరిమాణం, భాషలు, థీమ్, దినచర్యను ఈ ఫోన్‌లో ఉంచుకుంటారు.",
    now: "ఇప్పుడు చదువుతున్నవారు",
    edit: "మార్చు",
    addTitle: "వ్యక్తిని జోడించు",
    editTitle: "మార్చు: ",
    name: "పేరు",
    initials: "బ్యాడ్జ్‌పై అక్షరాలు",
    initialsHint: INITIALS_MAX + " అక్షరాల వరకు. ఖాళీగా వదిలితే పేరు నుండి తీసుకుంటాం.",
    colour: "రంగు",
    save: "సేవ్ చేయి",
    cancel: "రద్దు చేయి",
    del: "ఈ వ్యక్తిని తొలగించు",
    /** @param {string} n */
    ask: function (n) {
      return n + " ను తొలగించాలా? వారి సెట్టింగ్‌లు, దినచర్య ఈ ఫోన్ నుండి తీసివేయబడతాయి. ముందు సేవ్ చేసిన బ్యాకప్ ఫైల్‌లో అవి ఇంకా ఉంటాయి.";
    },
    yes: "తొలగించు",
    close: "మూసివేయి",
    empty: "దయచేసి పేరు రాయండి.",
    taken: "ఈ ఫోన్‌లో ఇప్పటికే ఈ పేరుతో ఒకరు ఉన్నారు.",
    full: MAX_PROFILES + " మందికి మాత్రమే చోటు ఉంది.",
    /** @param {string} n */
    switched: function (n) {
      return "ఇప్పుడు చదువుతున్నవారు: " + n;
    },
    /** @param {string} n */
    deleted: function (n) {
      return n + " తొలగించబడ్డారు";
    },
    chip: "ప్రొఫైల్: ",
    me: "నేను",
  },
  // The Library by category and the categories sheet (js/features/library.js)
  library: {
    open: "విభాగాలను మార్చు",
    // Book order | A–Z at the top of the list
    order: "పాఠ్యాల క్రమం",
    bookOrder: "అసలు క్రమం",
    aToZ: "అకారాది",
    title: "విభాగాలు",
    texts: "పాఠాలు",
    textsInfo: "ప్రతి పాఠం ఏ విభాగంలో ఉండాలో ఎంచుకోండి.",
    info: "ఇక్కడ చదివే అందరి కోసం ఈ ఫోన్‌లో ఉంచబడుతుంది, బ్యాకప్ ఫైల్‌లలో సేవ్ అవుతుంది. పాఠాల పదాలు ఎప్పటికీ మారవు.",
    add: "విభాగాన్ని జోడించు",
    rename: "పేరు మార్చు",
    addTitle: "విభాగాన్ని జోడించు",
    renameTitle: "పేరు మార్చు: ",
    mrName: "మరాఠీలో పేరు",
    enName: "ఇంగ్లీషులో పేరు",
    hint: "ఒకటి చాలు: రెండింటికీ అదే వాడతాం.",
    save: "సేవ్ చేయి",
    cancel: "రద్దు చేయి",
    /** @param {string} n */
    reset: function (n) {
      return "అసలు పేరు వాడు: " + n;
    },
    del: "ఈ విభాగాన్ని తొలగించు",
    builtIn: "అంతర్నిర్మితం: ఈ ఫోన్‌లో పేరు మార్చవచ్చు, తొలగించలేరు.",
    /** @param {string} n */
    ask: function (n) {
      return n + " ను తొలగించాలా? దాని పాఠాలు మొదట ఉన్న విభాగాలకు తిరిగి వెళ్తాయి.";
    },
    yes: "తొలగించు",
    close: "మూసివేయి",
    empty: "దయచేసి పేరు రాయండి.",
    taken: "మరో విభాగానికి ఇప్పటికే ఈ పేరు ఉంది.",
    full: "మీ సొంత " + MAX_ADDED + " విభాగాలకు చోటు ఉంది.",
    /** @param {number} n */
    count: function (n) {
      return n === 0 ? "ఇంకా పాఠాలు లేవు (సంగ్రహంలో చూపబడదు)" : texts(n);
    },
    /** @param {string} t @param {string} c */
    moved: function (t, c) {
      return t + ": ఇప్పుడు " + c + " విభాగంలో";
    },
    /** @param {string} t */
    catFor: function (t) {
      return t + ": విభాగం";
    },
    /** @param {string} n */
    added: function (n) {
      return n + " జోడించబడింది";
    },
    /** @param {string} n */
    renamed: function (n) {
      return "పేరు మారింది: " + n;
    },
    /** @param {string} n */
    deleted: function (n) {
      return n + " తొలగించబడింది";
    },
  },
  // Home: the date, the sessions and their texts (js/features/today-card.js)
  today: {
    days: DAYS.te,
    months: MONTHS.te,
    sessions: { morning: "ఉదయం", afternoon: "మధ్యాహ్నం", evening: "సాయంత్రం" },
    tabs: "సమయం",
    unset: "ఏదీ నిర్ణయించలేదు",
    texts: texts,
    none: "ఏదీ ప్రణాళిక లేదు",
    /** @param {string} s */
    empty: function (s) {
      return s + " సమయానికి ఇంకా ఏదీ ప్రణాళిక లేదు. ";
    },
    add: "పాఠాలు జోడించు",
    edit: "మార్చు",
    /** @param {string} s */
    editL: function (s) {
      return "దినచర్య మార్చు: " + s;
    },
    end: "ఈరోజు",
    ended: "ఈ సమయం ముగిసింది",
    prev: "ముందటి రోజు",
    next: "తర్వాతి రోజు",
    today: "ఈరోజు",
    tomorrow: "రేపు",
    yesterday: "నిన్న",
    /** @param {number} n */
    later: function (n) {
      return n + " రోజుల్లో";
    },
    /** @param {number} n */
    ago: function (n) {
      return n + " రోజుల క్రితం";
    },
  },
  welcome: {
    title: "నిత్య ఉపాసనకు స్వాగతం",
    app: "నిత్య ఉపాసన",
    what: "రోజువారీ స్తోత్రాలు, హారతులు, మంత్రాలు. తెరవగానే ఇప్పుడు ఏమి పఠించాలో చూపిస్తుంది.",
    facts: ["ఇంటర్నెట్ లేకుండా పనిచేస్తుంది", "సమాచారం మీ ఫోన్‌లోనే ఉంటుంది", "ఖాతా తెరవాల్సిన అవసరం లేదు", "మీ పఠనంతో పాటు పంక్తిని చూపిస్తుంది"],
    first: "పాఠాలు",
    second: "మరియు ఇంగ్లీష్",
    name: "మీ పేరు ఏమిటి?",
    namePh: "మీ పేరు",
    nameNote: "మీ దినచర్యపై, ముద్రించిన ప్రతిపై కనిపిస్తుంది. ఇది ఈ ఫోన్‌లోనే ఉంటుంది.",
    next: "ముందుకు",
    guest: "అతిథిగా కొనసాగండి",
    back: "వెనక్కి",
    routine: "రోజువారీ దినచర్యను ఎంచుకోండి",
    routineNote: "మీ దగ్గర ఉన్న సమయాన్ని బట్టి ఎంచుకోండి. ఎప్పుడైనా మార్చవచ్చు.",
    own: "మీ దినచర్యను మీరే తయారు చేసుకున్నారు: అది అలాగే ఉంటుంది.",
    change: "ఎప్పుడైనా మార్చండి",
    editTip: "ఉదయం లేదా సాయంత్రం పక్కన: పాఠాలు జోడించండి లేదా తీసివేయండి",
    badgeTip: "పైన ఉన్న మీ బ్యాడ్జ్: దినచర్య లేదా పేరు మార్చండి",
    start: "ప్రారంభించు",
    /** @param {string} n */
    done: function (n) {
      return "స్వాగతం, " + n;
    },
  },

  // The routine builder and its Add texts picker (js/features/routine-builder.js)
  routine: {
    /** @param {string} n */
    title: function (n) {
      return n + " దినచర్య";
    },
    /** The first person's, while they are still named "Me" */
    mine: "నా దినచర్య",
    sessions: { morning: "ఉదయం", afternoon: "మధ్యాహ్నం", evening: "సాయంత్రం" },
    sessionG: "సమయం",
    modes: { fixed: "ప్రతిరోజూ ఒకటే", weekday: "వారంలో రోజును బట్టి వేరు" },
    modeG: "ఏ రోజులు",
    days: DAYS.te,
    short: ["ఆది", "సోమ", "మంగళ", "బుధ", "గురు", "శుక్ర", "శని"],
    dayG: "రోజు",
    texts: texts,
    /** @param {string} s @param {number | null} d */
    what: function (s, d) {
      return d === null ? "ప్రతిరోజూ " + s : this.days[d] + " " + s;
    },
    copy: "ఇతర రోజులకు కాపీ చేయి…",
    /** @param {string} w */
    copyTo: function (w) {
      return w + ": ఈ జాబితాను వీటికి కాపీ చేయి:";
    },
    copyGo: "కాపీ చేయి",
    cancel: "రద్దు చేయి",
    /** @param {string[]} d */
    copied: function (d) {
      return d.length ? d.join(", ") + " రోజులకు కాపీ అయింది" : "ఏ రోజూ ఎంచుకోలేదు";
    },
    /** @param {string} t */
    up: function (t) {
      return t + " ను పైకి జరుపు";
    },
    /** @param {string} t */
    down: function (t) {
      return t + " ను కిందికి జరుపు";
    },
    /** @param {string} t */
    remove: function (t) {
      return t + " ను తీసివేయి";
    },
    /** @param {string} t @param {number} i @param {number} n */
    moved: function (t, i, n) {
      return t + " ఇప్పుడు " + n + " లో " + i + "వ స్థానంలో";
    },
    /** @param {string} t */
    removed: function (t) {
      return t + " తీసివేయబడింది";
    },
    /** @param {string} t @param {number} n */
    added: function (t, n) {
      return t + " జోడించబడింది, " + n + " లో " + n + "వది";
    },
    /** @param {string} w */
    empty: function (w) {
      return w + ": ఇంకా పాఠాలు లేవు. మొదలుపెట్టడానికి పాఠాలు జోడించండి.";
    },
    hint: "కీబోర్డ్‌లో Alt+↑/↓ జరుపుతుంది",
    add: "పాఠాలు జోడించు",
    /** @param {string} w */
    addTo: function (w) {
      return w + ": పాఠాలు జోడించు";
    },
    search: "వెతుకు (మరాఠీ లేదా ఇంగ్లీషు)",
    none: "ఏదీ దొరకలేదు",
    done: "పూర్తయింది",
    /** @param {number} n */
    found: function (n) {
      return n === 1 ? "1 పాఠం దొరికింది" : n + " పాఠాలు దొరికాయి";
    },
    /** @param {string} d */
    toFixed: function (d) {
      return d + ": ఈ జాబితా ఇప్పుడు ప్రతిరోజూ వాడబడుతుంది";
    },
    toWeek: "ఇప్పుడు వారంలో ప్రతి రోజుకూ సొంత జాబితా ఉండవచ్చు",
    /** @param {string} d */
    fixAsk: function (d) {
      return d + ": ఈ జాబితాను ప్రతిరోజూ వాడాలా? ఇతర రోజుల సొంత జాబితాలు తీసివేయబడతాయి.";
    },
    fixGo: "ప్రతిరోజూ వాడు",
    bases: {
      short: "సంక్షిప్త",
      daily: "దైనిక",
      full: "పూర్ణ",
      extended: "విస్తృత",
    },
    baseG: "సిద్ధమైన దినచర్య",
    baseInfo: {
      short: "ఉదయం అథర్వశీర్షం మరియు రోజువారీ హారతులు, సాయంత్రం హారతులు",
      daily: "ఉదయం అథర్వశీర్షం, పురుషసూక్తం, శ్రీసూక్తం మరియు ఆ రోజు హారతులు, సాయంత్రం ఆ రోజు హారతులు",
      full: "దైనిక, దానితో పాటు ప్రతి రోజు అష్టకాలు మరియు స్తోత్రాలు",
      extended: "పూర్ణ, దానితో పాటు లఘున్యాసం, శ్రీరుద్రం, దుర్గాసూక్తం మరియు పెద్ద స్తోత్రాలు",
    },
    /** @param {number} a @param {number} b */
    perDay: function (a, b) {
      return "రోజుకు " + (a === b ? a : a + "–" + b) + " పాఠాలు";
    },
    /** @param {string} b */
    follow: function (b) {
      return "మీరు " + b + " అనుసరిస్తున్నారు. దానికి తర్వాత చేర్చే పాఠాలు మీకూ వస్తాయి.";
    },
    /** @param {string} b */
    own: function (b) {
      return b + " నుండి చేసిన మీ సొంత దినచర్య. మీరు చేసినట్లే ఉంటుంది.";
    },
    /** @param {string} b */
    goBack: function (b) {
      return "మళ్ళీ " + b + " వాడు";
    },
    /** @param {string} b */
    replaceAsk: function (b) {
      return "మీ దినచర్యకు బదులుగా " + b + " వాడాలా? మీ మార్పులు పోతాయి.";
    },
    /** @param {string} b */
    use: function (b) {
      return b + " వాడు";
    },
    /** @param {string} b */
    now: function (b) {
      return "ఇప్పుడు " + b + " దినచర్య";
    },
    /** Settings → Routine: the one followed @param {string} b */
    setting: function (b) {
      return b;
    },
    /** Settings → Routine: their own, and which it came from @param {string} b */
    ownSetting: function (b) {
      return "మీ సొంతం, " + b + " నుండి";
    },
  },
  // The print builder's What step: Texts, Today, Routine (js/print/what.js)
  printWhat: {
    what: "ఏమి ముద్రించాలి",
    search: "సంగ్రహంలో వెతుకు",
    all: "అన్ని పాఠాలు",
    selectAll: "అన్నీ ఎంచుకో",
    clear: "తుడిచివేయి",
    none: "ఏ పాఠమూ సరిపోలలేదు",
    texts: texts,
    pick: "కనీసం ఒక పాఠాన్ని ఎంచుకోండి",
    tabs: { texts: "సంగ్రహం", routine: "దినచర్య" },
    who: "దినచర్య",
    when: "ఎప్పుడు",
    /** The day Home shows, when it is today @param {string} d the weekday */
    today: function (d) {
      return "ఈరోజు · " + d;
    },
    week: "వారమంతా",
    sessions: "సమయాలు",
    allS: "అన్నీ",
    order: "ప్రతిదీ ఒకసారి, దినచర్య క్రమంలో",
    nothing: "ఎంచుకున్న రోజుల్లో, సమయాల్లో పాఠాలు లేవు",
  },
  // The Vedic calendar: the line on Home, the calendar page, This week and 15 days (js/features/vedic-calendar.js)
  calendar: {
    clock: clock,
    /** "మంగళవారం 28 జులై" @param {number} wd @param {number} d @param {number} m */
    dayLabel: function (wd, d, m) {
      return DAYS.te[wd] + " " + d + " " + MONTHS.te[m];
    },
    open: " (పంచాంగం తెరువు)",
    sunrise: "సూర్యోదయం",
    sunset: "సూర్యాస్తమయం",
    noRise: "ఈ రోజు చంద్రోదయం లేదు",
    /** @param {number} d @param {string} time */
    until: function (d, time) {
      return (d >= 0 ? DAYS.te[d] + " " : "") + time + " వరకు";
    },
    amanta: "అమాంత",
    today: "ఈరోజు",
    loc: "నా స్థానాన్ని వాడు",
    // Home, where the time zone names no city: the card's place, a tap uses the phone's location
    noLoc: "పంచాంగం చూడటానికి మీ స్థానాన్ని వాడండి",
    pic: "చిత్రాన్ని పూర్తి తెరపై చూపు",
    prev: "ముందటి నెల",
    nextM: "తర్వాతి నెల",
    thisMonth: "ఈ నెల",
    key: ["శుక్ల పక్షం", "కృష్ణ పక్షం", "పౌర్ణమి", "అమావాస్య"],
    keyNote: "సూర్యోదయం నాటి తిథి · + తర్వాతి సూర్యోదయానికి ముందే మొదలై ముగిసే (క్షయ) తిథి",
    vriddhi: "ముందటి రోజు తిథే (వృద్ధి)",
    kshaya: "క్షయ తిథి: ",
    near: "సూర్యోదయానికి చాలా దగ్గర: ముద్రిత పంచాంగంలో పక్క తిథి ఉండవచ్చు.",
    /** @param {string} p */
    note: function (p) {
      return "ఈ ఫోన్‌లో " + p + " కోసం లెక్కించబడింది. వివరాలు చూడడానికి ఒక రోజును నొక్కండి.";
    },
    /** @param {number} d @param {number} m @param {string} what */
    showing: function (d, m, what) {
      return d + " " + MONTHS.te[m] + ": " + what;
    },
    week: "ఈ వారం",
    /** Home's Coming up (#upw): the next three from the day shown */
    coming: "రాబోయే రోజుల్లో",
    day: "రోజు",
    month: "నెల",
    up: "15 రోజులు",
    prevDay: "ముందటి రోజు",
    nextDay: "తర్వాతి రోజు",
    prevU: "ముందటి 15 రోజులు",
    nextU: "తర్వాతి 15 రోజులు",
    todayB: "ఈరోజు",
    view: "చూపు",
    upTitle: "తర్వాతి 15 రోజులు",
    nextWeek: "వచ్చే వారం",
    uYesterday: "నిన్న",
    /** @param {number} n */
    uAgo: function (n) {
      return n + " రోజుల క్రితం";
    },
    uToday: "ఈరోజు",
    uTomorrow: "రేపు",
    /** @param {number} n */
    uIn: function (n) {
      return n + " రోజుల్లో";
    },
    /** @param {number} a @param {number} b */
    uDays: function (a, b) {
      return "రోజు " + a + (a === b ? "" : "–" + b);
    },
    /** @param {string} d */
    uUntil: function (d) {
      return d + " వరకు";
    },
    uNone: "ఈ రోజుల్లో ఏదీ గుర్తించలేదు.",
    kinds: {
      fest: "పండుగలు",
      sk: "సంకష్టి",
      pradosh: "ప్రదోషం",
      hol: "సెలవులు",
    },
    /** Settings: the public holidays Home's Coming up shows (P.hol), by the groups of content/holidays.json */
    holHome: "సెలవులు చూపించు",
    groups: { us: "అమెరికా", in: "భారత్", mh: "మహారాష్ట్ర", ka: "కర్ణాటక" },
  },
  // The top bar (js/features/bars.js)
  bar: {
    /** @param {string} t */
    home: function (t) {
      return "ముఖపుట: " + t;
    },
    find: "పాఠం లేదా పంక్తిని వెతుకు",
  },
  // The bottom bar's Prev and Next (js/features/bottom-bar.js)
  listen: {
    download: "డౌన్‌లోడ్ చేయండి",
    notNow: "ఇప్పుడు వద్దు",
    /** @param {string} mb */
    ask: function (mb) {
      return "‘వెంట’ పఠనాన్ని విని అది ఎక్కడ ఉందో చూపిస్తుంది. మొదటిసారి " + mb + " MB డౌన్‌లోడ్ అవుతుంది (Wi-Fi మంచిది). విన్నది ఈ ఫోన్‌లోనే ఉంటుంది.";
    },
    downloading: "‘వెంట’ డౌన్‌లోడ్ అవుతోంది…",
    starting: "‘వెంట’ ప్రారంభమవుతోంది…",
    listening: "వింటోంది…",
    /** @param {string} t  the text's title, as HTML */
    following: function (t) {
      return "ఇప్పుడు: " + t;
    },
    stop: "ఆపండి",
    close: "మూసివేయండి",
    noMic: "‘వెంట’కి మైక్రోఫోన్ కావాలి. ఫోన్ సెట్టింగ్స్‌లో ఈ సైట్‌కు అనుమతి ఇచ్చి, మళ్ళీ ప్రయత్నించండి.",
    offline: "ఇంటర్నెట్ లేదు. ‘వెంట’ ఒక్కసారి మాత్రమే డౌన్‌లోడ్ అవుతుంది; ఇంటర్నెట్ ఉన్నప్పుడు మళ్ళీ ప్రయత్నించండి.",
    failed: "ఈ ఫోన్‌లో ‘వెంట’ ప్రారంభం కాలేదు.",
    /** @param {string} n  minutes */
    idle: function (n) {
      return "‘వెంట’ ఆగింది: " + n + " నిమిషాలు జపం వినబడలేదు. మళ్ళీ ప్రారంభించడానికి ‘వెంట’ నొక్కండి.";
    },
    gpu: "‘వెంట’: వేగవంతమైన విధానం",
    gpuNote: "సుమారు 3 రెట్లు వేగం, తక్కువ బ్యాటరీ",
    gpuBadge: "వేగం",
    cpu: "‘వెంట’: సాధారణ విధానం",
    cpuNote: "ప్రతి ఫోన్‌లో పని చేస్తుంది, ఎక్కువ బ్యాటరీ వాడుతుంది",
    cpuBadge: "సాధారణ",
    fastFailed: "ఈ ఫోన్‌లో వేగవంతమైన విధానం పని చేయలేదు",
    fastFailedNote: "బదులుగా సాధారణ విధానం వాడబడుతుంది. నివేదిక పంపితే ఇక్కడ వేగవంతమైన విధానం పని చేసేలా చేయడానికి సహాయపడుతుంది.",
    shareReport: "నివేదిక పంపండి",
    reportCopied: "నివేదిక కాపీ అయింది",
    // Settings → About → Follow: how Follow went the last few times (js/features/follow-report.js)
    followReportNote: "ఈ ఫోన్‌లోనే ఉంటుంది. పంపడానికి నొక్కండి.",
    // the row's title is the link that shares: the title seen, Share heard first
    shareLink: '<span class="sr">పంపండి: </span>‘వెంట’ ఎలా సాగింది',
    gpuFailed: "ఈ ఫోన్‌లో వేగవంతమైన విధానం పని చేయలేదు. సాధారణ విధానంలో కొనసాగడానికి యాప్‌ను మళ్ళీ ప్రారంభించండి.",
    stuck: "‘వెంట’ స్పందించడం ఆగిపోయింది. మళ్ళీ ప్రారంభించడానికి యాప్‌ను మళ్ళీ ప్రారంభించండి.",
    noSound: "మైక్రోఫోన్ నుండి శబ్దం రావడం లేదు. ‘మళ్ళీ ప్రారంభించండి’ నొక్కండి. మళ్ళీ అలాగే జరిగితే యాప్‌ను పూర్తిగా మూసివేసి (పైకి జరిపి) మళ్ళీ తెరవండి.",
    restart: "మళ్ళీ ప్రారంభించండి",
    again: "‘వెంట’ ప్రారంభించడానికి సిద్ధంగా ఉంది.",
    start: "ప్రారంభించండి",
    stalled: "డౌన్‌లోడ్ ఆగిపోయింది. ఇంటర్నెట్ చూసి మళ్ళీ ప్రయత్నించండి; వచ్చిన భాగం దాచబడింది.",
    /** @param {string} mb */
    noSpace: function (mb) {
      return "ఈ ఫోన్‌లో తగినంత స్థలం లేదు: ‘వెంట’కి సుమారు " + mb + " MB ఇంకా కావాలి. కొంత స్థలం ఖాళీ చేసి మళ్ళీ ప్రయత్నించండి.";
    },
    dlTitle: "ఈ ఫోన్‌లో ఉంచండి",
    /** @param {string} mb */
    dlOn: function (mb) {
      return "డౌన్‌లోడ్ అయింది · " + mb + " MB";
    },
    /** @param {string} mb */
    dlOff: function (mb) {
      return "డౌన్‌లోడ్ కాలేదు · " + mb + " MB";
    },
    /** @param {string} p  percent */
    dlBusy: function (p) {
      return "డౌన్‌లోడ్ అవుతోంది… " + p + "%";
    },
    memTitle: "ఇప్పుడు మెమరీ వాడుకలో ఉంది",
    memNote: "ఇప్పుడు వాడుకలో ఉంది. 2 నిమిషాల తర్వాత తనంతట తానే ఖాళీ అవుతుంది.",
    memUse: "‘వెంట’ వింటున్నప్పుడు వాడుకలో ఉంది",
    stopFirst: "దీన్ని మార్చడానికి ముందు ‘వెంట’ ఆపండి.",
    askRemove: "‘వెంట’ డౌన్‌లోడ్ తీసివేయాలా?",
    /** @param {string} mb */
    askRemoveText: function (mb) {
      return "దీనివల్ల ఈ ఫోన్‌లో " + mb + " MB ఖాళీ అవుతుంది. తదుపరిసారి ‘వెంట’ నొక్కినప్పుడు మళ్ళీ డౌన్‌లోడ్ చేసే ముందు అది అడుగుతుంది.";
    },
    remove: "తీసివేయండి",
    askDownload: "‘వెంట’ ఇప్పుడు డౌన్‌లోడ్ చేయాలా?",
    /** @param {string} mb */
    askDownloadText: function (mb) {
      return mb + " MB, ఈ ఫోన్‌లో దాచబడుతుంది, కాబట్టి ‘వెంట’ ఆగకుండా ప్రారంభమవుతుంది. Wi-Fi మంచిది.";
    },
    askFree: "‘వెంట’ మెమరీని ఖాళీ చేయాలా?",
    askFreeText: "డౌన్‌లోడ్ ఈ ఫోన్‌లోనే ఉంటుంది. తదుపరిసారి ‘వెంట’ నొక్కినప్పుడు ప్రారంభం కావడానికి కొన్ని సెకన్లు ఎక్కువ పడుతుంది.",
    freeMemory: "మెమరీ ఖాళీ చేయండి",
    cancel: "రద్దు చేయండి",
    freed: "‘వెంట’ మెమరీ ఖాళీ అయింది",
    /** @param {string} mb */
    removed: function (mb) {
      return "డౌన్‌లోడ్ తీసివేయబడింది · " + mb + " MB ఖాళీ";
    },
    doneDownload: "‘వెంట’ డౌన్‌లోడ్ అయింది",
    checkTitle: "ఈ ఫోన్‌లో ‘వెంట’ను పరీక్షించండి",
    /** @param {string} n  minutes */
    checkNote: function (n) {
      return "సుమారు " + n + " నిమిషాలు పడుతుంది.";
    },
    /** @param {string} mb */
    checkNeeds: function (mb) {
      return "ముందుగా " + mb + " MB డౌన్‌లోడ్ చేయాలి.";
    },
    checkGo: "డౌన్‌లోడ్ చేసి పరీక్షించండి",
    /** @param {string} n  the step @param {string} m  of how many */
    checking: function (n, m) {
      return "పరీక్షిస్తోంది… " + m + " లో " + n;
    },
    checkKeepOpen: "యాప్ దానంతట అదే మళ్ళీ ప్రారంభమవుతుంది. దయచేసి దాన్ని తెరిచే ఉంచండి.",
    checkDone: "పరీక్ష పూర్తయింది",
    checkThanks: "ధన్యవాదాలు! దయచేసి ఫలితాలు పంపండి.",
    shareResults: "ఫలితాలు పంపండి",
    resultsCopied: "ఫలితాలు కాపీ అయ్యాయి",
    checkShown: "‘వెంట’ పరీక్ష ఇప్పుడు కింద అందుబాటులో ఉంది.",
  },
  bottomBar: {
    prev: "‹ ముందటిది",
    next: "తర్వాతి ›",
  },
  // A piece's fold button (js/core/apply.js)
  fold: {
    open: "ఈ భాగాన్ని చూపు",
    fold: "ఈ భాగాన్ని మడువు",
  },
  // The reading sheet (js/features/reading-sheet.js) and Settings → Languages (js/features/languages.js)
  languages: {
    both: "రెండూ",
    second: "+ రెండవ భాష",
    none: "ఏదీ వద్దు",
    simple: "సరళం",
    scholarly: "శాస్త్రీయం",
    refrain: "↻ పల్లవి",
    close: "మూసివేయి",
    reset: "అక్షర పరిమాణాన్ని మొదటికి తెచ్చు",
    /** @param {string} pct */
    size: function (pct) {
      return "అక్షర పరిమాణం " + pct + "%";
    },
  },
  // Dhrupad once or after every verse (js/features/dhrupad-button.js)
  dhrupad: {
    once: "ధ్రుపదం ఒకసారి చూపబడింది",
    every: "ప్రతి పద్యం తర్వాత ధ్రుపదం",
  },
  // Settings (js/features/settings-panel.js)
  settings: {
    /** @param {string} why */
    failed: function (why) {
      return "మార్పును పూర్తి చేయలేకపోయాం (" + why + ")";
    },
  },
  // The full-screen picture (js/features/picture-viewer.js)
  pictureViewer: {
    hint: "పెద్దగా చూడడానికి రెండు వేళ్లతో విడదీయండి లేదా రెండుసార్లు నొక్కండి",
  },
  // The Books tab's clouds (js/features/pdfs.js)
  pdfs: {
    saved: "ఈ ఫోన్‌లో సేవ్ అయింది",
    online: "ఆన్‌లైన్‌లో మాత్రమే",
  },
  // Offline use and Check for updates (js/features/offline.js): Settings → About
  offline: {
    state: {
      idle: "ఆఫ్‌లైన్‌కు సిద్ధం",
      save: "ఆఫ్‌లైన్ కోసం సేవ్ అవుతోంది…",
      off: "సేవ్ చేసిన ప్రతి వాడుకలో ఉంది",
    },
    // the version line in Settings → About: what Check for updates found (under the version), and the round
    // button's name in each state
    update: {
      check: "అప్‌డేట్‌ల కోసం చూడు",
      busy: "కొత్త వెర్షన్ కోసం చూస్తోంది…",
      ok: "మీ దగ్గర తాజా వెర్షన్ ఉంది",
      off: "ఇంటర్నెట్ లేదు · మళ్లీ ప్రయత్నించడానికి నొక్కండి",
      restart: "సేవ్ అయింది. యాప్‌ను మూసి మళ్లీ తెరవండి",
      failed: "కొత్త వెర్షన్ సేవ్ కాలేదు · మళ్లీ ప్రయత్నించడానికి నొక్కండి",
    },
    button: {
      check: "అప్‌డేట్‌ల కోసం చూడు",
      busy: "చూస్తోంది…",
      ok: "మళ్లీ చూడు",
      off: "మళ్లీ ప్రయత్నించండి",
      restart: "అప్‌డేట్‌ను ఎలా పూర్తి చేయాలి",
      failed: "మళ్లీ ప్రయత్నించండి",
    },
    version: "వెర్షన్",
    how: "ఎలా?",
    // How? after an update saved on Safari, iPhone or iPad: how to close the app and open it again, for each device
    finish: {
      title: "అప్‌డేట్‌ను పూర్తి చేయండి",
      /** @param {string} v the new version ("1.39.3") */
      saved: function (v) {
        return "వెర్షన్ " + v + " ఈ పరికరంలో సేవ్ అయింది";
      },
      device: "మీ పరికరం",
      kept: "మీ సెట్టింగ్‌లు అలాగే ఉంటాయి.",
      ok: "సరే",
      close: "మూసివేయి",
      iphone: {
        s1: "స్క్రీన్ కింది నుండి పైకి జరిపి ఆగండి",
        h1: "తెరిచిన యాప్‌లు పక్కపక్కనే కనిపిస్తాయి.",
        s2: "ఈ యాప్‌ను పైకి జరిపి మూసివేయండి",
        h2: "లేదా సైట్ అక్కడ తెరిచి ఉంటే Safari. ఏదీ పోదు.",
        s3: "హోమ్ స్క్రీన్‌లో దాని ఐకాన్ నొక్కండి",
        h3: "ఇది కొత్త వెర్షన్‌తో తెరుచుకుంటుంది.",
      },
      ipad: {
        s1: "స్క్రీన్ కింది నుండి పైకి జరిపి ఆగండి",
        h1: "హోమ్ బటన్ ఉన్న iPadలో దాన్ని రెండుసార్లు నొక్కండి.",
        s2: "ఈ యాప్‌ను పైకి జరిపి మూసివేయండి",
        h2: "లేదా సైట్ అక్కడ తెరిచి ఉంటే Safari. ఏదీ పోదు.",
        s3: "హోమ్ స్క్రీన్‌లో దాని ఐకాన్ నొక్కండి",
        h3: "ఇది కొత్త వెర్షన్‌తో తెరుచుకుంటుంది.",
      },
      mac: {
        s1: "మూసివేయడానికి ⌘Q నొక్కండి",
        h1: "Safari, లేదా Dockకి జోడించి ఉంటే ఈ యాప్.",
        s2: "దాన్ని మళ్లీ తెరవండి",
        h2: "Dock నుండి, లేదా Safari తెరిచి ఈ సైట్.",
      },
    },
    usingSaved: "ఇంటర్నెట్ లేదు. సేవ్ చేసిన ప్రతిని వాడుతున్నాం.",
    loading: "కొత్త వెర్షన్, తెరుచుకుంటోంది…",
    notSaved: "కొత్త వెర్షన్ సేవ్ కాలేదు. ఇదే వెర్షన్ వాడుకలో ఉంటుంది.",
    notSavedWhy: "అప్‌డేట్ సేవ్ కాలేదు",
    /** @param {string} v the new version ("v1.37.17") */
    reopen: function (v) {
      return "వెర్షన్ " + v + " సేవ్ అయింది. పూర్తి చేయడానికి యాప్‌ను మూసి మళ్లీ తెరవండి.";
    },
  },
  // Search and Recent (js/features/search.js)
  search: {
    /** @param {string} name */
    remove: function (name) {
      return "తీసివేయి: " + name;
    },
    nothing: "ఏదీ దొరకలేదు",
    /** @param {number} n -1: 40 or more */
    lines: function (n) {
      return (n < 0 ? "40 లేదా ఎక్కువ" : n) + (n == 1 ? " ఫలితం" : " ఫలితాలు");
    },
    /** @param {number} t @param {number} n the lines; -1: 40 or more */
    both: function (t, n) {
      return texts(t) + ", " + (n < 0 ? "40 లేదా ఎక్కువ" : n) + (n == 1 ? " పంక్తి" : " పంక్తులు");
    },
    texts: "పాఠాలు",
    linesHead: "పంక్తులు",
  },
  install: {
    what: "రోజువారీ ఉపాసన: వేదమంత్రాలు, ఆరతులు, అష్టకాలు మరియు పంచాంగం. ఇంటర్నెట్ లేకపోయినా పనిచేస్తుంది.",
    install: "యాప్ ఇన్‌స్టాల్ చేయండి",
    installDesk: "ఈ కంప్యూటర్‌లో ఇన్‌స్టాల్ చేయండి",
    oneTap: "ఒక్క నొక్కుతో ఇతర యాప్‌ల లాగే హోమ్ స్క్రీన్‌కు వస్తుంది. ఉచితం: యాప్ స్టోర్ లేదు, సైన్-ఇన్ లేదు.",
    orMenu: "లేదా బ్రౌజర్ మెనూ నుండి",
    add: "హోమ్ స్క్రీన్‌కు జోడించండి",
    addMac: "Dock కు జోడించండి",
    steps: {
      ios26: [
        'కింద చిరునామా పట్టీలో {more} నొక్కండి (లేదా {share} <b lang="en">Share</b> కనిపిస్తే అది)',
        '{share} <b lang="en">Share</b> నొక్కండి',
        'కిందికి జరిపి <b lang="en">Add to Home Screen</b> నొక్కండి (లేదా ముందుగా <b lang="en">View More</b>)',
        '<b lang="en">Open as Web App</b> ఆన్‌లో ఉంచి, <b lang="en">Add</b> నొక్కండి',
      ],
      ios: ["స్క్రీన్ కింద {share} నొక్కండి", 'కిందికి జరిపి <b lang="en">Add to Home Screen</b> నొక్కండి', 'పైన కుడివైపు <b lang="en">Add</b> నొక్కండి'],
      ipad: ["పైన కుడివైపు {share} నొక్కండి", '<b lang="en">Add to Home Screen</b> నొక్కండి', '<b lang="en">Add</b> నొక్కండి'],
      iosBrowser: [
        "పైన కుడివైపు, చిరునామా పక్కన {share} నొక్కండి",
        '<b lang="en">Add to Home Screen</b> నొక్కండి (కనిపించకపోతే కిందికి జరపండి)',
        '<b lang="en">Add</b> నొక్కండి',
      ],
      android: [
        "పైన కుడివైపు {menu} నొక్కండి",
        '<b lang="en">Install app</b> లేదా <b lang="en">Add to Home screen</b> నొక్కండి',
        '<b lang="en">Install</b> నొక్కండి',
      ],
      samsung: [
        "కింద కుడివైపు {lines} నొక్కండి",
        '<b lang="en">Add page to</b>, తర్వాత <b lang="en">Home screen</b> నొక్కండి',
        '<b lang="en">Add</b> నొక్కండి',
      ],
      androidFirefox: ["పైన కుడివైపు {menu} నొక్కండి", '<b lang="en">Add app to Home screen</b> నొక్కండి', '<b lang="en">Add</b> నొక్కండి'],
      desktop: ["చిరునామా పట్టీ కుడి చివర ఇన్‌స్టాల్ గుర్తును క్లిక్ చేయండి, లేదా బ్రౌజర్ మెనూ తెరవండి", '<b lang="en">Install</b> క్లిక్ చేయండి'],
      mac: [
        'మెనూ బార్‌లోని <b lang="en">File</b> లేదా Safari టూల్‌బార్‌లోని {share} క్లిక్ చేయండి',
        '<b lang="en">Add to Dock…</b>, తర్వాత <b lang="en">Add</b> క్లిక్ చేయండి',
      ],
    },
    safariFirst: "ముందుగా ఈ పేజీని Safari లో తెరవండి",
    safariWhy: "ఈ యాప్ సొంత బ్రౌజర్ హోమ్ స్క్రీన్‌కు యాప్‌లను జోడించలేదు. Safari కొన్ని నొక్కులలో జోడిస్తుంది.",
    safariOld: '⋯ లేదా దిక్సూచి గుర్తు నొక్కి <b lang="en">Open in Safari</b> ఎంచుకోండి. లేదా లింక్ కాపీ చేసి Safari లో అతికించండి.',
    openSafari: "Safari లో తెరవండి",
    chromeFirst: "ముందుగా ఈ పేజీని Chrome లో తెరవండి",
    chromeWhy: "ఈ యాప్ సొంత బ్రౌజర్ యాప్‌లను ఇన్‌స్టాల్ చేయలేదు. Chrome ఒక్క నొక్కుతో చేస్తుంది.",
    openChrome: "Chrome లో తెరవండి",
    copy: "లింక్ కాపీ చేయండి",
    copied: "లింక్ కాపీ అయింది: బ్రౌజర్ చిరునామా పట్టీలో అతికించండి",
    firefox: "Firefox యాప్‌లను ఇన్‌స్టాల్ చేయలేదు. ఈ పేజీని Chrome, Edge లేదా Safari లో తెరవండి, లేదా కింది కోడ్‌తో ఫోన్‌లోకి తీసుకోండి.",
    phone: "ఫోన్‌లో కావాలా?",
    phoneHow: "ఫోన్ కెమెరాను ఈ కోడ్ వైపు చూపండి: ఆ ఫోన్ కోసం దశలతో ఇదే పేజీ తెరుచుకుంటుంది.",
    done: "హోమ్ స్క్రీన్‌కు వచ్చింది",
    doneHow: "అక్కడి నుండి తెరవండి: ఇంటర్నెట్ లేకపోయినా పనిచేస్తుంది.",
    added: "జోడించాను",
    addedHow: "ఇప్పుడు హోమ్ స్క్రీన్‌లోని దాని గుర్తు నుండి తెరవండి. మీ పేరు, ఉపాసనా క్రమం అక్కడ ఎంచుకోండి.",
    later: "ఇప్పుడు వద్దు, బ్రౌజర్‌లోనే చదవండి",
    close: "మూసివేయండి",
  },
  // Share (js/features/share.js): the message for the group chat
  share: {
    tip: "\nలింక్ తెరవండి: యాప్‌ను ఫోన్‌లో ఎలా పెట్టుకోవాలో అక్కడే చూపిస్తుంది.",
    /** @param {string} title */
    plain: function (title) {
      return title;
    },
    copied: "సందేశం కాపీ అయింది",
  },
  // Print (js/features/print.js): the Print pop-up in the menu language, the printout's own words in its language
  print: {
    langs: {
      mr: "మరాఠీ",
      kn: "కన్నడ",
      te: "తెలుగు",
      gu: "గుజరాతీ",
      en: "ఇంగ్లీషు",
    },
    portrait: "నిలువు",
    landscape: "అడ్డం",
    both: "రెండూ",
    /** @param {string} l1 @param {string} l2 */
    stacked: function (l1, l2) {
      return "నిలువు: పైన " + l1 + ", కింద " + l2;
    },
    side: "అడ్డం, పక్కపక్కనే",
    preview: "మొదటి పేజీ ముందుచూపు",
    /** @param {string} paper */
    use: function (paper) {
      return paper + " వాడు";
    },
    cancel: "రద్దు చేయి",
    linkCopied: "లింక్ కాపీ అయింది: దాన్ని Safari లో అతికించండి",
    gone: "ఎంచుకున్న పాఠాలు ఇప్పుడు సంగ్రహంలో లేవు: మళ్లీ ఎంచుకోండి.",
    /** @param {number} m @param {number} y */
    cover: function (m, y) {
      return "నిత్య ఉపాసన · " + MONTHS.te[m] + " " + y;
    },
    week: "వారం ఒక చూపులో",
    contents: "విషయ సూచిక",
    /** @param {number} n */
    about: function (n) {
      return "సుమారు " + n + (+n === 1 ? " పేజీ" : " పేజీలు");
    },
    onceHint: "తక్కువ పేజీలు: ధ్రుపదం పైన ఒక్కసారే.",
    /** @param {number} n */
    everyHint: function (n) {
      return +n > 0 ? "పాడినట్లే: ‘ఒకసారి’ కంటే సుమారు " + n + (+n === 1 ? " పేజీ" : " పేజీలు") + " ఎక్కువ." : "పాడినట్లే ప్రతి పద్యం తర్వాత ధ్రుపదం.";
    },
    upHint: "ఒక భాషకు ఉత్తమం: పేజీలో ఎక్కువ పాఠం.",
    /** @param {number} n */
    landHint: function (n) {
      return +n > 0 ? "పెద్ద పంక్తులు: సుమారు " + n + (+n === 1 ? " పేజీ" : " పేజీలు") + " ఎక్కువ." : "పెద్ద, వెడల్పైన పంక్తులు.";
    },
    /** @param {string} l2 */
    sideHint: function (l2) {
      return "ప్రతి పంక్తి పక్కనే దాని " + l2 + " పంక్తి, జతగా.";
    },
    // the cover and the closing page of a printout of more than one text (js/print/write.js)
    /** How many texts @param {number} n */
    texts: function (n) {
      return n + " పాఠాలు";
    },
    sources: "మూలాలు",
    /** The day it was printed @param {string} d */
    printed: function (d) {
      return "ముద్రణ: " + d;
    },
  },
  // The page's own words (index.html: data-w="page.…"); {icon} is the icon written in the page
  // Go to (js/features/where.js): the top bar's title in a long text or a session, and its sheet (#goto)
  goto: {
    title: "ఇక్కడికి వెళ్ళండి",
    here: "మీరు ఇక్కడ ఉన్నారు",
    /** @param {string} where  the text and the places the reading is in */
    open: function (where) {
      return "ఇక్కడికి వెళ్ళండి: " + where;
    },
    /** @param {string} name  a heading or a text of the session */
    more: function (name) {
      return name + " లోని స్థలాలు చూపించండి";
    },
    /** @param {string} n  the verse number typed */
    none: function (n) {
      return "శ్లోకం " + n + " ఇక్కడ లేదు";
    },
  },
  page: {
    appAddToHomeScreen: 'యాప్<span class="sr"> (హోమ్ స్క్రీన్‌కు జోడించు)</span>',
    share: "పంచుకో",
    qrCode: 'QR<span class="sr"> కోడ్</span>',
    help: "సహాయం",
    back: "వెనుకకు",
    chants: "పాఠాలు",
    books: "పుస్తకాలు",
    recent: "ఇటీవలివి",
    clear: "తుడిచివేయి",
    nothingFound: "ఏదీ దొరకలేదు",
    nothingHint: "తక్కువ అక్షరాలు లేదా వేరే స్పెల్లింగ్ ప్రయత్నించండి. మరాఠీ, ఇంగ్లీషు అక్షరాలు రెండూ పనిచేస్తాయి.",
    reading: "పఠనం",
    goTo: "ఇక్కడికి వెళ్ళండి",
    verseNumber: "శ్లోక సంఖ్య",
    go: "వెళ్ళండి",
    screen: "తెర",
    more: "మీరు",
    preview: "ముందుచూపు",
    languageAndText: "భాష, పాఠం",
    mainLanguage: "ప్రధాన భాష",
    largeText: "పెద్ద అక్షరాలు",
    secondLanguage: "రెండవ భాష",
    smallerUnderEachLine: "చిన్నగా, ప్రతి పంక్తి కింద",
    show: "చూపు",
    textSize: "అక్షర పరిమాణం",
    textFont: "అక్షర శైలి",
    traditional: "సాంప్రదాయ",
    modern: "ఆధునిక",
    bold: "బోల్డ్",
    dhrupad: "ధ్రుపదం",
    once: "ఒకసారి",
    everyVerse: "ప్రతి పద్యం",
    layout: "అమరిక",
    n1Column: "1 నిలువు వరుస",
    n2Columns: "2 నిలువు వరుసలు",
    menusAndButtons: "మెనూలు, బటన్‌లు",
    theme: "థీమ్",
    auto: "ఆటో",
    light: "లేత",
    sepia: "సెపియా",
    dark: "ముదురు",
    highContrast: "అధిక కాంట్రాస్ట్",
    // Settings → Reading: a recording played here or in YouTube (js/features/play.js)
    recordings: "రికార్డింగ్‌లు",
    playInApp: "యాప్‌లోనే వినిపించండి",
    playInAppHint: "రికార్డింగ్ ఇక్కడే, పాఠం పైన వినిపిస్తుంది. ఆఫ్‌లో ఉంటే రికార్డింగ్‌లు కనిపించవు",
    keepScreenOn: "తెరను ఆన్‌లో ఉంచు",
    afterLastTouch: "చివరి స్పర్శ తర్వాత, నిమిషాలు",
    chantingPace: "పఠన వేగం",
    paceHint: "పాఠాలకు, సమయాలకు పట్టే కాలం",
    paceAuto: "ఆటో",
    paceQuick: "వేగం",
    paceSteady: "మధ్యస్థం",
    paceSlow: "నెమ్మది",
    paceForget: "నేర్చుకున్న వేగాన్ని మరచిపో",
    off: "ఆఫ్",
    profile: "ప్రొఫైల్",
    backup: "బ్యాకప్",
    thisBrowserCanTSave: "ఈ బ్రౌజర్ ఇక్కడ సేవ్ చేయలేదు. మూసే ముందు బ్యాకప్ ఫైల్ సేవ్ చేయండి.",
    whoIsReading: "ఎవరు చదువుతున్నారు",
    routine: "దినచర్య",
    theTextsForEachSession: "ప్రతి సమయం పాఠాలు, క్రమంగా",
    saveABackupFile: "బ్యాకప్ ఫైల్ సేవ్ చేయి",
    restoreFromAFile: "ఫైల్ నుండి పునరుద్ధరించు",
    aNityaFileSavedBefore: "ముందు సేవ్ చేసిన .nitya ఫైల్",
    about: "గురించి",
    contact: "సంప్రదించండి",
    termsOfUse: "వినియోగ నిబంధనలు",
    thisApp: "ఈ యాప్",
    helpAndHowToUse: "సహాయం, వాడే విధానం",
    addToHomeScreen: "హోమ్ స్క్రీన్‌కు జోడించు",
    nityaUpasana: "నిత్య ఉపాసన",
    notNow: "ఇప్పుడు వద్దు",
    scanWithTheCameraTo: "తెరవడానికి కెమెరాతో స్కాన్ చేయండి",
    close: "మూసివేయి",
    whatToPrint: "‹ ఏమి ముద్రించాలి",
    printPdf: "ముద్రించు / PDF",
    whatToPrint2: "ఏమి ముద్రించాలి",
    howToPrint: "ఎలా ముద్రించాలి",
    language: "భాష",
    dhrupad2: 'ధ్రుపదం (<span lang="mr">धृ</span>)',
    once2: "ఒకసారి",
    page: "పేజీ",
    printFont: "ముద్రణ అక్షర శైలి",
    everyTextStartsOnA: 'పెద్ద పాఠాలు కొత్త పేజీలో మొదలవుతాయి; చిన్నవి అదే పేజీలో కొనసాగుతాయి. కాగితం: <b class="prpaper">Letter</b>',
    coverAndClosingPage: "ముఖపత్రం మరియు చివరి పేజీ",
    forLandscapePickItIn: "అడ్డం కోసం, Safari డైలాగ్‌లోనూ దాన్నే ఎంచుకోండి.",
    pickA4PaperInSafari: 'Safari డైలాగ్‌లోనూ <span class="przp">A4</span> కాగితం ఎంచుకోండి.',
    chromePrintsItBest: "Chrome దీన్ని పేజీ సంఖ్యలతో బాగా ముద్రిస్తుంది.",
    safariPrintsSmaller: "Safari కొంచెం చిన్నగా, పేజీ సంఖ్యలు లేకుండా ముద్రిస్తుంది.",
    recommended: "సిఫార్సు",
    readyPrintNow: "సిద్ధం: ఇప్పుడు ముద్రించు",
    openInSafari: "Safari లో తెరువు",
    copyLink: "లింక్ కాపీ చేయి",
    printingDoesNotOpenFrom:
      "iPhone లో హోమ్ స్క్రీన్ యాప్ నుండి ముద్రణ తెరుచుకోదు. <b>Safari లో తెరువు</b> నొక్కండి: మీ ఎంపికలు దానితో వెళ్తాయి, ముద్రణ అక్కడ సిద్ధమవుతుంది. Safari తెరుచుకోకపోతే, లింక్ కాపీ చేసి Safari లో అతికించండి.",
    thisBrowserDidNotOpen:
      'ఈ బ్రౌజర్ ముద్రణ డైలాగ్‌ను తెరవలేదు. బ్రౌజర్ <b lang="en">Share</b> బటన్ నొక్కి <b lang="en">Print</b> ఎంచుకోండి. ఈ పేజీ వేరే యాప్ లోపల తెరుచుకుంటే, <b>Safari లో తెరువు</b> నొక్కండి: మీ ఎంపికలు దానితో వెళ్తాయి.',
    nextHowToPrint: "తర్వాత: ఎలా ముద్రించాలి ›",
    print: "ముద్రించు",
    home: "ముఖపుట",
    listen: "వెంట",
    library: "సంగ్రహం",
    vedicCalendar: "పంచాంగం",
    smaller: " చిన్నది",
    larger: " పెద్దది",
    allSettings: "అన్ని సెట్టింగ్‌లు",
    settings: "సెట్టింగ్‌లు",
    fontThemeLayout: "అక్షర శైలి, థీమ్, అమరిక",
    defaultSize: "↺ మొదటి పరిమాణం",
  },
  // Dates in the menu language (js/features/vedic-calendar.js)
  dates: {
    days: DAYS.te,
    daysShort: ["ఆది", "సోమ", "మంగళ", "బుధ", "గురు", "శుక్ర", "శని"],
    months: MONTHS.te,
    monthsShort: MONTHS.te,
    /** @param {number} wd @param {number} d @param {number} m */
    day: function (wd, d, m) {
      return DAYS.te[wd] + ", " + d + " " + MONTHS.te[m];
    },
    /** @param {number} wd @param {number} d @param {number} m @param {number} y */
    dayYear: function (wd, d, m, y) {
      return DAYS.te[wd] + ", " + d + " " + MONTHS.te[m] + " " + y;
    },
    /** @param {number} m @param {number} y */
    monthYear: function (m, y) {
      return MONTHS.te[m] + " " + y;
    },
    /** @param {number} d @param {number} m */
    from: function (d, m) {
      return " (" + d + " " + MONTHS.te[m] + " నుండి)";
    },
    /** @param {number} m @param {number} wd */
    before: function (m, wd) {
      return " " + MONTHS.te[m] + ", " + DAYS.te[wd] + ", ";
    },
  },
  // The launch animation (js/features/launch.js): the first opening of the day
  launch: {
    skip: "దాటవేయడానికి నొక్కండి",
    // played again from the top bar's picture: the line under it, ✕, and its picture as a button
    again: "చిత్రాన్ని పూర్తి స్క్రీన్‌లో చూడటానికి దానిపై నొక్కండి",
    close: "మూసివేయండి",
    picture: "చిత్రాన్ని పూర్తి స్క్రీన్‌లో చూపించు",
  },
  // The language's own name, in its own letters: Settings → Menus and buttons (js/features/settings-panel.js)
  language: {
    name: "తెలుగు",
  },
  // The Sankashti line on Home, its place and its dates (js/features/sankashti.js)
  sankashti: {
    name: "సంకష్టి చతుర్థి",
    angName: "అంగారక సంకష్టి చతుర్థి",
    /** @param {string} name */
    today: function (name) {
      return "ఈరోజు " + name;
    },
    /** @param {string} time */
    moonrise: function (time) {
      return "చంద్రోదయం <b>" + time + "</b>";
    },
    /** @param {number} wd @param {number} d @param {number} m @param {number} y */
    day: function (wd, d, m, y) {
      return DAYS.te[wd] + ", " + d + " " + MONTHS.te[m] + (y ? " " + y : "");
    },
    /** @param {number} h @param {string} mi */
    time: function (h, mi) {
      return (h >= 20 || h < 4 ? "రాత్రి " : h >= 16 ? "సాయంత్రం " : "") + (((h + 11) % 12) + 1) + ":" + mi;
    },
    late: " (అర్ధరాత్రి తర్వాత)",
    yourPlace: "మీ స్థానం",
    /** @param {string} place */
    near: function (place) {
      return place + " దగ్గర";
    },
    /** @param {string} place */
    place: function (place) {
      return "స్థానం: " + place;
    },
    noGeo: "ఈ బ్రౌజర్‌లో స్థానం అందుబాటులో లేదు",
    noPlace: "మీ స్థానం దొరకలేదు",
  },
  // How long a text or a session takes to chant (js/features/routine-time.js, js/core/timing.js)
  time: {
    /** @param {number} n */
    min: function (n) {
      return n + " నిమి.";
    },
    /** @param {number} n */
    about: function (n) {
      return "సుమారు " + n + " నిమి.";
    },
    /** @param {number} a @param {number} b */
    range: function (a, b) {
      return a + "–" + b + " నిమి.";
    },
    /** @param {number} n */
    aboutL: function (n) {
      return "సుమారు " + n + " నిమిషాలు";
    },
    /** @param {number} a @param {number} b */
    rangeL: function (a, b) {
      return a + " నుండి " + b + " నిమిషాలు";
    },
    /** @param {string} s */
    left: function (s) {
      return s + " మిగిలి ఉంది";
    },
    /** @param {string} s */
    total: function (s) {
      return "మొత్తం " + s;
    },
    /** @param {string} s */
    learned: function (s) {
      return "మీ సొంత వేగం, Follow విని నేర్చుకున్నది (" + s + " విన్నది).";
    },
    /** @param {string} s */
    learning: function (s) {
      return "Follow మీ పఠనాన్ని ఇంకొంచెం సేపు వినే వరకు సమయం అంచనాగా చూపబడుతుంది (ఇప్పటివరకు " + s + "), లేదా వేగాన్ని ఎంచుకోండి.";
    },
    range0: "Follow మీ పఠనాన్ని కొన్ని నిమిషాలు వినే వరకు సమయం అంచనాగా చూపబడుతుంది, లేదా వేగాన్ని ఎంచుకోండి.",
    chosen: "సమయం ఇక్కడ ఎంచుకున్న వేగంతో లెక్కించబడుతుంది.",
    forgot: "మరచిపోయింది. సమయం మళ్లీ అంచనాగా చూపబడుతుంది.",
    week: "ప్రతి రోజు పట్టే సమయం, అన్ని పూటలు",
    /** @param {string} s */
    aDay: function (s) {
      return "రోజుకు " + s;
    },
  },
  // Wikipedia, named for screen readers (js/core/wiki.js wikiLabel)
  wiki: {
    mr: "మరాఠీ వికీపీడియా",
    hi: "హిందీ వికీపీడియా",
    en: "ఇంగ్లీష్ వికీపీడియా",
    kn: "కన్నడ వికీపీడియా",
    te: "వికీపీడియా",
    gu: "గుజరాతీ వికీపీడియా",
    tab: "కొత్త ట్యాబ్‌లో తెరుచుకుంటుంది",
  },
  // The words the site adds to a text (js/strings/en.js)
  text: {
    refrainWord: "ధ్రువపదం",
    refrainHow: "(ప్రతి చరణం తర్వాత పాడండి)",
    version: "పాఠభేదం",
    // who sings, in a text marked with it: the switch under the heading (solo or group), the part this person sings,
    // and each turn's label (js/features/who-sings.js)
    who: {
      sing: "గానం",
      solo: "సోలో",
      group: "బృందం",
      part: "నా భాగం",
      lead: "గాయకుడు",
      chorus: "కోరస్",
      together: "అందరూ",
    },
    refrainNote: "↻ ధ్రువపదం",
    prev: "మునుపటి",
    next: "తరువాతి",
    by: "రచన :",
    // a name in a sentence, at {name}, so each language puts it where it goes
    attributed: "{name} రచించినట్లు ప్రతీతి",
    also: "(వీరిదని కూడా అంటారు : {name})",
    compiledBy: "సంకలనం :",
    traditional: "సాంప్రదాయికం",
    // the card at the top of a text with a recording: "Listen: Jagjit Singh" (js/text/content.js listenCards())
    listen: "వినండి",
    lang: { sa: "సంస్కృతం", mr: "మరాఠీ", hi: "హిందీ" },
  },
  // Play mode (js/features/play.js): a recording played here from a text's Listen card, on through a session
  play: {
    bar: "ప్లేయర్",
    // one recording: what it does, with no count
    playingOne: "వినిపిస్తోంది",
    pausedOne: "ఆపబడింది",
    /** @param {string} i @param {string} n */
    playing: function (i, n) {
      return n + " లో " + i + " వినిపిస్తోంది";
    },
    /** @param {string} i @param {string} n */
    paused: function (i, n) {
      return "ఆపబడింది · " + n + " లో " + i;
    },
    /** @param {string} name */
    next: function (name) {
      return "తర్వాత: " + name;
    },
    last: "చివరిది",
    prev: "మునుపటి",
    pause: "ఆపండి",
    resume: "వినిపించండి",
    nextButton: "తర్వాతి",
    stop: "ముగించండి",
    /** @param {string} who */
    here: function (who) {
      return "ఇక్కడే వినండి: " + who;
    },
    stopped: "ముగించబడింది · కొనసాగించడానికి ▶ నొక్కండి",
    /** @param {string} names */
    skipped: function (names) {
      return "రికార్డింగ్ లేదు, దాటవేయబడింది: " + names;
    },
    /** @param {string} name */
    cant: function (name) {
      return name + " ఇప్పుడు వినిపించడం లేదు: తర్వాతిదానికి వెళ్తోంది";
    },
    /** a text played alone, no next to go on to @param {string} name */
    cantOne: function (name) {
      return name + " ఇప్పుడు ఇక్కడ వినిపించడం లేదు";
    },
    locked: "ఫోన్ లాక్ అయినప్పుడు ఆగింది · కొనసాగించడానికి ▶ నొక్కండి",
    tap: "మొదలుపెట్టడానికి ▶ నొక్కండి",
    /** @param {string} n */
    done: function (n) {
      return "అన్ని " + n + " రికార్డింగ్‌లు పూర్తయ్యాయి";
    },
    noYouTube: "YouTube తెరుచుకోలేదు: ఇంటర్నెట్ ఆన్‌లో ఉందా?",
  },
};
