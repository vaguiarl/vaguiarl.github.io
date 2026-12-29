import { blogArticles, coauthors, cvUrl, featuredResearch, kindLabels, research, seminars } from "./content";

// Only public, intentionally listed material belongs here. Do not index the filesystem.
const site = "https://vaguiarl.github.io/";
const url = (path: string) => new URL(path, site).href;
const github = "https://github.com/vaguiarl";
const library = "https://github.com/matheconlib/matheconlib";

const papers = research.map((paper) => {
  const featured = featuredResearch.find((item) => item.title === paper.title);
  const link = paper.href && new URL(paper.href, site);
  return {
    title: paper.title,
    authors: paper.authors,
    year: Number(paper.year),
    category: kindLabels[paper.kind],
    status: paper.kind === "working" ? "working paper" : paper.kind === "accepted" ? "accepted" : "published",
    venue: paper.venue,
    summary: featured?.copy,
    url: link ? link.href : undefined,
    doi: link && link.hostname === "doi.org" ? link.pathname.slice(1) : undefined,
    arxivId: link && link.hostname === "arxiv.org" ? link.pathname.split("/abs/")[1] : undefined,
    slidesUrl: paper.slidesHref && url(paper.slidesHref),
    slidesPdfUrl: paper.slidesPdfHref && url(paper.slidesPdfHref),
    appendixUrl: paper.appendixHref && url(paper.appendixHref),
    replicationUrl: paper.replicationHref && url(paper.replicationHref),
  };
});

export const profile = {
  name: "Victor H. Aguiar",
  alternateName: "Victor Aguiar",
  website: site,
  profileUrl: url("profile.json"),
  jobTitle: "Associate Professor of Economics",
  affiliation: "Simon Fraser University",
  location: "Greater Vancouver Area, BC, Canada",
  languages: ["English", "French", "Spanish"],
  summary: "Victor studies what drives people’s choices. He uses decision theory, structural econometrics and AI to test models of consumer behavior and estimate demand at scale. He is a former Senior Economist at Amazon and has consulted for the World Bank.",
  contact: {
    email: "vaguiarl@sfu.ca",
    topics: ["Research", "Seminars and external lectures", "Generative AI", "Consulting"],
    url: url("#contact"),
  },
  links: {
    biography: url("#about"),
    cv: url(cvUrl),
    portrait: url("victor-aguiar.jpg"),
    faculty: "https://www.sfu.ca/economics/about/faculty/current/victor-aguiar.html",
    googleScholar: "https://scholar.google.ca/citations?hl=en&user=N2ceyz4AAAAJ",
    linkedIn: "https://www.linkedin.com/in/victor-aguiar-ph-d-698b792a",
    github,
    industryAndConsulting: url("#industry"),
    research: url("#research"),
    publicWriting: url("#blogging"),
    seminars: url("#seminars"),
    teaching: url("#teaching"),
  },
  skills: {
    economics: [
      "Microeconomic theory", "Decision theory", "Revealed preference", "Bounded rationality",
      "Stochastic choice", "Structural econometrics", "Structural microeconometrics", "Computational economics",
      "Causal inference", "Demand estimation and substitution", "Policy analysis",
    ],
    aiAndProductScience: [
      "Product science", "Machine learning", "Generative AI", "Tabular and time series foundation models",
      "Customer modelling", "Consideration models", "Product strategy",
      "Scalable experimentation", "Data engineering",
    ],
    engineering: ["Python", "Julia", "SQL", "PyTorch", "PySpark", "Rust", "Lean 4", "Formal verification", "Code and proof review"],
    consulting: [
      "Labor markets and income mobility", "Trade and early warning systems",
      "Tax policy and decentralization", "Program monitoring and evaluation",
      "Boutique problem solving", "Technical communication", "Public science communication",
    ],
  },
  experience: [
    {
      organization: "Simon Fraser University", role: "Associate Professor of Economics",
      start: "2024-01", current: true,
      focus: "Research and teaching in microeconomic theory, structural econometrics, computational economics and AI.",
    },
    {
      organization: "Amazon", unit: "Stores Economics & Science (SEAS)", role: "Senior Economist",
      start: "2025-05", end: "2026-05", current: false,
      focus: "Customer consideration and substitution models for markets with millions of products, continuous experimentation and product decisions. Work across Stores Economics & Science, Core AI and Central Economics.",
    },
    {
      organization: "Western University", alternateName: "University of Western Ontario",
      role: "Associate Professor of Economics with tenure", start: "2021-07", end: "2023-12", current: false,
    },
    {
      organization: "Western University", alternateName: "University of Western Ontario",
      role: "Assistant Professor of Economics", start: "2016-07", end: "2021-06", current: false,
    },
    {
      organization: "World Bank", role: "Economic consultant", years: [2012, 2014, 2015, 2016], current: false,
      focus: "Ecuador Skills Development Strategy for Social Inclusion and Country Economic Memorandum, including labor markets and migration.",
    },
    {
      organization: "Government, multilateral and nonprofit partnerships in Ecuador and the EU",
      role: "Advisory, research and evaluation work", start: "2009", end: "2012", current: false,
      focus: "Trade, income mobility, tax policy, development programs and early warning systems.",
    },
  ],
  education: [
    { degree: "PhD in Economics", institution: "Brown University", year: 2017, dissertation: "Bounded Rationality, Consumer Theory, and Revealed Preferences" },
    { degree: "MA in Economics", institution: "Brown University", year: 2013 },
    { degree: "Master’s in Economics, specialization in Development Economics", institution: "FLACSO Ecuador", year: 2011 },
    { degree: "Master 2 in International Economics and Globalisation", institution: "Université Pierre Mendès France", year: 2010 },
    { degree: "Economist", institution: "Catholic University of Ecuador", year: 2008 },
  ],
  editorialService: [
    { role: "Associate Editor", journal: "Journal of Economic Behavior & Organization", end: "2026-03", current: false },
  ],
  recognition: [
    "George Borts Prize for an outstanding PhD dissertation, Brown University, 2016",
    "Christopher J. Grimes Faculty Fellowship in Microeconomic Theory, Western University, 2021 to 2026",
    "Excellence in Refereeing, Review of Economic Studies, 2023 (announced 2025)",
    "Graduate Economics Professor of the Year, Western University, 2017",
    "Wiley top cited recognition for Random Utility and Limited Consideration, Quantitative Economics",
    "Valedictorian at FLACSO Ecuador and Catholic University of Ecuador",
  ],
  researchScope: "Selected works listed on the website. Year refers to the listed version for working papers and to acceptance for accepted work. See Google Scholar and the CV for additional records.",
  papers,
  selectedEarlierWork: [
    { title: "El mercado laboral ecuatoriano, propuesta de una reforma", year: 2007, venue: "Mimeo" },
    { title: "Una nueva política fiscal para el Buen Vivir", year: 2012, venue: "Servicio de Rentas Internas Ecuador, Abya-Yala" },
    { title: "Análisis de la reforma tributaria en el Ecuador, 2001-2012", year: 2014, venue: "CEPAL, Serie Macroeconomía del Desarrollo", coauthors: ["Luis Castro", "Mayra Sánchez"] },
  ],
  coauthors: coauthors.map(({ name, href }) => ({ name, url: href })),
  erdosNumber: { value: 4, calculationUrl: url("erdos/") },
  openSource: {
    name: "MathEconLib",
    url: url("matheconlib/"),
    projectUrl: "https://mathecon.dev/",
    roles: ["Contributor", "Code and proof reviewer", "Library design and roadmap contributor"],
    pullRequests: library + "/pulls?q=is%3Apr+author%3Avaguiarl",
    reviews: library + "/pulls?q=is%3Apr+reviewed-by%3Avaguiarl+-author%3Avaguiarl",
    designProposals: library + "/issues?q=is%3Aissue+author%3Avaguiarl",
    snapshot: {
      date: "2026-12-26", authoredPullRequests: 30, merged: 6, open: 24, otherPullRequestsReviewed: 20, designIssues: 8,
      mergedExamples: [
        { topic: "Finite Afriat theorem, GARP and explicit utility construction", url: library + "/pull/296" },
        { topic: "WGARP and coherent coalitional rationalization", url: library + "/pull/304" },
        { topic: "Empty choice counterexample for a coherent coalition", url: library + "/pull/345" },
        { topic: "Standard Mathlib order relations in the Afriat proof", url: library + "/pull/305" },
        { topic: "Walrasian equilibrium in pure exchange with multivalued demand", url: library + "/pull/331" },
        { topic: "Finite expectations and affine observations", url: library + "/pull/368" },
      ],
      openExamples: [
        { topic: "Mixed logit inversion and BLP pricing, with a Rust estimation benchmark", url: library + "/pull/916" },
        { topic: "Difference in differences and sensitivity to identification assumptions", url: library + "/pull/1327" },
        { topic: "Staggered adoption", url: library + "/pull/598" },
        { topic: "Synthetic difference in differences", url: library + "/pull/1371" },
        { topic: "Inference for identified sets", url: library + "/pull/749" },
        { topic: "Finite random utility", url: library + "/pull/366" },
        { topic: "Rational inattention", url: library + "/pull/1245" },
        { topic: "Arrow’s theorem", url: library + "/pull/1326" },
        { topic: "Trade counterfactuals", url: library + "/pull/1027" },
      ],
      reviewExamples: [
        { topic: "First welfare theorem", url: library + "/pull/481#pullrequestreview-6480153319" },
        { topic: "Potential responses in causal inference", url: library + "/pull/1053#pullrequestreview-6515827988" },
      ],
      roadmap: { topic: "Comparative statics and duality", url: library + "/issues/1031" },
      designExamples: [
        { topic: "Demand estimation", url: library + "/issues/600" },
        { topic: "Information costs", url: library + "/issues/1228" },
      ],
    },
  },
  teaching: {
    approach: "Open inquiry case studies using current research, calculus and applied economic reasoning.",
    courses: [
      { code: "ECON 342", title: "International Trade", term: "Fall 2026", institution: "Simon Fraser University",
        url: url("econ342-codex-labs/"), projectToolsUrl: url("econ342-codex-labs/final-project-tools/") },
      { code: "ECON 803", title: "Microeconomic Theory I", term: "Fall 2026", institution: "Simon Fraser University",
        url: "https://www.sfu.ca/outlines.html?2026/fall/econ/803/g100" },
    ],
    otherSubjects: ["Intermediate Microeconomics", "Behavioral Economics", "Behavioral Economics and Revealed Preferences", "Computational Methods in Economics"],
    caseStudiesUrl: "https://github.com/vhaguiar/IntermediateMicro_Case_Studies",
    courseGptUrl: "https://chatgpt.com/g/g-Zx7iKGUvf-intermediate-microeconomics-gpt",
  },
  seminarsAndLectures: seminars.map(({ institution, unit, title, format, dateLead, year, status, href }) => ({
    institution, unit, title, format, date: dateLead + " " + year,
    datesToBeConfirmed: status === "Dates forthcoming", url: href,
  })),
  publicWriting: blogArticles.map(({ title, topic, dateTime, copy, href }) => ({
    title, topic, date: dateTime, summary: copy, url: href,
  })),
  allArticlesUrl: "https://www.linkedin.com/in/victor-aguiar-ph-d-698b792a/recent-activity/articles/",
  experiments: [
    { name: "Conscious Life", url: url("conscious-life/"), source: github + "/vaguiarl.github.io/tree/main/experiments/conscious-life",
      description: "A computational experiment on cooperation and functional distinctions in artificial agents, not a test of sentience." },
    { name: "Moral Life", url: url("moral-life/"), source: github + "/vaguiarl.github.io/tree/main/experiments/moral-life",
      description: "A simulation of exploitation and the evolution of memory, reputation, sanctions and forgiveness." },
  ],
};
