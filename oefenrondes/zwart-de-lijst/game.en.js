/* Zwart de lijst. Onderwerp: wat is een persoonsgegeven.
   Drie documenten verlaten het station. Ze liggen op de verzendconsole van de Aankomsthal.
   De speler zet met een zwarte stift door wat iemand aanwijst en laat staan wat de ontvanger
   nodig heeft voor zijn doel. Na versturen volgt per markering de uitleg: terecht weg,
   gemist (lekt, kost schild) of onnodig weg (de ontvanger mist iets, half goed). */
(function () {
  "use strict";
  const { game, icon, esc, $, $$, h, wait } = Mini;

  /* ---------- De documenten ----------
     Markering in de tekst: [p:id ...] moet weg (persoonsgegeven), [n:id ...] heeft de ontvanger nodig,
     [k:id ...] mag blijven. Een woord met ~ ervoor hoort bij het stuk, maar hoeft niet zwart.
     §sig§ is een handgeschreven handtekening. */
  const DOCS = [
    {
      id: "filter", kind: "Maintenance report", title: "Air filter ring B failed", nr: "OR-2247-0318", date: "14 March 2247", dept: "Technical department",
      to: "AeroVent Systems", short: "AeroVent", toLong: "AeroVent Systems, supplier of air filters", purpose: "Warranty claim for a broken filter",
      need1: "which filter it is, what was broken and where the new filter should go.",
      needs: "AeroVent assesses whether the filter is covered by the warranty and sends a new filter. For that they need to know which filter it is, what was wrong and where the new filter should go.",
      blocks: [
        { t: "table", rows: [["Filter", "[n:filter type HX-40, serial number AV-88213]"], ["Installed", "[k:plaatsing 2 January 2247]"], ["Failed", "[k:datum 11 March 2247, 03.40]"], ["Pressure drop", "[k:druk from 120 to 410 pascal in two hours]"]] },
        { t: "p", x: "Technician [p:bram Bram Dekker (pass C-1207)] found during the inspection [n:scheur a tear of 4 cm in the filter mat]. The fault started in [p:hut cabin B-214], where [p:ilse Ilse Maas] lives. [p:astma She had an asthma attack that night and was treated in the sickbay.] She would like to know whether this happens more often and can be reached on [p:tel her private number 7741 2290]." },
        { t: "p", x: "Please send a new filter to [n:adres Station Orion, Dock 2, Ring Road 1]." },
        { t: "sign", x: "[p:sig §sig§ Bram Dekker]", role: "Technician, Technical department" }
      ],
      segs: {
        bram: { kind: "Name and pass number", why: "The name and pass number point directly to the technician. For the warranty AeroVent only needs the filter, not who found it.", hint: "In the paragraph below the table there is a name with a pass number." },
        hut: { kind: "Cabin number", why: "A cabin belongs to one resident. Even without a name everyone on the station then knows who it is about.", hint: "A cabin number belongs to one resident. Is there another one in the text?" },
        ilse: { kind: "Name", why: "A name points directly to someone. The resident doesn't matter for the warranty claim.", hint: "There is still a resident's name in the text." },
        astma: { kind: "Health data", why: "An asthma attack is health data, a special category of personal data. That doesn't just go to a supplier, and AeroVent doesn't need it.", hint: "There is still something about someone's health in the text." },
        tel: { kind: "Private phone number", why: "A private number belongs to one person. Questions about the filter can go via the Technical department.", hint: "Look at the phone number. Does it belong to the department or to a person?" },
        sig: { kind: "Signature with name", why: "A signature with a name points to the signatory. The report comes from the Technical department, that is enough.", hint: "Look below the closing. A signature also points to someone." },
        filter: { kind: "Filter type and serial number", why: "AeroVent needs to know which filter it is. A filter's serial number doesn't point to a person." },
        scheur: { kind: "The defect", why: "The tear is what the claim is about. Without these words AeroVent can't assess the warranty." },
        adres: { kind: "Station address", why: "This is the station's general address. It points to nobody and AeroVent needs it to send the filter." },
        plaatsing: { kind: "Installation date", why: "When the filter was installed is a technical fact. It points to nobody and helps AeroVent with the claim." },
        datum: { kind: "Date of the fault", why: "The moment of the fault points to nobody. It could stay." },
        druk: { kind: "Measurements", why: "Pressure values are technical facts. They point to nobody and show what went wrong." }
      }
    },
    {
      id: "notulen", kind: "Crew meeting minutes", title: "Crew meeting of 9 March", nr: "CV-2247-11", date: "9 March 2247", dept: "Crew administration",
      to: "Station Kepler", short: "Kepler", toLong: "Station Kepler, Planning department", purpose: "Kepler wants to introduce the same night schedule",
      need1: "the decision on the night schedule, the start date and the reason.",
      needs: "Kepler wants to adopt Orion's new night schedule. For that they need to know what Orion decided, from when it applies and why.",
      blocks: [
        { t: "table", rows: [["Present", "[p:aanwezig Captain Vega, Lieutenant Mira, Joris Bakker] and [k:aantal 14 crew members]"], ["Location", "[k:plaats Canteen, ring A]"]] },
        { t: "h", x: "1. Night schedule" },
        { t: "p", x: "[n:rooster From 1 April the night shifts run in blocks of four nights instead of six.] [n:reden After six nights in a row the night crew makes more mistakes when coupling cargo.] [p:piloot The only female pilot ~on ~the ~night ~shift] said that [p:slaap she has been sleeping badly since January and takes sleeping pills]." },
        { t: "h", x: "2. Canteen" },
        { t: "p", x: "[k:ontbijt From now on breakfast starts at 06.30.] [p:kok The cook who started last week] has [p:waarschuwing received an official warning because he was late twice]." },
        { t: "p", x: "Next meeting: [k:volgende 6 April 2247]." },
        { t: "sign", x: "Minutes taken by: [p:notulist Lieutenant Mira]", role: "Crew administration", greet: false }
      ],
      segs: {
        aanwezig: { kind: "Names of those present", why: "Names point directly to people. Even the word Captain alone is enough, because Orion has only one. Kepler only needs the decision.", hint: "Look in the table at the top. Who was present?" },
        piloot: { kind: "Description that points to one person", why: "There is no name, but there is only one female pilot on the night shift. Everyone knows who it is about. A description like that is personal data too.", hint: "There is no name, but one description fits only one crew member. Read item 1 again." },
        slaap: { kind: "Health data", why: "Sleeping badly and taking sleeping pills are health data, a special category of personal data. Kepler doesn't need them for the schedule.", hint: "Item 1 says something about someone's health." },
        kok: { kind: "Description that points to one person", why: "There is only one cook who started last week. This description points to him, even without a name.", hint: "In item 2 someone is described without a name. How many people fit that description?" },
        waarschuwing: { kind: "Detail about someone's work", why: "A warning is about the work of one person. That doesn't belong in a document for another station, and Kepler doesn't need it.", hint: "Item 2 says what happened to one crew member. Does Kepler need that?" },
        notulist: { kind: "Name of the minute taker", why: "The name of the minute taker also points to someone. The crew administration as sender is enough.", hint: "Look right at the bottom. Who wrote the minutes?" },
        rooster: { kind: "The decision", why: "This is the decision Kepler wants to adopt, with the date it takes effect. It points to nobody." },
        reden: { kind: "The reason", why: "The reason is about the whole night crew, not about one person. Kepler needs it to understand the choice." },
        aantal: { kind: "Number present", why: "A number points to nobody. It could stay." },
        plaats: { kind: "Meeting location", why: "A room on the station points to nobody. It could stay." },
        ontbijt: { kind: "Breakfast time", why: "Kepler doesn't need the breakfast time, but it isn't personal data either. It could stay." },
        volgende: { kind: "Date of the next meeting", why: "A meeting date points to nobody. It could stay." }
      }
    },
    {
      id: "incident", kind: "Incident report", title: "Container fell at crane 3", nr: "IM-2247-042", date: "12 March 2247", dept: "Cargo dock",
      to: "Stellar Assurance", short: "Stellar", toLong: "Stellar Assurance, insurer of the cargo dock", purpose: "Damage claim for broken cargo",
      need1: "what happened, the cause and how much damage there is to the cargo.",
      needs: "Stellar decides whether the damage to the cargo is covered. For that they need to know what happened, what the cause was and how big the damage is.",
      blocks: [
        { t: "table", rows: [["Time", "[k:tijd 12 March 2247, 14.20]"], ["Location", "[k:plek cargo dock, crane 3]"], ["Damage", "[n:schade 40 water filters unusable, value 18,400 credits]"]] },
        { t: "p", x: "While unloading the cargo ship Hesper, a container fell 6 metres from the grab of crane 3. Cause: [n:oorzaak a broken locking pin in the grab]. [n:keuring The locking pin was inspected and approved on 3 February 2247.]" },
        { t: "p", x: "The crane was operated by [p:kraan the only crane operator of the cargo dock]. [p:femke ~Dock ~worker Femke Arts (pass C-1190)] was standing next to the container and [p:pols broke her wrist. She has been signed off sick for three weeks.]" },
        { t: "p", x: "Witness: [p:getuige Yusuf Demir, reachable on private number 7720 1184]. Questions about the claim? Email [k:mail vrachtdok@orion.space]." },
        { t: "sign", x: "[p:sig §sig§ Hanna Vos]", role: "Loadmaster, Cargo dock department" }
      ],
      segs: {
        kraan: { kind: "Job that points to one person", why: "The cargo dock has only one crane operator. So this job points to one person, even without a name. For the cargo Stellar doesn't need to know who operated the crane.", hint: "A job held by only one person points to that person. Read the second paragraph." },
        femke: { kind: "Name and pass number", why: "The name and pass number point directly to the dock worker. The words dock worker can stay, because the cargo dock has more of them.", hint: "In the second paragraph there is a name with a pass number." },
        pols: { kind: "Health data", why: "A broken wrist and a sick report are health data. The claim is about the cargo, not about the injury.", hint: "The second paragraph says something about someone's health." },
        getuige: { kind: "Name and private number", why: "The witness's name and private number point to one person. Questions can go via the cargo dock mailbox.", hint: "Look at the witness. What does Stellar need from that?" },
        sig: { kind: "Signature with name", why: "A signature with a name points to the signatory. The Cargo dock department as sender is enough.", hint: "Look right at the bottom. A signature also points to someone." },
        schade: { kind: "The damage", why: "How much cargo is broken and what it is worth is the core of the claim." },
        oorzaak: { kind: "The cause", why: "The cause determines whether the damage is covered. A locking pin points to nobody." },
        keuring: { kind: "The inspection", why: "The inspection shows that maintenance was in order. The insurer needs that." },
        tijd: { kind: "Time", why: "The time points to nobody and helps Stellar place the incident. It could stay." },
        plek: { kind: "Location", why: "A crane on the cargo dock points to nobody. It could stay." },
        mail: { kind: "Department mailbox", why: "A department mailbox belongs to a department, not to one person. That way Stellar can ask questions without a private number in the text." }
      }
    }
  ];
  const PTS = 4, OVER_CAP = 16;
  const lc = (t) => t.charAt(0).toLowerCase() + t.slice(1);
  const STOP = new Set("the a an of in on with and to for at by that this is was had has have from into until as or than also still there she they he her his their we you be been is are after over under these those what who where how not yes all so per against it its".split(" "));
  const SIG = `<svg viewBox="0 0 150 44" aria-hidden="true"><path d="M6 32c8-14 14-24 20-24 5 0-3 22-6 26 7-10 12-14 16-14 3 0 0 8 3 8 4 0 7-10 11-10 3 0 1 9 5 9 5 0 6-12 11-12 3 0 0 10 4 10 5 0 9-14 14-14 4 0-2 14 2 14 6 0 14-10 20-12M38 40c22-4 58-6 104-6" fill="none" stroke="#1c3f7a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  /* Tekst omzetten naar woorden. Elk woord krijgt een index, een stuk (seg) en een soort. */
  function compile(doc) {
    const toks = [];
    const words = (str, seg) => str.split(/\s+/).filter(Boolean).map((w) => {
      const opt = w[0] === "~"; if (opt) w = w.slice(1);
      const sig = w === "§sig§", bare = w.toLowerCase().replace(/[^a-z0-9à-ÿ]/g, "");
      const tk = { i: toks.length, w, seg: seg || null, sig, content: sig || (!opt && bare.length > 0 && !STOP.has(bare)) };
      toks.push(tk); return tk;
    });
    const render = (str) => {
      let out = "", last = 0; const re = /\[([pnk]):(\w+) ([^\]]+)\]/g; let m;
      const plain = (s) => { if (!s.trim()) return s ? " " : ""; return (/^\s/.test(s) ? " " : "") + words(s).map(tkHTML).join(" ") + (/\s$/.test(s) ? " " : ""); };
      while ((m = re.exec(str))) {
        out += plain(str.slice(last, m.index));
        const ws = words(m[3], m[2]);
        doc.segs[m[2]].type = m[1]; doc.segs[m[2]].toks = ws.map((t) => t.i); doc.segs[m[2]].id = m[2];
        out += `<span class="seg" data-seg="${m[2]}" data-type="${m[1]}">${ws.map(tkHTML).join(" ")}</span>`;
        last = re.lastIndex;
      }
      return out + plain(str.slice(last));
    };
    const tkHTML = (t) => `<span class="w${t.sig ? " sig" : ""}" id="w-${doc.id}-${t.i}" data-i="${t.i}" role="button" aria-pressed="false">${t.sig ? `<span class="k">${SIG}</span><span class="sr">signature</span>` : core(t.w)}</span>`;
    const core = (w) => { const m = w.match(/^([(‘'"]*)(.*?)([)’'".,:;]*)$/); if (!m || !m[2]) return `<span class="k">${esc(w)}</span>`; const br = (p) => /[()‘’'"]/.test(p) ? " br" : ""; return `${m[1] ? `<span class="pu pre${br(m[1])}">${esc(m[1])}</span>` : ""}<span class="k">${esc(m[2])}</span>${m[3] ? `<span class="pu post${br(m[3])}">${esc(m[3])}</span>` : ""}`; };
    const body = doc.blocks.map((b) => {
      if (b.t === "table") return `<dl class="zl-table">${b.rows.map((r) => `<div><dt>${esc(r[0])}</dt><dd>${render(r[1])}</dd></div>`).join("")}</dl>`;
      if (b.t === "h") return `<h4 class="zl-h">${esc(b.x)}</h4>`;
      if (b.t === "sign") return `<div class="zl-sign">${b.greet === false ? "" : `<div class="zl-greet">Kind regards,</div>`}<div class="zl-signline">${render(b.x)}<span class="zl-role">${esc(b.role)}</span></div></div>`;
      return `<p>${render(b.x)}</p>`;
    }).join("");
    doc.toks = toks; doc.html = body;
    doc.order = Object.values(doc.segs).filter((s) => s.toks).sort((a, b) => a.toks[0] - b.toks[0]);
    // woorden direct naast een persoonsgegeven tellen niet als te veel zwart (slordig slepen mag)
    const pdTok = new Set(doc.order.filter((s) => s.type === "p").flatMap((s) => s.toks));
    toks.forEach((t) => { t.free = !t.seg && (pdTok.has(t.i - 1) || pdTok.has(t.i + 1)); });
  }
  DOCS.forEach(compile);
  const MAX = DOCS.reduce((n, d) => n + d.order.filter((s) => s.type !== "k").length * PTS, 0); // 100

  const G = game({ id: "zwart-de-lijst", title: "Black out the list", topic: "What is personal data", module: "Arrivals hall", max: MAX, timer: 420,
    steps: ["Briefing", "Document 1", "Document 2", "Document 3", "Debriefing"], onStart: () => play(0), onTimeout });

  /* ---------- Briefing ---------- */
  const art = `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="zbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a2552"/><stop offset="1" stop-color="#030c20"/></linearGradient>
      <linearGradient id="zdesk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4d6b"/><stop offset="1" stop-color="#1d2a40"/></linearGradient>
      <linearGradient id="zslot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0c2f5f"/><stop offset="1" stop-color="#06224c"/></linearGradient>
      <linearGradient id="zpen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#20262f"/><stop offset=".5" stop-color="#3b4452"/><stop offset="1" stop-color="#171b22"/></linearGradient>
    </defs>
    <rect width="400" height="300" fill="url(#zbg)"/>
    <g opacity=".5" stroke="#13559b" stroke-width="1"><path d="M0 70h400M0 140h400"/><path d="M60 0v150M180 0v150M300 0v150"/></g>
    <rect x="300" y="30" width="80" height="150" rx="12" fill="#0f2547" stroke="#67caff" stroke-opacity=".5"/>
    <rect x="312" y="60" width="56" height="70" rx="8" fill="url(#zslot)" stroke="#15aaff" stroke-width="1.5"/>
    <rect x="318" y="88" width="44" height="6" rx="3" fill="#020a1c"/>
    <path d="M330 110l10 8 10-8" fill="none" stroke="#67caff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" transform="rotate(-90 340 114)"/>
    <text x="340" y="50" text-anchor="middle" font-family="Figtree,sans-serif" font-weight="700" font-size="11" fill="#a1deff">Send</text>
    <rect x="322" y="146" width="36" height="8" rx="4" fill="#05df72" opacity=".85"/>
    <path d="M0 190 L400 172 L400 300 L0 300 Z" fill="url(#zdesk)"/>
    <path d="M0 190 L400 172" stroke="#90a1b9" stroke-width="2"/>
    <g transform="translate(70 40) rotate(-4)">
      <rect x="4" y="6" width="200" height="236" rx="4" fill="#000" opacity=".35"/>
      <rect width="200" height="236" rx="4" fill="#f5f8fc"/>
      <circle cx="22" cy="22" r="9" fill="none" stroke="#0a6dbe" stroke-width="3"/><circle cx="22" cy="22" r="3" fill="#0a6dbe"/>
      <rect x="38" y="15" width="70" height="6" rx="3" fill="#0c2f5f"/><rect x="38" y="25" width="44" height="4" rx="2" fill="#90a1b9"/>
      <rect x="140" y="15" width="44" height="4" rx="2" fill="#90a1b9"/><rect x="152" y="24" width="32" height="4" rx="2" fill="#90a1b9"/>
      <rect x="16" y="42" width="168" height="2" fill="#15aaff"/>
      <rect x="16" y="54" width="168" height="26" rx="3" fill="#eaf2fb"/><rect x="24" y="61" width="60" height="4" rx="2" fill="#62748e"/><rect x="24" y="70" width="110" height="4" rx="2" fill="#62748e"/>
      ${[92, 106, 120, 134, 148, 162, 176].map((y, i) => `<rect x="16" y="${y}" width="${[168, 150, 166, 140, 160, 120, 90][i]}" height="5" rx="2.5" fill="#b4c0d0"/>`).join("")}
      <rect x="48" y="104" width="62" height="9" rx="2" fill="#101318"/>
      <rect x="112" y="118" width="46" height="9" rx="2" fill="#101318"/>
      <rect x="16" y="132" width="94" height="9" rx="2" fill="#101318"/>
      <rect x="16" y="160" width="70" height="9" rx="2" fill="#ffd9da" stroke="#ff6467" stroke-width="1.2" stroke-dasharray="3 2"/>
      <path d="M20 206c6-10 10-16 14-16 3 0-2 14-4 17 5-7 8-9 11-9 2 0 0 5 2 5 3 0 5-7 8-7" fill="none" stroke="#1c3f7a" stroke-width="2" stroke-linecap="round"/>
      <rect x="16" y="214" width="58" height="4" rx="2" fill="#62748e"/>
    </g>
    <g transform="translate(232 196) rotate(-38)">
      <rect x="0" y="0" width="112" height="18" rx="6" fill="url(#zpen)"/>
      <rect x="84" y="-1" width="32" height="20" rx="6" fill="#0a6dbe"/>
      <rect x="20" y="5" width="44" height="8" rx="2" fill="#f5f8fc" opacity=".9"/>
      <path d="M0 3 L-14 6 L-14 12 L0 15 Z" fill="#2b313b"/><path d="M-14 6 L-22 8 L-22 10 L-14 12 Z" fill="#0b0c10"/>
    </g>
    <path d="M150 232c30 4 60 2 90-6" fill="none" stroke="#0b0c10" stroke-width="7" stroke-linecap="round" opacity=".0"/>
  </svg>`;
  G.intro({
    lead: "Three documents leave the station today. Before they are sent, you black out with the marker what must not go along.",
    who: "ARIA",
    line: "First look at who receives the document and what for. Black out whatever identifies someone, even if there is no name. Leave what the recipient really needs.",
    rules: [["pen", "Click a word to black it out, or drag the marker over a piece of text. Click again to remove the black."],
      ["send", "Done? Click <b>Send</b> below the Readable meter. A missed detail leaks out and costs shield. Too much black and the recipient misses what they need."],
      ["gem", "A document fully right without a hint earns a crystal."]],
    art, note: "Three documents, about 4 minutes"
  });

  /* ---------- Een document ---------- */
  let D, idx, on, hist, sent, hinted, caret = 0, anchor = null, dragMode = null, dragBase = null, timedOut = false;
  const results = [];
  const MINUS = "−";

  function play(i) {
    idx = i; D = DOCS[i]; on = new Uint8Array(D.toks.length); hist = []; sent = false; hinted = false; caret = 0;
    G.setStep(i + 1);
    G.head(D.kind, `<span class="chip">${icon("send", "sm")}To ${esc(D.to)}</span><span class="chip">Document ${i + 1} of ${DOCS.length}</span>`);
    G.stage.innerHTML = "";
    const n = h(`<div class="zl fade-in">
      <div class="zl-main">
        <div class="zl-need" data-need>${icon("target", "sm")}<span><b>${esc(D.short)} needs</b> ${esc(D.need1)}</span></div>
        <section class="zl-desk" aria-label="Dispatch console">
          <div class="zl-sheet">
          <article class="zl-paper ly-lek ly-over" data-paper>
            <header class="zl-letter">
              <div class="zl-logo"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="15" fill="none" stroke="#0a6dbe" stroke-width="4"/><circle cx="20" cy="20" r="5" fill="#0a6dbe"/><path d="M2 26 L38 14" stroke="#15aaff" stroke-width="2.5"/></svg><div><b>Station Orion</b><span>${esc(D.dept)}</span></div></div>
              <div class="zl-meta"><span>Number <b>${esc(D.nr)}</b></span><span>Date <b>${esc(D.date)}</b></span></div>
            </header>
            <div class="zl-addr"><div><span class="lbl">To:</span> <b>${esc(D.toLong)}</b></div><div><span class="lbl">Purpose:</span> <b>${esc(D.purpose)}</b></div></div>
            <h3 class="zl-title">${esc(D.title)}</h3>
            <div class="zl-body" data-body tabindex="0" role="application" aria-roledescription="document" aria-label="Document text. Arrows choose a word, space or Enter blacks it out or removes the black. Shift with an arrow blacks out a whole range." aria-describedby="zl-kbd-tip">${D.html}</div>
            <div class="zl-stamp" data-stamp aria-hidden="true">Sent<small>${esc(D.to)}</small></div>
          </article>
          </div>
        </section>
      </div>
      <aside class="zl-side" data-side></aside>
    </div>`);
    G.stage.appendChild(n);
    bindPaper();
    sidePlay();
    paintMarks();
  }

  function sidePlay() {
    const side = $("[data-side]", G.stage);
    side.innerHTML = `
      <div data-say></div>
      <div class="zl-meter"><div class="zl-meter-top"><span class="lbl">Readable for ${esc(D.short)}</span><b data-read>100%</b></div><div class="zl-track" style="--goal:${goalPct()}%"><div class="bar"><i data-readbar></i></div><span class="zl-goal" aria-hidden="true"></span></div><div class="zl-meter-foot"><span class="zl-gauge-sub" data-count></span><span class="zl-goal-lbl">Goal ${goalPct()}%</span></div>
        <button class="btn zl-send" type="button" data-send>${icon("send")}Send to ${esc(D.short)}</button></div>
      <div class="zl-card zl-pen">
        <div class="zl-rule">
          <div>${icon("eyeoff", "sm")}<span><b>Black out</b> what points to one person, even without a name.</span></div>
          <div>${icon("eye", "sm")}<span><b>Leave</b> what ${esc(D.to)} needs.</span></div>
        </div>
        <div class="zl-pen-row"><span class="zl-pen-lbl">${icon("pen")}Marker</span><span class="grow"></span>
          <button class="btn ghost" type="button" data-undo disabled>${icon("undo")}Undo</button>
          <button class="btn ghost" type="button" data-clear disabled>${icon("refresh")}Clear</button>
          <span class="zl-kbd"><button class="btn ghost zl-kbd-btn" type="button" aria-describedby="zl-kbd-tip">Keyboard</button><span class="zl-tip" role="tooltip" id="zl-kbd-tip">Keyboard: Tab to the document, arrows to choose a word, space to black out, Shift with an arrow for a range.</span></span></div>
      </div>`;
    $("[data-undo]", side).addEventListener("click", undo);
    $("[data-send]", side).addEventListener("click", () => send());
    $("[data-clear]", side).addEventListener("click", () => { if (!on.some(Boolean)) return; push(); on.fill(0); paintMarks(); Mini.sound.play("close"); });
    sayLine("Only black out what points to one person. The rest must stay readable.");
  }
  /* Doel van de meter: wat leesbaar blijft als precies alle persoonsgegevens zwart zijn en de rest blijft staan. */
  function goalPct() {
    const pTok = new Set(); D.order.forEach((s) => { if (s.type === "p") s.toks.forEach((i) => pTok.add(i)); });
    const content = D.toks.filter((t) => t.content);
    return content.length ? Math.round(content.filter((t) => !pTok.has(t.i)).length / content.length * 100) : 100;
  }
  function sayLine(t, mood) {
    const el = $("[data-say]", G.stage); if (!el) return;
    el.innerHTML = G.sayHTML("ARIA", t, { mood, side: sent ? "" : `<button class="btn sm ghost" type="button" data-hint>${icon("bulb", "sm")}Hint</button><span class="hintcost">${esc(G.hintLabel())}</span>` });
    const hb = $("[data-hint]", el); if (hb) hb.addEventListener("click", hint);
  }

  /* ---------- Stift: klikken, slepen, toetsenbord ---------- */
  const tokEl = (i) => document.getElementById(`w-${D.id}-${i}`);
  function push() { hist.push(on.slice()); if (hist.length > 60) hist.shift(); }
  function undo() { if (!hist.length || sent) return; on = hist.pop(); paintMarks(); Mini.sound.play("tap"); }
  let lastTap = 0;
  function tick() { const t = performance.now(); if (t - lastTap > 45) { Mini.sound.play("tap"); lastTap = t; } }
  function paintMarks() {
    D.toks.forEach((t) => {
      const el = tokEl(t.i); if (!el) return;
      const v = !!on[t.i]; if (el.classList.contains("on") !== v) { el.classList.toggle("on", v); el.setAttribute("aria-pressed", v); }
      const jr = v && !!on[t.i + 1] && sameBlock(t.i, t.i + 1), jl = v && !!on[t.i - 1] && sameBlock(t.i - 1, t.i);
      el.classList.toggle("jr", jr); el.classList.toggle("jl", jl);
    });
    joins(); $$(".sp", G.stage).forEach((sp) => { const l = +sp.dataset.l; sp.classList.toggle("on", l >= 0 && !!on[l] && !!on[l + 1] && sameBlock(l, l + 1)); });
    const runs = countRuns();
    const c = $("[data-count]", G.stage);
    if (c) c.innerHTML = runs ? `<b>${runs}</b> ${runs === 1 ? "piece" : "pieces"} blacked out` : "Nothing blacked out yet";
    // meter in de sluis: hoeveel van de inhoud de ontvanger nog kan lezen
    const content = D.toks.filter((t) => t.content), left = content.filter((t) => !on[t.i]).length;
    const pct = Math.round(left / content.length * 100), rb = $("[data-readbar]", G.stage), rd = $("[data-read]", G.stage);
    if (rb) { rb.style.width = pct + "%"; rb.parentElement.dataset.lvl = pct >= 35 ? "ok" : "low"; rd.textContent = pct + "%"; }
    const u = $("[data-undo]", G.stage); if (u) u.disabled = !hist.length;
    const cl = $("[data-clear]", G.stage); if (cl) cl.disabled = !runs;
  }
  function joins() {
    const body = $("[data-body]", G.stage); if (!body || body.dataset.joined) return; body.dataset.joined = "1";
    const tw = document.createTreeWalker(body, NodeFilter.SHOW_TEXT), list = [];
    while (tw.nextNode()) { const n = tw.currentNode; if (!n.nodeValue.trim() && !n.parentElement.closest(".w")) list.push(n); }
    list.forEach((n) => { const sp = document.createElement("span"); sp.className = "sp"; sp.textContent = n.nodeValue; n.replaceWith(sp); });
    let last = -1; $$(".w, .sp", body).forEach((el) => { if (el.classList.contains("w")) last = +el.dataset.i; else el.dataset.l = last; });
  }
  function countRuns() { let n = 0; for (let i = 0; i < on.length; i++) if (on[i] && !(on[i - 1] && sameBlock(i - 1, i))) n++; return n; }
  function sameBlock(a, b) { const A = tokEl(a), B = tokEl(b); return A && B && A.parentElement.closest("p,dd,.zl-signline") === B.parentElement.closest("p,dd,.zl-signline"); }
  function setRange(a, b, v) { const lo = Math.min(a, b), hi = Math.max(a, b); for (let i = 0; i < on.length; i++) on[i] = dragBase[i]; for (let i = lo; i <= hi; i++) on[i] = v; }

  function bindPaper() {
    const body = $("[data-body]", G.stage);
    const idxOf = (el) => { const w = el && el.closest && el.closest(".w"); return w && body.contains(w) ? +w.dataset.i : -1; };
    body.addEventListener("pointerdown", (e) => {
      if (sent || e.button > 0) return;
      const i = idxOf(e.target); if (i < 0) return;
      e.preventDefault(); body.classList.remove("kbd"); body.focus({ preventScroll: true });
      push(); dragBase = on.slice(); anchor = i; dragMode = on[i] ? 0 : 1; caret = i;
      setRange(i, i, dragMode); paintMarks(); tick(); moveCaret(i, false);
      try { body.setPointerCapture(e.pointerId); } catch (er) {}
    });
    body.addEventListener("pointermove", (e) => {
      if (dragMode === null) return;
      const el = document.elementFromPoint(e.clientX, e.clientY); const i = idxOf(el); if (i < 0) return;
      const before = on.join(""); setRange(anchor, i, dragMode); if (on.join("") !== before) { paintMarks(); tick(); }
    });
    const end = () => { if (dragMode === null) return; dragMode = null; dragBase = null; if (hist.length && hist[hist.length - 1].join("") === on.join("")) hist.pop(); paintMarks(); };
    body.addEventListener("pointerup", end); body.addEventListener("pointercancel", end); body.addEventListener("lostpointercapture", end);
    body.addEventListener("focus", () => moveCaret(caret, false));
    body.addEventListener("blur", () => body.classList.remove("kbd"));
    body.addEventListener("keydown", (e) => {
      if (sent) return;
      if (e.key !== "Tab") body.classList.add("kbd");
      const k = e.key; let next = null;
      if (k === "ArrowRight") next = Math.min(on.length - 1, caret + 1);
      else if (k === "ArrowLeft") next = Math.max(0, caret - 1);
      else if (k === "ArrowDown" || k === "ArrowUp") next = lineJump(k === "ArrowDown" ? 1 : -1);
      else if (k === "Home") next = 0; else if (k === "End") next = on.length - 1;
      else if (k === " " || k === "Enter") { e.preventDefault(); push(); on[caret] = on[caret] ? 0 : 1; paintMarks(); tick(); announce(caret); return; }
      else if ((k === "z" || k === "Z") && (e.ctrlKey || e.metaKey)) { e.preventDefault(); undo(); return; }
      if (next === null) return;
      e.preventDefault();
      if (e.shiftKey) { if (!hist.length || anchor === null || !e.repeat && !body.dataset.shift) { push(); dragBase = on.slice(); anchor = caret; body.dataset.shift = "1"; dragMode = 1; } setRange(anchor, next, 1); dragMode = null; paintMarks(); tick(); }
      else { delete body.dataset.shift; anchor = null; }
      caret = next; moveCaret(next, true);
    });
    body.addEventListener("keyup", (e) => { if (e.key === "Shift") { delete body.dataset.shift; anchor = null; dragBase = null; } });
  }
  function lineJump(dir) {
    const cur = tokEl(caret).getBoundingClientRect(); let best = null, bd = 1e9;
    D.toks.forEach((t) => { const r = tokEl(t.i).getBoundingClientRect(); const dy = (r.top - cur.top) * dir; if (dy < 6) return; const d = dy * 4 + Math.abs(r.left + r.width / 2 - (cur.left + cur.width / 2)); if (d < bd) { bd = d; best = t.i; } });
    return best === null ? caret : best;
  }
  function moveCaret(i, say) {
    $$(".w.cur", G.stage).forEach((w) => w.classList.remove("cur"));
    const el = tokEl(i); if (!el) return; el.classList.add("cur");
    const body = $("[data-body]", G.stage); body.setAttribute("aria-activedescendant", el.id);
    if (say) announce(i, true);
  }
  function announce(i, moveOnly) {
    let live = $("#zl-live"); if (!live) { live = h(`<div id="zl-live" class="sr" aria-live="polite"></div>`); document.body.appendChild(live); }
    const t = D.toks[i]; live.textContent = `${t.sig ? "signature" : t.w}${on[i] ? ", blacked out" : moveOnly ? "" : ", black removed"}`;
  }

  /* ---------- Aanwijzing ---------- */
  function covered(s) { const c = s.toks.filter((i) => D.toks[i].content); const n = c.filter((i) => on[i]).length; return { n, all: c.length, full: n === c.length }; }
  function hint() {
    if (sent) return;
    const miss = D.order.find((s) => s.type === "p" && !covered(s).full);
    const over = D.order.find((s) => s.type === "n" && covered(s).n > 0);
    const cost = G.hint(); hinted = true;
    let text;
    if (miss) {
      text = miss.hint;
      const blk = tokEl(miss.toks[0]).closest("p,dd,.zl-signline,.zl-table > div");
      if (blk) { blk.classList.remove("zl-pulse"); void blk.offsetWidth; blk.classList.add("zl-pulse"); }
    } else if (over) text = `Everything that identifies someone seems gone. But you have blacked out something that ${D.to} needs. Read the purpose again.`;
    else text = "I can't see anything that identifies someone any more. You can send it.";
    sayLine(text + (cost ? " (minus 10 percent shield)" : ""));
  }

  /* ---------- Versturen en beoordelen ----------
     Vier uitkomsten, elk met één kleur, één teken en één soort punten:
     weg (groen, vinkje, +4), laat (blauw, oog, +4), over (geel, min, min 2) en lek (rood, kruis, schild). */
  const CAT = {
    weg: { ic: "check", label: "Rightly removed", res: "goed" },
    laat: { ic: "eye", label: "Left in", res: "goed" },
    over: { ic: "eyeoff", label: "Removed unnecessarily", res: "half" },
    lek: { ic: "x", label: "Leaked", res: "fout" }
  };
  function judge() {
    const items = [];
    D.order.forEach((s) => {
      const c = covered(s), quote = s.toks.map((i) => D.toks[i].sig ? "signature" : D.toks[i].w).join(" ").replace(/[.,]$/, "");
      if (s.type === "p") {
        if (c.full) items.push({ s, cat: "weg", pts: PTS, shield: 0, tag: "Rightly removed", quote });
        else if (c.n) items.push({ s, cat: "lek", pts: 0, shield: 4, tag: "Partly blacked out, the rest leaks", quote });
        else items.push({ s, cat: "lek", pts: 0, shield: 8, tag: "Missed, leaks out", quote });
      } else if (s.type === "n") {
        if (c.n) items.push({ s, cat: "over", pts: -2, shield: 0, tag: `Removed unnecessarily, ${D.to} misses this`, quote });
        else items.push({ s, cat: "laat", pts: PTS, shield: 0, tag: "Rightly left in", quote });
      } else if (c.n) items.push({ s, cat: "over", pts: -2, shield: 0, tag: "Removed unnecessarily, could stay", quote });
    });
    const loose = D.toks.filter((t) => !t.seg && t.content && !t.free && on[t.i]);
    if (loose.length) items.push({ s: { id: "_loose", kind: "Single words", why: "These words point to nobody. Blacking them out only makes the document harder to read.", toks: loose.map((t) => t.i) }, cat: "over", pts: -Math.min(8, loose.length), shield: 0, tag: "Removed unnecessarily, points to nobody", quote: loose.slice(0, 5).map((t) => t.w.replace(/[.,:]$/, "")).join(", ") + (loose.length > 5 ? " and more" : "") });
    let cap = OVER_CAP; items.filter((x) => x.cat === "over").forEach((x) => { const p = Math.max(-cap, x.pts); cap += p; x.pts = p; });
    items.forEach((x) => { x.res = CAT[x.cat].res; });
    return items;
  }
  const ptsLabel = (x) => x.cat === "lek" ? `${MINUS}${x.shield}% shield` : x.pts > 0 ? `+${x.pts}` : x.pts < 0 ? `${MINUS}${-x.pts}` : "0";
  function record(x) { G.record({ result: x.res, points: x.pts, shield: x.shield, toast: false, q: `${D.kind}: ${x.s.kind}`, a: `‘${x.quote}’ ${lc(x.tag)}`, why: x.s.why }); }

  async function send(auto) {
    if (sent) return; sent = true;
    const items = judge();
    const count = (c) => items.filter((x) => x.cat === c).length;
    const sum = { weg: count("weg"), lek: count("lek"), over: count("over"), laat: count("laat") };
    sum.perfect = !sum.lek && !sum.over;
    sum.shield = items.reduce((n, x) => n + x.shield, 0);
    results[idx] = { found: sum.weg, total: sum.weg + sum.lek, leaks: sum.lek, overs: sum.over };
    $$("[data-send],[data-undo],[data-clear],[data-hint]", G.stage).forEach((b) => (b.disabled = true));
    const paper = $("[data-paper]", G.stage), body = $("[data-body]", G.stage);
    body.removeAttribute("tabindex"); body.classList.remove("kbd"); $$(".w.cur", G.stage).forEach((w) => w.classList.remove("cur"));
    const fast = !!G.shot || Mini.reduce;
    sidePlaceholder(auto);
    if (!fast) {
      // een scanlijn gaat over het papier: de console controleert wat de ontvanger krijgt
      Mini.sound.play("open"); paper.classList.add("scanning"); await wait(1100);
      paper.classList.remove("scanning"); Mini.sound.play("close");
    }
    paper.classList.add("review");
    for (const x of items) {
      const segEl = x.s.id === "_loose" ? null : $(`.seg[data-seg="${x.s.id}"]`, paper);
      if (segEl) { segEl.dataset.res = x.res; segEl.dataset.cat = x.cat; }
      else x.s.toks.forEach((i) => tokEl(i).classList.add("loose"));
    }
    numberItems(items); placeBadges(items);
    $("[data-need]", G.stage).innerHTML = `${icon("pen", "sm")}<span><b>Checked.</b> Red leaked out, yellow was blacked out unnecessarily.</span>`;
    // eerst wat goed ging en te veel zwart, dan springen de lekken eruit
    for (const x of items.filter((y) => y.cat !== "lek")) { record(x); if (!fast) await wait(60); }
    for (const x of items.filter((y) => y.cat === "lek")) {
      record(x);
      const segEl = x.s.id === "_loose" ? null : $(`.seg[data-seg="${x.s.id}"]`, paper);
      if (segEl) { $$(".w", segEl).forEach((w, k) => { w.style.animationDelay = (fast ? 0 : k * 40) + "ms"; }); segEl.classList.add("pop"); }
      if (!fast) await wait(420);
    }
    paper.classList.add("sent");
    const title = sum.perfect ? "Nothing leaked, nothing too much" : sum.lek ? `${sum.lek} ${sum.lek === 1 ? "detail leaked" : "details leaked"}` : "Nothing leaked, but too much black";
    G.verdict(sum.perfect ? "goed" : sum.lek ? "fout" : "half", title, "", null);
    if (sum.perfect && !hinted && !auto) G.gem("Document sent without mistakes and without a hint.");
    sideReview(items, Object.assign(sum, { title }));
    requestAnimationFrame(() => { placeBadges(); placeStamp(); }); setTimeout(() => { if (sent) { placeBadges(); placeStamp(); } }, 700);
  }
  function sidePlaceholder(auto) {
    $("[data-side]", G.stage).innerHTML = `<div class="zl-card zl-checking">${icon("search")}<span>${auto ? "Time is up. ARIA sends the document as it is now." : `The console checks what ${esc(D.to)} receives.`}</span></div>`;
  }

  /* Genummerde kantlijnlabels: lekken eerst, dan te veel zwart, in leesvolgorde. */
  function numberItems(items) { let k = 0; items.filter((x) => x.cat === "lek").concat(items.filter((x) => x.cat === "over")).forEach((x) => { x.no = ++k; }); }
  let badgeItems = [];
  function placeBadges(items) {
    const paper = $("[data-paper]", G.stage); if (!paper) return;
    if (items) badgeItems = items; $$(".zl-badge", paper).forEach((b) => b.remove());
    const pr = paper.getBoundingClientRect(), used = [];
    badgeItems.filter((x) => x.no).forEach((x) => {
      const el = x.s.id === "_loose" ? tokEl(x.s.toks[0]) : $(`.seg[data-seg="${x.s.id}"]`, paper); if (!el) return;
      const r = el.getClientRects()[0]; if (!r) return;
      const top = Math.round(r.top - pr.top + r.height / 2 - 12);
      const side = used.some((u) => u.side === "l" && Math.abs(u.top - top) < 20) ? "r" : "l"; used.push({ side, top });
      const b = h(`<button type="button" class="zl-badge ${x.cat} ${side}" style="top:${top}px" data-item="${x.s.id}" data-icat="${x.cat}" aria-label="Comment ${x.no}">${x.no}</button>`);
      b.addEventListener("click", () => { const it = $(`.zl-side [data-item="${x.s.id}"]`, G.stage); if (it) { if (it.classList.contains("zl-item")) it.setAttribute("aria-expanded", "true"); it.scrollIntoView({ block: "nearest", behavior: Mini.reduce ? "auto" : "smooth" }); } focusSeg(x.s.id, x.cat); });
      paper.appendChild(b);
    });
  }
  window.addEventListener("resize", () => { if (sent) { placeBadges(); placeStamp(); } });
  /* Het stempel zoekt een lege plek op het papier, zodat het geen tekst of zwart bedekt. */
  function placeStamp() {
    const paper = $("[data-paper]", G.stage), st = $("[data-stamp]", G.stage); if (!paper || !st) return;
    st.style.left = st.style.top = st.style.right = st.style.bottom = "";
    const pr = paper.getBoundingClientRect(), W = st.offsetWidth + 12, H = st.offsetHeight + 16, rects = [];
    const walk = document.createTreeWalker(paper, NodeFilter.SHOW_TEXT);
    for (let t = walk.nextNode(); t; t = walk.nextNode()) {
      if (!t.textContent.trim() || st.contains(t)) continue;
      const rg = document.createRange(); rg.selectNodeContents(t); for (const r of rg.getClientRects()) rects.push(r);
    }
    $$(".w.on, .sp.on, .zl-badge, .zl-logo, .zl-meta, .zl-addr", paper).forEach((e) => { for (const r of e.getClientRects()) rects.push(r); });
    const free = (x, y) => rects.every((r) => r.right < pr.left + x - 6 || r.left > pr.left + x + W + 6 || r.bottom < pr.top + y - 6 || r.top > pr.top + y + H + 6);
    const put = (x, y) => { st.style.left = x + 6 + "px"; st.style.top = y + 8 + "px"; st.style.right = st.style.bottom = "auto"; };
    for (let y = pr.height - H - 6; y >= 4; y -= 6) for (let x = pr.width - W - 10; x >= 10; x -= 8) if (free(x, y)) return put(x, y);
    put((pr.width - W) / 2, 4);
  }
  function setLayer(c, v) {
    const paper = $("[data-paper]", G.stage), btn = $(`[data-layer="${c}"]`, G.stage);
    paper.classList.toggle("ly-" + c, v); $$(`[data-layer="${c}"]`, G.stage).forEach((b) => b.setAttribute("aria-pressed", v));
    Mini.sound.play("tap");
  }

  function sideReview(items, sum) {
    const side = $("[data-side]", G.stage);
    const last = idx === DOCS.length - 1 || timedOut;
    const allLeaks = items.filter((x) => x.cat === "lek"), allOvers = items.filter((x) => x.cat === "over"), good0 = items.filter((x) => x.res === "goed");
    const leaks = allLeaks.slice(0, 2), overs = allOvers.slice(0, Math.max(1, 3 - leaks.length)), restOver = allOvers.length - overs.length;
    // leesbaarheid van wat mocht blijven staan: het doel is 100 procent
    const pTok = new Set(); D.order.forEach((s) => { if (s.type === "p") s.toks.forEach((i) => pTok.add(i)); });
    const mayStay = D.toks.filter((t) => t.content && !pTok.has(t.i)), readPct = mayStay.length ? Math.round(mayStay.filter((t) => !on[t.i]).length / mayStay.length * 100) : 100;
    const readTag = `<span class="zl-readtag ${readPct === 100 ? "ok" : "low"}"><i style="--w:${readPct}%"></i>readable ${readPct} percent, needed 100</span>`;
    const good = [...allLeaks.slice(3), ...allOvers.slice(overs.length), ...good0], moreN = good.length - good0.length;
    const row = (x, open) => `<button class="zl-item ${x.cat}" type="button" data-item="${x.s.id}" data-icat="${x.cat}" aria-expanded="${open}">
        <span class="ic">${x.no ? `<b>${x.no}</b>` : icon(CAT[x.cat].ic, "sm")}</span>
        <span class="tx"><span class="q">‘${esc(x.quote)}’</span><span class="tg">${esc(x.s.kind)}. ${esc(x.tag)}</span><span class="why">${esc(x.s.why)}</span></span>
        <span class="pts">${ptsLabel(x)}</span></button>`;
    const chip = (c, n) => `<button type="button" class="zl-chip ${c}${n ? "" : " zero"}" data-layer="${c}" aria-pressed="${c === "lek" || c === "over"}"><i aria-hidden="true">${icon(CAT[c].ic)}</i><b>${n}</b><span>${CAT[c].label.toLowerCase()}</span></button>`;
    side.innerHTML = `
      <div class="zl-chips">${chip("lek", sum.lek)}${chip("over", sum.over)}${chip("weg", sum.weg)}</div>
      <div class="zl-rv" data-list>
        <div class="zl-leak ${sum.lek ? "bad" : "ok"}">
          <div class="zl-leak-head"><span class="dot">${icon(sum.lek ? "alert" : "shield", "lg")}</span><div><b>${sum.lek ? `${sum.lek} ${sum.lek === 1 ? "detail" : "details"} leaked` : "Nothing leaked"}</b><span>${sum.lek ? `${esc(D.to)} can see it now. Your shield lost ${sum.shield} percent.` : `Everything that identifies someone is blacked out. ${sum.weg} of ${sum.weg} found.`}</span></div></div>
          ${leaks.map((x, k) => `<button class="zl-leak-item${k ? " short" : ""}" type="button" data-item="${x.s.id}" data-icat="lek"><span class="no">${x.no}</span><span class="q">‘${esc(x.quote)}’</span><span class="tg">${esc(x.s.kind)}. ${esc(x.tag)}. ${MINUS}${x.shield}% shield</span><span class="why">${esc(x.s.why)}</span></button>`).join("")}
        </div>
        ${overs.length ? `<h4 class="zl-rv-h over">${icon("eyeoff", "sm")}Removed unnecessarily <span>${allOvers.length}</span>${readTag}</h4>${overs.map((x, k) => row(x, !leaks.length && k === 0)).join("")}<button class="zl-moreover" type="button" data-moreover data-n="${restOver}"${restOver ? "" : " hidden"}>${icon("eyeoff", "sm")}<span>+${restOver} more removed unnecessarily, open the list below</span></button>` : allOvers.length ? "" : `<p class="zl-rv-ok">${icon("eye", "sm")}Nothing removed unnecessarily. ${esc(D.to)} can read everything that is needed.</p>`}
        ${!overs.length && allOvers.length ? "" : !overs.length ? `<p class="zl-rv-ok">${icon("eye", "sm")}${readTag}</p>` : ""}
        <div class="zl-good" data-good hidden>${good.map((x) => row(x, false)).join("")}</div>
      </div>
      <button class="zl-goodtoggle" type="button" data-goodtoggle aria-expanded="false">${icon("check", "sm")}<span>${moreN ? `${moreN} ${moreN === 1 ? "more comment" : "more comments"} and what went well` : "What went well"} <b>${good0.length}</b></span><span class="grow"></span>${icon("right", "sm")}</button>
      <div class="zl-after">
        <button class="btn ghost" type="button" data-view aria-pressed="false">${icon("eye")}<span>View as recipient</span></button>
        <button class="btn" type="button" data-next>${last ? "To the debriefing" : "Next document"}${icon("arrow")}</button>
      </div>`;
    $$("[data-item]", side).forEach((b) => {
      b.addEventListener("click", () => { b.classList.remove("short"); if (b.classList.contains("zl-item")) b.setAttribute("aria-expanded", b.getAttribute("aria-expanded") !== "true"); focusSeg(b.dataset.item, b.dataset.icat); });
      b.addEventListener("mouseenter", () => focusSeg(b.dataset.item));
      b.addEventListener("focus", () => focusSeg(b.dataset.item));
    });
    { // Past de lijst niet, dan schuiven de laatste onnodig-zwart regels naar de uitklaplijst met een expliciete teller
      const mo = $("[data-moreover]", side), rv = $("[data-list]", side), gd = $("[data-good]", side);
      if (mo) {
        mo.addEventListener("click", () => $("[data-goodtoggle]", side).click());
        let n = +mo.dataset.n; const fitTxt = () => { mo.hidden = !n; $("span", mo).textContent = `+${n} more removed unnecessarily, open the list below`; };
        fitTxt();
        for (let guard = 0; guard < 4 && rv.scrollHeight - rv.clientHeight > 2; guard++) {
          const rows = $$(".zl-item.over", rv).filter((r) => !r.closest("[data-good]")); if (rows.length < 2) break;
          gd.prepend(rows[rows.length - 1]); n++; fitTxt();
        }
      }
    }
    $$("[data-layer]", side).forEach((b) => b.addEventListener("click", () => setLayer(b.dataset.layer, b.getAttribute("aria-pressed") !== "true")));
    $("[data-goodtoggle]", side).addEventListener("click", (e) => {
      const open = e.currentTarget.getAttribute("aria-expanded") !== "true"; e.currentTarget.setAttribute("aria-expanded", open);
      $("[data-good]", side).hidden = !open; setLayer("weg", open); setLayer("laat", open);
      if (open) $("[data-good]", side).scrollIntoView({ block: "nearest", behavior: Mini.reduce ? "auto" : "smooth" });
    });
    $$(".seg[data-res]", G.stage).forEach((s) => s.addEventListener("click", () => { const it = $(`[data-item="${s.dataset.seg}"]`, side); if (!it) return; if (it.closest("[data-good]")) { $("[data-good]", side).hidden = false; $("[data-goodtoggle]", side).setAttribute("aria-expanded", "true"); } if (it.classList.contains("zl-item")) it.setAttribute("aria-expanded", "true"); it.scrollIntoView({ block: "nearest", behavior: Mini.reduce ? "auto" : "smooth" }); focusSeg(s.dataset.seg, s.dataset.cat); }));
    $("[data-view]", side).addEventListener("click", (e) => { const p = $("[data-paper]", G.stage); const v = !p.classList.contains("as-recv"); p.classList.toggle("as-recv", v); e.currentTarget.setAttribute("aria-pressed", v); Mini.sound.play("tap"); });
    $("[data-next]", side).addEventListener("click", () => last ? end() : play(idx + 1));
    if (!G.shot) $("[data-next]", side).focus({ preventScroll: true });
  }
  function focusSeg(id, cat) {
    $$(".seg.focus, .w.focus", G.stage).forEach((s) => s.classList.remove("focus"));
    $$(".sel[data-item]", G.stage).forEach((s) => s.classList.remove("sel"));
    $$(`[data-item="${id}"]`, G.stage).forEach((it) => it.classList.add("sel"));
    const paper = $("[data-paper]", G.stage);
    if (cat && !paper.classList.contains("ly-" + cat)) setLayer(cat, true);
    if (id === "_loose") { $$(".w.loose", G.stage).forEach((w) => w.classList.add("focus")); return; }
    const s = $(`.seg[data-seg="${id}"]`, G.stage); if (s) s.classList.add("focus");
  }

  function onTimeout() {
    if (G.finished || timedOut) return; timedOut = true;
    if (!sent) send(true); else { const b = $("[data-next]", G.stage); if (b) { b.innerHTML = `To the debriefing${icon("arrow")}`; b.onclick = (e) => { e.stopImmediatePropagation(); end(); }; } }
  }

  function end() {
    const played = results.filter(Boolean).length;
    G.finish({
      sub: `${results.filter(Boolean).reduce((n, r) => n + r.found, 0)} of ${DOCS.slice(0, played).reduce((n, d) => n + d.order.filter((s) => s.type === "p").length, 0)} pieces of personal data blacked out in time.`,
      takeaway: "Remove what points to one person, even if no name is attached. Think of a pass number, a cabin, a signature or ‘the cook who started last week’. Leave what the recipient needs for their purpose, and no more."
    });
  }

  /* ---------- Vaste standen voor schermafbeeldingen (?shot=) ---------- */
  function markSeg(id, part) { const s = D.segs[id]; const t = part ? s.toks.slice(0, part) : s.toks; t.forEach((i) => (on[i] = 1)); }
  if (G.shot) {
    G.begin();
    if (G.shot === "play") { ["bram", "hut", "ilse"].forEach((s) => markSeg(s)); markSeg("astma", 4); paintMarks(); }
    if (G.shot === "feedback") { ["bram", "hut", "ilse", "astma", "sig"].forEach((s) => markSeg(s)); markSeg("scheur"); markSeg("datum"); paintMarks(); send(); }
    if (G.shot === "result") {
      const fake = [[0, ["bram", "hut", "ilse", "astma", "sig"], ["scheur"]], [1, ["aanwezig", "slaap", "kok", "waarschuwing", "notulist"], []], [2, ["kraan", "femke", "pols", "getuige", "sig"], ["tijd"]]];
      fake.forEach(([d, pd, extra]) => { idx = d; D = DOCS[d]; on = new Uint8Array(D.toks.length); pd.concat(extra).forEach((s) => markSeg(s)); const items = judge(); items.forEach((x) => G.record({ result: x.res, points: x.pts, shield: x.shield, toast: false, q: `${D.kind}: ${x.s.kind}`, a: `‘${x.quote}’ ${lc(x.tag)}`, why: x.s.why })); const p = items.filter((x) => x.s.type === "p"); results[d] = { found: p.filter((x) => x.res === "goed").length }; });
      G.gem(); end();
    }
  }
  window.__zl = { DOCS, play: (i) => play(i) };
})();
