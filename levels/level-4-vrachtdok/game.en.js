/* Level 4: Het vrachtdok. Game logic and content of this level. */
(function () {
  "use strict";

  /* ---------- Icons (Lucide, outline) ---------- */
  var I = {
    check: '<path d="m9 12 2 2 4-4"/><circle cx="12" cy="12" r="10"/>',
    x: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
    half: '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    warn: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    gem: '<path d="M10.5 3 8 9l4 13 4-13-2.5-6"/><path d="M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"/><path d="M2 9h20"/>',
    bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    arrowR: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    arrowL: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    timer: '<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    unlock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    mail: '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/>',
    file: '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    pause: '<rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/>',
    play: '<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>',
    eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    tick: '<path d="M20 6 9 17l-5-5"/>',
    cross: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    swap: '<path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>',
    inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    filter: '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
    bot: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>'
  };
  /* ARIA as the round lens, for the speech balloons with clues */
  var ARIA_AVATAR = '<svg class="aria-av" role="img" aria-label="ARIA" viewBox="0 0 96 96"><circle cx="48" cy="48" r="48" fill="#0c2f5f"/><ellipse cx="48" cy="50" rx="30" ry="24" fill="#e8eef6"/><ellipse cx="48" cy="50" rx="30" ry="24" fill="none" stroke="#8fa0b8" stroke-width="2"/><circle cx="48" cy="50" r="13" fill="#04142b"/><circle cx="48" cy="50" r="8" fill="#15aaff"/><circle cx="45" cy="47" r="2.5" fill="#fff"/><rect x="10" y="44" width="10" height="12" rx="4" fill="#8fa0b8"/><rect x="76" y="44" width="10" height="12" rx="4" fill="#8fa0b8"/><path d="M48 26v-9" stroke="#8fa0b8" stroke-width="3" stroke-linecap="round"/><circle cx="48" cy="15" r="3" fill="#ffb900"/></svg>';
  function icon(name, cls) {
    return '<svg class="vcsw-icon' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" aria-hidden="true">' + I[name] + "</svg>";
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }

  /* ---------- Content (uit het ontwerp van 4 november 2026) ---------- */
  var PEOPLE = {
    ARIA: { name: "ARIA", initials: "AR", cls: "aria" },
    Vega: { name: "Captain Vega", initials: "KV" },
    Bram: { name: "Bram", initials: "BR" },
    Mira: { name: "Lieutenant Mira", initials: "LM" },
    Gilde: { name: "Trade Guild", initials: "HG" }
  };

  var BRIEFING = "At the cargo dock not only cargo comes in, but also data. Colonies entrust us with the data of their residents. And my sensors are picking up signals from the Black Nebula. Be critical of every message that comes in.";

  var SITUATIONS = [
    {
      title: "The open data package",
      intro: "Captain Vega sends a file with names, ID numbers and pay of all her crew members via an open channel, for a cost review.",
      speaker: "Vega",
      line: "Here is the crew file for the cost review. I quickly sent it via the open channel, so you can get started right away.",
      options: [
        { text: "Forward the file to the colleague doing the cost review, asking them to put it in the secure database afterwards.", grade: "bad",
          react: { who: "Vega", say: "Fine, as long as it's quick." },
          why: "Every extra copy is an extra risk. The file is now unsecured in two places, and the original is still in your messages." },
        { text: "Save the file in the secure database, delete the message and kindly point Captain Vega to the secure channel.", grade: "good",
          react: { who: "Vega", say: "The secure channel, noted. I'll use that from now on." },
          why: "The file is now in one secure place and the unsecured copy is gone. Vega knows how to do it next time." },
        { text: "Save the file in the secure database and kindly point Captain Vega to the secure channel for next time.", grade: "half",
          react: { who: "Vega", say: "Understood, next time differently." },
          why: "Saving it and pointing Vega to the secure channel is right. But you do not delete the message, so the unsecured copy is still in your messages." }
      ],
      crystal: { name: "Received securely", text: "You receive personal data via the secure route. A loose attachment you save securely and then delete from your messages." },
      clue: "Look at the channel. A known sender via a different channel than usual is a warning."
    },
    {
      type: "mail",
      title: "The draft email",
      intro: "Bram has drafted an email to Captain Vega with the outcome of the cost review, including an attachment. He asks you to look it over before he presses send.",
      speaker: "Bram",
      line: "Could you have a quick look at my email and the attachment? It goes via the ordinary station mail, that's the fastest.",
      body: "Dear Captain Vega,\n\nAs promised, the outcome of the cost review. We looked at the data of {cnt} and see a possible saving of {sav}. For comparison: {gem}, which is decent for a colony of this size. The details are in the attachment.\n\nThe biggest gain is with Joran Kel ({id}) from the airlock engineering crew. He {verz}, because he {diag}. Because he {reg2} and {vangnet}, Nova Terra can get part of his wage costs back. Between us: {roddel}.\n\nI'll call you {date} to explain everything. After that I'll send the final report.\n\nRegards,\nBram, Data Watch\n{mail}",
      attach: {
        name: "costreview_NovaTerra.holo",
        rows: [
          ["Colony", "{reg}"],
          ["Colony premium class", "{premie}"],
          ["Crew member with the biggest saving", "Joran Kel"],
          ["ID number", "{id2}"],
          ["Reason for half shifts", "{diag2}"],
          ["Pay per month", "{sol}"],
          ["Bank account for pay", "{iban}"],
          ["Deductions", "{beslag}"]
        ]
      },
      items: {
        cnt:    { text: "312 crew members", name: "Number of crew members", s1: "A total cannot be traced to one person.", r1: false, r2: false, why1: "A total number cannot be traced to one person." },
        sav:    { text: "18,000 credits a year", name: "Saving", s1: "An amount about the colony, not about a person.", r1: false, r2: false, why1: "An amount for the whole colony is data about an organisation." },
        gem:    { text: "the colony's average sickness absence is 4.1 percent", name: "Average sickness absence", s1: "An average over 312 crew members does not point to anyone.", r1: false, r2: false, why1: "Sounds like health, but it is an average over 312 crew members and so cannot be traced to one person." },
        verz:   { text: "has been working half shifts since 3 March, in consultation with the ship's doctor", name: "Half shifts", s1: "Reveals absence, so not via an ordinary email.", r1: true, r2: false, why1: "Half shifts in consultation with the ship's doctor reveal that Joran has been sick and is building back up. That is absence information and does not go via an ordinary email." },
        reg2:   { text: "is also on the register for adapted work", name: "Register for adapted work", s1: "Says something about capacity to work. Not via an ordinary email.", r1: true, r2: false, why1: "Such a registration says something about someone's capacity to work and does not go via an ordinary email." },
        vangnet:{ text: "falls under the safety-net scheme", name: "Safety-net scheme", s1: "Says something about health indirectly. Not via an ordinary email.", r1: true, r2: false, why1: "The safety-net scheme indirectly says something about someone's health or capacity to work. Not via an ordinary email." },
        id:     { text: "ID number 7731 0094 2", name: "ID number", s1: "Extra protected, so never via an ordinary email.", r1: true, r2: false, why1: "An ID number is extra protected and never goes via an ordinary email." },
        diag:   { text: "is recovering from a slipped disc", name: "Diagnosis", s1: "Medical data, never via an ordinary email.", s2: "Medical, so only for the ship's doctor. Even via Vault Mail.", r1: true, r2: true, why1: "A diagnosis is medical data and never goes via an ordinary email.",
                  why2: "A secure channel makes the channel secure, not the content appropriate. Medical details are only for the ship's doctor, even via Vault Mail." },
        roddel: { text: "colleagues say he is having a hard time at home because of his divorce", name: "Remark about his divorce", s1: "His private life does not belong in an ordinary email.", s2: "Rumours about someone's private life belong in no email at all.", r1: true, r2: true, why1: "Information about someone's private life does not belong in an ordinary email.",
                  why2: "Rumours about someone's private life belong in no email at all, not even via Vault Mail. Vega does not need this." },
        date:   { text: "on Thursday at 10.00", name: "Appointment", s1: "An appointment is not sensitive data.", r1: false, r2: false, why1: "An appointment is not sensitive data." },
        mail:   { text: "bram@orion.space", name: "Bram's email address", s1: "A colleague's work address is fine.", r1: false, r2: false, why1: "A colleague's work address can simply go in an email." },
        reg:    { text: "Nova Terra, registration number NT 0042", name: "Colony and registration number", s1: "Data about an organisation is fine.", r1: false, r2: false, why1: "Data about an organisation. That can go in an ordinary email." },
        premie: { text: "class 3", name: "Premium class", s1: "Belongs to the colony, not to a person.", r1: false, r2: false, why1: "A premium class belongs to the colony as an organisation, not to a person." },
        id2:    { text: "7731 0094 2", name: "ID number in the attachment", s1: "Never via an ordinary email, not even in an attachment.", r1: true, r2: false, why1: "Even in an attachment, an ID number never goes via an ordinary email." },
        diag2:  { text: "back problems after a slipped disc, according to the ship's doctor", name: "Diagnosis in the attachment", s1: "Medical data, even in an attachment.", s2: "Medical, so only for the ship's doctor. Even via Vault Mail.", r1: true, r2: true, why1: "A diagnosis is still medical data, even in an attachment. Never via an ordinary email.",
                  why2: "Even via Vault Mail a diagnosis does not belong with Vega. Medical details are only for the ship's doctor." },
        sol:    { text: "4,200 credits", name: "Pay", s1: "The pay of one crew member is sensitive.", r1: true, r2: false, why1: "The pay of one crew member is sensitive financial data and does not go via an ordinary email." },
        iban:   { text: "OR77 STB 0041 2290 18", name: "Bank account number", s1: "A personal bank account number is sensitive.", s2: "Vega does not need the bank account number.", r1: true, r2: true, why1: "A personal bank account number is sensitive financial data and does not go via an ordinary email.",
                  why2: "A secure channel makes the channel secure, but it does not make every piece of data necessary. For the cost review Vega does not need Joran's bank account number." },
        beslag: { text: "wage garnishment, 650 credits a month", name: "Wage garnishment", s1: "Says something about his financial situation.", s2: "The garnishment is not needed for the cost review.", r1: true, r2: true, why1: "Wage garnishment says something about someone's financial situation. Sensitive, so not via an ordinary email.",
                  why2: "The garnishment is not needed for the cost review. Only share what the recipient really needs." }
      },
      why2ok: "Sending via Vault Mail or registered post is allowed here, because Captain Vega needs it for the cost review.",
      /* One-line reasons for a wrong click in step 2 */
      s2ok: "Vega needs this. Via Vault Mail it's allowed.",
      s2free: "Was already allowed via ordinary email, so here too.",
      react: {
        good: { who: "Bram", say: "OK, then it goes via Vault Mail. And I'll take out the diagnosis, the bank account number, the garnishment and that remark about his divorce." },
        half: { who: "Bram", say: "Almost right, then. I'll go through the email and the attachment once more before it goes out." },
        bad:  { who: "Bram", say: "Ouch. Good thing it hadn't been sent yet." }
      },
      goodText: "The ID number, the diagnosis, absence, the safety-net scheme, the register, the pay, the bank account number, the garnishment and private matters do not go via the ordinary station mail. Via Vault Mail what Vega needs is allowed, but you still leave out the diagnosis, the bank account number, the garnishment and private matters.",
      goodWhy: "An ordinary email is like a postcard. A secure channel solves that, but you still only share what the recipient really needs, and medical details stay with the ship's doctor. Always check the attachment too.",
      crystal: { name: "Send securely", text: "You never send sensitive data via an ordinary email, not even in an attachment. Via Vault Mail or registered post it is allowed, but only what the recipient really needs." },
      clue: "You do not open an attachment you did not expect. First check who the sender is."
    },
    {
      title: "Just ask for everything",
      intro: "A new colony wants a fuel scan to save costs.",
      speaker: "Bram",
      line: "Just ask for all crew data, then we have everything.",
      options: [
        { text: "Ask for all crew data and record agreements about the processing, then we won't have to ask anything later.", grade: "bad",
          react: { who: "Bram", say: "See, now we have everything. Handy, right?" },
          why: "Recording agreements is good, but you collect more than needed. Everything you do not need, you still have to protect, and it is an extra risk." },
        { text: "Ask only for the data needed for the scan, and record agreements about the processing.", grade: "good",
          react: { who: "Bram", say: "Hm. Saves me work too, actually." },
          why: "You only ask for what the scan needs and record what happens with it. That way you only use data for the purpose you received it for." },
        { text: "Ask only for the data needed for the scan, and put it in the secure database straight away.", grade: "half",
          react: { who: "Bram", say: "Less work, and it's stored securely. But what are we actually allowed to do with it later?" },
          why: "Asking only for what is needed is right. But you do not record agreements about the processing, so nobody knows what the data may be used for." }
      ],
      crystal: { name: "Purpose limitation", text: "Only ask for what is needed for the purpose, and only use it for that." },
      clue: "A request you did not expect, such as a reset or a parcel, is a sign to be careful."
    },
    {
      title: "The alien scanner",
      intro: "A large crew file is ready for analysis.",
      speaker: "Bram",
      line: "A passing trading ship offers a free smart scanner that analyses data files in seconds. Just throw the crew file in.",
      options: [
        { text: "Upload the file to the trading ship's scanner, but first ask where the data is stored and for how long.", grade: "bad",
          react: { who: "Bram", say: "They say it's safe. Done in three seconds." },
          why: "The system is not approved. A reassuring answer from the trader does not change that, and you still don't know where the data ends up." },
        { text: "Only use approved systems, with organisation data or data that has been anonymised or pseudonymised according to the rules.", grade: "good",
          react: { who: "ARIA", say: "Thank you. I'm happy to help, as long as no personal data ends up in me that doesn't belong there." },
          why: "You only use approved systems and only data that is allowed in them." },
        { text: "Put the file into ARIA, because ARIA is approved, and first remove the names of all crew members from the file.", grade: "half",
          react: { who: "ARIA", say: "I'm approved. But without names I can still see who it's about." },
          why: "ARIA is approved, so the system is right. But only removing names does not make a file anonymous. Only data that has been anonymised or pseudonymised according to the rules may go in." }
      ],
      crystal: { name: "Approved AI", text: "Only approved systems, and no personal data in them except what the rules allow. Only removing names does not make a file anonymous." },
      clue: "Look carefully at the sender's address. An address that looks like the station's is not necessarily from the station."
    },
    {
      title: "The advertising message",
      intro: "The Trade Guild wants to send an advertising message to everyone who ever applied for Nova Terra.",
      speaker: "Gilde",
      line: "They applied, didn't they? Then they'll surely find our offer interesting.",
      options: [
        { text: "Only message people who gave consent at their application for news about Nova Terra.", grade: "half",
          react: { who: "Gilde", say: "Consent is consent, right?" },
          why: "You are right to look at consent. But it has to be about this advertising from the Trade Guild. Consent for news about Nova Terra does not count for that." },
        { text: "Only message people who gave separate consent to receive advertising from the Trade Guild.", grade: "good",
          react: { who: "Gilde", say: "A smaller list than hoped, but fine." },
          why: "Data from an application is for the selection. Advertising needs separate consent." },
        { text: "Only message people whose application was a long time ago, because that data isn't used any more anyway.", grade: "bad",
          react: { who: "Gilde", say: "Those old applications are just gathering dust anyway." },
          why: "An application is not consent for advertising. And that old data often should not even be there any more. Think of the retention period from the passenger module." }
      ],
      crystal: null,
      clue: "Secrecy, money or urgency? Stop and check via another route."
    }
  ];

  var MESSAGES = [
    { id: "m1", real: false,
      from: "Station engineering", addr: "techniek@orion-support.net", channel: "External message channel",
      subject: "Action required: reset your access code",
      body: "Due to maintenance, your access code expires today. Reset it within one hour via the link below, or you will lose access to all systems.",
      link: "orion-support.net/reset",
      signal: "Unusual address and an unexpected request. Orion's systems run on orion.space.",
      hint: "Compare the sender's address with the addresses you know from the station." },
    { id: "m2", real: false,
      from: "Captain Vega", addr: "private channel NT 7731", channel: "Unknown channel",
      subject: "Urgent",
      body: "I'm in a meeting and can't call. Send me my crew's payslips right now. This really can't wait.",
      signal: "A different channel than usual, with pressure and urgency. Check via her usual channel.",
      hint: "Vega has a usual channel. Is this that channel?" },
    { id: "m3", real: true,
      from: "Captain Vega", addr: "vega@novaterra.space", channel: "Usual channel Nova Terra, secure",
      subject: "Cost review",
      body: "Thanks for the quick cost review. From now on I'll use the secure channel for files like this.",
      signal: "Known sender via the usual channel, and she is not asking for anything.",
      hint: "Look at the channel and whether anything is asked of you." },
    { id: "m4", real: false,
      from: "Zenith Handel", addr: "facturen@zenith-handel.kx", channel: "External message channel",
      subject: "Invoice 2247 883",
      body: "Please find attached the invoice for the parts supplied. Open the data package to confirm payment.",
      attach: "invoice_2247_883.datapackage",
      signal: "Unknown sender with a risky attachment. You did not order anything from Zenith Handel.",
      hint: "Do you know this trader? And are you expecting an invoice?" },
    { id: "m5", real: true,
      from: "ARIA", addr: "aria@orion.space", channel: "Station system",
      subject: "Duty roster for tomorrow",
      body: "Here is your duty roster for tomorrow. You start at the cargo dock on the early shift.",
      signal: "Expected message from a known sender, without a sensitive request.",
      hint: "Do you get this message every day?" },
    { id: "m6", real: false,
      from: "Central storage", addr: "opslag@0rion-cloud.io", channel: "External message channel",
      subject: "Your memory is full",
      body: "Your personal storage is full. Log in here with your access code to keep receiving messages.",
      link: "0rion-cloud.io/login",
      signal: "Classic bait. Look at the address too: a zero instead of an o.",
      hint: "Read the address letter by letter." },
    { id: "m7", real: true,
      from: "Lieutenant Mira", addr: "mira@orion.space", channel: "Crew channel",
      subject: "Got time tomorrow?",
      body: "Do you have half an hour tomorrow to go through the new shuttle applications together?",
      signal: "Just a normal request from a colleague via the crew channel.",
      hint: "Is anything sensitive being asked?" },
    { id: "m8", real: false,
      from: "Admiralty", addr: "admiraliteit@orion-hq.xyz", channel: "External message channel",
      subject: "Confidential assignment",
      body: "Buy ten fuel vouchers of 100 credits today and send the codes to this channel. Don't tell anyone, it's a surprise for the crew.",
      signal: "Secrecy plus money. Stop and check via another route.",
      hint: "Why would someone want you to keep it secret?" },
    { id: "m9", real: true,
      from: "Crew administration", addr: "crewadministratie@orion.space", channel: "Station system",
      subject: "Invitation to the harvest festival",
      body: "You are warmly invited to the harvest festival in the hydroponics module, this Friday after the late shift.",
      signal: "Expected message, no sensitive request.",
      hint: "Does this message ask for data or an action?" },
    { id: "m10", real: false,
      from: "Cargo service", addr: "bezorging@vracht-dienst.kx", channel: "External message channel",
      subject: "Your parcel could not be delivered",
      body: "Your parcel could not be delivered. Confirm your details via the link to schedule a new delivery.",
      link: "vracht-dienst.kx/bezorging",
      signal: "You are not expecting a parcel. An unexpected request to confirm your details is bait.",
      hint: "Did you order anything?" }
  ];

  var RULES = [
    "Only receive and share personal data via the secure route, never as a loose attachment.",
    "Only use data for the purpose you received it for, and only in approved systems.",
    "Unusual sender, urgency or secrecy? Stop and check via another route."
  ];

  var POINTS = { good: 10, half: 5, bad: 0 };
  var SHIELD_COST = { good: 0, half: 5, bad: 10 };
  var CLUE_COST = 10;      // one price: a crystal earned in this level is one clue without cost, after that 10 percent shield
  var RECOVER_COST = 5;    // getting a missed part of the lock code back
  var CRYSTALS_MAX = SITUATIONS.filter(function (s) { return !!s.crystal; }).length;
  var LOCK_SECONDS = 300;
  var PASS = 0.7;
  var MAX_SCORE = SITUATIONS.length * 10 + MESSAGES.length * 10;

  var STEPS = ["Briefing", "Shift", "Airlock", "Debriefing", "Back on Earth"];

  /* ---------- State ---------- */
  var S;
  function reset() {
    S = {
      screen: "start", step: -1, sit: 0, shield: 100, score: 0, asked: 0,
      crystals: [], clues: [], sitResults: [], chosen: null, optOrder: [],
      msgs: [], msgIdx: 0, msgResults: [], answered: false, clueShown: false,
      code: [], recovered: {}, clickedAttack: false, timeLeft: LOCK_SECONDS, paused: false, timer: null,
      timedOut: false, earthStep: 1
    };
  }

  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  var stage = document.getElementById("stage");
  var announcer = document.getElementById("announce");
  function say(t) { announcer.textContent = ""; setTimeout(function () { announcer.textContent = t; }, 30); }

  function updateHud() {
    var sh = Math.max(0, S.shield);
    document.getElementById("hud-shield").textContent = sh + "%";
    var bar = document.getElementById("hud-shield-bar");
    bar.setAttribute("aria-valuenow", sh);
    var fill = document.getElementById("hud-shield-fill");
    fill.style.width = sh + "%";
    fill.className = "vcsw-progress-fill " + (sh >= 70 ? "success" : sh >= 40 ? "warning" : "error");
    document.getElementById("hud-score").textContent = S.score + " of " + MAX_SCORE;
    document.getElementById("hud-crystals").textContent = S.crystals.length + " of " + CRYSTALS_MAX;
    var steps = document.getElementById("steps");
    steps.innerHTML = STEPS.map(function (s, i) {
      var done = i < S.step, cur = i === S.step;
      return '<li class="' + (done ? "done" : "") + '"' + (cur ? ' aria-current="step"' : "") + ">" +
        (done ? icon("check", "sm") + '<span class="vcsw-sr-only">Completed: </span>' : "") + esc(s) + "</li>";
    }).join("");
  }

  function hurt(n) { S.shield = Math.max(0, S.shield - n); }

  /* Hook for the shell: always reflects the current state */
  window.orionStatus = function () {
    var done = S.screen === "debrief" || S.screen === "earth";
    return {
      score: S.score,
      max: MAX_SCORE,
      shield: Math.max(0, S.shield),
      crystals: S.crystals.length,
      crystalsMax: CRYSTALS_MAX,
      steps: STEPS.slice(),
      step: Math.max(0, S.step),
      done: done,
      passed: done ? S.score / MAX_SCORE >= PASS : null,
      pct: done ? Math.round((S.score / MAX_SCORE) * 100) : null
    };
  };

  function plural(n, one, many) { return n + " " + (n === 1 ? one : many); }
  function chips(list) { return '<div class="chips">' + list.map(function (c) { return '<span class="chip">' + c + "</span>"; }).join("") + "</div>"; }
  function ilist(rows) {
    return '<ul class="ilist">' + rows.map(function (r) {
      return '<li><span class="ic' + (r[2] ? " " + r[2] : "") + '">' + icon(r[0]) + "</span><span>" + r[1] + "</span></li>";
    }).join("") + "</ul>";
  }

  function show(html, focusSel) {
    stage.innerHTML = html;
    updateHud();
    var h = stage.querySelector(focusSel || "h2");
    if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: false }); }
    if (stage.getBoundingClientRect().top < 0) stage.scrollIntoView();
  }

  function speech(whoKey, text, extra) {
    var p = PEOPLE[whoKey];
    return '<div class="speech' + (extra ? " " + extra : "") + '"><span class="who ' + (p.cls || "") + '" aria-hidden="true">' + p.initials + '</span>' +
      '<div class="bubble"><p class="name">' + esc(p.name) + '</p><p>' + esc(text) + "</p></div></div>";
  }

  /* Feedback pieces shared by the mail and the other situations: title with the chips beside it, one calm verdict line,
     and the rewards as a short list. The verdict text carries vcsw-alert-text, so the bridge finds the explanation for Nalezen. */
  function fbHead(title, list) {
    return '<div class="fb-head"><h2>' + esc(title) + "</h2>" + chips(list) + "</div>";
  }
  function verdictLine(cls, ic, word, pts, text) {
    return '<div class="verdict-line ' + cls + '"><p class="verdict-title"><span class="verdict-word">' + icon(ic) + esc(word) + "</span>" +
      '<span class="verdict-pts">' + esc(pts) + "</span></p>" + '<p class="verdict-text vcsw-alert-text">' + esc(text) + "</p></div>";
  }
  function afterList(lines) {
    return '<ul class="fb-after">' + lines.map(function (l) { return "<li>" + icon(l[0], "sm") + "<span>" + l[1] + "</span></li>"; }).join("") + "</ul>";
  }
  /* In the game panel (about 717 px high at 1440x900) the mail review gets a fixed budget, so the button stays in view.
     The budget comes from a constant and the content above the review, never from the height of the frame: the shell sizes
     the frame from the content, so a link between the two would make the panel creep. Only a part that still overflows scrolls. */
  var PANEL_H = 717;
  function fitReview() {
    var rv = stage.querySelector(".fit-review");
    if (!rv) return;
    var parts = rv.querySelectorAll(".review-scroll");
    function overflow() { var o = 0; parts.forEach(function (el) { o += Math.max(0, el.scrollHeight - el.clientHeight); }); return o; }
    if (document.documentElement.classList.contains("in-orion")) {
      var top = rv.getBoundingClientRect().top + window.pageYOffset;
      rv.style.setProperty("--rv-h", Math.max(320, PANEL_H - top - 14) + "px");
      /* Side by side: give the mail more width while the notes still have room, and keep the split with the least overflow */
      if (getComputedStyle(rv).gridTemplateColumns.split(" ").length > 1) {
        var best = null, pick = rv.classList.contains("mail-pick"), mb = rv.querySelector(".mailbox");
        /* After checking, the mail fragment itself never scrolls: only the list of notes may. So the narrowest mail
           without overflow wins, which leaves the notes the most width. Before checking: the least overflow overall. */
        var fs = pick ? [1.3, 1.15, 1, 1.6, 1.9] : [1, 1.15, 1.3, 1.45, 1.6, 1.75, 1.9];
        fs.forEach(function (f) {
          rv.style.gridTemplateColumns = "minmax(0, " + f + "fr) minmax(0, 1fr)";
          var o = pick ? overflow() : Math.max(0, mb.scrollHeight - mb.clientHeight);
          if (!best || o < best.o - 2) best = { f: f, o: o };
        });
        rv.style.gridTemplateColumns = "minmax(0, " + best.f + "fr) minmax(0, 1fr)";
      }
    }
    parts.forEach(function (el) {
      var over = el.scrollHeight > el.clientHeight + 2;
      el.classList.toggle("is-over", over);
      var atEnd = function () { el.classList.toggle("at-end", el.scrollTop + el.clientHeight >= el.scrollHeight - 4); };
      if (!el.dataset.watch) { el.dataset.watch = "1"; el.addEventListener("scroll", atEnd, { passive: true }); }
      atEnd();
      if (over) { el.setAttribute("tabindex", "0"); el.setAttribute("role", "region"); }
      else { el.removeAttribute("tabindex"); el.removeAttribute("role"); }
    });
  }

  function alertBox(kind, title, text) {
    var ic = kind === "success" ? "check" : kind === "error" ? "x" : kind === "warning" ? "warn" : "info";
    return '<div class="vcsw-alert ' + (kind === "info" ? "" : kind) + '" role="status">' + icon(ic) +
      '<div><p class="vcsw-alert-title">' + esc(title) + '</p><p class="vcsw-alert-text">' + esc(text) + "</p></div></div>";
  }

  function btn(label, action, kind, ic, extra) {
    return '<button type="button" class="vcsw-button' + (kind ? " " + kind : "") + '" data-action="' + action + '"' + (extra || "") + ">" +
      (ic === "left" ? icon("arrowL") : "") + esc(label) + (ic && ic !== "left" ? icon(ic) : "") + "</button>";
  }

  /* ---------- Screens ---------- */
  function renderStart() {
    S.screen = "start"; S.step = -1;
    show(
      "<h1>The cargo dock</h1>" +
      '<p class="lead">You learn to receive and share data securely, to use it only for what it is meant for and to recognise fake messages.</p>' +
      alertBox("info", "Everything in this game is fictitious", "All names, planets, addresses and data are made up. Never use real examples from files.") +
      '<h3>How it works</h3><ul>' +
      "<li>You go through five situations in your shift. Usually you choose from three options, and once you check an email.</li>" +
      "<li>Good choices keep your shields strong and earn data crystals. In the airlock, each crystal is one hint from ARIA at no cost.</li>" +
      "<li>In the airlock you assess ten incoming messages. You have five minutes.</li>" +
      "<li>You pass the level with at least 70 percent of the points. Then you become Captain of the Data Watch.</li>" +
      "</ul>" +
      '<div class="actions">' + btn("Start level 4", "briefing", "", "arrowR") + "</div>"
    );
  }

  function renderBriefing() {
    S.screen = "briefing"; S.step = 0;
    /* The hidden marker tells the bridge that a new run starts here, so it forgets earlier answers. It is never shown. */
    show(
      '<p class="overline" hidden>Briefing</p><h2>Mission: the cargo dock</h2>' +
      speech("ARIA", BRIEFING) +
      '<div class="actions">' + btn("Start your shift", "sit", "", "arrowR") + "</div>"
    );
  }

  function startSit() { S.screen = "sit"; S.chosen = null; S.mail = { round: 1, sel: {}, checked: false, e1: 0, e2: 0, grade: null }; renderSit(); }

  function mailErrors(s, round) {
    var e = 0;
    Object.keys(s.items).forEach(function (k) { var bad = round === 1 ? s.items[k].r1 : s.items[k].r2; if (!!S.mail.sel[k] !== bad) e++; });
    return e;
  }

  function renderMail() {
    var s = SITUATIONS[S.sit], M = S.mail, r = M.round;
    var badKey = r === 1 ? "r1" : "r2";
    var nSel = Object.keys(M.sel).filter(function (k) { return M.sel[k]; }).length;

    /* What went wrong per step: "miss" (should have been clicked) or "extra" (clicked, but it may go this way).
       In step 2 the mistakes of step 1 count for the verdict too, so they are marked and explained as well. */
    function err(k, round) {
      var sel = round === r ? M.sel : (M.sel1 || {}), bad = s.items[k]["r" + round];
      return !!sel[k] === bad ? null : bad ? "miss" : "extra";
    }
    function errNow(k) { return err(k, r); }
    function errOne(k) { return r === 2 ? err(k, 1) : null; }
    function state(k) { return errNow(k) || errOne(k) || "ok"; }
    /* After checking: every item that is discussed gets a number, in reading order (mail first, then the attachment).
       Discussed means: it may not go this way, or the player judged it wrongly in this step or in step 1. */
    var marks = {}, order = [];
    if (M.checked) {
      var seq = [];
      s.body.replace(/\{(\w+)\}/g, function (_, k) { seq.push(k); return _; });
      if (s.attach) s.attach.rows.forEach(function (row) { row[1].replace(/\{(\w+)\}/g, function (_, k) { seq.push(k); return _; }); });
      seq.forEach(function (k) {
        if (marks[k] || !(s.items[k][badKey] || errNow(k) || errOne(k))) return;
        order.push(k); marks[k] = order.length;
      });
    }
    function judged(k) { return state(k) === "ok"; }
    function hasMark(str) { var f = false; str.replace(/\{(\w+)\}/g, function (_, k) { if (marks[k]) f = true; return _; }); return f; }
    function gap(inline, label) {
      label = label || "Text without highlights, left out";
      var inner = '<span aria-hidden="true">…</span><span class="vcsw-sr-only">' + label + "</span>";
      return inline ? '<span class="mail-cut" title="' + label + '">' + inner + "</span>" : '<p class="mail-gap" title="' + label + '">' + inner + "</p>";
    }

    function tokens(str) {
      return esc(str).replace(/\n/g, "<br>").replace(/\{(\w+)\}/g, function (_, k) {
        var it = s.items[k], on = !!M.sel[k];
        if (M.checked) {
          /* Feedback: plain text, or a tinted mark that follows the text, with its number in front */
          if (!marks[k]) return esc(it.text);
          var i = it.text.indexOf(" "), first = i < 0 ? it.text : it.text.slice(0, i), rest = i < 0 ? "" : it.text.slice(i);
          var st = state(k), word = st === "miss" ? "missed" : st === "extra" ? "wrongly selected" : "goed";
          return '<mark class="mk is-' + st + '"><span class="mk-lead"><span class="mk-n" aria-hidden="true">' + marks[k] + "</span>" + esc(first) + "</span>" + esc(rest) +
            '<span class="vcsw-sr-only"> (' + word + ", explanation " + marks[k] + ")</span></mark>";
        }
        return '<span role="button" tabindex="0" class="token" data-tok="' + k + '" aria-pressed="' + on + '">' + esc(it.text) + "</span>";
      });
    }
    /* After checking, the mail is cut down to the sentences and attachment rows with a mark, so the review fits the panel.
       Every piece that is left out shows as one ellipsis, inline where it was left out, so it costs no line of its own. */
    var body = "";
    if (!M.checked) {
      body = s.body.split("\n\n").map(function (para) { return "<p>" + tokens(para) + "</p>"; }).join("");
    } else {
      var cur = null, line = [], pend = false;
      var flush = function () { if (line.length) body += "<p>" + line.join(" ") + "</p>"; line = []; };
      s.body.split("\n\n").forEach(function (para, pi) {
        para.split(/(?<=\.)\s+(?=[A-Z])/).forEach(function (sen) {
          if (!hasMark(sen)) { pend = true; return; }
          if (cur !== pi) { flush(); cur = pi; }
          if (pend) line.push(gap(true));
          pend = false; line.push(tokens(sen));
        });
      });
      if (pend) line.push(gap(true));
      flush();
    }
    /* Before checking, the attachment gets its own column beside the mail, so the selection fits the panel. After checking it stays under the mail. */
    var attachHtml = "";
    if (s.attach) {
      var rows = M.checked ? s.attach.rows.filter(function (row) { return hasMark(row[1]); }) : s.attach.rows;
      var hid = s.attach.rows.length - rows.length;
      attachHtml = '<div class="mail-attach"><p class="attach-name">' + icon("file", "sm") + "Attachment: " + esc(s.attach.name) +
        (hid ? " " + gap(true, hid === 1 ? "One row without highlights, left out" : hid + " rows without highlights, left out") : "") + "</p>" +
        (rows.length ? '<div class="vcsw-table-wrap"><table class="vcsw-table"><tbody>' +
          rows.map(function (row) { return "<tr><th scope=\"row\">" + esc(row[0]) + "</th><td>" + tokens(row[1]) + "</td></tr>"; }).join("") +
          "</tbody></table></div>" : "") + "</div>";
      if (M.checked) body += attachHtml;
    }

    var via = r === 1
      ? '<span class="via open">' + icon("mail", "sm") + "Station mail, ordinary channel</span>"
      : '<span class="via safe">' + icon("lock", "sm") + "Vault Mail, secure channel</span>";
    var task = r === 1
      ? "<p><strong>Step 1 of 2.</strong> The email goes via the ordinary station mail. In the email and the attachment, click all data that may not be sent this way. Click again to undo a choice.</p>"
      : "<p><strong>Step 2 of 2.</strong> Bram now sends the email via Vault Mail, Orion's secure channel. Registered post is also possible. Click what does not belong in it, even via this channel.</p>";
    var mailbox = M.checked
      /* The channel is in the chip above, so the fragment starts with the mail itself */
      ? '<div class="mailbox review-scroll" aria-label="The email to Captain Vega via ' + (r === 1 ? "the ordinary station mail" : "Vault Mail") + ', shortened to the highlights">' +
        '<div class="mail-body">' + body + "</div></div>"
      : '<div class="mailbox review-scroll" aria-label="De mail"><div class="msg-head">' +
        '<div class="row"><span class="k">To</span><span class="v">Captain Vega &lt;vega@novaterra.space&gt;</span></div>' +
        '<div class="row"><span class="k">Subject</span><span class="v">Outcome of cost review Nova Terra</span></div>' +
        '<div class="row"><span class="k">Via</span><span class="v">' + via + "</span></div></div>" +
        '<div class="mail-body">' + body + "</div></div>";

    if (!M.checked) {
      /* In the game panel: title and chips on one row, then the mail on the left over the full height. On the right the intro,
         Bram's line and the task, the attachment and the button. The source order stays intro, mail, attachment, button,
         so reading and tabbing follow the task. Same budget as the review after checking; only a part that still overflows scrolls. */
      show(
        fbHead(s.title, ["Situation " + (S.sit + 1) + " of " + SITUATIONS.length]) +
        '<div class="mail-review mail-pick fit-review"><div class="mail-brief"><p class="sit-intro">' + esc(s.intro) + "</p>" +
        (r === 1 ? speech(s.speaker, s.line, "slim") : "") + task + "</div>" + mailbox +
        '<div class="mail-att review-scroll" aria-label="The attachment">' + attachHtml + "</div>" +
        '<div class="mail-foot"><p class="sel-count" aria-live="polite">' + nSel + " details selected</p>" + '<div class="actions">' + btn("Check", "mailcheck", "", "check") + "</div></div></div>",
        "h2"
      );
      fitReview();
      return;
    }

    /* Step 1 gets an interim verdict without points; step 2 gets the verdict for both steps together (the same grade as the score) */
    var e = r === 1 ? M.e1 : M.e1 + M.e2, nAll = Object.keys(s.items).length, g = M.grade;
    var where = e === 0 ? "" : " They are highlighted in red or amber.";
    var verdict = r === 1
      ? verdictLine("mid in-mail", "info", "Interim verdict", "No points yet, they follow after step 2",
          (e === 0 ? "You assessed all " + nAll + " pieces of data correctly." : "You assessed " + e + " of the " + nAll + " pieces of data incorrectly.") + where +
          " Sensitive data does not belong in an ordinary email, not even in an attachment.")
      : verdictLine(g + " in-mail", g === "good" ? "check" : g === "half" ? "half" : "x", g === "good" ? "Right" : g === "half" ? "Partly right" : "Not right",
          g === "good" ? "+10 points" : g === "half" ? "+5 points, shield −5%" : "0 points, shield −10%",
          (e === 0 ? "In both steps you assessed all data correctly."
            : "You assessed " + plural(e, "detail", "details") + " incorrect, " +
              (M.e1 && M.e2 ? M.e1 + " in step 1 and " + M.e2 + " in step 2." : M.e1 ? "all in step 1." : "all in step 2.")) + where +
          " Even via Vault Mail you only share what the recipient really needs, and medical details stay with the ship's doctor.");

    /* Notes: what went wrong is open at once, with the item and a one-line reason. What went well folds away behind one line. */
    function reason(k, round, kind) {
      var it = s.items[k];
      if (round === 1) return it.s1;
      return kind === "miss" ? it.s2 : it.r1 ? s.s2ok : s.s2free;
    }
    function note(k) {
      var it = s.items[k];
      return '<li class="is-ok"><span class="mk-n" aria-hidden="true">' + marks[k] + "</span>" +
        '<div class="note-body"><p class="note-text"><span class="vcsw-sr-only">Explanation ' + marks[k] + ", " + esc(it.text) + ". </span>" +
        '<strong class="note-you">Well spotted.</strong> ' + esc(r === 1 ? it.why1 : it.why2) + "</p></div></li>";
    }
    function wrongNote(round) {
      return function (k) {
        var it = s.items[k], kind = err(k, round);
        return '<li class="is-' + kind + '"><span class="mk-n" aria-hidden="true">' + marks[k] + "</span>" +
          '<div class="note-body"><span class="vcsw-sr-only">Explanation ' + marks[k] + ", " + esc(it.text) + ". </span>" +
          '<p class="note-head"><strong class="note-what">' + esc(it.name) + '</strong><span class="note-kind is-' + kind + '">' +
          (kind === "miss" ? "Missed" : "Clicked wrongly") + "</span></p>" +
          '<p class="note-why">' + esc(reason(k, round, kind)) + "</p></div></li>";
      };
    }
    /* In step 2 the mistakes of step 1 get their own group, because they count for this verdict too */
    var wrongNow = order.filter(errNow), wrongOne = order.filter(errOne), right = order.filter(judged);
    var notes = (wrongNow.length ? (wrongOne.length ? '<p class="notes-sub">In step 2, via Vault Mail</p>' : "") +
        '<ol class="notes notes-wrong">' + wrongNow.map(wrongNote(r)).join("") + "</ol>" : "") +
      (wrongOne.length ? '<p class="notes-sub">From step 1, via the ordinary email</p>' +
        '<ol class="notes notes-wrong">' + wrongOne.map(wrongNote(1)).join("") + "</ol>" : "") +
      (right.length ? '<details class="notes-ok"><summary>' + icon("check", "sm") + "<span>" + right.length + " assessed correctly</span>" +
        '<span class="sum-more"><span class="when-closed">Show explanation</span><span class="when-open">Hide</span></span></summary>' +
        '<ol class="notes">' + right.map(note).join("") + "</ol></details>" : "");

    var after;
    if (r === 1) {
      after = '<div class="actions">' + btn("Send via Vault Mail", "mail2", "", "arrowR") + "</div>";
    } else {
      var lines = g === "good"
        ? [["gem", "<strong>Data crystal: " + esc(s.crystal.name) + ".</strong> " + esc(s.crystal.text)], ["eye", "<strong>Remember for the airlock.</strong> " + esc(s.clue)]]
        : [["info", "<strong>No crystal this time.</strong> Without a crystal, a hint in the airlock costs " + CLUE_COST + " percent shield."]];
      after = speech(s.react[g].who, s.react[g].say, "slim") + afterList(lines) +
        '<div class="actions">' + btn("Next situation", "nextsit", "", "arrowR") + "</div>";
    }

    show(
      fbHead(s.title, ["Situation " + (S.sit + 1) + " of " + SITUATIONS.length, r === 1 ? "Step 1 of 2, ordinary email" : "Step 2 of 2, Vault Mail"]) + verdict +
      '<div class="mail-review fit-review">' + mailbox +
      '<section class="mail-notes" aria-labelledby="notes-h"><div class="notes-top"><h3 id="notes-h">Explanation</h3>' +
      '<p class="notes-key"><span><span class="key-sw is-ok" aria-hidden="true"></span>Right</span>' +
      (order.some(function (k) { return state(k) === "miss"; }) ? '<span><span class="key-sw is-miss" aria-hidden="true"></span>Missed</span>' : "") +
      (order.some(function (k) { return state(k) === "extra"; }) ? '<span><span class="key-sw is-extra" aria-hidden="true"></span>Clicked wrongly</span>' : "") + "</p></div>" +
      '<div class="notes-scroll review-scroll" aria-labelledby="notes-h">' + notes + "</div>" +
      '<div class="notes-foot">' + after + "</div></section></div>",
      ".verdict-title"
    );
    fitReview();
  }

  function checkMail() {
    var s = SITUATIONS[S.sit], M = S.mail;
    M.checked = true;
    if (M.round === 1) { M.e1 = mailErrors(s, 1); }
    else {
      M.e2 = mailErrors(s, 2);
      var e = M.e1 + M.e2;
      M.grade = e === 0 ? "good" : e <= 2 ? "half" : "bad";
      S.score += POINTS[M.grade];
      hurt(SHIELD_COST[M.grade]);
      S.sitResults[S.sit] = M.grade;
      if (M.grade === "good") { S.crystals.push(s.crystal.name); S.clues[S.sit] = true; }
    }
    renderMail();
  }

  function renderSit() {
    S.screen = "sit"; S.step = 1;
    var s = SITUATIONS[S.sit];
    if (s.type === "mail") return renderMail();
    if (S.chosen === null) S.optOrder = shuffle([0, 1, 2]);
    var letters = ["A", "B", "C"];
    var opts = S.optOrder.map(function (oi, k) {
      var o = s.options[oi];
      var cls = "option";
      var verdict = "";
      if (S.chosen !== null) {
        cls += " " + o.grade + (S.chosen === oi ? " chosen" : " dim");
        if (S.chosen === oi) {
          verdict = o.grade === "good" ? '<span class="verdict ok">' + icon("check", "sm") + "Right</span>" :
                    o.grade === "half" ? '<span class="verdict mid">' + icon("half", "sm") + "Partly right</span>" :
                    '<span class="verdict no">' + icon("x", "sm") + "Wrong</span>";
        }
      }
      return '<li><button type="button" class="' + cls + '" data-opt="' + oi + '" aria-pressed="' + (S.chosen === oi) + '"' + (S.chosen !== null ? " disabled" : "") + ">" +
        '<span class="letter" aria-hidden="true">' + letters[k] + "</span><span>" + esc(o.text) + "</span>" + verdict + "</button></li>";
    }).join("");

    var fb = "", done = S.chosen !== null;
    if (done) {
      var o = s.options[S.chosen], good = o.grade === "good";
      var lines = good
        ? (s.crystal ? [["gem", "<strong>Data crystal: " + esc(s.crystal.name) + ".</strong> " + esc(s.crystal.text)]] : []).concat([["eye", "<strong>Remember for the airlock.</strong> " + esc(s.clue)]])
        : s.crystal ? [["info", "<strong>No crystal this time.</strong> Without a crystal, a hint in the airlock costs " + CLUE_COST + " percent shield."]] : [];
      fb = verdictLine(o.grade, good ? "check" : o.grade === "half" ? "half" : "x", good ? "Right" : o.grade === "half" ? "Partly right" : "Wrong",
          good ? "+10 points" : o.grade === "half" ? "+5 points, shield −5%" : "0 points, shield −10%", o.why) +
        '<div class="fb-react">' + speech(o.react.who, o.react.say, "slim") + (lines.length ? afterList(lines) : "") + "</div>";
      var last = S.sit === SITUATIONS.length - 1;
      fb += '<div class="actions">' + btn(last ? "To the airlock" : "Next situation", last ? "prelock" : "nextsit", "", "arrowR") + "</div>";
    }

    show(
      (done ? fbHead(s.title, ["Situation " + (S.sit + 1) + " of " + SITUATIONS.length])
            : chips(["Situation " + (S.sit + 1) + " of " + SITUATIONS.length]) + "<h2>" + esc(s.title) + "</h2>") +
      '<p class="sit-intro">' + esc(s.intro) + "</p>" +
      speech(s.speaker, s.line, done ? "slim" : "") +
      '<p class="vcsw-sr-only">Choose one of the three options.</p>' +
      '<ul class="options' + (done ? " answered" : "") + '">' + opts + "</ul>" + fb,
      done ? ".verdict-title" : "h2"
    );
  }

  function choose(oi) {
    var s = SITUATIONS[S.sit];
    var o = s.options[oi];
    S.chosen = oi;
    S.score += POINTS[o.grade];
    hurt(SHIELD_COST[o.grade]);
    S.sitResults[S.sit] = o.grade;
    if (o.grade === "good") {
      if (s.crystal) S.crystals.push(s.crystal.name);
      S.clues[S.sit] = true;
    }
    renderSit();
  }

  /* Start card of the airlock: the goal in one sentence, how you score, what a mistake costs, one start button */
  function renderPreLock() {
    S.screen = "prelock"; S.step = 2;
    var n = S.crystals.length;
    var tips = SITUATIONS.map(function (s, i) {
      return S.clues[i]
        ? '<li class="got">' + icon("eye", "sm") + "<span>" + esc(s.clue) + "</span></li>"
        : '<li class="missed">' + icon("lock", "sm") + "<span>Missed at “" + esc(s.title) + "”.</span></li>";
    }).join("");
    show(
      '<div class="prelock"><div class="head">' +
      chips(["Airlock", icon("timer") + "5 minutes", icon("gem") + plural(n, "crystal", "crystals") + " from this level"]) +
      "<h2>The message stream</h2>" +
      '<p class="lead">For ten incoming messages, decide whether they are real or an attack from the Black Nebula.</p></div>' +
      '<div class="two">' +
      '<section class="acard"><h3>How you score</h3>' + ilist([
        ["tick", "Each correctly assessed message earns 10 points", "good"],
        ["unlock", "Only the real messages contain a piece of the airlock code", "good"],
        ["swap", "Swipe a message to the left if it is an attack, or to the right if it is real. The buttons and the arrow keys work too"],
        ["timer", "You have five minutes. The clock stops while you read the explanation after a message, and you can pause it"]
      ]) + "</section>" +
      '<section class="acard"><h3>What a mistake costs</h3>' + ilist([
        ["cross", "Taking an attack for real costs 10 percent shield", "bad"],
        ["cross", "Taking a real message for an attack costs 5 percent shield and a piece of the airlock code", "bad"],
        ["gem", "Each crystal from this level is one hint from ARIA at no cost. You have " + (n ? n : "geen"), "gold"],
        ["shield", "After that a hint costs " + CLUE_COST + " percent shield", "bad"]
      ]) + "</section></div>" +
      '<section class="acard tips"><h3>What to look out for</h3><ul class="clues">' + tips + "</ul></section>" +
      '<div class="actions">' + btn("Open the message stream", "lock", "", "arrowR") + "</div></div>"
    );
  }

  function startLock() {
    S.msgs = shuffle(MESSAGES);
    S.msgIdx = 0; S.msgResults = []; S.answered = false; S.clueShown = false; S.asked = 0;
    S.timeLeft = LOCK_SECONDS; S.paused = false; S.timedOut = false; S.code = [];
    // Assign code digits to the real messages in order of appearance
    var n = 0;
    S.msgs.forEach(function (m) { if (m.real) { n++; S.code.push({ id: m.id, part: n, digit: Math.floor(Math.random() * 10), got: false }); } });
    S.screen = "lock";
    renderLock();
    startTimer();
  }

  function startTimer() {
    stopTimer();
    S.timer = setInterval(function () {
      if (S.paused || S.answered || S.screen !== "lock") return;
      S.timeLeft--;
      var el = document.getElementById("timer");
      if (el) { el.querySelector("span").textContent = fmt(S.timeLeft); el.classList.toggle("low", S.timeLeft <= 60); }
      if (S.timeLeft === 60) say("One more minute.");
      if (S.timeLeft <= 0) { stopTimer(); S.timedOut = true; say("Time is up."); renderCode(); }
    }, 1000);
  }
  function stopTimer() { if (S.timer) { clearInterval(S.timer); S.timer = null; } }
  function fmt(s) { s = Math.max(0, s); var m = Math.floor(s / 60), r = s % 60; return m + ":" + (r < 10 ? "0" : "") + r; }

  function codeFor(id) { for (var i = 0; i < S.code.length; i++) if (S.code[i].id === id) return S.code[i]; return null; }

  function renderLock() {
    S.screen = "lock"; S.step = 2;
    var m = S.msgs[S.msgIdx];
    var res = S.msgResults[S.msgIdx];
    var head =
      '<div class="msg-head">' +
      '<div class="row"><span class="k">From</span><span class="v">' + esc(m.from) + " &lt;" + esc(m.addr) + "&gt;</span></div>" +
      '<div class="row"><span class="k">Channel</span><span class="v">' + esc(m.channel) + "</span></div></div>";
    var body = '<p class="msg-subject">' + esc(m.subject) + '</p><p class="msg-body">' + esc(m.body) + "</p>" +
      (m.link ? '<p class="msg-body mt"><span class="msg-link">' + esc(m.link) + "</span></p>" : "") +
      (m.attach ? '<span class="msg-attach">' + icon("file", "sm") + esc(m.attach) + "</span>" : "");

    /* Clues, proposal B: one button. ARIA gives the clue for this message as a speech balloon.
       One price: every crystal earned in this level is one clue without cost, after that a clue costs CLUE_COST percent shield. */
    var nGem = S.crystals.length, used = Math.min(S.asked, nGem), free = S.asked < nGem, gems = "";
    for (var gi = 0; gi < nGem; gi++) gems += '<span class="gem ' + (gi < used ? "used" : "left") + '">' + icon("gem") + "</span>";
    var cost = S.clueShown
      ? '<span class="chip cost">' + icon("tick") + "This is the hint for this message</span>"
      : free ? '<span class="chip cost free">' + icon("gem") + "The next one costs nothing</span>"
             : '<span class="chip cost paid">' + icon("shield") + "The next one costs " + CLUE_COST + " percent shield</span>";
    var ask =
      '<section class="ask" aria-labelledby="ask-h"><div class="ask-card"><div class="ask-text">' +
      '<div class="ask-head"><h3 id="ask-h">Hints from ARIA</h3><span class="gems">' + gems +
      '<span class="gems-txt">' + (nGem ? used + " of " + nGem + " used" : "No crystals") + "</span></span></div>" +
      "<p>" + (nGem
        ? "You earned " + plural(nGem, "crystal", "crystals") + " in this level. Each crystal is one hint at no cost. After that a hint costs " + CLUE_COST + " percent shield."
        : "You earned no crystals in this level. A hint costs " + CLUE_COST + " percent shield.") + "</p></div>" +
      '<div class="ask-act"><button type="button" class="vcsw-button outline" data-action="clue"' + (S.clueShown ? " disabled" : "") + ">Ask ARIA for a hint" + icon("bulb") + "</button>" + cost + "</div></div>" +
      '<div class="ask-list" aria-live="polite">' + (S.clueShown
        ? '<div class="clue" tabindex="-1">' + ARIA_AVATAR + '<div><p class="clue-who"><strong>ARIA</strong> <span>on-board computer</span></p><p class="clue-txt">' + esc(m.hint) + "</p></div></div>"
        : "") + "</div></section>";
    var controls, fb = "";
    if (!S.answered) {
      controls =
        '<div class="swipe-actions">' +
        '<button type="button" class="vcsw-button destructive" data-action="attack">' + icon("arrowL") + "Attack</button>" +
        '<button type="button" class="vcsw-button outline" data-action="real">Real' + icon("arrowR") + "</button></div>" +
        '<p class="swipe-help">Swipe the card, use the buttons or press the left or right arrow key.</p>' + ask;
    } else {
      var correct = res === "ok";
      var c = codeFor(m.id);
      var title = correct ? (m.real ? "Right, this message is real" : "Right, this is an attack from the Black Nebula")
                          : (m.real ? "Wrong, this message was real" : "Wrong, this was an attack from the Black Nebula");
      fb = '<div class="lock-feedback">' + alertBox(correct ? "success" : "error", title + (correct ? ", +10 points" : ""), "Signal: " + m.signal);
      if (m.real && correct && c) fb += '<div class="reward">' + icon("unlock") + "<div><strong>Airlock code part " + c.part + " of " + S.code.length + ": " + c.digit + "</strong><br>Remember this digit and its position.</div></div>";
      if (m.real && !correct && c) fb += '<div class="reward">' + icon("lock") + "<div><strong>Airlock code part " + c.part + " missed</strong><br>You can get it back later, but that costs shield strength.</div></div>";
      if (!m.real && !correct) fb += speech("ARIA", "You opened an attack. I cut the connection, but this is remembered. In level 5 you start with an extra incident.");
      fb += "</div>";
      var last = S.msgIdx === S.msgs.length - 1;
      controls = fb + '<div class="actions" style="justify-content:center">' + btn(last ? "To the code panel" : "Next message", last ? "code" : "nextmsg", "", "arrowR") + "</div>";
    }

    show(
      "<h2>The message stream</h2>" +
      '<div class="lock-top"><span class="timer' + (S.timeLeft <= 60 ? " low" : "") + '" id="timer" role="timer" aria-label="Time remaining">' + icon("timer") + "<span>" + fmt(S.timeLeft) + "</span></span>" +
      '<span class="count">Message ' + (S.msgIdx + 1) + " of " + S.msgs.length + "</span>" +
      btn(S.paused ? "Resume" : "Pause", "pause", "outline sm", "", ' aria-pressed="' + S.paused + '"') + "</div>" +
      (S.paused
        ? alertBox("info", "Paused", "The clock is stopped. Choose Resume to continue.")
        : '<div class="deck"><article class="msg" id="msgcard" aria-label="Incoming message ' + (S.msgIdx + 1) + '">' +
          /* The swipe stamps sit on the top edge of the card, outside the text. After a choice there is nothing to swipe, so no stamps. */
          (S.answered ? "" : '<span class="stamp left" aria-hidden="true">Attack</span><span class="stamp right" aria-hidden="true">Real</span>') +
          head + body + "</article></div>" + controls),
      S.answered ? ".lock-feedback .vcsw-alert-title" : "h2"
    );
    if (!S.answered && !S.paused) bindSwipe();
  }

  function classify(saysReal) {
    if (S.answered || S.paused) return;
    var m = S.msgs[S.msgIdx];
    var ok = saysReal === m.real;
    S.msgResults[S.msgIdx] = ok ? "ok" : "no";
    if (ok) {
      S.score += 10;
      if (m.real) codeFor(m.id).got = true;
    } else {
      if (!m.real) { S.clickedAttack = true; hurt(10); } else { hurt(5); }
    }
    S.answered = true;
    renderLock();
    var t = stage.querySelector(".lock-feedback .vcsw-alert-title");
    if (t) { t.setAttribute("tabindex", "-1"); t.focus(); }
  }

  function bindSwipe() {
    var card = document.getElementById("msgcard");
    if (!card) return;
    var startX = null, dx = 0, id = null;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var stL = card.querySelector(".stamp.left"), stR = card.querySelector(".stamp.right");
    card.addEventListener("pointerdown", function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      startX = e.clientX; dx = 0; id = e.pointerId;
      try { card.setPointerCapture(id); } catch (err) {}
      card.classList.add("dragging"); card.style.transition = "none";
    });
    card.addEventListener("pointermove", function (e) {
      if (startX === null) return;
      dx = e.clientX - startX;
      card.style.transform = "translateX(" + dx + "px) rotate(" + (dx / 30) + "deg)";
      stL.style.opacity = dx < 0 ? Math.min(1, -dx / 100) : 0;
      stR.style.opacity = dx > 0 ? Math.min(1, dx / 100) : 0;
    });
    function end() {
      if (startX === null) return;
      startX = null; card.classList.remove("dragging");
      if (Math.abs(dx) > 100) { classify(dx > 0); return; }
      card.style.transition = reduce ? "none" : "transform 200ms ease";
      card.style.transform = ""; stL.style.opacity = 0; stR.style.opacity = 0;
    }
    card.addEventListener("pointerup", end);
    card.addEventListener("pointercancel", end);
  }

  function askClue() {
    if (S.answered || S.paused || S.clueShown) return;
    if (S.asked >= S.crystals.length) hurt(CLUE_COST);
    S.asked++;
    S.clueShown = true;
    renderLock();
    var r = stage.querySelector(".ask-list .clue");
    if (r) { r.focus({ preventScroll: true }); r.scrollIntoView({ block: "nearest" }); }
  }

  function renderCode(errorMsg) {
    stopTimer();
    S.screen = "code"; S.step = 2;
    var frags = S.code.map(function (c) {
      var have = c.got || S.recovered[c.id];
      return '<div class="frag' + (have ? "" : " missing") + '"><span class="n">Part ' + c.part + '</span><span class="d">' + (have ? c.digit : "?") + "</span>" +
        (have ? "" : '<span class="vcsw-sr-only">missing</span>') + "</div>";
    }).join("");
    var missing = S.code.filter(function (c) { return !(c.got || S.recovered[c.id]); });
    var unanswered = S.msgs.length - S.msgResults.filter(Boolean).length;
    var rec = missing.length
      ? "<h3>Get missing parts back</h3><p>Look at the real message again to get the digit back. That costs " + RECOVER_COST + "% shield strength per part.</p>" +
        '<div class="actions" style="margin-top:8px">' + missing.map(function (c) {
          return btn("Recover part " + c.part + "", "recover", "outline", "", ' data-id="' + c.id + '"');
        }).join("") + "</div>"
      : "";
    show(
      "<h2>The code panel</h2>" +
      (S.timedOut ? alertBox("warning", "Time is up", unanswered + " messages were not assessed and earn no points.") : "") +
      "<p>Enter the " + S.code.length + " digits of the airlock code, in the order of the parts.</p>" +
      '<div class="fragments">' + frags + "</div>" + rec +
      '<form id="codeform" class="mt" novalidate><div class="vcsw-field"><label for="codein">Airlock code</label>' +
      '<div class="code-row"><input class="vcsw-input" id="codein" inputmode="numeric" autocomplete="off" maxlength="' + S.code.length + '" pattern="[0-9]*"' +
      (errorMsg ? ' aria-invalid="true" aria-describedby="codeerr"' : "") + ">" +
      '<button type="submit" class="vcsw-button">' + icon("unlock") + "Open the airlock</button></div>" +
      (errorMsg ? '<p class="vcsw-help error" id="codeerr">' + esc(errorMsg) + "</p>" : "") + "</div></form>",
      errorMsg ? "#codein" : "h2"
    );
  }

  function checkCode(val) {
    var want = S.code.map(function (c) { return c.digit; }).join("");
    if (val.replace(/\s/g, "") === want) { renderDebrief(true); }
    else renderCode("This code is not right. Check the digits and their order.");
  }

  function renderDebrief(opened) {
    S.screen = "debrief"; S.step = 3;
    var pct = Math.round((S.score / MAX_SCORE) * 100);
    var passed = S.score / MAX_SCORE >= PASS;
    if (passed) document.getElementById("hud-rank").textContent = "Captain";
    /* Each situation: the title with the verdict, then the explanation. Half goed: say what the half answer missed, before the full answer. */
    function sitText(s, g) {
      var good = s.type === "mail" ? { text: s.goodText, why: s.goodWhy } : s.options.filter(function (o) { return o.grade === "good"; })[0];
      var half = s.type === "mail" ? null : s.options.filter(function (o) { return o.grade === "half"; })[0];
      var missed = g !== "half" ? "" : s.type === "mail"
        ? "You assessed one or two pieces of data in the email or the attachment incorrectly. "
        : esc(half.why) + " ";
      return missed + (g === "good" ? "" : "Better was: " + esc(good.text) + " ") + esc(good.why);
    }
    function sitHead(s, g) {
      var ic = g === "good" ? icon("check", "ok") : g === "half" ? icon("half", "mid") : icon("x", "no");
      var lbl = g === "good" ? "Right" : g === "half" ? "Partly right" : "Wrong";
      return ic + "<span><strong>" + esc(s.title) + "</strong> (" + lbl + ")</span>";
    }
    var more = '<span class="sum-more"><span class="when-closed">Show explanation</span><span class="when-open">Hide</span></span>';
    /* What did not go well stays open (as far as the panel allows), what went well folds away behind one line, as in the mail review */
    var notGood = [], goodIdx = [];
    SITUATIONS.forEach(function (s, i) { if (S.sitResults[i] === "good") goodIdx.push(i); else notGood.push(i); });
    var sitLines = notGood.map(function (i) {
      var s = SITUATIONS[i], g = S.sitResults[i];
      return '<li><details class="sit-fb" open><summary>' + sitHead(s, g) + more + '</summary><p class="sit-why">' + sitText(s, g) + "</p></details></li>";
    }).join("");
    if (goodIdx.length) {
      var names = goodIdx.map(function (i) { return esc(SITUATIONS[i].title); });
      var list = names.length > 1 ? names.slice(0, -1).join(", ") + " en " + names[names.length - 1] : names[0];
      sitLines += '<li><details class="sit-ok"><summary>' + icon("check", "ok") + "<span><strong>" + plural(goodIdx.length, "situation", "situations") + " right.</strong> " + list + "</span>" + more + "</summary>" +
        '<ul class="sit-ok-list">' + goodIdx.map(function (i) { var s = SITUATIONS[i]; return "<li><strong>" + esc(s.title) + ".</strong> " + sitText(s, "good") + "</li>"; }).join("") + "</ul></details></li>";
    }
    var okMsgs = S.msgResults.filter(function (r) { return r === "ok"; }).length;
    var crystals = S.crystals.length
      ? '<ul class="crystal-list">' + S.crystals.map(function (c) { return '<li><span class="vcsw-badge">' + icon("gem") + esc(c) + "</span></li>"; }).join("") + "</ul>"
      : "<p>You did not earn any data crystals this time.</p>";
    var carry = S.clickedAttack
      ? alertBox("warning", "Knock-on effect to level 5", "You opened an attack from the Black Nebula. In level 5, ARIA reports a suspicious login on your account and you get an extra task.")
      : alertBox("success", "No knock-on effect to level 5", "You did not open a single attack. Your account is clean.");
    var summary = passed
      ? "Strong work. The airlock is open and the Black Nebula stays outside. Here is what went well and why."
      : "The airlock is open, but trust on board is not yet high enough. You play the shift again. Here is why.";
    show(
      '<div class="debrief">' +
      "<h2>" + (passed ? "Level passed. You are now Captain" : "Not passed yet") + "</h2>" +
      speech("ARIA", summary, "slim") +
      chips(["Score " + pct + "%, " + S.score + " of " + MAX_SCORE + " points, 70% needed", icon("shield") + "Shield strength " + S.shield + "%", okMsgs + " of " + MESSAGES.length + " messages assessed correctly"]) +
      "<h3>Your shift</h3><ul class=\"result-list sit-list\">" + sitLines + "</ul>" +
      '<div class="two debrief-two"><div><h3>Data crystals</h3>' + crystals + '<div class="carry">' + carry + "</div></div>" +
      "<div><h3>Three core rules</h3><ol class=\"rules\">" + RULES.map(function (r) { return "<li><span>" + esc(r) + "</span></li>"; }).join("") + "</ol></div></div>" +
      '<div class="actions">' + btn("Back on Earth", "earth", "", "arrowR") + "</div></div>"
    );
    fitDebrief();
  }

  /* The debriefing gets the same fixed budget as the mail review: explanations that do not fit fold, from the last one up,
     so the button stays in view. The budget comes from the constant, never from the height of the frame. */
  function fitDebrief() {
    if (!document.documentElement.classList.contains("in-orion")) return;
    var open = [].slice.call(stage.querySelectorAll(".sit-fb[open]")), act = stage.querySelector(".debrief > .actions");
    function bottom() { return act.getBoundingClientRect().bottom + window.pageYOffset + 14; }
    while (open.length && bottom() > PANEL_H) open.pop().removeAttribute("open");
    fitSitList();
  }
  /* When the player opens an explanation that does not fit even on its own, only the list scrolls, as in the mail review */
  function fitSitList() {
    var list = stage.querySelector(".sit-list"), act = stage.querySelector(".debrief > .actions");
    if (!list || !act || !document.documentElement.classList.contains("in-orion")) return;
    list.style.maxHeight = "";
    var extra = act.getBoundingClientRect().bottom + window.pageYOffset + 14 - PANEL_H, over = false;
    if (extra > 0) { list.style.maxHeight = Math.max(140, list.getBoundingClientRect().height - extra) + "px"; over = list.scrollHeight > list.clientHeight + 2; }
    list.classList.toggle("is-over", over);
    if (over) { list.setAttribute("tabindex", "0"); list.setAttribute("role", "region"); list.setAttribute("aria-label", "Your shift"); }
    else { list.removeAttribute("tabindex"); list.removeAttribute("role"); list.removeAttribute("aria-label"); }
    var atEnd = function () { list.classList.toggle("at-end", list.scrollTop + list.clientHeight >= list.scrollHeight - 4); };
    if (!list.dataset.watch) { list.dataset.watch = "1"; list.addEventListener("scroll", atEnd, { passive: true }); }
    atEnd();
  }

  /* Terug op aarde, in two steps so each fits the panel: first the two lists, then the report route and the result */
  function meter(label, value, fill, cls, note, mark, aria) {
    return '<div class="meter"><p class="m-label">' + label + '</p><p class="m-value">' + value + "</p>" +
      '<div class="m-bar ' + cls + '" role="img" aria-label="' + aria + '"><span class="m-fill" style="width:' + fill + '%"></span>' +
      (mark ? '<span class="m-mark" style="left:' + mark + '%"></span>' : "") + "</div>" +
      '<p class="m-note">' + note + "</p></div>";
  }
  function topic(ic, title, text) {
    return '<li><span class="ic">' + icon(ic) + "</span><span><strong>" + title + "</strong>" + text + "</span></li>";
  }
  function renderEarth() {
    S.screen = "earth"; S.step = 4;
    var pct = Math.round((S.score / MAX_SCORE) * 100);
    var passed = S.score / MAX_SCORE >= PASS;
    var n = S.crystals.length, sh = Math.max(0, S.shield);
    if (S.earthStep !== 2) {
      show(
        '<div class="aarde"><div class="head">' + chips(["Step 1 of 2"]) +
        "<h2>What does this mean for your work at VCSW?</h2>" +
        '<p class="lead">The station is made up. This is what you take with you to work.</p></div>' +
        '<div class="two">' +
        '<section class="acard"><h3>Receiving and using</h3><ul class="ilist topics">' +
        topic("inbox", "Received securely", "Think of the Excel file with BSNs that a client emails for a Whk-controle. Save such a file in the secure environment, delete the email and kindly point the client to the secure route for next time.") +
        topic("filter", "Ask for no more than needed", "With a Besparingscheck you ask for no more than the check needs. One client's data is never example material for another.") +
        topic("bot", "Approved AI", "Approved AI within VCSW is Claude and Libra. No personal data goes in, except business data and anonymised or pseudonymised data. Only removing names does not make a file anonymous.") +
        "</ul></section>" +
        '<section class="acard"><h3>Sending and checking</h3><ul class="ilist topics">' +
        topic("mail", "Emailing securely", "You never send BSNs, absence data, health data and other sensitive data via an ordinary email. Via Zivver or registered email it is allowed. Even then, watch what you send along, including in attachments. Only send what the recipient really needs, and leave out things like a bank account number or private circumstances if they are not needed. Medical information, such as a diagnosis, is only for the company doctor and you do not send it to an employer, not even via Zivver.") +
        topic("warn", "Fake messages", "Unusual sender, urgency or secrecy? Stop and check via another route, for example by calling the sender on a number you already know.") +
        "</ul></section></div>" +
        '<div class="actions">' + btn("To the reporting route and your result", "earth2", "", "arrowR") + "</div></div>"
      );
      return;
    }
    show(
      '<div class="aarde"><div class="head">' + chips(["Step 2 of 2"]) +
      "<h2>Reporting and your result</h2></div>" +
      '<section class="acard meld"><div class="meld-text"><h3>Reporting route</h3><p>In doubt or an incident? Report it straight away to the security officer, the privacy officer or via the reporting desk.</p></div>' +
      '<div class="meld-act"><code id="mailaddr">jz@vcsw.nl</code>' +
      '<button type="button" class="vcsw-button outline" data-action="copy">Copy address' + icon("copy") + "</button></div>" +
      '<p class="vcsw-sr-only" id="copy-status" aria-live="polite"></p></section>' +
      '<section class="acard result"><div class="result-head"><h3>Result level 4</h3>' +
      '<span class="verdict-badge ' + (passed ? "ok" : "warn") + '">' + icon(passed ? "tick" : "half") + (passed ? "Passed" : "Not passed yet") + "</span></div>" +
      '<p class="result-line">' + (passed ? "You are now Captain of the Data Watch." : "You pass the level with at least 70 percent of the points.") + "</p>" +
      '<div class="meters">' +
      meter("Score", S.score + " of " + MAX_SCORE + " points", pct, "score", pct + " percent. " + (passed ? "You needed 70 percent." : "You need 70 percent."), 70, "Score " + pct + " percent, the threshold is 70 percent") +
      meter("Shield", sh + " percent", sh, "shield", "The shield does not count towards passing. It shows how confidently you played.", 0, "Shield " + sh + " percent") +
      meter("Crystals", n + " of " + CRYSTALS_MAX, Math.round((n / CRYSTALS_MAX) * 100), "crystals", "Each crystal is one hint at no cost in the airlock.", 0, n + " of " + CRYSTALS_MAX + " crystals") +
      "</div>" +
      '<div class="actions">' + btn("Play level 4 again", "restart", "", "refresh") + "</div></section></div>"
    );
  }

  function copyAddress(btnEl) {
    var st = document.getElementById("copy-status");
    function selectIt() {
      var r = document.createRange(); r.selectNodeContents(document.getElementById("mailaddr"));
      var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
      btnEl.textContent = "Selected, copy with Ctrl+C";
      if (st) st.textContent = "The address is selected. Copy it with Ctrl+C.";
    }
    try {
      navigator.clipboard.writeText("jz@vcsw.nl").then(function () {
        btnEl.innerHTML = "Copied" + icon("tick");
        if (st) st.textContent = "The address jz@vcsw.nl has been copied.";
      }, selectIt);
    } catch (e) { selectIt(); }
  }

  /* ---------- Test jump: ?scherm=<naam> opens the level on one screen, with a plausible state ---------- */
  var SCHERMEN = ["start", "briefing", "dienst", "mail", "dienst5", "luchtsluis", "berichten", "code", "debriefing", "aarde", "uitslag", "uitslag-gehaald"];
  function jump(name) {
    if (SCHERMEN.indexOf(name) < 0) return false;
    stopTimer(); reset();
    function grade(i, g) {   // the same bookkeeping as choose() and checkMail()
      var s = SITUATIONS[i];
      S.score += POINTS[g]; hurt(SHIELD_COST[g]); S.sitResults[i] = g;
      if (g === "good") { if (s.crystal) S.crystals.push(s.crystal.name); S.clues[i] = true; }
    }
    function dienst(k, all) {   // answers the first k situations; mixed result unless all is true
      var mixed = ["half", "good", "good", "bad", "good"];
      for (var i = 0; i < k; i++) grade(i, all ? "good" : mixed[i]);
    }
    function stream(all) {   // judges the ten messages, in the fixed order of MESSAGES
      S.msgs = MESSAGES.slice(); S.code = []; S.msgResults = [];
      var k = 0;
      S.msgs.forEach(function (m) { if (m.real) { k++; S.code.push({ id: m.id, part: k, digit: (k * 3) % 10, got: false }); } });
      S.msgs.forEach(function (m, i) {
        var ok = all || (i !== 1 && i !== 2 && i !== 5 && i !== 7);
        S.msgResults[i] = ok ? "ok" : "no";
        if (ok) { S.score += 10; if (m.real) codeFor(m.id).got = true; }
        else if (!m.real) { S.clickedAttack = true; hurt(10); } else hurt(5);
      });
      S.msgIdx = S.msgs.length - 1; S.answered = true; S.timeLeft = 96;
    }
    if (name === "start") renderStart();
    else if (name === "briefing") renderBriefing();
    else if (name === "dienst") { S.sit = 0; startSit(); }
    else if (name === "mail") { dienst(1); S.sit = 1; startSit(); }
    else if (name === "dienst5") { dienst(4); S.sit = 4; startSit(); }
    else if (name === "luchtsluis") { dienst(5); renderPreLock(); }
    else if (name === "berichten") { dienst(5); startLock(); }
    else if (name === "code") { dienst(5); stream(false); renderCode(); }
    else if (name === "debriefing") { dienst(5); stream(false); renderDebrief(true); }
    else if (name === "aarde") { dienst(5); stream(false); S.earthStep = 1; renderEarth(); }
    else if (name === "uitslag") { dienst(5); stream(false); S.earthStep = 2; renderEarth(); }
    else if (name === "uitslag-gehaald") { dienst(5, true); stream(true); S.earthStep = 2; renderEarth(); }
    return true;
  }

  /* ---------- Events ---------- */
  stage.addEventListener("click", function (e) {
    var tk = e.target.closest("[data-tok]");
    if (tk && tk.getAttribute("aria-disabled") !== "true") {
      var key = tk.getAttribute("data-tok");
      S.mail.sel[key] = !S.mail.sel[key];
      tk.setAttribute("aria-pressed", String(!!S.mail.sel[key]));
      var n = Object.keys(S.mail.sel).filter(function (k) { return S.mail.sel[k]; }).length;
      var c = stage.querySelector(".sel-count"); if (c) c.textContent = n + " details selected";
      return;
    }
    var o = e.target.closest("[data-opt]");
    if (o && !o.disabled) { choose(Number(o.getAttribute("data-opt"))); return; }
    var b = e.target.closest("[data-action]");
    if (!b) return;
    var a = b.getAttribute("data-action");
    if (a === "briefing") renderBriefing();
    else if (a === "sit") { S.sit = 0; startSit(); }
    else if (a === "nextsit") { S.sit++; startSit(); }
    else if (a === "mailcheck") checkMail();
    else if (a === "mail2") { S.mail.round = 2; S.mail.sel1 = S.mail.sel; S.mail.sel = {}; S.mail.checked = false; renderMail(); }
    else if (a === "prelock") renderPreLock();
    else if (a === "lock") startLock();
    else if (a === "attack") classify(false);
    else if (a === "real") classify(true);
    else if (a === "clue") askClue();
    else if (a === "nextmsg") { S.msgIdx++; S.answered = false; S.clueShown = false; renderLock(); }
    else if (a === "pause") { S.paused = !S.paused; renderLock(); var p = stage.querySelector('[data-action="pause"]'); if (p) p.focus(); }
    else if (a === "code") renderCode();
    else if (a === "recover") { hurt(RECOVER_COST); S.recovered[b.getAttribute("data-id")] = true; renderCode(); }
    else if (a === "earth") { S.earthStep = 1; renderEarth(); }
    else if (a === "earth2") { S.earthStep = 2; renderEarth(); }
    else if (a === "copy") copyAddress(b);
    else if (a === "restart") { stopTimer(); reset(); document.getElementById("hud-rank").textContent = "Commander"; renderStart(); }
  });
  stage.addEventListener("keydown", function (e) {
    var tk = e.target.closest && e.target.closest("[data-tok]");
    if (tk && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); tk.click(); }
  });
  /* Opening the folded notes can make the list overflow: then it becomes a scroll region that the keyboard can reach */
  stage.addEventListener("toggle", function (e) {
    fitReview();
    /* Debriefing: opening one explanation folds the others again when the panel would otherwise scroll */
    var d = e.target;
    if (d.open && d.closest && d.closest(".debrief") && document.documentElement.classList.contains("in-orion")) {
      var act = stage.querySelector(".debrief > .actions");
      var others = [].slice.call(stage.querySelectorAll(".sit-fb[open], .sit-ok[open]")).filter(function (x) { return x !== d; });
      var list = stage.querySelector(".sit-list"); if (list) list.style.maxHeight = "";
      while (others.length && act.getBoundingClientRect().bottom + window.pageYOffset + 14 > PANEL_H) others.pop().removeAttribute("open");
    }
    if (d.closest && d.closest(".debrief")) fitSitList();
  }, true);
  stage.addEventListener("submit", function (e) {
    if (e.target.id === "codeform") { e.preventDefault(); checkCode(document.getElementById("codein").value); }
  });
  document.addEventListener("keydown", function (e) {
    if (S.screen !== "lock" || S.answered || S.paused) return;
    var tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea") return;
    if (e.key === "ArrowLeft") { e.preventDefault(); classify(false); }
    else if (e.key === "ArrowRight") { e.preventDefault(); classify(true); }
  });

  reset();
  var want = null;
  try { want = new URLSearchParams(location.search).get("scherm"); } catch (e) { want = null; }
  if (!want || !jump(want)) renderStart();
})();
