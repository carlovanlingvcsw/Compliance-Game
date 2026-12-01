/* Het telefoontje. Onderwerp: phishing en beveiliging, module Vrachtdok.
   Op de communicatieconsole van het Vrachtdok komt een gesprek binnen. "Jeroen van IT-beheer" vraagt
   om de inlogcode die op je telefoon staat. Per beurt kies je wat je zegt, of je tikt de code aan om hem
   voor te lezen. De drukmeter laat zien welk drukmiddel hij op welk moment inzet, en aarzelen laat de druk
   oplopen. Daarna bel je iemand terug en meld je het, of niet. Elke route eindigt in een eigen afloop. */
(function () {
  "use strict";
  const { game, icon, esc, $, $$, h, wait, FACES, crewFace } = Mini;
  const CODE = "482913", NUM_BAD = "0247\u00a04409", NUM_OK = "0247\u00a04400";
  const JEROEN = crewFace(7711, { hairStyle: "short", hair: "#5b3a1e", skin: "#e8c2a0", suit: "#0c2f5f", accent: "#ffb900", glasses: true });
  /* Korte houding per antwoord, zonder te verraden wat goed is. */
  const STANCE = { nummer: "verify", zijnnummer: "verify", half: "partly", weiger: "refuse", waarom: "verify", mail: "verify", ophangen: "refuse", laatste: "partly", alles: "go along",
    bram: "ask a colleague", terugbeller: "call back", intranet: "call back", niemand: "wait", reset: "partly", eerlijk: "report", zwijg: "say nothing", jeroen: "verify", melden: "report" };
  const FEMKE = crewFace(4400, { hairStyle: "bob", hair: "#3b2414", skin: "#d7a782", suit: "#0a6dbe", accent: "#7bf1a8", glasses: false });
  const TACTICS = { gezag: "Authority", kennis: "He knows you", haast: "Urgency", dreiging: "Threat" };

  /* Regels van de beller. Een stuk tussen [[middel|...]] is een drukmiddel: dat lampje gaat aan op het moment dat hij het zegt. */
  const TURNS = [
    { key: "vraag", step: "The question", who: "Jeroen", ask: "What do you say?", base: 10, timed: 18,
      line: () => "Good morning, this is Jeroen from [[gezag|IT support]]. You're [[kennis|the cadet on the Cargo dock]], aren't you? We're seeing strange login attempts. [[dreiging|I have to block your account.]] You'll get a code in your app in a moment. Could you read it out to me?",
      hint: "Who is asking for your code here? And who never does that?",
      aria: () => G.calm ? "He wants your code. Take your time, hesitating costs nothing here." : "He wants you to answer quickly. Quick is not the same as right.",
      opts: () => [
        { id: "nummer", t: "What is your staff number, by the way, Jeroen?", r: "fout", p: 0, sh: 10, say: "Of course. P-20417. [[haast|Will you read out the code now? It expires soon.]]", gev: "He gives a number without hesitation and keeps pushing.", why: "A caller can give any number, so this checks nothing. You stay in his conversation and he feels confirmed. You really check via a channel you choose yourself, such as the service desk number on the intranet." },
        { id: "half", t: "First three digits, then you'll see it's really me.", r: "fout", p: 0, sh: 20, leak: [0, 1, 2], say: "Great. [[haast|And the last three? It expires soon.]]", gev: "He writes them down and wants the rest straight away.", why: "Even three digits are too many. The service desk or an administrator never asks for your login code, not even part of it." },
        { id: "weiger", t: "No codes over the phone, I'm hanging up now.", r: "goed", p: 25, sh: 0, say: "[[dreiging|Wait, don't hang up! Then your account really will be locked.]]", gev: "He's startled and tries to keep you on the line. You gave nothing.", why: "The service desk and administrators never ask for your password or your login code. Anyone who does cannot be trusted." },
        { id: "waarom", t: "Why do you actually need my code?", r: "half", p: 10, sh: 5, say: "The system is in emergency mode. [[haast|I really need that code now.]]", gev: "He has a story ready straight away and keeps pushing.", why: "Partly right. You distrust the question, but you miss the most important thing. Anyone who asks for your login code cannot be trusted, and then you hang up. With a question you stay in his conversation and he always has an answer ready." }
      ] },
    { key: "druk", step: "The pressure", who: "Jeroen", ask: "What do you say now?", base: 35, timed: 12,
      line: () => "Listen. [[gezag|Captain Vega is waiting for this.]] [[dreiging|In two minutes your account will be locked.]] [[kennis|You work with Bram, don't you?]] [[haast|" + (S.leak.length ? "Just the last three, then you're done." : "Just that code, then you're done.") + "]]",
      hint: "Look at the pressure meter. The more pressure someone applies, the more reason to hang up.",
      aria: () => "The meter is spiking. Listen to everything he's using.",
      opts: () => [
        { id: "mail", t: "No, not now. Email me first from your station address.", r: "half", p: 10, sh: 10, say: "On its way. I'll call you back shortly.", gev: "He promises an email and hangs up. He can forge an email like that himself.", why: "Partly right. You give nothing now, but you miss the most important thing. You give a login code to nobody, not even after an email. And he can just as easily forge such an email." },
        { id: "ophangen", t: "No, I'm not giving you a single digit. I'm hanging up now.", r: "goed", p: 25, sh: 0, hang: true, gev: "The line is dead and the pressure is gone. Now you can calmly check for yourself.", why: "The harder someone pushes, the more reason to hang up. Hanging up isn't rude, it's safe." },
        { id: "zijnnummer", t: "I'll hang up and call you back on this number.", r: "fout", p: 0, sh: 10, hang: true, gev: "If you call this number later, you'll simply be talking to him again.", why: "Hanging up is right, but calling back on his number checks nothing. Choose the known service desk number yourself." },
        S.leak.length
          ? { id: "laatste", t: "Fine, the last three, and then I'll report it straight away.", r: "fout", p: 0, sh: 20, leak: [3, 4, 5], say: "Great, thank you. I'll take it from here.", gev: "He thanks you and hangs up. Now he can log in as you.", why: "Reporting afterwards is good, but by then he already has your code. That someone knows Bram proves nothing." }
          : { id: "alles", t: "Fine, I'll read it out and report it straight afterwards.", r: "fout", p: 0, sh: 25, leak: [0, 1, 2, 3, 4, 5], say: "Great, thank you. I'll take it from here.", gev: "He thanks you and hangs up. Now he can log in as you.", why: "Reporting afterwards is good, but by then he already has your code. You give a login code to nobody, not even to IT support." }
      ] },
    { key: "terug", step: "Calling back", who: null, ask: "Who do you call now?",
      line: () => "The call is over. Your phone shows his number and the service desk number you looked up on the intranet.",
      hint: "Compare the two numbers on your phone. Which number did you look up yourself?",
      aria: () => "There are two numbers on your phone. Look carefully.",
      opts: () => [
        { id: "bram", t: "Call Bram, he knows everyone on the dock.", r: "half", p: 10, sh: 5, say: "Jeroen? No idea. Just call the service desk.", gev: "Bram doesn't know a Jeroen and doesn't know what to do either. You've lost time.", why: "Partly right. Checking is smart, but you miss the most important thing. Bram can't see who called and can't block anything. The service desk can, via the number you looked up yourself." },
        { id: "terugbeller", t: `Call back via caller ID, ${NUM_BAD}.`, r: "fout", p: 0, sh: 10, say: "Jeroen, IT support. [[kennis|Ah, there you are again.]]", gev: "Jeroen answers. You are talking to the caller himself again.", why: "That is the caller's number. Calling back via caller ID proves nothing. Choose the known number yourself." },
        { id: "intranet", t: `The service desk via the intranet, ${NUM_OK}.`, r: "goed", p: 25, sh: 0, gev: "You call the number you looked up yourself. Femke from the service desk answers.", why: "You check via a channel you choose yourself, not via the caller's number." },
        { id: "niemand", t: "Nobody yet. First I'll write down what he said.", r: "fout", p: 0, sh: 10,
          gev: S.leak.length ? "Nobody knows your code is gone. The caller has a free hand." : "Nobody knows about the call. He can calmly call a colleague.",
          why: S.leak.length ? "Writing it down is useful, but your code is gone and waiting makes it worse. Report it straight away via the known number and change your password via the portal you know." : "Writing it down is useful, but reporting comes first, even if you gave nothing. Maybe he is already calling a colleague who is less alert." }
      ] },
    { key: "meld", step: "Reporting", who: "Femke", ask: "What do you tell the service desk?",
      line: () => "Service desk Orion, Femke speaking. How can I help you?",
      hint: "What does the service desk need to protect your account and warn the crew?",
      aria: () => "The service desk is listening. What do they need to know from you?",
      opts: () => S.leak.length ? [
        { id: "reset", t: "Could you just reset my password?", r: "half", p: 10, sh: 10, say: "Sure. Nothing else happened?", gev: "Your password is new, but the service desk doesn't know your code is gone.", why: "Partly right. A new password helps, but you miss the most important thing. Say what happened. Only then can the service desk see whether someone is on your account and warn the crew." },
        { id: "eerlijk", t: "A caller got my code. I'm reporting it.", r: "goed", p: 25, sh: 0, say: "Good that you called straight away. We didn't call you and there is no Jeroen in IT support. I'm blocking the sessions on your account. Change your password via the portal you know.", gev: "Femke blocks the sessions on your account. The caller is locked out again.", why: "Report straight away, say honestly what you gave and change your password via the known portal. Anyone can fall for it. Reporting quickly is what counts." },
        { id: "zwijg", t: "I had a strange caller, but I didn't say anything.", r: "fout", p: 0, sh: 15, say: "Good. Then there's nothing wrong.", gev: "Femke thinks everything is fine. Your account is wide open.", why: "Anyone who keeps quiet about what happened leaves their account open. Anyone can fall for it. Reporting honestly is what counts." }
      ] : [
        { id: "jeroen", t: "Is there a Jeroen working in your IT support team?", r: "half", p: 12, sh: 5, say: "No, I don't know that name. Why do you ask?", gev: "Femke doesn't know a Jeroen, but doesn't yet know what happened.", why: "Partly right. Checking is good, but you miss the most important thing. Say straight away what happened, who called and from which number. Then the service desk can warn the rest of the crew." },
        { id: "reset", t: "Could you reset my password just to be safe?", r: "fout", p: 0, sh: 5, say: "Sure. Did something happen?", gev: "Your password is new, but nobody knows about the caller.", why: "A new password does no harm, but you report nothing. The service desk knows nothing about the caller and can't warn the crew. Reporting is the core here." },
        { id: "melden", t: `A fake caller asked for my code, from ${NUM_BAD}.`, r: "goed", p: 25, sh: 0, say: "Good that you called. We didn't call you and there is no Jeroen in IT support. You're the third today. I'll warn the whole crew.", gev: "Femke warns the whole crew about this number.", why: "Report who called, what he asked for and from which number. That way the service desk can warn the rest of the crew." }
      ] }
  ];
  const READ = { id: "voorlezen", r: "fout", p: 0, sh: 25, say: "Great, thank you. I'll take it from here.", gev: "He thanks you and hangs up. Now he can log in as you.", why: "Reading out your code gives the caller the key to your account. The service desk or an administrator never asks for your login code." };

  const G = game({ id: "het-telefoontje", title: "The phone call", topic: "Phishing and security", module: "Cargo dock", max: 100, steps: ["Briefing", "The question", "The pressure", "Calling back", "Reporting", "Debriefing"], onStart: () => ring() });
  const S = { turn: -1, leak: [], picks: [], pressure: 0, tactics: new Set(), chosen: true, nags: 0, fast: !!G.shot || Mini.reduce };

  /* ---------- Briefing ---------- */
  const art = `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="tbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b2a58"/><stop offset="1" stop-color="#030c20"/></linearGradient>
    <linearGradient id="tmetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a6f8c"/><stop offset="1" stop-color="#22314a"/></linearGradient></defs>
    <rect width="400" height="300" fill="url(#tbg)"/>
    <rect x="24" y="40" width="236" height="220" rx="18" fill="url(#tmetal)" stroke="#90a1b9" stroke-opacity=".5"/>
    ${[[36, 52], [248, 52], [36, 248], [248, 248]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#1d293d" stroke="#90a1b9"/>`).join("")}
    <rect x="44" y="62" width="196" height="176" rx="10" fill="#06224c"/>
    <circle cx="86" cy="104" r="28" fill="#0f172b" stroke="#ff6467" stroke-width="3"/><circle cx="86" cy="98" r="11" fill="#314158"/><path d="M68 124c3-10 10-14 18-14s15 4 18 14" fill="#314158"/>
    <text x="86" y="103" text-anchor="middle" font-family="Figtree,sans-serif" font-weight="800" font-size="12" fill="#90a1b9">?</text>
    <text x="124" y="96" font-family="Figtree,sans-serif" font-weight="700" font-size="15" fill="#fff">Jeroen</text>
    <text x="124" y="114" font-family="Source Sans 3,sans-serif" font-weight="600" font-size="13" fill="#ffd230">${NUM_BAD}</text>
    <g fill="#67caff">${Array.from({ length: 22 }, (_, i) => { const hgt = 6 + Math.abs(Math.sin(i * 1.7)) * 26; return `<rect x="${58 + i * 8}" y="${170 - hgt / 2}" width="4" height="${hgt}" rx="2"/>`; }).join("")}</g>
    <path d="M70 226a42 42 0 0 1 84 0" fill="none" stroke="#1d293d" stroke-width="10" stroke-linecap="round"/>
    <path d="M70 226a42 42 0 0 1 84 0" fill="none" stroke="#ff6467" stroke-width="10" stroke-linecap="round" stroke-dasharray="132" stroke-dashoffset="22"/>
    <path d="M112 226L146 202" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="112" cy="226" r="5" fill="#fff"/>
    <rect x="168" y="206" width="60" height="10" rx="5" fill="#ff6467" opacity=".8"/><rect x="168" y="222" width="44" height="10" rx="5" fill="#ffb900" opacity=".8"/>
    <g transform="rotate(8 320 160)"><rect x="272" y="56" width="104" height="200" rx="18" fill="#0f172b" stroke="#62748e" stroke-width="3"/>
    <rect x="280" y="72" width="88" height="168" rx="10" fill="#eef3f9"/>
    <rect x="288" y="82" width="56" height="8" rx="4" fill="#0a6dbe"/>
    <text x="324" y="150" text-anchor="middle" font-family="Figtree,sans-serif" font-weight="800" font-size="22" fill="#0f172b">482 913</text>
    <rect x="290" y="166" width="68" height="6" rx="3" fill="#90a1b9"/><rect x="300" y="226" width="48" height="4" rx="2" fill="#62748e"/></g>
  </svg>`;
  G.intro({
    lead: "You are at the Cargo dock communication console. A call comes in. Someone from IT support needs you, he says. A login code appears on your phone.",
    who: "ARIA",
    line: "He sounds friendly and he knows a lot about you. Watch the pressure meter. You decide what you say and who you call afterwards.",
    rules: [["msg", "Choose what you say on each turn, or tap the code on your phone to read it out. Every choice has consequences."],
      ["alert", "The <b>pressure meter</b> shows which pressure tactic he uses at which moment. If you hesitate, the pressure rises."],
      ["gem", "Crystals for giving away not a single digit, calling back via the known number and reporting properly."]],
    art, start: "To the console", note: "Four choices, about 3 minutes"
  });

  /* ---------- Het speelveld ---------- */
  function build() {
    G.stage.innerHTML = "";
    const n = h(`<div class="tf fade-in">
      <section class="tf-console" aria-label="Cargo dock communication console">
        <div class="tf-plate"><span class="screw"></span><span>Cargo dock communication console</span><span class="led" data-led></span><span class="screw"></span></div>
        <div class="tf-screen">
          <div class="tf-caller">
            <div class="tf-face" data-face>${JEROEN}</div>
            <div class="tf-id">
              <span class="tf-state" data-state>Incoming call</span>
              <b data-name>Unknown number</b>
              <span class="tf-num" data-num><span>Caller ID</span>${NUM_BAD}</span>
            </div>
            <div class="tf-wave" data-wave aria-hidden="true">${Array.from({ length: 26 }, (_, i) => `<i style="--d:${(i * 37) % 9 / 10}s;--h:${30 + ((i * 53) % 70)}%"></i>`).join("")}</div>
          </div>
          <div class="tf-meter" data-meter>
            <div class="tf-gauge"><svg viewBox="0 0 120 70" aria-hidden="true"><path d="M12 62a48 48 0 0 1 96 0" fill="none" stroke="#1d293d" stroke-width="12" stroke-linecap="round"/>
              <path data-arc d="M12 62a48 48 0 0 1 96 0" fill="none" stroke="url(#tfg)" stroke-width="12" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/>
              <defs><linearGradient id="tfg"><stop offset="0" stop-color="#ffb900"/><stop offset="1" stop-color="#ff6467"/></linearGradient></defs>
              <g data-needle class="needle"><path d="M60 62L60 22" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/></g><circle cx="60" cy="62" r="6" fill="#fff"/></svg>
              <div><b>Pressure</b><span data-plabel>Calm</span></div></div>
            <div class="tf-mright"><ul class="tf-tactics" aria-label="Pressure tactics">${Object.keys(TACTICS).map((k) => `<li data-t="${k}" class="t-${k}">${esc(TACTICS[k])}</li>`).join("")}</ul>
            <div class="tf-push" data-push hidden><span>${icon("clock", "sm")}<b data-ptxt></b></span><div class="bar"><i data-pbar></i></div></div></div>
          </div>
          <div class="tf-leakbar" data-leakbar hidden></div>
          <div class="tf-subt" data-subt aria-live="polite"><span class="who"><span class="nu">Now</span>Console</span><p>The console is ringing.</p></div>
          <div class="tf-loghead">Earlier in the call<span data-lognote></span></div>
          <div class="tf-log" data-log></div>
        </div>
      </section>
      <section class="tf-phone-wrap" aria-label="Your phone">
        <div class="tf-phone"><div class="tf-notch"></div><div class="tf-pscreen" data-phone></div><div class="tf-home"></div></div>
      </section>
      <section class="tf-side" data-side></section>
    </div>`);
    G.stage.appendChild(n);
    phone("lock");
    if (window.ResizeObserver) new ResizeObserver(() => fitLog()).observe($("[data-log]", n));
  }

  /* ---------- Telefoon ---------- */
  function phone(mode) {
    const el = $("[data-phone]", G.stage); el.dataset.mode = mode;
    const bar = `<div class="tf-pbar"><span>09.41</span><span>${icon("lock", "sm")}</span></div>`;
    if (mode === "lock") el.innerHTML = `${bar}<div class="tf-lock"><b>09.41</b><span>Thursday</span><p>No notifications</p></div>`;
    if (mode === "code") el.innerHTML = `${bar}<div class="tf-app slide-up"><div class="tf-apphead">${icon("shield")}Orion Authenticator</div>
      <div class="tf-acc">Station account<br><span>cadet@orion.space</span></div>
      <div class="tf-codelbl">Login code</div>
      <div class="tf-code" data-code>${CODE.split("").map((d, i) => `<button type="button" data-d="${i}" disabled aria-label="Read out digit ${d}">${d}</button>`).join("")}</div>
      <button type="button" class="tf-tapbtn" data-tap hidden>${icon("hand", "sm")}<span>Read out code</span></button>
      <div class="tf-timer">${icon("lock", "sm")}Only for you</div></div>`;
    if (mode === "calls") el.innerHTML = `${bar}<div class="tf-calls slide-up"><div class="tf-apphead">${icon("phone")}Phone</div>
      <div class="tf-sub">Recent</div>
      <div class="tf-rec bad">${icon("phone", "sm")}<div><b>Unknown</b><span>${NUM_BAD}</span><small>just now, 2 minutes</small></div></div>
      <div class="tf-sub">Looked up on the intranet</div>
      <div class="tf-rec ok">${icon("building", "sm")}<div><b>Service desk Orion</b><span>${NUM_OK}</span><small>intranet.orion.space</small></div></div></div>`;
    if (mode === "desk") el.innerHTML = `${bar}<div class="tf-incall slide-up"><div class="tf-pface">${FEMKE}</div><b>Service desk Orion</b><span>${NUM_OK}</span><small>On a call</small></div>`;
    if (mode === "code") { paintLeak(); $$("[data-d]", el).forEach((b) => b.addEventListener("click", () => readCode())); $("[data-tap]", el).addEventListener("click", () => readCode()); codeLive(!S.chosen && S.turn < 2 && !!S.opts); }
  }
  function codeLive(on) {
    $$("[data-d]", G.stage).forEach((b) => { b.disabled = !on || S.leak.includes(+b.dataset.d); });
    const t = $("[data-tap]", G.stage); if (t) t.hidden = !on || S.leak.length === 6;
    $("[data-code]", G.stage)?.classList.toggle("live", on && S.leak.length < 6);
  }
  function paintLeak() {
    $$("[data-d]", G.stage).forEach((d) => d.classList.toggle("leak", S.leak.includes(+d.dataset.d)));
    const note = $("[data-leaknote]", G.stage);
    if (note) { note.hidden = !S.leak.length; $("[data-leaktxt]", G.stage).textContent = S.leak.length === 6 ? "Whole code shared with the caller" : `${S.leak.length} of 6 digits shared with the caller`; }
    const lb = $("[data-leakbar]", G.stage);
    if (S.leak.length) {
      lb.hidden = false;
      lb.innerHTML = `${icon("alert", "lg")}<div><b>${S.leak.length === 6 ? "Your whole code is with the caller" : `${S.leak.length} of 6 digits are with the caller`}</b><span>${CODE.split("").map((d, i) => `<i class="${S.leak.includes(i) ? "on" : ""}">${S.leak.includes(i) ? d : "•"}</i>`).join("")}</span></div>`;
    }
  }
  /* Cijfers vliegen zichtbaar van de telefoon naar de beller. */
  async function leak(list) {
    const fresh = list.filter((d) => !S.leak.includes(d)); if (!fresh.length) return;
    const face = $("[data-face]", G.stage).getBoundingClientRect();
    for (const d of fresh) {
      const b = $(`[data-d="${d}"]`, G.stage);
      S.leak.push(d); S.leak.sort();
      if (b && !S.fast) {
        const r = b.getBoundingClientRect(); const f = h(`<div class="tf-fly">${CODE[d]}</div>`); document.body.appendChild(f);
        b.classList.add("leak");
        f.animate([{ transform: `translate(${r.left}px, ${r.top}px) scale(1)` }, { transform: `translate(${(r.left + face.left) / 2}px, ${Math.min(r.top, face.top) - 60}px) scale(1.4)`, offset: .45 }, { transform: `translate(${face.left + 20}px, ${face.top + 16}px) scale(.6)`, opacity: .3 }], { duration: 700, easing: "cubic-bezier(.4,0,.3,1)" }).finished.then(() => f.remove());
        Mini.sound.play("bad");
        await wait(170);
      }
    }
    if (!S.fast) await wait(600);
    paintLeak();
    const lb = $("[data-leakbar]", G.stage); lb.classList.remove("flash"); void lb.offsetWidth; lb.classList.add("flash");
  }

  /* ---------- Druk ---------- */
  function setPressure(v) {
    S.pressure = Math.max(0, Math.min(100, v));
    const m = $("[data-meter]", G.stage); v = S.pressure;
    $("[data-arc]", m).style.strokeDashoffset = 100 - v;
    $("[data-needle]", m).style.transform = `rotate(${-90 + v * 1.8}deg)`;
    $("[data-plabel]", m).textContent = v >= 80 ? "Very high" : v >= 45 ? "High" : v > 15 ? "Rising" : v > 0 ? "Low" : "Calm";
    m.classList.toggle("hot", v >= 80);
    const f = $("[data-face]", G.stage); if (f) { f.classList.toggle("p-mid", v >= 45 && v < 80); f.classList.toggle("p-hot", v >= 80); }
  }
  function lightTactic(t) {
    S.tactics.add(t); S.turnTac && S.turnTac.add(t);
    const li = $(`[data-t="${t}"]`, G.stage); if (!li) return;
    li.classList.add("on"); li.classList.remove("now"); void li.offsetWidth; li.classList.add("now");
    setPressure(S.pressure + 10);
  }
  function calmDown() { setPressure(0); $$("[data-t]", G.stage).forEach((li) => li.classList.remove("on", "now")); }

  function caller(who) {
    const face = $("[data-face]", G.stage), nm = $("[data-name]", G.stage), num = $("[data-num]", G.stage), st = $("[data-state]", G.stage);
    face.classList.remove("ringing");
    if (who === "Jeroen") { face.innerHTML = JEROEN; face.classList.add("bad"); nm.innerHTML = `Jeroen <small>says: IT support</small>`; num.className = "tf-num"; num.innerHTML = `<span>Caller ID</span>${NUM_BAD}`; st.textContent = "On a call"; }
    if (who === "Femke") { face.innerHTML = FEMKE; face.classList.remove("bad"); nm.innerHTML = `Femke <small>service desk</small>`; num.className = "tf-num ok"; num.innerHTML = `<span>Called via intranet</span>${NUM_OK}`; st.textContent = "On a call"; }
    if (who === "Bram") { face.innerHTML = FACES.Bram; face.classList.remove("bad"); nm.innerHTML = `Bram <small>Cargo dock</small>`; num.className = "tf-num"; num.innerHTML = `<span>Called</span>0247 4512`; st.textContent = "On a call"; }
    if (!who) st.textContent = "Call ended";
    $("[data-led]", G.stage).classList.toggle("off", !who);
  }

  /* ---------- Ondertitel en log ---------- */
  const parse = (text) => { const out = []; text.replace(/\[\[(\w+)\|([^\]]+)\]\]|([^\[]+)/g, (_, t, a, b) => { out.push(a ? { t, s: a } : { s: b }); }); return out; };
  const plain = (text) => text.replace(/\[\[\w+\|([^\]]+)\]\]/g, "$1");
  const faceOf = (who) => who === "Femke" ? FEMKE : who === "Bram" ? FACES.Bram : JEROEN;
  let subLine = null;
  function flushSub() {
    if (!subLine) return;
    logAdd(subLine.me ? "me" : "them", subLine.text, subLine.who); subLine = null;
    $("[data-subt]", G.stage).classList.add("old");
  }
  function logAdd(kind, text, who) {
    const log = $("[data-log]", G.stage);
    const b = h(kind === "sys" ? `<div class="tf-sys">${esc(text)}</div>` : `<div class="tf-b ${kind}">${kind === "them" ? `<span class="av">${faceOf(who)}</span>` : ""}<div><span class="nm">${kind === "me" ? "You" : esc(who)}</span><p>${kind === "them" ? parse(text).map((x) => x.t ? `<mark class="t-${x.t}">${esc(x.s)}</mark>` : esc(x.s)).join("") : esc(text)}</p></div></div>`);
    log.appendChild(b); fitLog();
  }
  /* Eerder in het gesprek: alleen hele ballonnen. Wat niet past, klapt in; de kop zegt hoeveel. */
  function fitLog() {
    const log = $("[data-log]", G.stage), note = $("[data-lognote]", G.stage); if (!log) return;
    const items = Array.from(log.children); items.forEach((e) => { e.hidden = false; });
    let n = 0;
    for (const e of items) { if (log.scrollHeight <= log.clientHeight + 1 || n >= items.length - 1) break; e.hidden = true; n++; }
    if (note) note.textContent = n ? `${n} ${n === 1 ? "older line" : "older lines"} collapsed` : "";
  }
  function me(text) {
    flushSub(); subLine = { who: "You", text, me: true };
    const box = $("[data-subt]", G.stage); box.classList.remove("old"); box.classList.add("mine");
    box.innerHTML = `<span class="who"><span class="nu">Now</span>You</span><p>${esc(text)}</p>`;
  }
  function sys(text) { flushSub(); logAdd("sys", text); }
  async function speak(who, text) {
    flushSub(); subLine = { who, text };
    const box = $("[data-subt]", G.stage); box.classList.remove("old", "mine");
    box.classList.toggle("long", plain(text).length > 110);
    const segs = parse(text);
    box.innerHTML = `<span class="who"><span class="nu">Now</span><span class="av">${faceOf(who)}</span>${esc(who)}</span><p>${segs.map((x, i) => `<span data-seg="${i}" class="${x.t ? "tac t-" + x.t : ""}">${esc(x.s)}</span>`).join("")}</p>`;
    requestAnimationFrame(fitLog);
    const wave = $("[data-wave]", G.stage);
    if (S.fast) { segs.forEach((x) => x.t && lightTactic(x.t)); return; }
    wave.classList.add("on");
    const words = segs.reduce((n, x) => n + x.s.trim().split(/\s+/).length, 0), per = Math.min(150, 3600 / words);
    $$("[data-seg]", box).forEach((e) => (e.style.opacity = ".18"));
    for (let i = 0; i < segs.length; i++) {
      const e = $(`[data-seg="${i}"]`, box); e.style.opacity = "1"; e.classList.add("now");
      if (segs[i].t) lightTactic(segs[i].t);
      await wait(per * segs[i].s.trim().split(/\s+/).length);
      e.classList.remove("now");
    }
    wave.classList.remove("on");
  }

  /* ---------- Verloop ---------- */
  function ring() {
    build(); setPressure(0);
    $("[data-face]", G.stage).classList.add("ringing", "bad");
    G.head("The question", `<span class="chip">${icon("phone", "sm")}Incoming call</span>`);
    Mini.sound.play("ring");
    $("[data-side]", G.stage).innerHTML = `<div class="tf-ask fade-in"><h3>The console is ringing</h3><p class="muted">An unknown number is calling the Cargo dock. Answer to hear who it is.</p>
      <button class="btn lg tf-pickup" type="button" data-pickup>${icon("phone")}Answer</button></div>`;
    $("[data-pickup]", G.stage).addEventListener("click", () => { sys("You answer"); turn(0); });
    $("[data-pickup]", G.stage).focus();
  }

  async function turn(i) {
    S.turn = i; S.chosen = false; S.turnTac = new Set(); const T = TURNS[i];
    G.setStep(i + 1);
    G.head(T.step, `<span class="chip">${icon("phone", "sm")}Turn ${i + 1} of ${TURNS.length}</span>`);
    const side = $("[data-side]", G.stage);
    side.innerHTML = `<div class="tf-ask"><h3>${esc(T.ask)}</h3><p class="muted">${T.who ? esc(T.who) + " is speaking" : "Let me see"}</p></div>`;
    if (i === 2) { caller(null); calmDown(); phone("calls"); sys(T.line()); }
    else {
      if (i === 3) { caller("Femke"); calmDown(); phone("desk"); sys("You call the service desk via the number on the intranet"); }
      if (i === 0) { caller("Jeroen"); setPressure(T.base); setTimeout(() => { phone("code"); Mini.sound.play("tap"); }, S.fast ? 0 : 1800); }
      if (i === 1) setPressure(Math.max(S.pressure, T.base));
      await speak(T.who, T.line());
    }
    const opts = T.opts(); S.opts = opts;
    side.innerHTML = `<div class="tf-ask fade-in"><div class="tf-askhead"><h3>${esc(T.ask)}</h3><button class="btn sm ghost" type="button" data-hint>${icon("bulb", "sm")}Hint</button></div>
      <div class="tf-opts" tabindex="-1" role="group" aria-label="${esc(T.ask)}">${opts.map((o, k) => `<button class="tf-opt" type="button" data-o="${k}"><span class="q">${icon(i === 2 ? "phone" : "msg", "sm")}</span><span class="tx">${esc(o.t)}</span></button>`).join("")}</div>
      <div class="tf-aria" data-aria>${G.sayHTML("ARIA", T.aria(), { side: `<span class="hintcost">${esc(G.hintLabel())}</span>` })}</div></div>`;
    $$("[data-o]", side).forEach((b) => b.addEventListener("click", () => choose(S.opts[+b.dataset.o])));
    $("[data-hint]", side).addEventListener("click", () => { const c = G.hint(); $("[data-aria]", side).innerHTML = G.sayHTML("ARIA", T.hint + (c ? " (minus 10 percent shield)" : ""), { mood: "half" }); $("[data-hint]", side).disabled = true; });
    const pu = $("[data-push]", G.stage); pu.hidden = !T.timed;
    if (T.timed) $("[data-ptxt]", G.stage).textContent = G.calm ? "He's waiting. Hesitating makes the pressure rise" : "Answer before the bar is empty";
    if (i < 2) { codeLive(true); startPush(i); }
    $(".tf-opts", side).focus({ preventScroll: true });
  }

  /* Wachtbalk. Hij loopt altijd leeg en de druk stijgt terwijl je aarzelt. Is hij leeg, dan dringt de beller aan.
     Alleen met Tijdsdruk aan kost dat schild. */
  let pushT = null;
  function stopPush() { clearInterval(pushT); pushT = null; }
  function startPush(i) {
    stopPush(); const bar = $("[data-pbar]", G.stage); if (!bar) return;
    const dur = Math.max(6, TURNS[i].timed * Math.pow(0.7, S.nags)) * 1000, t0 = performance.now(), p0 = S.pressure;
    if (G.shot) { bar.style.width = "48%"; return; }
    pushT = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / dur);
      bar.style.width = (1 - k) * 100 + "%";
      setPressure(Math.max(S.pressure, p0 + k * 18));
      if (k >= 1) { stopPush(); nag(i); }
    }, 100);
  }
  async function nag(i) {
    if (S.turn !== i || S.chosen) return;
    const lines = ["Hello? Are you still there? [[haast|It expires soon, just read it out.]]", "[[dreiging|I haven't got all day. One more minute and your account will be locked.]]", "[[gezag|The captain is asking where it is.]] [[haast|Now, please.]]"];
    const btns = $$("[data-o]", G.stage); btns.forEach((b) => (b.disabled = true));
    await speak("Jeroen", lines[S.nags % lines.length]);
    if (S.turn !== i || S.chosen) return;
    S.nags++;
    btns.forEach((b) => (b.disabled = false));
    const t = $("[data-ptxt]", G.stage);
    if (!G.calm) { G.damage(5); if (t) t.textContent = "Silent too long. Minus 5 percent shield"; }
    else if (t) t.textContent = "He pushes. The pressure rises";
    startPush(i);
  }

  function readCode() {
    if (S.chosen || S.turn > 1) return;
    const rest = CODE.split("").map((_, i) => i).filter((i) => !S.leak.includes(i));
    choose(Object.assign({}, READ, { t: `You read out: ${rest.map((i) => CODE[i]).join("\u00a0")}`, leak: rest }));
  }

  async function choose(o) {
    if (S.chosen) return; S.chosen = true; stopPush(); codeLive(false); $("[data-push]", G.stage).hidden = true;
    const T = TURNS[S.turn];
    $$("[data-o]", G.stage).forEach((b) => { b.disabled = true; b.classList.toggle("picked", S.opts[+b.dataset.o] === o); });
    S.picks[S.turn] = o.id;
    me(o.t);
    if (o.leak) await leak(o.leak);
    G.record({ result: o.r, points: o.p, shield: o.sh, q: `${T.step}: ${T.ask}`, a: o.t, why: o.why, title: o.r === "goed" ? "Right" : o.r === "half" ? "Partly right" : "Not right", short: o.gev });
    await wait(350);
    if (S.turn < 2) {
      if (o.hang) await hangup("You hang up");
      else {
        if (o.say) await speak("Jeroen", o.say);
        if (S.turn === 1 || o.leak && S.leak.length === 6) await hangup("Jeroen hangs up");
      }
    } else if (S.turn === 2) {
      if (o.id === "terugbeller") { caller("Jeroen"); setPressure(40); await speak("Jeroen", o.say); await hangup("You hang up quickly"); }
      if (o.id === "bram") { caller("Bram"); await speak("Bram", o.say); caller(null); sys("You hang up"); }
    } else if (S.turn === 3) await speak("Femke", o.say);
    if (S.turn === 1 && !S.leak.length) G.gem("You didn't give a single digit of your code.");
    if (S.turn === 2 && o.r === "goed") G.gem("You called back via the number you looked up yourself.");
    if (S.turn === 3 && o.r === "goed") G.gem("You reported exactly what happened.");
    feedback(o);
  }

  async function hangup(t) {
    sys(t); Mini.sound.play("close");
    caller(null); calmDown(); $("[data-wave]", G.stage).classList.remove("on");
    await wait(250);
  }

  function feedback(o) {
    const T = TURNS[S.turn], best = S.opts.find((x) => x.r === "goed");
    const skip = S.turn === 0 && S.leak.length === 6; // hele code al voorgelezen, het gesprek is voorbij
    const last = S.turn === TURNS.length - 1;
    const nextLbl = last ? "See the outcome" : skip ? "Continue, the call is over" : S.turn === 2 && o.r !== "goed" ? "Call the service desk after all" : "Continue";
    const side = $("[data-side]", G.stage);
    side.innerHTML = `<div class="tf-fb ${o.r} fade-in" role="status">
      <div class="tf-fbhead"><span class="dot">${icon(o.r === "goed" ? "check" : o.r === "half" ? "half" : "x")}</span><b>${o.r === "goed" ? "Right" : o.r === "half" ? "Partly right" : "Not right"}</b><span class="pts">${o.p ? "+" + o.p : "0"} points${o.sh ? `<small class="tf-shloss">${icon("shield", "sm")}Shield minus ${o.sh} percent</small>` : ""}</span></div>
      ${STANCE[o.id] ? `<p class="tf-mine"><span>Your move</span><em class="stance s-${o.r}">${esc(STANCE[o.id])}</em></p>` : ""}
      ${STANCE[o.id] === "partly" && !o.p ? `<p class="tf-mine-why">Partly going along counts as going along, so zero points.</p>` : ""}
      ${o.r !== "goed" ? `<p class="tf-best"><span>Better was${STANCE[best.id] ? ` <em class="stance s-goed">${esc(STANCE[best.id])}</em>` : ""}</span><b>${esc(best.t)}</b></p>` : ""}
      <div class="tf-gevbox"><span class="lbl">${S.turn < 2 ? "What Jeroen can do now" : "The consequence"}</span><p class="tf-gev">${esc(o.gev)}</p>
      ${S.leak.length ? `<div class="tf-gevcode"><span>Jeroen now has</span>${CODE.split("").map((d, k) => `<i class="${S.leak.includes(k) ? "on" : ""}">${S.leak.includes(k) ? d : "•"}</i>`).join("")}</div>` : ""}</div>
      ${S.turn < 2 && S.turnTac.size ? `<div class="tf-used"><span>His pressure tactics this turn</span><div>${[...S.turnTac].map((t) => `<i class="t-${t}">${esc(TACTICS[t])}</i>`).join("")}</div></div>` : ""}
      <p class="tf-why">${icon("bulb", "sm")}<span>${esc(o.why)}</span></p>
      <button class="btn" type="button" data-next>${nextLbl}${icon("arrow")}</button></div>`;
    const nb = $("[data-next]", side);
    nb.addEventListener("click", () => {
      if (last) return ending();
      if (skip) { S.picks[1] = "voorbij"; G.record({ result: "fout", points: 0, q: `${TURNS[1].step}: ${TURNS[1].ask}`, a: "The call was already over", why: "You had already read out the whole code. There was nothing left to refuse.", toast: false }); return turn(2); }
      turn(S.turn + 1);
    });
    nb.focus();
  }

  function ending() {
    const leakN = S.leak.length, reported = S.picks[3] === "melden" || S.picks[3] === "eerlijk";
    const deel = leakN === 6 ? "your code" : "part of your code";
    const v = !leakN && reported ? ["goed", "Safe outcome", "You gave nothing, you hung up, you called the known number yourself and you reported it. Nobody from IT called. The service desk is now warning the whole crew."]
      : leakN && reported ? ["half", "Damage limited", `You gave ${deel}. Because you reported it straight away, the service desk blocks the sessions on your account and you change your password via the portal you know. The caller is quickly locked out again.`]
      : leakN && S.picks[3] === "reset" ? ["half", "Half closed", "Your password has been changed, but the service desk doesn't know someone had your code. So they can't check whether he was already on your account, and they can't warn the crew. Report it after all."]
      : leakN ? ["fout", "Your account is wide open", `The caller has ${deel} and the service desk doesn't know. Do two things now. Report it straight away via the known service desk number and change your password via the portal you know.`]
      : ["half", "Almost safe", "You gave nothing, well done. But without a clear report the service desk can't warn the crew. Always say who called, what he asked for and from which number."];
    G.head("Reporting", `<span class="chip ${v[0] === "goed" ? "ok" : v[0] === "half" ? "warn" : "bad"}">${icon(v[0] === "goed" ? "check" : "alert", "sm")}Outcome: ${esc(v[1])}</span>`);
    caller(null); sys("Call with the service desk ended"); phone("code");
    const side = $("[data-side]", G.stage);
    side.innerHTML = `<div class="tf-end ${v[0]} fade-in"><span class="tf-endic">${icon(v[0] === "goed" ? "shield" : "alert", "lg")}</span><h3>${esc(v[1])}</h3><p>${esc(v[2])}</p>
      <ul><li class="${leakN ? "bad" : "ok"}">${icon(leakN ? "x" : "check", "sm")}${leakN ? (leakN === 6 ? "Whole code given" : `${leakN} digits given`) : "No digit given"}</li>
      <li class="${S.picks[2] === "intranet" ? "ok" : "bad"}">${icon(S.picks[2] === "intranet" ? "check" : "x", "sm")}${S.picks[2] === "intranet" ? "Known number called" : "Didn't choose the known number yourself"}</li>
      <li class="${reported ? "ok" : "bad"}">${icon(reported ? "check" : "x", "sm")}${reported ? "Clearly reported" : "Not clearly reported"}</li></ul>
      <button class="btn" type="button" data-fin>To the debriefing${icon("arrow")}</button></div>`;
    $("[data-fin]", side).addEventListener("click", end); $("[data-fin]", side).focus();
  }

  function end() {
    G.finish({ takeaway: "The service desk or an administrator never asks for your password or your login code, not even part of it. If someone does, give nothing, hang up, call back yourself via the known number and report it." });
  }

  /* ---------- Vaste standen voor schermafbeeldingen (?shot=) ---------- */
  if (G.shot) {
    G.begin();
    (async () => {
      $("[data-pickup]", G.stage).click();
      await wait(60);
      if (G.shot === "play") { await choose(TURNS[0].opts().find((o) => o.id === "waarom")); await wait(20); await turn(1); $("[data-wave]", G.stage).classList.add("on"); }
      if (G.shot === "feedback") { await choose(TURNS[0].opts()[1]); }
      if (G.shot === "result") {
        [["goed", 25, 0, 0], ["goed", 25, 0, 1], ["fout", 0, 10, 2], ["half", 12, 5, 3]].forEach(([r, p, sh, t]) => { const o = TURNS[t].opts().find((x) => x.r === r); G.record({ result: r, points: p, shield: sh, q: `${TURNS[t].step}: ${TURNS[t].ask}`, a: o.t, why: o.why, toast: false }); });
        G.gem(); end();
      }
    })();
  }
})();
