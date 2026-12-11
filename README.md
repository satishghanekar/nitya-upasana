# नित्य उपासना / Nitya Upasana

A small web app for daily upasana (worship): Vedic chants, aartis, stotras and ashtaks in Marathi, Hindi and Sanskrit, with English transliteration, and a Home page that shows what to chant now from each person's own routine.

**Live site:** https://nitya-upasana.pages.dev

Everything runs on the phone or computer. Nothing is sent anywhere, there is no account or server, and the site works offline once opened. It can be added to a phone's Home Screen and then opens like an app.

## What the site does

What a reader sees and can do is described in the site's own **Help** (Share in the top bar → Help, or Settings → About). Its text is in `index.html`, in the `<template id="hlpc">`; keep it up to date with every change a reader can see. In short:

- **Home** is what to chant now: the picture for the time of day (sunrise, midday, sunset) with the weekday's star ringed, the date in the reading languages, the Vedic calendar card with Coming up at its bottom (the next festivals, Pradosh, Sankashti and the US's and India's public holidays, each with its own drawing; a holiday on a festival's day shares its row), and a Morning / Afternoon / Evening switch that opens at the session for the time now (Morning before 12:00, Afternoon 12:00 to 17:00, Evening from 17:00). The session's texts come from the reading person's routine for today's weekday. A title starts the session there: its texts follow one another in one scroll, in session order, and ‹ Prev and Next › jump between them and never leave the session. On a festival, Pradosh, Sankashti or chosen holiday the calendar card takes that day's colour and drawing. ‹ › beside the date show the day before or after: all of Home follows that day (date, calendar card, Coming up, the lists), so its texts can be read or printed, and Today under the arrows comes back. Nothing on Home moves from day to day. On wide screens (from 1024px) Home's column stays on the left while a text is read on the right.
- **Library** (the open-book button in the bottom bar): every text by category (Vedic Chant, Aarti, Stotra, Ashtak, Bhajan, and any the family adds), numbered from 1 in each, in the book's order or A to Z (each person's choice; a text keeps its number either way), with search across every title and line (the box at the foot of the page on phones) and **Recent**, the last places each person went to from it. Categories can be added, renamed and texts moved on each phone. When the site has PDFs, a **Books** (पोथी) tab beside **Chants** (पाठ) lists them under the same categories; each shows its pages and size, opens in the phone's own PDF viewer and is kept on the phone once opened (a cloud before each title shows which are: ↓ online only, ✓ saved).
- **Reading:** a session in one scroll, or one text at a time from the Library or search, in the main language, the second language or both; everyday English (*Sukhkarta*) or scholarly IAST (*sukhakartā*, with the Vedic swara marks); Marathi letters or the same words in Kannada, Telugu or Gujarati letters; three text fonts (Traditional, Modern, Bold), text size, themes and high contrast; dhrupad once or after every verse. The Vedic chants run on as paragraphs in one language. A recording of a text on YouTube, where one has been checked against the text, opening where the text starts: a Listen card at the top, under its heading, and a line under its credit. The bottom bar has ‹ Prev, Home, Library, Reading (Aa), Follow and Next ›; Print, in the top bar's Share menu, prints the session being read, else the text.
- **Follow** (the microphone in the bottom bar): the phone hears the chanting and marks the line being chanted, keeping it in view, the dhrupad included (shown after every verse while it follows); a speech model on the phone itself (downloaded once, about 120 MB), nothing leaving the phone (see `ARCHITECTURE.md`, *Hearing the chanting*).
- **Vedic calendar** (panchang): tithi, nakshatra, yoga, sunrise, sunset, moonrise, month and samvatsara for the reader's place, a 15 days view, a month view, 35 festivals (Maharashtrian festivals and the days of Shri Gondavalekar Maharaj, Shri Swami Samarth and Shri Nana Maharaj Taranekar), and the public holidays of the US, India, Maharashtra and Karnataka, all worked out on the phone.
- **Routine builder:** each person's texts for each session, the same every day or by weekday. A new person follows Short, one of four ready-made routines in `content/routines.json` (Short, Daily, Full, Extended), and chooses another at the top of the builder; their first change makes it their own (Go back returns to the ready-made one).
- **People on one phone:** up to eight profiles, each with their own settings and routine (a new phone starts with one, "Me", and a short welcome asks their name, or Guest, and routine), and `.nitya` backup files to save and restore them.
- **Print:** a print builder (what to print, then how: language, dhrupad, page, font, paper, with a preview of the first page) that makes a printout or PDF of any texts, a session, a person's routine (the whole week or one day) or the whole Library. A small star and a gold ring mark the choices that take the fewest pages (Dhrupad once, Portrait for one language) and the book-style font (Traditional), a line under Dhrupad and Page says what each choice gives, and the pop-up says about how many pages the printout takes. Every text starts on a new page, with a list of contents when more than one text is printed. A session prints in the order Home shows it, under the day and the session ("Tuesday · Evening"). A routine prints each text once, in routine order, with a week-at-a-glance page and a tag on each text saying when it is said ("Daily · Morning, Evening").
- **Share** (a ready message with the link and the next Sankashti) and a **QR** code of the site. Both open the **install page**, which shows the one way to put the app on the home screen for that phone or browser: one-tap Install on Android and in Chrome or Edge, the steps with an arrow at the right button on an iPhone or an iPad, and Open in Safari or Chrome from inside WhatsApp, Instagram or Gmail.

## What is in this repository

There is no build step. The files in this repository are exactly what the site serves.

| File or folder | What it is |
|---|---|
| `index.html` | The page: the top bar, Settings, Home, the Library, the dialogs and Help. |
| `content/texts/` | The texts, one plain-text file each (`aarti-sukhkarta.txt`, …). **Edit the texts here** (see *How to add a text*). |
| `content/library.json` | The library, and nothing else: the categories in order (Vedic Chant, Aarti, Stotra, Ashtak, Bhajan), each with its names and its texts' ids in reading order, as `routines.json` lists a session's. A category with no texts is not shown. `"versions"`: a text sung in more than one way, and its other versions' files (see *A text sung in more than one way*). Everything about a text is in its own file. |
| `content/timing.json` | The chanting paces (seconds a letter: quick, steady, slow), the seconds between one text and the next, and how much Follow must hear before it uses a reader's own pace (`learn`): their one place, read by `js/core/timing.js`, which refuses a number missing or not above 0. (The page's language is `index.html`'s `<html lang>`, and the code's `PAGE_LANGUAGE`, `js/text/content.js`; when a text has Go to is `js/text/outline.js`'s `OUTLINE`.) The words the site adds to a text (the dhrupad's label and marker, Previous / Next, its language, its credit's words) are the menu words', `text` in `js/strings/`, in each language's own words. |
| `content/credits.json` | Who and what the texts come from, each written once: the people (their name in Marathi and English, their time, their English Wikipedia page as in its address) and the sources (Rigveda, Taittiriya Aranyaka, …). A text's header names them by their key. |
| `content/wiki.json` | Written by `npm run wiki` (in `tests/`), never by hand: each page a person or source (`content/credits.json`), a festival or a holiday links to, by the name the links use (its English page, `Samarth_Ramdas`), with its page's title on each Wikipedia the site opens (Marathi, Hindi, English, Kannada, Telugu, Gujarati). The site never asks Wikipedia anything itself. |
| `content/pdfs.json`, `content/pdfs/` | The Library's PDFs: the files in `content/pdfs/`, listed in `content/pdfs.json`, each with its id, file, titles, category, language, pages and size (`npm run pdfs` in `tests/` fills those in; see `content/pdfs/README.md` for how to add one). |
| `content/routines.json` | The four ready-made routines, by id (`short`, `daily`, `full`, `extended`): for each, the texts for each session (`morning`, `afternoon`, `evening`), the same every day (`"mode": "fixed"`) or per weekday (`"mode": "weekday"`). Ids are those in `library.json`. |
| `content/festivals.json` | The festivals the Vedic calendar marks, each with its names and the rule that finds its day. |
| `content/holidays.json` | The public holidays it marks (US, India, Maharashtra, Karnataka; Home's Coming up offers the US's and India's, both on at first, Settings → Screen → Show holidays from): a date, the nth weekday of a month, days from Easter, or a tithi. |
| `css/` | The styles, in numbered files loaded in order (see `css/README.md`). |
| `js/` | The behaviour, one file per topic (see `js/README.md`). `js/parts.js` lists every file the site is made of. |
| `sw.js` | The service worker: keeps a copy of the site on each phone so it opens without internet. |
| `fonts/` | The fonts, served from the site itself (see `fonts/README.md`). |
| `picture-sunrise.webp`, `picture-midday.webp`, `picture-sunset.webp` and their `-360` versions | The app's picture for each time of day: 360px for Home, 940px for the full-screen view. |
| `icon-*.png`, `apple-touch-icon*.png`, `favicon-midday-32.png`, `favicon-sunset-32.png` | The app icon (the sunrise picture; phones copy it when the app is installed, so it does not change with the time of day) and the browser tab icons for the afternoon and evening. |
| `share.jpg` | The picture shown in link previews (WhatsApp and others). |

| `manifest.json` | Name, description, colours, icons and screenshots used when the site is installed (Chrome shows the description and screenshots in its install box). |
| `screenshots/` | The screenshots `manifest.json` names: three of a phone (`narrow`) and one of a computer (`wide`). Taken from the site; take them again when Home changes a lot. |
| `_headers` | How long phones may keep each kind of file before asking again (read by Cloudflare Pages). |
| `tests/` | The automated tests (see `tests/README.md`). Not part of the site. |
| `.github/workflows/` | The test run on every pull request and push to `main`, and the job that refreshes its screenshots. |
| `ARCHITECTURE.md` | How the page, styles and scripts fit together, for anyone changing the code. |
| `DOWNLOAD-SIZE.md` | How much a phone downloads, the first time, for a new version and only when used, by kind of file; written by `cd tests && npm run sizes` and checked by the tests. |
| `CLAUDE.md`, `.cursorrules` | The short list of rules for changing the site, for people and AI assistants (`.cursorrules` points Cursor to `CLAUDE.md`). |

The pictures exactly as Satish supplied them, which these were cut from, were removed on 2026-11-02 (everything here is published, and the site has what it needs); they are in the repository's history, `originals/`, if ever needed.

## How publishing works

The site is hosted on **Cloudflare Pages** (project *nitya-upasana*), connected to this repository. Every push to `main` is published automatically, usually within a minute or two. To watch a publish: Cloudflare dashboard → **Workers & Pages** → **nitya-upasana** → **Deployments**. A pull request also gets its own preview address there.

Because every merge goes live, changes are made on a branch, checked (see *Checking a change*) and merged by pull request.

### The version

The version is what Settings → About shows. It is written in **two** places, which must always be the same (here as an example):

1. `sw.js`, near the top: `const V = "aarti-v1.22";`
2. `index.html`, near the top: `<meta name="version" content="aarti-v1.22">`

Change both together for every release, digits and dots only: the last number for fixes (`1.22` → `1.22.1`), the middle one for new features (`1.23`). `tests/offline.spec.mjs` fails if the two differ.

Phones keep a saved copy of the site and always open from it, without asking the network, so the site starts quickly even on a weak connection. Phones download files again only when the version changes: opening the site online notices the new `sw.js`, which saves a whole new copy in the background (the fonts are carried over), and the next launch opens the new version. So a change reaches phones only with a new version. The round button beside the version in Settings → About checks for updates straight away.

### After publishing

- Computer: open the site and reload (Ctrl+Shift+R / ⌘⇧R).
- Phone: open the site, wait a few seconds, then close it fully and open it again. The first open fetches the new version; the second shows it.

### Making a small change by hand

On the GitHub website: open the file (a text in `content/texts/`, or `index.html`), click the pencil icon, make the change, and choose **Create a new branch** and **Propose changes** to open a pull request. With git on a computer:

```sh
git clone https://github.com/satishghanekar/nitya-upasana.git
cd nitya-upasana
git switch -c my-change
# edit the files in a plain-text editor that saves UTF-8 (VS Code, Sublime Text, TextEdit in plain-text mode)
python3 -m http.server 8000   # optional: preview at http://localhost:8000
git commit -am "Describe the change"
git push -u origin my-change   # then open a pull request on GitHub
```

Never use a word processor or an editor that "fixes" spelling or Unicode: the texts are kept exactly as typed, svara marks and all. To undo a published change, revert its commit (on GitHub, or `git revert <commit>`) and merge that like any other change.

## How to add a text

A text is one plain-text file in `content/texts/`, named after its id, which starts with its category (`aarti-sukhkarta.txt`, `vedic-chant-shri-rudra.txt`). The easiest start is a copy of a similar text.

### The file

```
id: aarti-sukhkarta
title: सुखकर्ता दुःखहर्ता
title-en: Sukhkarta Dukhharta
language: mr
legacy-id: a1
line-ids: s1l
refrain: every-verse
credit: author samarth-ramdas
lines: 15
letters: 472
---
[dhrupad]
जय देव जय देव, जय मंगल मूर्ती ।
Jai Dev Jai Dev, Jai Mangal Murti |
…

[1]
सुखकर्ता दुःखहर्ता, वार्ता विघ्नाची ।
Sukhkarta Dukhharta, Varta Vighnachi |
…
```

**The header** (one `name: value` per line, then a line `---`): everything about the text. Where it stands in the Library (its category, its place) is `content/library.json`'s.

| Field | |
|---|---|
| `id` | Required. Lower case and hyphens, starting with the category the library lists it in (`aarti-`, `ashtak-`, `bhajan-`, `vedic-chant-`), the same as the file name. A link to the text is `#<id>`. |
| `title`, `title-en` | Required. The title in the original language and in English. |
| `language` | Required. `mr` (Marathi), `hi` (Hindi) or `sa` (Sanskrit). The page shows the language's name in the menu words (`js/strings/`, `text`). |
| `legacy-id` | Only the first eleven texts have one (`a1`, `p1`, …): their id on the page and in old links. New texts leave it out. |
| `line-ids` | What each line's id starts with, for the same eleven texts (`s1l`: the lines are `s1l1`, `s1l2`, …). Without it, the `id` and a dot (`ashtak-monday.1`). |
| `line-id-exceptions` | Only the Vitthal Aarti, whose 4th line has always been `s7l4r`: `s7l4=s7l4r`. |
| `refrain` | `every-verse`: the `[dhrupad]` is shown once at the top, and after every stanza the app adds the "↻ ध्रुपद" note and the dhrupad again (when the reader picks "after every verse"; with "once", a tap on the note shows the dhrupad). Every aarti and ashtak with a dhrupad uses it. `always`: the refrain lines are written inside the stanzas and always shown (no text uses it now). Leave it out for none. |
| `refrain-blocks` | In a text marked with who sings: how many of its first blocks are its refrain when it is printed (default 1). A printout writes a bhajan as bhajan books do: each line once, no one named, the refrain at the top. |
| `refrain-lines` | Or, when the first block goes on with the first verse (वंदे गणपति विघ्नविनाशन): how many of its first lines are the refrain when it is printed; the rest of the block prints as verse 1. |
| `refrain-before-first` | `yes` when the dhrupad is also sung before the first stanza (Vitthal Aarti, Jai Ganesh Deva, Aarti Belaguve, Dhanya Jagin Ya Guruvarya, Jay Jay Aarti Shrigururaya, Jayadeva Jayadeva Jay Jay Samartha, Aarti Kariton Guruvar, Aarti Shri Nana Maharajanchi, Ovalun Aarti Sadguru Chaitanyabrahma, Svastha Karin Shayan Prabho Manchakavari, Shribrahmachaitanyasarikha Nahin Pahila). |
| `solo` | `every-line`, in a text marked with who sings: Solo shows every line as written, the chorus's answers too (वंदे गणपति); without it Solo leaves the chorus's answers out. |
| `stanza-numbers` | `as-written`: the stanza numbers (॥ १ ॥) are typed in the text and the app adds none (ashtaks whose numbers restart, or are written differently in English). |
| `layout` | `prose`: a Vedic chant (Shri Rudra, the Atharvashirsha, the Purusha Suktam). In one language it runs on as paragraphs, on screen and in print, and Traditional (the default text font) sets it in Tiro Devanagari Sanskrit. `lines`: a Vedic chant set line by line, as its booklet is (Pavamana Suktam, Lalita Sahasranama, Vishnu Sahasranama, Shri Sukta): each line its own row from the left (a long one wrapping, the rest from the left too), a verse never split between pages, a hymn (`[para]`) further apart; a long verse reference (॥ ९.००१.०६ ॥) shows on a phone as just the verse (॥ ६ ॥), a hymn's first verse whole. |
| `part-name` | What the text's parts (its `[para]` blocks) are called, in both languages: `अनुवाकः | Anuvaka` (Shri Rudra). Go to and the top bar's title then name them "अनुवाकः ५", counted from 1 under each heading. Without it a part is named by the reference its first verse ends with (Pavamana's ९.४७), or by its number. |
| `credit` | Who or what the text comes from, in one line: its role, then the key of a person or a source in `content/credits.json` (lower case and hyphens), then, if any, what only this text says, `\| Marathi \| English`. `author samarth-ramdas` ("रचना : समर्थ रामदास (१६०८–१६८२)" / "By Samarth Ramdas (1608–1682)"); `attributed adi-shankara` ("आदि शंकराचार्य यांचे मानले जाते" / "Attributed to Adi Shankaracharya"); `source rigveda \| मण्डल ९ \| Mandala 9` ("ऋग्वेद (मण्डल ९)": the detail in brackets after the name, in place of a person's time; `author tulsidas \| रामचरितमानस, उत्तरकाण्ड \| Ramcharitmanas, Uttarakanda` too); `compiled namdev \| व संस्कृत स्तोत्रे \| and Sanskrit verses` ("संकलन : संत नामदेव व संस्कृत स्तोत्रे": in a compilation the detail goes on from the name); `author vishnudas-nama, also namdev` (under the credit, smaller, "(also credited to Sant Namdev)"; `also` goes only with `author`); or `traditional` ("पारंपरिक" / "Traditional"). The role and the detail are the text's; the person's or source's name, time and Wikipedia page are written once, in `content/credits.json` (add one there first). The site writes the credit lines in both languages; the words around the names are its own (`js/strings/`, `text`), in Kannada, Telugu or Gujarati letters that language's. A name with a Wikipedia page links to it in the reader's own Wikipedia. |
| `recording` | A recording to hear, YouTube only, shown as a Listen card at the top and under the credit: `[Challakere Brothers](https://www.youtube.com/watch?v=OQhyYdoKW1k&t=90)`, with `&t=` and the second the text starts at when that is not at once; two or more separated by `, `. Link only a recording checked against the text, the same words in the same order, and its start found by ear or by Shravan's alignment. `cd tests && npm run recordings` checks every video is still there. |
| `lines`, `letters` | Written by `npm run texts`, never by hand: the line pairs in the file, and the letters said as the text is chanted (the dhrupad after every stanza, and before the first with `refrain-before-first`), which its time is counted from at the reader's pace (`content/timing.json`). The checks name a file whose numbers are out of date. |

**The blocks**, after `---`, separated by one blank line. Each starts with its name in brackets, then its lines, **always in pairs: the original line, then its everyday English line**. An English line where the original belongs (or the other way round) stops the text from loading, and the checks name the file and line.

| Block | |
|---|---|
| `[1]`, `[2]`, … | A stanza, numbered in order. The app adds ॥ १ ॥ at its end (after its last line that is not a refrain line); do not type it. In a `layout: prose` text the numbers are part of the text, and the blocks are simply counted. |
| `[para 3]` | A stanza that starts a new paragraph in a `layout: prose` text (a new hymn, further apart, in a `layout: lines` text). |
| `[dhrupad]` | With `refrain: every-verse`: the dhrupad, first in the file (only `[once]` lines and `[note]`s may come before it). Otherwise: lines said once, where they stand (in a Vedic chant, the opening and closing peace chants). |
| `[once]` | With `refrain: every-verse`: lines said once, where they stand, with no dhrupad after them: an invocation before the dhrupad (Aarti Belaguve's ॥ श्रीराम समर्थ ॥, shown above it) or a closing line (Nana Maharaj's aarti). In other texts: lines said once, shown above the text when they come first (Surya Ashtakam's ॥ श्री गणेशाय नमः ॥), otherwise where they stand, like `[dhrupad]`. |
| `[dhrupad bold]` | The same, shown in bold (Ghalin Lotangan's closing mantra; every ashtak's closing ॥ जय जय रघुवीर समर्थ ॥). With `refrain: every-verse`, after the stanzas: a closing line said once, in bold, with no dhrupad after it. |
| `[dhrupad repeated]` | Right after `[dhrupad]`, only when the repeats are written differently from the top (the Vitthal Aarti). |
| `[refrain]` | Inside a block: the lines after it are refrain lines (shown as the refrain, or hidden with the dhrupad set to once). |
| `[lead]`, `[chorus]`, `[together]` | Inside a block, between line pairs: who sings the pairs after it, up to the next one: the lead singer, the chorus, or all together (a text sung as recorded, its words from viveka-model's checked words-as-sung). A text with one has them in every block, before its first line pair. |
| `[note: ↻ ३ वेळा \| 3 times]` | A small note between blocks, in both languages, always shown (whatever the dhrupad setting). One that starts with ↻ is about the lines before it ("repeat 3 times") and prints with them; any other note (`[note: फलश्रुति \| Phalashruti]`) is a heading for what follows and prints with it. Only a note that starts with ↻ shows the ↻ in English too. |

**Go to** (the top bar's title in a long text, `js/features/where.js`) is made from these blocks, with nothing more to write: a `[note]` that is not a ↻ is a heading it lists, the `[para]` blocks under a heading are its parts, and the numbered verses, in groups of 25 where there are many, with a box for a verse number. So give a long text its real headings (an adhyaya, नमकम्, स्तोत्रम्) as `[note]`s; a text under 60 lines has no Go to (`js/text/outline.js`, `OUTLINE`). Every text's outline is kept in `tests/unit/__snapshots__/outlines.txt`, so a change shows in review.

**How long a text takes** (Home, the routine builder, the Library, `js/core/timing.js`) is counted from the file too, with nothing to write: its lines as they are chanted, the dhrupad after every stanza (and before the first with `refrain-before-first`), whatever the reader shows on screen. Edit a text and its time follows. The paces (seconds a letter, a home chant and a slow one), the time between texts and how much Follow must hear before it uses a reader's own pace are `content/timing.json`'s, measured from the family's recordings and published ones (shravan-model, 2026-11-15).

**Inside a line:**

- `¦` marks a place where a long line may break on a narrow phone (it shows as nothing). Put it after the space, and after a comma the text has there (the comma stays, as written): `निढळावरी कर, ¦निढळावरी कर`. Give the English line a `¦` at the same place (`Nidhalavari Kar, ¦Nidhalavari Kar`). The printout breaks at the same places.
- ` // ` (a space, two slashes, a space) always breaks the line there. The spaces belong to the mark: `|  // ` (two spaces) keeps one real space before the break.
- **Verse numbers typed in a line** (`॥ १० ॥` in the original, `|| 10 ||` in English) must be the same number in both; the checks name any line where they differ. A reference in parts, as Pavamana Suktam's Rigveda hymn and verse (`॥ ९.००१.०१ ॥`, `|| 9.001.01 ||`), is checked the same way and kept whole on its row.
- **Vedic svara marks** (॑ ॒ ᳚) must be kept exactly. A mark that belongs with a visarga goes **after** the ः, otherwise it shows as a dotted circle. After a Rigveda kampa numeral with marks (१॒॑), no anusvara or visarga: it goes before the numeral (`दू॒त्यं१॒॑`, not `दू॒त्य१॒॑ं`), and the Vedic anusvara is written ग्ं, not the one sign ꣳ, which the Kannada, Telugu and Gujarati fonts lack. The unit tests name any line that breaks this.
- **Only the original line and the everyday English line are typed.** The scholarly English (IAST) is made from the original line, so a spelling fix there fixes the scholarly English too.

### Adding it to the site

1. Write the file in `content/texts/`.
2. Run `npm run texts` (in `tests/`): it writes the text's `lines` and `letters` into its header.
3. In `content/library.json`, add its id to its category's `"texts"`, at the place where it should appear. Its number in the Library and Previous / Next come from that order.
4. In `js/parts.js`, add `texts/<id>.txt` to the `content` list, so the text is kept for offline use.
5. To put it in a ready-made routine, add its id to that routine in `content/routines.json` (everyone following it gets it; a routine someone changed stays as theirs). The unit tests (`tests/unit/today.test.mjs`) say how Short, Daily and Full are made from Extended: change them there too.
6. Run the checks (`cd tests && npm run unit`): they read every text, check that `library.json` lists every file once, that each header's `lines` and `letters` are up to date and that `js/parts.js` has every file, and name any mistake with its line number.

### A text sung in more than one way

Some texts are sung differently from how they were written: the Hanuman Chalisa as Tulsidas wrote it, and as it is
commonly sung. Each way is a file of its own, and the Library still lists the text once. Under its heading the
reader picks one (पाठभेद: तुलसीदास | प्रचलित); the site remembers the choice for each person, and printing, search, Go to
and Follow all read the one chosen. To add a version to any text:

1. Copy the text's file to a new one (`stotra-hanuman-chalisa-popular.txt`), change its `id`, and change the lines that
   differ.
2. Give both files a `version-name:` line, what the switch calls each: `version-name: तुलसीदास | Tulsidas` in the
   text's own, `version-name: प्रचलित | Popular` in the new one.
3. In `content/library.json`, list the new file under `"versions"`, by the text's id (not in a category):
   `"versions": { "stotra-hanuman-chalisa": ["stotra-hanuman-chalisa-popular"] }`. A text can have more than one other
   version; the text's own comes first on the switch and is what a reader sees until they choose.
4. Add it to `js/parts.js` and run `npm run texts`, as for any text.

Nothing in the print code names a text: a new text prints by the rules in `ARCHITECTURE.md` ("The rules every printout follows") as soon as its file exists: stanzas are never split between pages, the dhrupad follows the printout's choice, an aarti or ashtak is centred, a Vedic chant (`layout: prose`) runs on as paragraphs, and with both languages each line sits beside its English.

When **editing** a text, only the file changes; run `npm run texts` afterwards, which brings its `lines` and `letters` up to date (the checks name a file whose numbers are out of date). To move a text to another category or place, move its id in `content/library.json`. Line ids follow the order of the lines, so a fix within a line keeps them; adding or removing a line renumbers the lines after it (a highlighted line saved on a phone may then point at its neighbour).

## How the scholarly English is made

When the English spelling is *sukhakartā*, `js/text/iast.js` writes each English line from the original line beside it, along with the titles, the first time they are needed; switching spelling happens in place. The rules:

- Standard IAST letters: ā ī ū ṛ, ṭ ṭh ḍ ḍh ṇ, ś ṣ, ṅ ñ, ḷ for ळ, ḥ for the visarga, `'` for ऽ, om̐ for ॐ, gṃ for the Vedic anusvara (ग्ं).
- The inherent "a" is always written (*jaya deva*, *suravaravandanā*), as in strict IAST.
- Anusvara (ं): before k/g it is ṅ, before c/j ñ, before ṭ/ḍ ṇ, before t/d/n n, before p/b/m m (*sarvāṅgī*, *sundara*, *vakratuṇḍa*, *lambodara*). Otherwise, and in Marathi plural endings and nasal vowels, it stays ṃ (*muktāphaḷāṃcī*, *sumanāṃcyā*, *kaiṃcā*). Chandrabindu (ँ) is m̐.
- Swara marks in the Vedic chants: ॒ (anudatta) becomes a line under the vowel, ॑ (svarita) a tick above, ᳚ a double tick, matching the group's printed śivāñjali booklet.
- Hindi nukta letters: ड़ ṛ, ढ़ ṛh.

To change a rule, edit `js/text/iast.js`; `tests/unit/iast.test.mjs` checks the reference lines.

## Checking a change

The texts are the point of the site, so after any edit:

- Open the changed text in Marathi, English and Both (Language under Aa in the bottom bar), and in both English spellings (Settings).
- Check it on a phone and on a computer, and try **Print** if the layout changed.
- If a line or a mark looks wrong, compare it with the source booklet before changing anything.

The automated tests in `tests/` check every line of every text, every text's printout, search, screenshots, layouts from a small phone to a large monitor, the main interactions, accessibility, offline use and how much work the page does on load. `tests/README.md` says how to run them; `tests/MANUAL.md` is the short checklist for real phones and screen readers.
