/* ============================================================
   EVERYTHING EDITABLE LIVES IN THIS FILE.
   Change words, swap photos, add quiz questions, write the letter.
   Photos are in img/ and named by number (img/29.jpg = lanterns).
   ============================================================ */

window.SITE = {
  him: "Kshiraj",

  // Password screen. Answer is checked case-insensitively.
  password: {
    prompt: "hv u heard of feng or ____",
    answers: ["koma"],
    wrong: [
      "nope. think sushi 🍣",
      "not feng 😡",
      "west hartford. july 14. come on.",
      "it's four letters and starts with k…",
    ],
  },

  // Dates used for the live counters at the top.
  dates: {
    firstText: "2026-07-13T21:41:00",
    firstDate: "2026-07-14T19:30:00",
    official: "2026-09-19T20:00:00",
  },

  heroPhotos: ["34", "29", "8"],

  // Gallery: shows img/1.jpg … img/<galleryCount>.jpg. Put numbers in hidePhotos to leave some out.
  galleryCount: 187,
  hidePhotos: [],

  /* ---------------- TIMELINE ----------------
     race: true  -> this chapter is also a checkpoint in the racing game
     raceLine    -> the short line shown on the checkpoint card
  */
  chapters: [
    {
      lap: "01",
      date: "Jun – Jul 2026",
      title: "innotech",
      place: "CVS Health · Hartford intern summit",
      text: "our first convo i lectured u abt ddn, then i argued w u abt how u shower, and for some reason that was cute to u",
      photos: ["38", "145", "148", "149", "150", "151", "144", "183", "184"],
      note: "“i think i'd pick our setup any day over any nyc skyscraper” (u, jul 20)",
    },
    {
      lap: "02",
      date: "Jul 13 · 9:41 PM",
      title: "“why by accident”",
      place: "iMessage",
      text: "ABSOLUTE FUMBLE",
      texts: [
        { from: "him", t: "hv u heard of feng or koma" },
        { from: "me", t: "noo are they in weha" },
        { from: "him", t: "koma is feng is like where marziah lives" },
        { from: "me", t: "ooh i see koma on beli it looks good" },
        { from: "him", t: "we might run into each other there now by accident" },
        { from: "me", t: "why by accident" },
        { from: "him", t: "doesn't have to be 🤷‍♂️" },
      ],
      photos: [],
    },
    {
      lap: "03",
      date: "Jul 14 · 7:30 PM",
      title: "first date: koma",
      place: "Koma · West Hartford",
      text: "our first date!",
      emoji: "🍣",
      photos: ["147"],
      race: true,
      raceLine: "jul 14 · koma. it didn't have to be by accident 🍣",
    },
    {
      lap: "04",
      date: "Jul 15",
      title: "movie night: set it up",
      place: "ur freaking BED",
      text: "couldn't wait more than a day for our next date, so we did movie night (and a little more...)",
      emoji: "🎬",
      photos: ["146"],
      note: "",
      race: true,
      raceLine: "set it up, the not so slick hand thing, and our first kiss",
    },
    {
      lap: "05",
      date: "Summer",
      title: "summer in connecticut",
      place: "mini golf · bowling · a hike",
      text: "u planned so many cute dates where u eventually learned that ur def not dating me for my athletic capabilities",
      photos: ["107", "108", "88", "81", "106"],
      note: "(i had an inkling it was mini golf bc i saw smth on ur phone)",
      race: true,
      raceLine: "mini golf, bowling, hiking: ct summer ⛳",
    },
    {
      lap: "06",
      date: "August",
      title: "u came down to dc",
      place: "Washington, DC",
      text: "dc sightseeing w the monuments and georgetown, and a very eventful mad hatter night",
      photos: ["73", "77", "78", "74", "72", "71", "75", "65", "64", "66", "67", "62"],
      race: true,
      raceLine: "dc: monuments, the wharf, and nearly blacking out...",
    },
    {
      lap: "07",
      date: "August",
      title: "then i came up to nyc",
      place: "New York City",
      text: "mercer labs and being a passenger princess in our rowboat and of course DIN TAI FUNG!!!",
      texts: [
        { from: "me", t: "BIG BIG NEWS SHE SAID YES" },
        { from: "him", t: "BANG" },
        { from: "him", t: "BANG" },
        { from: "him", t: "LETS GO" },
        { from: "him", t: "IM SO EXCITED" },
      ],
      photos: ["34", "113", "114", "35", "36", "41", "43", "44", "42", "110", "109", "111", "112", "115", "39", "40", "46"],
      videos: [
        { src: "v2", caption: "rowing" },
        { src: "v1", caption: "mercer" },
      ],
      race: true,
      raceLine: "nyc",
    },
    {
      lap: "08",
      date: "Summer",
      title: "bruno mars at metlife",
      place: "MetLife Stadium",
      text: "hey baby i think i wanna marry you ;)",
      photos: ["54", "53", "55", "48", "50"],
      race: true,
      raceLine: "bruno mars at metlife",
    },
    {
      lap: "09",
      date: "Sep 19",
      title: "the lantern festival",
      place: "The Poconos",
      text: "the most perfect thoughtful night ever and our first i love you",
      photos: ["29", "116", "117", "118"],
      big: true,
      race: true,
      raceLine: "sep 19: my rapunzel moment",
    },
    {
      lap: "10",
      date: "Sep 22 · 12:38 PM",
      title: "i love you (most)",
      place: "iMessage",
      text: "first time we put it in writing!",
      texts: [
        { from: "me", t: "i love you so much" },
        { from: "him", t: "I love you even more ❤️" },
        { from: "me", t: "i love you most" },
      ],
      photos: [],
    },
    {
      lap: "11",
      date: "Sep 21",
      title: "olive garden, finally",
      place: "Olive Garden",
      text: "on the night we started texting, we were yapping abt olive garden and u asked if i still wear my nicest dresses there. we made our own trip a few months later",
      photos: ["120", "119"],
    },
    {
      lap: "12",
      date: "Oct 3",
      title: "boyfriend's day",
      place: "Washington, DC",
      text: "go karting, space and air museum, paneer, then tiramisu. had to hit all the favorite things for my favorite person",
      photos: ["181", "182"],
      emoji: "🏎️🚀🍛🍰",
    },
    {
      lap: "13",
      date: "Oct 10",
      title: "banana bar crawl #1",
      place: "New Brunswick",
      text: "banananana",
      photos: ["121", "26", "122", "123", "25", "124", "24", "27"],
      videos: [{ src: "v3", caption: "banana choreo" }],
      race: true,
      raceLine: "banana bar crawl #1: new brunswick",
    },
    {
      lap: "14",
      date: "Oct 12",
      title: "sherman & sally are born",
      place: "Build-A-Bear Workshop",
      text: "16 inches, 7 ounces, brown eyes, medium brown fur.",
      photos: ["169", "168"],
      race: true,
      raceLine: "sherman & sally are born",
    },
    {
      lap: "15",
      date: "Oct 24",
      title: "banana bar crawl #2",
      place: "College Park",
      text: "re-used our bananas and got them signed",
      photos: ["125", "126", "127", "19", "20", "22", "128", "21", "129", "130", "17", "18"],
      videos: [{ src: "v4", caption: "signed bananas" }],
    },
    {
      lap: "16",
      date: "Oct 29",
      title: "cox farms",
      place: "Fall Festival 2026",
      text: "if i had a nickel for how many times we said PUMPKIN i would be a krillionaire",
      photos: ["132", "13", "133", "10", "11", "12", "134"],
    },
    {
      lap: "17",
      date: "Halloween",
      title: "jim & pam + aladdin & jasmine.",
      place: "halloweekend, zero regrets",
      text: "three-hole-punch version of jim + a whole new world!",
      photos: ["14", "15", "16", "131", "135", "9", "136", "137", "8", "7", "6"],
      videos: [{ src: "v5", caption: "jim & pam" }],
      race: true,
      raceLine: "halloween: jim & pam, then aladdin & jasmine",
    },
    {
      lap: "18",
      date: "Nov 6",
      title: "showcase",
      place: "Maryland Dhoom",
      text: "on our first date u had to find me in my dhoom videos on youtube. this time u were in the audience with flowers.",
      photos: ["170"],
    },
    {
      lap: "19",
      date: "Dec 19",
      title: "three months",
      place: "umd",
      text: "now we're here! 3 months later with my favorite person :)",
      photos: ["138", "140", "185", "1", "186"],
    },
  ],

  /* ---------------- PADDOCK ----------------
     The "our favorite things" cards. art: doghouse | miffy | bears | lizard | hex
  */
  paddock: [
    {
      art: "doghouse",
      title: "snoopy",
      tag: "official sleepwear partner",
      lines: [
        "the night we started texting i was in my snoopy pj pants",
        "matching snoopy keychains (i almost lost mine on nov 11 and nearly cried)",
        "future halloween: snoopy & charlie brown.",
      ],
    },
    {
      art: "miffy",
      title: "miffy",
      tag: "official stuffy supplier",
      lines: [
        "miffy stuffy, miffy blanket, miffy phone case, miffy everything",
        "our daughter's first stuffy will be miffy",
        "(u said sherman or sally first and miffy second. we can talk about it...)",
      ],
    },
    {
      art: "bears",
      title: "sherman & sally",
      tag: "official children",
      lines: [
        "born oct 12, 2026 at build-a-bear. 16 in, 7 oz each",
      ],
    },
    {
      art: "lizard",
      title: "lizard",
      tag: "official :P",
      lines: [
        "worth bonus points in the race (go get them)",
        "there's one hiding on this site. type “lizard” anywhere.",
      ],
    },
    {
      art: "hex",
      title: "catan",
      tag: "official strategy consultant",
      lines: [
        "aug 8: “have u heard of catan”",
        "an all time hall of fame catan 10x catan pro bowl winner apparently",
        "catonsville should be catansville",
        "they think i spiked the margs to win. i did not. (i had help.)",
      ],
    },
  ],

  /* ---------------- SETTLEMENTS MAP ----------------
     A catan-style board of everywhere we've been. col/row = spot on the hex grid
     (9 columns x 7 rows, roughly like a map: north at the top, ocean on the right).
     Settlements are joined by a road in the order listed. city: true = bigger icon.
     future: true = a dotted "not built yet" settlement.
  */
  settlements: [
    { name: "west hartford", label: "weha", col: 8, row: 0, lat: 41.76, lon: -72.74, when: "jun – jul",
      text: "where it started: cvs, the intern summit, koma, set it up, mini golf.", photos: ["147", "38", "108"], lap: "01" },
    { name: "washington, dc", label: "dc", col: 1, row: 6, lat: 38.89, lon: -77.03, when: "aug 12 – 15 · oct 3",
      text: "u came down to see me. monuments, georgetown, the wharf, the alice bar. then boyfriend's day: go karts, air & space, rasika, tiramisu.", photos: ["73", "77", "75"], lap: "06" },
    { name: "metlife stadium", label: "metlife", col: 5, row: 2, lat: 40.81, lon: -74.07, when: "aug 26",
      text: "bruno mars in matching maroon.", photos: ["54", "166"], lap: "08" },
    { name: "new york city", label: "nyc", col: 6, row: 2, lat: 40.77, lon: -73.97, when: "aug 27 – 28",
      text: "the rowboat, bow bridge, dtf, the light rooms, the photo booth.", photos: ["34", "35", "165"], lap: "07" },
    { name: "the poconos", label: "poconos", col: 4, row: 1, lat: 41.05, lon: -75.3, when: "sep 19", city: true,
      text: "the lanterns. u asked me to be ur girlfriend. (upgraded to a city.)", photos: ["29", "116", "118"], lap: "09" },
    { name: "new brunswick", label: "new bruns.", col: 5, row: 3, lat: 40.49, lon: -74.45, when: "oct 10",
      text: "banana bar crawl #1.", photos: ["121", "26"], lap: "13" },
    { name: "college park", label: "college pk", col: 1, row: 5, lat: 38.99, lon: -76.94, when: "oct 24 · nov 6 · finals",
      text: "banana bar crawl #2, halloweekend, my dhoom showcase, and finals season.", photos: ["125", "5", "138"], lap: "15" },
    { name: "cox farms", label: "cox farms", col: 0, row: 6, lat: 38.84, lon: -77.43, when: "oct 29",
      text: "pumpkins on our heads.", photos: ["132", "13"], lap: "16" },
    { name: "baltimore aquarium", label: "baltimore?", col: 2, row: 4, lat: 39.29, lon: -76.61, when: "next season", future: true,
      text: "“we must go to the baltimore aquarium it’s so good” (me, aug 8). not built yet." },
    { name: "miami", label: "miami", lat: 25.76, lon: -80.19, when: "winter break · dates tbd", future: true, island: true,
      text: "“we will have our miami trip don’t u worry” (me, nov 26). an expansion island: needs one flight, zero roads. dates loading…" },
  ],

  /* ---------------- WORDLE ----------------
     5-letter words only. (optional: hint shows before guessing, after shows once it's over.)
  */
  wordle: [
    { word: "SUSHI" },
    { word: "DHOOM" },
    { word: "LILAC" },
    { word: "BRUNO" },
    { word: "MIFFY" },
    { word: "CATAN" },
    { word: "BEARS" },
    { word: "OLIVE" },
  ],

  /* ---------------- BUCKET LIST ----------------
     Things we've said we'd do. He can tick them off (it remembers).
  */
  bucketList: [
    { t: "the baltimore aquarium", from: "aug 8 · “we must go to the baltimore aquarium it’s so good”" },
    { t: "see a movie in theaters together", from: "sep 9 · “we’ve never done that”" },
    { t: "one mega fancy date (i wear a nice dress)", from: "aug 21" },
    { t: "a bears game, in person", from: "sep 28 · i asked chat if i could take u to one" },
    { t: "miami 🌴 (our first trip)", from: "nov 26 · “we will have our miami trip don’t u worry”" },
    { t: "tennis lesson: make me “decent in less than an hour”", from: "jul 14 · u said it. i said ur wrong." },
    { t: "get me into sunflower seeds", from: "jul 14 · “I will get u onto sunflower seeds”" },
    { t: "10-hour car karaoke", from: "jul 14 · u'd drive 10 hours, i'd sing 10 hours" },
    { t: "go to a wine bar", from: "nov 11 · “i wanna go to a wine bar too to see what it’s like”" },
    { t: "snoopy & charlie brown for halloween", from: "nov 10 · it's been decided" },
  ],

  /* ---------------- KISS CAM ----------------
     The kissing compilation. p = photo number in img/, c = caption,
     pos = optional crop focus (e.g. "50% 25%" keeps the top of a tall photo in view).
  */
  kisses: [
    { p: "149", c: "the head kiss" },
    { p: "153", c: "jul 25" },
    { p: "154", c: "jul 25 · again" },
    { p: "156", c: "aug 13 · georgetown" },
    { p: "157", c: "aug 14 · the alice bar" },
    { p: "160", c: "aug 26 · train to nyc" },
    { p: "166", c: "aug 26 · bruno mars" },
    { p: "165", c: "aug 27 · photo booth" },
    { p: "162", c: "oct 13" },
    { p: "163", c: "oct 24 · banana kiss 🍌" },
    { p: "164", c: "halloween · a whole new world", pos: "50% 28%" },
    { p: "167", c: "and one more for the road" },
  ],

  /* ---------------- QUIZ ----------------
     a = index of the correct option (0-based)
     yes / no = what shows after answering
  */
  quiz: [
    {
      q: "where did we first meet?",
      options: ["cvs internship", "a dhoom practice", "koma", "a bears game"],
      a: 0,
      yes: "thank you dj",
      no: "it was cvs 😡 healthier happens together.",
    },
    {
      q: "hv u heard of feng or ____",
      options: ["sushi", "koma", "beli", "weha"],
      a: 1,
      yes: "it's like where marziah lives.",
      no: "KOMA. it's where marziah lives!!",
    },
    {
      q: "“we might run into each other there now by accident”  →  “why by accident”  →  ???",
      options: ["“jk lol”", "“bc i'm shy”", "“doesn't have to be 🤷‍♂️”", "“wanna go fri?”"],
      a: 2,
      yes: "almost the biggest fumble ever",
      no: "“doesn't have to be 🤷‍♂️”. u need to know this one.",
    },
    {
      q: "after sushi on our first date, what did i make u do?",
      options: [
        "find me in my dhoom videos",
        "rate koma on beli",
        "watch f1 highlights",
        "sing sunflower, karaoke version",
      ],
      a: 0,
      yes: "u did as good as my mom does",
      no: "find me in my dhoom videos! u passed level 1.",
    },
    {
      q: "what was ur “most basic move u could think of” during set it up?",
      options: ["the yawn-and-arm", "comparing hand sizes", "the fake shiver for my hoodie", "“wanna get snacks?”"],
      a: 1,
      yes: "bro thought he cooked 😭",
      no: "my hands weren't even much smaller than urs",
    },
    {
      q: "and which movie was on during our first kiss?",
      options: ["the proposal", "set it up", "10 things i hate about you", "rush"],
      a: 1,
      yes: "we need a rewatch given u didnt pay attention",
      no: "set it up!",
    },
    {
      q: "what are my favorite flowers?",
      options: ["roses", "sunflowers", "anything purple", "orchids"],
      a: 2,
      yes: "lilacs!! or tulips, but not the ugly neon ones.",
      no: "anything purple 😡 lilacs, or tulips (NOT the ugly neon ones)",
    },
    {
      q: "where did u ask me to be ur girlfriend?",
      options: ["bow bridge in central park", "a lantern festival in the poconos", "the wharf in dc", "cox farms"],
      a: 1,
      yes: "3 months ago today!",
      no: "the lantern festival in the poconos!",
    },
    {
      q: "who texted “i love you” first?",
      options: ["me", "u", "we sent it at the same time", "cooper"],
      a: 0,
      yes: "sep 22, 12:38 pm. and u said “even more” 🙄",
      no: "me!! sep 22, 12:38 pm. u said “I love you even more ❤️”",
    },
    {
      q: "i texted “BIG BIG NEWS SHE SAID YES” (my mom, about nyc). what were ur first two texts back?",
      options: ["“LETS GOOO”", "“W W”", "“BANG” “BANG”", "“fire” “fire”"],
      a: 2,
      yes: "BANG BANG 💥",
      no: "BANG. BANG. (then LETS GO, then IM SO EXCITED)",
    },
    
    {
      q: "which couple costume did we decide on for a future halloween?",
      options: ["snoopy & charlie brown", "mario & peach", "two catan sheep", "leclerc & his race engineer"],
      a: 0,
      yes: "decided",
      no: "snoopy & charlie brown! it's been decided.",
    },

    {
      q: "“they didn't realize they had an all time hall of fame catan 10x catan ____ winner helping you”",
      options: ["super bowl", "pro bowl", "grand prix", "world cup"],
      a: 1,
      yes: "very humble",
      no: "and yet u lost to sid...",
    },
    {
      q: "whose bear is sally?",
      options: ["kaavya", "kshiraj", "shared custody", "miffy's"],
      a: 1,
      yes: "kshiraj 🧸 (says so on the birth certificate)",
      no: "its urs!! sherman is mine. it's on the certificate.",
    },
    {
      q: "sherman & sally's birthday?",
      options: ["sep 19", "oct 12", "oct 24", "nov 6"],
      a: 1,
      yes: "oct 12 🎂 16 inches, 7 ounces each",
      no: "oct 12! write it down for next year.",
    },
  ],

  // Checked top to bottom; the first one with min <= score is shown.
  quizResults: [
    { min: 14, text: "14/14." },
    { min: 11, text: "podium finish 🏆" },
    { min: 7, text: "points finish, but we're going over the data together." },
    { min: 0, text: "that's a very ferrari strategy call 😭" },
  ],

  /* ---------------- LETTER ----------------
     Write the letter here. Each string is one paragraph.
  */
  letter: {
    to: "Dear Kshiraj,",
    paragraphs: [
      "happy 3 months my love! I hope you enjoyed this silly website (yes i did use claude code but only for design and format i promise!!). every day that passes i fall more and more in love with you :) i can't believe it's only been 3 months because it feels like you've been a big part of my life for so much more than that.",
      "i love talking to you about our future together, and i can't believe in another 3 months i'll be in NYC and you'll only be an hour away!! i have so much fun with you, whether we're doing absolutely nothing or have a packed day planned. i have the most thoughtful, understanding, (supa hot), and supportive boyfriend in the whole world, and i'm the luckiest girl in the world to have you.",
      "you always validate me when im upset, share my excitement, and give me the best advice. i love you so so so much and i can't wait for infinite more months with you.",
    ],
    signoff: "Love,",
    from: "Kaavya",
  },

  // Set to false to let him open the letter without finishing the race + quiz.
  lockLetter: false,
};
