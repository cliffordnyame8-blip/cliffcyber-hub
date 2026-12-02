/* CliffCyber Hub - scholarship data and matching logic (North America + Europe).
   Data was checked against official pages on 2 December 2026.
   Deadlines and rules change every year: always confirm on the official site. */
const SCHOLARSHIPS_VERIFIED = "2 December 2026";
const SCH_CLASS_NAMES = { 1: "First Class", 2: "Second Class Upper (2:1)", 3: "Second Class Lower (2:2)", 4: "Third Class / Pass" };

const SCHOLARSHIPS = [
  {
    id: "gates", name: "Gates Cambridge Scholarship", countries: ["United Kingdom"], levels: ["masters", "phd"],
    covers: "Full cost: course fees, living stipend, travel to and from the UK, visa costs and the NHS surcharge (GBP 35,000 to 66,000 a year).",
    grade: {}, maxAge: {},
    requirements: [
      "Open to students from outside the UK (255 nationalities are listed, check yours)",
      "Master's or PhD at the University of Cambridge, full-time or part-time",
      "Chosen on academic excellence, leadership potential and a commitment to improving the lives of others",
      "No minimum degree class or GPA is published, but selection is very competitive",
      "Apply to your Cambridge course; the deadline is that course's funding deadline"
    ],
    timing: "Applications for the 2027/28 intake were reported open from September 2026. Check the funding deadline on your course page.",
    state: "check", link: "https://www.student-funding.cam.ac.uk/fund/gates-cambridge-scholarship-2025"
  },
  {
    id: "rhodes", name: "Rhodes Scholarship (West Africa)", countries: ["United Kingdom"], levels: ["masters", "phd"],
    covers: "Full funding for postgraduate study at the University of Oxford. Confirm exactly what is covered on the Rhodes Trust site.",
    grade: { classMin: { masters: 1, phd: 1 } }, maxAge: {},
    ageNote: "Age 18-24 (18-25 for medicine, dentistry, pharmacy, law, engineering; under 27 if you finished your first degree after 1 Oct 2025)",
    requirements: [
      "Citizen of a West Africa constituency country (Ghana is included) and resident in the region for 5 of the last 10 years",
      "Age 18-24 on 1 October of the application year (18-25 for medicine, dentistry, pharmacy, law and engineering; under 27 if your first degree was finished after 1 October 2025)",
      "Undergraduate degree finished by the deadline with a First Class (or equivalent) that meets your Oxford course's entry requirements",
      "English proficiency at Oxford's higher level, or an approved waiver"
    ],
    timing: "Check the West Africa page for the current round and dates.",
    state: "check", link: "https://www.rhodeshouse.ox.ac.uk/scholarships/apply/west-africa"
  },
  {
    id: "clarendon", name: "Clarendon Scholarship (Oxford)", countries: ["United Kingdom"], levels: ["masters", "phd"],
    covers: "Full course fees plus a living grant of at least GBP 20,780 a year (2025-26 figure) for full-time students.",
    grade: { typicalClass: { masters: 1, phd: 1 } }, maxAge: {},
    requirements: [
      "All subjects and nationalities are eligible",
      "Apply for a new Oxford master's or DPhil by the December or January deadline of your course",
      "No separate form: you are automatically considered when you apply by the deadline",
      "An excellent record is essential. Most winners have a First or about 3.7/4.0, though an outstanding master's can offset a moderate first degree",
      "Departments nominate candidates; most offers go out by the end of April and unsuccessful applicants are not contacted"
    ],
    timing: "Apply by your course's December or January deadline - many are only weeks away.",
    state: "check", link: "https://www.ox.ac.uk/admissions/graduate/fees-and-funding/funding/clarendon/applicants"
  },
  {
    id: "chevening", name: "Chevening Scholarships", countries: ["United Kingdom"], levels: ["masters"],
    covers: "UK government scholarship (FCDO and partners). Tuition, living costs and travel are typically covered - confirm on the official site.",
    grade: {}, maxAge: {},
    requirements: [
      "Bachelor's degree that qualifies you for a UK master's, finished at least 2 years before the deadline",
      "At least 2 years (2,800 hours) of work experience after your degree",
      "Apply to 3 eligible UK courses and hold an unconditional offer from at least one by the deadline",
      "Commit to returning to Ghana for at least 2 years after the scholarship",
      "No minimum grade is published, but UK universities usually expect about a 2:1"
    ],
    timing: "The 2027/28 round is closed. Rounds usually open around August and close in October.",
    state: "closed", link: "https://www.chevening.org/scholarship/ghana/"
  },
  {
    id: "commonwealth", name: "Commonwealth Master's Scholarships", countries: ["United Kingdom"], levels: ["masters"],
    covers: "Full tuition, return airfare, a monthly stipend (GBP 1,712, or GBP 2,000 in London) and a study travel grant.",
    grade: { classMin: { masters: 2 } }, maxAge: {},
    requirements: [
      "At least an upper second-class (2:1) first degree by September 2027, or a 2:2 plus a relevant postgraduate qualification",
      "Citizen and resident of an eligible Commonwealth country (Ghana is on the list)",
      "Unable to afford UK study without the scholarship",
      "You cannot apply directly: apply through your country's national nominating agency",
      "Full transcripts and at least 2 references (PDF)"
    ],
    timing: "The 2027/28 round is closed (CSC deadline was 20 October 2026). Nominator deadlines come earlier, so watch for the next call.",
    state: "closed", link: "https://cscuk.fcdo.gov.uk/scholarships/commonwealth-masters-scholarships"
  },
  {
    id: "hungary", name: "Stipendium Hungaricum (Hungary)", countries: ["Hungary"], levels: ["undergrad", "masters", "phd"],
    covers: "Hungarian government scholarship: tuition and a monthly stipend, with housing and insurance support. The official call has the exact package.",
    grade: { classMin: { masters: 2, phd: 2 }, aggregateMax: { undergrad: 15 } }, maxAge: { undergrad: 23, masters: 35, phd: 45 },
    requirements: [
      "Ghanaian citizen living in Ghana",
      "Bachelor's: latest WASSCE aggregate between 6 and 15, age 23 or under, genuine birth certificate",
      "Master's / PhD: relevant degree with at least Second Class Upper, 2 years of post-qualification experience and national service completed",
      "Master's age 35 or under, PhD age 45 or under",
      "PhD: research proposal of at least 2 pages",
      "Apply online at stipendiumhungaricum.hu AND submit the printed application with photocopied documents to the Scholarships Secretariat in Accra",
      "Proof of language ability as required by the host university"
    ],
    timing: "The last Ghana deadline was 16 January 2026 (the one before was mid-January 2025). Watch scholarships.gov.gh from December.",
    state: "check", link: "https://stipendiumhungaricum.hu/",
    extra: [{ label: "Ghana notice", url: "https://scholarships.gov.gh/opportunities/offer-of-scholarships-by-the-government-of-hungary-under-the-educational-exchange-programme-tenable-in-hungary" }]
  },
  {
    id: "daad", name: "DAAD Scholarships (Germany)", countries: ["Germany"], levels: ["masters", "phd"],
    covers: "Terms depend on the programme. Use the DAAD scholarship database for the exact funding.",
    grade: {}, maxAge: {},
    requirements: [
      "Open to Ghanaians for master's and PhD study in Germany",
      "Use the scholarship database on daad-ghana.org and filter by Ghana, status and subject",
      "Requirements (degree, grade, work experience) differ by programme",
      "Monthly information sessions run in Accra - the next one is on 3 December 2026"
    ],
    timing: "Deadlines differ by programme.",
    state: "check", link: "https://www.daad-ghana.org/en/"
  },
  {
    id: "swiss", name: "Swiss Government Excellence Scholarships", countries: ["Switzerland"], levels: ["phd"],
    covers: "Funding of CHF 2,450 a month for research in Switzerland. The page lists the monthly funding only, so confirm other benefits.",
    grade: {}, maxAge: { phd: 35 },
    requirements: [
      "Early-career researchers who already completed a master's, age 35 or under",
      "Open to 183 countries - check that Ghana is on the eligible list (or email sgs@sbfi.admin.ch)",
      "You need an academic supervisor in Switzerland who supports your research proposal",
      "Chosen on your profile, the quality of the research project and potential for future cooperation",
      "Submit through the Swiss diplomatic representation for your country. The application is free - never pay anyone"
    ],
    timing: "The 2027-28 call opened on 20 August 2026. Check the deadline for your country on the official page.",
    state: "check", link: "https://www.sbfi.admin.ch/en/swiss-government-excellence-scholarships"
  },
  {
    id: "erasmus", name: "Erasmus Mundus Joint Master's", countries: ["Europe (several countries)"], levels: ["masters"],
    covers: "EUR 1,400 a month plus a contribution to travel, visa and installation costs. Tuition fees are not charged to scholarship holders.",
    grade: {}, maxAge: {},
    requirements: [
      "A first higher education degree (bachelor's or equivalent), full-time study",
      "Open to students worldwide, with exceptions for residents of Russia",
      "You apply to each programme's consortium directly, not to the European Commission",
      "No more than 10% of a programme's scholarships go to one nationality, so the competition is global",
      "You cannot have received an Erasmus Mundus scholarship before"
    ],
    timing: "Deadlines are set by each programme - check the programme website you choose.",
    state: "check", link: "https://erasmus-plus.ec.europa.eu/programme-guide/part-b/key-action-2/erasmus-mundus"
  },
  {
    id: "pearson", name: "Lester B. Pearson Scholarship (University of Toronto)", countries: ["Canada"], levels: ["undergrad"],
    covers: "Tuition, books, incidental fees and full residence support for four years. About 37 scholars are chosen each year.",
    grade: {}, maxAge: {},
    requirements: [
      "International student who needs a study permit, in your final year of senior secondary school or graduated no earlier than the previous June",
      "You must start full-time first-year undergraduate study at U of T in September",
      "Your school must nominate you (one student per school per year), and you must also apply to U of T",
      "Chosen on academic achievement, creativity and leadership potential - no minimum grade is published",
      "Beware of agents who charge fees: nominations only come through the school's official process"
    ],
    timing: "The 2026/27 round is closed (school nomination deadline was 9 October 2026). Ask your school now to take part next year: forms go to schools around July.",
    state: "closed", link: "https://future.utoronto.ca/pearson-scholarship/"
  },
  {
    id: "mastercard", name: "Mastercard Foundation Scholars Program", countries: ["Canada", "USA"], levels: ["undergrad", "masters"],
    covers: "Scholarship run through partner universities, with leadership training and well-being support. Each partner sets what it covers, so confirm with your chosen university.",
    grade: {}, maxAge: { undergrad: 29, masters: 35 },
    requirements: [
      "Academically strong, with a record of making a difference in other people's lives",
      "Age 29 or under for a bachelor's, 35 or under for a master's",
      "Apply directly to a partner university and follow its deadlines (partners include McGill and the University of Toronto in Canada and Arizona State University in the USA)",
      "Each partner adds its own criteria; women, refugees and people with disabilities are encouraged to apply",
      "Application fees are reimbursed if you are selected"
    ],
    timing: "Deadlines are set by each partner university.",
    state: "check", link: "https://mastercardfdn.org/all/scholars/becoming-a-scholar/"
  },
  {
    id: "berea", name: "Berea College (Kentucky, USA)", countries: ["USA"], levels: ["undergrad"],
    covers: "Aid and scholarships that cover 100% of tuition, housing, food and fees. Students also work at least 10 hours a week on campus.",
    grade: {}, maxAge: {},
    requirements: [
      "Bachelor's only. Applicants who already hold a bachelor's degree are not eligible",
      "Strong secondary school results (WASSCE) that meet your home country's university entrance requirements",
      "English test: TOEFL iBT 68, IELTS 6, SAT 980, ACT 19 or Duolingo 95 - no exceptions",
      "A USD 2,200 deposit is due if admitted, and you can request extra aid if you cannot pay it",
      "Competitive, holistic selection: academics, financial need, ambition and recommendations. New students start in the Fall term only"
    ],
    timing: "Applications are due 30 November (no extensions) and decisions come by 31 March. This year's deadline has just passed, so prepare early for 30 November 2027.",
    state: "closed", link: "https://www.berea.edu/admissions/admission-information/apply/checklist-items/international-faqs"
  },
  {
    id: "fulbright", name: "Fulbright Foreign Student Program", countries: ["USA"], levels: ["masters", "phd"],
    covers: "US government scholarship. Funding details are on the official site - confirm what is offered for Ghana.",
    grade: {}, maxAge: {},
    requirements: [
      "Non-US citizens apply through the Fulbright Commission or the US Embassy in their home country",
      "Check the Ghana page for the current eligibility rules, fields and deadline"
    ],
    timing: "Check the official site for the next call.",
    state: "check", link: "https://foreign.fulbrightonline.org/apply"
  }
];

/* ---------- matching logic ---------- */
function schEstimateClass(mode, v) {
  if (mode === "class") return { cls: Number(v), uncertain: false };
  if (mode === "4") {
    if (v >= 3.6) return { cls: 1, uncertain: false };
    if (v >= 3.25) return { cls: 2, uncertain: false };
    if (v >= 3.0) return { cls: 2, uncertain: true };
    if (v >= 2.5) return { cls: 3, uncertain: false };
    return { cls: 4, uncertain: false };
  }
  if (mode === "5") {
    if (v >= 4.5) return { cls: 1, uncertain: false };
    if (v >= 3.5) return { cls: 2, uncertain: false };
    if (v >= 2.4) return { cls: 3, uncertain: false };
    return { cls: 4, uncertain: false };
  }
  if (v >= 70) return { cls: 1, uncertain: false };
  if (v >= 60) return { cls: 2, uncertain: false };
  if (v >= 50) return { cls: 3, uncertain: false };
  return { cls: 4, uncertain: false };
}

function schBuildProfile(raw) {
  const p = { level: raw.level, mode: raw.mode, value: raw.value, age: raw.age, aggregate: raw.aggregate, country: raw.country || "" };
  const c = schEstimateClass(raw.mode, raw.value);
  p.cls = c.cls; p.clsUncertain = c.uncertain;
  return p;
}

function schEvaluate(s, p) {
  const reasons = [], lvl = p.level, g = s.grade || {};
  let below = false, border = false, passed = false;
  const add = (type, txt) => reasons.push({ type, txt });

  const maxAge = s.maxAge && s.maxAge[lvl];
  if (maxAge != null) {
    if (p.age == null) add("info", "Age limit: " + maxAge + " or younger");
    else if (p.age > maxAge) { add("bad", "Age limit is " + maxAge + " for this level"); below = true; }
    else add("ok", "Within the age limit (" + maxAge + ")");
  }
  if (s.ageNote) add("info", s.ageNote);

  if (g.classMin && g.classMin[lvl] != null) {
    const need = g.classMin[lvl];
    if (p.cls <= need && !p.clsUncertain) { add("ok", "Meets the minimum: " + SCH_CLASS_NAMES[need]); passed = true; }
    else if (p.cls <= need) { add("warn", "Needs " + SCH_CLASS_NAMES[need] + " - your GPA is on the edge, confirm your degree class"); border = true; }
    else { add("bad", "Needs at least " + SCH_CLASS_NAMES[need]); below = true; }
  }

  if (g.typicalClass && g.typicalClass[lvl] != null) {
    const need = g.typicalClass[lvl];
    if (p.cls <= need && !p.clsUncertain) add("ok", "In the range of past winners (" + SCH_CLASS_NAMES[need] + ")");
    else { add("warn", "Most winners hold " + SCH_CLASS_NAMES[need] + " (about 3.7/4.0) - still possible with an outstanding master's"); border = true; }
  }

  if (g.aggregateMax && g.aggregateMax[lvl] != null) {
    const max = g.aggregateMax[lvl];
    if (p.aggregate == null) { add("warn", "Needs a WASSCE aggregate of " + max + " or better - enter yours to check"); border = true; }
    else if (p.aggregate <= max) { add("ok", "WASSCE aggregate " + p.aggregate + " is within the limit (" + max + ")"); passed = true; }
    else { add("bad", "WASSCE aggregate must be " + max + " or better"); below = true; }
  }

  const hasGradeRule = Object.keys(g).some(k => k !== "typicalClass");
  if (!hasGradeRule) add("info", "No minimum grade published - competitive selection");

  const verdict = below ? "below" : border ? "borderline" : passed ? "ok" : "nogate";
  return { verdict, reasons };
}

function schSearch(raw) {
  const p = schBuildProfile(raw), groups = { ok: [], borderline: [], nogate: [], below: [] };
  SCHOLARSHIPS.forEach(s => {
    if (!s.levels.includes(p.level)) return;
    if (p.country && !s.countries.includes(p.country)) return;
    const r = schEvaluate(s, p);
    groups[r.verdict].push({ s, reasons: r.reasons });
  });
  return groups;
}

function schCountries() {
  return Array.from(new Set(SCHOLARSHIPS.flatMap(s => s.countries))).sort();
}

if (typeof module !== "undefined") module.exports = { SCHOLARSHIPS, schSearch, schBuildProfile, schEvaluate, schCountries };
