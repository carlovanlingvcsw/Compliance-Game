/* De postkamer. Onderwerp: phishing en beveiliging, module Vrachtdok.
   Vijf berichten komen binnen op de postterminal van het Vrachtdok. De speler beweegt een loep over
   het bericht. Onder de loep wordt zichtbaar wat een mailprogramma verbergt: het echte adres achter de
   naam, het echte doel van de knop, het antwoordadres en de volledige naam van de bijlage. Wat je vindt
   komt in de bewijslijst. Daarna beslis je: echt, nep of twijfel. Geen tijdsdruk. */
(function () {
  "use strict";
  const { game, icon, esc, $, $$, h, wait, FACES } = Mini;
  const ME = "cadet.datawacht@orion.space";

  /* Signalen per onderdeel. v = verdacht, k = klopt, l = let op.
     fact beschrijft het onderdeel; in de bewijslijst staat tijdens het spelen alleen een neutrale vraag (ASK), note verschijnt pas na je beslissing. */
  const MSGS = [
    {
      kind: "nep", name: "Service desk Orion", addr: "servicedesk@orion-statlon.space", reply: "servicedesk@orion-statlon.space",
      av: { t: "SO", c: "#c10007" }, time: "08.52", subject: "Your account will be blocked within 1 hour", banner: "alarm",
      body: ["Dear crew member,", "We see suspicious activity on your station account. [[haste|Confirm your details within 1 hour, or your account will be blocked.]]", "[[ask|Log in with your password and the code from your authenticator app]] to prevent the block."],
      button: { text: "Confirm account", url: "https://orion.space.verify-login.com/bevestig" }, sign: "Kind regards,<br>Service desk Orion",
      hs: {
        from: ["v", "Name: Service desk Orion. Real address: servicedesk@orion-statlon.space", "It says statlon with an l, not station. An address that is almost right is a classic trick."],
        reply: ["v", "Reply goes to servicedesk@orion-statlon.space", "Your reply also goes to the fake domain."],
        haste: ["v", "Confirm within 1 hour, or your account will be blocked", "Urgency is meant to make you click before you think."],
        ask: ["v", "Asks for your password and your login code", "The service desk never asks for your password or your login code."],
        link: ["v", "Button goes to orion.space.verify-login.com", "The real domain is verify-login.com. The orion.space part at the front is just disguise."]
      },
      out: {
        nep: ["goed", 20, 0, "Rightly reported", "Thanks for your report. This message went to more crew members. We are removing it everywhere.", "Servicedesk"],
        twijfel: ["half", 10, 0, "Safe, but report it", "We didn't send anything. Good that you called, but you can report a message like this straight away with the report button.", "Servicedesk"],
        echt: ["fout", 0, 25, "You fell for it", "We see a login on your account from an unknown device. Change your password now via the portal you know. We are blocking the session.", "Servicedesk"]
      },
      why: "An address that is almost right, a button to verify-login.com, urgency and a request for your password and code. Don't click, don't fill anything in, report it and only then delete it.",
      hint: "Read the address behind the name letter by letter. Does it really say orion.space?",
      stake: ["Sanne Vrij and 11 other crew members also got this email. Sanne is about to click.", "If you fall for it, your shield loses 25 percent."]
    },
    {
      kind: "echt", name: "Noor, Data Watch", addr: "noor@orion.space", reply: "noor@orion.space",
      av: { face: "Noor" }, time: "09.30", subject: "Mandatory: evacuation drill Cargo dock at 14.00",
      body: ["Hi all,", "Today at 14.00 we practise evacuating the Cargo dock. [[haste|Choose a time slot before 11.00. Anyone who doesn't will be assigned by Captain Vega herself.]]", "Questions? My number is in the staff directory on the intranet."],
      button: { text: "Choose time slot", url: "https://intranet.orion.space/oefeningen/vrachtdok" }, sign: "Regards,<br>Noor",
      hs: {
        from: ["k", "Name: Noor, Data Watch. Real address: noor@orion.space", "Name and address match and the domain is exactly orion.space."],
        reply: ["k", "Reply goes to noor@orion.space", "Your reply goes to the same, correct address."],
        haste: ["l", "Choose a time slot before 11.00, or the captain assigns you", "Urgent and strict, but nothing dangerous is asked. A real message can also be urgent."],
        link: ["k", "Button goes to intranet.orion.space", "The domain is orion.space, the station's intranet."]
      },
      out: {
        echt: ["goed", 20, 0, "Well spotted", "Great, you're scheduled for 14.20. See you at the airlock.", "Noor"],
        twijfel: ["half", 10, 0, "Safe, but not needed", "Yes, that email really is from me. Go ahead and choose a time slot.", "Noor"],
        nep: ["half", 5, 5, "Too cautious", "We checked. This message is real, it comes from Noor. Reporting never hurts, but do still choose a time slot.", "Servicedesk"]
      },
      why: "This message sounds strict, but the address, reply address and link all belong to orion.space and nobody asks for your password, code or money. A real message can also be urgent.",
      hint: "Does everything belong to orion.space? And does the message ask for your password, code or money?",
      stake: ["The whole Cargo dock crew is waiting for this schedule.", "Reporting wrongly costs 5 percent shield."]
    },
    {
      kind: "nep", name: "Lieutenant Mira", addr: "loon@orion-space.help", reply: "loon@orion-space.help",
      av: { t: "LM", c: "#62748e" }, time: "10.04", subject: "Your November payslip is ready", banner: "portal",
      body: ["Dear colleague,", "Your November payslip is ready for you in the crew portal. There are no changes compared with last month.", "[[ask|Log in with your station account to open it.]]"],
      button: { text: "View payslip", url: "https://crewportal.orion-space.help/login" }, sign: "Have a nice day,<br>Lieutenant Mira, crew administration",
      hs: {
        from: ["v", "Name: Lieutenant Mira. Real address: loon@orion-space.help", "Mira emails from orion.space. This address is orion-space.help, a different domain that looks like it. The name does not match the address."],
        reply: ["v", "Reply goes to loon@orion-space.help", "Your reply also leaves the station."],
        ask: ["v", "Asks you to log in via the button in the email", "You log in via the portal you know yourself, not via a button in an email."],
        link: ["v", "Button goes to crewportal.orion-space.help", "A neat button to the wrong domain. A fake login page is waiting there."]
      },
      out: {
        nep: ["goed", 20, 0, "Rightly reported", "Right, that is a fake crew portal. We are blocking orion-space.help for the whole station.", "Servicedesk"],
        twijfel: ["half", 10, 0, "Safe, but report it", "I didn't send anything. Your payslip is simply in the crew portal on the intranet. Do report this message.", "Mira"],
        echt: ["fout", 0, 25, "You fell for it", "You logged in to a fake crew portal. Change your password now via the portal you know. We are blocking the session.", "Servicedesk"]
      },
      why: "No urgency, no spelling mistakes, a neat button. Still it comes from orion-space.help and the button goes to that domain. Neat says nothing. You log in via the portal you know yourself.",
      hint: "Calm and neat says nothing. Where does the button really go?",
      stake: ["Sanne Vrij got the same email and wants to open her payslip now.", "If you fall for it, your shield loses 25 percent."]
    },
    {
      kind: "twijfel", name: "Bram", addr: "bram@orion.space", reply: "bram@orion.space",
      av: { face: "Bram" }, time: "11.17", subject: "New schedules for this afternoon",
      body: ["hey", "[[tone|here are the new schedules. just open them and check before this afternoon]]", "gr bram"],
      attach: { shown: "Cargo dock schedules", real: "schemas_vrachtdok_v2.zip", size: "2.4 MB" },
      hs: {
        from: ["k", "Name: Bram. Real address: bram@orion.space", "The address is right. But a correct address does not prove the message is genuine."],
        reply: ["k", "Reply goes to bram@orion.space", "Your reply goes to Bram himself."],
        tone: ["l", "Very short, no explanation, just open it", "Bram normally explains schedules and puts them in the shared folder. This tone does not fit him."],
        attach: ["l", "Real file name: schemas_vrachtdok_v2.zip, 2.4 MB", "A .zip can contain anything. You only open an unexpected attachment once you have checked."]
      },
      out: {
        twijfel: ["goed", 20, 0, "Rightly checked", "Yes, I sent those. Sorry, I was in a hurry. From now on I'll put them in the shared folder.", "Bram"],
        nep: ["half", 10, 0, "Safe, but checking was quicker", "We checked. Bram really sent this. Reporting never hurts, but a quick call to Bram was faster.", "Servicedesk"],
        echt: ["fout", 0, 10, "It went well this time", "That was from me, so it went well. But don't just open a .zip like that. You could have called.", "Bram"]
      },
      why: "The address and reply address were right, but the unexpected .zip and the odd tone were not. Then you check via a channel you choose yourself, such as Bram's number on the intranet. Not via a reply to the email.",
      hint: "The address is right. Were you expecting this attachment? How do you check that without using this email?",
      stake: ["The Cargo dock works with these schedules this afternoon.", "Opening an unknown .zip costs 10 percent shield."]
    },
    {
      kind: "nep", name: "Captain Vega", addr: "vega@orion.space", reply: "kapitein.vega@orbitpost.space",
      av: { face: "Vega" }, time: "11.48", subject: "Quickly sort something out",
      body: ["Cadet,", "[[tone|I'm in meetings all afternoon, don't call me.]] [[ask|Buy 10 vouchers of 50 credits for the canteen and email me the codes.]]", "[[haste|It has to be done before 13.00.]] It's a surprise for the crew."],
      sign: "V.",
      hs: {
        from: ["k", "Name: Captain Vega. Real address: vega@orion.space", "The address is right. Still, the message can be fake. Also look at the reply address and the request."],
        reply: ["v", "Reply goes to kapitein.vega@orbitpost.space", "If you click Reply, your email goes to a different domain. That is how the codes reach the scammer."],
        tone: ["v", "I'm in a meeting, don't call me", "Someone who forbids you to call keeps you away from the channel you could check it with."],
        ask: ["v", "Asks for a payment with vouchers and for the codes", "A request to pay by email is a big warning sign."],
        haste: ["v", "It has to be done before 13.00", "Urgency is meant to make you act before you check."]
      },
      out: {
        nep: ["goed", 20, 0, "Rightly reported", "Well spotted. Someone is misusing the captain's name. We are warning the whole crew.", "Servicedesk"],
        twijfel: ["half", 10, 0, "Safe, but report it too", "I didn't ask for anything. Good that you called. Now report the message too.", "Vega"],
        echt: ["fout", 0, 25, "You fell for it", "Vouchers? I know nothing about that. Those codes are gone. Report it to the service desk straight away.", "Vega"]
      },
      why: "The captain's address is right, but your reply goes to orbitpost.space. A request to pay, urgency and don't call me together are a clear sign. Report it, and if in doubt, call the captain on the known number.",
      hint: "A correct address is not enough. Where does your reply go when you click Reply?",
      stake: ["You are about to buy 500 credits' worth of vouchers.", "If you fall for it, your shield loses 25 percent."]
    }
  ];
  const LABEL = { from: "Sender", reply: "Reply address", link: "Button", attach: "Attachment", haste: "Urgency", ask: "Request", tone: "Tone" };
  /* Neutrale vraag in de bewijslijst zolang je nog kijkt. De uitleg komt pas na je keuze. */
  const ASK = { from: "Is the domain behind the name right?", reply: "Where does your reply really go?", link: "Where does the button really lead?", attach: "What kind of file is this really?", haste: "Does the message put you under time pressure?", ask: "What does the message ask of you?", tone: "Does the tone fit the sender?" };
  const KIND_ICON = { from: "user", reply: "undo", link: "link", attach: "file", haste: "clock", ask: "lock", tone: "msg" };
  const TAG = { v: ["bad", "Suspicious"], k: ["ok", "Correct"], l: ["warn", "Watch out"] };
  const CHOICE = { echt: ["check", "Real", "handle"], nep: ["flag", "Fake", "report"], twijfel: ["phone", "Unsure", "check via a known channel"] };
  const STAMP = { echt: "Handled", nep: "Reported", twijfel: "Checked" };
  const TRAY = { echt: ["check", "Handled"], nep: ["flag", "Report box"], twijfel: ["phone", "Check"] };
  const DESK = Mini.crewFace(4400, { hairStyle: "bob", hair: "#3b2414", skin: "#d7a782", suit: "#0a6dbe", accent: "#7bf1a8", glasses: false });
  const SPK = { Servicedesk: ["Femke", "service desk", DESK], Noor: ["Noor", "Data Watch", FACES.Noor], Bram: ["Bram", "Cargo dock", FACES.Bram], Vega: ["Captain Vega", "captain", FACES.Vega], Mira: ["Lieutenant Mira", "crew administration", FACES.Mira] };
  const trays = { echt: 0, nep: 0, twijfel: 0 }; let incidents = 0;
  function crewSay(k, text, mood) { const [n, r, f] = SPK[k]; return `<div class="say ${mood || ""} fade-in"><div class="face">${f}</div><div class="grow"><div class="who">${esc(n)}<span>${esc(r)}</span></div><div class="txt">${esc(text)}</div></div></div>`; }

  const G = game({ id: "de-postkamer", title: "The post room", topic: "Phishing and security", module: "Cargo dock", max: 100, steps: ["Briefing", "Message 1", "Message 2", "Message 3", "Message 4", "Message 5", "Debriefing"], onStart: () => play(0) });

  /* ---------- Briefing ---------- */
  const art = `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="pkbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b2a58"/><stop offset="1" stop-color="#030c20"/></linearGradient>
    <linearGradient id="pkmetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a6f8c"/><stop offset="1" stop-color="#26354d"/></linearGradient>
    <radialGradient id="pkglass" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffffff" stop-opacity=".22"/><stop offset="1" stop-color="#a1deff" stop-opacity=".05"/></radialGradient>
    <clipPath id="pklens"><circle cx="258" cy="132" r="54"/></clipPath></defs>
    <rect width="400" height="300" fill="url(#pkbg)"/>
    <g opacity=".5" stroke="#13559b" stroke-width="1">${Array.from({ length: 9 }, (_, i) => `<path d="M0 ${40 + i * 30}H400"/>`).join("")}</g>
    <rect x="34" y="34" width="332" height="232" rx="18" fill="url(#pkmetal)" stroke="#90a1b9" stroke-opacity=".5"/>
    ${[[46, 46], [354, 46], [46, 254], [354, 254]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#1d293d" stroke="#90a1b9" stroke-width="1"/>`).join("")}
    <rect x="52" y="52" width="296" height="196" rx="8" fill="#06224c"/>
    <rect x="52" y="52" width="72" height="196" rx="8" fill="#0c2f5f"/>
    ${[0, 1, 2, 3, 4].map((i) => `<rect x="58" y="${62 + i * 36}" width="60" height="30" rx="5" fill="${i === 0 ? "#13559b" : "#0a2a55"}"/><rect x="63" y="${68 + i * 36}" width="34" height="5" rx="2" fill="#a1deff" opacity=".8"/><rect x="63" y="${78 + i * 36}" width="46" height="4" rx="2" fill="#67caff" opacity=".4"/>`).join("")}
    <rect x="132" y="60" width="208" height="180" rx="6" fill="#f1f5fa"/>
    <circle cx="150" cy="82" r="10" fill="#c10007"/><text x="150" y="86" text-anchor="middle" font-family="Figtree,sans-serif" font-weight="800" font-size="9" fill="#fff">SO</text>
    <rect x="166" y="74" width="80" height="7" rx="3" fill="#1d293d"/><rect x="166" y="86" width="52" height="5" rx="2" fill="#90a1b9"/>
    <rect x="144" y="104" width="180" height="6" rx="3" fill="#314158"/><rect x="144" y="116" width="160" height="6" rx="3" fill="#62748e"/><rect x="144" y="128" width="170" height="6" rx="3" fill="#62748e"/>
    <rect x="144" y="148" width="92" height="22" rx="6" fill="#0a6dbe"/><rect x="154" y="156" width="70" height="6" rx="3" fill="#fff"/>
    <rect x="144" y="182" width="150" height="6" rx="3" fill="#90a1b9"/><rect x="144" y="194" width="110" height="6" rx="3" fill="#90a1b9"/>
    <g clip-path="url(#pklens)"><rect x="196" y="70" width="130" height="130" fill="#e6edf6"/>
      <rect x="210" y="112" width="110" height="30" rx="5" fill="#06224c" stroke="#ffb900" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="216" y="132" font-family="Source Sans 3,sans-serif" font-weight="700" font-size="13" fill="#ffd230">orion-statlon</text>
      <rect x="210" y="152" width="96" height="8" rx="4" fill="#314158"/><rect x="210" y="86" width="70" height="10" rx="4" fill="#1d293d"/></g>
    <circle cx="258" cy="132" r="54" fill="url(#pkglass)"/>
    <circle cx="258" cy="132" r="54" fill="none" stroke="#cad5e2" stroke-width="9"/>
    <circle cx="258" cy="132" r="54" fill="none" stroke="#62748e" stroke-width="2"/>
    <rect x="292" y="168" width="18" height="70" rx="8" fill="#ffb900" transform="rotate(-42 301 203)"/>
    <rect x="296" y="164" width="12" height="18" rx="3" fill="#90a1b9" transform="rotate(-42 301 203)"/>
  </svg>`;
  G.intro({
    lead: "There are five new messages on the Cargo dock mail terminal. Some are real, some are phishing. A mail program doesn't show everything. Your magnifier does.",
    who: "ARIA",
    line: "A message can look neat and still be fake. And a strict message can be perfectly genuine. Look first, then decide.",
    rules: [["search", "Point the <b>magnifier</b> at the sender, button, attachment and text. What is behind it appears in the strip below the email. Press Tab to jump to each part. Parts with a dotted line can be inspected. What you find goes into the evidence list."],
      ["flag", "Decide per message: <b>real</b> and handle it, <b>fake</b> and report it, or if <b>unsure</b> check via a channel you choose yourself."],
      ["gem", "Do you find all the signals in a fake message before you decide? Then you earn a crystal. A wrong choice costs shield."]],
    art, note: "Five messages, no time pressure, about 4 minutes"
  });

  /* ---------- Een bericht ---------- */
  let M, idx, found, decided, lens, docEl;
  const results = [];

  function markup(t) {
    return t.replace(/\[\[(\w+)\|([^\]]+)\]\]/g, (_, k, s) => `<span class="hs phrase" data-hs="${k}" tabindex="0" role="button" aria-label="${esc(LABEL[k])}, inspect under the magnifier">${s}</span>`);
  }
  const wb = (t) => esc(t).replace(/([@./_-])/g, "$1<wbr>");
  function avatar(av) { return av.face ? `<span class="pk-av face">${FACES[av.face]}</span>` : `<span class="pk-av" style="background:${av.c}">${av.t}</span>`; }

  function railHTML() {
    return MSGS.map((m, i) => {
      const r = results[i], st = r ? r : i === idx ? "now" : "todo";
      return `<li class="pk-it ${st}" ${i === idx ? 'aria-current="true"' : ""}>${avatar(m.av)}<span class="t"><span class="top"><b>${esc(m.name)}</b><span class="s">${r ? icon(r === "goed" ? "check" : r === "half" ? "half" : "x", "sm") : i === idx ? "" : `<i class="dot"></i>`}<small>${m.time}</small></span></span><span class="sub">${esc(m.subject)}</span></span></li>`;
    }).join("");
  }

  function docHTML(m) {
    const banner = m.banner === "alarm" ? `<div class="pk-banner alarm">${icon("alert", "sm")}Security alert</div>` : m.banner === "portal" ? `<div class="pk-banner portal"><span class="logo"><i></i><i></i><i></i></span>Orion Crew portal</div>` : "";
    return `<article class="pk-doc">
      <div class="pk-from">${avatar(m.av)}
        <div class="pk-fromtxt">
          <span class="hs from" data-hs="from" tabindex="0" role="button" aria-label="Sender, inspect under the magnifier"><b>${esc(m.name)}</b><span class="xr">${wb(m.addr)}</span></span>
          <span class="pk-to">to me · today ${m.time}</span>
        </div>
        <span class="hs reply" data-hs="reply" tabindex="0" role="button" aria-label="Reply, inspect under the magnifier"><span class="pk-replybtn">${icon("undo", "sm")}Reply</span><span class="xr">Reply to<br>${wb(m.reply)}</span></span>
      </div>
      ${banner}
      <div class="pk-body">${m.body.map((p) => `<p>${markup(esc(p))}</p>`).join("")}</div>
      ${m.button ? `<div class="pk-btnrow"><span class="hs link" data-hs="link" tabindex="0" role="button" aria-label="Button, inspect under the magnifier"><span class="pk-cta">${esc(m.button.text)}</span><span class="xr">${wb(m.button.url)}</span></span></div>` : ""}
      ${m.attach ? `<div class="pk-attrow"><span class="hs attach" data-hs="attach" tabindex="0" role="button" aria-label="Attachment, inspect under the magnifier"><span class="pk-file">${icon("file")}<span><b>${esc(m.attach.shown)}</b><small>Attachment</small></span></span><span class="xr">${wb(m.attach.real)}<br>${esc(m.attach.size)}</span></span></div>` : ""}
      ${m.sign ? `<p class="pk-sign">${m.sign}</p>` : ""}
    </article>`;
  }

  function play(i) {
    idx = i; M = MSGS[i]; found = []; decided = false;
    G.setStep(i + 1);
    G.head("Message from " + M.name, `<span class="chip">${icon("mail", "sm")}${i + 1} of ${MSGS.length}</span><span class="chip">${icon("search", "sm")}No time pressure</span>`);
    G.stage.innerHTML = "";
    const parts = Object.keys(M.hs).length;
    const n = h(`<div class="pk fade-in">
      <section class="pk-term" aria-label="Cargo dock mail terminal">
        <div class="pk-plate"><span class="screw"></span><span>Cargo dock mail terminal</span><span class="pk-inc ${incidents ? "bad" : ""}" data-inc><i></i>${incidents ? (incidents === 1 ? "1 incident" : incidents + " incidents") : "No incidents"}</span><span class="screw"></span></div>
        <div class="pk-screen">
          <aside class="pk-rail"><div class="pk-rail-head">${icon("mail", "sm")}Inbox<span class="pk-unread" data-unread>${unread} unread</span></div><div class="pk-ticker" data-ticker aria-live="polite">${icon("mail", "sm")}<span>${esc(ticker || "The Cargo dock keeps running")}</span></div><ul data-rail>${railHTML()}</ul></aside>
          <div class="pk-pane"><div class="pk-subjbar" data-grab title="Drag the email to a tray"><span class="pk-grip" aria-hidden="true">${icon("move", "sm")}</span><h3 class="pk-subj">${esc(M.subject)}</h3><span class="pk-stamp" data-stamp hidden></span><span class="pk-draghint" data-draghint>Drag to a button below</span></div>
          <div class="pk-paper" data-paper tabindex="-1">${docHTML(M)}</div>
          <div class="pk-read" data-read aria-live="polite">${icon("search")}<span><b>Under the magnifier</b>Move the magnifier over the email. Here you see what is behind it.</span></div>
          <div class="pk-dec" data-dec role="group" aria-labelledby="pk-q">
            <p class="pk-dec-q" id="pk-q">What do you do with this message?</p>
            <div class="pk-choices">${Object.keys(CHOICE).map((k) => `<button class="pk-choice ${k}" type="button" data-c="${k}" data-tray="${k}" aria-label="${CHOICE[k][1]}, ${CHOICE[k][2]}">${icon(CHOICE[k][0])}<span><b>${CHOICE[k][1]}</b><small>${k === "twijfel" ? "check" : CHOICE[k][2]}</small></span></button>`).join("")}</div>
          </div></div>
        </div>
      </section>
      <section class="pk-side"><div class="pk-side-in">
        <div class="pk-ev">
          <div class="pk-ev-head"><h3>${icon("search")}Evidence list</h3><span data-evcount>0 of ${parts} inspected</span></div>
          <ul class="pk-ev-list" data-ev aria-live="polite">${Array.from({ length: parts }, (_, k) => `<li class="pk-slot">${icon("search", "sm")}<span>${k ? "Not inspected yet" : "Not inspected yet. Look for the dotted lines in the email."}</span></li>`).join("")}</ul>
          <div class="pk-stake" data-stake><b>${icon("alert", "sm")}What is at stake</b>
            <p class="who">${icon("user", "sm")}<span>${esc(M.stake[0])}</span></p>
            <p class="sh">${icon("shield", "sm")}<span>${esc(M.stake[1])}</span></p></div>
        </div>
        <div class="pk-say" data-say></div>
      </div></section>
    </div>`);
    G.stage.appendChild(n);
    docEl = $(".pk-doc", n);
    sayLine(i === 0 ? "Put the magnifier on the sender's name. What is really behind it?" : i === 2 ? "This message looks neat. Don't let that guide you." : "Take your time. Look at the sender, the reply address and what the message asks of you.");
    $$("[data-c]", n).forEach((b) => b.addEventListener("click", () => decide(b.dataset.c)));
    dragMail($("[data-grab]", n));
    startMailflow();
    lens = makeLens($("[data-paper]", n));
  }

  function sayLine(t, mood, side) {
    $("[data-say]", G.stage).innerHTML = G.sayHTML("ARIA", t, { mood, side: side !== undefined ? side : `<button class="btn sm ghost" type="button" data-hint>${icon("bulb", "sm")}Hint</button><span class="hintcost">${esc(G.hintLabel())}</span>` });
    const hb = $("[data-hint]", G.stage); if (hb) hb.addEventListener("click", () => { const c = G.hint(); sayLine(M.hint + (c ? " (minus 10 percent shield)" : "")); });
  }

  /* ---------- De loep ----------
     De loep bedekt nooit tekst. Ze verschijnt als klein vergrootglas naast de wijzer of naast het onderdeel
     waar je met Tab op staat. Wat erachter zit, het echte adres, de echte link of de echte bestandsnaam,
     staat in de vaste strook Onder de loep, direct onder de mail. Het onderdeel zelf krijgt een rand. */
  const MAG = `<svg viewBox="0 0 40 40"><circle cx="16" cy="16" r="11" fill="rgba(161,222,255,.35)" stroke="currentColor" stroke-width="4"/><path d="M24.5 24.5 35 35" stroke="currentColor" stroke-width="6" stroke-linecap="round"/></svg>`;
  function makeLens(paper) {
    const S = 36, el = h(`<div class="pk-mag" aria-hidden="true">${MAG}</div>`);
    paper.appendChild(el);
    let px = 0, py = 0, hoverK = null, dwellT = null;
    function rel(e) { const r = paper.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    // Rechthoeken van alle tekst in de mail, in coördinaten van het mailvlak.
    function textRects() {
      const pr = paper.getBoundingClientRect(), out = [], w = document.createTreeWalker(docEl, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) {
        const t = w.currentNode; if (!t.textContent.trim()) continue;
        const rg = document.createRange(); rg.selectNodeContents(t);
        for (const q of rg.getClientRects()) out.push([q.left - pr.left, q.top - pr.top, q.right - pr.left, q.bottom - pr.top]);
      }
      // Ook knoppen, de bijlage, de banner en elk onderdeel met zijn rand en stippellijn: het glas valt nooit over een knop.
      const P = 8;
      $$(".hs:not(.phrase), .pk-cta, .pk-replybtn, .pk-file, .pk-banner, .pk-av", docEl).forEach((b) => {
        const q = b.getBoundingClientRect(); if (!q.width) return;
        out.push([q.left - pr.left - P, q.top - pr.top - P, q.right - pr.left + P, q.bottom - pr.top + P]);
      });
      return out;
    }
    // Zet het glas op de eerste plek waar het geen tekst raakt. Is er geen vrije plek, dan blijft het weg.
    function put(cands) {
      const W = paper.clientWidth, H = paper.clientHeight, rs = textRects();
      const ok = ([x, y]) => x >= 0 && y >= 0 && x + S <= W && y + S <= H && !rs.some((r) => r[2] > x + 2 && r[0] < x + S - 2 && r[3] > y + 2 && r[1] < y + S - 2);
      const c = cands.find(ok);
      if (!c) { el.classList.remove("show"); return; }
      el.style.transform = `translate(${c[0]}px, ${c[1]}px)`; el.classList.add("show");
    }
    // Naast de wijzer: rechtsonder, rechtsboven, linksonder of linksboven.
    const glyph = (x, y) => put([[x + 14, y + 12], [x + 14, y - 12 - S], [x - 14 - S, y + 12], [x - 14 - S, y - 12 - S]]);
    // Naast een onderdeel: rechts of links ervan, eronder, erboven of in de rechterkantlijn.
    function beside(s) {
      const pr = paper.getBoundingClientRect(), rs = s.getClientRects(), a = rs[0], z = rs[rs.length - 1];
      const L = (r) => r.left - pr.left, T = (r) => r.top - pr.top, R = (r) => r.right - pr.left, B = (r) => r.bottom - pr.top;
      put([[R(z) + 16, T(z) + z.height / 2 - S / 2], [L(a) - 16 - S, T(a) + a.height / 2 - S / 2], [R(z) - S, B(z) + 10], [L(a), T(a) - 10 - S], [paper.clientWidth - S - 2, T(z) + z.height / 2 - S / 2]]);
    }
    function place(nx, ny, instant, s) {
      px = Math.max(0, Math.min(paper.clientWidth, nx)); py = Math.max(0, Math.min(paper.clientHeight, ny));
      const over = check(instant), hs = s || (over && $(`[data-hs="${over}"]`, docEl));
      if (hs) beside(hs); else glyph(px, py);
    }
    /* Een signaal telt pas als gevonden als de wijzer er even op blijft rusten. Zo vult de bewijslijst zich niet
       vanzelf als je de muis alleen over de mail naar de knoppen beweegt. Met het toetsenbord telt het direct. */
    function check(instant) {
      const pr = paper.getBoundingClientRect(), rr = 14; let over = null, best = Infinity;
      $$(".hs", docEl).forEach((s) => {
        Array.from(s.getClientRects()).forEach((r) => {
          const cx = Math.max(r.left - pr.left, Math.min(px, r.right - pr.left)), cy = Math.max(r.top - pr.top, Math.min(py, r.bottom - pr.top));
          const d = (cx - px) ** 2 + (cy - py) ** 2;
          if (d <= rr * rr && d < best) { best = d; over = s.dataset.hs; }
        });
      });
      el.classList.toggle("on", !!over);
      $$(".hs.lensed", docEl).forEach((s) => s.dataset.hs !== over && s.classList.remove("lensed"));
      if (over) {
        $(`[data-hs="${over}"]`, docEl).classList.add("lensed");
        const xr = $(`[data-hs="${over}"] .xr`, docEl), rd = $("[data-read]", G.stage);
        rd.className = "pk-read on"; rd.innerHTML = `${icon(KIND_ICON[over])}<span><b>${LABEL[over]}</b>${xr ? xr.innerHTML.replace(/<br>/g, " ") : esc(ASK[over])}</span>`;
      }
      if (over !== hoverK) { clearTimeout(dwellT); hoverK = over; if (over && !instant) dwellT = setTimeout(() => { if (hoverK === over) reveal(over); }, 380); }
      if (over && instant) reveal(over);
      return over;
    }
    // Buiten de mail verdwijnt het glas. De strook houdt het laatste onderdeel vast, zodat je het rustig kunt lezen.
    function park() {
      clearTimeout(dwellT); hoverK = null;
      el.classList.remove("show", "on");
      $$(".hs.lensed", docEl).forEach((s) => s.classList.remove("lensed"));
    }
    park();
    paper.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse" || e.buttons) { const p = rel(e); place(p[0], p[1]); } });
    paper.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") park(); });
    paper.addEventListener("pointerdown", (e) => { const p = rel(e); place(p[0], p[1]); });
    const center = (s) => { const pr = paper.getBoundingClientRect(), r = s.getClientRects()[0]; return [r.left - pr.left + r.width / 2, r.top - pr.top + r.height / 2]; };
    $$(".hs", docEl).forEach((s) => {
      const go = () => { const c = center(s); place(c[0], c[1], true, s); };
      s.addEventListener("focus", go);
      s.addEventListener("blur", () => setTimeout(() => { if (!paper.contains(document.activeElement)) park(); }, 0));
      s.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    });
    return { place, park, at: (k) => { const s = $(`[data-hs="${k}"]`, docEl), c = center(s); place(c[0], c[1], true, s); } };
  }

  /* ---------- Bewijs ---------- */
  function reveal(k) {
    if (found.includes(k) || decided) return;
    found.push(k); Mini.sound.play("tap");
    const s = $(`[data-hs="${k}"]`, docEl); s.classList.add("found", "glow"); setTimeout(() => s.classList.remove("glow"), 1200);
    const list = $("[data-ev]", G.stage), slot = $(".pk-slot", list), card = h(cardHTML(k, false));
    if (slot) slot.replaceWith(card); else list.appendChild(card);
    card.classList.add("slide-in");
    $("[data-evcount]", G.stage).textContent = `${found.length} of ${Object.keys(M.hs).length} inspected`;
    if (found.length === Object.keys(M.hs).length) sayLine("You have inspected everything. What do you do with this message?");
  }
  function cardHTML(k, after, missed) {
    const [tag, , note] = M.hs[k];
    // Na het oordeel: gevonden signalen groen, gemiste amber, wat klopt blauw.
    const st = tag === "k" ? "k" : missed ? "miss" : "hit";
    const lab = tag === "k" ? ["", "Correct"] : missed ? ["warn", tag === "v" ? "Missed, suspicious" : "Missed, watch out"] : ["ok", tag === "v" ? "Found, suspicious" : "Found, watch out"];
    return `<li class="pk-card ${after ? "j-" + st : ""}" data-card="${k}">
      <span class="ic">${icon(KIND_ICON[k], "sm")}</span>
      <div><div class="top"><b>${LABEL[k]}</b>${after ? `<span class="tag ${lab[0]}">${lab[1]}</span>` : ""}</div>
      ${!after ? `<p>${esc(ASK[k])}</p>` : ""}${after ? `<p class="note">${esc(note)}</p>` : ""}</div></li>`;
  }

  /* ---------- Beslissen ---------- */
  async function decide(c) {
    if (decided) return; decided = true;
    const [res, pts, sh, title, line, who] = M.out[c];
    const clues = Object.keys(M.hs).filter((k) => M.hs[k][0] === "v");
    const allClues = M.kind === "nep" && clues.every((k) => found.includes(k));
    const missedK = clues.filter((k) => !found.includes(k));
    const missedTxt = M.kind !== "nep" ? "" : allClues ? "All signals found. That earned a crystal." : `Missed: ${missedK.map((k) => LABEL[k].toLowerCase()).join(" en ")}. So no crystal.`;
    stopMailflow();
    $$("[data-c]", G.stage).forEach((b) => { b.disabled = true; b.classList.toggle("picked", b.dataset.c === c); });
    lens.park(); $(".pk-mag", G.stage).classList.add("away");
    Mini.sound.play("close");
    results[idx] = res; unread = Math.max(0, unread - 1);
    G.record({ result: res, points: pts, shield: sh, q: M.subject, a: `${CHOICE[c][1]}, ${CHOICE[c][2]}`, why: M.why, title, short: line });
    if (allClues) G.gem("You found all the signals in this fake message before you decided.");
    // het bericht gaat als envelop naar zijn bak
    await fly(c);
    const st = $("[data-stamp]", G.stage); st.className = "pk-stamp r-" + res; st.innerHTML = `${icon(TRAY[c][0], "sm")}${STAMP[c]}`; st.hidden = false;
    if (res === "fout") { incidents++; const inc = $("[data-inc]", G.stage); inc.className = "pk-inc bad flash"; inc.innerHTML = `<i></i>${incidents === 1 ? "1 incident" : incidents + " incidents"}`; }
    // bewijslijst krijgt het oordeel, gemiste onderdelen bovenaan
    const list = $("[data-ev]", G.stage); list.innerHTML = "";
    const keys = Object.keys(M.hs);
    keys.filter((k) => !found.includes(k)).concat(keys.filter((k) => found.includes(k))).forEach((k) => list.appendChild(h(cardHTML(k, true, !found.includes(k)))));
    $$(".pk-card", list).forEach((c2, i) => { c2.style.animationDelay = i * 70 + "ms"; c2.classList.add("slide-in"); });
    list.scrollTop = 0;
    $$(".hs", docEl).forEach((s) => { const k = s.dataset.hs, t = M.hs[k][0]; s.classList.add("judged", t === "k" ? "j-k" : found.includes(k) ? "j-hit" : "j-miss"); });
    $("[data-read]", G.stage).hidden = true;
    $("[data-paper]", G.stage).classList.add("done");
    const stake = $("[data-stake]", G.stage); if (stake) stake.remove();
    $("[data-evcount]", G.stage).textContent = clues.length ? `${clues.filter((k) => found.includes(k)).length} of ${clues.length} signals found` : "no fake signals in this message";
    const right = Object.keys(M.out).find((k) => M.out[k][0] === "goed");
    const last = idx === MSGS.length - 1;
    const dec = $("[data-dec]", G.stage); dec.className = "pk-dec r-" + res;
    dec.innerHTML = `<div class="pk-fb ${res} fade-in" role="status">
      <span class="dot">${icon(res === "goed" ? "check" : res === "half" ? "half" : "x", "lg")}</span>
      <div class="pk-fb-txt"><small class="pk-fb-k">Verdict message ${idx + 1}</small><b>${esc(title)}<span class="pts">${pts ? "+" + pts : "0"}${sh ? ` ${icon("shield", "sm")}min ${sh} percent shield` : ""}</span></b><span>You chose ${CHOICE[c][1].toLowerCase()}, ${CHOICE[c][2]}.${res === "goed" ? "" : ` Best choice: <strong>${CHOICE[right][1].toLowerCase()}, ${CHOICE[right][2]}</strong>.`}</span>
      ${missedTxt ? `<span class="pk-missed">${icon("gem", "sm")}${esc(missedTxt)}</span>` : ""}</div>
      <button class="btn" type="button" data-next>${last ? "To the debriefing" : "Next message"}${icon("arrow")}</button>
    </div>`;
    $("[data-say]", G.stage).innerHTML = crewSay(who, line, res === "goed" ? "ok" : res === "half" ? "half" : "bad");
    $("[data-rail]", G.stage).innerHTML = railHTML();
    const nb = $("[data-next]", G.stage); nb.addEventListener("click", () => last ? end() : next()); nb.focus();
  }
  async function fly(c) {
    const tray = $(`[data-tray="${c}"]`, G.stage), paper = $("[data-paper]", G.stage);
    trays[c]++;
    const bump = () => {};
    if (Mini.reduce || G.shot || !tray.offsetParent || dropped) { dropped = false; bump(); return; }
    const a = paper.getBoundingClientRect(), b = tray.getBoundingClientRect();
    const env = h(`<div class="pk-env">${icon("mail", "lg")}</div>`); document.body.appendChild(env);
    const x0 = a.left + a.width / 2 - 40, y0 = a.top + a.height / 2 - 28, x1 = b.left + 20, y1 = b.top + b.height / 2 - 28;
    docEl.classList.add("sent");
    await env.animate([{ transform: `translate(${x0}px, ${y0}px) scale(1.6)`, opacity: 0 }, { transform: `translate(${x0}px, ${y0}px) scale(1.2)`, opacity: 1, offset: .25 }, { transform: `translate(${x1}px, ${y1}px) scale(.6)`, opacity: 1 }], { duration: 650, easing: "cubic-bezier(.5,0,.3,1)" }).finished;
    env.remove(); bump(); docEl.classList.remove("sent");
  }
  /* ---------- De mail naar een bak slepen ---------- */
  function dragMail(handle) {
    let ghost = null, over = null;
    const trayAt = (x, y) => { const e = document.elementFromPoint(x, y); return e && e.closest("[data-tray]"); };
    handle.addEventListener("pointerdown", (e) => {
      if (decided || e.button > 0) return;
      e.preventDefault(); handle.setPointerCapture(e.pointerId);
      ghost = h(`<div class="pk-ghost">${icon("mail", "lg")}<span>${esc(M.subject)}</span></div>`); document.body.appendChild(ghost);
      G.stage.querySelector(".pk").classList.add("dragging");
      move(e);
    });
    function move(e) {
      if (!ghost) return;
      ghost.style.transform = `translate(${e.clientX - 30}px, ${e.clientY - 26}px)`;
      ghost.style.visibility = "hidden"; const t = trayAt(e.clientX, e.clientY); ghost.style.visibility = "";
      if (over !== t) { over && over.classList.remove("hover"); over = t; over && over.classList.add("hover"); }
    }
    handle.addEventListener("pointermove", move);
    const up = () => {
      if (!ghost) return;
      ghost.remove(); ghost = null; G.stage.querySelector(".pk")?.classList.remove("dragging");
      if (over) { const k = over.dataset.tray; over.classList.remove("hover"); over = null; dropped = true; decide(k); }
    };
    handle.addEventListener("pointerup", up); handle.addEventListener("pointercancel", up);
  }

  /* Lichte druk: terwijl je kijkt, komt er nieuwe post binnen. Geen straf. */
  const FILLER = [["Canteen", "Today's menu"], ["Dock 3", "Delivery delayed"], ["Bram", "Lift B open again"], ["Noor", "Data Watch agenda"], ["Medical bay", "Flu jab on Friday"], ["Bridge", "Course change at 14.00"], ["Mira", "December schedules"], ["Dock 1", "Cargo unloaded"]];
  let unread = 4, ticker = "", flowT = null, fi = 0, dropped = false;
  function startMailflow() {
    stopMailflow(); if (G.shot) return;
    flowT = setInterval(() => {
      if (decided) return;
      const f = FILLER[fi++ % FILLER.length]; unread++; ticker = `New from ${f[0]}: ${f[1]}`;
      const u = $("[data-unread]", G.stage), t = $("[data-ticker]", G.stage); if (!u) return;
      u.textContent = unread + " ongelezen"; u.classList.remove("bump"); void u.offsetWidth; u.classList.add("bump");
      t.innerHTML = icon("mail", "sm") + `<span>${esc(ticker)}</span>`; t.classList.remove("in"); void t.offsetWidth; t.classList.add("in");
      Mini.sound.play("tap");
    }, 14000);
  }
  function stopMailflow() { clearInterval(flowT); flowT = null; }

  async function next() {
    const t = $(".pk-paper .pk-doc", G.stage); if (t && !Mini.reduce) { t.classList.add("out"); await wait(300); }
    play(idx + 1);
  }

  function end() {
    G.finish({ takeaway: "Look behind the name, the button and the attachment before you do anything. If a message asks for your password, your code or money, don't click and report it. If you're unsure, check via a channel you choose yourself." });
  }

  /* ---------- Vaste standen voor schermafbeeldingen (?shot=) ---------- */
  if (G.shot) {
    unread = 6; ticker = "New from Canteen: Today's menu";
    G.begin();
    /* Halverwege: twee berichten zijn afgehandeld, in bericht 3 zijn twee van de vier onderdelen bekeken en ligt de loep op de knop. */
    if (G.shot === "play") {
      [["goed", 20, "nep"], ["half", 10, "twijfel"]].forEach(([r, p, c], i) => { results[i] = r; G.record({ result: r, points: p, q: MSGS[i].subject, a: `${CHOICE[c][1]}, ${CHOICE[c][2]}`, why: MSGS[i].why, toast: false }); });
      unread = 4; play(2);
      setTimeout(() => { lens.at("from"); lens.at("link"); }, 300);
    }
    if (G.shot === "feedback") { setTimeout(() => { ["haste", "link", "from", "reply"].forEach((k) => lens.at(k)); setTimeout(() => decide("nep"), 100); }, 300); }
    if (G.shot === "result") {
      [["goed", 20, 0, "nep"], ["half", 10, 0, "twijfel"], ["goed", 20, 0, "nep"], ["fout", 0, 10, "echt"], ["goed", 20, 0, "nep"]].forEach(([r, p, s, c], i) => G.record({ result: r, points: p, shield: s, q: MSGS[i].subject, a: `${CHOICE[c][1]}, ${CHOICE[c][2]}`, why: MSGS[i].why, toast: false }));
      G.hint(); G.hint(); G.gem(); G.gem(); end();
    }
  }
})();
