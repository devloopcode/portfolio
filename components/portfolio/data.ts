export const LINKS = {
  email: "medidbenouakrim@gmail.com",
  phone: "+212 624 526 192",
  phoneHref: "tel:+212624526192",
  github: "https://github.com/devloopcode",
  linkedin: "https://www.linkedin.com/in/mohamed-idbenouakrim-37528219a/",
  resume: "/pdf/IDBENOUAKRIM_Mohamed.pdf",
};

export const STATS = [
  { value: "4+ yrs", label: "Full stack engineering" },
  { value: "4", label: "Engineering teams shipped with" },
  { value: "M.Sc.", label: "Data Science · ENSAM, 2027" },
  { value: "Casablanca", label: "Morocco · international teams" },
];

export type Project = {
  tag: string;
  where: string;
  title: string;
  desc: string;
  result: string;
  stack: string;
  link?: string;
  /** Featured projects span the full grid width and show key metrics. */
  metrics?: { value: string; label: string }[];
};

export const PROJECTS: Project[] = [
  {
    tag: "ML · Classification",
    where: "Personal project",
    title: "Telco customer churn prediction",
    desc: "End-to-end, leakage-checked scikit-learn pipeline on 7,043 telecom customers. Compared four models with stratified 5-fold CV tuned on PR-AUC, kept the simpler logistic regression, and picked the decision threshold on out-of-fold training predictions — the test set was evaluated once. Ships with pytest leakage tests and a Streamlit demo.",
    result: "→ Catches 74% of churners (275 of 372) on a held-out test set",
    stack: "Python · scikit-learn · pandas · pytest · Streamlit",
    link: "https://github.com/devloopcode/telco_customer_churn_prediction",
    metrics: [
      { value: "0.635", label: "PR-AUC (baseline 0.265)" },
      { value: "0.739", label: "Recall" },
      { value: "0.840", label: "ROC-AUC" },
    ],
  },
  {
    tag: "NLP · Classification",
    where: "Academic project (PFA)",
    title: "Fake news detector",
    desc: "End-to-end NLP pipeline on WELFake (72k news articles). A leakage audit showed that source and format shortcuts alone could label 74% of articles, so I stripped them, removed near-duplicates, and split the data by duplicate group. Compared logistic regression, linear SVM and naive Bayes on word and character TF-IDF, then scored the chosen SVM once on two test sets: familiar outlets and outlets it had never seen. It learns style and source patterns; it does not check facts.",
    result: "→ 0.954 macro-F1 on 9,171 held-out articles, vs 0.927 for the baseline",
    stack: "Python · scikit-learn · TF-IDF · NLTK · pandas · pytest",
    link: "https://github.com/devloopcode/fake_news_detector",
    metrics: [
      { value: "0.954", label: "Macro-F1 (test)" },
      { value: "0.991", label: "ROC-AUC (test)" },
      { value: "0.828", label: "Macro-F1, unseen outlets" },
    ],
  },
  // TODO: Remove this comment to show "Fake news detection" on the site.
  /*
  {
    tag: "NLP · Classification",
    where: "Personal project",
    title: "Fake news detection",
    desc: "Text classifier trained on a balanced 20,000-article sample of the WELFake benchmark (72k news articles from Kaggle, McIntire, Reuters and BuzzFeed). Regex-cleans and merges each headline and body, then runs TF-IDF unigrams and bigrams (50k features) into logistic regression in a single scikit-learn pipeline, scored on a stratified 20% hold-out.",
    result: "→ Balanced errors on unseen articles: 138 fake missed, 119 real flagged",
    stack: "Python · scikit-learn · TF-IDF · pandas · Jupyter",
    link: "https://github.com/devloopcode/fake_news_prediction",
    metrics: [
      { value: "93.5%", label: "Test accuracy" },
      { value: "0.935", label: "F1 score" },
      { value: "3,972", label: "Held-out articles" },
    ],
  },
  */
  // TODO: Remove this comment to show "90-day customer spend prediction" on the site.
  /*
  {
    tag: "ML · Regression",
    where: "Personal project",
    title: "90-day customer spend prediction",
    desc: "Predicts each customer's net spend over the next 90 days from 400k cleaned invoice lines of the UCI Online Retail dataset. Builds 12 RFM-style features strictly before a date cutoff (pytest checks that post-cutoff transactions can't leak in), compares seven tuned models against naive baselines with 5-fold CV, and selects gradient boosting with an absolute-error loss. The test set was evaluated once, and the results were checked with permutation importance and an out-of-time backtest.",
    result: "→ Median error of £184 per customer on 674 held-out customers",
    stack: "Python · scikit-learn · pandas · pytest · Streamlit",
    link: "https://github.com/devloopcode/online_retail_data",
    metrics: [
      { value: "£725", label: "Test MAE" },
      { value: "−25.7%", label: "MAE vs median baseline" },
      { value: "3,367", label: "Customers modelled" },
    ],
  },
  */
  // TODO: Remove this comment to show "Household energy forecasting" on the site.
  /*
  {
    tag: "ML · Time series",
    where: "Personal project",
    title: "Household energy forecasting",
    desc: "Forecasts a house's total electricity use for the next day from four years of minute-level smart-meter data (2M readings, UCI). Cleans the data with physics sanity checks and an outage-aware daily coverage rule, builds 17 features that use only past data (lags, rolling stats, sub-meters, calendar), and compares Ridge, random forest and gradient boosting against three naive baselines with 5-fold TimeSeriesSplit. The held-out year 2010 was scored once, and pytest checks the split and features for leakage. Includes a PyTorch MLP experiment and a Streamlit demo.",
    result: "→ 15.2% lower error than \"tomorrow = today\" on the unseen year 2010",
    stack: "Python · scikit-learn · pandas · PyTorch · pytest · Streamlit",
    link: "https://github.com/devloopcode/uci_household_power_forecasting",
    metrics: [
      { value: "4.35 kWh", label: "Test MAE per day" },
      { value: "−15.2%", label: "MAE vs persistence" },
      { value: "0.47", label: "Test R²" },
    ],
  },
  */
  {
    tag: "Microservices · gRPC",
    where: "TickTickTrader",
    title: "Streaming microservices with gRPC",
    desc: "Replaced REST calls between microservices with gRPC services, using bidirectional streaming for high-throughput data flows.",
    result: "→ Better scalability and faster response times",
    stack: "gRPC · Python · Node.js · Microservices",
  },
  {
    tag: "Backend · Python",
    where: "TickTickTrader",
    title: "High-performance FastAPI services",
    desc: "Designed and built backend services in FastAPI with Pydantic data validation and automatic OpenAPI docs, plus RESTful APIs in NestJS and Express.",
    result: "→ Typed, validated, self-documenting APIs",
    stack: "FastAPI · Pydantic · NestJS · MongoDB · MySQL",
  },
  {
    tag: "Frontend · Quality",
    where: "Cora Tech",
    title: "React app refactor & test suite",
    desc: "Refactored an existing React codebase for scalability, performance and security; added unit and end-to-end tests, fixed bugs and owned deployment.",
    result: "→ A safer, faster codebase shipped with confidence",
    stack: "React · TypeScript · Unit & E2E tests · CI/CD",
  },
  {
    tag: "Product · Freelance",
    where: "Freelance",
    title: "Music streaming web app",
    desc: "Built a persistent audio player across every page, infinite scroll, a new-album form, and copy-link and social sharing for tracks.",
    result: "→ New features proposed and shipped end-to-end",
    stack: "React · Next.js · REST APIs",
  },
];

export const JOBS = [
  {
    dates: "06/2025 — 06/2026",
    role: "Full Stack Engineer",
    company: "Cora Tech",
    desc: "Refactored the React codebase for scalability, performance and security. Set up unit and end-to-end tests, fixed bugs and handled application deployment. Casablanca.",
  },
  {
    dates: "05/2023 — 06/2025",
    role: "Full Stack Engineer",
    company: "TickTickTrader",
    desc: "Built high-performance FastAPI services with Pydantic and OpenAPI; moved microservice traffic from REST to gRPC with bidirectional streaming; designed and optimised MongoDB and MySQL schemas and queries; worked in cross-functional, international teams.",
  },
  {
    dates: "10/2022 — 04/2023",
    role: "Full Stack Engineer",
    company: "Freelance",
    desc: "Developed and maintained the UI of a music app: persistent player, infinite scroll, album creation form, URL copy and social sharing.",
  },
  {
    dates: "10/2021 — 09/2022",
    role: "Full Stack Engineer",
    company: "DevoTech",
    desc: "Built interfaces with React/Next.js and managed the software workflow; deployed on AWS, added unit and end-to-end tests, refactored for performance and security. Agadir.",
  },
];

export const EDUCATION = [
  {
    dates: "10/2025 — 07/2027",
    title: "Master's, Information Systems & Data Science",
    school: "ENSAM Casablanca",
    desc: "Supervised and unsupervised learning, clustering, NLP, plus IS and BI project management.",
  },
  {
    dates: "09/2019 — 07/2021",
    title: "DTS, Software Development",
    school: "OFPPT Agadir",
    desc: "Technician diploma in software development.",
  },
];

export const STACK = [
  {
    group: "Generative AI & LLMs",
    items: [
      "OpenAI API",
      "Anthropic Claude API",
      "Prompt engineering",
      "RAG",
      "Embeddings",
      "Vector databases",
      "AI agents",
      "Model Context Protocol (MCP)",
      "Hugging Face Transformers",
    ],
  },
  {
    group: "Machine learning",
    items: [
      "Supervised & unsupervised learning",
      "Classification",
      "Regression",
      "Clustering",
      "NLP",
      "Feature engineering",
      "Cross-validation",
      "Hyperparameter tuning",
      "PR-AUC · ROC-AUC · F1",
    ],
  },
  { group: "Deep learning", items: ["PyTorch", "Neural networks", "Pretrained language models"] },
  {
    group: "Data analysis & statistics",
    items: ["pandas", "NumPy", "SciPy", "Descriptive & inferential statistics", "Exploratory analysis (EDA)"],
  },
  {
    group: "MLOps & deployment",
    items: ["Flask", "FastAPI", "Pydantic", "gRPC", "OpenAPI", "Docker", "AWS", "Git"],
  },
  { group: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB"] },
  {
    group: "Languages & frameworks",
    items: ["Python", "JavaScript · TypeScript", "Node.js · NestJS", "React · Next.js", "Angular", "Java · Spring Boot", "Go"],
  },
];
