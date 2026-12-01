/* Level 2: De passagiersmodule. Game logic and content of this level. */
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
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    gem: '<path d="M10.5 3 8 9l4 13 4-13-2.5-6"/><path d="M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"/><path d="M2 9h20"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    unlock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
    bell: '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
    scale: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    hand: '<path d="M18 11V6a2 2 0 0 0-4 0"/><path d="M14 10V4a2 2 0 0 0-4 0v2"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
    bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    archive: '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'
  };
  function icon(name, cls) { return '<svg class="vcsw-icon' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" aria-hidden="true">' + I[name] + "</svg>"; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ---------- Personages ---------- */
  var WHO = {
    aria: { name: "ARIA", role: "on-board computer", av: "A", cls: "av-aria" },
    mira: { name: "Lieutenant Mira", role: "crewadministratie", av: "M", cls: "av-mira" },
    bram: { name: "Bram", role: "mechanic", av: "B", cls: "av-bram" },
    vega: { name: "Captain Vega", role: "colony Nova Terra", av: "V", cls: "av-vega" },
    kand: { name: "Orin Vale", role: "former crew member, as a hologram", av: "O", cls: "av-kand" }
  };
  function speech(who, text) {
    var w = WHO[who];
    return '<div class="speech"><span class="vcsw-avatar ' + w.cls + '" aria-hidden="true">' + w.av + '</span><div><div class="speech-who">' + w.name + ' <span class="speech-role">' + w.role + '</span></div><p class="speech-text">' + esc(text) + "</p></div></div>";
  }
  /* Na een antwoord: de reactie van het personage en de uitleg van ARIA in één ballon, zodat het scherm in het paneel past.
     De uitleg draagt de klasse uitleg: daar leest de brug de uitleg voor Nalezen uit. */
  function speechDuo(who, react, uitleg) {
    var w = WHO[who], a = WHO.aria;
    var aria = who === "aria"
      ? '<p class="speech-text uitleg">' + esc(uitleg) + "</p>"
      : '<div class="duo-aria"><span class="vcsw-avatar av-aria" aria-hidden="true">' + a.av + '</span><div><div class="speech-who">' + a.name + ' <span class="speech-role">' + a.role + '</span></div><p class="speech-text uitleg">' + esc(uitleg) + "</p></div></div>";
    return '<div class="speech duo"><span class="vcsw-avatar ' + w.cls + '" aria-hidden="true">' + w.av + '</span><div><div class="speech-who">' + w.name + ' <span class="speech-role">' + w.role + '</span></div><p class="speech-text duo-react">' + esc(react) + "</p>" + aria + "</div></div>";
  }
  /* Wat een keuze oplevert, als korte regels met een teken ervoor */
  function afterList(rows) {
    return '<ul class="fb-after">' + rows.map(function (r) { return '<li class="' + r[0] + '">' + icon(r[1]) + "<span>" + r[2] + "</span></li>"; }).join("") + "</ul>";
  }

  /* ---------- Inhoud level 2 ---------- */
  var SITS = [
    {
      title: "The new crew member", who: "mira",
      intro: "Sanne Vrij starts on Monday as a crew member of Orion.",
      say: "I have Sanne's BSN, her address and a copy of her passport. Bram suggests using her BSN as her login code for the station system as well. She is fine with it herself.",
      opts: [
        { k: "A", t: "“Handy, then her BSN becomes her login code. She doesn't have to remember anything new, and she gave consent herself, so that's fine.”", r: "fout",
          uitleg: "You only use the BSN where the law requires it. A login code is not one of those, not even if Sanne agrees.",
          reactie: "Set up. Anyone looking over her shoulder now sees her BSN.",
          memo: "Sanne's BSN as login code in the station system" },
        { k: "B", t: "“BSN and passport copy only in the payroll administration, because the law requires it. For the system she gets her own login code.”", r: "goed",
          uitleg: "The law requires the station to identify a new crew member and to use the BSN for the payroll tax return. Outside that, you do not use the BSN.",
          reactie: "Then I'll create an ordinary login code and keep the copy securely in the payroll administration." },
        { k: "C", t: "“We don't record her BSN and passport copy anywhere, not even in the payroll administration. That is far too sensitive to keep.”", r: "half",
          uitleg: "No BSN as login code is right. But you forget that the law actually requires the station to record the BSN and the copy in the payroll administration.",
          reactie: "Then payroll can't register her. Will she still get paid?" }
      ],
      crystal: { on: "B", name: "BSN rule", desc: "The BSN only where the law requires it. Consent does not change that." }
    },
    {
      title: "The sickness report", who: "mira",
      intro: "Crew member Kai Lindqvist calls in sick.",
      say: "His team leader wants to know what Kai has, so it can go in the roster. And Bram says we can simply ask Kai for consent to record everything.",
      opts: [
        { k: "A", t: "Only note that Kai is sick and record nothing else. The team hears that he is not there, and the rest is nobody's business.", r: "half",
          uitleg: "Telling the team nothing is right. But the law requires the station to support Kai and to keep paying his wages. For that you do record what is needed, such as how to reach him, his care address and the expected duration.",
          reactie: "Then I don't know where to reach him. How do I support him then?" },
        { k: "B", t: "Record what is needed for wages and support, such as how to reach him, his care address and the expected duration. The team only hears that he is not there.", r: "goed",
          uitleg: "The law requires the station to keep paying wages and to support a sick crew member. So it may process the data needed for that. Nothing more.",
          reactie: "Then I'll note his care address and the expected duration. The rest is for the ship's doctor." },
        { k: "C", t: "Ask Kai for consent to record his diagnosis. If he says yes, it may go in his file and the team leader can adjust the roster to it.", r: "fout",
          uitleg: "A crew member finds it hard to say no to his employer, so that consent is not free. And the station does not record the diagnosis, not even with consent.",
          reactie: "He said yes, but he did not sound as if he dared to refuse." }
      ],
      crystal: { on: "B", name: "Legal obligation", desc: "With sickness, only what is needed for wages and support. The diagnosis stays with the ship's doctor." }
    },
    {
      title: "Flowers for Kai", who: "bram",
      say: "Kai has been sick for two weeks already. Just give me his address from the administration and I'll send flowers on behalf of the team. I'll put it on the birthday list straight away.",
      opts: [
        { k: "A", t: "Pass on the address. It is well meant, it stays within the team and there are no rules for sending flowers.", r: "fout",
          uitleg: "The address is in the administration for wages and absence support. Passing it to a colleague is a different purpose.",
          reactie: "Great. Then it's on the birthday list too, and everyone has it.",
          memo: "Kai's address passed to Bram and put on the birthday list" },
        { k: "B", t: "Ask Kai himself whether he wants flowers or a visit, and where to. You do not pass on the address from the administration.", r: "goed",
          uitleg: "You only use data for the purpose you received it for. Kai decides himself whether to give his address to the team.",
          reactie: "OK, I'll send him a message. Then he can choose." },
        { k: "C", t: "Tell Bram that sharing addresses is not allowed because of the rules. The address stays in the administration and you do nothing else.", r: "half",
          uitleg: "Not passing on the address is right, but you skip Kai himself. Let him choose whether he wants flowers or a visit, and where to.",
          reactie: "Shame. No flowers then." }
      ],
      crystal: { on: "B", name: "Purpose limitation", desc: "You only use data for the purpose you received it for." }
    },
    {
      title: "The absence overview", who: "vega",
      intro: "Kai wants to transfer to the colony Nova Terra.",
      say: "Send me Kai's absence overview. I want to know whether he is often sick before he starts with us.",
      opts: [
        { k: "A", t: "Send nothing about his absence and turn down the request without explanation. Vega does not need to know why not.", r: "half",
          uitleg: "Sharing nothing is right. But explain to Vega why, and say she can talk to Kai himself about his transfer. Without an explanation she will look for another route to the same data.",
          reactie: "No answer? Then I'll ask his team leader." },
        { k: "B", t: "Share nothing about his absence and explain why. Vega can talk to Kai himself about his transfer.", r: "goed",
          uitleg: "You only use absence data for what it is for, and you share nothing the recipient may not have.",
          reactie: "Hm. Then I'll ask him myself when he can start. Fine." },
        { k: "C", t: "Send only the number of sick days, without the reason. Then you share nothing medical and Vega still knows enough.", r: "fout",
          uitleg: "The number of sick days also says something about his health, and Nova Terra still has no legal basis for it.",
          reactie: "Twenty days? Then I know enough.",
          memo: "Kai's absence overview sent to Captain Vega" }
      ],
      crystal: { on: "B", name: "Data minimisation", desc: "Only share what the recipient may have and really needs." }
    },
    {
      title: "The holo call", who: "kand",
      intro: "A former crew member appears as a hologram.",
      say: "I no longer work on Orion. What are you still doing with my BSN, my address and my passport copy?",
      opts: [
        { k: "A", t: "Tell him the law requires the station to keep the payroll administration for a number of years, securely and only for that, and that the rest has been erased. He does not need to know more, so you leave it at that.", r: "half",
          uitleg: "The explanation about the retention obligation is right. But he also has the right to know what data the station still holds about him. So pass his question on as a subject access request.",
          reactie: "Good. But what data exactly do you still have?" },
        { k: "B", t: "Explain that the law requires the station to keep the payroll administration securely for a number of years, only for that. The rest has been erased. If he wants to know what there is, you pass that on as a subject access request.", r: "goed",
          uitleg: "A retention obligation from the law is also a legal basis. You explain that openly, and a request for all his data goes via the reporting desk.",
          reactie: "Clear. Then I know where I stand." },
        { k: "C", t: "“I'll erase everything we have on you today, including from the payroll administration. I promise you, then you don't have to worry about anything any more. You have my word.”", r: "fout",
          uitleg: "You cannot promise that. The law requires the station to keep the payroll administration.",
          reactie: "Good. But are you actually allowed to decide that yourself?" }
      ],
      crystal: { on: "B", name: "Retention obligation", desc: "What the law makes you keep, you keep. What no longer has a legal basis goes." }
    }
  ];

  var VAKKEN = [
    { id: "ovk", label: "Contract", art: "Art. 6(1)(b) GDPR", desc: "Needed to perform the employment contract." },
    { id: "wet", label: "Legal obligation", art: "Art. 6(1)(c) GDPR", desc: "Needed because the law requires the station to do something." },
    { id: "bel", label: "Legitimate interest", art: "Art. 6(1)(f) GDPR", desc: "Needed for an interest of the station that outweighs the privacy of the person." },
    { id: "toe", label: "Consent", art: "Art. 6(1)(a) GDPR", desc: "The person chose it freely and can always withdraw it." },
    { id: "geen", label: "No legal basis", art: "erase", desc: "There is no reason the law recognises. It has to go." }
  ];
  var DOSSIERS = [
    { id: "C-1182", name: "Sanne Vrij", what: "BSN", ctx: "In the payroll administration, for the payroll tax return", ans: "wet", why: "The law requires the BSN for the payroll tax return." },
    { id: "C-1183", name: "Sanne Vrij", what: "Copy of her passport", ctx: "In the payroll administration, after checking on joining", ans: "wet", why: "The law requires the station to identify a new crew member and to keep the copy." },
    { id: "C-1184", name: "Sanne Vrij", what: "BSN as login code", ctx: "For the station system. She gave consent herself", ans: "geen", trap: true, why: "Trick question. The BSN may only be used where the law requires it. Consent does not change that." },
    { id: "C-1175", name: "Kai Lindqvist", what: "Care address and phone number", ctx: "Recorded with his sickness report", ans: "wet", why: "Needed to reach him and support him during his sickness." },
    { id: "C-1176", name: "Kai Lindqvist", what: "BSN", ctx: "Passed to the ship's doctor for his return to work", ans: "wet", why: "For this crew member's return to work, the BSN may go to the ship's doctor." },
    { id: "C-1177", name: "Kai Lindqvist", what: "His diagnosis", ctx: "Was in a chat message to his team leader", ans: "geen", trap: true, why: "Trick question. Even if he says it himself, the station does not record the diagnosis. That is for the ship's doctor." },
    { id: "C-1190", name: "Milan Osei", what: "Bank account number", ctx: "To pay his wages", ans: "ovk", why: "Needed to meet the agreements in his employment contract." },
    { id: "C-1201", name: "Juno Achterberg", what: "Home address", ctx: "Put on the birthday list by a colleague, without asking Juno", ans: "geen", why: "The address is in the administration for a different purpose. There is no legal basis for this list." },
    { id: "S-0007", name: "Access airlock to the crew quarters", what: "Camera footage from yesterday", ctx: "For the security of the quarters", ans: "bel", why: "Security is an interest of the station, as long as the footage is kept only briefly." },
    { id: "K-0417", name: "Lyra Jansen", what: "CV and application", ctx: "Rejected 8 months ago, wanted to join the talent pool herself", ans: "toe", why: "She chose this herself. You erase after one year at most." }
  ];
  var CLUES = [
    { crystal: "BSN rule", title: "The BSN", text: "Only where the law requires it, such as the payroll tax return or the return to work with the ship's doctor. Consent does not change that." },
    { crystal: "Legal obligation", title: "With sickness", text: "Only what is needed for wages and support, such as a care address. Not the diagnosis." },
    { crystal: "Purpose limitation", title: "A different purpose", text: "You do not use an address from the administration for a team list." },
    { crystal: "Data minimisation", title: "Only what is needed", text: "Whatever nobody needs for wages, support or the work has no legal basis." },
    { crystal: "Retention obligation", title: "Keep", text: "What the law makes you keep, you keep. A CV in the talent pool only if the person wants that." }
  ];
  var RULES = [
    "Only use the BSN where the law requires it. Consent does not change that.",
    "With absence you only record what is needed for continued pay and support. Not the diagnosis.",
    "You only use an address or other data for the purpose you received it for."
  ];
  /* Antwoorden staan per poging in een andere volgorde. De letter volgt de plek op het scherm, niet het antwoord. */
  function ordered(id, opts) {
    S.ord = S.ord || {};
    if (!S.ord[id]) { var a = opts.map(function (_, i) { return i; }); for (var k = a.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)), t = a[k]; a[k] = a[j]; a[j] = t; } S.ord[id] = a; }
    return S.ord[id].map(function (i) { return opts[i]; });
  }
  /* Half goed geeft hoogstens de helft. Hier 3: met alle vijf situaties half goed en een foutloos cryo-archief kom je op 15 + 50 = 65 van 100, onder de 70 procent. */
  var POINTS = { goed: 10, half: 3, fout: 0 };
  var SHIELD_HIT = { goed: 0, half: 5, fout: 10 };
  var DOSSIER_POINTS = 5;
  var MAX = SITS.length * 10 + DOSSIERS.length * DOSSIER_POINTS;
  var LOCK_SECONDS = 300;
  var CRYSTALS_MAX = SITS.filter(function (s) { return s.crystal; }).length;
  var CLUE_COST = 10;

  /* Vorm bij de vijf gronden: teken en uitleg in één regel voor de keuzelijst. De volledige uitleg staat op de startkaart. */
  var GROND = {
    ovk: { ic: "file", kort: "Needed to perform the contract." },
    wet: { ic: "scale", kort: "The law requires the station to do this." },
    bel: { ic: "shield", kort: "An interest of the station weighs more." },
    toe: { ic: "hand", kort: "Chosen freely by the person, can always be withdrawn." },
    geen: { ic: "trash", kort: "No reason the law recognises. It has to go." }
  };
  var GOAL = "The archive holds ten pieces of data about crew members. For each one you decide whether the station may have it, and on what basis. If there is no basis, you erase it.";

  /* Terug op aarde: de bestaande tekst, in twee lijsten */
  var EARTH = [
    { title: "BSN, ID and address", items: [
      ["The BSN", "Outside government you only use the BSN when a law says so. For an employer that is the payroll tax return to the Belastingdienst (Dutch Tax Administration), and passing it to the occupational health service or company doctor for that employee's return to work. Not as a login code or on an access pass, not even with consent."],
      ["The ID document", "The employer checks the identity on joining and keeps a copy in the payroll administration until five years after the year the employee left. Securely, and only accessible to those who need it."],
      ["Addresses", "An address is needed for the administration, and with a sickness report the employer may record a (care) address. Do not use it for another purpose, such as a list for colleagues."]
    ], note: "In an employment relationship, consent is rarely the right legal basis. An employee can hardly say no freely to the person who decides about their work." },
    { title: "Why may an employer process health data?", items: [
      ["The prohibition, Art. 9(1) GDPR", "Health data is special category personal data. Processing it is prohibited in principle."],
      ["The exception, Art. 9(2)(b) GDPR", "The prohibition does not apply if the processing is needed to meet obligations under employment law and social security law, as far as national law allows it with safeguards. In the Netherlands, Art. 30(1) UAVG (the Dutch GDPR Implementation Act) arranges this. Employers may process health data as far as needed for legal rules under which entitlements depend on health, and for the return to work and support of sick employees."],
      ["The legal basis, Art. 6(1)(c) GDPR", "Besides the exception, a legal basis is always needed. Here that is the employer's legal obligation. The employer must keep paying wages during sickness (Art. 7:629 of the Dutch Civil Code) and support the employee's return to work (Wet verbetering poortwachter, the Dutch Gatekeeper Improvement Act)."],
      ["Together", "Article 9 lifts the prohibition and Article 6 gives the legal basis. Only with both may the employer process the data."],
      ["The limit", "Only what is needed, such as how to reach the employee, the (care) address, the expected duration, current agreements, whether the employee falls under a safety-net scheme and whether there is an accident at work or a liable third party. According to the Autoriteit Persoonsgegevens (the Dutch data protection authority), the employer does not record the diagnosis, not even with consent. Medical information is for the company doctor."]
    ] }
  ];
  var MELD_ADRES = "jz@vcsw.nl";

  /* ---------- State ---------- */
  var S, timer = null;
  function fresh() {
    return { screen: "brief", sit: 0, shield: 100, score: 0, crystals: [], picks: {}, memos: [], earthOpen: [-1, 0], earthStep: 0,
      lock: { assign: {}, attempts: 0, firstCorrect: null, solved: false, revealed: false, left: LOCK_SECONDS, timeout: false, wrong: {}, msg: null,
        sel: DOSSIERS[0].id, dirty: true, given: 0, view: 0 } };
  }
  S = fresh();

  var stage = document.getElementById("stage");
  var STEPS = ["Briefing", "Shift", "Airlock", "Debriefing", "Back on Earth"];

  function hit(n) { S.shield = Math.max(0, S.shield - n); }
  function hasCrystal(n) { return S.crystals.indexOf(n) !== -1; }
  function isLock() { return S.screen === "lockstart" || S.screen === "lock"; }
  function pct() { return Math.round(S.score / MAX * 100); }
  function plural(n, one, many) { return n + " " + (n === 1 ? one : many); }

  /* De schil leest hier de stand van het level uit. */
  window.orionStatus = function () {
    var done = S.screen === "debrief" || S.screen === "earth";
    return {
      score: S.score, max: MAX, shield: S.shield,
      crystals: S.crystals.length, crystalsMax: CRYSTALS_MAX,
      steps: STEPS.slice(),
      step: S.screen === "brief" ? 0 : S.screen === "sit" ? 1 : isLock() ? 2 : S.screen === "debrief" ? 3 : 4,
      done: done, passed: done ? pct() >= 70 : null, pct: done ? pct() : null
    };
  };

  function hud() {
    document.body.setAttribute("data-screen", S.screen);
    stage.setAttribute("aria-live", isLock() ? "off" : "polite");
    document.getElementById("shieldText").textContent = S.shield + "%";
    var f = document.getElementById("shieldFill");
    f.style.width = S.shield + "%";
    f.className = "vcsw-progress-fill" + (S.shield < 50 ? " error" : S.shield < 80 ? " warning" : "");
    document.getElementById("scoreText").textContent = S.score + " / " + MAX;
    document.getElementById("crystalText").textContent = S.crystals.length + " / " + CRYSTALS_MAX;
    var n = SITS.length, labels = ["Briefing"].concat(SITS.map(function (s, i) { return "Shift " + (i + 1); }), ["Airlock", "Debriefing", "Back on Earth"]);
    var cur = S.screen === "brief" ? 0 : S.screen === "sit" ? 1 + S.sit : isLock() ? n + 1 : S.screen === "debrief" ? n + 2 : n + 3;
    document.getElementById("steps").innerHTML = labels.map(function (l, i) {
      var cls = i < cur ? "done" : i === cur ? "now" : "";
      return '<li class="' + cls + '"' + (i === cur ? ' aria-current="step"' : "") + ">" + (i < cur ? icon("check") : "") + l + "</li>";
    }).join("");
  }

  /* Tekent het scherm opnieuw en zet de focus terug: op het gevraagde element, anders op hetzelfde onderdeel als voor het tekenen. */
  var lastScreen = null;
  function show(html, focusSel, cls) {
    var a = document.activeElement, had = !!a && stage.contains(a), fk = had ? a.getAttribute("data-fk") : null;
    stage.innerHTML = '<div class="screen' + (cls ? " " + cls : "") + '" tabindex="-1">' + html + "</div>";
    hud();
    var t = null;
    if (focusSel) t = stage.querySelector(focusSel);
    if (!t && fk && lastScreen === S.screen) t = stage.querySelector('[data-fk="' + fk + '"]:not([disabled])');
    if (!t && had) t = stage.querySelector(".screen");
    if (t) t.focus({ preventScroll: true });
    if (lastScreen !== S.screen) { lastScreen = S.screen; window.scrollTo(0, 0); }
  }

  function verdictBadge(r) {
    if (r === "goed") return '<span class="vcsw-badge success">' + icon("check") + "Right, +10</span>";
    if (r === "half") return '<span class="vcsw-badge warning">Partly right, +' + POINTS.half + "</span>";
    return '<span class="vcsw-badge danger">Wrong, 0 points</span>';
  }
  function alertBox(kind, ic, title, text) {
    return '<div class="vcsw-alert ' + kind + '">' + icon(ic) + '<div><p class="vcsw-alert-title">' + title + '</p><p class="vcsw-alert-text">' + text + "</p></div></div>";
  }
  function chip(text, ic, cls) { return '<span class="chip' + (cls ? " " + cls : "") + '">' + (ic ? icon(ic) : "") + text + "</span>"; }
  function vak(id) { return VAKKEN.filter(function (v) { return v.id === id; })[0]; }
  function gIcon(id) { return '<span class="g-ic g-' + id + '">' + icon(GROND[id].ic) + "</span>"; }
  function facts(rows) {
    return '<ul class="facts">' + rows.filter(Boolean).map(function (r) {
      return "<li" + (r[3] ? ' class="' + r[3] + '"' : "") + '><span class="f-ic ' + r[0] + '">' + icon(r[1]) + "</span><span>" + r[2] + "</span></li>";
    }).join("") + "</ul>";
  }

  /* ---------- Schermen ---------- */
  function renderBrief() {
    show(
      "<h1>The passenger module</h1>" +
      '<p class="lead">You learn why the station may process a BSN, an address and absence data, and where the limit is.</p>' +
      speech("aria", "The new colonists are on board and some have become crew members of Orion. Lieutenant Mira keeps their administration, with BSNs, addresses, passport copies and sickness reports. For everything you do with that, you need a reason the law recognises. That is called a legal basis. At every step, ask yourself why the station may do this, and for what.") +
      '<dl class="vcsw-dl" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">' +
      "<div><dt>Shift</dt><dd>Five situations with three choices each. Right is 10 points, partly right " + POINTS.half + ".</dd></div>" +
      "<div><dt>Airlock</dt><dd>Give ten pieces of data in the cryo archive the right legal basis within five minutes.</dd></div>" +
      "<div><dt>Passed</dt><dd>At 70 percent of the points or more you become Lieutenant.</dd></div></dl>" +
      '<div class="actions"><button class="vcsw-button lg" id="go">Start the shift' + icon("next") + "</button></div>",
      null, "title-screen"
    );
    document.getElementById("go").onclick = function () { S.screen = "sit"; S.sit = 0; render(); };
  }

  function renderSit() {
    var s = SITS[S.sit], pick = S.picks[S.sit];
    var dienst = '<div class="chips">' + chip("Shift " + (S.sit + 1) + " of " + SITS.length) + "</div>";
    /* Na een antwoord staan de titel en het label op één regel, zoals in het vrachtdok */
    var html = pick ? '<div class="titled rij"><h2>' + esc(s.title) + "</h2>" + dienst + "</div>" : '<div class="titled">' + dienst + "<h2>" + esc(s.title) + "</h2></div>";
    if (s.intro) html += "<p>" + esc(s.intro) + "</p>";
    html += speech(s.who, s.say);
    var buttons = ordered(S.sit, s.opts).map(function (o, n) {
      var cls = "option" + (pick ? (pick === o.k ? " picked" : " dim") : "");
      return { k: o.k, html: '<button class="' + cls + '" data-k="' + o.k + '"' + (pick ? " disabled" : "") + '><span class="key" aria-hidden="true">' + "ABC"[n] + "</span><span><span class=\"vcsw-sr-only\">Option " + "ABC"[n] + ". </span>" + esc(o.t) +
        (pick === o.k ? '<span class="verdict">' + verdictBadge(o.r) + "</span>" : "") + "</span></button>" };
    });
    if (!pick) {
      html += '<div class="options" role="group" aria-label="Choose your answer">' + buttons.map(function (b) { return b.html; }).join("") + "</div>";
    } else {
      /* Na een antwoord: jouw antwoord blijft staan, de andere twee klappen in achter één regel */
      var others = buttons.filter(function (b) { return b.k !== pick; });
      html += '<div class="options answered" role="group" aria-label="Your answer">' + buttons.filter(function (b) { return b.k === pick; })[0].html +
        '<details class="opts-more"><summary data-fk="opts-more">' + icon("down") + "<span>The other " + (others.length === 2 ? "two" : others.length) + " answers</span>" +
        '<span class="sum-more"><span class="when-closed">Show</span><span class="when-open">Hide</span></span></summary>' +
        '<div class="opts-more-list">' + others.map(function (b) { return b.html; }).join("") + "</div></details></div>";
    }
    if (pick) {
      var o = s.opts.filter(function (x) { return x.k === pick; })[0], after = [];
      html += '<div class="feedback">' + speechDuo(s.who, o.reactie, (o.r === "goed" ? "Right. " : o.r === "half" ? "Partly right. " : "Wrong. ") + o.uitleg);
      if (s.crystal && s.crystal.on === pick) {
        after.push(["gem", "gem", "<strong>Data crystal " + esc(s.crystal.name) + ".</strong> " + esc(s.crystal.desc)]);
      } else if (s.crystal) {
        after.push(["none", "gem", "No data crystal for this choice. In the airlock, each crystal is one hint from ARIA at no cost."]);
      }
      if (o.memo) after.push(["memo", "bell", "<strong>ARIA remembers this choice.</strong> It comes back in the final mission."]);
      if (after.length) html += afterList(after);
      html += '</div><div class="actions"><button class="vcsw-button lg" id="next">' + (S.sit < SITS.length - 1 ? "Next situation" : "To the airlock") + icon("next") + "</button></div>";
    }
    show(html, null, pick ? "answered" : "");
    if (!pick) {
      stage.querySelectorAll(".option").forEach(function (b) {
        b.onclick = function () { choose(b.getAttribute("data-k")); };
      });
    } else {
      document.getElementById("next").onclick = function () {
        if (S.sit < SITS.length - 1) { S.sit++; } else { S.screen = "lockstart"; }
        render();
      };
    }
  }

  function choose(k) {
    var s = SITS[S.sit], o = s.opts.filter(function (x) { return x.k === k; })[0];
    S.picks[S.sit] = k;
    S.score += POINTS[o.r];
    hit(SHIELD_HIT[o.r]);
    if (s.crystal && s.crystal.on === k && !hasCrystal(s.crystal.name)) S.crystals.push(s.crystal.name);
    if (o.memo && S.memos.indexOf(o.memo) === -1) S.memos.push(o.memo);
    render();
  }

  /* Luchtsluis: het cryo-archief */
  function startTimer() {
    stopTimer();
    timer = setInterval(function () {
      if (S.screen !== "lock" || S.lock.solved || S.lock.revealed) return stopTimer();
      S.lock.left = Math.max(0, S.lock.left - 1);
      var t = document.getElementById("timer");
      if (t) { t.querySelector("span").textContent = fmt(S.lock.left); t.classList.toggle("low", S.lock.left <= 60); }
      if (S.lock.left === 0 && !S.lock.timeout) { S.lock.timeout = true; hit(10); S.lock.msg = "timeout"; stopTimer(); render(); }
    }, 1000);
  }
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
  function fmt(n) { return Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0"); }

  /* Startkaart: het doel, hoe je scoort, wat een fout kost, en één startknop */
  function renderLockStart() {
    var n = S.crystals.length;
    show(
      '<div class="titled"><div class="chips">' + chip("Airlock", "unlock") + chip(plural(LOCK_SECONDS / 60, "minute", "minutes"), "clock", "calm-hide") + chip("Ten drawers", "archive") + "</div>" +
      '<h2 class="h-md">The cryo archive</h2>' +
      '<p class="start-goal">Give each of the ten pieces of data in the archive the basis on which the station may hold it, and erase what has no basis.</p></div>' +
      '<div class="o-card"><h3>The five bases</h3><dl class="gronden-uitleg">' + VAKKEN.map(function (v) {
        return "<div>" + gIcon(v.id) + "<dt>" + v.label + "</dt><dd>" + v.desc + '</dd><dd class="art">' + v.art + "</dd></div>";
      }).join("") + "</dl></div>" +
      '<div class="two"><div class="o-card"><h3>How you score</h3>' + facts([
        ["ok", "check", "Each drawer that is right at your first check is worth " + DOSSIER_POINTS + " points"],
        ["blue", "unlock", "The airlock opens when all ten drawers are right"],
        ["gold", "gem", n ? "You earned " + plural(n, "crystal", "crystals") + ". Each crystal is one hint from ARIA at no cost" : "You earned no crystals, so a hint from ARIA costs shield"]
      ]) + '</div><div class="o-card"><h3>What a mistake costs</h3>' + facts([
        ["bad", "shield", "A new attempt costs 5 percent shield"],
        ["gold", "bulb", "A hint without a crystal costs " + CLUE_COST + " percent shield"],
        ["blue", "clock", "If time runs out, that costs 10 percent shield and you just finish the airlock", "calm-hide"],
        ["blue", "eye", "After two attempts you may see the solution"]
      ]) + "</div></div>" +
      '<div class="actions"><button class="vcsw-button lg start" id="startLock">Start the airlock' + icon("next") + "</button></div>"
    );
    document.getElementById("startLock").onclick = function () { S.screen = "lock"; startTimer(); render(); };
  }

  function dossier(id) { return DOSSIERS.filter(function (d) { return d.id === id; })[0]; }
  /* De volgende lade zonder keuze. Is die er niet, dan de volgende lade die na controle fout bleek. Anders blijft de lade open. */
  function nextLade(from) {
    var L = S.lock, i = DOSSIERS.indexOf(dossier(from)), n = DOSSIERS.length, k, d;
    for (k = 1; k < n; k++) { d = DOSSIERS[(i + k) % n]; if (!L.assign[d.id]) return d.id; }
    for (k = 1; k < n; k++) { d = DOSSIERS[(i + k) % n]; if (L.wrong[d.id]) return d.id; }
    return from;
  }

  function renderLock(focusSel) {
    var L = S.lock, done = L.solved || L.revealed;
    var counts = {}; VAKKEN.forEach(function (v) { counts[v.id] = 0; });
    Object.keys(L.assign).forEach(function (id) { counts[L.assign[id]]++; });
    var nSet = Object.keys(L.assign).length, all = nSet === DOSSIERS.length;
    var free = S.crystals.length, used = Math.min(L.given, free), cluesLeft = CLUES.length - L.given, cost = L.given < free ? 0 : CLUE_COST;
    var cur = dossier(L.sel), i;

    /* ARIA met het doel, en de ene knop voor een aanwijzing */
    var html = '<div class="aria-card"><span class="vcsw-avatar av-aria" aria-hidden="true">A</span><div class="aria-body"><div class="aria-who">ARIA <span>on-board computer</span></div><p class="aria-text">' + GOAL + "</p></div>";
    if (!done) {
      html += '<div class="ask"><button type="button" class="vcsw-button outline" id="ask" data-fk="ask"' + (cluesLeft ? "" : " disabled") + ">" + (cluesLeft ? "Ask ARIA for a hint" : "All hints given") + icon("bulb") + "</button>" +
        (cluesLeft ? (cost ? chip("The next one costs " + cost + " percent shield", "shield", "gold") : chip("The next one is free", "gem", "green")) : "") + "</div>";
    }
    html += "</div>";

    /* De aanwijzing staat in de rechterkolom boven de open lade, waar naast de kast ruimte over is. Zo past de sluis met aanwijzing in het paneel. */
    var clueHtml = "";
    if (L.given) {
      var c = CLUES[L.view], html0 = html;
      html = "";
      html += '<div class="clue-say" id="clueSay" tabindex="-1"><p><span class="vcsw-sr-only">Hint from ARIA. </span><strong>' + esc(c.title) + ".</strong> " + esc(c.text) + "</p>";
      if (L.given > 1) {
        html += '<div class="pager"><button type="button" id="cluePrev" data-fk="cluePrev" aria-label="Previous hint"' + (L.view === 0 ? " disabled" : "") + ">" + icon("left") + "</button>" +
          "<span>" + (L.view + 1) + " of " + L.given + "</span>" +
          '<button type="button" id="clueNext" data-fk="clueNext" aria-label="Next hint"' + (L.view >= L.given - 1 ? " disabled" : "") + ">" + icon("right") + "</button></div>";
      }
      html += "</div>";
      clueHtml = html; html = html0;
    }

    /* Eén regel: de naam van de sluis, hoeveel gekozen, de kristallen, en rechts de klok */
    var gems = "";
    for (i = 0; i < free; i++) gems += '<span class="gem' + (i < used ? " used" : "") + '">' + icon("gem") + "</span>";
    html += '<div class="lockbar"><h2 class="lock-title">The cryo archive</h2>' +
      (L.solved ? chip("Airlock open", "unlock", "green") : L.revealed ? chip("Solution shown", "eye") : chip(nSet + " of " + DOSSIERS.length + " chosen", "check")) +
      '<span class="chip neutral">' + gems + (free ? used + " of " + plural(free, "crystal", "crystals") + " used" : "No crystals earned") + "</span>" +
      '<div class="timer' + (L.left <= 60 ? " low" : "") + '" id="timer" role="timer" aria-label="Time remaining">' + icon("clock") + "<span>" + fmt(L.left) + "</span></div></div>";

    /* Links de kast met tien lades, rechts de lade die open is */
    html += '<div class="kast-grid"><div class="kast" role="group" aria-labelledby="kastTitle"><h3 class="vcsw-sr-only" id="kastTitle">The ten drawers</h3>';
    DOSSIERS.forEach(function (d) {
      var a = L.assign[d.id], good = a === d.ans, wrong = !done && L.wrong[d.id], open = d.id === L.sel;
      var mark, line, cls = "lade" + (open ? " open" : "");
      if (done) {
        cls += good ? " ok" : " wrong";
        mark = '<span class="lade-mark ' + (good ? "ok" : "bad") + '">' + (good ? "Right" : "Wrong") + icon(good ? "ok" : "bad") + "</span>";
        line = '<span class="lade-grond g-' + d.ans + '">' + (good ? "" : '<span class="vcsw-sr-only">Right basis: </span>') + vak(d.ans).label + "</span>";
      } else if (wrong) {
        cls += " wrong";
        mark = '<span class="lade-mark bad">Wrong' + icon("bad") + "</span>";
        line = '<span class="lade-grond g-' + a + '">' + vak(a).label + "</span>";
      } else if (a) {
        mark = '<span class="lade-mark g-' + a + '">' + icon(GROND[a].ic) + "</span>";
        line = '<span class="lade-grond g-' + a + '">' + vak(a).label + "</span>";
      } else {
        mark = '<span class="lade-mark"><span class="dash"></span></span>';
        line = '<span class="lade-grond none">Still to choose</span>';
      }
      html += '<button type="button" class="' + cls + '" data-lade="' + d.id + '" data-fk="lade-' + d.id + '" aria-controls="openLade"' + (open ? ' aria-current="true"' : "") + ">" +
        '<span class="lade-top"><span class="lade-id"><span class="vcsw-sr-only">Drawer </span>' + d.id + '<span class="vcsw-sr-only">, ' + esc(d.name) + ". </span></span>" + mark + "</span>" +
        '<span class="lade-what">' + esc(d.what) + '<span class="vcsw-sr-only">. </span></span>' + line + "</button>";
    });
    html += "</div>";

    var a = L.assign[cur.id], curWrong = !done && L.wrong[cur.id];
    html += '<div class="lade-kolom">' + clueHtml + '<section class="open-lade" id="openLade" tabindex="-1" aria-labelledby="openTitle">' +
      '<h3 id="openTitle">' + esc(cur.what) + "</h3>" +
      '<p class="open-meta">Drawer ' + cur.id + ", " + esc(cur.name) + "</p>" +
      '<p class="open-ctx">' + esc(cur.ctx) + ".</p>";
    if (!done) {
      html += curWrong ? '<p class="open-kies bad">' + icon("bad") + "This basis is not right. Choose another.</p>" : '<p class="open-kies">Choose the basis</p>';
      html += '<div class="gronden" role="group" aria-label="Basis for ' + esc(cur.what) + ", " + esc(cur.name) + '">' + VAKKEN.map(function (v) {
        var on = a === v.id;
        return '<button type="button" class="grond' + (on && curWrong ? " wrong" : "") + '" data-grond="' + v.id + '" data-fk="grond-' + v.id + '" aria-pressed="' + on + '">' +
          '<span class="radio" aria-hidden="true"></span>' + gIcon(v.id) +
          '<span class="grond-txt"><span class="grond-label">' + v.label + '</span><span class="grond-desc">' + GROND[v.id].kort + "</span></span></button>";
      }).join("") + "</div>";
    } else {
      var good = a === cur.ans;
      html += '<dl class="open-result"><div><dt>Your choice</dt><dd>' + (a ? gIcon(a) + vak(a).label : "No choice") +
        '<span class="tag ' + (good ? "ok" : "bad") + '">' + icon(good ? "check" : "x") + (good ? "Right" : "Wrong") + "</span></dd></div>" +
        (good ? "" : "<div><dt>Right basis</dt><dd>" + gIcon(cur.ans) + vak(cur.ans).label + "</dd></div>") + "</dl>" +
        '<p class="open-why">' + esc(cur.why) + "</p>";
    }
    html += "</section></div></div>";

    /* De knoppen, met ernaast wat er aan de hand is */
    var msg;
    if (L.solved) msg = ["ok", "ok", "Airlock code " + VAKKEN.map(function (v) { return counts[v.id]; }).join(" ") + ". The airlock opens. Every piece of data has the right legal basis, and whatever has no legal basis goes."];
    else if (L.revealed) msg = ["", "eye", "Solution shown. Each drawer shows the right basis with an explanation. The airlock has been opened manually."];
    else if (L.msg === "timeout") msg = ["warn", "warn", "Time is up. Your shield loses 10 percent. Just finish the airlock."];
    else if (L.msg === "wrong") { var n = Object.keys(L.wrong).length; msg = ["bad", "bad", (n === 1 ? "1 drawer has" : n + " drawers have") + " the wrong basis. Change " + (n === 1 ? "it" : "them") + ". A new attempt costs 5 percent shield."]; }
    else if (!all) msg = ["", "", "Possible once all ten drawers have a basis."];
    else msg = ["", "", L.attempts ? "Check again. This attempt costs 5 percent shield." : "All ten drawers have a basis."];

    html += '<div class="lock-actions">';
    if (!done) {
      html += '<button type="button" class="vcsw-button lg" id="check" data-fk="check"' + (all && L.dirty ? "" : " disabled") + ">Open the airlock" + icon("unlock") + "</button>";
      if (L.attempts >= 2) html += '<button type="button" class="vcsw-button outline lg" id="reveal" data-fk="reveal">' + icon("eye") + "Show the solution</button>";
    } else {
      html += '<button type="button" class="vcsw-button lg" id="toDebrief" data-fk="toDebrief">To the debriefing' + icon("next") + "</button>";
    }
    html += '<p class="lock-msg ' + msg[0] + '" role="status">' + (msg[1] ? icon(msg[1]) : "") + "<span>" + msg[2] + "</span></p></div>";

    show(html, focusSel);

    stage.querySelectorAll("[data-lade]").forEach(function (b) {
      b.onclick = function () { L.sel = b.getAttribute("data-lade"); renderLock('[data-fk="lade-' + L.sel + '"]'); };
    });
    stage.querySelectorAll("[data-grond]").forEach(function (b) {
      b.onclick = function () {
        var id = L.sel, v = b.getAttribute("data-grond");
        L.assign[id] = v;
        L.dirty = true;
        delete L.wrong[id];
        if (L.msg === "timeout" || (L.msg === "wrong" && !Object.keys(L.wrong).length)) L.msg = null;
        L.sel = nextLade(id);
        renderLock(L.sel === id ? '[data-fk="grond-' + v + '"]' : "#openLade");
      };
    });
    var ask = document.getElementById("ask");
    if (ask) ask.onclick = function () {
      if (L.given >= CLUES.length) return;
      if (L.given >= S.crystals.length) hit(CLUE_COST);
      L.view = L.given;
      L.given++;
      renderLock("#clueSay");
    };
    var p = document.getElementById("cluePrev"), nx = document.getElementById("clueNext");
    if (p) p.onclick = function () { L.view = Math.max(0, L.view - 1); renderLock(L.view === 0 ? "#clueNext" : null); };
    if (nx) nx.onclick = function () { L.view = Math.min(L.given - 1, L.view + 1); renderLock(L.view >= L.given - 1 ? "#cluePrev" : null); };
    var c2 = document.getElementById("check");
    if (c2) c2.onclick = function () { checkLock(); renderLock(S.lock.solved ? "#toDebrief" : "#openLade"); };
    var r = document.getElementById("reveal");
    if (r) r.onclick = function () { L.revealed = true; L.msg = null; L.wrong = {}; stopTimer(); renderLock("#openLade"); };
    var t = document.getElementById("toDebrief");
    if (t) t.onclick = function () { S.screen = "debrief"; render(); };
  }

  /* Punten per dossier alleen bij de eerste controle. Elke controle daarna kost 5 procent schild. */
  function checkLock() {
    var L = S.lock, wrong = {}, correct = 0, first = null;
    DOSSIERS.forEach(function (d) { if (L.assign[d.id] === d.ans) correct++; else { wrong[d.id] = true; if (!first) first = d.id; } });
    if (L.firstCorrect === null) { L.firstCorrect = correct; S.score += correct * DOSSIER_POINTS; }
    else hit(5);
    L.attempts++;
    L.dirty = false;
    if (correct === DOSSIERS.length) { L.solved = true; L.wrong = {}; L.msg = null; stopTimer(); }
    else { L.wrong = wrong; L.msg = "wrong"; L.sel = first; }
  }

  function renderDebrief() {
    var p = pct(), passed = p >= 70;
    var html = "<h2>" + (passed ? "Level passed. You are now Lieutenant." : "Not passed yet") + "</h2>";
    html += '<div class="vcsw-stats cols-3"><div class="vcsw-stat"><span class="vcsw-stat-label">Score</span><span class="vcsw-stat-value">' + p + '%</span><span class="vcsw-stat-note">' + S.score + " of " + MAX + ' points</span></div>' +
      '<div class="vcsw-stat"><span class="vcsw-stat-label">Shield strength</span><span class="vcsw-stat-value">' + S.shield + '%</span><span class="vcsw-stat-note">trust on board</span></div>' +
      '<div class="vcsw-stat"><span class="vcsw-stat-label">Data crystals</span><span class="vcsw-stat-value">' + S.crystals.length + '</span><span class="vcsw-stat-note">of ' + CRYSTALS_MAX + ' in this level</span></div></div>';

    html += speech("aria", passed
      ? "Good work, Lieutenant. You now know why the station may hold a BSN, an address or a sickness report, and where the limit is."
      : "You have less than 70 percent. Play the shift again. In the real game you then get different situations.");

    /* Twee kolommen, zodat de debriefing in het paneel past: links je keuzes en je inventaris, rechts de regels en wat ARIA onthoudt */
    html += '<div class="debrief-grid"><div class="debrief-col">';
    html += "<div><h3>Your choices</h3><ul class=\"result-list\">";
    SITS.forEach(function (s, i) {
      var o = s.opts.filter(function (x) { return x.k === S.picks[i]; })[0];
      if (!o) { html += "<li><span>" + (i + 1) + ". " + esc(s.title) + '</span><span class="vcsw-badge neutral">Not played</span></li>'; return; }
      html += "<li><span>" + (i + 1) + ". " + esc(s.title) + " <span style=\"color:var(--vcsw-text-muted)\">(" + "ABC"[S.ord && S.ord[i] ? S.ord[i].indexOf(s.opts.indexOf(o)) : s.opts.indexOf(o)] + ")</span></span>" + verdictBadge(o.r) + "</li>";
    });
    var lc = S.lock.firstCorrect || 0;
    html += "<li><span>Cryo archive, first attempt</span><span class=\"vcsw-badge " + (lc === DOSSIERS.length ? "success" : lc >= 7 ? "warning" : "danger") + "\">" + lc + " of " + DOSSIERS.length + " right, +" + lc * DOSSIER_POINTS + "</span></li></ul></div>";

    if (S.crystals.length) html += '<div><h3>Your inventory</h3><div class="crystals">' + S.crystals.map(function (c) { return '<span class="vcsw-badge">' + icon("gem") + esc(c) + "</span>"; }).join("") + "</div></div>";
    html += '</div><div class="debrief-col">';

    html += "<div><h3>Three core rules</h3><ol class=\"rules\">" + RULES.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ol></div>";

    if (S.memos.length) {
      html += '<div><h3>ARIA remembers</h3><p class="memo-intro">In the final mission a subject access request comes in. The player then finds these traces again and must report them.</p><ul class="result-list">' +
        S.memos.map(function (m) { return "<li><span>" + esc(m) + '</span><span class="vcsw-badge warning">Final mission</span></li>'; }).join("") + "</ul></div>";
    }
    html += "</div></div>";

    html += '<div class="actions">' + (passed ? "" : '<button class="vcsw-button outline lg" id="again">' + icon("refresh") + "Play again</button>") +
      '<button class="vcsw-button lg" id="earth">Back on Earth' + icon("next") + "</button></div>";
    show(html, null, "debrief");
    var a = document.getElementById("again");
    if (a) a.onclick = restart;
    document.getElementById("earth").onclick = function () { S.screen = "earth"; render(); };
  }

  function bar(value, cls, mark) {
    return '<div class="bar" aria-hidden="true"><div class="bar-fill ' + cls + '" style="width:' + Math.max(0, Math.min(100, value)) + '%"></div>' + (mark ? '<span class="bar-mark" style="left:' + mark + '%"></span>' : "") + "</div>";
  }

  /* Terug op aarde in twee delen, zodat elk deel in het paneel past: eerst de regels, dan melden en de uitslag. */
  function renderEarth(focusSel) {
    var p = pct(), passed = p >= 70, step = S.earthStep;
    var html = '<div class="titled"><h2 class="h-md">What this means for your work at VCSW</h2>' +
      (step === 0 ? "<p>At VCSW you work every day with BSNs, addresses and absence data of clients' employees. The same rules apply there.</p>" : "") + "</div>";

    if (step === 0) {
      html += '<div class="two earth-lists">' + EARTH.map(function (list, li) {
        return '<div class="o-card"><h3>' + list.title + '</h3><div class="acc">' + list.items.map(function (it, ii) {
          var open = S.earthOpen[li] === ii, id = "acc-" + li + "-" + ii;
          return '<div class="acc-item' + (open ? " open" : "") + '"><h4><button type="button" data-acc="' + li + "-" + ii + '" data-fk="' + id + '" id="' + id + '-b" aria-expanded="' + open + '" aria-controls="' + id + '">' +
            "<span>" + it[0] + "</span>" + icon("down") + "</button></h4>" +
            '<div class="acc-body" id="' + id + '" role="region" aria-labelledby="' + id + '-b"' + (open ? "" : " hidden") + "><p>" + it[1] + "</p></div></div>";
        }).join("") + "</div>" + (list.note ? '<p class="acc-note">' + list.note + "</p>" : "") + "</div>";
      }).join("") + "</div>" +
        '<div class="actions"><button type="button" class="vcsw-button lg" id="earthNext" data-fk="earthNext">On to reporting and your result' + icon("next") + "</button></div>";
    } else {
      html += '<div class="o-card meld"><div><h3>In doubt or an incident? Report it</h3><p>To the security officer, the privacy officer or by email.</p></div>' +
        '<span class="route">' + MELD_ADRES + "</span>" +
        '<button type="button" class="vcsw-button outline lg" id="copy" data-fk="copy">Copy address' + icon("copy") + '</button><span class="vcsw-sr-only" role="status" id="copyStatus"></span></div>';

      html += '<div class="o-card uitslag"><div class="uitslag-head"><h3>Result level 2</h3>' +
        (passed ? chip("Passed", "check", "green") : chip("Not passed yet", "", "gold")) + "</div>" +
        '<div class="uitslag-stats">' +
        '<div><p class="u-label">Score</p><p class="u-value">' + S.score + " of " + MAX + " points</p>" + bar(p, "blue", 70) + '<p class="u-note">' + p + " percent. You " + (passed ? "needed" : "need") + " 70 percent.</p></div>" +
        '<div><p class="u-label">Shield</p><p class="u-value">' + S.shield + " percent</p>" + bar(S.shield, S.shield < 80 ? "gold" : "green") + '<p class="u-note">The shield does not count towards passing. It shows how confidently you played.</p></div>' +
        '<div><p class="u-label">Crystals</p><p class="u-value">' + S.crystals.length + " of " + CRYSTALS_MAX + "</p>" + bar(S.crystals.length / CRYSTALS_MAX * 100, "gold") + '<p class="u-note">In the airlock, each crystal is one hint at no cost.</p></div>' +
        "</div>" +
        '<div class="actions"><button type="button" class="vcsw-button lg" id="again" data-fk="again">Play level 2 again' + icon("refresh") + "</button>" +
        '<button type="button" class="vcsw-button outline lg" id="earthBack" data-fk="earthBack">' + icon("left") + "Back to the rules</button></div></div>";
    }

    show(html, focusSel);

    stage.querySelectorAll("[data-acc]").forEach(function (b) {
      b.onclick = function () {
        var k = b.getAttribute("data-acc").split("-"), li = +k[0], ii = +k[1];
        S.earthOpen[li] = S.earthOpen[li] === ii ? -1 : ii;
        renderEarth('[data-acc="' + li + "-" + ii + '"]');
      };
    });
    var nx = document.getElementById("earthNext"), bk = document.getElementById("earthBack"), cp = document.getElementById("copy"), ag = document.getElementById("again");
    if (nx) nx.onclick = function () { S.earthStep = 1; renderEarth(".screen"); window.scrollTo(0, 0); };
    if (bk) bk.onclick = function () { S.earthStep = 0; renderEarth(".screen"); window.scrollTo(0, 0); };
    if (ag) ag.onclick = restart;
    if (cp) cp.onclick = function () {
      var btn = this, status = document.getElementById("copyStatus");
      function done(ok) {
        btn.innerHTML = (ok ? "Copied" : "Copying did not work") + icon(ok ? "check" : "copy");
        status.textContent = ok ? "The address " + MELD_ADRES + " has been copied." : "Copying did not work. The address is " + MELD_ADRES + ".";
        setTimeout(function () { if (document.body.contains(btn)) btn.innerHTML = "Copy address" + icon("copy"); }, 2500);
      }
      function fallback() {
        var ta = document.createElement("textarea"), ok = false;
        ta.value = MELD_ADRES; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
        document.body.removeChild(ta); btn.focus({ preventScroll: true });
        done(ok);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(MELD_ADRES).then(function () { done(true); }, fallback);
      else fallback();
    };
  }

  function restart() { stopTimer(); S = fresh(); render(); window.scrollTo(0, 0); }

  function render() {
    if (S.screen === "brief") renderBrief();
    else if (S.screen === "sit") renderSit();
    else if (S.screen === "lockstart") renderLockStart();
    else if (S.screen === "lock") renderLock();
    else if (S.screen === "debrief") renderDebrief();
    else renderEarth();
  }

  /* ---------- Testsprong: ?scherm=briefing|dienst|sluisstart|sluis|debriefing|aarde|uitslag ----------
     Extra: nr=1..5 bij dienst, kristallen=0..5, voorbeeld=goed|fout voor een ingevulde stand. */
  function jump() {
    var q;
    try { q = new URLSearchParams(window.location.search); } catch (e) { return; }
    var naam = (q.get("scherm") || "").toLowerCase(), vb = q.get("voorbeeld");
    var map = { briefing: "brief", dienst: "sit", sluisstart: "lockstart", sluis: "lock", debriefing: "debrief", aarde: "earth", uitslag: "earth" };
    if (!map[naam]) return;
    S.screen = map[naam];
    if (naam === "uitslag") S.earthStep = 1;
    if (S.screen === "brief") return;
    var upto = S.screen === "sit" ? Math.max(1, Math.min(SITS.length, parseInt(q.get("nr"), 10) || 1)) - 1 : SITS.length;
    S.sit = Math.min(upto, SITS.length - 1);
    if (vb === "goed" || vb === "fout") {
      SITS.slice(0, upto).forEach(function (s, i) {
        var want = vb === "goed" || i % 2 === 0 ? "goed" : "fout", o = s.opts.filter(function (x) { return x.r === want; })[0];
        S.picks[i] = o.k; S.score += POINTS[o.r]; hit(SHIELD_HIT[o.r]);
        if (s.crystal && s.crystal.on === o.k) S.crystals.push(s.crystal.name);
        if (o.memo && S.memos.indexOf(o.memo) === -1) S.memos.push(o.memo);
      });
    }
    if (q.get("kristallen") !== null) {
      var k = Math.max(0, Math.min(CRYSTALS_MAX, parseInt(q.get("kristallen"), 10) || 0));
      S.crystals = SITS.filter(function (s) { return s.crystal; }).slice(0, k).map(function (s) { return s.crystal.name; });
    }
    if ((S.screen === "debrief" || S.screen === "earth") && vb) {
      DOSSIERS.forEach(function (d, i) { S.lock.assign[d.id] = vb === "goed" || i % 3 ? d.ans : (d.ans === "wet" ? "toe" : "wet"); });
      checkLock();
      if (!S.lock.solved) { S.lock.revealed = true; S.lock.msg = null; S.lock.wrong = {}; }
    }
    if (S.screen === "lock") startTimer();
  }

  jump();
  render();
})();
