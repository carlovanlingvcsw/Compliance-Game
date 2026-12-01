/* Puzzel de persoon. Onderwerp: wat is een persoonsgegeven.
   Een bericht verlaat het station met losse gegevens. De speler scant ze één voor één en ziet het
   crewbord van de aankomsthal krimpen. Wijzen de gegevens samen één persoon aan, dan is het een
   persoonsgegeven, ook zonder naam. Wie oordeelt voordat alles gescand is, durft: dat levert
   een kristal op als het oordeel klopt. */
(function () {
  "use strict";
  const { game, icon, crewFace, rng, esc, $, $$, h, wait } = Mini;

  /* ---------- De crew van deze dienst: 21 mensen, vast gegenereerd ---------- */
  const DEPTS = [["Bridge", 3], ["Medical bay", 3], ["Cargo dock", 5], ["Administration", 3], ["Canteen", 2], ["Technical", 4], ["Communications", 1]];
  const JOBS = { "Bridge": ["navigator", "helmsman"], "Medical bay": ["nurse", "lab technician"], "Cargo dock": ["dock worker", "loadmaster"], "Administration": ["administrator", "scheduler"], "Canteen": ["cook", "waiter"], "Technical": ["mechanic", "electrician"], "Communications": ["communications officer"] };
  const r = rng(2247);
  const crew = [];
  DEPTS.forEach(([d, n]) => { for (let i = 0; i < n; i++) crew.push({ dept: d, job: JOBS[d][i % JOBS[d].length], cap: false }); });
  crew.forEach((c, i) => { c.id = i; c.pass = "C-" + (1170 + i * 4 + ((r() * 3) | 0)); c.shift = i % 3 === 2 ? "nacht" : "dag"; c.year = 2204 + ((i * 7) % 24); });
  // Vaste feiten die de rondes nodig hebben
  crew.filter((c) => c.dept === "Cargo dock").forEach((c, i) => { c.shift = i < 3 ? "nacht" : "dag"; c.job = i === 0 ? "crane operator" : i % 2 ? "dock worker" : "loadmaster"; });
  crew.find((c) => c.dept === "Medical bay").pass = "C-1182";
  [2, 9, 15, 20].forEach((i) => { crew[i].cap = true; }); crew[15].pass = "C-1214";
  const order = Mini.shuffle(crew, 9);

  /* ---------- De berichten ---------- */
  const ROUNDS = [
    { title: "List for the canteen", to: "Canteen supplier Stellar Foods", subject: "Extra meal night shift", why: "Three ordinary details together point to one crew member. Then it is personal data, even though no name is attached.",
      text: ["Please add one extra meal for the", "of the", "on the", "this week."], cards: [["Job", "crane operator", (c) => c.job === "crane operator"], ["Department", "cargo dock", (c) => c.dept === "Cargo dock"], ["Shift", "night shift", (c) => c.shift === "nacht"]],
      hint: "Look at what is left after the job. How many crane operators does the station have?",
      fix: { q: "Fix the message: click the detail that has to go.", field: 0, newText: "removed", okWhy: "Without the job a group of three is left. The canteen knows enough to cook, and nobody can be identified.",
        wrong: { 1: "Without the department the canteen doesn't know where the meal should go, and the job still points to one person.", 2: "Without the shift the canteen doesn't know when, and the job still points to one person." },
        pred: (c) => c.dept === "Cargo dock" && c.shift === "nacht" } },
    { title: "Gym schedule", to: "The whole crew", subject: "New gym times", why: "After both details a group is left. Nobody can be identified this way with reasonable means, so this is not personal data.",
      text: ["The gym is reserved for crew on the", "who were", ". Everyone else can use it after 18.00."], cards: [["Shift", "day shift", (c) => c.shift === "dag"], ["Born", "born after 2215", (c) => c.year > 2215]],
      hint: "A detail is about one person if you can identify that person. How big is the group at the end?" },
    { title: "A found pass", to: "The Data Watch", subject: "Pass found in corridor B", why: "A pass number belongs to exactly one crew member. You don't need a name to know who it is.",
      text: ["In corridor B there was an access pass with", ". Who can collect it?"], cards: [["Pass number", "number C-1182", (c) => c.pass === "C-1182"]],
      hint: "A number without a name can still point to one person. How many people have this pass number?" },
    { title: "Statistics for the captain", to: "Captain Vega", subject: "Pay per department", why: "An average over four people says nothing about any one of them. This is not personal data.",
      text: ["The", "of department", "has risen by 2 percent this year."], cards: [["Detail", "average pay", () => true], ["Department", "Technical", (c) => c.dept === "Technical"]],
      hint: "An average is about a group. How many people count?" },
    { title: "Same statistics, another department", to: "Captain Vega", subject: "Pay per department, continued", why: "Communications has one crew member. The average pay of that department is simply his pay, so it is personal data.",
      text: ["The", "of department", "has risen by 6 percent this year."], cards: [["Detail", "average pay", () => true], ["Department", "Communications", (c) => c.dept === "Communications"]],
      hint: "The same question as just now, but count carefully how many people work in this department.",
      fix: { q: "Fix the statistics: click the detail you change.", field: 1, newText: "Bridge and Communications", okWhy: "Merged with the Bridge it is an average over four people. Nobody can be identified and the captain can still use the figures.",
        wrong: { 0: "Without the average pay the statistics are of no use to the captain. The problem is the small department." },
        pred: (c) => c.dept === "Communications" || c.dept === "Bridge" } },
    { title: "Airlock footage", to: "Kepler Security", subject: "Suspicious movement airlock 3", why: "In the footage you only see a cap. Add the access log and it is one crew member. Details you can link together make someone identifiable.",
      text: ["The camera footage shows a", ". According to the", "that person went outside at 14.02."], cards: [["Camera image", "person with a cap, from behind", (c) => c.cap], ["Access log", "access log of pass C-1214", (c) => c.pass === "C-1214"]],
      hint: "You can't see a face. But what happens if you link the footage to the access log?" }
  ];
  [(n) => n === 1 ? "Three details together. Only the crane operator from the night shift is left." : `Three details together. A group of ${n} is left.`,
   (n) => `Day shift and born after 2215 together. A group of ${n} is left.`,
   (n) => n === 1 ? "One pass number. Exactly one crew member has pass C-1182." : `Pass C-1182 matches ${n} crew members.`,
   (n) => `The Technical average is about a group of ${n} crew members.`,
   (n) => n === 1 ? "Communications has only one crew member. The average is simply his pay." : `Communications has ${n} crew members.`,
   (n) => n === 1 ? "Camera footage and access log together. Only the holder of pass C-1214 is left." : `Camera footage and access log together leave ${n} crew members.`].forEach((f, i) => { ROUNDS[i].outcome = f; });
  ["One crane operator on the night shift, so identifiable. Remove the job and it can go.",
   "Day shift and born after 2215 leave a group. Nobody can be identified.",
   "A pass number belongs to exactly one crew member, even without a name.",
   "An average over four people in Technical says nothing about any one of them.",
   "Communications has one crew member, so the average is his pay. Merge it with the Bridge.",
   "Camera footage plus access log points to the holder of pass C-1214."].forEach((t, i) => { ROUNDS[i].line = t; });
  ROUNDS.forEach((R) => { const left = crew.filter((c) => R.cards.every((k) => k[2](c))); R.left = left.length; R.answer = left.length === 1 ? "ja" : "nee"; });

  const G = game({ id: "puzzel-de-persoon", title: "Puzzle the person", topic: "What is personal data", module: "Arrivals hall", max: ROUNDS.length * 10, steps: ["Briefing", "Message 1", "Message 2", "Message 3", "Message 4", "Message 5", "Message 6", "Debriefing"], onStart: () => play(0) });

  /* ---------- Briefing: het crewbord en een bericht op de scanner ---------- */
  const faceG = (seed, x, y, s, opts) => `<g transform="translate(${x} ${y}) scale(${s})">${crewFace(seed, opts).replace(/<svg[^>]*>|<\/svg>/g, "")}</g>`;
  const art = `<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg" font-family="Figtree,Inter,sans-serif">
    <defs><linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e2c58"/><stop offset="1" stop-color="#061631"/></linearGradient>
    <linearGradient id="beam" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#67caff" stop-opacity=".6"/><stop offset="1" stop-color="#67caff" stop-opacity="0"/></linearGradient></defs>
    <rect width="480" height="360" fill="url(#wall)"/>
    <g stroke="#13559b" stroke-width="2" fill="none"><path d="M0 40h480M0 300h480"/><path d="M120 0v40M360 0v40M60 300v60M420 300v60"/></g>
    <rect x="34" y="56" width="412" height="214" rx="14" fill="#08214a" stroke="#2a6bb0" stroke-width="2"/>
    <rect x="34" y="56" width="412" height="30" rx="14" fill="#0c2f5f"/><rect x="34" y="72" width="412" height="14" fill="#0c2f5f"/>
    <text x="52" y="76" font-size="14" font-weight="700" fill="#d3efff">Arrivals hall crew board</text>
    <circle cx="424" cy="71" r="5" fill="#05df72"/>
    ${Array.from({ length: 12 }, (_, i) => { const x = 52 + (i % 6) * 64, y = 98 + Math.floor(i / 6) * 84, lit = i === 8; return `<g opacity="${lit ? 1 : i % 4 === 1 ? 0.25 : 0.55}"><rect x="${x}" y="${y}" width="56" height="74" rx="8" fill="#0c2f5f" stroke="${lit ? "#ffb900" : "#2a6bb0"}" stroke-width="${lit ? 3 : 1.2}"/>${faceG(800 + i, x + 3, y + 3, 0.42)}<rect x="${x}" y="${y + 56}" width="56" height="18" rx="4" fill="${lit ? "#ffb900" : "#06224c"}"/></g>`; }).join("")}
    <path d="M140 360 L240 272 L340 360 Z" fill="url(#beam)"/>
    <g transform="translate(116 292)"><rect width="248" height="56" rx="12" fill="#0a2550" stroke="#67caff" stroke-width="2"/>
      <rect x="12" y="14" width="70" height="28" rx="7" fill="#13559b"/><text x="47" y="33" font-size="13" font-weight="700" fill="#fff" text-anchor="middle">job</text>
      <rect x="90" y="14" width="70" height="28" rx="7" fill="#13559b"/><text x="125" y="33" font-size="13" font-weight="700" fill="#fff" text-anchor="middle">department</text>
      <rect x="168" y="14" width="68" height="28" rx="7" fill="#ffb900"/><text x="202" y="33" font-size="13" font-weight="700" fill="#2a1600" text-anchor="middle">shift</text></g>
  </svg>`;
  G.intro({
    lead: "Six messages leave the station today. There is no name in them, just separate details. You scan them and see who is left on the crew board.",
    who: "ARIA",
    line: "A name is not needed to identify someone. If one crew member is left after the details, the message is about a person.",
    rules: [["search", "Click a highlighted detail to scan it. The crew board dims everyone who no longer matches and counts how many crew members are left."], ["user", "One crew member left? Then it is <b>personal data</b>. A group stays a group."], ["gem", "Dare to choose before everything is scanned? If you're right, you earn a crystal. A mistake costs shield."]],
    art, note: "Six messages, about 4 minutes"
  });

  /* ---------- Een ronde ---------- */
  let R, idx, scanned, answered, fixing = false; const done = [], res = [];
  const hintBtn = () => `<button class="btn sm ghost" type="button" data-hint>${icon("bulb", "sm")}Hint</button><span class="hintcost">${esc(G.hintLabel())}</span>`;
  const field = (j) => `<button class="pp-field c${j}" type="button" data-k="${j}" aria-label="Scan ${esc(R.cards[j][0])}: ${esc(R.cards[j][1])}"><span class="lbl">${esc(R.cards[j][0])}</span>${esc(R.cards[j][1])}</button>`;
  function message() {
    let out = "";
    R.text.forEach((t, j) => { out += esc(t) + " "; if (R.cards[j]) out += field(j) + " "; });
    for (let j = R.text.length; j < R.cards.length; j++) out += field(j) + " ";
    return out.replace(/ \./g, ".");
  }
  function play(i) {
    idx = i; R = ROUNDS[i]; scanned = new Set(); answered = false; fixing = false;
    G.setStep(i + 1);
    G.head(R.title, `<span class="chip">Message ${i + 1} of ${ROUNDS.length}</span>`);
    G.stage.innerHTML = "";
    const n = h(`<div class="pp fade-in">
      <div class="pp-left">
        <section class="pp-board" aria-label="Arrivals hall crew board">
          <div class="pp-board-top"><span class="lamp"></span><b>Arrivals hall crew board</b><span class="pp-key"  aria-label="Boxes under each portrait">${R.cards.map((c, j) => `<span><i class="c${j}"></i>${esc(c[0])}</span>`).join("")}</span><span class="grow"></span><p class="pp-count" data-countbox><span data-countpre>All</span> <b data-count>${crew.length}</b> <span data-countlbl>match</span></p></div>
          <div class="pp-trail" data-trail><span>Scan a detail. Whoever doesn't match is dimmed.</span></div>
          <div class="pp-grid" data-grid>${order.map((c) => `<div class="pp-face" data-id="${c.id}"><div class="pp-pips">${R.cards.map((_, j) => `<i class="c${j}"></i>`).join("")}</div><div class="pp-pic">${crewFace(1000 + c.id, c.cap ? { cap: true, hairStyle: "short" } : undefined)}</div><span>${esc(c.dept)}</span></div>`).join("")}</div>
        </section>
        <div data-say>${G.sayHTML("ARIA", "Click a highlighted detail to scan it.", { side: hintBtn() })}</div>
      </div>
      <section class="pp-side">
        <article class="pp-msg" aria-label="Message leaving the station">
          <div class="pp-msg-bar">${icon("mail", "sm")}<span>Outgoing message</span><span class="grow"></span><span class="pp-stamp">Not sent yet</span></div>
          <dl class="pp-msg-meta"><dt>To</dt><dd>${esc(R.to)}</dd><dt>Subject</dt><dd>${esc(R.subject)}</dd></dl>
          <p class="pp-msg-body">${message()}</p>
          <p class="pp-msg-foot">${icon("search", "sm")}<span data-scanstate>${R.cards.length} ${R.cards.length === 1 ? "detail" : "details"} to scan</span><span class="pp-legend2"><span><i></i>still to scan</span><span><i class="d"></i>scanned</span></span></p>
        </article>
        <div class="pp-q" data-q>
          <h3>Is this message about one person?</h3>
          <p class="pp-dare" data-dare>${icon("gem", "sm")}<span>Choose before you scan everything. Right is a crystal.</span></p>
          <div class="pp-choices">
            <button class="pp-choice" type="button" data-a="ja">${icon("user", "lg")}<span><b>Personal data</b><small>It points to one crew member</small></span></button>
            <button class="pp-choice" type="button" data-a="nee">${icon("users", "lg")}<span><b>Not personal data</b><small>It stays a group</small></span></button>
          </div>
        </div>
        <aside class="pp-stakes" data-stakes>${stakes()}</aside>
      </section>
    </div>`);
    G.stage.appendChild(n);
    $$("[data-k]", n).forEach((b) => b.addEventListener("click", () => fixing ? repair(+b.dataset.k) : scan(+b.dataset.k)));
    $$("[data-a]", n).forEach((b) => b.addEventListener("click", () => decide(b.dataset.a)));
    $("[data-hint]", n).addEventListener("click", hint);
    update(false);
  }

  /* Voortgang als strook, zonder cijfers in de vakjes: leest niet als een rij antwoordknoppen. */
  function stakes() {
    const st = ROUNDS.map((x, k) => `<li class="${done[k] || (k === idx ? "now" : "")}"></li>`).join("");
    const line = R.fix ? "Right is 6 points, fixing it another 4." : "Right is 10 points. Wrong costs shield.";
    return `<p class="pp-stake-line">${icon("shield", "sm")}<span>${line}</span></p><div class="pp-prog"><span class="pp-prog-lbl">Message ${idx + 1} of ${ROUNDS.length}</span><ol class="pp-prog-bar" aria-hidden="true">${st}</ol></div>`;
  }
  function mark(j) {
    $$(".pp-face", G.stage).forEach((f) => { if (R.cards[j][2](crew[+f.dataset.id])) $(`.pp-pips i.c${j}`, f).classList.add("on"); });
  }
  function matches() { return crew.filter((c) => [...scanned].every((j) => R.cards[j][2](c))); }
  function update(animate) {
    const left = matches(), ids = new Set(left.map((c) => c.id));
    // Wie afvalt, valt gestaffeld af over het bord
    let k = 0;
    $$(".pp-face", G.stage).forEach((f) => {
      const on = ids.has(+f.dataset.id), was = !f.classList.contains("off");
      f.style.transitionDelay = animate && was && !on ? (k++ * 35) + "ms" : "0ms";
      f.classList.toggle("off", !on); f.classList.toggle("one", on && left.length === 1);
    });
    const cnt = $("[data-count]", G.stage), lbl = $("[data-countlbl]", G.stage), box = $("[data-countbox]", G.stage), pre = $("[data-countpre]", G.stage);
    const from = +cnt.textContent, to = left.length;
    pre.textContent = scanned.size ? "Still" : "All";
    // getal en werkwoord lopen samen: "Nog 1 past", "Nog 7 passen"
    const show = (v) => { cnt.textContent = v; lbl.textContent = v === 1 ? "matches" : "match"; box.classList.toggle("single", v === 1); };
    if (to < from && animate && !Mini.reduce) { box.classList.remove("bump"); void box.offsetWidth; box.classList.add("bump"); }
    if (!animate || Mini.reduce) { show(to); return; }
    const t0 = performance.now(); const step = (now) => { const q = Math.min(1, (now - t0) / 600); show(Math.round(from + (to - from) * q)); if (q < 1) requestAnimationFrame(step); }; requestAnimationFrame(step);
  }
  async function scan(j) {
    if (scanned.has(j) || answered) return;
    scanned.add(j); Mini.sound.play("tap");
    const b = $(`[data-k="${j}"]`, G.stage); b.classList.add("done"); b.disabled = true;
    const grid = $("[data-grid]", G.stage); grid.classList.remove("sweep"); void grid.offsetWidth; grid.classList.add("sweep");
    await wait(320); mark(j); update(true);
    const rest = R.cards.length - scanned.size;
    $("[data-scanstate]", G.stage).textContent = rest ? `${rest} left to scan` : "Everything scanned";
    if (!rest) $("[data-dare]", G.stage).innerHTML = `${icon("check", "sm")}<span>Everything has been scanned. What is your verdict?</span>`;
    const n = matches().length;
    sayLine(`${R.cards[j][0]} ${R.cards[j][1]} has been scanned. ${n === 1 ? "One crew member still matches." : `Another ${n} crew members match.`} Is the message about one person?`);
  }
  function sayLine(t, mood) { $("[data-say]", G.stage).innerHTML = G.sayHTML("ARIA", t, { mood, side: answered ? "" : hintBtn() }); const hb = $("[data-hint]", G.stage); if (hb) hb.addEventListener("click", hint); }
  function hint() { const cost = G.hint(); sayLine(R.hint + (cost ? " That cost 10 percent shield." : "")); }

  async function decide(a) {
    if (answered) return; answered = true;
    const dared = scanned.size < R.cards.length, ok = a === R.answer;
    $$("[data-a]", G.stage).forEach((b) => { b.disabled = true; b.classList.toggle("picked", b.dataset.a === a); });
    // de rest van de gegevens alsnog scannen, zodat je ziet waarom
    for (let j = 0; j < R.cards.length; j++) if (!scanned.has(j)) { await wait(220); scanned.add(j); const b = $(`[data-k="${j}"]`, G.stage); b.classList.add("done", "auto"); b.disabled = true; mark(j); update(true); await wait(Mini.reduce ? 100 : 650); }
    const trail = $("[data-trail]", G.stage);
    trail.innerHTML = `<p class="pp-outcome ${R.left === 1 ? "one" : ""}">${esc(R.outcome(R.left))}</p>`;
    done[idx] = ok ? "ok" : "bad"; $("[data-stakes]", G.stage).innerHTML = stakes();
    $("[data-scanstate]", G.stage).textContent = "Everything scanned";
    $$("[data-k]", G.stage).forEach((b) => (b.disabled = true));
    const stamp = $(".pp-stamp", G.stage);
    stamp.textContent = R.answer === "ja" ? "Contains personal data" : "Not personal data";
    stamp.classList.add(R.answer === "ja" ? "warn" : "ok");
    const vpts = R.fix ? 6 : 10;
    G.record({ result: ok ? "goed" : "fout", points: ok ? vpts : 0, shield: ok ? 0 : 15, q: R.title, a: a === "ja" ? "Personal data" : "Not personal data", why: R.why, title: ok ? (dared ? "Right, crystal earned" : "Right") : "Not right", short: R.left === 1 ? "One crew member was left." : `A group of ${R.left} is left.` });
    // Kristal zonder eigen pil, zodat het rondelabel in beeld blijft
    if (ok && dared) G.gem();
    res[idx] = { a: a === "ja" ? "Personal data" : "Not personal data", ok, fix: null };
    const last = idx === ROUNDS.length - 1;
    const one = R.left === 1 ? crew.find((c) => R.cards.every((k) => k[2](c))) : null;
    sayLine((ok && dared ? "Daring and right, that is a crystal. " : "") + (R.fix ? "Now fix it. Click the detail in the message that you change." : ok ? "Well spotted." : "Not right. Look at who is left on the board."), ok ? "ok" : "bad");
    const q = $("[data-q]", G.stage);
    $(".pp-side", G.stage).classList.add("after");
    q.className = "pp-q pp-fb fade-in " + (ok ? "ok" : "bad");
    q.innerHTML = `<div class="pp-fb-head"><span class="pp-fb-ic">${icon(ok ? "check" : "x", "lg")}</span><div class="grow"><b>${ok ? (dared ? "Right, and daring" : "Right") : "Not right"}</b><span>${R.answer === "ja" ? "This is personal data" : "This is not personal data"}</span></div>
      ${one ? `<div class="pp-fb-face">${crewFace(1000 + one.id, one.cap ? { cap: true, hairStyle: "short" } : undefined)}</div>` : `<div class="pp-fb-group"><b>${R.left}</b><span>left</span></div>`}</div>
      <p>${esc(R.why)}</p>
      ${R.fix ? `<div class="pp-fix" data-fix><h4>${icon("pen", "sm")}${esc(R.fix.q)}</h4><p class="pp-fixhint">The details in the message above are clickable again. Fixing it properly earns 4 points.</p></div>` : ""}
      <div class="actions" data-nextrow ${R.fix ? "hidden" : ""}><button class="btn" type="button" data-next>${last ? "To the debriefing" : "Next message"}${icon("arrow")}</button>${!ok ? `<span class="hint-note">Minus 15 percent shield</span>` : ""}</div>`;
    $("[data-next]", q).addEventListener("click", () => last ? end() : play(idx + 1));
    if (R.fix) { $$("[data-k]", G.stage).forEach((b) => { b.disabled = false; b.classList.add("fixable"); }); $("[data-k]", G.stage).focus({ preventScroll: true }); fixing = true; }
    else $("[data-next]", q).focus({ preventScroll: true });
  }

  /* Tweede handeling in sommige rondes: het bericht repareren zodat het toch weg kan. */
  async function repair(j) {
    if (!fixing) return; fixing = false;
    const F = R.fix, ok = j === F.field, q = $("[data-q]", G.stage);
    $$("[data-k]", G.stage).forEach((b) => { b.disabled = true; b.classList.remove("fixable"); });
    const picked = $(`[data-k="${j}"]`, G.stage), right = $(`[data-k="${F.field}"]`, G.stage);
    if (!ok) { picked.classList.add("wrongfix"); }
    if (res[idx]) res[idx].fix = { ok, what: R.cards[j][0].toLowerCase() };
    G.record({ result: ok ? "goed" : "fout", points: ok ? 4 : 0, shield: ok ? 0 : 10, q: R.title + ": fixing", a: R.cards[j][0] + " changed", why: ok ? F.okWhy : F.wrong[j] + " Right was: " + R.cards[F.field][0].toLowerCase() + " change.", title: ok ? "Fixed" : "Doesn't solve it", short: ok ? F.okWhy : F.wrong[j] });
    await wait(ok ? 150 : 900);
    // het goede gegeven wordt doorgehaald of aangepast, het bord laat de groep zien
    right.classList.add("fixedtok");
    right.innerHTML = `<span class="lbl">${esc(R.cards[F.field][0])}</span><s>${esc(R.cards[F.field][1])}</s>${F.newText === "removed" ? "" : " " + esc(F.newText)}`;
    const left = crew.filter(F.pred), ids = new Set(left.map((c) => c.id));
    $$(".pp-face", G.stage).forEach((f) => { const on = ids.has(+f.dataset.id); f.style.transitionDelay = "0ms"; f.classList.toggle("off", !on); f.classList.remove("one"); f.classList.toggle("fixed", on); });
    $("[data-count]", G.stage).textContent = left.length; $("[data-countpre]", G.stage).textContent = "Now"; $("[data-countlbl]", G.stage).textContent = "match"; $("[data-countbox]", G.stage).classList.remove("single");
    $("[data-trail]", G.stage).innerHTML = `<p class="pp-outcome fixed">After the fix there is a group of ${left.length} left. Nobody can be identified.</p>`;
    const stamp = $(".pp-stamp", G.stage); stamp.textContent = "Fixed, can be sent"; stamp.className = "pp-stamp ok";
    $("[data-fix]", q).insertAdjacentHTML("beforeend", `<p class="pp-fixwhy ${ok ? "ok" : "bad"}">${icon(ok ? "check" : "x", "sm")}<span>${esc(ok ? F.okWhy : F.wrong[j] + " The board shows the right fix.")}</span></p>`);
    $(".pp-fixhint", q).remove();
    $("[data-nextrow]", q).hidden = false; $("[data-next]", q).focus({ preventScroll: true });
  }

  function review() {
    return ROUNDS.map((x, i) => {
      const r = res[i]; if (!r) return { result: "fout", q: `${i + 1}. ${x.title}`, a: "Not answered", why: x.line };
      const fixTxt = r.fix ? (r.fix.ok ? `, ${r.fix.what} changed correctly` : `, ${r.fix.what} changed (not right)`) : "";
      const result = r.fix ? (r.ok && r.fix.ok ? "goed" : r.ok || r.fix.ok ? "half" : "fout") : r.ok ? "goed" : "fout";
      return { result, q: `${i + 1}. ${x.title}`, a: r.a + fixTxt, why: x.line };
    });
  }
  function end() {
    G.finish({ review: review(), takeaway: "Does a detail, directly or by linking, point to one person? Then it is personal data, even without a name." });
  }

  /* ---------- Vaste standen voor schermafbeeldingen (?shot=) ---------- */
  if (G.shot) {
    G.begin();
    if (G.shot === "play") { scan(1); setTimeout(() => scan(2), 400); }
    if (G.shot === "feedback") { scan(1); setTimeout(() => decide("ja"), 500); setTimeout(() => repair(0), 4200); }
    if (G.shot === "result") { [["goed", 10, 0], ["goed", 10, 0], ["fout", 0, 15], ["goed", 10, 0], ["goed", 6, 0], ["goed", 10, 0]].forEach(([rs, p, sh], i) => { const a = rs === "goed" ? (ROUNDS[i].answer === "ja" ? "Personal data" : "Not personal data") : "Not personal data"; G.record({ result: rs, points: p, shield: sh, q: ROUNDS[i].title, a, why: ROUNDS[i].why, toast: false }); res[i] = { a, ok: rs === "goed", fix: ROUNDS[i].fix ? { ok: true, what: ROUNDS[i].cards[ROUNDS[i].fix.field][0].toLowerCase() } : null }; }); G.gem(); G.gem(); end(); }
  }
  window.__pp = { ROUNDS };
})();
