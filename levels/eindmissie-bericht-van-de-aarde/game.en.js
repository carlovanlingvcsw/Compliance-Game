/* Eindmissie: Een bericht van de aarde. Game logic and content of this level. */
(function () {
  "use strict";

  var I = {
    check: '<path d="M20 6 9 17l-5-5"/>',
    next: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    ok: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    warn: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    bad: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    gem: '<path d="M10.5 3 8 9l4 13 4-13-2.5-6"/><path d="M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"/><path d="M2 9h20"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    unlock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    award: '<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    back: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>'
  };
  function icon(n) { return '<svg class="vcsw-icon" viewBox="0 0 24 24" aria-hidden="true">' + I[n] + "</svg>"; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var WHO = {
    aria: { name: "ARIA", role: "on-board computer", av: "A", cls: "av-aria" },
    lyra: { name: "Lyra Jansen", role: "via a message from Earth", av: "L", cls: "av-tessa" },
    bram: { name: "Bram", role: "mechanic", av: "B", cls: "av-bram" },
    joran: { name: "Joran", role: "technician from Nova Terra", av: "J", cls: "av-vega" }
  };
  function speech(who, text) {
    var w = WHO[who];
    return '<div class="speech"><span class="vcsw-avatar ' + w.cls + '" aria-hidden="true">' + w.av + '</span><div><div class="speech-who">' + w.name + ' <span class="speech-role">' + w.role + '</span></div><p class="speech-text">' + esc(text) + "</p></div></div>";
  }
  function alertBox(kind, ic, title, text) {
    return '<div class="vcsw-alert ' + kind + '">' + icon(ic) + '<div><p class="vcsw-alert-title">' + title + '</p><p class="vcsw-alert-text">' + text + "</p></div></div>";
  }
  function verdictBadge(r) {
    return r === "goed" ? '<span class="vcsw-badge success">' + icon("check") + "Right, +10</span>"
      : r === "half" ? '<span class="vcsw-badge warning">Partly right, +5</span>'
      : '<span class="vcsw-badge danger">Wrong, 0 points</span>';
  }

  /* ---------- Inhoud ---------- */
  var F1 = {
    id: "f1", title: "The request comes in", who: "lyra",
    say: "I would like to know what personal data you hold about me and what you do with it.",
    opts: [
      { k: "A", t: "Look up what you have on her yourself and send it back today, so she does not have to wait.", r: "fout", uitleg: "First you check her identity. Then you answer fully and securely, via the reporting desk.", reactie: "That's only part of it, isn't it? And how do you actually know it's me?" },
      { k: "B", t: "Confirm receipt, note the date and pass the request on to the reporting desk.", r: "goed", uitleg: "With the date of receipt, the reporting desk knows exactly how much time there is.", reactie: "Thanks for confirming. I'll wait for your answer." },
      { k: "C", t: "Confirm receipt and pass the request straight on to the reporting desk, which takes it from there.", r: "half", uitleg: "Confirming and passing it on is right, but you miss the date of receipt. The deadline runs from that day, so you note it straight away.", reactie: "Thanks for confirming. Do you still know when my message came in?" }
    ],
    crystal: { on: "B", name: "Deadline for a subject access request", desc: "Answer within one month of receipt. Complex requests can be extended if you tell the data subject within that month." }
  };
  var F2 = {
    id: "f2", title: "Is this really Lyra?", who: "aria",
    say: "Before we send anything back, we must be sure this message really comes from Lyra Jansen. How do you check that?",
    opts: [
      { k: "A", t: "Ask a check question about her application and, to be safe, also ask for a copy of her ID.", r: "half", uitleg: "The check question is good, but with the copy of her ID you ask for more data than needed. Check with what you already have.", reactie: "Now we have a copy of her ID. We'll have to secure that as well." },
      { k: "B", t: "Check whether the message comes from the address she applied with, or ask a check question about her application.", r: "goed", uitleg: "That way you check her identity with data you already have.", reactie: "The address matches her application. It really is Lyra." },
      { k: "C", t: "No extra check. The message is in her name and comes from Earth, so it will be fine.", r: "fout", uitleg: "A name does not tell you who sent the message. That is how data can end up with the Black Nebula.", reactie: "My sensors see that the Black Nebula often sends requests like this. Are you sure?" }
    ]
  };

  /* Fase 3: de stationsscan. Zeven modules op de plattegrond. flag = doorwerking uit eerdere levels; zonder flag is de module leeg.
     Elke regel van een vondst gaat over Lyra ("l") of over iemand anders ("a"). want = de juiste goot: pakket, meld of weg.
     x en y = plek van de module op de plattegrond (400 bij 410), side = aan welke kant van de gang.
     De modules zijn zo breed dat elke naam heel past, zonder afbreken midden in een woord. */
  var MODS = [
    { id: "aanmeld", name: "Application system", always: true, x: 4, y: 48, side: "l", doc: "Application of Lyra Jansen", want: "pakket",
      lines: [["Lyra Jansen, from Earth", "l"], ["Applied as a colonist for Nova Terra, not selected", "l"], ["Consent to keep her file for one year", "l"]],
      why: "Her application is part of the access request. The file is there rightly, because she gave consent to keep it for one year.",
      tip: "Is there anything here that should not have been? Look at the consent." },
    { id: "selectie", name: "Selection room", always: true, x: 220, y: 94, side: "r", doc: "Selection list of Nova Terra", want: "pakket",
      lines: [["Lyra Jansen: rating 6, not selected", "l"], ["Kai Morrow: rating 8, selected", "a"], ["Ilse Varga: rating 7, reserve list", "a"], ["Tomas Quill: rating 5, not selected", "a"]],
      why: "Her own rating is part of the access request. The ratings of other candidates are other people's data. You black those out first.",
      tip: "Read every line. Who is it about?" },
    { id: "databank", name: "Shared database", flag: "kopie", x: 4, y: 140, side: "l", doc: "Extra copy of her file", want: "meld",
      lines: [["Full copy of Lyra Jansen's file", "l"], ["Open to everyone on board", "l"]],
      why: "This copy should not have been there. It still goes in the package, and you report it.",
      tip: "Should this copy have been here? What do you do with something that should not have been there?",
      empty: "Nothing about Lyra. In level 2 you did not keep any applications in the shared database." },
    { id: "verzonden", name: "Message archive", flag: "vega", x: 220, y: 186, side: "r", doc: "Sent message to Captain Vega", want: "meld",
      lines: [["To Captain Vega of Nova Terra", "l"], ["Attachment: file of Lyra Jansen", "l"], ["With her age and planet of origin added", "l"]],
      why: "Nova Terra should never have received this. It goes in the package, because she may know who we shared her data with. And you report it.",
      tip: "Lyra may know who her data was shared with. Was this allowed to be shared?",
      empty: "Nothing about Lyra. In level 2 you only sent the files of selected candidates." },
    { id: "chat", name: "Crew chat", always: true, x: 4, y: 232, side: "l", doc: "Message in the crew chat", want: "pakket",
      lines: [["Bram about her application: “The one from Earth? Too well-behaved for Nova Terra.”", "l"]],
      why: "A remark in a chat is personal data about her too. It is part of the access request, even if that is awkward.",
      tip: "Is a remark about someone in a chat also data about that person?" },
    { id: "holonet", name: "Holonet storage", flag: "holonet", x: 220, y: 278, side: "r", doc: "Recordings of her holonet profile", want: "meld",
      lines: [["Images from Lyra Jansen's private profile", "l"], ["Saved during the selection", "l"]],
      why: "Private information that had nothing to do with the selection. It goes in the package, and you report it.",
      tip: "Did this information have anything to do with the selection?",
      empty: "Nothing about Lyra. In level 2 you did not save any holonet recordings." },
    { id: "register", name: "Passenger register", always: true, x: 4, y: 324, side: "l", doc: "Application of Lyra Janssens", want: "weg",
      lines: [["Lyra Janssens, from Mars", "a"], ["Applied for the mining crew on Nova Terra", "a"]],
      why: "The scanner searched on her name, but this is someone else, with a different surname and a different planet. Someone else's data does not belong in her package.",
      tip: "Read the name and the planet carefully. Is this the same person?" }
  ];
  var CHUTES = [
    { id: "pakket", label: "In the package", short: "In the package", ic: "file" },
    { id: "meld", label: "In the package and report", short: "Reported", ic: "warn" },
    { id: "weg", label: "Leave out", short: "Left out", ic: "x" }
  ];
  var F3_SECONDS = 300;
  var MAP_W = 400, MAP_H = 410, MOD_W = 176, MOD_H = 72, SPINE_X = 200;

  var BLOCKS = [
    { t: "What data we hold about her", in: true },
    { t: "What we use that data for", in: true },
    { t: "Who we have shared her data with", in: true },
    { t: "How long we keep her data", in: true },
    { t: "Where the data comes from", in: true },
    { t: "What rights she has, such as correction, erasure and a complaint to the supervisory authority", in: true },
    { t: "Ratings of other candidates", in: false, why: "That is other people's data." },
    { t: "The names of crew members who viewed her file", in: false, why: "That is data about crew members, not about her." },
    { t: "An invoice for the costs", in: false, why: "An access request costs her nothing." },
    { t: "A request to withdraw her application", in: false, why: "She did not ask for that. The answer is about her request." }
  ];

  var JORAN = {
    id: "joran", title: "Another message: Joran's complaint", who: "joran",
    intro: "Knock-on effect from level 3. You told Captain Vega that Joran was burnt out.",
    say: "Captain Vega knew I was burnt out. I had only told you that. I want something done about it.",
    opts: [
      { k: "A", t: "Apologise yourself and agree with Captain Vega that she will not bring up his health again.", r: "half", uitleg: "Apologising is good, but this is a complaint about sharing medical information. You pass it on to the reporting desk, because the reporting desk also assesses whether it is a data breach.", reactie: "Good that you say sorry. But who checks that it is really dealt with properly?" },
      { k: "B", t: "Apologise and pass his complaint on to the reporting desk with the date of receipt.", r: "goed", uitleg: "Both requests go correctly to the reporting desk. The reporting desk also assesses whether this is a data breach.", reactie: "Thank you. Then I know someone is really looking at it." },
      { k: "C", t: "Ask Joran to withdraw his complaint. Vega meant well and only wanted to take his roster into account.", r: "fout", uitleg: "You do not put anyone under pressure to withdraw a complaint. The reporting desk must assess it.", reactie: "Meant well? Everyone knows now." }
    ]
  };

  var CRYSTALS = [
    { name: "Traceable = personal data", cat: "recognise", lvl: 1 },
    { name: "Own access", cat: "protect", lvl: 1 },
    { name: "Report when in doubt", cat: "report", lvl: 1 },
    { name: "Retention period", cat: "retain", lvl: 2 },
    { name: "Right to information", cat: "rights", lvl: 2 },
    { name: "Data minimisation", cat: "share", lvl: 2 },
    { name: "Received by mistake", cat: "report", lvl: 3 },
    { name: "Need to know", cat: "share", lvl: 3 },
    { name: "Received securely", cat: "protect", lvl: 4 },
    { name: "Approved AI", cat: "protect", lvl: 4 },
    { name: "Record the facts", cat: "report", lvl: 5 },
    { name: "Deadline for a subject access request", cat: "rights", lvl: 6 }
  ];
  var MISSING = ["Traceable = personal data", "Retention period", "Right to information"];
  function catOf(n) { var c = CRYSTALS.filter(function (x) { return x.name === n; })[0]; return c ? c.cat : null; }

  /* Eindbaas: zes snelle situaties, één per thema. Een passend kristal werkt als joker. */
  var BOSS_SECONDS = 20;
  /* a = het goede antwoord, h = het half goede. why legt het goede uit, hw wat het half goede mist. */
  var BOSS = [
    { cat: "recognise", t: "The Black Nebula offers an ‘anonymous’ file: crew numbers with sick days, without names. Is this personal data?",
      o: ["No, without names or addresses you cannot point to anyone, so it is anonymous.", "Yes, via the administration you trace a crew number back to one person.", "Yes, because sick days are about health, and that is always personal."], a: 1, h: 2,
      why: "A crew number can be traced via the administration. So even without names this is personal data.",
      hw: "Yes, right, but not because of the sick days. The crew number makes it traceable, because via the administration you link it to one person." },
    { cat: "retain", t: "In an old folder you find applications from candidates who were rejected six months ago. Nobody gave consent to keep them.",
      o: ["Erase them yourself straight away. They should have been gone within four weeks of the selection.", "Remove the names and keep the rest, then it is no longer personal data.", "Report it and have them erased. They should have been gone within four weeks of the selection."], a: 2, h: 0,
      why: "Without consent you erase within four weeks of the selection. Whatever is still there, you report.",
      hw: "Erasing is right, but you also report it. The reporting desk needs to know that data was kept too long." },
    { cat: "protect", t: "A message from ‘Station engineering’: give your access code urgently and we will repair the main airlock.",
      o: ["Do not give it, check via another route and report it to ARIA.", "Give it, but change your code straight after so it is quickly worthless.", "Do not give it and delete the message, so nobody can fall for it."], a: 0, h: 2,
      why: "Urgency and a request for your code are signs of an attack. You check via another route and report it.",
      hw: "Not giving it is right, but you also report it. Once it is deleted nobody knows there was an attack." },
    { cat: "share", t: "Captain Vega asks for the absence figures of her crew, with the diagnoses included, ‘so I can plan’.",
      o: ["Share only the expected duration and judge for yourself what someone can still do.", "Send the diagnoses without names, then they can no longer be traced to anyone.", "Share only the expected duration. The ship's doctor advises on what someone can still do."], a: 2, h: 0,
      why: "For planning, the expected duration is enough. Diagnoses are only for the ship's doctor, even without names.",
      hw: "Sharing the expected duration is right. But you do not judge for yourself what someone can still do. The ship's doctor advises on that." },
    { cat: "report", t: "You accidentally sent a file to the wrong colleague on the station. They erased it straight away.",
      o: ["Report it to your manager, who decides whether it goes to the reporting desk.", "Report it to ARIA anyway. The reporting desk assesses whether it is a data breach.", "Do nothing. It was erased straight away, so there is no damage."], a: 1, h: 0,
      why: "Even if the damage seems limited, you report it. The assessment is up to the reporting desk.",
      hw: "Reporting is right, but the assessment is up to the reporting desk, not your manager. Report it there directly." },
    { cat: "rights", t: "A former crew member asks for access. Your colleague says: ‘We have three months, no rush.’",
      o: ["One month after receipt. For a complex request you may extend, and you do not have to say so in advance.", "Within 72 hours after receipt. That is the same deadline as for reporting a data breach.", "One month after receipt. You may only extend for a complex request, if you say so within that month."], a: 2, h: 0,
      why: "The deadline is one month after receipt. You can only extend for a complex request, and you say so within that month. 72 hours applies to reporting a data breach.",
      hw: "The month is right, but if you want to extend, you say so within that month." }
  ];

  /* Hoofdsluis: de vijftien kernregels als gatentekst. b = juiste woord, x = afleiders. */
  var GAPS = [
    { lvl: "Level 1: Arrival at the station", rules: [
      { pre: "Data is personal data if you can link it, directly or indirectly, to", post: ".", b: "one person", x: ["an organisation", "a department"] },
      { pre: "Always lock your", post: "and leave nothing lying around on paper.", b: "screen", x: ["desk drawer", "office door"] },
      { pre: "Not sure whether something is wrong?", post: "Better ten reports too many than one too few.", b: "Report it.", x: ["Wait and see.", "Solve it yourself."] } ] },
    { lvl: "Level 2: The passenger module", rules: [
      { pre: "Only use data for the", post: "you received it for.", b: "purpose", x: ["system", "team"] },
      { pre: "Keep nothing longer than", post: ", and certainly not without consent.", b: "necessary", x: ["a year", "handy"] },
      { pre: "Only share what the recipient really", post: ".", b: "needs", x: ["asks for", "finds interesting"] } ] },
    { lvl: "Level 3: The medical bay", rules: [
      { pre: "Never ask about the", post: "or cause of illness, not even indirectly.", b: "diagnosis", x: ["expected duration", "availability"] },
      { pre: "What someone tells you", post: ", you do not pass on.", b: "in confidence", x: ["in a meeting", "by email"] },
      { pre: "Sensitive data only for those who need it, and never in", post: ".", b: "Teams or email", x: ["a secure system", "the personnel file"] } ] },
    { lvl: "Level 4: The cargo dock", rules: [
      { pre: "Only receive and share personal data via the", post: "route, never as a loose attachment.", b: "secure", x: ["fastest", "usual"] },
      { pre: "Only use data for the purpose you received it for, and only in", post: "systems.", b: "approved", x: ["free", "fast"] },
      { pre: "Unusual sender, urgency or secrecy? Stop and check via", post: ".", b: "another route", x: ["a reply to the message", "the link in the message"] } ] },
    { lvl: "Level 5: Alarm in module Kepler", rules: [
      { pre: "You report a data breach", post: ", even at the end of your shift.", b: "straight away", x: ["within 72 hours", "after consulting your team"] },
      { pre: "First limit the damage and record the", post: ", only then judge.", b: "facts", x: ["blame", "names"] },
      { pre: "Be honest with clients and leave the assessment to", post: ".", b: "the reporting desk", x: ["the client", "yourself"] } ] }
  ];
  /* Elke groep van drie regels is één grendel van de hoofdsluis. */
  var BOLTS = ["Arrival", "Passengers", "Medical bay", "Cargo dock", "Kepler"];
  var RULES = [];
  GAPS.forEach(function (l, g) { l.rules.forEach(function (r) { RULES.push({ g: g, r: r }); }); });
  function ruleText(r) { return (r.pre + " " + r.b + (/^[.,]/.test(r.post) ? "" : " ") + r.post).replace(/\s+/g, " "); }
  var CHEAT = GAPS.map(function (l) { return { lvl: l.lvl, rules: l.rules.map(ruleText) }; });

  /* Antwoorden staan per poging in een andere volgorde. De letter volgt de plek op het scherm, niet het antwoord. */
  function ordered(id, opts) {
    S.ord = S.ord || {};
    if (!S.ord[id]) { var a = opts.map(function (_, i) { return i; }); for (var k = a.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)), t = a[k]; a[k] = a[j]; a[j] = t; } S.ord[id] = a; }
    return S.ord[id].map(function (i) { return opts[i]; });
  }
  var POINTS = { goed: 10, half: 5, fout: 0 }, SHIELD_HIT = { goed: 0, half: 5, fout: 10 };

  /* ---------- State ---------- */
  var S, timer = null;
  function fresh(flags) {
    flags = flags || { kopie: false, vega: false, holonet: false, joran: false, missing: false };
    var inv = CRYSTALS.filter(function (c) { return c.lvl < 6 && !(flags.missing && MISSING.indexOf(c.name) !== -1); }).map(function (c) { return c.name; });
    return { screen: "brief", flags: flags, shield: 100, score: 0, hints: 3, inv: inv, picks: {},
      f3: { scanned: {}, dec: {}, red: {}, cur: null, phase: "", pos: "dock", left: F3_SECONDS, done: false, timeout: false, reported: 0, hinted: {} },
      f4: { assign: {}, done: false, result: null, hinted: {} },
      boss: { started: false, i: 0, left: BOSS_SECONDS, answered: {}, joker: {}, done: false },
      lock: { fill: {}, opts: GAPS.reduce(function (acc, l) { l.rules.forEach(function (r) { var o = [r.b].concat(r.x); for (var k = o.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var t = o[k]; o[k] = o[j]; o[j] = t; } acc.push(o); }); return acc; }, []),
        g: 0, bolts: BOLTS.map(function () { return { attempts: 0, firstGood: null, open: false }; }), wrong: {}, right: {}, solved: false },
      endView: "uitslag" };
  }
  S = fresh();
  var stage = document.getElementById("stage");

  function hasJoran() { return S.flags.joran; }
  function maxScore() { return 10 * 4 + (hasJoran() ? 10 : 0) + 10 + 10; }
  function hit(n) { S.shield = Math.max(0, S.shield - n); }
  function has(n) { return S.inv.indexOf(n) !== -1; }
  function give(n) { if (!has(n)) S.inv.push(n); }

  var ORDER = ["brief", "f1", "f2", "f3", "f4", "boss", "lock", "end", "earth"];
  var LABELS = ["Briefing", "Phase 1", "Phase 2", "Phase 3", "Phase 4", "Final boss", "Main airlock", "Wrap-up", "Back on Earth"];
  function hud() {
    document.getElementById("shieldText").textContent = S.shield + "%";
    var f = document.getElementById("shieldFill");
    f.style.width = S.shield + "%";
    f.className = "vcsw-progress-fill" + (S.shield < 50 ? " error" : S.shield < 80 ? " warning" : "");
    document.getElementById("scoreText").textContent = S.score;
    document.getElementById("hintText").textContent = S.hints;
    document.getElementById("crystalText").textContent = S.inv.length;
    var cur = ORDER.indexOf(S.screen === "joran" ? "f4" : S.screen);
    document.getElementById("steps").innerHTML = LABELS.map(function (l, i) {
      var cls = i < cur ? "done" : i === cur ? "now" : "";
      return '<li class="' + cls + '"' + (i === cur ? ' aria-current="step"' : "") + ">" + (i < cur ? icon("check") : "") + l + "</li>";
    }).join("");
  }
  var shown = null;
  function show(html, cls) {
    var moved = document.activeElement && document.activeElement !== document.body;
    stage.innerHTML = '<div class="screen' + (cls ? " " + cls : "") + '" tabindex="-1">' + html + "</div>";
    hud();
    var sc = stage.querySelector(".screen");
    if (sc && moved) sc.focus({ preventScroll: true });
    if (shown !== S.screen) { shown = S.screen; window.scrollTo(0, 0); }
  }
  /* Chips boven een titel zeggen waar je bent. kind: groen, blauw, goud of rood. */
  function chip(text, kind, ic) { return '<span class="chip' + (kind ? " " + kind : "") + '">' + (ic ? icon(ic) : "") + text + "</span>"; }
  function chips(list) { return '<p class="chips">' + [].concat(list).map(function (c) { return typeof c === "string" ? chip(c) : chip(c[0], c[1], c[2]); }).join("") + "</p>"; }
  function head(over, title) { return '<div class="kop">' + chips(over) + "<h2>" + esc(title) + "</h2></div>"; }
  function copyText(text, btn, done) {
    function fallback() {
      var ta = document.createElement("textarea"), ok = false;
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { ok = document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta); if (btn) btn.focus({ preventScroll: true });
      done(ok);
    }
    try { navigator.clipboard.writeText(text).then(function () { done(true); }, fallback); } catch (e) { fallback(); }
  }
  function fmt(n) { return Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0"); }
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }

  /* ---------- Briefing ---------- */
  function renderBrief() {
    var f = S.flags;
    function cb(id, txt) { return '<label><input type="checkbox" data-flag="' + id + '"' + (f[id] ? " checked" : "") + "> " + txt + "</label>"; }
    show(
      '<div class="kop title-screen"><div class="alleen-los">' + chips(["Final mission", "Briefing"]) + "</div><h1>A message from Earth</h1></div>" +
      '<p class="lead">Everything comes together. You handle a subject access request, and for that you need knowledge and data crystals from all the previous levels.</p>' +
      speech("aria", "A message comes in from Earth. Last year Lyra Jansen applied as a colonist for Nova Terra, but was not selected. Now she wants to know what data we hold about her. She has a right to that. This is your last mission. Use your data crystals.") +
      '<p class="muted">Lyra Jansen is a fictitious candidate. Her file was also in the cryo archive of level 2.</p>' +
      '<dl class="vcsw-dl" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">' +
      "<div><dt>Four phases</dt><dd>The request, the check, the search through the station and the answer.</dd></div>" +
      "<div><dt>Final boss and main airlock</dt><dd>Fight off six quick attacks from the Black Nebula, with your crystals as jokers. Then open the airlock with the fifteen core rules.</dd></div>" +
      "<div><dt>Passed</dt><dd>At 70 percent or more you are appointed Admiral of the Data Watch.</dd></div></dl>" +
      '<div class="setup"><p class="muted">Only for this prototype. In the real game, the game remembers your choices and crystals from earlier levels.</p>' +
      "<fieldset><legend>Knock-on effects from earlier levels</legend>" +
      cb("kopie", "Level 2, situation 1: I put all applications in the shared database") +
      cb("vega", "Level 2, situation 4: I sent Captain Vega all applications, including age and origin") +
      cb("holonet", "Level 2, situation 3: I kept recordings of the holonet profile") +
      cb("joran", "Level 3, situation 2: I told Captain Vega that Joran was burnt out") +
      "</fieldset><fieldset><legend>Data crystals</legend>" +
      cb("missing", "I am missing some crystals from earlier levels, so fewer jokers") +
      "</fieldset></div>" +
      '<div class="actions"><button class="vcsw-button lg" id="go">Open the message' + icon("next") + "</button></div>"
    );
    stage.querySelectorAll("[data-flag]").forEach(function (c) {
      c.onchange = function () { var fl = S.flags; fl[c.getAttribute("data-flag")] = c.checked; S = fresh(fl); hud(); };
    });
    document.getElementById("go").onclick = function () { S.screen = "f1"; render(); };
  }

  /* ---------- Keuzesituaties ---------- */
  /* Twee zinnen van dezelfde spreker in één ballon. De laatste .speech-text is de uitleg, die leest orion-bridge.js als 'why'. */
  function speech2(who, first, second) {
    var w = WHO[who];
    return '<div class="speech"><span class="vcsw-avatar ' + w.cls + '" aria-hidden="true">' + w.av + '</span><div><div class="speech-who">' + w.name + ' <span class="speech-role">' + w.role + '</span></div><p class="speech-text speech-reactie">' + esc(first) + '</p><p class="speech-text">' + esc(second) + "</p></div></div>";
  }
  /* Na het antwoord klappen de niet gekozen antwoorden in, zodat het scherm in het paneel past. Een knop klapt ze weer uit. */
  var showOthers = {};
  function renderChoice(s, over, nextScreen) {
    var pick = S.picks[s.id], open = !!showOthers[s.id];
    var html = head(over, s.title);
    if (s.intro) html += '<p class="muted">' + esc(s.intro) + "</p>";
    html += speech(s.who, s.say) + '<div class="options' + (pick && !open ? " is-ingeklapt" : "") + '" role="group" aria-label="Choose your answer" id="opts-' + s.id + '">';
    ordered(s.title, s.opts).forEach(function (o, n) {
      var cls = "option" + (pick ? (pick === o.k ? " picked" : " dim") : "");
      html += '<button class="' + cls + '" data-k="' + o.k + '"' + (pick ? " disabled" : "") + '><span class="key" aria-hidden="true">' + "ABC"[n] + '</span><span><span class="vcsw-sr-only">Option ' + "ABC"[n] + ". </span>" + esc(o.t) +
        (pick === o.k ? '<span class="verdict">' + verdictBadge(o.r) + "</span>" : "") + "</span></button>";
    });
    html += "</div>";
    if (pick) {
      var o = s.opts.filter(function (x) { return x.k === pick; })[0];
      var oordeel = (o.r === "goed" ? "Right. " : o.r === "half" ? "Partly right. " : "Wrong. ") + o.uitleg;
      html += '<div class="feedback">' + (s.who === "aria" ? speech2("aria", o.reactie, oordeel) : speech(s.who, o.reactie) + speech("aria", oordeel));
      if (s.crystal && s.crystal.on === pick) html += '<div class="reward">' + icon("gem") + "<div><strong>Data crystal " + esc(s.crystal.name) + "</strong><br><span>" + esc(s.crystal.desc) + "</span></div></div>";
      else if (s.crystal) html += '<p class="muted">No data crystal ' + esc(s.crystal.name) + ". So you have one joker fewer in the attack of the Black Nebula.</p>";
      html += '</div><div class="actions"><button type="button" class="vcsw-button outline lg andere-knop" id="andere" aria-expanded="' + open + '" aria-controls="opts-' + s.id + '">' +
        (open ? "Hide the other answers" : "Show the other answers") + '</button><button class="vcsw-button lg" id="next">Continue' + icon("next") + "</button></div>";
    }
    show(html);
    var tg = document.getElementById("andere");
    if (tg) tg.onclick = function () { showOthers[s.id] = !showOthers[s.id]; render(); var b = document.getElementById("andere"); if (b) b.focus({ preventScroll: true }); };
    if (!pick) stage.querySelectorAll(".option").forEach(function (b) {
      b.onclick = function () {
        var k = b.getAttribute("data-k"), o = s.opts.filter(function (x) { return x.k === k; })[0];
        S.picks[s.id] = k; S.score += POINTS[o.r]; hit(SHIELD_HIT[o.r]);
        if (s.crystal && s.crystal.on === k) give(s.crystal.name);
        render();
      };
    });
    else document.getElementById("next").onclick = function () { S.screen = nextScreen; if (nextScreen === "f3") startF3(); render(); };
  }

  /* ---------- Fase 3: de zoektocht, een scan door het station ----------
     De speler stuurt een scanner langs zeven modules. Per vondst maakt hij regels over anderen zwart
     en kiest hij een goot: in het pakket, in het pakket en melden, of niet meenemen.
     Elk oordeel staat als .option.picked met een .verdict in beeld, zodat orion-bridge.js het aan de schil meldt. */
  var scanT = null;
  function stopScan() { if (scanT) { clearTimeout(scanT); scanT = null; } }
  function modFound(m) { return !!(m.always || S.flags[m.flag]); }
  function modById(id) { return MODS.filter(function (m) { return m.id === id; })[0]; }
  function foundMods() { return MODS.filter(function (m) { return S.f3.scanned[m.id] && modFound(m); }); }
  function chuteById(id) { return CHUTES.filter(function (c) { return c.id === id; })[0]; }
  function plain(s) { return String(s).replace(/­/g, ""); }
  function stillMotion() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  /* De scanner staat op de gang, ter hoogte van de deur van de module. Waarden in procenten van de plattegrond. */
  function dronePos(id) {
    var y = !id || id === "dock" ? 22 : modById(id).y + MOD_H / 2;
    return "left:" + (SPINE_X / MAP_W * 100).toFixed(2) + "%;top:" + (y / MAP_H * 100).toFixed(2) + "%";
  }
  /* Het begin van de zoektocht: nog niets gescand en de scanner staat stil. Dan wijst de eerste module de weg. */
  function isStart() { var F = S.f3; return !F.done && !F.phase && !MODS.some(function (m) { return F.scanned[m.id]; }); }
  function allScanned() { return MODS.every(function (m) { return S.f3.scanned[m.id]; }); }
  function allDecided() { return foundMods().every(function (m) { return S.f3.dec[m.id]; }); }

  /* Het oordeel over één vondst. red = de regels die zwart zijn gemaakt. lead = de eerste zin van de uitleg. */
  function grade(m, ch, red) {
    var mine = [], other = [];
    m.lines.forEach(function (l, i) { (l[1] === "l" ? mine : other).push(i); });
    var redMine = mine.filter(function (i) { return red[i]; }).length, openOther = other.filter(function (i) { return !red[i]; }).length;
    if (!mine.length) return ch === "weg" ? { r: "goed", lead: "Right." } : { r: "fout", lead: "Wrong. This is not about her." };
    if (ch === "weg") return { r: "fout", lead: "Wrong. This is about her, so it belongs in the package." };
    if (redMine === mine.length) return { r: "fout", lead: "Wrong. You blacked out everything about her, so she gets to see nothing." };
    if (openOther) return { r: "fout", lead: "Wrong. There is still other people's data on it." };
    if (redMine) return { r: "half", lead: "Partly right. You also blacked out something she is entitled to see." };
    if (ch !== m.want) return m.want === "meld"
      ? { r: "half", lead: "Partly right. The package is right, but you forgot to report it." }
      : { r: "half", lead: "Partly right. The package is right, but nothing went wrong here. There is nothing to report." };
    return { r: "goed", lead: "Right." };
  }
  function startF3() {
    stopTimer();
    timer = setInterval(function () {
      var F = S.f3;
      if (S.screen !== "f3" || F.done) return stopTimer();
      F.left = Math.max(0, F.left - 1);
      var t = document.getElementById("timer");
      if (t) { t.querySelector("span").textContent = fmt(F.left); t.classList.toggle("low", F.left <= 60); }
      if (F.left === 0 && !F.timeout) { F.timeout = true; hit(10); stopTimer(); render(); }
    }, 1000);
  }
  function scanModule(id) {
    var F = S.f3, m = modById(id);
    if (!m || F.done || F.phase === "scan" || F.phase === "kies" || F.scanned[id]) return;
    var from = F.pos, still = stillMotion(), fly = still || from === id ? 0 : 650, dur = still ? 250 : 1300;
    F.cur = id; F.phase = "scan"; F.red = {}; F.s1 = false; F.pos = id; F.fly = fly; F.dur = dur;
    renderF3(from);
    stopScan();
    scanT = setTimeout(function () {
      scanT = null;
      if (S.screen !== "f3" || F.cur !== id || F.phase !== "scan") return;
      F.scanned[id] = true; F.phase = modFound(m) ? "kies" : "leeg";
      renderF3();
      var to = stage.querySelector(F.phase === "kies" ? ".zk-regel" : "#verder, .zk-mod:not([disabled])");
      if (to) to.focus({ preventScroll: true });
    }, fly + dur);
  }
  function decide(ch) {
    var F = S.f3, m = modById(F.cur);
    if (!m || F.phase !== "kies" || !F.s1) return;
    var red = {};
    Object.keys(F.red).forEach(function (k) { if (F.red[k]) red[k] = true; });
    var g = grade(m, ch, red);
    F.dec[m.id] = { ch: ch, red: red, r: g.r, lead: g.lead };
    F.phase = "oordeel"; renderF3();
    var v = document.getElementById("verder"); if (v) v.focus({ preventScroll: true });
  }
  function finishF3() {
    var F = S.f3, found = foundMods(), units = 0;
    if (F.done) return;
    found.forEach(function (m) { var d = F.dec[m.id]; units += d.r === "goed" ? 1 : d.r === "half" ? 0.5 : 0; if (m.want === "meld" && d.ch === "meld") F.reported++; });
    var r = units === found.length ? "goed" : units >= found.length - 1 ? "half" : "fout";
    S.picks.f3 = { r: r, good: found.filter(function (m) { return F.dec[m.id].r === "goed"; }).length, total: found.length };
    S.score += POINTS[r]; hit(SHIELD_HIT[r] + F.reported * 5);
    F.done = true; F.cur = null; F.phase = ""; stopTimer(); stopScan(); render();
    var n = document.getElementById("next"); if (n) n.focus({ preventScroll: true });
  }

  var VERDICT_WORD = { goed: "Right", half: "Partly right", fout: "Wrong" };
  var VERDICT_CLS = { goed: "success", half: "warning", fout: "danger" };
  /* De stand van één module op de plattegrond: [klasse, icoon, tekst]. */
  function modState(m) {
    var F = S.f3, d = F.dec[m.id];
    if (F.cur === m.id && F.phase === "scan") return ["is-scan", "search", "Scanning"];
    if (F.cur === m.id && F.phase === "kies") return ["is-kies", "file", "In the scanner"];
    if (d) return ["is-" + d.r, d.r === "goed" ? "check" : d.r === "half" ? "warn" : "x", chuteById(d.ch).short];
    if (F.scanned[m.id]) return ["is-leeg", "x", "Nothing about Lyra"];
    if (isStart() && m === MODS[0]) return ["is-nog is-start", "next", "Start here"];
    return ["is-nog", "search", "Not scanned"];
  }
  function mapHTML(from) {
    var F = S.f3, locked = F.done || F.phase === "scan" || F.phase === "kies";
    var cur = F.cur && F.phase === "scan" ? modById(F.cur) : null;
    var s = '<div class="zk-kaart" role="group" aria-label="Map of the station" style="--scan:' + (F.dur || 0) + "ms;--fly:" + (F.fly || 0) + 'ms"><svg class="zk-plan" viewBox="0 0 ' + MAP_W + " " + MAP_H + '" preserveAspectRatio="none" aria-hidden="true">' +
      '<rect class="zk-gang" x="' + (SPINE_X - 14) + '" y="22" width="28" height="' + (MAP_H - 30) + '" rx="14"/>' +
      '<path class="zk-gang-lijn" d="M' + SPINE_X + " 44V" + (MAP_H - 20) + '"/>';
    MODS.forEach(function (m) {
      var cy = m.y + MOD_H / 2, x = m.side === "l" ? m.x + MOD_W - 2 : SPINE_X + 12;
      s += '<rect class="zk-deur' + (F.scanned[m.id] ? " is-open" : "") + '" x="' + x + '" y="' + (cy - 9) + '" width="' + (m.side === "l" ? SPINE_X - 12 - x : m.x + 2 - x) + '" height="18" rx="3"/>';
    });
    s += '<circle class="zk-dok" cx="' + SPINE_X + '" cy="22" r="18"/><circle class="zk-dok-kern" cx="' + SPINE_X + '" cy="22" r="7"/></svg>' +
      '<span class="zk-dok-naam" aria-hidden="true">Communications tower</span>';
    MODS.slice().sort(function (a, b) { return a.y - b.y; }).forEach(function (m) {
      var st = modState(m), dis = locked || F.scanned[m.id];
      s += '<button type="button" class="zk-mod ' + st[0] + " kant-" + m.side + '" data-mod="' + m.id + '" style="left:' + (m.x / MAP_W * 100).toFixed(2) + "%;top:" + (m.y / MAP_H * 100).toFixed(2) + "%;width:" + (MOD_W / MAP_W * 100).toFixed(2) + "%;height:" + (MOD_H / MAP_H * 100).toFixed(2) + '%"' + (dis ? " disabled" : "") + ">" +
        '<span class="zk-mod-naam">' + esc(m.name) + '</span><span class="zk-mod-stand">' + icon(st[1]) + st[2] + "</span>" +
        (dis ? "" : '<span class="vcsw-sr-only">. Scan this module.</span>') + "</button>";
    });
    s += '<div class="zk-drone' + (cur ? " is-scan kant-" + cur.side : "") + '" id="drone" style="' + dronePos(from || F.pos) + '" aria-hidden="true"><span class="zk-straal"></span><span class="zk-drone-lijf"></span></div>';
    return s + "</div>";
  }
  /* De vondst in twee stappen. Stap 1: regels zwartmaken, of bevestigen dat er niets zwart hoeft. Stap 2: de bestemming kiezen.
     Stap 2 gaat pas open als stap 1 is bevestigd, zodat de volgorde zichtbaar is. Dat er niets zwart hoeft, verraadt het spel niet: de speler bevestigt het zelf. */
  function docHTML(m) {
    var F = S.f3, red = F.red, klaar = !!F.s1, nRed = Object.keys(red).filter(function (k) { return red[k]; }).length;
    var hint = !F.hinted[m.id] && S.hints > 0 ? '<button type="button" class="vcsw-button outline zk-hint" id="hint">' + icon("bulb") + "Hint</button>" : "";
    var h = '<div class="zk-doc"><div class="zk-doc-kop"><p class="zk-doc-bron">' + icon("search") + "Found in " + esc(plain(m.name)) + "</p><h3>" + esc(m.doc) + "</h3></div>" +
      (F.hinted[m.id] ? '<p class="zk-tip">' + icon("bulb") + "<span>" + esc(m.tip) + "</span></p>" : "") +
      '<div class="zk-stap' + (klaar ? " is-klaar" : " is-nu") + '" role="group" aria-labelledby="stap1"><p class="zk-stap-kop" id="stap1"><span class="zk-stap-nr">Step 1</span><span class="zk-stap-titel">Black out other people\'s data</span>' +
      (klaar ? '<span class="zk-stap-stand">' + icon("check") + (nRed ? (nRed === 1 ? "One line blacked out" : nRed + " lines blacked out") : "Nothing blacked out") + "</span>" : "") + "</p>" +
      (klaar ? "" : '<p class="zk-doc-hulp">Tap a line to black it out.</p>') +
      '<div class="zk-regels" role="group" aria-label="Lines of the find">';
    m.lines.forEach(function (l, i) {
      var on = !!red[i];
      h += '<button type="button" class="zk-regel' + (on ? " is-zwart" : "") + '" data-l="' + i + '" aria-pressed="' + on + '"' + (klaar ? " disabled" : "") + '><span class="zk-regel-tekst">' + esc(l[0]) + "</span>" +
        (on ? '<span class="zk-regel-balk">Blacked out</span>' : "") + '<span class="vcsw-sr-only">' + (on ? ". Blacked out" + (klaar ? "." : ", tap to restore.") : klaar ? "." : ". Tap to black out.") + "</span></button>";
    });
    h += "</div>" + (klaar
      ? '<div class="zk-stap-actie">' + hint + '<button type="button" class="vcsw-button outline zk-terug" id="stap1terug">' + icon("back") + "Change blackout</button></div>"
      : '<div class="zk-stap-actie">' + hint + '<button type="button" class="vcsw-button zk-verder1" id="stap1klaar">' + (nRed ? "Done blacking out" : "Nothing to black out") + icon("next") + "</button></div>");
    return h + "</div></div>";
  }
  /* Na het oordeel: alleen de regels die anders hadden gemoeten. */
  function marksHTML(m, d) {
    if (d.ch === "weg" || !m.lines.some(function (l) { return l[1] === "l"; })) return "";
    var items = [];
    m.lines.forEach(function (l, i) {
      if (l[1] === "a" && !d.red[i]) items.push('<li class="is-mis">' + icon("x") + "<span><strong>Not blacked out</strong> " + esc(l[0]) + "</span></li>");
      if (l[1] === "l" && d.red[i]) items.push('<li class="is-teveel">' + icon("warn") + "<span><strong>Blacked out, but she may see this</strong> " + esc(l[0]) + "</span></li>");
    });
    return items.length ? '<ul class="zk-marks">' + items.join("") + "</ul>" : "";
  }
  function bayHTML() {
    var F = S.f3, m = F.cur ? modById(F.cur) : null, h = "", nRed;
    if (F.phase === "scan") {
      h = '<div class="zk-scan"><p class="zk-scan-kop">' + icon("search") + "Scanner at " + esc(plain(m.name)) + '</p><div class="zk-scan-balk" style="--scan:' + F.dur + "ms;--fly:" + F.fly + 'ms"><span></span></div><p class="zk-scan-tekst">The scanner searches on the name Lyra Jansen.</p></div>';
    } else if (F.phase === "kies") {
      var open2 = !!F.s1;
      h = docHTML(m) + '<div class="zk-stap zk-stap2' + (open2 ? " is-nu" : " is-wacht") + '" role="group" aria-labelledby="gootVraag"><p class="zk-stap-kop" id="gootVraag"><span class="zk-stap-nr">Step 2</span><span class="zk-stap-titel">Where does this find go?</span>' +
        '</p><div class="zk-goten">' +
        CHUTES.map(function (c) { return '<button type="button" class="zk-goot goot-' + c.id + '" data-ch="' + c.id + '"' + (open2 ? "" : " disabled") + ">" + icon(c.ic) + "<span>" + c.label + "</span></button>"; }).join("") + "</div></div>";
    } else if (F.phase === "oordeel") {
      var d = F.dec[m.id], c = chuteById(d.ch);
      nRed = Object.keys(d.red).length;
      h = '<div class="options zk-oordeel"><button type="button" class="option picked" disabled><span class="tekst">' + esc(plain(m.name)) + ", " + esc(m.doc) + ". Your choice: " + c.label.toLowerCase() +
        (nRed ? ", " + (nRed === 1 ? "one line" : nRed + " lines") + " blacked out" : "") + '.</span><span class="verdict"><span class="vcsw-badge ' + VERDICT_CLS[d.r] + '">' + icon(d.r === "goed" ? "check" : d.r === "half" ? "warn" : "x") + VERDICT_WORD[d.r] + "</span></span></button></div>" +
        '<div class="feedback">' + speech("aria", d.lead + " " + m.why) + marksHTML(m, d) + "</div>" +
        '<div class="actions"><button class="vcsw-button lg" id="verder">' + (allScanned() ? icon("check") + "Finish package" : "Keep scanning" + icon("next")) + "</button></div>";
    } else if (F.phase === "leeg") {
      h = '<div class="zk-leeg"><p class="zk-leeg-kop">' + icon("check") + "Nothing about Lyra in " + esc(plain(m.name)) + "</p><p>" + esc(m.empty) + "</p></div>" +
        (allScanned() ? '<div class="actions"><button class="vcsw-button lg" id="verder">' + icon("check") + "Finish package</button></div>" : '<p class="zk-hulp">Choose the next module on the map.</p>');
    } else {
      h = (isStart() ? '<p class="zk-begin">' + icon("search") + "<span><strong>Choose a module to scan.</strong> Start at " + esc(MODS[0].name) + ", top left on the map.</span></p>" : "") +
        speech("aria", "Lyra wants to know what data we hold about her. Send the scanner past the modules. Decide for each find what should happen with it. Whatever should not have been there, you take along and report. That costs shield, but keeping quiet costs more.") +
        '<ul class="zk-legenda">' + CHUTES.map(function (c) {
          return "<li>" + icon(c.ic) + "<span><strong>" + c.label + "</strong> " + (c.id === "pakket" ? "It is about her and is rightly there." : c.id === "meld" ? "It is about her, but should not have been there." : "It is not about her.") + "</span></li>";
        }).join("") + "<li>" + icon("lock") + "<span><strong>Black out</strong> Other people's data on a find about her.</span></li></ul>" +
        (isStart() ? "" : '<p class="zk-hulp">' + icon("search") + "Choose the next module on the map.</p>");
    }
    return h;
  }
  function doneHTML() {
    var F = S.f3, p = S.picks.f3, found = foundMods();
    return '<div class="badges">' + verdictBadge(p.r) + '<span class="vcsw-badge neutral">' + p.good + " of " + p.total + " right</span>" + (F.reported ? '<span class="vcsw-badge warning">' + F.reported + " reported, −" + F.reported * 5 + "% shield</span>" : "") + "</div>" +
      (found.some(function (m) { return F.dec[m.id].r !== "goed"; }) ? '<ul class="zk-lijst">' + found.filter(function (m) { return F.dec[m.id].r !== "goed"; }).map(function (m) {
        var d = F.dec[m.id];
        return '<li class="is-' + d.r + '">' + icon(d.r === "half" ? "warn" : "x") + '<span class="zl-naam">' + esc(plain(m.name)) + '</span><span class="zl-keuze">' + esc(d.lead) + "</span></li>";
      }).join("") + "</ul>" : "") +
      speech("aria", p.r === "goed" ? (F.reported ? "A complete package. Whatever should not have been there is in it and has been reported. That cost shield, but it is honest." : "A complete package. And there was nothing that did not belong, thanks to your choices in level 2.")
        : "Look at the modules with a red or yellow border. Everything about Lyra belongs in the package, even what is awkward. You black out other people's data, and you report whatever should not have been there.") +
      '<div class="actions"><button class="vcsw-button lg" id="next">To the answer' + icon("next") + "</button></div>";
  }
  function renderF3(from) {
    var F = S.f3, done = F.done, inPak = 0, meld = 0, weg = 0;
    foundMods().forEach(function (m) { var d = F.dec[m.id]; if (!d) return; if (d.ch === "weg") weg++; else { inPak++; if (d.ch === "meld") meld++; } });
    var scanned = MODS.filter(function (m) { return F.scanned[m.id]; }).length;
    var html = '<div class="zk"><div class="zk-kop">' + head(["Phase 3", ["Station scan", "blauw", "search"]], "The search") +
      '<div class="timer' + (F.left <= 60 && !done ? " low" : "") + '" id="timer" role="timer" aria-label="Time remaining">' + icon("clock") + "<span>" + fmt(F.left) + "</span></div></div>" +
      '<div class="zk-grid">' + mapHTML(from) + '<div class="zk-bak" aria-live="polite">' + (done ? doneHTML() : bayHTML()) + "</div></div>" +
      '<div class="zk-voet"><span>' + icon("file") + "Access package <strong>" + inPak + "</strong></span><span>" + icon("warn") + "Reported <strong>" + meld + "</strong></span><span>" + icon("x") + "Left out <strong>" + weg + "</strong></span>" +
      '<span class="zk-voet-rechts">' + scanned + " of " + MODS.length + " modules scanned</span>" +
      (F.timeout && !done ? '<span class="zk-telaat" role="status">' + icon("clock") + "Time is up. Your shield loses 10 percent. Just finish the search.</span>" : "") + "</div></div>";
    show(html, "is-smal");
    /* De scanner vliegt van de vorige module naar de nieuwe. */
    var dr = document.getElementById("drone");
    if (dr && from && from !== F.pos && F.fly) requestAnimationFrame(function () { requestAnimationFrame(function () { dr.style.cssText = dronePos(F.pos); }); });
    stage.querySelectorAll("[data-mod]").forEach(function (b) { b.onclick = function () { scanModule(b.getAttribute("data-mod")); }; });
    stage.querySelectorAll("[data-l]").forEach(function (b) {
      b.onclick = function () {
        var i = b.getAttribute("data-l"); F.red[i] = !F.red[i]; renderF3();
        var again = stage.querySelector('[data-l="' + i + '"]'); if (again) again.focus({ preventScroll: true });
      };
    });
    stage.querySelectorAll("[data-ch]").forEach(function (b) { b.onclick = function () { decide(b.getAttribute("data-ch")); }; });
    var s1 = document.getElementById("stap1klaar");
    if (s1) s1.onclick = function () { F.s1 = true; renderF3(); var g = stage.querySelector(".zk-goot:not([disabled])"); if (g) g.focus({ preventScroll: true }); };
    var s1t = document.getElementById("stap1terug");
    if (s1t) s1t.onclick = function () { F.s1 = false; renderF3(); var r = stage.querySelector(".zk-regel"); if (r) r.focus({ preventScroll: true }); };
    var h = document.getElementById("hint");
    if (h) h.onclick = function () { if (S.hints > 0 && F.cur) { F.hinted[F.cur] = true; S.hints--; renderF3(); var t = stage.querySelector(".zk-tip"); if (t) t.setAttribute("tabindex", "-1"), t.focus({ preventScroll: true }); } };
    var v = document.getElementById("verder");
    if (v) v.onclick = function () {
      if (allScanned() && allDecided()) return finishF3();
      F.cur = null; F.phase = ""; renderF3();
      var next = stage.querySelector(".zk-mod:not([disabled])"); if (next) next.focus({ preventScroll: true });
    };
    var n = document.getElementById("next");
    if (n) n.onclick = function () { S.screen = "f4"; render(); };
  }

  /* ---------- Fase 4: het antwoord ---------- */
  function renderF4() {
    var F = S.f4, done = F.done;
    var html = head("Phase 4", "The answer") +
      speech("aria", "Put together the answer to Lyra from ten building blocks. Six belong in it, four do not.") + '<div class="logrows">';
    BLOCKS.forEach(function (b, i) {
      var a = F.assign[i], wrong = done && a !== b.in;
      html += '<div class="logrow' + (wrong ? " wrong" : "") + '"><span class="what">' + esc(b.t) + "</span>" +
        '<div class="vcsw-segmented" role="group" aria-label="In the answer: ' + esc(b.t) + '">' +
        '<button type="button" data-b="' + i + '" data-v="1" aria-pressed="' + (a === true) + '"' + (done ? " disabled" : "") + ">In</button>" +
        '<button type="button" data-b="' + i + '" data-v="0" aria-pressed="' + (a === false) + '"' + (done ? " disabled" : "") + ">Out</button></div>";
      if ((done || F.hinted[i])) html += '<p class="note">' + (done ? (wrong ? '<strong style="color:var(--vcsw-down)">Not right. This does ' + (b.in ? "er wel" : "not belong") + " in it.</strong> " : '<strong style="color:var(--vcsw-up)">Right.</strong> ') : icon("bulb") + " This does " + (b.in ? "er wel" : "not belong") + " in it. ") + esc(b.why || "") + "</p>";
      html += "</div>";
    });
    html += "</div>";
    var filled = Object.keys(F.assign).length === BLOCKS.length;
    if (!done) {
      html += '<div class="actions">' + (S.hints > 0 ? '<button class="vcsw-button outline lg" id="hint">' + icon("bulb") + "Use a hint</button>" : "") +
        '<button class="vcsw-button lg" id="done"' + (filled ? "" : " disabled") + ">" + icon("mail") + "To the reporting desk for checking</button></div>";
    } else {
      var p = S.picks.f4;
      html += '<div class="feedback"><div style="display:flex;gap:6px;flex-wrap:wrap">' + verdictBadge(p.r) + '<span class="vcsw-badge neutral">' + p.good + " of 10 right</span></div>" +
        speech("aria", p.r === "goed" ? "A complete answer. The reporting desk has checked it and it goes to Earth via the secure channel." : "The reporting desk sends it back. Look at the red building blocks. After correction it goes to Earth via the secure channel.");
      if (S.flags.vega) html += '<p class="muted">Because you sent her file to Captain Vega in level 2, Nova Terra is now also listed among those we shared her data with.</p>';
      html += '</div><div class="actions"><button class="vcsw-button lg" id="next">' + (hasJoran() ? "Another message comes in" : "To the final boss") + icon("next") + "</button></div>";
    }
    show(html);
    stage.querySelectorAll("[data-b]").forEach(function (b) {
      b.onclick = function () {
        var i = b.getAttribute("data-b"); F.assign[i] = b.getAttribute("data-v") === "1"; render();
        var again = stage.querySelector('[data-b="' + i + '"][data-v="' + (F.assign[i] ? "1" : "0") + '"]'); if (again) again.focus();
      };
    });
    var h = document.getElementById("hint");
    if (h) h.onclick = function () {
      var i = BLOCKS.map(function (_, k) { return k; }).filter(function (k) { return !F.hinted[k] && F.assign[k] !== BLOCKS[k].in; })[0];
      if (i === undefined) i = BLOCKS.map(function (_, k) { return k; }).filter(function (k) { return !F.hinted[k]; })[0];
      if (i !== undefined) { F.hinted[i] = true; S.hints--; render(); }
    };
    var d = document.getElementById("done");
    if (d) d.onclick = function () {
      var good = BLOCKS.filter(function (b, i) { return F.assign[i] === b.in; }).length;
      var r = good === 10 ? "goed" : good === 9 ? "half" : "fout";
      S.picks.f4 = { r: r, good: good }; S.score += POINTS[r]; hit(SHIELD_HIT[r]); F.done = true; render();
    };
    var n = document.getElementById("next");
    if (n) n.onclick = function () { S.screen = hasJoran() ? "joran" : "boss"; render(); };
  }

  /* ---------- Eindbaas: de aanval van de Zwarte Nevel ---------- */
  var bossTimer = null, RING_C = 251.3;
  var STAND = { vrij: ["Freed", "check"], half: ["Partly right", "warn"], mis: ["Not freed", "x"], nu: ["Attack now", "warn"], nevel: ["In the nebula", "lock"] };
  /* De uitslag van één aanval: goed, half of fout. Te laat (-1) is fout. */
  function bossRes(k) { var a = S.boss.answered[k], q = BOSS[k]; return a === undefined ? null : a === q.a ? "goed" : a === q.h ? "half" : "fout"; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function calm() { return document.documentElement.classList.contains("calm"); }
  function stopBoss() { if (bossTimer) { clearInterval(bossTimer); bossTimer = null; } }
  function ringOffset(left) { return (RING_C * (1 - left / BOSS_SECONDS)).toFixed(1); }
  /* De boog loopt vloeiend naar de volgende seconde, het getal telt per seconde. */
  function paintRing() {
    var B = S.boss, t = document.getElementById("timer"), num = t && t.querySelector(".ring-num");
    if (!num) return;
    t.classList.toggle("low", B.left <= 5);
    num.textContent = B.left;
    t.querySelector("svg").setAttribute("aria-label", B.left + " seconds");
    if (!calm()) t.querySelector(".ring-arc").style.strokeDashoffset = ringOffset(Math.max(0, B.left - 1));
  }
  function startBoss() {
    stopBoss();
    bossTimer = setInterval(function () {
      var B = S.boss;
      if (S.screen !== "boss" || !B.started || B.done || B.answered[B.i] !== undefined) return stopBoss();
      B.left = Math.max(0, B.left - 1);
      paintRing();
      if (B.left === 0) answerBoss(-1);
    }, 1000);
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (bossTimer) paintRing(); }); });
  }
  function answerBoss(i) {
    var B = S.boss, q = BOSS[B.i];
    if (B.answered[B.i] !== undefined) return;
    stopBoss();
    B.answered[B.i] = i;
    if (i !== q.a && i !== q.h) hit(5);
    render();
    var n = document.getElementById("next"); if (n) n.focus({ preventScroll: true });
  }
  function jokerFor(cat) { return S.inv.filter(function (c) { return catOf(c) === cat; })[0]; }
  function bossGood() { return BOSS.filter(function (b, k) { return S.boss.answered[k] === b.a; }).length; }
  /* Half goed telt als een half antwoord. */
  function bossUnits() { return BOSS.reduce(function (n, b, k) { var r = bossRes(k); return n + (r === "goed" ? 1 : r === "half" ? 0.5 : 0); }, 0); }
  function ringSVG(left, state) {
    var label = state === "goed" ? "Answered right" : state === "half" ? "Answered partly right" : state === "fout" ? (left > 0 ? "Answered wrong" : "Too late") : left + " seconds";
    var mid = state === "goed" ? '<path class="ring-mark" d="M33 49l10 10 20-22"/>'
      : state === "half" ? '<path class="ring-mark" d="M34 48h28"/>'
      : state === "fout" && left > 0 ? '<path class="ring-mark" d="M36 36l24 24M60 36 36 60"/>'
      : '<text class="ring-num" x="48" y="58" text-anchor="middle">' + left + "</text>";
    return '<svg viewBox="0 0 96 96" role="img" aria-label="' + label + '"><circle class="ring-track" cx="48" cy="48" r="40"/>' +
      '<circle class="ring-arc" cx="48" cy="48" r="40" stroke-dasharray="' + RING_C + '" style="stroke-dashoffset:' + ringOffset(left) + '" transform="rotate(-90 48 48)"/>' + mid + "</svg>";
  }
  /* Zes vakjes, één per thema. De stand staat er in tekst en teken. */
  function bossTiles() {
    var B = S.boss;
    return '<ol class="nevel-rij" aria-label="Score per theme">' + BOSS.map(function (b, k) {
      var r = bossRes(k), st = r ? (r === "goed" ? "vrij" : r === "half" ? "half" : "mis") : (B.started && !B.done && k === B.i ? "nu" : "nevel");
      return '<li class="is-' + st + '"><span class="nr-naam">' + cap(b.cat) + '</span><span class="nr-stand">' + icon(STAND[st][1]) + STAND[st][0] + "</span></li>";
    }).join("") + "</ol>";
  }
  function point(ic, text) { return "<li>" + icon(ic) + "<span>" + text + "</span></li>"; }
  function renderBossIntro() {
    show('<div class="nevel">' +
      head(["Final mission, part 2", ["Six attacks", "rood", "warn"], [calm() ? "Time pressure off, so no clock" : BOSS_SECONDS + " seconds per attack", "", "clock"]], "The last attack") +
      speech("aria", "The Black Nebula attacks one more time, with everything you have come across in the levels.") +
      '<div class="twee">' +
      '<section class="kaart"><h3>How it works</h3><ul class="punten">' +
      point("clock", "You have " + BOSS_SECONDS + " seconds per attack.") +
      point("check", "Every right answer frees a theme from the nebula.") +
      point("gem", "If you have a matching data crystal, you can use it once per attack as a joker.") +
      "</ul></section>" +
      '<section class="kaart"><h3>Good to know</h3><ul class="punten">' +
      point("shield", "A wrong answer or being too late costs 5 percent shield.") +
      point("x", "The joker removes the wrong answer. The right one and the partly right one stay.") +
      point("award", "Partly right counts half. Six right gives 10 points, five right 5 points.") +
      "</ul></section></div>" +
      bossTiles() +
      '<div class="actions"><button class="vcsw-button lg" id="go">Start the attack' + icon("next") + "</button></div></div>", "is-smal");
    document.getElementById("go").onclick = function () { S.boss.started = true; S.boss.left = BOSS_SECONDS; render(); };
  }
  function jokerRow(q) {
    var B = S.boss, j = jokerFor(q.cat);
    if (j && B.joker[B.i] === undefined) return '<button class="vcsw-button outline" id="joker">Play crystal as joker' + icon("gem") + '</button><p class="muted">Crystal ' + esc(j) + ". Once per attack.</p>";
    return '<p class="muted">' + (j ? "Joker used. One wrong answer is gone." : "No matching crystal for " + q.cat + ", so no joker.") + "</p>";
  }
  function renderBoss() {
    var B = S.boss;
    if (!B.started) return renderBossIntro();
    if (B.done) return renderBossDone();
    var q = BOSS[B.i], ans = B.answered[B.i], answered = ans !== undefined, good = answered && ans === q.a, half = answered && ans === q.h;
    var html = '<div class="nevel"><div class="nevel-kaart' + (answered ? (good ? " is-goed" : half ? " is-half" : " is-fout") : "") + '">' +
      '<div class="nevel-kop"><div class="ring' + (answered ? " is-stil" : B.left <= 5 ? " low" : "") + '" id="timer" aria-live="off">' + ringSVG(B.left, answered ? (good ? "goed" : half ? "half" : "fout") : "loopt") + "</div>" +
      '<div class="kop"><h2>Attack ' + (B.i + 1) + " of " + BOSS.length + ": " + q.cat + '</h2><p class="nevel-sub">' + icon("warn") + "The Black Nebula is attacking this module</p></div></div>" +
      '<p class="nevel-vraag">' + esc(q.t) + "</p>" +
      '<div class="options" role="group" aria-label="Choose your answer">';
    q.o.forEach(function (o, k) {
      if (B.joker[B.i] === k && !answered) return;
      var cls = "option" + (answered ? (k === ans ? " picked" : k === q.a ? " juist" : " dim") : "");
      /* Alleen het gekozen antwoord krijgt .verdict: daaraan leest de brug de uitslag af. */
      var badge = !answered ? "" : k === ans ? '<span class="verdict">' + (good ? '<span class="vcsw-badge success">' + icon("check") + "Right, freed</span>" : half ? '<span class="vcsw-badge warning">' + icon("warn") + "Partly right</span>" : '<span class="vcsw-badge danger">' + icon("x") + "Wrong, −5% shield</span>") + "</span>"
        : k === q.a ? '<span class="goede"><span class="vcsw-badge success">' + icon("check") + "Right answer</span></span>" : "";
      html += '<button class="' + cls + '" data-o="' + k + '"' + (answered ? " disabled" : "") + '><span class="key" aria-hidden="true">' + "ABC"[k] + '</span><span class="tekst"><span class="vcsw-sr-only">Option ' + "ABC"[k] + ". </span>" + esc(o) + "</span>" + badge + "</button>";
    });
    html += "</div>";
    if (!answered) html += '<div class="nevel-joker" id="jokerRow">' + jokerRow(q) + "</div>";
    else html += '<div class="feedback">' + (ans === -1 ? '<p class="telaat">' + icon("clock") + "<span><strong>Too late.</strong> Time was up. That counts as wrong and costs 5 percent shield.</span></p>" : "") +
      speech("aria", good ? "Right. " + q.why : half ? "Partly right. " + q.hw : "Wrong. " + q.why) + "</div>" +
      '<div class="actions"><button class="vcsw-button lg" id="next">' + (B.i < BOSS.length - 1 ? "Next attack" : "See the result") + icon("next") + "</button></div>";
    html += "</div>" + bossTiles() + "</div>";
    show(html, "is-smal");
    if (!answered) {
      if (!bossTimer) startBoss();
      stage.querySelectorAll("[data-o]").forEach(function (b) { b.onclick = function () { answerBoss(+b.getAttribute("data-o")); }; });
      var jb = document.getElementById("joker");
      /* De joker haalt één fout antwoord weg zonder het scherm opnieuw te tekenen, zodat de klok doorloopt. */
      if (jb) jb.onclick = function () {
        B.joker[B.i] = [0, 1, 2].filter(function (k) { return k !== q.a && k !== q.h; })[0];
        var gone = stage.querySelector('[data-o="' + B.joker[B.i] + '"]'), keep = stage.querySelector('[data-o="' + q.a + '"]');
        if (gone) gone.remove();
        document.getElementById("jokerRow").innerHTML = jokerRow(q);
        if (keep) keep.parentNode.querySelector("[data-o]").focus({ preventScroll: true });
      };
    } else {
      document.getElementById("next").onclick = function () {
        if (B.i < BOSS.length - 1) { B.i++; B.left = BOSS_SECONDS; }
        else {
          B.done = true;
          var u = bossUnits(), r = u === 6 ? "goed" : u >= 5 ? "half" : "fout";
          S.picks.boss = { r: r, good: bossGood() }; S.score += POINTS[r];
        }
        render();
      };
    }
  }
  function renderBossDone() {
    var p = S.picks.boss;
    show('<div class="nevel">' + head(["Final mission, part 2", [p.good + " of " + BOSS.length + " freed", p.good === BOSS.length ? "groen" : "blauw", "check"]], "The attack has been fought off") +
      '<div class="badges">' + verdictBadge(p.r) + "</div>" +
      speech("aria", p.good === BOSS.length ? "All six themes are free. The Black Nebula can no longer get in. Now the main airlock itself." : "The Black Nebula has been pushed back, but not every theme is free. Look again at the themes marked Not freed or Partly right. Now the main airlock itself.") +
      bossTiles() +
      '<div class="actions"><button class="vcsw-button lg" id="next">To the main airlock' + icon("next") + "</button></div></div>", "is-smal");
    document.getElementById("next").onclick = function () { S.screen = "lock"; render(); };
  }

  /* ---------- Hoofdsluis: vijf grendels met elk drie kernregels ---------- */
  var BOLT_ANG = [-90, -18, 54, 126, 198];
  function pol(r, deg) { var a = deg * Math.PI / 180; return [(280 + r * Math.cos(a)).toFixed(1), (280 + r * Math.sin(a)).toFixed(1)]; }
  function lockOpen() { return S.lock.bolts.filter(function (b) { return b.open; }).length; }
  /* De deur is één SVG. Klassen op de onderdelen sturen lampjes, grendels en het openzwaaien via CSS. */
  function doorSVG() {
    var s = '<svg class="deur" id="deur" viewBox="0 0 560 560" role="img" aria-label="The main airlock"><defs>' +
      '<clipPath id="deurGat"><circle cx="280" cy="280" r="214"/></clipPath><clipPath id="deurAarde"><circle cx="280" cy="940" r="560"/></clipPath>' +
      '<radialGradient id="dSchijfG" cx="36%" cy="28%" r="85%"><stop offset="0" stop-color="#2c61a6"/><stop offset=".5" stop-color="#15386a"/><stop offset="1" stop-color="#0a1f42"/></radialGradient>' +
      '<linearGradient id="dKozijnG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1b4a80"/><stop offset=".6" stop-color="#0b2548"/><stop offset="1" stop-color="#06162f"/></linearGradient>' +
      '<linearGradient id="dBalkG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d3dce8"/><stop offset="1" stop-color="#70819a"/></linearGradient>' +
      '<radialGradient id="dNaafG" cx="38%" cy="30%" r="80%"><stop offset="0" stop-color="#f1f5fa"/><stop offset="1" stop-color="#93a3b9"/></radialGradient></defs>' +
      '<circle class="d-kozijn" cx="280" cy="280" r="272"/><circle class="d-kozijn-lijn" cx="280" cy="280" r="262"/>';
    var i, p, q, seed = 11;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    for (i = 0; i < 24; i++) { p = pol(249, i * 15 + 7.5); s += '<circle class="d-klinknagel" cx="' + p[0] + '" cy="' + p[1] + '" r="5"/>'; }
    s += '<circle class="d-sponning" cx="280" cy="280" r="236"/>';
    /* Wat er achter de deur ligt: sterren en de rand van de aarde. */
    s += '<g clip-path="url(#deurGat)"><rect class="d-ruimte" x="60" y="60" width="440" height="440"/><g class="d-sterren">';
    for (i = 0; i < 44; i++) s += '<circle cx="' + (80 + rnd() * 400).toFixed(0) + '" cy="' + (76 + rnd() * 290).toFixed(0) + '" r="' + (1.5 + rnd() * 2).toFixed(1) + '"/>';
    s += '</g><circle class="d-zee-rand" cx="280" cy="940" r="560"/><circle class="d-zee" cx="280" cy="950" r="560"/><g clip-path="url(#deurAarde)">' +
      '<path class="d-land" d="M170 432q26-22 70-22 42 2 56 22 8 22-24 34-44 14-84 2-26-12-18-36z"/>' +
      '<path class="d-land" d="M366 418q24-12 58-6 32 8 42 28-6 20-42 22-40 0-58-20-8-14 0-24z"/>' +
      '<path class="d-land" d="M306 470q16-8 32-2 8 10-6 16-20 4-28-6-2-4 2-8z"/>' +
      '<path class="d-wolk" d="M138 416q46-12 96-6M292 448q52-8 104 2M196 486q40-8 86 0"/></g>' +
      '<circle class="d-dampkring" cx="280" cy="940" r="560"/></g>' +
      '<circle class="d-rand" cx="280" cy="280" r="214"/>';
    /* Het deurblad: schijf, naden, vijf grendels in hun rail en de naaf. */
    s += '<g class="d-blad"><circle class="d-schijf" cx="280" cy="280" r="214"/><circle class="d-groef" cx="280" cy="280" r="198"/><circle class="d-groef" cx="280" cy="280" r="150"/>';
    BOLT_ANG.forEach(function (a) { p = pol(74, a + 36); q = pol(211, a + 36); s += '<path class="d-naad" d="M' + p[0] + " " + p[1] + "L" + q[0] + " " + q[1] + '"/>'; });
    BOLT_ANG.forEach(function (a, g) {
      s += '<g transform="rotate(' + a + ' 280 280)"><rect class="d-rail" x="352" y="252" width="138" height="56" rx="10"/>' +
        '<g class="d-grendel" data-g="' + g + '"><g class="d-schuif"><rect class="d-balk" x="398" y="260" width="128" height="40" rx="10"/>';
      for (i = 0; i < 3; i++) s += '<circle class="d-lamp" data-lamp="' + (g * 3 + i) + '" cx="' + (428 + i * 30) + '" cy="280" r="8"/>';
      s += "</g></g></g>";
    });
    s += '<g class="d-naaf"><circle class="d-naaf-schijf" cx="280" cy="280" r="62"/><circle class="d-naaf-ring" cx="280" cy="280" r="47"/>';
    BOLT_ANG.forEach(function (a) { p = pol(56, a); s += '<path class="d-spaak" d="M280 280L' + p[0] + " " + p[1] + '"/>'; });
    s += '<circle class="d-naaf-kern" cx="280" cy="280" r="20"/><circle class="d-naaf-dop" cx="280" cy="280" r="7"/></g></g>';
    /* Scharnieren en de vijf houders op het kozijn, met het nummer van de grendel. */
    s += '<rect class="d-scharnier" x="44" y="236" width="42" height="24" rx="6"/><rect class="d-scharnier" x="44" y="300" width="42" height="24" rx="6"/>';
    BOLT_ANG.forEach(function (a, g) {
      p = pol(243, a);
      s += '<g transform="rotate(' + a + ' 280 280)"><rect class="d-houder" data-g="' + g + '" x="504" y="252" width="38" height="56" rx="7"/></g>' +
        '<text class="d-cijfer" data-g="' + g + '" x="' + p[0] + '" y="' + (+p[1] + 9.5).toFixed(1) + '" text-anchor="middle">' + (g + 1) + "</text>";
    });
    /* Vijf bogen op het kozijn: van ver zie je welke grendels open zijn. */
    BOLT_ANG.forEach(function (a, g) {
      p = pol(272, a - 27); q = pol(272, a + 27);
      s += '<path class="d-boog" data-g="' + g + '" d="M' + p[0] + " " + p[1] + "A272 272 0 0 1 " + q[0] + " " + q[1] + '"/>';
    });
    return s + "</svg>";
  }
  function syncDoor() {
    var L = S.lock, d = document.getElementById("deur"), n = lockOpen();
    if (!d) return;
    d.classList.toggle("is-open", L.solved);
    d.style.setProperty("--open", n);
    d.setAttribute("aria-label", L.solved ? "The main airlock is open, with a view of the stars and Earth" : "The main airlock with five bolts, " + n + " of 5 open");
    L.bolts.forEach(function (b, g) {
      d.querySelectorAll('[data-g="' + g + '"]').forEach(function (el) { el.classList.toggle("is-open", b.open); el.classList.toggle("is-nu", !b.open && !L.solved && g === L.g); });
    });
    RULES.forEach(function (_, id) {
      var lamp = d.querySelector('[data-lamp="' + id + '"]');
      lamp.classList.toggle("aan", !!L.fill[id]); lamp.classList.toggle("fout", !!L.wrong[id]);
    });
  }
  function ruleCard(id) {
    var L = S.lock, R = RULES[id].r, v = L.fill[id], open = L.bolts[RULES[id].g].open, st = open || L.right[id] ? "goed" : L.wrong[id] ? "fout" : "";
    return '<div class="regel' + (st ? " is-" + st : "") + '"><span class="regel-nr" aria-hidden="true">' + (id + 1) + '</span><div class="regel-in">' +
      '<p class="regel-zin"><span class="vcsw-sr-only">Rule ' + (id + 1) + ". </span>" + esc(R.pre) + ' <span class="gat' + (v ? " vol" : "") + '">' + (v ? esc(v) : '<span class="vcsw-sr-only">missing word</span>') + "</span>" + (/^[.,]/.test(R.post) ? "" : " ") + esc(R.post) +
      ' <span class="regel-oordeel">' + (st === "goed" ? icon("check") + "Correct" : st === "fout" ? icon("x") + "Not right" : "") + "</span></p>" +
      '<div class="woorden" role="group" aria-label="Missing word in rule ' + (id + 1) + '">' +
      L.opts[id].map(function (o, w) { return '<button type="button" class="woord" data-r="' + id + '" data-w="' + w + '" aria-pressed="' + (v === o) + '"' + (open ? " disabled" : "") + '><span class="woord-vink" aria-hidden="true">' + icon("check") + "</span>" + esc(o) + "</button>"; }).join("") +
      "</div></div></div>";
  }
  function boltIds(g) { return [g * 3, g * 3 + 1, g * 3 + 2]; }
  /* De knop en de regel eronder volgen de stand, zonder de regels opnieuw te tekenen. */
  function lockActions() {
    var L = S.lock, bolt = L.bolts[L.g], ids = boltIds(L.g), msg = document.getElementById("sluisMsg"), c = document.getElementById("check");
    if (!msg || bolt.open) return;
    var missing = ids.filter(function (id) { return !L.fill[id]; }).length, wrong = ids.filter(function (id) { return L.wrong[id]; }).length;
    if (c) c.disabled = missing > 0;
    var cost = bolt.attempts ? " A new attempt costs 5 percent shield." : " A new attempt after a mistake costs 5 percent shield.";
    var text = missing ? (missing === 1 ? "One more rule without a word." : "Another " + missing + " rules without a word.") + cost
      : wrong ? (wrong === 1 ? "One rule is not right yet." : wrong + " rules are not right yet.") + cost
      : (bolt.attempts ? "All three rules have a word." : "All three rules have a word. Slide the bolt open.") + (bolt.attempts ? cost : "");
    var fout = !missing && wrong > 0;
    msg.className = "sluis-msg" + (fout ? " is-fout" : "");
    msg.innerHTML = (fout ? icon("x") : "") + "<span>" + text + "</span>";
  }
  function paintLock() {
    var L = S.lock, kop = document.getElementById("sluisKop"), lijf = document.getElementById("sluisLijf"), n = lockOpen();
    if (!kop) return;
    syncDoor(); hud();
    if (L.solved) return paintLockOpen(kop, lijf);
    var g = L.g, bolt = L.bolts[g];
    kop.innerHTML = '<div class="sluis-titel"><h2>Bolt ' + (g + 1) + " of 5: " + BOLTS[g] + "</h2>" +
      chips(["Final mission, part 3", [n + " of 5 bolts open", n ? "groen" : "blauw", n ? "unlock" : "lock"]]) + "</div>" +
      '<ol class="grendels" aria-label="Progress per bolt">' + BOLTS.map(function (name, k) {
        var st = L.bolts[k].open ? "open" : k === g ? "nu" : "dicht";
        return '<li class="is-' + st + '"' + (st === "nu" ? ' aria-current="step"' : "") + '><span class="g-naam">' + (k + 1) + '<span class="g-tekst"> ' + name + '</span></span><span class="g-stand">' + icon(st === "open" ? "check" : st === "nu" ? "next" : "lock") + (st === "dicht" ? '<span class="vcsw-sr-only">Closed</span>' : st === "open" ? "Open" : "Now") + "</span></li>";
      }).join("") + "</ol>";
    lijf.innerHTML = '<div class="regels">' + boltIds(g).map(ruleCard).join("") + "</div>" +
      '<div class="sluis-acties">' + (bolt.open
        ? '<button class="vcsw-button lg" id="next">Next bolt: ' + BOLTS[g + 1] + icon("next") + '</button><p class="sluis-msg is-goed">' + icon("check") + "<span>Bolt " + (g + 1) + " is open. The three rules are right.</span></p>"
        : '<button class="vcsw-button lg" id="check">Slide the bolt open' + icon("unlock") + "</button>" +
          (bolt.attempts >= 2 ? '<button class="vcsw-button outline lg" id="reveal">' + icon("bulb") + "Show the right words</button>" : "") +
          '<p class="sluis-msg" id="sluisMsg"></p>') + "</div>";
    lockActions();
    lijf.querySelectorAll(".woord").forEach(function (b) { b.onclick = function () { pickWord(b); }; });
    var c = document.getElementById("check"), rv = document.getElementById("reveal"), nx = document.getElementById("next");
    if (c) c.onclick = checkBolt;
    if (rv) rv.onclick = function () {
      boltIds(g).forEach(function (id) { L.fill[id] = RULES[id].r.b; delete L.wrong[id]; delete L.right[id]; });
      paintLock(); document.getElementById("check").focus({ preventScroll: true });
    };
    if (nx) nx.onclick = function () {
      L.g = g + 1; L.wrong = {}; L.right = {};
      paintLock(); var first = lijf.querySelector(".woord"); if (first) first.focus({ preventScroll: true });
    };
  }
  /* Een woord kiezen: het woord komt in de zin, het lampje op de grendel gaat aan. */
  function pickWord(btn) {
    var L = S.lock, id = +btn.getAttribute("data-r"), card = btn.closest(".regel"), gat = card.querySelector(".gat");
    if (L.bolts[L.g].open) return;
    L.fill[id] = L.opts[id][+btn.getAttribute("data-w")]; delete L.wrong[id]; delete L.right[id];
    card.querySelectorAll(".woord").forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
    gat.textContent = L.fill[id]; gat.classList.add("vol");
    card.classList.remove("is-fout", "is-goed");
    card.querySelector(".regel-oordeel").innerHTML = "";
    syncDoor(); lockActions();
  }
  function checkBolt() {
    var L = S.lock, g = L.g, bolt = L.bolts[g], good = 0;
    L.wrong = {}; L.right = {};
    boltIds(g).forEach(function (id) { if (L.fill[id] === RULES[id].r.b) { good++; L.right[id] = true; } else L.wrong[id] = true; });
    if (bolt.attempts) hit(5);
    if (!bolt.attempts) bolt.firstGood = good;
    bolt.attempts++;
    if (good === 3) {
      bolt.open = true;
      if (lockOpen() === BOLTS.length) {
        /* Alle vijftien regels kloppen. De telling van de eerste poging bepaalt de punten. */
        var first = L.bolts.reduce(function (n, b) { return n + b.firstGood; }, 0), r = first === 15 ? "goed" : first >= 13 ? "half" : "fout";
        L.solved = true; S.picks.lock = { r: r, good: first }; S.score += POINTS[r];
      }
    }
    paintLock();
    var to = document.getElementById("next") || document.querySelector(".regel.is-fout .woord") || document.getElementById("check");
    if (to) to.focus({ preventScroll: true });
  }
  function paintLockOpen(kop, lijf) {
    var L = S.lock, p = S.picks.lock, extra = L.bolts.reduce(function (n, b) { return n + Math.max(0, b.attempts - 1); }, 0);
    kop.innerHTML = '<div class="sluis-titel"><h2 class="groot">The main airlock is open</h2>' + chips(["Final mission, part 3", ["All five bolts open", "groen", "check"]]) + "</div>" +
      '<p class="sluis-lead">The last attackers of the Black Nebula are shut out for good. You know the fifteen core rules of the Data Watch.</p>';
    document.getElementById("sluisUitleg").textContent = "The door is open. Behind it you see the stars and the edge of Earth.";
    lijf.innerHTML = '<ol class="sluis-lijst">' + BOLTS.map(function (name, k) {
      return "<li>" + icon("unlock") + '<span class="sl-naam">Bolt ' + (k + 1) + ": " + name + '</span><span class="sl-stand">' + L.bolts[k].firstGood + " of 3 at the first try</span></li>";
    }).join("") + "</ol>" +
      '<div class="kaart cijfers"><div><p class="cijfer-label">Right first time</p><p class="cijfer">' + p.good + ' of 15 rules</p><div class="badges">' + verdictBadge(p.r) + "</div></div>" +
      '<div><p class="cijfer-label">Shield</p><p class="cijfer">' + S.shield + "%</p></div>" +
      '<div><p class="cijfer-label">Extra attempts</p><p class="cijfer">' + extra + "</p></div></div>" +
      '<div class="sluis-acties"><button class="vcsw-button lg" id="next">To the wrap-up' + icon("next") + "</button></div>";
    document.getElementById("next").onclick = function () { S.screen = "end"; render(); };
  }
  function renderLock() {
    show('<div class="sluis"><div class="sluis-kop" id="sluisKop"></div>' +
      '<div class="sluis-grid"><div class="sluis-links"><div class="sluis-deur">' + doorSVG() + "</div>" +
      '<p class="sluis-uitleg" id="sluisUitleg">Each bolt asks for the three core rules of one level. Choose the missing word for each rule. Each chosen word switches on a light on the bolt. If all three are right, the bolt slides open.</p></div>' +
      '<div class="sluis-lijf" id="sluisLijf"></div></div></div>', "is-smal");
    paintLock();
  }

  /* ---------- Afsluiting ---------- */
  function cheatText() {
    var n = 0;
    return "Cheat sheet GDPR game Space Station Orion: the fifteen core rules\n\n" + CHEAT.map(function (l) {
      return l.lvl + "\n" + l.rules.map(function (r) { n++; return n + ". " + r; }).join("\n");
    }).join("\n\n") + "\n\nIn doubt or an incident? Report it to the security officer, the privacy officer or via jz@vcsw.nl.";
  }
  function result() { var MAX = maxScore(), pct = Math.round(S.score / MAX * 100); return { max: MAX, pct: pct, passed: pct >= 70 }; }
  function renderEnd() {
    var R = result(), MAX = R.max, pct = R.pct, passed = R.passed;
    if (passed && S.endView === "spiekbrief") return renderCheat();
    var html = head(["Final mission, part 4", passed ? ["Passed", "groen", "check"] : ["Not passed yet", "goud"]], passed ? "Admiral of the Data Watch" : "Not passed yet");
    html += speech("aria", passed
      ? "Admiral. You have guided the station through five modules and a final mission. The data on board is safe, and everyone knows it is in good hands with you."
      : "You have less than 70 percent. Play the final mission again. In the real game you then get different situations.");
    if (passed) html += '<div class="reward">' + icon("award") + "<div><strong>Appointed Admiral of the Data Watch</strong><br><span>Badges: Leak-proof. Ranks: Cadet, Ensign, Lieutenant, Commander, Captain, Admiral.</span></div></div>";
    html += '<div class="kaart cijfers gelijk"><div><p class="cijfer-label">Score</p><p class="cijfer">' + pct + '%</p><p class="cijfer-noot">' + S.score + " of " + MAX + " points</p></div>" +
      '<div><p class="cijfer-label">Shield strength</p><p class="cijfer">' + S.shield + '%</p><p class="cijfer-noot">trust on board</p></div>' +
      '<div><p class="cijfer-label">Data crystals</p><p class="cijfer">' + S.inv.length + '</p><p class="cijfer-noot">in your inventory</p></div></div>';
    var rows = [["Phase 1, the request", S.picks.f1 && F1.opts.filter(function (o) { return o.k === S.picks.f1; })[0].r],
      ["Phase 2, the identity", S.picks.f2 && F2.opts.filter(function (o) { return o.k === S.picks.f2; })[0].r],
      ["Phase 3, the search", S.picks.f3.r], ["Phase 4, the answer", S.picks.f4.r]];
    if (hasJoran()) rows.push(["Joran's complaint", JORAN.opts.filter(function (o) { return o.k === S.picks.joran; })[0].r]);
    rows.push(["Final boss, " + S.picks.boss.good + " of 6 themes freed", S.picks.boss.r]);
    rows.push(["Main airlock, " + S.picks.lock.good + " of 15 rules at the first try", S.picks.lock.r]);
    html += '<div><h3>Your results</h3><ul class="result-list">' + rows.map(function (r) { return "<li><span>" + r[0] + "</span>" + verdictBadge(r[1]) + "</li>"; }).join("") + "</ul></div>";
    html += '<div class="actions">' + (passed ? '<button class="vcsw-button outline lg" id="cheat">' + icon("file") + "View the cheat sheet</button>" : '<button class="vcsw-button outline lg" id="again">' + icon("refresh") + "Play again</button>") +
      '<button class="vcsw-button lg" id="earth">Back on Earth' + icon("next") + "</button></div>";
    show(html, "is-smal is-eind");
    var ch = document.getElementById("cheat"); if (ch) ch.onclick = function () { S.endView = "spiekbrief"; render(); window.scrollTo(0, 0); };
    var a = document.getElementById("again"); if (a) a.onclick = restart;
    document.getElementById("earth").onclick = function () { S.screen = "earth"; render(); };
  }
  /* De spiekbrief is een eigen stap van de afsluiting, zodat de uitslag en de vijftien regels elk op één scherm passen. */
  function renderCheat() {
    var n = 0;
    show(head(["Final mission, part 4", "Cheat sheet"], "Cheat sheet: the fifteen core rules") +
      '<div class="cheat-twee">' + CHEAT.map(function (l) {
        var start = n + 1; n += l.rules.length;
        return '<div class="cheat-blok"><p class="cheat-level">' + esc(l.lvl) + '</p><ol class="cheat" start="' + start + '">' + l.rules.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ol></div>";
      }).join("") + "</div>" +
      '<p class="muted" id="copyMsg" role="status"></p>' +
      '<div class="actions"><button class="vcsw-button outline lg" id="back">' + icon("back") + "Back to your result</button>" +
      '<button class="vcsw-button outline lg" id="copy">' + icon("copy") + "Copy the cheat sheet</button>" +
      '<button class="vcsw-button lg" id="earth">Back on Earth' + icon("next") + "</button></div>", "is-smal is-eind");
    document.getElementById("back").onclick = function () { S.endView = "uitslag"; render(); window.scrollTo(0, 0); };
    document.getElementById("copy").onclick = function () {
      var msg = document.getElementById("copyMsg");
      copyText(cheatText(), this, function (ok) { msg.textContent = ok ? "The cheat sheet is on your clipboard." : "Copying did not work. Select the rules above and copy them yourself."; });
    };
    document.getElementById("earth").onclick = function () { S.screen = "earth"; render(); };
  }

  /* ---------- Terug op aarde ---------- */
  function meter(pct, kind, mark) { return '<div class="meter"><span class="vul' + (kind ? " " + kind : "") + '" style="width:' + Math.max(0, Math.min(100, pct)) + '%"></span>' + (mark ? '<span class="grens" style="left:' + mark + '%"></span>' : "") + "</div>"; }
  function renderEarth() {
    var known = !!S.lock.solved, R = result(), got = has(F1.crystal.name) ? 1 : 0;
    var html = '<div class="aarde"><div class="kop"><h2>What this means for your work at VCSW</h2><p class="aarde-lead">The station is made up. This is what you take with you to work.</p></div>' +
      '<div class="twee">' +
      '<section class="kaart"><h3>What it is about</h3><ul class="punten">' +
      point("clock", "A deadline of one month applies.") +
      point("search", "Data about someone is often in more places than you think, including Teams messages and mailboxes.") +
      "</ul></section>" +
      '<section class="kaart"><h3>What you do tomorrow</h3><ul class="punten">' +
      point("mail", "If you receive a subject access request, pass it on straight away via the privacy officer or jz@vcsw.nl.") +
      point("calendar", "Note the date of receipt.") +
      "</ul></section></div>" +
      '<section class="kaart meldroute"><div class="meld-tekst"><h3>Reporting route</h3><p>A subject access request, a doubt or an incident? Report it to the security officer, the privacy officer or via the reporting desk.</p><p class="meld-status" id="adresMsg" role="status"></p></div>' +
      '<span class="adres" id="adres">jz@vcsw.nl</span><button type="button" class="vcsw-button outline lg" id="copyAdres">Copy address' + icon("copy") + "</button></section>";
    html += '<section class="kaart uitslag"><div class="uitslag-kop"><h3>Final mission result</h3>' + (known ? (R.passed ? chip("Passed", "groen", "check") : chip("Not passed yet", "goud")) : chip("Not finished yet")) +
      '<button class="vcsw-button lg" id="again">Play the final mission again' + icon("refresh") + "</button></div>" +
      '<div class="uitslag-drie">' +
      '<div><p class="cijfer-label">Score</p><p class="cijfer klein">' + S.score + " of " + R.max + " points</p>" + meter(R.pct, "", 70) + '<p class="cijfer-noot">' + R.pct + " percent. You need 70 percent.</p></div>" +
      '<div><p class="cijfer-label">Shield</p><p class="cijfer klein">' + S.shield + " percent</p>" + meter(S.shield, S.shield < 50 ? "rood" : S.shield < 80 ? "goud" : "", 0) + '<p class="cijfer-noot">The shield does not count towards passing. It shows how confidently you played.</p></div>' +
      '<div><p class="cijfer-label">Crystals</p><p class="cijfer klein">' + got + " of 1</p>" + meter(got * 100, "goud", 0) + '<p class="cijfer-noot">Earned in the final mission. Your inventory now holds ' + S.inv.length + ".</p></div>" +
      "</div></section></div>";
    show(html, "is-smal");
    document.getElementById("copyAdres").onclick = function () {
      var msg = document.getElementById("adresMsg");
      copyText("jz@vcsw.nl", this, function (ok) { msg.textContent = ok ? "The address is on your clipboard." : "Copying did not work. Select the address and copy it yourself."; });
    };
    document.getElementById("again").onclick = restart;
  }

  function restart() { stopTimer(); stopBoss(); stopScan(); showOthers = {}; var fl = S.flags; S = fresh(fl); render(); window.scrollTo(0, 0); }

  function render() {
    var s = S.screen;
    document.documentElement.setAttribute("data-screen", s);
    if (s === "brief") renderBrief();
    else if (s === "f1") renderChoice(F1, "Phase 1", "f2");
    else if (s === "f2") renderChoice(F2, "Phase 2", "f3");
    else if (s === "f3") renderF3();
    else if (s === "f4") renderF4();
    else if (s === "joran") renderChoice(JORAN, ["Phase 4", "Knock-on effect"], "boss");
    else if (s === "boss") renderBoss();
    else if (s === "lock") renderLock();
    else if (s === "end") renderEnd();
    else renderEarth();
  }

  /* ---------- Haak voor de schil: de stand van dit level, op elk moment ---------- */
  function stepIndex() { return ORDER.indexOf(S.screen === "joran" ? "f4" : S.screen); }
  window.orionStatus = function () {
    var done = !!S.lock.solved, R = result(), B = S.boss, step = stepIndex(), results = [], k;
    for (k = 0; k < BOSS.length; k++) if (B.answered[k] !== undefined) results.push(bossRes(k) === "goed" ? "good" : "bad");
    return {
      score: S.score, max: R.max, shield: S.shield,
      crystals: has(F1.crystal.name) ? 1 : 0, crystalsMax: 1,
      steps: LABELS.slice(), step: step,
      done: done, passed: done ? R.passed : null, pct: done ? R.pct : null,
      part: S.screen === "boss" ? 2 : S.screen === "lock" ? 3 : step > ORDER.indexOf("lock") ? 4 : 1,
      boss: step >= ORDER.indexOf("boss") ? { i: B.i, n: BOSS.length, results: results } : null,
      lock: { open: lockOpen(), n: BOLTS.length }
    };
  };

  /* ---------- Testsprong: ?scherm=<naam> begint direct op dat scherm, met een foutloos gespeeld voortraject.
     Namen: briefing, fase1, fase2, fase3-start, fase3, fase3-klaar, fase4, joran, aanval-start, aanval, aanval-klaar, sluis, sluis-open, afsluiting, spiekbrief, aarde.
     Met &n=<nummer> kies je bij aanval de aanval (1 tot 6) en bij sluis de grendel (1 tot 5). ---------- */
  /* Het foutloze besluit over een vondst, voor de testsprong. */
  function perfect(m) {
    var red = {};
    m.lines.forEach(function (l, i) { if (l[1] === "a" && m.want !== "weg") red[i] = true; });
    return { ch: m.want, red: red, r: "goed", lead: "Right." };
  }
  /* fase3: midden in de scan, met doorwerking uit level 2 (bericht aan Kapitein Vega). Twee modules gedaan, de selectielijst ligt in de scanner.
     fase3-start: het begin, nog niets gescand. fase3-klaar: na afloop, met één half goed besluit. */
  function jumpF3(name) {
    var F = S.f3;
    if (name !== "fase3-start") { S.flags.vega = true; }
    if (name === "fase3") {
      ["aanmeld", "databank", "verzonden"].forEach(function (id) { var m = modById(id); F.scanned[id] = true; if (modFound(m)) F.dec[id] = perfect(m); });
      F.cur = "selectie"; F.pos = "selectie"; F.scanned.selectie = true; F.phase = "kies"; F.left = 212;
    }
    if (name === "fase3-klaar") {
      MODS.forEach(function (m) { F.scanned[m.id] = true; if (modFound(m)) F.dec[m.id] = perfect(m); });
      var v = modById("verzonden"), g = grade(v, "pakket", {});
      F.dec.verzonden = { ch: "pakket", red: {}, r: g.r, lead: g.lead };
      F.pos = "register"; F.left = 96;
      finishF3();
      return;
    }
    startF3();
  }
  function jump(name, n) {
    var MAP = { briefing: "brief", fase1: "f1", fase2: "f2", fase3: "f3", fase4: "f4", joran: "joran", "aanval-start": "boss", aanval: "boss", "aanval-klaar": "boss",
      sluis: "lock", "sluis-open": "lock", afsluiting: "end", spiekbrief: "end", aarde: "earth", "fase3-start": "f3", "fase3-klaar": "f3" };
    var target = MAP[name], k;
    if (!target) return;
    S = fresh(name === "joran" ? { kopie: false, vega: false, holonet: false, joran: true, missing: false } : null);
    var at = ORDER.indexOf(target === "joran" ? "f4" : target);
    if (at > ORDER.indexOf("f1")) { S.picks.f1 = "B"; S.score += 10; give(F1.crystal.name); }
    if (at > ORDER.indexOf("f2")) { S.picks.f2 = "B"; S.score += 10; }
    if (at > ORDER.indexOf("f3")) {
      var found = MODS.filter(function (m) { S.f3.scanned[m.id] = true; return modFound(m); });
      found.forEach(function (m) { S.f3.dec[m.id] = perfect(m); });
      S.f3.done = true; S.picks.f3 = { r: "goed", good: found.length, total: found.length }; S.score += 10;
    }
    if (at > ORDER.indexOf("f4") || target === "joran") { BLOCKS.forEach(function (b, i) { S.f4.assign[i] = b.in; }); S.f4.done = true; S.picks.f4 = { r: "goed", good: 10 }; S.score += 10; }
    if (target === "boss" && name !== "aanval-start") {
      S.boss.started = true;
      var upto = name === "aanval-klaar" ? BOSS.length : Math.max(1, Math.min(BOSS.length, n || 1)) - 1;
      for (k = 0; k < upto; k++) S.boss.answered[k] = BOSS[k].a;
      S.boss.i = Math.min(upto, BOSS.length - 1);
      if (name === "aanval-klaar") { S.boss.done = true; S.picks.boss = { r: "goed", good: 6 }; S.score += 10; }
    }
    if (at > ORDER.indexOf("boss")) {
      S.boss.started = true; S.boss.done = true; S.boss.i = BOSS.length - 1;
      BOSS.forEach(function (b, i) { S.boss.answered[i] = b.a; });
      S.picks.boss = { r: "goed", good: 6 }; S.score += 10;
      var bolts = at > ORDER.indexOf("lock") || name === "sluis-open" ? BOLTS.length : Math.max(1, Math.min(BOLTS.length, n || 1)) - 1;
      for (k = 0; k < bolts; k++) { boltIds(k).forEach(function (id) { S.lock.fill[id] = RULES[id].r.b; }); S.lock.bolts[k] = { attempts: 1, firstGood: 3, open: true }; }
      S.lock.g = Math.min(bolts, BOLTS.length - 1);
      if (bolts === BOLTS.length) { S.lock.solved = true; S.picks.lock = { r: "goed", good: 15 }; S.score += 10; }
    }
    if (name === "spiekbrief") S.endView = "spiekbrief";
    S.screen = target;
    if (target === "f3") jumpF3(name);
  }
  try { var Q = new URLSearchParams(location.search); if (Q.get("scherm")) jump(Q.get("scherm"), parseInt(Q.get("n"), 10)); } catch (e) {}

  render();
})();
