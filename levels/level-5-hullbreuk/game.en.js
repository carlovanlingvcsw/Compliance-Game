/* Level 5: Alarm in module Kepler. Game logic and content of this level. */
(function () {
  "use strict";

  /* ---------- Icons (Lucide, outline) ---------- */
  var I = {
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    ok: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    warn: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    bad: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    next: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    up: '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    down: '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    gem: '<path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/>',
    unlock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
    bell: '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    shieldok: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
    bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    cross: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    dot: '<circle cx="12" cy="12" r="3"/>'
  };
  function icon(name, cls) { return '<svg class="vcsw-icon' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" aria-hidden="true">' + I[name] + "</svg>"; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var ARIA_FACE = '<svg class="ox-face" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="48" fill="#0c2f5f"/><ellipse cx="48" cy="50" rx="30" ry="24" fill="#e8eef6"/><ellipse cx="48" cy="50" rx="30" ry="24" fill="none" stroke="#8fa0b8" stroke-width="2"/><circle cx="48" cy="50" r="13" fill="#04142b"/><circle cx="48" cy="50" r="8" fill="#15aaff"/><circle cx="45" cy="47" r="2.5" fill="#fff"/><rect x="10" y="44" width="10" height="12" rx="4" fill="#8fa0b8"/><rect x="76" y="44" width="10" height="12" rx="4" fill="#8fa0b8"/><path d="M48 26v-9" stroke="#8fa0b8" stroke-width="3" stroke-linecap="round"/><circle cx="48" cy="15" r="3" fill="#ffb900"/></svg>';

  /* ---------- Personages ---------- */
  var WHO = {
    aria: { name: "ARIA", role: "on-board computer", av: "A", cls: "av-aria" },
    bram: { name: "Bram", role: "mechanic", av: "B", cls: "av-bram" },
    vega: { name: "Captain Vega", role: "colony Nova Terra", av: "V", cls: "av-vega" },
    tessa: { name: "Tessa Moreau", role: "crew member of Orion", av: "T", cls: "av-tessa" }
  };
  /* De klasse speech-text blijft: de brug leest daar de uitleg uit. */
  function speech(who, text, extra) {
    var w = WHO[who];
    var face = who === "aria" ? ARIA_FACE : '<span class="ox-av ' + w.cls + '" aria-hidden="true">' + w.av + "</span>";
    return '<div class="ox-say">' + face + '<div class="ox-say-body"><div class="ox-say-who"><span class="ox-say-name">' + w.name + '</span><span class="ox-say-role">' + w.role + "</span>" + (extra || "") + '</div><p class="speech-text ox-say-text">' + esc(text) + "</p></div></div>";
  }
  /* Na een antwoord: de reactie van het personage en de uitleg van ARIA in één ballon, zodat het scherm in het paneel past.
     De uitleg draagt de klasse uitleg: daar leest de brug de uitleg voor Nalezen uit. */
  function speechDuo(who, react, uitleg) {
    var w = WHO[who], a = WHO.aria;
    var face = who === "aria" ? ARIA_FACE : '<span class="ox-av ' + w.cls + '" aria-hidden="true">' + w.av + "</span>";
    var aria = who === "aria"
      ? '<p class="speech-text ox-say-text uitleg">' + esc(uitleg) + "</p>"
      : '<div class="duo-aria">' + ARIA_FACE + '<div class="ox-say-body"><div class="ox-say-who"><span class="ox-say-name">' + a.name + '</span><span class="ox-say-role">' + a.role + '</span></div><p class="speech-text ox-say-text uitleg">' + esc(uitleg) + "</p></div></div>";
    return '<div class="ox-say duo">' + face + '<div class="ox-say-body"><div class="ox-say-who"><span class="ox-say-name">' + w.name + '</span><span class="ox-say-role">' + w.role + '</span></div><p class="ox-say-text duo-react">' + esc(react) + "</p>" + aria + "</div></div>";
  }

  /* ---------- Rol van Orion ----------
     verwerker: Orion verwerkt het ziekteoverzicht in opdracht van Nova Terra (ontwerp).
     verantwoordelijke: herspeelvariant, het gaat om de eigen crew van Orion. */
  function V(obj) { return obj[S.role]; }

  var INCIDENT = {
    verwerker: "Bram accidentally sent the sickness overview of the Nova Terra crew, with names and days of absence, to the colony Kepler-4. Orion processes that overview on behalf of Nova Terra.",
    verantwoordelijke: "Bram accidentally sent the sickness overview of Orion's own crew, with names and days of absence, to the colony Kepler-4. Orion itself is responsible for that data."
  };

  /* ---------- Situaties ----------
     cost: speltijd in uren per uitkomst. Snel en goed (binnen FAST seconden) levert bonus op. */
  var COST = { goed: 2, half: 6, fout: 12 };
  var FAST = 20, FAST_BONUS = 2;

  var S1 = {
    id: "s1", title: "Wait until after the rest period?", who: "bram",
    say: "The night shift starts soon. Kepler-4 is probably asleep already. Let's pick it up after the rest period.",
    opts: [
      { k: "A", t: "Agreed. We'll pick it up after the rest period, that's early enough.", r: "fout", cost: 10,
        uitleg: "The 72 hours keep running during the rest period too.",
        reactie: "Great, then I'll go to sleep. We'll see tomorrow." },
      { k: "B", t: "Report it to ARIA right now, even though the night shift is about to start.", r: "goed",
        uitleg: "You report a data breach straight away. The reporting desk can then assess immediately what needs to happen.",
        reactie: "OK, OK. I'll stay a bit. Tell me what to do." },
      { k: "C", t: "Call the Galactic Supervisory Council yourself straight away and report the breach.", r: "half",
        uitleg: "Acting fast is good, but you skip the reporting desk. Report it to ARIA, because the reporting desk assesses whether and how it is reported.",
        reactie: "Wow, you're going all in straight away. Does ARIA know about this yet?" }
    ]
  };

  var EXTRA_CONSOLE = {
    id: "xc", extra: true, title: "Extra task: your console", who: "aria",
    intro: "Knock-on effect from level 1. You left your console unlocked.",
    say: "I checked the log files. The message to Kepler-4 was sent from your console, while it was unlocked. What do you do with that information?",
    opts: [
      { k: "A", t: "Say nothing. Bram pressed send, not you, so this does not belong in the incident log.", r: "fout",
        uitleg: "The reporting desk needs all the facts to assess the breach and prevent a repeat. Including the facts that are awkward.",
        reactie: "Then an important fact is missing from my log. I'll find it later anyway." },
      { k: "B", t: "Have the fact recorded in the incident log and always lock your console from now on.", r: "goed",
        uitleg: "The log is about facts, not blame. How the breach could happen helps to prevent it in future.",
        reactie: "Recorded. Thank you for your honesty, Captain." },
      { k: "C", t: "Always lock your console from now on. You leave the fact that the message came from your console alone.", r: "half",
        uitleg: "Locking is good, but the fact also belongs in the incident log. The reporting desk needs all the facts, including how the breach could happen.",
        reactie: "Good intention. But then a fact is missing from my log." }
    ]
  };

  var EXTRA_LOGIN = {
    id: "xl", extra: true, title: "Extra task: suspicious login", who: "aria",
    intro: "Knock-on effect from level 4. You clicked on an attack from the Black Nebula.",
    say: "I also see a suspicious login on your account, from an unknown location in the Black Nebula. It may be connected to the message you clicked on in the cargo dock.",
    opts: [
      { k: "A", t: "Ignore it until the first breach has been fully dealt with. One incident at a time, otherwise the reporting desk loses track.", r: "fout",
        uitleg: "A taken-over account can be a second breach. The reporting desk needs to know straight away.",
        reactie: "Then the Black Nebula still has access to your account." },
      { k: "B", t: "Have your access code changed straight away and report this to ARIA too, so it is assessed what data was reachable.", r: "goed",
        uitleg: "First close off the access, then report. The reporting desk finds out whether data also leaked via this account.",
        reactie: "Your access code has been changed. I'll include this as a second incident." },
      { k: "C", t: "Only change your access code. That solves the problem, so nobody else needs to know.", r: "half",
        uitleg: "Changing it is good, but the reporting desk must assess whether data was viewed. You report that too.",
        reactie: "Your account is closed again. But what has the Black Nebula already seen?" }
    ]
  };

  var S2 = {
    id: "s2", title: "Limit the damage", who: "aria",
    say: "The message has just arrived at Kepler-4. What do you do to limit the damage?",
    opts: [
      { k: "A", t: "Recall the message via the system and do nothing else. Then it is gone at Kepler-4.", r: "half",
        uitleg: "Recalling often does not work outside your own station. So also ask Kepler-4 to delete the message and confirm that in writing.",
        reactie: "Recall failed. The message is still in Kepler-4's system." },
      { k: "B", t: "Call Kepler-4, ask them to delete the message and any copies and to confirm that in writing.", r: "goed",
        uitleg: "That way you limit the breach and have proof that the data is gone. That confirmation also goes in the log.",
        reactie: "Kepler-4 confirms in writing that the message and the copies have been deleted." },
      { k: "C", t: "Do nothing. Kepler-4 is a friendly colony, so they will handle it carefully and delete it themselves.", r: "fout",
        uitleg: "This data does not belong with a friendly colony either. As long as it is there, the breach stays open.",
        reactie: "The sickness overview is still at Kepler-4." }
    ]
  };

  var LOG = {
    id: "s3", type: "log", title: "The incident log", who: "aria",
    say: "The reporting desk is waiting for the log. You have " + 90 + " seconds. For each piece of information, choose whether it belongs in it. Whatever you do not choose in time counts as wrong.",
    seconds: 90,
    rows: [
      { t: "The time at which the breach was discovered", ans: true, why: "The 72 hours run from that moment." },
      { t: "The time at which the message was sent", ans: true, why: "That can be earlier than the discovery. It shows how long the data was already somewhere else." },
      { t: "Who received the message: the colony Kepler-4", ans: true, why: "The reporting desk needs to know who has the data to assess the risk." },
      { t: "The types of data: names and days of absence", ans: true, why: "Names with sick days weigh more than, for example, only a roster." },
      { t: "The number of crew members involved: 84", ans: true, why: "Helps determine how big the risk is." },
      { t: "The file was not encrypted", ans: true, why: "Whether a file was encrypted counts in the risk assessment. So the reporting desk needs to know." },
      { t: "The written confirmation from Kepler-4 that everything has been deleted", ans: true, why: "A measure already taken, with proof." },
      { t: "A screenshot of the sent message, as proof", ans: false, why: "That shows the names and sick days. That way you put the breach into a system once more. Describe what was sent." },
      { t: "The full list of names, so the reporting desk can see who is involved", ans: false, why: "The number and the type of data are enough. A copy of the breach does not belong in the log." },
      { t: "That Bram is often careless with messages", ans: false, why: "That is a judgement about a person. The log contains facts, not blame." },
      { t: "Your assessment that the risk is limited, because Kepler-4 is a friendly colony", ans: false, why: "The reporting desk assesses the risk. The log contains facts, not conclusions." },
      { t: "The diagnoses of the crew members, so it is clear how sensitive it is", ans: false, why: "Those were not in the message. You record what leaked, and nothing more." }
    ],
    crystal: { name: "Record the facts", desc: "When, what, with whom, which data, how many people and which measures. No blame, no conclusions and no copy of the data." }
  };

  var S4 = {
    id: "s4", title: "The call", who: { verwerker: "vega", verantwoordelijke: "tessa" },
    title2: { verwerker: "The captain calls", verantwoordelijke: "A crew member calls" },
    say: {
      verwerker: "I heard something went wrong. What happened to my crew's data?",
      verantwoordelijke: "Everyone in the canteen is talking about it. Are my sick days now at Kepler-4?"
    },
    opts: [
      { k: "A", t: "Say there is nothing wrong. That way you avoid unrest in the crew while the reporting desk is still finding out exactly what happened.", r: "fout",
        uitleg: "Denying it damages trust even more, especially if it later turns out something did happen.",
        reactie: { verwerker: "Nothing? That's not what I hear. I'm calling the commander.", verantwoordelijke: "Really not? Then why is everyone whispering?" } },
      { k: "B", t: { verwerker: "Say honestly that there is an incident, that it has priority and that the right person will contact her today.", verantwoordelijke: "Say honestly that there is an incident, that it has priority and that the reporting desk will let her know today what it means for her." }, r: "goed",
        uitleg: "You are honest without giving details that are not yet certain. The assessment is up to the reporting desk.",
        reactie: { verwerker: "Good. I'll wait for that call. Today.", verantwoordelijke: "OK. Good that you just say it." } },
      { k: "C", t: { verwerker: "Say honestly that there is an incident and that it has priority. Beyond that you say nothing now, because the details are not yet certain.", verantwoordelijke: "Say honestly that there is an incident and that it has priority. Beyond that you tell her nothing now, because the details about her data are not yet certain." }, r: "half",
        uitleg: "Being honest without details is good, but you leave it open. Also say when and from whom more news will come today, otherwise the unrest stays.",
        reactie: { verwerker: "Priority, fine. But when will I hear something?", verantwoordelijke: "OK. But will I hear what it means for me?" } }
    ]
  };

  var S5 = {
    id: "s5", title: "Who reports?", who: "aria",
    say: {
      verwerker: "We process this sickness overview on behalf of Nova Terra. Who reports the breach to the Supervisory Council?",
      verantwoordelijke: "This sickness overview is about our own crew. Who reports the breach to the Supervisory Council?"
    },
    opts: {
      verwerker: [
        { k: "A", t: "Orion always reports to the Supervisory Council itself. We made the mistake, so we are the ones who must report the breach, whatever our role with this data. Nova Terra does not need to do anything.", r: "fout",
          uitleg: "That depends on our role. Who made the mistake does not decide who reports.",
          reactie: "Then Orion reports something that Nova Terra should have assessed." },
        { k: "B", t: "That depends on our role. On behalf of someone else, we inform Nova Terra without undue delay and Nova Terra reports. If we are responsible ourselves, as for our own crew, we report ourselves.", r: "goed",
          uitleg: "Here Orion processes on behalf of Nova Terra. So we inform Nova Terra straight away, and Nova Terra decides on the report.",
          reactie: "Exactly. I'll prepare the information for Nova Terra." },
        { k: "C", t: "We process on their behalf, so Nova Terra reports. We inform Nova Terra once the reporting desk has fully investigated the breach, so they have all the facts at once.", r: "half",
          uitleg: "Nova Terra reports, that's right. But you do not wait until everything has been investigated. As a processor you inform Nova Terra without undue delay.",
          reactie: "Then Nova Terra only hears it when we have finished investigating. That is too late." }
      ],
      verantwoordelijke: [
        { k: "A", t: "We inform Nova Terra and they report it to the Supervisory Council. That is always how it goes with a breach, whoever manages the data and whoever it belongs to.", r: "fout",
          uitleg: "It is about Orion's own crew. Then Orion itself is responsible.",
          reactie: "Nova Terra has nothing to do with this data." },
        { k: "B", t: "It is about our own crew, so Orion itself is responsible. The reporting desk assesses the risk and reports within 72 hours if there is a risk.", r: "goed",
          uitleg: "When responsible itself, Orion reports itself, and only if there is a risk. The reporting desk makes that assessment.",
          reactie: "Exactly. I'll prepare the report for the reporting desk." },
        { k: "C", t: "It is about our own crew, so Orion reports itself. The reporting desk reports the breach to the Supervisory Council within 72 hours, whatever the risk. That way you are always safe.", r: "half",
          uitleg: "Orion reports itself, that's right. But the reporting desk first assesses the risk. Only if there is a risk does it report to the Supervisory Council within 72 hours.",
          reactie: "Report without looking at the risk? Then we skip the assessment." }
      ]
    },
    crystal: { on: "B", name: "Processor or controller", desc: "If you process on behalf of someone else, you inform the client straight away. If you are responsible yourself, the reporting desk reports within 72 hours if there is a risk." }
  };

  /* ---------- Luchtsluis ---------- */
  var STEPS_OK = [
    "Report straight away to the reporting desk.",
    "Limit the breach, for example by having the recipient delete it.",
    "Record the facts.",
    "The reporting desk assesses the risk for the people involved.",
    "When processing on behalf of someone else, inform the client straight away. When responsible yourself, report to the supervisory authority within 72 hours if there is a risk.",
    "Inform the people involved if there is a high risk.",
    "Register the incident in the internal data breach register, even if it does not need to be reported.",
    "Evaluate how to prevent it in future."
  ];
  var CLUES = [
    { crystal: null, title: "The start", text: "Reporting always comes first. Only then do you limit the breach." },
    { crystal: "Record the facts", title: "After limiting", text: "First limit, then record the facts. Only after that can the reporting desk assess the risk." },
    { crystal: "Processor or controller", title: "After the assessment", text: "First the client or the supervisory authority, then the people involved if the risk is high." },
    { crystal: null, title: "The end", text: "You always register. Evaluating is the last step." }
  ];
  var LOCK_SECONDS = 300;

  var RULES = [
    "You report a data breach immediately, even at the end of your shift.",
    "First limit the damage and record the facts, only then judge.",
    "Be honest with clients and leave the assessment to the reporting desk."
  ];
  /* Antwoorden staan per poging in een andere volgorde. De letter volgt de plek op het scherm, niet het antwoord. */
  function ordered(id, opts) {
    S.ord = S.ord || {};
    if (!S.ord[id]) { var a = opts.map(function (_, i) { return i; }); for (var k = a.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)), t = a[k]; a[k] = a[j]; a[j] = t; } S.ord[id] = a; }
    return S.ord[id].map(function (i) { return opts[i]; });
  }
  var POINTS = { goed: 10, half: 5, fout: 0 };
  var SHIELD_HIT = { goed: 0, half: 5, fout: 10 };

  var CRYSTALS_MAX = 2;   /* het incidentlog en de vraag wie meldt */
  var HINT_COST = 10;
  var STEPS = ["Briefing", "Shift", "Airlock", "Result", "Back on Earth"];
  var STEP_OF = { brief: 0, incident: 1, sit: 1, lock: 2, debrief: 3, earth: 4 };

  /* ---------- State ---------- */
  var S, timer = null, runs = 0;
  function shuffled() {
    var a = STEPS_OK.map(function (_, i) { return i; });
    do {
      for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    } while (a.filter(function (v, i) { return v === i; }).length > 2);
    return a;
  }
  function fresh(role, flags) {
    return { screen: "brief", role: role || "verwerker", flags: flags || { console: false, login: false },
      seq: [], sit: 0, shield: 100, score: 0, bonus: 0, hours: 72, crystals: [], picks: {}, shownAt: 0,
      log: { assign: {}, done: false },
      lock: { started: false, order: shuffled(), attempts: 0, firstCorrect: null, solved: false, revealed: false, left: LOCK_SECONDS, timeout: false, given: 0, paid: {}, wrong: {}, msg: null, timeBonus: 0 } };
  }
  S = fresh();

  var stage = document.getElementById("stage");
  var hudEl = document.getElementById("hud");

  function buildSeq() {
    var seq = [S1];
    if (S.flags.console) seq.push(EXTRA_CONSOLE);
    if (S.flags.login) seq.push(EXTRA_LOGIN);
    S.seq = seq.concat([S2, LOG, S4, S5]);
  }
  function maxBase() { return S.seq.length * 10 + STEPS_OK.length; }
  function hit(n) { S.shield = Math.max(0, S.shield - n); }
  function spend(h) { S.hours = Math.max(0, S.hours - h); }
  function hasCrystal(n) { return S.crystals.indexOf(n) !== -1; }
  function val(x) { return x && typeof x === "object" && !Array.isArray(x) && ("verwerker" in x) ? V(x) : x; }
  function pctNow() { return Math.round(S.score / maxBase() * 100); }
  function passMark() { var m = maxBase(); for (var p = 0; p <= m; p++) if (Math.round(p / m * 100) >= 70) return p; return m; }
  function shieldTone(sh) { return sh >= 80 ? "ok" : (sh >= 50 ? "warn" : "bad"); }
  function chip(text, tone, ic) { return '<span class="ox-chip' + (tone ? " " + tone : "") + '">' + (ic ? icon(ic) : "") + text + "</span>"; }
  function row(ic, tone, text) { return '<li><span class="ic ' + tone + '">' + icon(ic) + "</span><span>" + text + "</span></li>"; }

  /* De schil leest hier de stand van het level uit. */
  window.orionStatus = function () {
    if (!S.seq.length) buildSeq();
    var done = S.screen === "debrief" || S.screen === "earth", pct = pctNow();
    return {
      score: S.score, max: maxBase(), shield: S.shield,
      crystals: S.crystals.length, crystalsMax: CRYSTALS_MAX,
      steps: STEPS.slice(), step: STEP_OF[S.screen] || 0,
      done: done, passed: done ? pct >= 70 : null, pct: done ? pct : null
    };
  };

  /* Smalle regel bovenaan zolang het alarm loopt. Rustig beeld: rood, zonder knipperen. De klok van 72 uur staat erin. */
  var alarmHtml = null;
  function alarm() {
    var a = document.getElementById("alarm");
    var sealed = S.lock.solved || S.lock.revealed;
    var puzzle = S.screen === "lock" && S.lock.started && !sealed;
    var on = (S.screen === "incident" || S.screen === "sit" || S.screen === "lock") && !puzzle;
    a.hidden = !on;
    if (!on) { alarmHtml = null; return; }
    var html = sealed
      ? icon("shieldok") + '<span class="al-txt">Breach closed. The alarm is off.</span>'
      : icon("warn") + '<span class="al-txt">Alarm running. The breach is open.</span>' +
        '<span class="al-klok' + (S.hours <= 24 ? " low" : "") + '">' + icon("clock") + "Another " + S.hours + " of the 72 hours</span>";
    if (html === alarmHtml) return;
    alarmHtml = html;
    a.className = "alarmline" + (sealed ? " off" : "");
    a.innerHTML = html;
  }

  /* Eigen statusrij en stappenbalk (.own-status). In de schil neemt de schil dit over. */
  function hud() {
    if (!S.seq.length) buildSeq();
    alarm();
    var cur = STEP_OF[S.screen] || 0, max = maxBase();
    var steps = STEPS.map(function (s, i) {
      var cls = i < cur ? "done" : (i === cur ? "now" : "");
      return '<li class="' + cls + '"' + (i === cur ? ' aria-current="step"' : "") + '><span class="bar" aria-hidden="true"></span><span>' + s + (i < cur ? '<span class="vcsw-sr-only"> (completed)</span>' : "") + "</span></li>";
    }).join("");
    var pips = "";
    for (var i = 0; i < CRYSTALS_MAX; i++) pips += '<span class="pip' + (i < S.crystals.length ? " on" : "") + '"></span>';
    hudEl.innerHTML =
      '<ol class="ox-steps">' + steps + "</ol>" +
      '<div class="ox-meters">' +
      '<div class="ox-meter"><div class="top">' + icon("target") + "<span>Score</span><b>" + S.score + " of " + max + "</b></div>" +
      '<div class="track"><div class="fill" style="width:' + Math.min(100, S.score / max * 100) + '%"></div><span class="mark"></span></div>' +
      '<span class="note">Passed from ' + passMark() + " points" + (S.bonus ? ". Bonus " + S.bonus : "") + "</span></div>" +
      '<div class="ox-meter"><div class="top">' + icon("shield") + "<span>Shield</span><b>" + S.shield + "%</b></div>" +
      '<div class="track" role="progressbar" aria-label="Shield" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + S.shield + '"><div class="fill ' + shieldTone(S.shield) + '" style="width:' + S.shield + '%"></div></div>' +
      '<span class="note">Every mistake costs shield</span></div>' +
      '<div class="ox-meter narrow"><div class="top">' + icon("gem") + "<span>Crystals</span><b>" + S.crystals.length + " of " + CRYSTALS_MAX + "</b></div>" +
      '<div class="pips" aria-hidden="true">' + pips + "</div>" +
      '<span class="note">Klok: ' + S.hours + " hours</span></div>" +
      "</div>";
  }

  function show(html, cls) {
    stage.innerHTML = '<div class="screen' + (cls ? " " + cls : "") + '" tabindex="-1">' + html + "</div>";
    hud();
    var sc = stage.querySelector(".screen");
    if (sc && document.activeElement && document.activeElement !== document.body) sc.focus({ preventScroll: true });
  }

  function verdictBadge(r, extra) {
    var b = r === "goed" ? '<span class="vcsw-badge success">' + icon("check") + "Right, +10</span>"
      : r === "half" ? '<span class="vcsw-badge warning">Partly right, +5</span>'
      : '<span class="vcsw-badge danger">Wrong, 0 points</span>';
    return b + (extra || "");
  }
  function alertBox(kind, ic, title, text) {
    return '<div class="vcsw-alert ' + kind + '">' + icon(ic) + '<div><p class="vcsw-alert-title">' + title + '</p><p class="vcsw-alert-text">' + text + "</p></div></div>";
  }
  function reward(ic, title, text, tone) {
    return '<div class="ox-reward' + (tone ? " " + tone : "") + '">' + icon(ic) + '<div><p class="ox-reward-title">' + title + "</p><p>" + text + "</p></div></div>";
  }
  function dienstChip(s) {
    return chip(s.extra ? "Extra task" : "Shift " + S.seq.slice(0, S.sit + 1).filter(function (x) { return !x.extra; }).length + " of " + S.seq.filter(function (x) { return !x.extra; }).length);
  }

  /* ---------- Schermen ---------- */
  function renderBrief() {
    show(
      '<div class="screen-head"><div class="ox-chips alleen-los">' + chip("Level 5") + chip("Briefing", "neutral") + "</div><h1>Alarm in module Kepler</h1></div>" +
      '<p class="lead">You learn to report a data breach immediately, to limit the damage and to record the facts, because there is a hard deadline of 72 hours.</p>' +
      speech("aria", "Alarm. There is a breach in our data systems. Sensitive data is leaking off the station. From now on the clock is running. Within 72 hours the Galactic Supervisory Council must know if there is a risk. Every minute you wait makes it worse.") +
      '<dl class="vcsw-dl" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">' +
      "<div><dt>The clock</dt><dd>At the top a 72-hour clock is running. Every choice costs game time, a wrong choice much more than a right one.</dd></div>" +
      "<div><dt>Fast and right</dt><dd>If you choose the right answer within " + FAST + " seconds, you get " + FAST_BONUS + " bonus points.</dd></div>" +
      "<div><dt>Passed</dt><dd>At 70 percent of the points or more you stay Captain and earn the badge Leak-proof.</dd></div></dl>" +
      '<div class="setup"><p class="muted">Only for this prototype. In the real game, the game remembers your choices from earlier levels and switches Orion\'s role when you replay.</p>' +
      '<fieldset><legend>Knock-on effects from earlier levels</legend>' +
      '<label><input type="checkbox" id="fConsole"' + (S.flags.console ? " checked" : "") + '> In level 1 I left my console unlocked</label>' +
      '<label><input type="checkbox" id="fLogin"' + (S.flags.login ? " checked" : "") + '> In level 4 I clicked on an attack from the Black Nebula</label></fieldset>' +
      '<fieldset><legend>Orion\'s role</legend>' +
      '<label><input type="radio" name="role" value="verwerker"' + (S.role === "verwerker" ? " checked" : "") + '> Processor: the sickness overview belongs to the Nova Terra crew</label>' +
      '<label><input type="radio" name="role" value="verantwoordelijke"' + (S.role === "verantwoordelijke" ? " checked" : "") + '> Controller: the sickness overview belongs to Orion\'s own crew</label></fieldset></div>' +
      '<div class="actions"><button type="button" class="ox-btn lg" id="go">To the incident' + icon("next") + "</button></div>" +
      '<p class="ox-foot">' + icon("info") + "<span><strong>Prototype with fictitious data.</strong> All names and data are made up. The steps and deadlines for a data breach are still awaiting approval from the privacy officer.</span></p>",
      "title-screen"
    );
    document.getElementById("fConsole").onchange = function (e) { S.flags.console = e.target.checked; S.seq = []; hud(); };
    document.getElementById("fLogin").onchange = function (e) { S.flags.login = e.target.checked; S.seq = []; hud(); };
    stage.querySelectorAll('input[name="role"]').forEach(function (r) { r.onchange = function () { S.role = r.value; }; });
    document.getElementById("go").onclick = function () { buildSeq(); S.screen = "incident"; render(); };
  }

  function renderIncident() {
    var html = '<div class="screen-head"><h2>A message to the wrong colony</h2></div>' +
      "<p>" + esc(V(INCIDENT)) + "</p>" +
      speech("bram", "I wanted to send it to the ship's doctor, but Kepler-4 was just above it in the list. It's one click. It's not that bad, is it?");
    if (S.flags.console) html += alertBox("warning", "bell", "Knock-on effect from level 1", "ARIA sees that the message was sent from your console. That gives you an extra task.");
    if (S.flags.login) html += alertBox("warning", "bell", "Knock-on effect from level 4", "ARIA also reports a suspicious login on your account. That gives you an extra task.");
    html += '<div class="actions"><button type="button" class="ox-btn lg" id="go">Start the shift' + icon("next") + "</button></div>";
    show(html);
    document.getElementById("go").onclick = function () { S.screen = "sit"; S.sit = 0; render(); };
  }

  function renderSit() {
    var s = S.seq[S.sit];
    if (s.type === "log") return renderLog(s);
    var pick = S.picks[s.id], opts = val(s.opts), who = val(s.who);
    var html = '<div class="screen-head rij"><h2>' + esc(s.title2 ? V(s.title2) : s.title) + "</h2>" + dienstChip(s) + "</div>";
    if (s.intro) html += '<p class="muted">' + esc(s.intro) + "</p>";
    html += speech(who, val(s.say));
    var buttons = ordered(s.id, opts).map(function (o, n) {
      var cls = "option" + (pick ? (pick.k === o.k ? " picked" : " dim") : "");
      var extra = pick && pick.k === o.k ? '<span class="vcsw-badge neutral">' + icon("clock") + "minus " + pick.cost + " h</span>" + (pick.fast ? '<span class="vcsw-badge">' + icon("zap") + "Fast, +" + FAST_BONUS + " bonus</span>" : "") : "";
      return { k: o.k, html: '<button type="button" class="' + cls + '" data-k="' + o.k + '"' + (pick ? " disabled" : "") + '><span class="key" aria-hidden="true">' + "ABC"[n] + '</span><span><span class="vcsw-sr-only">Option ' + "ABC"[n] + ". </span>" + esc(val(o.t)) +
        (pick && pick.k === o.k ? '<span class="verdict">' + verdictBadge(o.r, extra) + "</span>" : "") + "</span></button>" };
    });
    if (!pick) {
      html += '<div class="options" role="group" aria-label="Choose your answer">' + buttons.map(function (b) { return b.html; }).join("") + "</div>";
    } else {
      /* Na een antwoord: jouw antwoord blijft staan, de andere twee klappen in achter één regel */
      var others = buttons.filter(function (b) { return b.k !== pick.k; });
      html += '<div class="options answered" role="group" aria-label="Your answer">' + buttons.filter(function (b) { return b.k === pick.k; })[0].html +
        '<details class="opts-more"><summary>' + icon("chev") + "<span>The other " + (others.length === 2 ? "two" : others.length) + " answers</span>" +
        '<span class="sum-more"><span class="when-closed">Show</span><span class="when-open">Hide</span></span></summary>' +
        '<div class="opts-more-list">' + others.map(function (b) { return b.html; }).join("") + "</div></details></div>";
    }
    if (pick) {
      var o = opts.filter(function (x) { return x.k === pick.k; })[0];
      html += '<div class="feedback">' + speechDuo(who, val(o.reactie), (o.r === "goed" ? "Right. " : o.r === "half" ? "Partly right. " : "Wrong. ") + o.uitleg);
      if (s.crystal && s.crystal.on === pick.k) {
        html += '<ul class="fb-after"><li class="gem">' + icon("gem") + "<span><strong>Data crystal " + esc(s.crystal.name) + ".</strong> " + esc(s.crystal.desc) + "</span></li></ul>";
      } else if (s.crystal) {
        html += '<ul class="fb-after"><li class="none">' + icon("gem") + "<span>No data crystal for this choice. In the airlock, each crystal is one hint at no cost.</span></li></ul>";
      }
      html += '</div><div class="actions"><button type="button" class="ox-btn lg" id="next">' + nextLabel() + icon("next") + "</button></div>";
    }
    show(html, pick ? "answered" : "");
    if (!pick) {
      S.shownAt = Date.now();
      stage.querySelectorAll(".option").forEach(function (b) { b.onclick = function () { choose(b.getAttribute("data-k")); }; });
    } else {
      document.getElementById("next").onclick = advance;
    }
  }
  function nextLabel() { return S.sit < S.seq.length - 1 ? "Next situation" : "To the airlock"; }
  function advance() {
    if (S.sit < S.seq.length - 1) { S.sit++; } else { S.screen = "lock"; }
    render();
  }

  function choose(k) {
    var s = S.seq[S.sit], o = val(s.opts).filter(function (x) { return x.k === k; })[0];
    var cost = o.cost || COST[o.r];
    var fast = o.r === "goed" && (Date.now() - S.shownAt) / 1000 <= FAST;
    S.picks[s.id] = { k: k, r: o.r, cost: cost, fast: fast };
    S.score += POINTS[o.r];
    if (fast) S.bonus += FAST_BONUS;
    hit(SHIELD_HIT[o.r]);
    spend(cost);
    if (s.crystal && s.crystal.on === k && !hasCrystal(s.crystal.name)) S.crystals.push(s.crystal.name);
    render();
  }

  /* Incidentlog: getimed, met strikvragen in willekeurige volgorde */
  var logTimer = null;
  function stopLogTimer() { if (logTimer) { clearInterval(logTimer); logTimer = null; } }
  function logTone(left) { return left <= 20 ? " bad" : left <= 45 ? " gold" : ""; }
  function startLogTimer(s) {
    stopLogTimer();
    logTimer = setInterval(function () {
      var L = S.log;
      if (S.screen !== "sit" || S.seq[S.sit] !== s || L.done) return stopLogTimer();
      L.left = Math.max(0, L.left - 1);
      var t = document.getElementById("logTimer");
      if (t) {
        t.querySelector("span").textContent = fmt(L.left);
        t.classList.toggle("low", L.left <= 20);
        var bar = document.getElementById("logBar");
        if (bar) { bar.style.width = (L.left / s.seconds * 100) + "%"; bar.className = "fill" + logTone(L.left); }
      }
      if (L.left === 0) { L.timeout = true; saveLog(s); }
    }, 1000);
  }
  function saveLog(s) {
    var L = S.log;
    if (L.done) return;
    stopLogTimer();
    var good = s.rows.filter(function (r, i) { return L.assign[i] === r.ans; }).length;
    var n = s.rows.length;
    var r = good === n ? "goed" : good >= n - 2 ? "half" : "fout";
    var fast = r === "goed" && L.left >= 30;
    L.done = true;
    S.picks[s.id] = { r: r, cost: COST[r] + (L.timeout ? 4 : 0), fast: fast, good: good, total: n, timeout: L.timeout };
    S.score += POINTS[r];
    if (fast) S.bonus += FAST_BONUS;
    hit(SHIELD_HIT[r]);
    spend(S.picks[s.id].cost);
    if (r === "goed" && !hasCrystal(s.crystal.name)) S.crystals.push(s.crystal.name);
    render();
  }
  /* In het paneel (ongeveer 717 px hoog bij 1440x900) krijgt de lijst met uitleg een vast budget, zodat de knop in beeld blijft.
     Het budget komt uit een vaste hoogte en de inhoud, nooit uit de hoogte van het frame: de schil zet die hoogte op basis van de inhoud.
     Alleen bij veel fouten tegelijk past de lijst niet, en dan scrolt alleen de lijst. */
  var PANEL_H = 716;
  function fitLogReview() {
    var rv = stage.querySelector(".log-review"), end = document.querySelector(".meet-einde");
    if (!rv || !end) return;
    rv.style.maxHeight = "";
    var over = false;
    if (document.documentElement.classList.contains("in-orion")) {
      var bottom = end.getBoundingClientRect().bottom + window.pageYOffset + 8, extra = bottom - PANEL_H;
      if (extra > 0) { rv.style.maxHeight = Math.max(160, rv.getBoundingClientRect().height - extra) + "px"; over = rv.scrollHeight > rv.clientHeight + 2; }
    }
    rv.classList.toggle("is-over", over);
    if (over) { rv.setAttribute("tabindex", "0"); rv.setAttribute("role", "region"); rv.setAttribute("aria-label", "Explanation per line"); }
    else { rv.removeAttribute("tabindex"); rv.removeAttribute("role"); rv.removeAttribute("aria-label"); }
    var atEnd = function () { rv.classList.toggle("at-end", rv.scrollTop + rv.clientHeight >= rv.scrollHeight - 4); };
    if (!rv.dataset.watch) { rv.dataset.watch = "1"; rv.addEventListener("scroll", atEnd, { passive: true }); }
    atEnd();
  }
  /* Klapt de speler de goede regels open, dan krijgt de lijst opnieuw zijn budget */
  stage.addEventListener("toggle", function (e) { if (e.target.classList && e.target.classList.contains("lognotes-ok")) fitLogReview(); }, true);
  function renderLog(s) {
    var L = S.log, done = L.done, n = s.rows.length;
    if (!L.order) {
      L.order = s.rows.map(function (_, i) { return i; });
      for (var k = n - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var t = L.order[k]; L.order[k] = L.order[j]; L.order[j] = t; }
      L.left = s.seconds;
    }
    var filledN = Object.keys(L.assign).length;
    /* De kop met de klok op één regel en de tijdbalk eronder, zodat het log in het paneel past zonder te scrollen */
    var html = '<div class="screen-head rij log-head"><h2>' + esc(s.title) + "</h2>" + dienstChip(s) +
      '<div class="log-tijd"><h3>Time for the log</h3><span class="tijd-n">' + filledN + " of " + n + " chosen</span>" +
      '<span class="ox-clock timer' + (L.left <= 20 ? " low" : "") + '" id="logTimer" aria-label="Time remaining">' + icon("clock") + "<span>" + fmt(L.left) + "</span></span></div></div>" +
      '<div class="track log-track"><div class="fill' + logTone(L.left) + '" id="logBar" style="width:' + (L.left / s.seconds * 100) + '%"></div></div>' +
      speech("aria", s.say);
    if (!done) {
      /* Twee kolommen met per regel de tekst en de keuze ernaast. Boven elke kolom staat de vraag, de knoppen zeggen Ja en Nee. */
      html += '<div class="logrows"><p class="logrows-kop" aria-hidden="true"><span>In the log?</span></p><p class="logrows-kop" aria-hidden="true"><span>In the log?</span></p>';
      L.order.forEach(function (i) {
        var r = s.rows[i], a = L.assign[i];
        html += '<div class="logrow"><span class="what">' + esc(r.t) + "</span>" +
          '<div class="vcsw-segmented" role="group" aria-label="In the log: ' + esc(r.t) + '">' +
          '<button type="button" data-r="' + i + '" data-v="1" aria-pressed="' + (a === true) + '">Yes<span class="vcsw-sr-only">, in the log</span></button>' +
          '<button type="button" data-r="' + i + '" data-v="0" aria-pressed="' + (a === false) + '">No</button></div></div>';
      });
      html += "</div>";
      html += '<div class="actions"><button type="button" class="ox-btn lg" id="save">Save log' + icon("check") + "</button>" +
        (filledN < n ? '<span class="muted">Still ' + (n - filledN) + " lines without a choice. They count as wrong.</span>" : "") + "</div>";
    } else {
      /* Na het opslaan: eerst de regels die niet goed waren, met uitleg. De goede klappen in achter één regel, zoals in het vrachtdok. */
      var p = S.picks[s.id];
      function note(i) {
        var r = s.rows[i], a = L.assign[i], wrong = a !== r.ans;
        return '<li class="' + (wrong ? "is-no" : "is-ok") + '"><p class="what">' + esc(r.t) + '</p><p class="note">' +
          (wrong ? '<strong class="is-bad">' + icon("cross") + (a === undefined ? "Not chosen in time." : "Not right.") + " Correct: " + (r.ans ? "it goes" : "it does not go") + " in the log.</strong> " : '<strong class="is-good">' + icon("check") + "Right.</strong> ") + esc(r.why) + "</p></li>";
      }
      var wrongRows = L.order.filter(function (i) { return L.assign[i] !== s.rows[i].ans; }), rightRows = L.order.filter(function (i) { return L.assign[i] === s.rows[i].ans; });
      html += '<div class="log-review">' +
        (wrongRows.length ? '<ul class="lognotes">' + wrongRows.map(note).join("") + "</ul>" : "") +
        (rightRows.length ? '<details class="lognotes-ok"><summary>' + icon("check") + "<span>" + rightRows.length + " of " + n + " chosen correctly</span>" +
          '<span class="sum-more"><span class="when-closed">Show explanation</span><span class="when-open">Hide</span></span></summary>' +
          '<ul class="lognotes">' + rightRows.map(note).join("") + "</ul></details>" : "") + "</div>";
      html += '<div class="feedback">';
      if (p.timeout) html += alertBox("warning", "warn", "Time is up", "The log has been saved as it was. That costs 4 extra hours on the clock.");
      html += '<div class="verdict" style="display:flex;flex-wrap:wrap;gap:6px">' + verdictBadge(p.r, '<span class="vcsw-badge neutral">' + p.good + " of " + p.total + ' goed</span><span class="vcsw-badge neutral">' + icon("clock") + "minus " + p.cost + " h</span>" + (p.fast ? '<span class="vcsw-badge">' + icon("zap") + "Fast, +" + FAST_BONUS + " bonus</span>" : "")) + "</div>" +
        speech("aria", p.r === "goed" ? "A clear log. Only facts, no blame, no conclusions and no copy of the breach." : p.r === "half" ? "Almost right. Look again at the lines that are red." : "This log does not help the reporting desk yet. Look at the lines that are red.");
      if (p.r === "goed") html += '<ul class="fb-after"><li class="gem">' + icon("gem") + "<span><strong>Data crystal " + esc(s.crystal.name) + ".</strong> " + esc(s.crystal.desc) + "</span></li></ul>";
      else html += '<ul class="fb-after"><li class="none">' + icon("gem") + "<span>You only get the data crystal " + esc(s.crystal.name) + " if everything is right. In the airlock, each crystal is one hint at no cost.</span></li></ul>";
      html += '</div><div class="actions"><button type="button" class="ox-btn lg" id="next">' + nextLabel() + icon("next") + "</button></div>";
    }
    show(html, done ? "log-done" : "log");
    if (done) fitLogReview();
    if (!done) {
      if (!logTimer) startLogTimer(s);
      stage.querySelectorAll("[data-r]").forEach(function (b) {
        b.onclick = function () {
          var i = b.getAttribute("data-r");
          L.assign[i] = b.getAttribute("data-v") === "1";
          render();
          var again = stage.querySelector('[data-r="' + i + '"][data-v="' + (L.assign[i] ? "1" : "0") + '"]');
          if (again) again.focus({ preventScroll: true });
        };
      });
      document.getElementById("save").onclick = function () { saveLog(s); };
    } else {
      document.getElementById("next").onclick = advance;
    }
  }

  /* ---------- Luchtsluis: tegen de klok ---------- */
  function startTimer() {
    stopTimer();
    timer = setInterval(function () {
      if (S.screen !== "lock" || !S.lock.started || S.lock.solved || S.lock.revealed) return stopTimer();
      S.lock.left = Math.max(0, S.lock.left - 1);
      var t = document.getElementById("timer");
      if (t) { t.querySelector("span").textContent = fmt(S.lock.left); t.classList.toggle("low", S.lock.left <= 60); }
      if (S.lock.left === 0 && !S.lock.timeout) { S.lock.timeout = true; hit(10); S.lock.msg = "timeout"; stopTimer(); render(); }
    }, 1000);
  }
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
  function fmt(n) { return Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0"); }

  /* Startkaart: doel, hoe je scoort, wat een fout kost, en één startknop. */
  function renderLockIntro() {
    var n = S.crystals.length, min = Math.floor(LOCK_SECONDS / 60);
    show(
      '<div class="screen-head"><div class="ox-chips">' + chip("Airlock") + chip(min + " minutes", "", "clock") + chip("Belongs to level 5", "neutral") + "</div><h2>Against the clock</h2></div>" +
      '<p class="ox-lead">Put the eight steps for a data breach in the right order and close the breach.</p>' +
      '<div class="ox-card intro-demo">' + speech("aria", "Eight steps are floating around mixed up. Put them in the right order as fast as you can to close the breach. The more time is left, the higher your bonus.") + "</div>" +
      '<div class="ox-two">' +
      '<div class="ox-card"><h3>How you score</h3><ul class="ox-rows">' +
      row("check", "green", "Each step in the right place at your first attempt earns 1 point.") +
      row("zap", "gold", "The more time is left, the higher your bonus.") +
      row("shield", "red", "Each new attempt costs 5 percent shield.") +
      "</ul></div>" +
      '<div class="ox-card"><h3>Good to know</h3><ul class="ox-rows">' +
      row("clock", "blue", "You have " + min + " minutes. If time runs out, your shield loses 10 percent and the time bonus is gone.") +
      row("gem", "gold", "Each crystal from this level is one hint from ARIA at no cost. You have " + n + ".") +
      row("bulb", "blue", "After that a hint costs " + HINT_COST + " percent shield.") +
      "</ul></div></div>" +
      '<div class="actions"><button type="button" class="ox-btn lg" id="go">Start the clock' + icon("next") + "</button></div>",
      "ox-stack"
    );
    document.getElementById("go").onclick = function () { S.lock.started = true; startTimer(); render(); };
  }

  function renderLock() {
    var L = S.lock, done = L.solved || L.revealed;
    if (!L.started) return renderLockIntro();
    var have = S.crystals.length, usedFree = Math.min(L.given, have), left = CLUES.length - L.given, free = L.given < have;
    var nWrong = Object.keys(L.wrong).length;
    var state = L.solved ? chip("The breach is closed", "ok", "check")
      : L.revealed ? chip("Solution shown", "neutral", "eye")
      : L.msg === "wrong" ? chip(nWrong + (nWrong === 1 ? " step is" : " steps are") + " not right", "bad", "cross")
      : chip("Order not yet checked", "", "check");
    var html = '<div class="sluis-top"><h2>Against the clock</h2>' + state + chip("Shield " + S.shield + "%", shieldTone(S.shield), "shield") +
      '<span class="ox-clock timer' + (L.left <= 60 ? " low" : "") + '" id="timer" aria-label="Time remaining">' + icon("clock") + "<span>" + fmt(L.left) + "</span></span></div>";

    /* Links: de stappen met pijlen */
    var order = L.revealed ? STEPS_OK.map(function (_, i) { return i; }) : L.order;
    html += '<div class="sluis-grid"><div class="sluis-links"><h3 id="stapKop">Put the steps in the right order</h3><ol class="stappen" aria-labelledby="stapKop">';
    order.forEach(function (stepIdx, pos) {
      var wrong = !done && L.wrong[pos], right = done;
      html += '<li class="stap' + (wrong ? " wrong" : right ? " right" : "") + '"><span class="nr" aria-hidden="true">' + (pos + 1) + (wrong ? icon("cross") : "") + '</span><span class="txt"><span class="vcsw-sr-only">Position ' + (pos + 1) + ". </span>" + esc(STEPS_OK[stepIdx]) +
        (wrong ? '<span class="vcsw-sr-only"> Is not in the right place.</span>' : "") + "</span>";
      if (!done) {
        html += '<span class="move"><button type="button" data-mv="' + pos + '" data-dir="-1" aria-label="Up: ' + esc(STEPS_OK[stepIdx]) + '"' + (pos === 0 ? " disabled" : "") + ">" + icon("up") + "</button>" +
          '<button type="button" data-mv="' + pos + '" data-dir="1" aria-label="Down: ' + esc(STEPS_OK[stepIdx]) + '"' + (pos === order.length - 1 ? " disabled" : "") + ">" + icon("down") + "</button></span>";
      } else html += '<span class="goed">' + icon("check") + "</span>";
      html += "</li>";
    });
    html += '</ol><div class="actions">';
    if (!done) {
      html += '<button type="button" class="ox-btn" id="check">Close the breach' + icon("unlock") + "</button>";
      if (L.attempts >= 2) html += '<button type="button" class="ox-btn ghost" id="reveal">Show the solution' + icon("eye") + "</button>";
    } else {
      html += '<button type="button" class="ox-btn" id="toDebrief">To the debriefing' + icon("next") + "</button>";
    }
    var meld = "";
    if (L.msg === "timeout") meld += alertBox("warning", "warn", "Time is up", "Your shield loses 10 percent and there is no time bonus any more. Just finish the airlock.");
    if (L.msg === "wrong") meld += alertBox("error", "bad", nWrong + (nWrong === 1 ? " step is" : " steps are") + " not in the right place", "The steps with a cross are not right. A new attempt costs 5 percent shield. Look at the hints again.");
    if (L.solved) meld += alertBox("success", "ok", "The breach is closed. The airlock opens.", "Time bonus " + L.timeBonus + " points for the remaining time of " + fmt(L.left) + ".");
    if (L.revealed) meld += alertBox("info", "eye", "Solution shown", "The steps are in the right order. The airlock was opened manually, without a time bonus.");
    html += "</div>" + (done ? "" : '<div class="sluis-meld">' + meld + "</div>") + "</div>";

    /* Rechts: het blok van ARIA met de teller, daaronder de aanwijzingen als tekstballonnen */
    var gems = "";
    for (var g = 0; g < have; g++) gems += '<span class="gem' + (g < usedFree ? " used" : "") + '">' + icon("gem") + "</span>";
    var earned = have === 0 ? "You earned no crystals in this level." : "You earned " + have + (have === 1 ? " crystal" : " crystals") + " in this level.";
    var cost = done ? "" : left === 0 ? chip("All hints have been given", "neutral")
      : free ? chip("The next one is free", "ok", "gem")
      : chip("The next one costs " + HINT_COST + " percent shield", "warn", "shield");
    html += '<div class="sluis-rechts"><div class="ox-card aw-blok"><div class="aw-kop"><h3>Hints from ARIA</h3>' +
      '<span class="aw-gems">' + gems + "<span>" + (have ? usedFree + " of " + have + " used" : "No crystals") + "</span></span></div>" +
      "<p>" + earned + " Each crystal is one hint at no cost. After that a hint costs " + HINT_COST + " percent shield.</p>" +
      '<div class="aw-knop"><button type="button" class="ox-btn" id="hint"' + (done || left === 0 ? " disabled" : "") + ">Ask ARIA for a hint" + icon("bulb") + "</button>" + cost + "</div></div>";
    if (done) html += '<div class="sluis-meld">' + meld + "</div>";
    html += '<div class="aw-list">';
    for (var c = 0; c < L.given; c++) {
      html += '<div class="ox-card aw-bubble">' + speech("aria", CLUES[c].text, chip(L.paid[c] ? "Cost " + HINT_COST + " percent shield" : "At no cost", L.paid[c] ? "warn" : "gold", L.paid[c] ? "shield" : "gem")) + "</div>";
    }
    html += "</div></div></div>";
    show(html, "sluis");

    stage.querySelectorAll("[data-mv]").forEach(function (b) {
      b.onclick = function () {
        var p = +b.getAttribute("data-mv"), d = +b.getAttribute("data-dir"), q = p + d;
        var o = L.order, t = o[p]; o[p] = o[q]; o[q] = t;
        L.wrong = {}; if (L.msg === "wrong") L.msg = null;
        render();
        var again = stage.querySelector('[data-mv="' + q + '"][data-dir="' + d + '"]:not([disabled])') || stage.querySelector('[data-mv="' + q + '"]:not([disabled])');
        if (again) again.focus({ preventScroll: true });
      };
    });
    /* Eén prijs: elk kristal uit dit level is één aanwijzing zonder kosten, daarna 10 procent schild. Vaste volgorde. */
    var h = document.getElementById("hint");
    if (h) h.onclick = function () {
      if (done || L.given >= CLUES.length) return;
      var isFree = L.given < S.crystals.length;
      if (!isFree) { hit(HINT_COST); L.paid[L.given] = true; }
      L.given++;
      render();
      var again = document.getElementById("hint");
      if (again) again.focus({ preventScroll: true });
      var last = stage.querySelector(".aw-list .aw-bubble:last-child");
      var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (last && last.scrollIntoView) last.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
    };
    var c = document.getElementById("check");
    if (c) c.onclick = checkLock;
    var r = document.getElementById("reveal");
    if (r) r.onclick = function () { L.revealed = true; L.msg = null; L.wrong = {}; stopTimer(); render(); };
    var t = document.getElementById("toDebrief");
    if (t) t.onclick = function () { S.screen = "debrief"; render(); };
  }

  function checkLock() {
    var L = S.lock, wrong = {}, correct = 0;
    L.order.forEach(function (stepIdx, pos) { if (stepIdx === pos) correct++; else wrong[pos] = true; });
    if (L.firstCorrect === null) { L.firstCorrect = correct; S.score += correct; }
    else hit(5);
    L.attempts++;
    if (correct === STEPS_OK.length) {
      L.solved = true; L.wrong = {}; L.msg = null; stopTimer();
      L.timeBonus = L.timeout ? 0 : Math.ceil(L.left / 30);
      S.bonus += L.timeBonus;
    } else { L.wrong = wrong; L.msg = "wrong"; }
    render();
    var again = document.getElementById("check") || document.getElementById("toDebrief");
    if (again) again.focus({ preventScroll: true });
    var meld = stage.querySelector(".sluis-meld"), calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (meld && meld.scrollIntoView) meld.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
  }

  function renderDebrief() {
    var MAX = maxBase(), pct = pctNow(), passed = pct >= 70;
    var html = '<div class="screen-head"><h2>' + (passed ? "Level passed. You stay Captain." : "Not passed yet") + "</h2></div>";
    if (passed) html += '<p class="badge-regel">' + chip("Badge Leak-proof", "ok", "shieldok") + "<span>You know what to do when data leaks off the station.</span></p>";
    html += '<dl class="ox-card kpis"><div><dt>Score</dt><dd>' + pct + "%</dd><dd class=\"note\">" + S.score + " of " + MAX + " points</dd></div>" +
      "<div><dt>Bonus</dt><dd>+" + S.bonus + '</dd><dd class="note">for speed and time</dd></div>' +
      "<div><dt>Clock</dt><dd>" + S.hours + ' hours</dd><dd class="note">left of the 72</dd></div>' +
      "<div><dt>Shield strength</dt><dd>" + S.shield + '%</dd><dd class="note">trust on board</dd></div></dl>';

    html += speech("aria", passed
      ? "Good work, Captain. You reported straight away, limited the damage and recorded the facts. In exactly that order."
      : "You have less than 70 percent. Play the shift again. In the real game you then get different situations.");

    html += '<div class="ox-two keuzes"><div class="ox-card"><h3>Your choices</h3><ul class="result-list">';
    S.seq.forEach(function (s, i) {
      var p = S.picks[s.id];
      var label = s.title2 ? V(s.title2) : s.title;
      html += "<li><span>" + (i + 1) + ". " + esc(label) + (p.k ? ' <span class="sub">(' + p.k + ")</span>" : ' <span class="sub">(' + p.good + " of " + p.total + " right)</span>") + '</span><span class="oordeel">' + verdictBadge(p.r) + "</span></li>";
    });
    var lc = S.lock.firstCorrect || 0;
    html += '<li><span>Airlock, first attempt</span><span class="oordeel"><span class="vcsw-badge ' + (lc === STEPS_OK.length ? "success" : lc >= 5 ? "warning" : "danger") + '">' + lc + " of " + STEPS_OK.length + " right, +" + lc + "</span></span></li></ul></div>";

    html += '<div class="ox-card"><h3>Three core rules</h3><ol class="rules">' + RULES.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ol>";
    if (S.crystals.length) html += '<h3 class="tweede">Your inventory</h3><div class="crystals">' + S.crystals.map(function (c) { return chip(esc(c), "gold", "gem"); }).join("") + "</div>";
    html += "</div></div>";

    html += '<div class="actions"><button type="button" class="ox-btn lg" id="earth">Back on Earth' + icon("next") + "</button>" +
      (passed ? "" : '<button type="button" class="ox-btn ghost lg" id="again">Play again' + icon("refresh") + "</button>") + "</div>";
    show(html, "debrief");
    var a = document.getElementById("again");
    if (a) a.onclick = restart;
    document.getElementById("earth").onclick = function () { S.screen = "earth"; render(); };
  }

  function copyAddress(btn) {
    var label = btn.querySelector("span"), addr = "jz@vcsw.nl", live = document.getElementById("live");
    function done(ok) {
      label.textContent = ok ? "Address copied" : "Copying did not work";
      if (live) live.textContent = ok ? "The address jz@vcsw.nl has been copied." : "Copying did not work. Select the address and copy it yourself.";
      setTimeout(function () { label.textContent = "Copy address"; }, 2500);
    }
    function fallback() {
      var ok = false, t = document.createElement("textarea");
      t.value = addr; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t); t.select();
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      document.body.removeChild(t); btn.focus();
      done(ok);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(addr).then(function () { done(true); }, fallback);
    else fallback();
  }

  function renderEarth() {
    var MAX = maxBase(), pct = pctNow(), passed = pct >= 70, cr = S.crystals.length;
    function item(ic, term, text) { return '<li><span class="ic blue">' + icon(ic) + "</span><span>" + (term ? "<strong>" + term + ":</strong> " : "") + text + "</span></li>"; }
    show(
      '<div class="screen-head"><h2>What this means for your work at VCSW</h2><p class="ox-lead">The station is made up. This is what you take with you to work.</p></div>' +
      '<div class="ox-two">' +
      '<div class="ox-card"><h3>What it is about</h3><ul class="ox-rows top">' +
      item("dot", "", "At VCSW you work with data about clients' employees, such as absence data and BSNs. An email to the wrong recipient is just as much a (suspected) data breach there.") +
      item("dot", "The supervisory authority", "That is the Autoriteit Persoonsgegevens, the Dutch data protection authority. On the station it is the Galactic Supervisory Council.") +
      item("dot", "VCSW's role", "Depending on the service, VCSW is processor or controller. As a processor we inform the client first.") +
      "</ul></div>" +
      '<div class="ox-card"><h3>What you do tomorrow</h3><ul class="ox-rows top">' +
      item("check", "Report straight away", "Report a (suspected) data breach straight away, even on a Friday afternoon. The 72 hours keep running at the weekend.") +
      item("check", "Do not assess it yourself", "Whether and how it is reported is assessed by the reporting desk. You report, limit the damage if you can and pass on the facts.") +
      "</ul></div></div>" +
      '<div class="ox-card meldroute"><div class="meld-txt"><h3>Reporting route</h3><p>A data breach or a doubt? Report it straight away to the security officer, the privacy officer or via the reporting desk.</p></div>' +
      '<span class="meld-adres route">jz@vcsw.nl</span>' +
      '<button type="button" class="ox-btn ghost" id="copy"><span>Copy address</span>' + icon("copy") + "</button></div>" +
      '<div class="ox-card uitslag"><div class="uitslag-kop"><h3>Result level 5</h3>' + chip(passed ? "Passed" : "Not passed yet", passed ? "ok" : "warn", passed ? "check" : "") +
      '<button type="button" class="ox-btn" id="again">Play level 5 again with the other role' + icon("refresh") + "</button></div>" +
      '<div class="uitslag-grid">' +
      '<div><p class="lbl">Score</p><p class="val">' + S.score + " of " + MAX + ' points</p><div class="track"><div class="fill" style="width:' + Math.min(100, pct) + '%"></div><span class="mark"></span></div>' +
      '<p class="note">' + pct + " percent. " + (passed ? "The threshold is 70 percent." : "You need 70 percent.") + "</p></div>" +
      '<div><p class="lbl">Shield</p><p class="val">' + S.shield + ' percent</p><div class="track"><div class="fill ' + shieldTone(S.shield) + '" style="width:' + S.shield + '%"></div></div>' +
      '<p class="note">The shield does not count towards passing. It shows how confidently you played.</p></div>' +
      '<div><p class="lbl">Crystals</p><p class="val">' + cr + " of " + CRYSTALS_MAX + '</p><div class="track"><div class="fill gold" style="width:' + (cr / CRYSTALS_MAX * 100) + '%"></div></div>' +
      '<p class="note">Each crystal was one hint at no cost.</p></div>' +
      "</div></div>",
      "ox-stack aarde"
    );
    document.getElementById("copy").onclick = function () { copyAddress(this); };
    document.getElementById("again").onclick = function () { restart(true); };
  }

  function restart(swap) {
    stopTimer(); stopLogTimer();
    runs++;
    var role = swap === true ? (S.role === "verwerker" ? "verantwoordelijke" : "verwerker") : S.role;
    S = fresh(role, { console: S.flags.console, login: S.flags.login });
    render(); window.scrollTo(0, 0);
  }

  function render() {
    if (S.screen === "brief") renderBrief();
    else if (S.screen === "incident") renderIncident();
    else if (S.screen === "sit") renderSit();
    else if (S.screen === "lock") renderLock();
    else if (S.screen === "debrief") renderDebrief();
    else renderEarth();
  }

  /* ---------- Testsprong: ?scherm=<naam> begint direct op een scherm, met een voorbeeldstand ---------- */
  function demo(low, withLock) {
    buildSeq();
    var good = { s1: "B", s2: "B", s4: "B", s5: "B" }, bad = { s1: "A", s2: "A", s4: "A", s5: "A" };
    S.seq.forEach(function (s) {
      if (s.type === "log") {
        S.picks[s.id] = low ? { r: "fout", cost: COST.fout, fast: false, good: 7, total: s.rows.length, timeout: false } : { r: "goed", cost: COST.goed, fast: true, good: s.rows.length, total: s.rows.length, timeout: false };
        s.rows.forEach(function (r, i) { S.log.assign[i] = low && i > 6 ? !r.ans : r.ans; });
        S.log.done = true; S.log.order = s.rows.map(function (_, i) { return i; }); S.log.left = 41;
      } else {
        var k = (low ? bad : good)[s.id], o = val(s.opts).filter(function (x) { return x.k === k; })[0];
        S.picks[s.id] = { k: k, r: o.r, cost: o.cost || COST[o.r], fast: !low };
      }
      var p = S.picks[s.id];
      S.score += POINTS[p.r]; hit(SHIELD_HIT[p.r]); spend(p.cost); if (p.fast) S.bonus += FAST_BONUS;
    });
    if (!low) S.crystals = [LOG.crystal.name, S5.crystal.name];
    S.sit = S.seq.length - 1;
    if (withLock) {
      var L = S.lock; L.started = true; L.attempts = 2; L.left = 148;
      if (low) { L.firstCorrect = 2; S.score += 2; hit(5); L.revealed = true; }
      else { L.firstCorrect = 6; S.score += 6; hit(5); L.solved = true; L.timeBonus = Math.ceil(L.left / 30); S.bonus += L.timeBonus; L.order = STEPS_OK.map(function (_, i) { return i; }); }
    }
  }
  function jump() {
    var q; try { q = new URLSearchParams(location.search); } catch (e) { return false; }
    var name = q.get("scherm"), low = q.get("stand") === "laag";
    if (!name) return false;
    if (q.get("rol") === "verantwoordelijke") S.role = "verantwoordelijke";
    if (name === "briefing") return true;
    buildSeq();
    if (name === "incident") { S.screen = "incident"; return true; }
    if (name === "dienst") { S.screen = "sit"; S.sit = 0; return true; }
    if (name === "log") { S.screen = "sit"; S.sit = S.seq.indexOf(LOG); return true; }
    if (name === "luchtsluis") { demo(low); S.screen = "lock"; return true; }
    if (name === "sluis") { demo(low); S.screen = "lock"; S.lock.started = true; startTimer(); return true; }
    if (name === "sluisdicht") { demo(low, true); S.screen = "lock"; return true; }
    if (name === "resultaat") { demo(low, true); S.screen = "debrief"; return true; }
    if (name === "aarde") { demo(low, true); S.screen = "earth"; return true; }
    return false;
  }

  jump();
  render();
})();
