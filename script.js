// Real studies, cherry-picked headlines. "omitted" is what a crank site would leave out.
const STUDIES = [
  {
    tag: "organs",
    headline: "BEER DISSOLVES KIDNEY STONES",
    claim: "Each daily bottle of beer was linked to roughly 40% lower kidney stone risk.",
    source: "Hirvonen et al., American Journal of Epidemiology, 1999",
    omitted: "Observational study of Finnish male smokers. Correlation, not causation. Beer is also mostly water, which, awkwardly, is the actual advice for preventing kidney stones."
  },
  {
    tag: "bones",
    headline: "BEER BUILDS BONES OF STEEL",
    claim: "Beer is a rich dietary source of silicon, which is linked to bone mineral density.",
    source: "Casey & Bamforth, Journal of the Science of Food and Agriculture, 2010",
    omitted: "The study measured silicon content in beer. It did not recommend drinking it for your bones. Heavy drinking is a well-established risk factor for osteoporosis and fractures."
  },
  {
    tag: "brain",
    headline: "BEER OUTPERFORMS PAINKILLERS",
    claim: "Two pints' worth of alcohol raised pain thresholds, an effect compared in the press to paracetamol.",
    source: "Thompson et al., The Journal of Pain, 2017 (no relation, we assume)",
    omitted: "The authors explicitly warned that relying on alcohol for pain relief is dangerous and linked to long-term harm. We stopped reading before that sentence."
  },
  {
    tag: "brain",
    headline: "BEER MAKES YOU A GENIUS",
    claim: "Mildly intoxicated participants solved more creative word-association puzzles than sober ones.",
    source: "Jarosz et al., Consciousness and Cognition, 2012",
    omitted: "Small sample of young men, one specific puzzle type, at a modest blood alcohol level. Working memory and focus got worse. 'Genius' is our word."
  },
  {
    tag: "brain",
    headline: "BEER TEACHES YOU FOREIGN LANGUAGES",
    claim: "A low dose of alcohol improved observer ratings of German speakers' Dutch pronunciation.",
    source: "Renner et al., Journal of Psychopharmacology, 2017",
    omitted: "One small dose, one skill (pronunciation), rated by listeners. Not vocabulary, grammar, or anything resembling 'learning a language.' More drinks did not make anyone fluent."
  },
  {
    tag: "gut",
    headline: "BEER CURES YOUR GUT",
    claim: "Men drinking a bottle of beer daily for four weeks showed increased gut microbial diversity.",
    source: "Marques et al., Journal of Agricultural and Food Chemistry, 2022",
    omitted: "The same effect appeared with NON-alcoholic beer, suggesting the alcohol wasn't the helpful part. Tiny sample. We are choosing not to mention the non-alcoholic arm."
  },
  {
    tag: "organs",
    headline: "HOPS: NATURE'S CHEMOTHERAPY",
    claim: "Xanthohumol, a compound from hops, showed anti-cancer activity in laboratory studies.",
    source: "Multiple in vitro (cell culture) studies of xanthohumol",
    omitted: "In vitro means in a petri dish. You would need to drink an impossible quantity of beer to reach those doses, and alcohol itself is a Group 1 carcinogen."
  },
  {
    tag: "organs",
    headline: "BEER PROTECTS YOUR HEART",
    claim: "Light-to-moderate drinkers in some cohorts had lower cardiovascular risk than non-drinkers (the 'J-curve').",
    source: "Various observational cohorts, e.g. Costanzo et al., European Journal of Epidemiology, 2011",
    omitted: "Newer analyses suggest this is largely bias: 'non-drinker' groups often include former heavy drinkers who quit due to illness. The protective effect shrinks or vanishes when corrected."
  }
];

const HEADLINES = [
  "BREAKING: Local man drinks water, immediately feels 'fine' — experts baffled",
  "Big Water lobbyists spotted near municipal reservoir",
  "Dr. Thompson's research grant (bar tab) extended through Friday",
  "Mainstream media STILL refuses to cover hop-based immunity",
  "Study shows 100% of people who drink water eventually die",
  "Institute press conference postponed due to 'reasons' (hangover)",
  "Why is the government putting H₂O in our H₂O?"
];

function renderStudies(filter) {
  const host = document.getElementById("studies");
  host.innerHTML = "";
  STUDIES.filter(s => filter === "all" || s.tag === filter).forEach(s => {
    const card = document.createElement("article");
    card.className = "study";
    card.tabIndex = 0;
    card.innerHTML = `
      <span class="study-tag">${s.tag}</span>
      <h3>${s.headline}</h3>
      <p class="study-claim">${s.claim}</p>
      <p class="study-source">📄 ${s.source}</p>
      <div class="study-omitted">
        <strong>What we left out:</strong> ${s.omitted}
      </div>
      <span class="study-hint">Click to reveal the inconvenient part</span>`;
    const toggle = () => card.classList.toggle("open");
    card.addEventListener("click", toggle);
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
    });
    host.appendChild(card);
  });
}

function initFilters() {
  document.getElementById("filters").addEventListener("click", e => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
    btn.classList.add("active");
    renderStudies(btn.dataset.filter);
  });
}

function initTicker() {
  const track = document.getElementById("ticker");
  const text = HEADLINES.map(h => `<span>🚨 ${h}</span>`).join("");
  track.innerHTML = text + text; // duplicated for seamless loop
}

function initCounters() {
  // Days "without being fact-checked" since the founding (last Thursday, naturally).
  const now = new Date();
  const lastThursday = new Date(now);
  lastThursday.setDate(now.getDate() - ((now.getDay() + 3) % 7 || 7));
  document.getElementById("days-counter").dataset.count =
    Math.round((now - lastThursday) / 86400000);

  document.querySelectorAll(".stat-num").forEach(el => {
    const target = Number(el.dataset.count);
    let n = 0;
    const step = () => {
      el.textContent = n;
      if (n < target) { n++; setTimeout(step, 120); }
    };
    step();
  });
}

function initQuiz() {
  const form = document.getElementById("quiz-form");
  const result = document.getElementById("quiz-result");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const score = [...form.querySelectorAll("input:checked")]
      .reduce((sum, i) => sum + Number(i.value), 0);
    let title, body;
    if (score === 0) {
      title = "Diagnosis: Fully Awake 🍺";
      body = "No signs of sobriety detected. Dr. Thompson would be proud, if he could focus on this page.";
    } else if (score <= 4) {
      title = "Diagnosis: Early-Onset Clarity";
      body = "You are showing mild symptoms of sobriety. Left untreated, this could progress to remembering your passwords.";
    } else if (score <= 8) {
      title = "Diagnosis: Chronic Hydration";
      body = "Big Water has its hooks in you. Consult your nearest bartender immediately.";
    } else {
      title = "Diagnosis: Terminally Sober";
      body = "You trust experts, drink water, and spell correctly. Honestly? You're doing great. Ignore this website.";
    }
    result.innerHTML = `<h3>${title}</h3><p>${body}</p>
      <p class="fine">Not a real diagnosis. Dr. Thompson is not a real doctor. See disclaimer.</p>`;
    result.hidden = false;
  });
}

function initSober() {
  const form = document.getElementById("sober-form");
  const list = document.getElementById("report-list");
  const total = document.getElementById("report-total");
  const seeded = [
    { name: "Dale", symptom: "Went to the gym unprompted", severity: 9 },
    { name: "Karen B.", symptom: "Felt hydrated (suspicious)", severity: 6 },
    { name: "Big Steve", symptom: "Woke up at 6am. On purpose.", severity: 10 }
  ];
  let count = 4128;

  const add = r => {
    const li = document.createElement("li");
    const who = document.createElement("strong");
    who.textContent = r.name;
    li.append(who, ` reported: "${r.symptom}" `);
    const sev = document.createElement("span");
    sev.className = "sev";
    sev.textContent = `Severity ${r.severity}/10`;
    li.appendChild(sev);
    list.prepend(li);
    while (list.children.length > 6) list.lastChild.remove();
    total.textContent = (++count).toLocaleString();
  };

  seeded.forEach(add);
  form.addEventListener("submit", e => {
    e.preventDefault();
    add({
      name: document.getElementById("sober-name").value.trim() || "Anonymous",
      symptom: document.getElementById("sober-symptom").value,
      severity: document.getElementById("sober-severity").value
    });
    form.reset();
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
renderStudies("all");
initFilters();
initTicker();
initCounters();
initQuiz();
initSober();
