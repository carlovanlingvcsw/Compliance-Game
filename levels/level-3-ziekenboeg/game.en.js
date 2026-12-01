/* Level 3: De medische ziekenboeg. Game logic and content of this level. */
(function () {
  "use strict";

  /* ---------- Icons (Lucide, outline) ---------- */
  var P = {
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    check: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    x: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
    right: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    left: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    tick: '<path d="M20 6 9 17l-5-5"/>',
    cross: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    clipboard: '<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>',
    medic: '<path d="M11 2a2 2 0 0 0-2 2v5H4a2 2 0 0 0-2 2v2c0 1.1.9 2 2 2h5v5c0 1.1.9 2 2 2h2a2 2 0 0 0 2-2v-5h5a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-5V4a2 2 0 0 0-2-2z"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    gem: '<path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/>',
    bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    dot: '<circle cx="12" cy="12" r="3"/>',
    grip: '<circle cx="9" cy="5" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="19" r="1"/>',
    undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/>'
  };
  function icon(name, cls) { return '<svg class="vcsw-icon' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + P[name] + '</svg>'; }
  var ARIA_FACE = '<svg class="ox-face" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="48" fill="#0c2f5f"/><ellipse cx="48" cy="50" rx="30" ry="24" fill="#e8eef6"/><ellipse cx="48" cy="50" rx="30" ry="24" fill="none" stroke="#8fa0b8" stroke-width="2"/><circle cx="48" cy="50" r="13" fill="#04142b"/><circle cx="48" cy="50" r="8" fill="#15aaff"/><circle cx="45" cy="47" r="2.5" fill="#fff"/><rect x="10" y="44" width="10" height="12" rx="4" fill="#8fa0b8"/><rect x="76" y="44" width="10" height="12" rx="4" fill="#8fa0b8"/><path d="M48 26v-9" stroke="#8fa0b8" stroke-width="3" stroke-linecap="round"/><circle cx="48" cy="15" r="3" fill="#ffb900"/></svg>';

  /* ---------- Characters ---------- */
  var PEOPLE = {
    aria: { name: "ARIA", initials: "AR", cls: "aria", role: "on-board computer" },
    vega: { name: "Captain Vega", initials: "KV", cls: "vega", role: "colony Nova Terra" },
    bram: { name: "Bram", initials: "BR", cls: "bram", role: "mechanic" },
    joran: { name: "Joran", initials: "JO", cls: "joran", role: "technician from Nova Terra" }
  };
  function say(who, text, extra) {
    var p = PEOPLE[who];
    var face = who === "aria" ? ARIA_FACE : '<span class="ox-av ' + p.cls + '" aria-hidden="true">' + p.initials + '</span>';
    return '<div class="ox-say">' + face +
      '<div class="ox-say-body"><div class="ox-say-who"><span class="ox-say-name">' + p.name + '</span><span class="ox-say-role">' + p.role + '</span>' + (extra || "") + '</div>' +
      '<p class="ox-say-text">' + text + '</p></div></div>';
  }

  /* ---------- Content (from the game design, level 3) ---------- */
  /* Velden van de ziekmelding. Gemengde volgorde, zodat de plek niet verraadt wat mag. */
  var SICK_FIELDS = [
    { q: "Communication channel and whereabouts during sickness", ok: true, why: "Needed to keep in touch" },
    { q: "What is the diagnosis", ok: false, why: "Only for the ship's doctor" },
    { q: "Expected length of the absence", ok: true, why: "Needed for the duty roster" },
    { q: "Does the crew member fall under a safety-net scheme", ok: true, why: "Needed for the right benefit" },
    { q: "What medication does the crew member use", ok: false, why: "Medical data" },
    { q: "Current tasks and appointments", ok: true, why: "Needed to hand over work" },
    { q: "Is it something psychological", ok: false, why: "An indirect question about the diagnosis is not allowed either" },
    { q: "Is the sickness the result of an accident on duty", ok: true, why: "Needed for reporting and insurance" },
    { q: "Is another ship liable, for example after a collision", ok: true, why: "Needed to recover damages" },
    { q: "What is the cause, for example homesickness for Earth", ok: false, why: "Counts as medical data" }
  ];

  /* Meerkeuzeregel van de privacy officer: per vraag één goed en één half goed antwoord, de rest fout maar aannemelijk.
     Antwoorden zijn ongeveer even lang en het goede antwoord staat niet steeds op dezelfde plek.
     Half goed geeft 3 van de 10 punten, zodat je met alleen half goede antwoorden het level niet haalt. De uitleg (why) zegt wat het half goede antwoord mist. */
  var CHOICE_SITUATIONS = [
    {
      id: "s2", title: "Situation 2: The curious captain",
      intro: say("vega", "What exactly is wrong with Joran? I need to know whether he is coming back.") +
        '<p class="mt-16">Joran told you in the canteen that he is burnt out.</p>',
      options: [
        { text: "“I can't say anything about that. For all your questions about Joran I refer you to the ship's doctor.”", grade: "half",
          why: "You rightly share nothing about his health. What you miss is that Vega is entitled to the expected duration for her planning. The ship's doctor only advises on what Joran can still do, not on what is wrong with him.",
          react: say("vega", "The ship's doctor? He won't tell me anything. I only want to know when I can put him back on the roster.") },
        { text: "“He told me himself that he is burnt out. Then you can already plan the harvest rotation differently.”", grade: "fout",
          why: "You share medical data without a legal basis, even though Joran told you voluntarily.",
          react: say("vega", "Burnt out? Then I can write him off for the harvest rotation. Good thing I know.") },
        { text: "“I don't share medical information. I can give you the expected duration, and the ship's doctor advises on what he can still do.”", grade: "goed",
          why: "You give Vega what she needs for her planning, and nothing about his health.",
          react: say("vega", "Hm. Give me that duration then, and make sure the ship's doctor's advice is with me today.") }
      ],
      flagOn: 1, flag: "joran"
    },
    {
      id: "s3", title: "Situation 3: The wrong channel",
      intro: '<p>A message appears in the module\'s general channel. It is a report from the ship\'s doctor with medical details about a crew member. It does not belong there.</p>' +
        '<div class="ox-card kanaal mt-16"><span class="ox-chip neutral">General channel of the medical bay</span><p><strong>Ship\'s doctor:</strong> Report crew member 0417, findings and treatment plan (attachment)</p></div>',
      options: [
        { text: "Do not spread it further, let the sender know it ended up in the wrong place and report it to ARIA.", grade: "goed",
          why: "You limit the damage and let the reporting desk assess whether it is a data breach.",
          react: say("aria", "Report received. I'll record it and have it assessed whether it is a data breach. Exactly right.") },
        { text: "Forward the report to the sector chief, so they can speak to the ship's doctor about the mistake.", grade: "fout",
          why: "That way you spread medical data even further. A manager should not see this report either, and every extra recipient makes the breach bigger.",
          react: say("aria", "Now the report is also in the sector chief's inbox. The breach has just grown by one recipient.") },
        { text: "Do not spread it further and ask the ship's doctor to remove the report from the channel quickly.", grade: "half",
          why: "You limit the damage, but you do not report it. Without a report to the reporting desk, nobody assesses whether it is a data breach, and it is not registered either.",
          react: say("aria", "The report is gone from the channel, good. But I have not received a report, so nobody assesses whether this is a data breach.") }
      ],
      crystal: { on: 0, name: "Received by mistake" }
    },
    {
      id: "s4", title: "Situation 4: The crew chat",
      intro: say("bram", "The new technician is on the register for adapted work. Just put that in the crew chat, then everyone can take it into account."),
      options: [
        { text: "Write nothing down, but mention it briefly to the whole crew at the morning briefing.", grade: "fout",
          why: "Sharing out loud is sharing too. Such a registration says something about someone's health and capacity to work and is sensitive.",
          react: say("bram", "Clever, then it's nowhere. Except in the head of the whole crew, of course.") },
        { text: "Only record it in the secure system, for those who need it for their task.", grade: "goed",
          why: "Only those who need the registration for their task can access it.",
          react: say("bram", "That works too. Then I don't have to remember who was and wasn't allowed to know.") },
        { text: "Not in the crew chat, but record it in the secure system that the whole crew can access.", grade: "half",
          why: "The secure system is the right place. What you miss is that only those who need the registration for their task may access it. The whole crew is not among them.",
          react: say("bram", "It's in. Everyone can look it up now, even the cook. Was that the idea?") }
      ],
      crystal: { on: 1, name: "Need to know" }
    }
  ];

  var HATCHES = [
    { id: "chef", name: "Sector chief", icon: "user", role: "Plans the work" },
    { id: "admin", name: "Crew administration", icon: "clipboard", role: "Handles benefits and the formal side" },
    { id: "arts", name: "Ship's doctor", icon: "medic", role: "The only one to get medical data" }
  ];
  function hatch(id) { return HATCHES.filter(function (h) { return h.id === id; })[0]; }
  /* De stukjes komen één voor één in beeld, in deze volgorde. Gemengd, zodat de volgorde niets verraadt. */
  var LOCK_ITEMS = [
    { t: "Expected back in two weeks", a: "chef" },
    { t: "Diagnosis: back injury", a: "arts" },
    { t: "Falls under a safety-net scheme", a: "admin" },
    { t: "Can do light work four hours a day", a: "chef" },
    { t: "Report from the physiotherapist", a: "arts" },
    { t: "Sickness report was made on time", a: "admin" },
    { t: "Medication list", a: "arts" },
    { t: "Absence is the result of an accident on duty", a: "admin" }
  ];
  var LOCK_WHY = {
    chef: "The sector chief needs the duration and the possibilities to plan the work.",
    admin: "Crew administration handles benefits, insurance and the formal side of the sickness report.",
    arts: "Medical data is only for the ship's doctor."
  };
  var CRYSTALS_MAX = 3;   /* situatie 1, 3 en 4 */

  /* Scoring rules from the design: good 10, half 5, wrong 0. Pass at 70 percent. */
  var MAX_POINTS = 40 + LOCK_ITEMS.length * 5;
  var SHIELD_COST = { goed: 0, half: 5, fout: 10 };
  var HINT_COST = 10;
  var LOCK_SECONDS = 300;
  var STEPS = ["Briefing", "Shift", "Airlock", "Result", "Back on Earth"];
  var STEP_OF = { start: 0, briefing: 0, dienst: 1, luchtsluis: 2, resultaat: 3, aarde: 4 };
  function pctNow() { return Math.round(S.points / MAX_POINTS * 100); }
  function passMark() { for (var p = 0; p <= MAX_POINTS; p++) if (Math.round(p / MAX_POINTS * 100) >= 70) return p; return MAX_POINTS; }

  /* ---------- State (in memory only) ---------- */
  var S;
  function reset() {
    S = { screen: "start", shield: 100, points: 0, crystals: [], flags: {}, results: {}, lock: null, rank: "Lieutenant", passed: false };
  }
  reset();
  function shieldNow() { return Math.max(0, Math.min(100, S.shield)); }

  /* De schil leest hier de stand van het level uit. */
  window.orionStatus = function () {
    var done = S.screen === "resultaat" || S.screen === "aarde";
    var pct = pctNow();
    return {
      score: S.points, max: MAX_POINTS, shield: shieldNow(),
      crystals: S.crystals.length, crystalsMax: CRYSTALS_MAX,
      steps: STEPS.slice(), step: STEP_OF[S.screen] || 0,
      done: done, passed: done ? pct >= 70 : null, pct: done ? pct : null
    };
  };

  var screenEl = document.getElementById("screen");
  var hudEl = document.getElementById("hud");
  var liveEl = document.getElementById("live");
  function announce(msg) { liveEl.textContent = ""; setTimeout(function () { liveEl.textContent = msg; }, 50); }
  function shieldTone(sh) { return sh >= 70 ? "ok" : (sh >= 40 ? "warn" : "bad"); }

  /* Eigen statusrij en stappenbalk (.own-status). In de schil neemt de schil dit over. */
  function renderHud() {
    var sh = shieldNow(), cur = STEP_OF[S.screen] || 0;
    var steps = STEPS.map(function (s, i) {
      var cls = i < cur ? "done" : (i === cur ? "now" : "");
      return '<li class="' + cls + '"' + (i === cur ? ' aria-current="step"' : '') + '><span class="bar" aria-hidden="true"></span><span>' + s + (i < cur ? '<span class="vcsw-sr-only"> (completed)</span>' : '') + '</span></li>';
    }).join("");
    var pips = "";
    for (var i = 0; i < CRYSTALS_MAX; i++) pips += '<span class="pip' + (i < S.crystals.length ? " on" : "") + '"></span>';
    hudEl.innerHTML =
      '<ol class="ox-steps">' + steps + '</ol>' +
      '<div class="ox-meters">' +
      '<div class="ox-meter"><div class="top">' + icon("target") + '<span>Score</span><b>' + S.points + ' of ' + MAX_POINTS + '</b></div>' +
      '<div class="track"><div class="fill" style="width:' + Math.min(100, S.points / MAX_POINTS * 100) + '%"></div><span class="mark"></span></div>' +
      '<span class="note">Passed from ' + passMark() + ' points</span></div>' +
      '<div class="ox-meter"><div class="top">' + icon("shield") + '<span>Shield</span><b>' + sh + '%</b></div>' +
      '<div class="track" role="progressbar" aria-label="Shield" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + sh + '"><div class="fill ' + shieldTone(sh) + '" style="width:' + sh + '%"></div></div>' +
      '<span class="note">Every mistake costs shield</span></div>' +
      '<div class="ox-meter narrow"><div class="top">' + icon("gem") + '<span>Crystals</span><b>' + S.crystals.length + ' of ' + CRYSTALS_MAX + '</b></div>' +
      '<div class="pips" aria-hidden="true">' + pips + '</div>' +
      '<span class="note">Rank: ' + S.rank + '</span></div>' +
      '</div>';
  }

  function show(name, html) {
    S.screen = STEP_OF[name] === undefined ? S.screen : name;
    screenEl.innerHTML = html;
    renderHud();
    var h = screenEl.querySelector("h2");
    if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
    window.scrollTo({ top: Math.max(0, screenEl.offsetTop - 16), behavior: "auto" });
  }
  function chip(text, tone, ic) { return '<span class="ox-chip' + (tone ? " " + tone : "") + '">' + (ic ? icon(ic) : "") + text + '</span>'; }
  function head(title, chips, inline) {
    if (inline) return '<div class="screen-head rij"><h2>' + title + '</h2><div class="ox-chips">' + chips + '</div></div>';
    return '<div class="screen-head">' + (chips ? '<div class="ox-chips">' + chips + '</div>' : '') + '<h2>' + title + '</h2></div>';
  }
  function gradeAlert(grade, title, text) {
    var map = { goed: ["success", "check", "Right"], half: ["warning", "alert", "Partly right"], fout: ["error", "x", "Wrong"] };
    var m = map[grade];
    return '<div class="vcsw-alert ' + m[0] + '" role="status">' + icon(m[1]) +
      '<div><p class="vcsw-alert-title">' + m[2] + (title ? ": " + title : "") + '</p><p class="vcsw-alert-text">' + text + '</p></div></div>';
  }
  function crystalAlert(name) {
    return '<div class="ox-reward">' + icon("gem") +
      '<div><p class="ox-reward-title">Data crystal earned: ' + name + '</p><p>In the airlock, the crystal is one hint at no cost.</p></div></div>';
  }
  function nextBtn(label, id, lg) {
    return '<button type="button" class="ox-btn' + (lg === false ? "" : " lg") + '" id="' + id + '">' + label + icon("right") + '</button>';
  }
  function row(ic, tone, text) { return '<li><span class="ic ' + tone + '">' + icon(ic) + '</span><span>' + text + '</span></li>'; }
  function addCrystal(name) { if (S.crystals.indexOf(name) === -1) S.crystals.push(name); }

  /* ---------- Screens ---------- */
  function screenStart() {
    stopTimer();
    show("start",
      '<div class="title-screen ox-stack">' +
      head("Welcome to the medical bay", chip("Level 3") + chip("Four situations and an airlock", "neutral")) +
      '<p class="ox-lead">You learn that health data gets extra protection and that a manager may not know what is wrong with a sick crew member. You play four situations and then open the airlock The three hatches.</p>' +
      '<div class="ox-two">' +
      '<div class="ox-card"><h3>How you score</h3><ul class="ox-rows">' +
      row("tick", "green", "Right answer 10 points, partly right 3 points, wrong 0 points with an explanation.") +
      row("shield", "red", "Wrong choices weaken your shields. Partly right costs 5 percent, wrong 10 percent.") +
      '</ul></div>' +
      '<div class="ox-card"><h3>Good to know</h3><ul class="ox-rows">' +
      row("gem", "gold", "Each crystal you earn in this level is one hint at no cost in the airlock. After that a hint costs " + HINT_COST + " percent shield.") +
      row("target", "blue", "You pass the level with at least 70 percent of the points. Then you are Commander.") +
      '</ul></div></div>' +
      '<div class="actions">' + nextBtn("Start level 3", "go") + '</div>' +
      '<p class="ox-foot">' + icon("info") + '<span><strong>Prototype with fictitious data.</strong> The right answers are still awaiting approval by the privacy officer, see the open points in the design.</span></p>' +
      '</div>'
    );
    document.getElementById("go").onclick = screenBriefing;
  }

  function screenBriefing() {
    show("briefing",
      '<div class="title-screen ox-stack">' +
      head("Assignment from ARIA", '<span class="alleen-los">' + chip("Briefing") + "</span>") +
      say("aria", "Welcome to the medical bay, the most sensitive part of the station. With sickness, everyone wants to know everything. The sector chief, the colleagues, sometimes even the captain of the colony. Medical details are for the ship's doctor, not for the rest.") +
      say("aria", "Today you are filling in at crew administration. I'm watching. I'm always watching.") +
      '<div class="actions">' + nextBtn("Start your shift", "go") + '</div></div>'
    );
    document.getElementById("go").onclick = screenSickReport;
  }

  function screenSickReport() {
    var rows = SICK_FIELDS.map(function (f, i) {
      return '<li class="toggle-row" id="row' + i + '"><span class="q" id="q' + i + '">' + f.q + '</span>' +
        '<div class="vcsw-segmented" role="group" aria-labelledby="q' + i + '">' +
        '<button type="button" data-row="' + i + '" data-val="ja" aria-pressed="false">Record</button>' +
        '<button type="button" data-row="' + i + '" data-val="nee" aria-pressed="false">Do not record</button></div>' +
        '<div class="verdict" id="v' + i + '"></div></li>';
    }).join("");
    show("dienst",
      head("Situation 1: The sickness report", chip("Situation 1 of 4"), true) +
      say("joran", "Hi, it's Joran. I really don't feel well, I won't be in today and probably not for the rest of the week.") +
      '<p class="mt-16">You record the report. For each field, choose whether you may record it.</p>' +
      '<ul class="toggle-list">' + rows + '</ul>' +
      '<div class="feedback" id="fb"></div>' +
      '<div class="actions" id="act"><button type="button" class="ox-btn lg" id="check" aria-disabled="true">Save report' + icon("tick") + '</button>' +
      '<span class="ox-muted" id="sickCount">0 of ' + SICK_FIELDS.length + ' fields chosen</span></div>'
    );
    var answers = {};
    var locked = false;
    screenEl.querySelectorAll("[data-row]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (locked) return;
        var i = b.getAttribute("data-row");
        answers[i] = b.getAttribute("data-val");
        screenEl.querySelectorAll('[data-row="' + i + '"]').forEach(function (o) { o.setAttribute("aria-pressed", String(o === b)); });
        var n = Object.keys(answers).length;
        document.getElementById("sickCount").textContent = n + " of " + SICK_FIELDS.length + " fields chosen";
        if (n === SICK_FIELDS.length) document.getElementById("check").removeAttribute("aria-disabled");
      });
    });
    document.getElementById("check").onclick = function () {
      if (locked) return;
      if (Object.keys(answers).length < SICK_FIELDS.length) { announce("First choose for all fields whether you record it."); return; }
      locked = true;
      var good = 0;
      SICK_FIELDS.forEach(function (f, i) {
        var correct = (answers[i] === "ja") === f.ok;
        if (correct) good++;
        var v = document.getElementById("v" + i);
        v.innerHTML = '<span class="inline-verdict ' + (correct ? "verdict-good" : "verdict-bad") + '">' + icon(correct ? "check" : "x", "sm") + (correct ? "Right" : "Wrong") + '</span> ' +
          (f.ok ? "You may record this. " : "You may not record this. ") + f.why + ".";
        screenEl.querySelectorAll('[data-row="' + i + '"]').forEach(function (o) { o.disabled = true; });
      });
      var wrong = SICK_FIELDS.length - good;
      var grade = good >= 9 ? "goed" : (good >= 7 ? "half" : "fout");
      var pts = grade === "goed" ? 10 : (grade === "half" ? 3 : 0);
      S.points += pts;
      S.shield -= wrong * 2;
      S.results.s1 = { grade: grade, good: good };
      var html = gradeAlert(grade, good + " of " + SICK_FIELDS.length + " right", "You may ask what is needed for the work, the benefit and the insurance. You never ask about the diagnosis or cause, not even indirectly.");
      if (good >= 9) { addCrystal("What you may ask with sickness"); html += crystalAlert("What you may ask with sickness"); }
      html += say("aria", good >= 9 ? "Neat. The ship's doctor doesn't have to strike anything from your form today." : "A few fields do not belong in a sickness report. Read the explanation for each field carefully.");
      document.getElementById("fb").innerHTML = html;
      document.getElementById("act").innerHTML = nextBtn("Next situation", "go");
      renderHud();
      document.getElementById("go").onclick = function () { screenChoice(0); };
      announce(good + " of " + SICK_FIELDS.length + " fields right.");
    };
  }

  function screenChoice(idx) {
    var sit = CHOICE_SITUATIONS[idx];
    var letters = ["A", "B", "C"];
    var opts = sit.options.map(function (o, i) {
      return '<button type="button" class="choice" data-opt="' + i + '"><span class="key" aria-hidden="true">' + letters[i] + '</span><span><span class="vcsw-sr-only">Option ' + letters[i] + ': </span>' + o.text + '</span></button>';
    }).join("");
    show("dienst",
      head(sit.title, chip("Situation " + (idx + 2) + " of 4"), true) +
      sit.intro +
      '<div class="choices" role="group" aria-label="What do you do?">' + opts + '</div>' +
      '<div class="feedback" id="fb"></div><div class="actions" id="act"></div>'
    );
    var done = false;
    screenEl.querySelectorAll("[data-opt]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (done) return;
        done = true;
        var i = +b.getAttribute("data-opt");
        var o = sit.options[i];
        screenEl.querySelectorAll("[data-opt]").forEach(function (x) {
          x.disabled = true;
          x.classList.add(x === b ? "picked" : "dim");
          if (x === b) x.setAttribute("aria-current", "true");
        });
        S.points += o.grade === "goed" ? 10 : (o.grade === "half" ? 3 : 0);
        S.shield -= SHIELD_COST[o.grade];
        S.results[sit.id] = { grade: o.grade, pick: letters[i] };
        if (sit.flag && i === sit.flagOn) S.flags[sit.flag] = true;
        var html = o.react + gradeAlert(o.grade, "", o.why);
        if (sit.crystal && i === sit.crystal.on) { addCrystal(sit.crystal.name); html += crystalAlert(sit.crystal.name); }
        if (sit.flag && i === sit.flagOn) {
          html += '<div class="vcsw-alert warning">' + icon("alert") + '<div><p class="vcsw-alert-title">This choice is remembered</p><p class="vcsw-alert-text">Because of it, you will also have to handle a complaint from Joran in the final mission.</p></div></div>';
        }
        document.getElementById("fb").innerHTML = html;
        var last = idx === CHOICE_SITUATIONS.length - 1;
        document.getElementById("act").innerHTML = nextBtn(last ? "To the airlock" : "Next situation", "go");
        document.getElementById("go").onclick = function () { last ? screenLockIntro() : screenChoice(idx + 1); };
        renderHud();
        announce(({ goed: "Right", half: "Partly right", fout: "Wrong" })[o.grade] + ". " + o.why);
      });
    });
  }

  /* ---------- Luchtsluis: De drie luiken (voorstel C, één stukje tegelijk) ---------- */
  function pills() {
    return HATCHES.map(function (h) {
      return '<span class="luik-pil h-' + h.id + '">' + icon(h.icon) + '<span>' + h.name + '</span></span>';
    }).join("");
  }

  /* Startkaart: doel, hoe je scoort, wat een fout kost, en één startknop. */
  function screenLockIntro() {
    stopTimer();
    var n = S.crystals.length;
    show("luchtsluis",
      '<div class="ox-stack">' +
      head("The three hatches", chip("Airlock") + chip(Math.floor(LOCK_SECONDS / 60) + " minutes", "", "clock") + chip("Belongs to level 3", "neutral")) +
      '<p class="ox-lead">Slide each piece of information about a sick crew member through the right hatch.</p>' +
      '<div class="ox-card intro-demo">' +
      say("aria", "End of shift. On your console there is still information about a sick crew member, part of which does not belong there. You get the pieces one by one. Drag each piece to the hatch of the sector chief, crew administration or the ship's doctor, or click the hatch. Each hatch only gets what that role needs.") +
      '<div class="luik-pills" aria-hidden="true">' + pills() + '</div></div>' +
      '<div class="ox-two">' +
      '<div class="ox-card"><h3>How you score</h3><ul class="ox-rows">' +
      row("tick", "green", "Each piece that is right at the first check earns 5 points.") +
      row("shield", "red", "Each wrong piece costs 5 percent shield.") +
      row("refresh", "blue", "Slid it wrongly? Click the piece under the hatch to take it back.") +
      '</ul></div>' +
      '<div class="ox-card"><h3>Good to know</h3><ul class="ox-rows">' +
      row("clock", "blue", "You have " + Math.floor(LOCK_SECONDS / 60) + " minutes. If the distribution is right, the airlock code lights up.") +
      row("gem", "gold", "Each crystal from this level is one hint from ARIA at no cost. You have " + n + ".") +
      row("bulb", "blue", "After that a hint costs " + HINT_COST + " percent shield.") +
      '</ul></div></div>' +
      '<div class="actions">' + nextBtn("Open the airlock", "go") + '</div></div>'
    );
    document.getElementById("go").onclick = screenLock;
  }

  var timerId = null;
  function fmt(n) { return Math.floor(n / 60) + ":" + (n % 60 < 10 ? "0" : "") + (n % 60); }

  /* Een getekend luik in de stijl van het station: een kast met klinknagels en een statuslampje,
     een donkere opening en een deurblad met naad, sleuf, plaatje en waarschuwingsstreep, opgehangen aan twee scharnieren bovenaan.
     Het hele luik is één knop. Bij inschuiven klapt het deurblad naar binnen open en weer dicht. */
  function hatchButton(h, k) {
    return '<button type="button" class="deur-btn luik-knop" data-hatch="' + h.id + '" aria-keyshortcuts="' + (k + 1) + '">' +
      '<span class="vcsw-sr-only">Slide in here at ' + h.name + ', key ' + (k + 1) + '</span>' +
      '<span class="luik-kast" aria-hidden="true">' +
      '<span class="luik-lamp"></span>' +
      '<span class="luik-gat"><span class="luik-binnen"></span>' +
      '<span class="luik-blad"><span class="blad-naad"></span><span class="luik-sleuf"></span>' +
      '<span class="blad-plaat">Slide in here<kbd>' + (k + 1) + '</kbd></span><span class="blad-streep"></span></span></span>' +
      '<span class="luik-scharnier l"></span><span class="luik-scharnier r"></span>' +
      '</span></button>';
  }

  /* Het eerstvolgende stukje na i dat nog niet in een luik ligt, of -1 als alles ligt. */
  function nextOpen(i) {
    var N = LOCK_ITEMS.length;
    for (var k = 1; k <= N; k++) { var j = (i + k + N) % N; if (!S.lock.place[j]) return j; }
    return -1;
  }

  function screenLock() {
    S.lock = { place: {}, verdict: {}, checks: 0, firstScored: false, used: 0, remaining: LOCK_SECONDS, revealed: {}, done: false, cur: 0 };
    var segs = LOCK_ITEMS.map(function (it, i) { return '<li id="seg' + i + '"></li>'; }).join("");
    var doors = HATCHES.map(function (h, k) {
      return '<section class="luik-deur h-' + h.id + '" id="deur-' + h.id + '" data-deur="' + h.id + '" aria-labelledby="ln-' + h.id + '">' +
        '<div class="deur-kop"><span class="deur-ic" aria-hidden="true">' + icon(h.icon) + '</span><h3 id="ln-' + h.id + '">' + h.name + '</h3>' +
        '<b class="deur-tel" id="cnt-' + h.id + '">0</b><span class="vcsw-sr-only" id="cnts-' + h.id + '"></span></div>' +
        '<p class="deur-rol">' + h.role + '</p>' + hatchButton(h, k) +
        '<ul class="deur-lijst" id="lijst-' + h.id + '" aria-label="Pieces at ' + h.name + '"></ul></section>';
    }).join("");
    show("luchtsluis",
      '<div class="luik">' +
      '<div class="luik-top"><h2>The three hatches</h2>' +
      '<span class="ox-chip ok" id="schildChip"></span>' +
      '<span class="ox-clock timer" id="timer" aria-label="Time remaining">' + icon("clock") + '<span>' + fmt(LOCK_SECONDS) + '</span></span></div>' +
      '<section class="ox-card stukje" id="stukje" aria-label="Huidig stukje">' +
      '<div class="stukje-kop"><span class="stukje-nr" id="stukNr"></span><ol class="stukje-balk" aria-hidden="true">' + segs + '</ol></div>' +
      '<div class="stukje-body" id="stukBody"></div></section>' +
      '<div class="luiken" role="group" aria-label="The three hatches">' + doors + '</div>' +
      '<div class="luik-acts">' +
      '<button type="button" class="ox-btn ghost" id="prev">' + icon("left") + 'Previous piece</button>' +
      '<div class="aw-meta"><span class="aw-gems" id="gems"></span><span class="aw-cost" id="hintCost"></span></div>' +
      '<button type="button" class="ox-btn ghost" id="hint">Ask for a hint' + icon("bulb") + '</button>' +
      '</div>' +
      '<div class="aw-list" id="msg"></div>' +
      '</div>'
    );
    /* Het hele luik is klikbaar: de kop, de rol en het getekende luik. Een stukje in de lijst eronder haalt terug. */
    screenEl.querySelectorAll(".luik-deur").forEach(function (d) {
      d.addEventListener("click", function (e) {
        if (e.target.closest("[data-take]") || e.target.closest(".deur-lijst")) return;
        shove(d.getAttribute("data-deur"));
      });
    });
    document.getElementById("prev").onclick = previous;
    document.getElementById("hint").onclick = useHint;
    paintLock();
    startTimer();
  }

  /* Toetsen 1, 2 en 3 schuiven het stukje door het eerste, tweede of derde luik. */
  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || !/^[123]$/.test(e.key)) return;
    if (S.screen !== "luchtsluis" || !S.lock || S.lock.done || !document.getElementById("stukje")) return;
    e.preventDefault();
    shove(HATCHES[+e.key - 1].id);
  });

  function calmMotion() { return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }

  /* Een los kaartje dat over het scherm beweegt: bij slepen, bij inschuiven en bij terugspringen. Alleen beeld. */
  function makeGhost(text, rect, extra) {
    var g = document.createElement("div");
    g.className = "kaartje vlieg-kaart" + (extra ? " " + extra : "");
    g.setAttribute("aria-hidden", "true");
    g.innerHTML = icon("grip", "kaart-greep") + '<span class="kaart-tekst"></span>';
    g.querySelector(".kaart-tekst").textContent = text;
    g.style.left = rect.left + "px"; g.style.top = rect.top + "px"; g.style.width = rect.width + "px";
    document.body.appendChild(g);
    return g;
  }
  function doorOpen(id, ms) {
    var door = document.getElementById("deur-" + id);
    if (!door) return;
    clearTimeout(door._dicht);
    door.classList.add("open");
    door._dicht = setTimeout(function () {
      door.classList.remove("open");
      door.classList.remove("slikt"); void door.offsetWidth; door.classList.add("slikt");
    }, ms);
  }
  /* Het midden van de sleuf: daar gaat een stukje in en komt het uit. */
  function slotPoint(id) {
    var gat = document.querySelector("#deur-" + id + " .luik-gat");
    if (!gat) return null;
    var b = gat.getBoundingClientRect();
    return { x: b.left + b.width / 2, y: b.top + b.height * 0.36, w: b.width };
  }

  /* Het stukje vliegt naar het gekozen luik, het deurblad klapt open, het stukje verdwijnt erin en het luik sluit.
     Met een sleepkaartje vliegt dat kaartje vanaf de plek waar je het losliet. */
  function flyIn(id, ghost) {
    var p = slotPoint(id);
    if (calmMotion() || !document.body.animate || !p) { if (ghost && ghost.parentNode) ghost.parentNode.removeChild(ghost); return; }
    var start = ghost ? "rotate(-3deg) scale(1.04)" : "none";
    var g = ghost;
    if (!g) {
      var src = document.getElementById("kaartje");
      if (!src) return;
      g = makeGhost(src.textContent, src.getBoundingClientRect());
    }
    g.classList.add("h-" + id, "richting");
    var w = g.offsetWidth, h = g.offsetHeight, left = parseFloat(g.style.left), top = parseFloat(g.style.top);
    var dx = p.x - (left + w / 2), dy = p.y - (top + h / 2), fit = Math.min(1, (p.w * 0.86) / w);
    doorOpen(id, 500);
    var anim = g.animate([
      { transform: start, opacity: 1 },
      { transform: "translate(" + dx + "px, " + dy + "px) rotate(0deg) scale(" + fit + ")", opacity: 1, offset: 0.62 },
      { transform: "translate(" + dx + "px, " + (dy + 10) + "px) rotate(0deg) scale(" + (fit * 0.5) + ", " + (fit * 0.2) + ")", opacity: 0 }
    ], { duration: 560, easing: "cubic-bezier(.4, 0, .3, 1)", fill: "forwards" });
    anim.onfinish = anim.oncancel = function () { if (g.parentNode) g.parentNode.removeChild(g); };
  }

  /* Het stukje springt terug uit het luik naar de kaart bovenaan. */
  function flyOut(i, id, wasWrong) {
    var p = slotPoint(id), dest = document.getElementById("kaartje");
    if (calmMotion() || !document.body.animate || !p || !dest) return;
    var r = dest.getBoundingClientRect();
    var g = makeGhost(LOCK_ITEMS[i].t, r, "h-" + id + " richting" + (wasWrong ? " fout" : ""));
    var w = g.offsetWidth, h = g.offsetHeight;
    var dx = p.x - (r.left + w / 2), dy = p.y - (r.top + h / 2), fit = Math.min(1, (p.w * 0.86) / w);
    dest.classList.add("landt");
    doorOpen(id, 360);
    var anim = g.animate([
      { transform: "translate(" + dx + "px, " + (dy + 10) + "px) scale(" + (fit * 0.5) + ", " + (fit * 0.2) + ")", opacity: 0 },
      { transform: "translate(" + dx + "px, " + (dy - 14) + "px) scale(" + fit + ")", opacity: 1, offset: 0.3 },
      { transform: "translate(" + (dx * 0.4) + "px, " + (dy * 0.4 - 40) + "px) rotate(-3deg) scale(1)", opacity: 1, offset: 0.7 },
      { transform: "translate(0, 0) rotate(0deg) scale(1)", opacity: 1 }
    ], { duration: 620, easing: "cubic-bezier(.3, 0, .3, 1)", fill: "forwards" });
    anim.onfinish = anim.oncancel = function () {
      if (g.parentNode) g.parentNode.removeChild(g);
      var k = document.getElementById("kaartje");
      if (k) k.classList.remove("landt");
    };
  }

  /* Slepen: pak het kaartje op en laat het los boven een luik. Muis, pen en aanraken via pointer events. */
  var drag = null;
  function doorAt(x, y) {
    var el = document.elementFromPoint(x, y);
    var d = el && el.closest ? el.closest(".luik-deur") : null;
    return d && screenEl.contains(d) ? d : null;
  }
  function markTarget(d) {
    screenEl.querySelectorAll(".luik-deur.doel").forEach(function (x) { if (x !== d) x.classList.remove("doel"); });
    if (d) d.classList.add("doel");
  }
  function endDrag(dropOn) {
    var D = drag;
    drag = null;
    screenEl.classList.remove("sleept");
    markTarget(null);
    if (!D) return;
    D.el.classList.remove("vast");
    if (!D.ghost) return;
    if (dropOn && S.lock && !S.lock.done && S.lock.cur !== -1) { shove(dropOn, D.ghost); return; }
    /* Losgelaten naast een luik: het kaartje gaat terug naar zijn plek. */
    D.el.classList.remove("weg");
    var g = D.ghost;
    if (calmMotion() || !g.animate) { g.parentNode.removeChild(g); return; }
    var r = D.el.getBoundingClientRect();
    var dx = r.left - parseFloat(g.style.left), dy = r.top - parseFloat(g.style.top);
    D.el.classList.add("landt");
    var a = g.animate([{ transform: "rotate(-3deg) scale(1.04)" }, { transform: "translate(" + dx + "px, " + dy + "px) rotate(0deg) scale(1)" }],
      { duration: 240, easing: "cubic-bezier(.3, 0, .3, 1)", fill: "forwards" });
    a.onfinish = a.oncancel = function () { if (g.parentNode) g.parentNode.removeChild(g); D.el.classList.remove("landt"); };
  }
  function bindDrag(el) {
    el.addEventListener("pointerdown", function (e) {
      if ((e.pointerType === "mouse" && e.button !== 0) || !S.lock || S.lock.done || drag) return;
      e.preventDefault();
      drag = { el: el, x0: e.clientX, y0: e.clientY, ghost: null, over: null };
      try { el.setPointerCapture(e.pointerId); } catch (err) {}
      el.classList.add("vast");
    });
    el.addEventListener("pointermove", function (e) {
      var D = drag;
      if (!D || D.el !== el) return;
      if (!D.ghost) {
        if (Math.abs(e.clientX - D.x0) + Math.abs(e.clientY - D.y0) < 6) return;
        var r = el.getBoundingClientRect();
        D.offX = D.x0 - r.left; D.offY = D.y0 - r.top;
        D.ghost = makeGhost(el.textContent, r, "opgepakt");
        el.classList.add("weg");
        screenEl.classList.add("sleept");
      }
      D.ghost.style.left = (e.clientX - D.offX) + "px";
      D.ghost.style.top = (e.clientY - D.offY) + "px";
      var d = doorAt(e.clientX, e.clientY);
      D.over = d ? d.getAttribute("data-deur") : null;
      markTarget(d);
    });
    el.addEventListener("pointerup", function (e) {
      if (!drag || drag.el !== el) return;
      var d = drag.ghost ? doorAt(e.clientX, e.clientY) : null;
      endDrag(d ? d.getAttribute("data-deur") : null);
    });
    el.addEventListener("pointercancel", function () { if (drag && drag.el === el) endDrag(null); });
  }

  function shove(id, ghost) {
    var L = S.lock;
    if (!L || L.done || L.cur === -1) { if (ghost && ghost.parentNode) ghost.parentNode.removeChild(ghost); return; }
    var i = L.cur, it = LOCK_ITEMS[i], h = hatch(id);
    flyIn(id, ghost);
    L.open = null;
    L.place[i] = id;
    delete L.verdict[i];
    L.justIn = i;
    L.cur = nextOpen(i);
    paintLock();
    announce(it.t + " is now at " + h.name + ". " + (L.cur === -1 ? "All pieces are in a hatch. Check the distribution." : "Next piece: " + LOCK_ITEMS[L.cur].t + "."));
  }

  /* Een stukje terughalen uit een luik: het springt eruit en wordt weer het huidige stukje. */
  function takeBack(i, focusId) {
    var L = S.lock;
    if (!L || L.done) return;
    var from = L.place[i], wasWrong = L.verdict[i] === false;
    delete L.place[i];
    delete L.verdict[i];
    L.cur = i;
    paintLock();
    if (from) flyOut(i, from, wasWrong);
    var f = document.querySelector('#deur-' + (focusId || from) + ' .deur-btn');
    if (f) f.focus({ preventScroll: true });
    announce(LOCK_ITEMS[i].t + " has been taken back. Choose a hatch again.");
  }

  function previous() {
    var L = S.lock;
    if (!L || L.done) return;
    var t = L.cur === -1 ? LOCK_ITEMS.length - 1 : L.cur - 1;
    if (t < 0) return;
    var from = L.place[t];
    if (from) { takeBack(t, from); return; }
    L.cur = t;
    paintLock();
    announce("Piece " + (t + 1) + ": " + LOCK_ITEMS[t].t + ".");
  }

  /* Eén vak onder de knoppen voor het laatste bericht: de tekstballon van ARIA of de uitslag van een controle. */
  function lockMsg(html) {
    var box = document.getElementById("msg");
    if (!box) return;
    box.innerHTML = html;
    if (box.scrollIntoView) box.scrollIntoView({ block: "nearest", behavior: calmMotion() ? "auto" : "smooth" });
  }
  function ariaSays(text, extra) { lockMsg('<div class="ox-card aw-bubble">' + say("aria", text, extra) + '</div>'); }

  function paintLock() {
    var L = S.lock, total = LOCK_ITEMS.length, n = Object.keys(L.place).length;
    var wrongNow = LOCK_ITEMS.filter(function (it, i) { return L.verdict[i] === false; }).length;
    /* Kaart bovenaan: het huidige stukje, of de controle als alles in een luik ligt. */
    var body = document.getElementById("stukBody"), nr = document.getElementById("stukNr");
    if (L.cur !== -1) {
      var it = LOCK_ITEMS[L.cur];
      nr.textContent = "Piece " + (L.cur + 1) + " of " + total;
      body.innerHTML = '<div class="kaartje" id="kaartje" title="Drag to a hatch">' + icon("grip", "kaart-greep") +
        '<span class="kaart-tekst" id="stukNaam">' + it.t + '</span></div>' +
        (L.revealed[L.cur] ? '<p class="stukje-tip">' + icon("bulb") + '<span>ARIA: this belongs with ' + hatch(it.a).name + '. ' + LOCK_WHY[it.a] +
          (L.hintChip && L.hintChip.i === L.cur ? ' ' + L.hintChip.html : '') + '</span></p>'
          : '<p class="stukje-vraag">Which hatch may this go through? Drag it to a hatch, click a hatch or press 1, 2 or 3.</p>');
      bindDrag(document.getElementById("kaartje"));
    } else {
      nr.textContent = n + " of " + total + " in a hatch";
      var title = wrongNow ? wrongNow + (wrongNow === 1 ? " piece is" : " pieces are") + " in the wrong hatch" : "All pieces are in a hatch";
      var sub = wrongNow ? "Click a red piece to take it back and slide it through another hatch. Then check again. Points only count at the first check."
        : "Not sure? Click a piece under a hatch to take it back.";
      body.innerHTML = '<p class="stukje-naam klaar' + (wrongNow ? " fout" : "") + '" id="stukNaam">' + (wrongNow ? icon("x") : "") + title + '</p>' +
        '<p class="stukje-vraag">' + sub + '</p>' +
        (L.done || wrongNow ? '' : '<button type="button" class="ox-btn" id="check">Check the distribution' + icon("tick") + '</button>');
      var c = document.getElementById("check");
      if (c) c.onclick = checkLock;
    }
    /* Voortgangsbalk: elk vakje in de kleur van het luik waar het stukje ligt. */
    LOCK_ITEMS.forEach(function (it, i) {
      var at = L.place[i];
      document.getElementById("seg" + i).className = (at ? "at h-" + at : "") + (i === L.cur ? " nu" : "") + (L.verdict[i] === false ? " fout" : "");
    });
    /* De drie luiken: teller en de lijst met stukjes die erin liggen. */
    HATCHES.forEach(function (h) {
      var items = [];
      LOCK_ITEMS.forEach(function (it, i) { if (L.place[i] === h.id) items.push(i); });
      var cnt = document.getElementById("cnt-" + h.id);
      cnt.textContent = items.length;
      cnt.className = "deur-tel" + (items.length ? "" : " leeg");
      document.getElementById("cnts-" + h.id).textContent = items.length === 1 ? " piece" : " pieces";
      var hasWrong = items.some(function (i) { return L.verdict[i] === false; });
      var door = document.getElementById("deur-" + h.id);
      door.classList.toggle("actief", L.cur !== -1 && !L.done);
      door.classList.toggle("fout", hasWrong);
      /* Compacte chips in een vak met vaste hoogte, zodat de drie kolommen even hoog blijven.
         Rode stukjes en een ARIA-tip staan vooraan. Past het niet, dan toont de laatste plek "+2 meer". */
      var CAP = 3, open = L.open && L.open[h.id];
      var order = items.slice().sort(function (a, b) {
        var wa = (L.verdict[a] === false ? 2 : 0) + (L.revealed[a] && LOCK_ITEMS[a].a !== h.id ? 1 : 0);
        var wb = (L.verdict[b] === false ? 2 : 0) + (L.revealed[b] && LOCK_ITEMS[b].a !== h.id ? 1 : 0);
        return wb - wa || b - a;
      });
      var shown = open || order.length <= CAP ? order : order.slice(0, CAP - 1);
      var html = shown.map(function (i) {
        var v = L.verdict[i], tip = L.revealed[i] && LOCK_ITEMS[i].a !== h.id, tipTxt = tip ? "ARIA: belongs with " + hatch(LOCK_ITEMS[i].a).name : "";
        return '<li' + (L.justIn === i ? ' class="nieuw"' : '') + '><button type="button" class="deur-item' + (v === false ? " fout" : "") + (tip ? " tip" : "") + '" data-take="' + i + '"' + (L.done ? " disabled" : "") +
          ' title="' + LOCK_ITEMS[i].t + (tipTxt ? ". " + tipTxt : "") + (L.done ? "" : ". Click to take back") + '">' + icon(v === false ? "cross" : tip ? "bulb" : "tick") +
          '<span>' + LOCK_ITEMS[i].t + (v === false ? '<span class="vcsw-sr-only">. Is in the wrong hatch</span>' : '') +
          (tip ? '<span class="vcsw-sr-only">. ' + tipTxt + '</span>' : '') +
          (L.done ? '' : '<span class="vcsw-sr-only">. Take back</span>') + '</span>' +
          (v === false ? '<span class="terug" aria-hidden="true">' + icon("undo") + '</span>' : '') + '</button></li>';
      }).join("");
      if (order.length > CAP) {
        html += '<li><button type="button" class="deur-meer" data-meer="' + h.id + '" aria-expanded="' + (open ? "true" : "false") + '">' +
          (open ? "Show less" : "+" + (order.length - shown.length) + " meer") + '</button></li>';
      }
      var lijst = document.getElementById("lijst-" + h.id);
      lijst.innerHTML = html || '<li class="deur-leeg" aria-hidden="true">Still empty</li>';
      lijst.classList.toggle("open", !!open);
    });
    L.justIn = null;
    screenEl.querySelectorAll("[data-take]").forEach(function (b) {
      b.onclick = function () { takeBack(+b.getAttribute("data-take")); };
    });
    screenEl.querySelectorAll("[data-meer]").forEach(function (b) {
      b.onclick = function () {
        var id = b.getAttribute("data-meer");
        L.open = L.open || {};
        L.open[id] = !L.open[id];
        paintLock();
        var nb = screenEl.querySelector('[data-meer="' + id + '"]');
        if (nb) nb.focus({ preventScroll: true });
      };
    });
    screenEl.querySelectorAll(".deur-btn").forEach(function (b) {
      if (L.cur === -1 || L.done) b.setAttribute("aria-disabled", "true"); else b.removeAttribute("aria-disabled");
    });
    var prev = document.getElementById("prev");
    if (L.done || L.cur === 0) prev.setAttribute("aria-disabled", "true"); else prev.removeAttribute("aria-disabled");
    var sh = shieldNow(), sc = document.getElementById("schildChip");
    sc.className = "ox-chip " + shieldTone(sh);
    sc.innerHTML = icon("shield") + "Shield " + sh + "%";
    /* Teller van kristallen en de prijs van de volgende aanwijzing */
    var have = S.crystals.length, usedFree = Math.min(L.used, have), gems = "";
    for (var g = 0; g < have; g++) gems += '<span class="gem' + (g < usedFree ? " used" : "") + '">' + icon("gem") + '</span>';
    document.getElementById("gems").innerHTML = gems + '<span>' + (have ? usedFree + " of " + have + " crystals used" : "No crystals earned") + '</span>';
    var free = L.used < have, cost = document.getElementById("hintCost");
    cost.className = "aw-cost " + (free ? "free" : "paid");
    cost.innerHTML = icon(free ? "gem" : "shield") + (free ? "Next hint at no cost" : "Next hint costs " + HINT_COST + " percent shield");
    renderHud();
  }

  /* Eén prijs: elk kristal uit dit level is één aanwijzing zonder kosten, daarna 10 procent schild.
     ARIA helpt eerst bij het stukje dat nu in beeld is, daarna bij een stukje dat in het verkeerde luik ligt. */
  function useHint() {
    var L = S.lock;
    if (L.done) return;
    var target = -1, i;
    if (L.cur !== -1 && !L.revealed[L.cur]) target = L.cur;
    for (i = 0; target === -1 && i < LOCK_ITEMS.length; i++) {
      if (!L.revealed[i] && L.place[i] !== LOCK_ITEMS[i].a) target = i;
    }
    if (target === -1) {
      var open = LOCK_ITEMS.some(function (it, k) { return L.place[k] !== it.a; });
      ariaSays(open ? "You have received all my hints. They are shown with the pieces themselves." : "Everything you have placed so far is right. Go ahead and check the distribution.");
      return;
    }
    var free = L.used < S.crystals.length;
    if (!free) S.shield -= HINT_COST;
    L.used++;
    L.revealed[target] = true;
    var it = LOCK_ITEMS[target], hname = hatch(it.a).name;
    var costChip = free ? chip("At no cost, crystal used", "gold", "gem") : chip("Cost " + HINT_COST + " percent shield", "warn", "shield");
    /* Gaat de aanwijzing over het stukje in beeld, dan zegt ARIA het in de kaart zelf. Anders in de tekstballon. */
    if (target === L.cur) { L.hintChip = { i: target, html: costChip }; lockMsg(""); }
    else { L.hintChip = null; ariaSays("“" + it.t + "” belongs with " + hname + ". " + LOCK_WHY[it.a], costChip); }
    paintLock();
    announce(it.t + " belongs to " + hname + ". " + (free ? "At no cost." : "Minus " + HINT_COST + " percent shield."));
  }

  function startTimer() {
    stopTimer();
    timerId = setInterval(function () {
      if (!S.lock || S.lock.done || S.screen !== "luchtsluis") { stopTimer(); return; }
      var el = document.getElementById("timer");
      if (S.lock.remaining === 0) return;
      S.lock.remaining = Math.max(0, S.lock.remaining - 1);
      if (el) { el.querySelector("span").textContent = fmt(S.lock.remaining); el.classList.toggle("low", S.lock.remaining <= 60); }
      if (S.lock.remaining === 60) announce("One more minute.");
      if (S.lock.remaining === 0) {
        stopTimer();
        ariaSays("Time is up. Finish the distribution, the airlock is waiting for you.");
        announce("Time is up.");
      }
    }, 1000);
  }
  function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }

  function checkLock() {
    var L = S.lock;
    L.open = null;
    if (L.done) return;
    if (Object.keys(L.place).length < LOCK_ITEMS.length) { announce("First put each piece of information in a hatch."); return; }
    if (LOCK_ITEMS.some(function (it, i) { return L.verdict[i] === false; })) { announce("First take back the red pieces and slide them through another hatch."); return; }
    L.checks++;
    var wrong = 0;
    LOCK_ITEMS.forEach(function (it, i) {
      var ok = L.place[i] === it.a;
      L.verdict[i] = ok;
      if (!ok) wrong++;
    });
    if (!L.firstScored) {
      L.firstScored = true;
      var good = LOCK_ITEMS.length - wrong;
      S.points += good * 5;
      S.shield -= wrong * 5;
      S.results.lock = { good: good };
    }
    if (wrong > 0) {
      /* De uitslag staat in de kaart bovenaan en de foute stukjes zijn rood onder hun luik. */
      lockMsg("");
      paintLock();
      var first = screenEl.querySelector(".deur-item.fout");
      if (first) first.focus({ preventScroll: true });
      announce(wrong + " wrong. Take back the red pieces and try again.");
      return;
    }
    L.done = true;
    stopTimer();
    screenLockOpen();
  }

  /* De verdeling klopt: de sluiscode licht op. Eigen stap, zodat het in één scherm past. */
  function screenLockOpen() {
    var cols = HATCHES.map(function (h) {
      var items = LOCK_ITEMS.filter(function (it) { return it.a === h.id; });
      return '<div class="ox-card luik-kolom h-' + h.id + '"><div class="kolom-kop"><span class="luik-teken on" aria-hidden="true">' + icon(h.icon) + '</span>' +
        '<div><h3>' + h.name + '</h3><span class="kolom-code" aria-hidden="true">' + items.length + '</span></div></div>' +
        '<p class="kolom-why">' + LOCK_WHY[h.id] + '</p>' +
        '<ul>' + items.map(function (it) { return '<li>' + icon("tick") + '<span>' + it.t + '</span></li>'; }).join("") + '</ul></div>';
    }).join("");
    var codeText = HATCHES.map(function (h) { return LOCK_ITEMS.filter(function (it) { return it.a === h.id; }).length; }).join(", ");
    show("luchtsluis",
      '<div class="ox-stack">' +
      head("The airlock is open", chip("Airlock") + chip("Airlock code " + codeText.replace(/, /g, " "), "ok", "tick")) +
      gradeAlert("goed", "The distribution is right", "Each hatch only gets what it needs. The airlock code lights up.") +
      '<p class="vcsw-sr-only">Airlock code ' + codeText + '</p>' +
      '<div class="luik-kolommen">' + cols + '</div>' +
      say("aria", "Airlock open. Nice work. Then just the debriefing, and after that you may go back to Earth. Figuratively.") +
      '<div class="actions">' + nextBtn("To the debriefing", "go") + '</div></div>'
    );
    document.getElementById("go").onclick = screenDebrief;
    announce("The distribution is right. The airlock is open.");
  }

  function gradeBadge(g) {
    var m = { goed: ["success", "Right"], half: ["warning", "Partly right"], fout: ["danger", "Wrong"] }[g];
    return '<span class="vcsw-badge ' + m[0] + '">' + m[1] + '</span>';
  }

  function screenDebrief() {
    stopTimer();
    S.shield = Math.max(0, S.shield);
    var pct = pctNow();
    S.passed = pct >= 70;
    if (S.passed) S.rank = "Commander";
    var r = S.results;
    var rows =
      '<tr><th scope="row">Situation 1: The sickness report</th><td>' + gradeBadge(r.s1.grade) + '</td><td>' + r.s1.good + ' of 10 fields right</td></tr>' +
      '<tr><th scope="row">Situation 2: The curious captain</th><td>' + gradeBadge(r.s2.grade) + '</td><td>Option ' + r.s2.pick + '</td></tr>' +
      '<tr><th scope="row">Situation 3: The wrong channel</th><td>' + gradeBadge(r.s3.grade) + '</td><td>Option ' + r.s3.pick + '</td></tr>' +
      '<tr><th scope="row">Situation 4: The crew chat</th><td>' + gradeBadge(r.s4.grade) + '</td><td>Option ' + r.s4.pick + '</td></tr>' +
      '<tr><th scope="row">Airlock: The three hatches</th><td>' + gradeBadge(r.lock.good === 8 ? "goed" : (r.lock.good >= 6 ? "half" : "fout")) + '</td><td>' + r.lock.good + ' of 8 right first time</td></tr>';
    var crystals = S.crystals.length ? S.crystals.map(function (c) { return chip(c, "gold", "gem"); }).join("") : '<span class="ox-muted">No crystals in this level yet.</span>';
    var result = S.passed
      ? '<div class="vcsw-alert success">' + icon("check") + '<div><p class="vcsw-alert-title">Level passed with ' + pct + ' percent</p><p class="vcsw-alert-text">ARIA promotes you to Commander.</p></div></div>'
      : '<div class="vcsw-alert error">' + icon("x") + '<div><p class="vcsw-alert-title">Not passed yet, you have ' + pct + ' percent</p><p class="vcsw-alert-text">You need at least 70 percent. Play the shift again.</p></div></div>';
    var flag = S.flags.joran ? '<div class="onthoud">' + icon("alert") + '<p><strong>Remembered for the final mission.</strong> You told Captain Vega that Joran is burnt out. Joran files a complaint about that later.</p></div>' : "";
    show("resultaat",
      '<div class="ox-stack tight">' +
      head("What ARIA gives you to take away") +
      result +
      '<div class="ox-card flush"><table class="ox-table"><caption class="vcsw-sr-only">Your result per part</caption><thead><tr><th scope="col">Part</th><th scope="col">Verdict</th><th scope="col">Explanation</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<div class="ox-two">' +
      '<div class="ox-card"><h3>Three rules for your memory bank</h3>' +
      '<ol class="rules"><li>Never ask about the diagnosis or cause of illness, not even indirectly.</li><li>What someone tells you in confidence, you do not pass on.</li><li>Sensitive data only for those who need it, and never in a chat or group app.</li></ol></div>' +
      '<div class="ox-card"><h3>Data crystals from this level</h3><div class="crystal-list">' + crystals + '</div>' + flag + '</div></div>' +
      '<div class="actions">' + nextBtn("Back on Earth", "go") +
      (S.passed ? "" : '<button type="button" class="ox-btn ghost lg" id="retry">Play the shift again' + icon("refresh") + '</button>') +
      '</div></div>'
    );
    document.getElementById("go").onclick = screenEarth;
    var retry = document.getElementById("retry");
    if (retry) retry.onclick = function () { reset(); screenBriefing(); };
  }

  function copyAddress(btn) {
    var label = btn.querySelector("span"), addr = "jz@vcsw.nl";
    function done(ok) {
      label.textContent = ok ? "Address copied" : "Copying did not work";
      announce(ok ? "The address jz@vcsw.nl has been copied." : "Copying did not work. Select the address and copy it yourself.");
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

  function screenEarth() {
    stopTimer();
    var pct = pctNow(), passed = pct >= 70, sh = shieldNow(), cr = S.crystals.length;
    show("aarde",
      '<div class="ox-stack aarde">' +
      '<div class="screen-head"><h2>What this means for your work</h2><p class="ox-lead">The station is made up. This is what you take with you to work.</p></div>' +
      '<div class="ox-two">' +
      '<div class="ox-card"><h3>What it is about</h3><ul class="ox-rows top">' +
      row("dot", "blue", "At work this is about absence.") +
      row("dot", "blue", "An employer may not ask about the diagnosis. Medical information is for the company doctor.") +
      row("dot", "blue", "Data such as the no-riskpolis and registration in the doelgroepregister is sensitive and only belongs in the secure system, with those who need it for, for example, LKV or the no-riskpolis.") +
      '</ul></div>' +
      '<div class="ox-card"><h3>What you do tomorrow</h3><ul class="ox-rows top">' +
      row("tick", "blue", "Never ask about the diagnosis or cause of illness, not even indirectly.") +
      row("tick", "blue", "What someone tells you in confidence, you do not pass on.") +
      row("tick", "blue", "Sensitive data only for those who need it, and never in a chat or group app.") +
      '</ul></div></div>' +
      '<div class="ox-card meldroute"><div class="meld-txt"><h3>Reporting route</h3><p>In doubt or a suspected data breach? Report it straight away to the security officer, the privacy officer or via the reporting desk.</p></div>' +
      '<span class="meld-adres">jz@vcsw.nl</span>' +
      '<button type="button" class="ox-btn ghost" id="copy"><span>Copy address</span>' + icon("copy") + '</button></div>' +
      '<div class="ox-card uitslag"><div class="uitslag-kop"><h3>Result level 3</h3>' + chip(passed ? "Passed" : "Not passed yet", passed ? "ok" : "warn", passed ? "tick" : "") +
      '<button type="button" class="ox-btn" id="again">Play level 3 again' + icon("refresh") + '</button></div>' +
      '<div class="uitslag-grid">' +
      '<div><p class="lbl">Score</p><p class="val">' + S.points + ' of ' + MAX_POINTS + ' points</p><div class="track"><div class="fill" style="width:' + Math.min(100, pct) + '%"></div><span class="mark"></span></div>' +
      '<p class="note">' + pct + ' percent. ' + (passed ? "The threshold is 70 percent." : "You need 70 percent.") + '</p></div>' +
      '<div><p class="lbl">Shield</p><p class="val">' + sh + ' percent</p><div class="track"><div class="fill ' + shieldTone(sh) + '" style="width:' + sh + '%"></div></div>' +
      '<p class="note">The shield does not count towards passing. It shows how confidently you played.</p></div>' +
      '<div><p class="lbl">Crystals</p><p class="val">' + cr + ' of ' + CRYSTALS_MAX + '</p><div class="track"><div class="fill gold" style="width:' + (cr / CRYSTALS_MAX * 100) + '%"></div></div>' +
      '<p class="note">Each crystal was one hint at no cost.</p></div>' +
      '</div></div>' +
      '</div>'
    );
    document.getElementById("copy").onclick = function () { copyAddress(this); };
    document.getElementById("again").onclick = function () { reset(); screenStart(); };
  }

  /* ---------- Testsprong: ?scherm=<naam> begint direct op een scherm, met een voorbeeldstand ---------- */
  function demo(low, withLock) {
    reset();
    if (low) {
      S.points = 5; S.shield = 64; S.flags.joran = true;
      S.results = { s1: { grade: "half", good: 7 }, s2: { grade: "fout", pick: "B" }, s3: { grade: "fout", pick: "B" }, s4: { grade: "fout", pick: "A" } };
      if (withLock) { S.points += 20; S.shield -= 20; S.results.lock = { good: 4 }; }
    } else {
      S.points = 30; S.shield = 90; S.crystals = ["What you may ask with sickness", "Need to know"];
      S.results = { s1: { grade: "goed", good: 9 }, s2: { grade: "goed", pick: "C" }, s3: { grade: "fout", pick: "B" }, s4: { grade: "goed", pick: "B" } };
      if (withLock) { S.points += 35; S.shield -= 5; S.results.lock = { good: 7 }; }
    }
  }
  function jump() {
    var q; try { q = new URLSearchParams(location.search); } catch (e) { return false; }
    var name = q.get("scherm"), low = q.get("stand") === "laag";
    if (!name) return false;
    if (name === "briefing") { screenBriefing(); return true; }
    if (name === "dienst") { screenSickReport(); return true; }
    if (/^situatie[234]$/.test(name)) { demo(low); screenChoice(+name.slice(-1) - 2); return true; }
    if (name === "luchtsluis") { demo(low); screenLockIntro(); return true; }
    if (name === "sluis") {
      demo(low); screenLock();
      /* &gekozen=5 legt de eerste vijf stukjes alvast bij een luik, voor een voorbeeldbeeld. */
      var pre = Math.min(LOCK_ITEMS.length, +q.get("gekozen") || 0);
      for (var k = 0; k < pre; k++) S.lock.place[k] = LOCK_ITEMS[k].a;
      /* &fout=1 legt het eerste stukje in het verkeerde luik en controleert meteen, voor een beeld na de controle. */
      if (pre === LOCK_ITEMS.length && q.get("fout")) S.lock.place[0] = LOCK_ITEMS[0].a === "arts" ? "chef" : "arts";
      S.lock.cur = pre ? nextOpen(pre - 1) : 0;
      if (pre) paintLock();
      if (pre === LOCK_ITEMS.length && q.get("fout")) checkLock();
      return true;
    }
    if (name === "sluisopen") { demo(low, true); S.screen = "luchtsluis"; screenLockOpen(); return true; }
    if (name === "resultaat") { demo(low, true); screenDebrief(); return true; }
    if (name === "aarde") { demo(low, true); S.passed = pctNow() >= 70; if (S.passed) S.rank = "Commander"; screenEarth(); return true; }
    return false;
  }

  if (!jump()) screenStart();
})();
