// Featured projects. One object feeds the "Selected work" cards, the details
// popup and the dedicated case-study page at /work/:slug.
//
// Everything here was checked against the project's repository, its
// documentation, or the screenshots shown. Optional fields render only when
// filled, so nothing appears that has not been verified:
//
//   kind      — how the project came about (academic capstone / freelance)
//   role      — (inside caseStudy) null hides "My role". Fill it with
//               { summary, points[] } once your personal contribution is confirmed.
//   link / source — "" hides the button. The PlantAid and PoultryScan repositories
//               sit under other GitHub accounts, so their links stay hidden until
//               you confirm they may be public.
//   screens   — real application screenshots only.
//
// `brand` is each project's own accent, used only as a small marker.

const img = (name, w, h) => ({ src: `/img/work/${name.split("-")[0]}/${name}.webp`, w, h });

const RAW = [
  // ---------------------------------------------------------------- VITALIS
  {
    slug: "vitalis",
    kind: "Academic capstone",
    index: "01",
    name: "VITALIS",
    category: "AI fitness & preventive health",
    officialTitle:
      "VITALIS: An AI-Powered Fitness Optimization System for Personalized Performance and Preventive Health Management",
    tagline:
      "Workout, nutrition and activity tracking with AI coaching, camera-based exercise tracking and GPS routes.",
    summary:
      "The primary academic capstone: a fitness and wellness web app that brings training plans, meal tracking, GPS activity maps and an AI coach into one Progressive Web App. A camera can track a workout through body-landmark detection and count repetitions, and another can scan a meal for macro coaching.",
    brand: { color: "#2f7d32", tint: "#16241a", label: "Forest green" },
    live: "https://vitalisapp-fitness.vercel.app",
    source: "https://github.com/vitalisapp/vitalisapp",
    tech: ["React", "Express", "MySQL", "Prisma", "MediaPipe Pose", "PWA"],
    highlights: [
      "Camera workout with pose tracking and rep counting",
      "Camera meal scan with macro coaching",
      "AI coach with daily quota, model fallback and caching",
      "GPS activity map with live distance, pace and splits",
    ],
    cover: img("vitalis-1", 1800, 823),
    screens: [
      { ...img("vitalis-1", 1800, 823), alt: "VITALIS dashboard showing calories remaining, the weekly calendar and today's plan", caption: "Dashboard: daily calorie budget, weekly view and today's plan targets." },
      { ...img("vitalis-2", 1800, 820), alt: "VITALIS nutrition page with calorie tracker and a Scan a meal action", caption: "Nutrition: calorie tracker, and meal logging by camera scan, gallery upload or manual entry." },
      { ...img("vitalis-4", 1800, 823), alt: "VITALIS activity map showing GPS status, distance, time and pace", caption: "Activity map: live GPS accuracy, distance, pace and kilometre splits." },
      { ...img("vitalis-3", 1800, 819), alt: "VITALIS training plans catalogue with level and duration labels", caption: "Plans: structured programs with duration, level and goal." },
      { ...img("vitalis-5", 1800, 819), alt: "VITALIS profile page with goal, weight, height and BMI", caption: "Profile: goals and the body metrics that targets are calculated from." },
    ],
    caseStudy: {
      overview:
        "VITALIS is my primary academic capstone. It treats fitness as one connected loop: set a goal, follow a plan, log training and meals, review progress, and get coaching based on that data. It ships as a Progressive Web App so it can be installed and used on a phone, where the camera and GPS are.",
      problem:
        "Fitness tools are usually split across single-purpose apps: one for workouts, one for food, one for runs, one for advice. Beginners in particular get raw numbers without guidance, and nothing connects what they ate to how they trained. The project set out to unify these and add preventive, goal-aware coaching.",
      users: [
        "Beginners who want a guided plan instead of raw logging",
        "Recreational runners and gym-goers who track workouts and routes",
        "Users managing a weight or fat-loss goal through calories and macros",
      ],
      solution:
        "One account-based system with a personal dashboard. Targets such as daily calories and BMI come from the user's profile and goal through rule-based calculations. Computer vision runs in the browser for exercise tracking and the backend handles accounts, data, real-time features and the AI coach, with graceful fallbacks when AI services are unavailable.",
      role: null,
      features: [
        { title: "Camera workout tracking", body: "Pose tracking in the browser detects body landmarks from the camera feed and counts repetitions." },
        { title: "Meal scan and macro coaching", body: "Photograph a meal, upload from the gallery or enter values manually. A macro coach responds to the day's intake against the calorie target." },
        { title: "GPS activity map", body: "Record runs on an interactive map with live distance, time, average pace, calories and kilometre splits." },
        { title: "AI coach and insights", body: "Coaching and insights with a daily quota, fallback between AI models and response caching." },
        { title: "Plans, goals and analytics", body: "Structured training plans, goal tracking, onboarding, progress charts and notifications." },
        { title: "Community and messaging", body: "Posts, kudos, comments and real-time messaging between users." },
        { title: "Accounts and security", body: "Email verification, password-reset codes, Google sign-in and revocable sessions." },
        { title: "Installable PWA", body: "Responsive layout with light and dark themes that can be installed to a home screen." },
      ],
      stack: [
        { group: "Frontend", items: ["React 19", "Vite", "React Router", "Tailwind CSS", "Framer Motion", "TanStack Query", "Zustand", "Chart.js"] },
        { group: "Vision and maps", items: ["MediaPipe Pose", "react-webcam", "MapLibre GL", "OpenFreeMap"] },
        { group: "Backend", items: ["Node.js", "Express 5", "Socket.io", "Zod", "JWT cookies", "Helmet", "Rate limiting"] },
        { group: "Data", items: ["MySQL 8", "Prisma"] },
        { group: "AI providers", items: ["Gemini", "Groq", "OpenRouter"] },
        { group: "Delivery", items: ["PWA", "Vercel"] },
      ],
      architecture: {
        intro:
          "Vision and map rendering happen on the device, while accounts, persistence and AI calls go through the Express API. Rule-based calculations sit between the profile data and what the interface shows.",
        steps: [
          { label: "Camera", detail: "react-webcam supplies frames for workout and meal capture." },
          { label: "Pose model", detail: "MediaPipe Pose, loaded in the browser, returns body landmarks used for rep counting." },
          { label: "Rules", detail: "Profile and goal data produce BMI and daily calorie and macro targets." },
          { label: "Express API", detail: "Validated with Zod, protected by JWT cookies and rate limiting." },
          { label: "MySQL", detail: "Prisma-managed schema holds users, plans, logs and activity." },
          { label: "AI coach", detail: "Gemini, Groq or OpenRouter, with a quota, fallback and cache." },
        ],
      },
      process: [],
      challenges: [
        { challenge: "AI services can be slow, rate-limited or unavailable.", solution: "The coach applies a daily quota, falls back between models and caches responses. Without AI keys the app uses a static fallback rather than failing." },
        { challenge: "A fitness app handles personal health data.", solution: "Sessions are cookie-based and revocable, inputs are validated with Zod, and routes are rate limited behind Helmet." },
      ],
      testing: [
        "Backend tests with Jest and Supertest, plus ESLint on both applications.",
        "A QA audit folder is kept in the repository alongside the code.",
      ],
      outcomes: [
        "Delivered as an academic capstone and deployed as a web app.",
        "Production usage has not been measured, and no accuracy figures are claimed for the camera features.",
      ],
      lessons: [],
      note: "Details above come from the project README, package manifests and the screenshots shown.",
    },
  },

  // --------------------------------------------------------------- Tabulation
  {
    slug: "tabulation",
    kind: "Freelance project",
    index: "02",
    name: "Tabulation",
    category: "Judging & tabulation system",
    officialTitle:
      "An AI-Assisted Web-Based Judging and Tabulation System for School Events at USAL",
    tagline:
      "Configurable criteria, weighted scoring and automatic rankings for school competitions.",
    summary:
      "A web-based scoring system for school events. Administrators set up contests, criteria, judges and contestants. Judges score on their own terminal, and the system computes weighted totals, ranks and leaderboards instantly. AI helps build the judge screen and interpret results, but never decides the official score.",
    brand: { color: "#1fa36a", tint: "#10231b", label: "Green and gold" },
    live: "https://usal-tabulation.vercel.app",
    source: "",
    tech: ["React", "Node.js", "Express.js", "MySQL", "Weighted scoring", "Rank-sum", "Kendall's W", "AI providers"],
    highlights: [
      "Weighted criteria that must total 100%",
      "Per-judge totals and ranks computed as scores are entered",
      "Rank-sum and Kendall's W judge-agreement analysis",
      "AI-generated judge screens, separate from official scoring",
    ],
    cover: img("tabulation-1", 1918, 874),
    screens: [
      { ...img("tabulation-6", 1917, 877), alt: "Tabulation judge scoring terminal with weighted criteria columns, totals and ranks", caption: "Judge terminal: weighted criteria, per-contestant total and live rank." },
      { ...img("tabulation-3", 1918, 871), alt: "Tabulation administrator overview showing contestants, judges, criteria and weight total", caption: "Admin overview: contestants, judges, criteria count and weight total." },
      { ...img("tabulation-5", 1918, 880), alt: "Tabulation AI prompt page with provider selection and design theme presets", caption: "AI prompt: choose a provider and model, pick a theme or describe the judge UI." },
      { ...img("tabulation-4", 1917, 874), alt: "Tabulation AI prompt page for the creation of criteria", caption: "AI prompt: create a criteria about what contest or event are you making" },
    ],
    caseStudy: {
      overview:
        "Tabulation replaces paper score sheets and spreadsheet tabulation at school events. It gives each judge a focused scoring screen and gives organisers an admin console with a live leaderboard, so results are ready when the last judge submits.",
      problem:
        "Manual tabulation is slow and error-prone. Weights get applied inconsistently, a mistyped cell changes a ranking, and disagreement between judges is invisible. Organisers also need to adapt the criteria for debates, pageants and dance contests without rebuilding a sheet each time.",
      users: [
        "Event organisers and administrators who configure contests",
        "Judges who need a fast, unambiguous scoring screen",
        "Contestants and audiences who rely on trustworthy results",
      ],
      solution:
        "A configurable contest model: criteria with weights that must total 100%, a list of judges and contestants, and a scoring terminal for each judge. Official results come from deterministic calculations. AI is limited to generating the judge interface and to plain-language summaries of results.",
      role: null,
      features: [
        { title: "Configurable criteria", body: "Each contest defines its own criteria and weights, with a running weight total so the configuration cannot drift from 100%." },
        { title: "Judge scoring terminal", body: "One row per contestant, one selection per criterion, with total and rank updating as scores are entered." },
        { title: "Weighted score calculation", body: "Each criterion is scored within its weight (up to 25 points for a 25% criterion), and the points add up to a total out of 100." },
        { title: "Average-based ranking", body: "Totals from all judges are averaged and contestants are ranked from the highest average." },
        { title: "Rank-sum calculation", body: "Each judge's ranks are summed per contestant, which suits events that rank rather than score." },
        { title: "Automated leaderboard", body: "Rankings recalculate dynamically when scores change, with a history view of results." },
        { title: "Kendall's W agreement analysis", body: "A concordance coefficient between 0 and 1 shows how closely the judges' rankings agree." },
        { title: "AI-assisted results summary", body: "A plain-language reading of the results, clearly separate from the official calculation." },
      ],
      stack: [
        { group: "Application", items: ["Web application", "Role-based admin and judge views", "Light and dark modes"] },
        { group: "AI providers", items: ["Groq", "Google Gemini", "OpenRouter"] },
        { group: "Methods", items: ["Weighted scoring", "Average-based ranking", "Rank-sum", "Kendall's W"] },
      ],
      architecture: {
        intro:
          "Official scoring is a deterministic pipeline. AI sits beside it, not inside it. It never writes a score or changes a rank.",
        steps: [
          { label: "Setup", detail: "Admin defines contest, criteria (weights total 100%), judges and contestants." },
          { label: "Scoring", detail: "Each judge scores on their own terminal." },
          { label: "Weighted totals", detail: "Criterion points, each within its weight, summed per contestant per judge." },
          { label: "Ranking", detail: "Average-based ranking, plus rank-sum across judges." },
          { label: "Agreement", detail: "Kendall's W over the judges' rankings." },
          { label: "Leaderboard", detail: "Recomputed whenever a score changes." },
        ],
      },
      process: [],
      challenges: [
        { challenge: "Official results must be reproducible and defensible.", solution: "Ranking is plain arithmetic on stored scores. The AI layer is limited to presentation and interpretation, so it can never change an outcome." },
        { challenge: "Different events judge different things.", solution: "Criteria, weights and even the judge screen's visual theme are configured per contest instead of hard-coded." },
      ],
      testing: [],
      outcomes: [
        "Built as a freelance project for school events at USAL.",
        "Real-event usage and calculation test coverage have not been documented here.",
      ],
      lessons: [],
      note: "Features beyond the screenshots shown come from the project brief and are not yet cross-checked against source code.",
      formulas: [
        { name: "Weighted total", expr: "Σ criterion points (each within its weight) = total out of 100" },
        { name: "Kendall's W", expr: "12·S / (m²·(n³ − n))", hint: "m judges, n contestants, S = sum of squared deviations of the rank sums (no-ties form)." },
      ],
    },
  },

  // ------------------------------------------------------------ POULTRYSCAN
  {
    slug: "poultryscan",
    kind: "Freelance project",
    index: "03",
    name: "PoultryScan",
    category: "AI-assisted poultry assessment",
    officialTitle: "",
    tagline:
      "Scan a chicken or a group with a phone camera and get a visual assessment, an estimated weight and a market-readiness view.",
    summary:
      "A mobile-first web app that guides a camera scan, detects single or multiple chickens, validates image quality and distance, and combines on-device detection with cloud vision models to produce a visual health screening, weight and oil-yield estimates and a market-readiness view. Its outputs are estimates, not measurements.",
    brand: { color: "#14532d", tint: "#102316", label: "Deep green" },
    live: "https://poultry-scan.vercel.app",
    source: "",
    tech: ["React", "FastAPI", "Python", "MySQL", "ONNX Runtime", "Gemini", "OpenRouter"],
    highlights: [
      "On-device detection in the browser with live framing guidance",
      "Local verification that each detected box is really a chicken",
      "Provider chain with fallback, cooldowns and a request budget",
      "Deterministic market-readiness rules that AI can never override",
    ],
    cover: img("poultryscan-1", 1917, 876),
    screens: [
      { ...img("poultryscan-1", 1917, 876), alt: "Poultry Scan landing page with the headline 'Better poultry care starts with a clearer scan' and a photo of a hen", caption: "Landing page: photo-based screening for poultry health." },
      { ...img("poultryscan-2", 1912, 876), alt: "Poultry Scan dashboard with chickens scanned, health percentage, recent scans table and alerts", caption: "Dashboard: totals, health rate, recent scans and alerts across farms." },
      { ...img("poultryscan-3", 1903, 874), alt: "Poultry Scan result for one chicken with a bounding box, weight, fat, oil, health and market readiness", caption: "Scan result: detected bird with estimated weight, fat, oil, health and market readiness." },
    ],
    caseStudy: {
      overview:
        "PoultryScan helps a farmer or inspector get a quick, structured look at birds using only a phone. It guides the capture, finds the chickens, checks that the photo is good enough to analyse, and then returns per-bird results with clear statuses and plain explanations of how reliable each one is.",
      problem:
        "Checking birds by eye and estimating weight by hand is slow and inconsistent. A photo-based approach tempts developers to promise precision a phone camera cannot deliver. The challenge is to be useful while being honest about uncertainty: bad framing, partial birds and AI outages all have to be handled explicitly.",
      users: [
        "Small-scale poultry raisers who want a quick visual check",
        "Anyone deciding whether birds are near a target market weight",
      ],
      solution:
        "A two-tier design. The browser runs a lightweight ONNX detector with live framing guidance so bad photos are caught before upload. The FastAPI backend re-validates the image, verifies each detection, asks cloud vision models for per-bird observations through a provider chain with fallbacks, and then applies local, deterministic rules for fat and oil estimates and market readiness.",
      role: {
        summary:
          "The repository history shows all 109 commits authored by me, covering the frontend, the backend scan pipeline, the tests and the reliability documentation.",
        points: [],
      },
      features: [
        { title: "Guided camera scan", body: "Live framing guidance and auto-capture on a PWA frontend, plus photo upload." },
        { title: "Single and multiple birds", body: "Detects one chicken or a group, with an adaptive group limit and a request to retake when the group is too large." },
        { title: "Image quality and distance checks", body: "Stateless validation of frames and uploads for blur, framing and subject distance before analysis." },
        { title: "Object verification", body: "Every detection is checked on-device to confirm it is a chicken, which filters out equipment and background objects." },
        { title: "AI-assisted visual assessment", body: "Cloud vision models return per-bird visual observations. The results include an explicit 'unclear' outcome." },
        { title: "Weight and oil-yield estimates", body: "A visual weight estimate feeds a local regression for fat and oil. Both are marked experimental and range-gated." },
        { title: "Market-readiness view", body: "Rules compare the estimated weight and the health screening with a target weight." },
        { title: "AI fallback", body: "Several AI providers with cooldowns and a circuit breaker, so a quota error does not end a scan." },
      ],
      stack: [
        { group: "Frontend", items: ["React 19", "Vite", "React Router", "PWA", "onnxruntime-web"] },
        { group: "Backend", items: ["Python", "FastAPI", "SQLAlchemy", "Alembic"] },
        { group: "Computer vision", items: ["YOLOv8n ONNX detector", "On-device classifier", "Image-quality and distance checks"] },
        { group: "AI providers", items: ["Gemini", "OpenRouter", "Groq", "Cloudflare"] },
        { group: "Data", items: ["MySQL"] },
        { group: "Delivery", items: ["Vercel (frontend)", "Render (backend)"] },
      ],
      architecture: {
        intro:
          "The pipeline is staged so that each stage can fail safely. Local evidence is preferred, AI is a second opinion, and anything the system cannot establish is reported as unclear rather than guessed.",
        steps: [
          { label: "Live camera", detail: "ONNX detector in the browser gives framing guidance and auto-capture." },
          { label: "Validate", detail: "Backend checks image quality and distance without touching the database." },
          { label: "Detect", detail: "Detector finds candidate birds, with tiled recovery for hard cases." },
          { label: "Verify", detail: "Each box is confirmed as a chicken, locally first." },
          { label: "Assess", detail: "One batched vision request through the provider chain, with a selective retry." },
          { label: "Estimate", detail: "Weight selection, then local fat and oil regression." },
          { label: "Decide", detail: "Deterministic health screening and market-readiness rules." },
          { label: "Persist", detail: "Results saved with their evidence and completeness status." },
        ],
      },
      process: [
        { title: "Make the detector the foundation", body: "A fine-tuned YOLOv8n model exported to ONNX runs in the browser, so framing feedback is instant and costs no API calls." },
        { title: "Treat AI as fallible", body: "Provider calls go through a chain with cooldowns, a circuit breaker and a request budget. Tests stub every provider, so the full pipeline is exercised without spending quota." },
        { title: "Write the reliability down", body: "Each failure investigation became a document with the stage-by-stage trace, the root cause and the smallest fix, which keeps changes reviewable." },
      ],
      challenges: [
        {
          challenge: "A real chicken in a three-bird photo disappeared from the count.",
          solution:
            "Tracing each stage showed the raw detector score was below the global threshold, so the bird was kept only as weak evidence and never verified. The fix verifies up to two uncovered weak boxes with the on-device classifier only, records them as auditable, and can be switched off with one flag.",
        },
        {
          challenge: "Some birds came back with a weight but no fat or oil value.",
          solution:
            "The cause was a range gate on the regression. Recovery now runs automatically after a scan, reuses the same local model, creates no new requests and is covered by an end-to-end test with the provider forced to fail.",
        },
        {
          challenge: "AI providers hit quota limits or go down.",
          solution:
            "A provider chain with fallback, one batched request and a bounded selective retry keeps a scan complete whenever local evidence is enough.",
        },
      ],
      testing: [
        "At the last documented run (16 Dec 2026) the backend had 1,362 passing tests and the frontend 122, with lint clean and the production build succeeding.",
        "Reliability cases are reproduced offline from real photos, with the AI providers stubbed.",
        "A smartphone validation protocol exists in the docs, but results are not claimed here.",
      ],
      outcomes: [
        "A complete scan pipeline from camera guidance to a market-readiness view.",
        "Weight, fat and oil are visual estimates from experimental models. They are not validated measurements and the app does not claim diagnostic accuracy.",
        "A separate candidate detector was evaluated and rejected because it failed on side-view photos. The evaluation is kept in the repository.",
      ],
      lessons: [
        "Write down the root cause before changing the code. The smallest fix is usually the safest one.",
        "Make uncertainty a first-class result. 'Unclear' is better than a confident wrong answer.",
        "Keep decisions that matter, such as market readiness, deterministic and auditable.",
      ],
      note: "Details come from the project's own documentation and code. No accuracy figures are claimed.",
    },
  },

  // ------------------------------------------------------------------ PLANTAID
  {
    slug: "plantaid",
    kind: "Freelance project",
    index: "04",
    name: "PlantAid",
    category: "Intelligent plant care",
    officialTitle: "",
    tagline:
      "Identify a plant, check how it looks, and let the app schedule its care around the weather.",
    summary:
      "A gardening companion that identifies plants from a photo, assesses visible plant health, and turns a care guide into automatic watering, feeding and pest-check tasks. A daily server job adjusts the schedule when rain is forecast and sends push reminders.",
    brand: { color: "#0f7a55", tint: "#0f2219", label: "Leaf green" },
    live: "https://plant-aid-sandy.vercel.app",
    source: "",
    tech: ["React", "Firebase", "Vercel Functions", "Plant.id", "Gemini", "OpenWeatherMap"],
    highlights: [
      "Plant.id identification with a Gemini fallback",
      "Weather rules that postpone watering when it rains",
      "Care tasks generated automatically from the care guide",
      "Camera framing guidance built without an ML model",
    ],
    cover: img("plantaid-1", 1800, 1012),
    screens: [
      { ...img("plantaid-1", 1800, 1012), alt: "PlantAid Today page with climate forecast, botanical insight and My Plants", caption: "Today: local forecast, a weather-aware insight and the user's plants." },
      { ...img("plantaid-2", 1800, 1012), alt: "PlantAid scan result identifying a garden cosmos with health status and detected anomalies", caption: "Scan result: identification, health status and detected anomalies, with a Save to My Garden action." },
    ],
    caseStudy: {
      overview:
        "PlantAid is a plant-care app built around one idea: the app should create the work, not the user. Saving a plant to the garden generates its care tasks, and those tasks react to real weather.",
      problem:
        "Plant care fails on timing. People forget to water, over-water before rain, and cannot tell whether a plant needs help. Generic care guides tell you what a plant needs but not when, and most reminder apps leave the user to create every task by hand.",
      users: [
        "Home gardeners and plant owners who want reminders that fit their conditions",
        "Beginners who cannot yet recognise a plant or a problem",
      ],
      solution:
        "Scan or search for a plant, read its care guide, and save it to a digital garden. The app derives a schedule from the guide, adjusts it using the forecast, and watches a plant over time with follow-up photos. All third-party keys stay on the server.",
      role: {
        summary:
          "The repository history shows all 40 commits authored by me, across the React app, the serverless functions, the scheduling logic and the tests.",
        points: [],
      },
      features: [
        { title: "AI plant identification", body: "Plant.id identifies the species, with a Gemini fallback when needed." },
        { title: "Plant health assessment", body: "Visible conditions are assessed from the photo. 'Healthy' is concluded only from positive evidence." },
        { title: "Personalised care schedules", body: "Watering, fertilising, pest checks, treatment and re-scan tasks are created from the care guide." },
        { title: "Weather-aware watering", body: "When rain is forecast the app moves watering and labels the task as moved due to rain." },
        { title: "Digital garden", body: "A garden dashboard, plant directory, journal, growth timeline and photo comparison between scans." },
        { title: "Quick capture and camera validation", body: "Live guidance on distance, centring and image quality before a photo is taken." },
        { title: "Automated care tasks", body: "Completing a task automatically creates the next one. Removing a plant removes its pending tasks." },
        { title: "Notifications and offline use", body: "Web Push reminders and an installable PWA with offline storage." },
      ],
      stack: [
        { group: "Frontend", items: ["React 19", "Vite", "React Router", "Tailwind CSS", "Material UI", "PWA"] },
        { group: "Cloud", items: ["Firebase Auth", "Cloud Firestore", "Vercel serverless functions", "Vercel Cron"] },
        { group: "AI and data", items: ["Plant.id", "Google Gemini", "OpenWeatherMap", "YouTube Data API"] },
        { group: "Notifications", items: ["Web Push (VAPID)"] },
      ],
      architecture: {
        intro:
          "The browser never holds a third-party API key. It talks to small serverless proxies, and a daily scheduled function does the work that must happen when nobody has the app open.",
        steps: [
          { label: "Photo", detail: "Quality and framing checks run in the browser." },
          { label: "Identify", detail: "Plant.id via a server proxy, with a Gemini fallback." },
          { label: "Assess", detail: "Gemini describes visible conditions, which are then validated." },
          { label: "Garden", detail: "Saving a plant stores it in Firestore and creates its care tasks." },
          { label: "Weather", detail: "OpenWeatherMap through a cached proxy, adjusted by scheduling rules." },
          { label: "Daily job", detail: "Checks the forecast, moves tasks, and sends Web Push reminders." },
        ],
      },
      process: [
        { title: "Pure algorithms first", body: "Localisation, image quality, discoloration, weather scheduling and growth stage are plain ES modules with no DOM or network. They run in the browser, in Node tests and in the scheduled function." },
        { title: "Guide, then schedule", body: "The care guide says what a plant needs. The schedule says when. Separating them let the app generate tasks automatically and re-plan them when the weather changes." },
        { title: "Move secrets off the client", body: "Gemini, Plant.id and weather calls were routed through serverless proxies, with request de-duplication and caching." },
      ],
      challenges: [
        {
          challenge: "API keys were compiled into the public JavaScript.",
          solution:
            "They now live only on the server behind proxy functions, and the deployment notes call for rotating the old keys.",
        },
        {
          challenge: "A model that says 'looks fine' can be wrong or missing.",
          solution:
            "A plant is called healthy only from positive evidence. An empty reply, timeout or parse error becomes 'not assessed', and failed image quality downgrades a healthy result to inconclusive.",
        },
        {
          challenge: "Guiding a camera without an ML model.",
          solution:
            "An HSV-based plant localiser and a framing rule with hysteresis give one stable instruction at a time. A plant detector is noted as a future step, and the limitation is documented.",
        },
      ],
      testing: [
        "More than twenty Node test files cover the algorithms, weather scheduling, the scheduled run, notifications and the scan-to-garden flow.",
        "The computer-vision thresholds are provisional and have been tested on synthetic images, not yet on a dataset of real plant photos.",
      ],
      outcomes: [
        "A working garden app from identification through scheduling and reminders.",
        "Health assessment describes what is visible in one photo. It does not rule out hidden disease, and the interface says so.",
      ],
      lessons: [
        "Keep logic in pure modules. It makes it testable and reusable on the server.",
        "Be explicit about what a model cannot know, and show that in the interface.",
      ],
      note: "Details come from the project's own documentation and code.",
    },
  },
];

// ---------------------------------------------------------------------------
// Concise, recruiter-facing copy. This is what the home page and the project
// pages render. The long-form material in RAW above (problem statements,
// architecture, stack inventories, testing notes) is kept as reference data for
// interviews and is intentionally not displayed.
//
// contribution.points — only what is verified. Empty means "not confirmed yet";
//                       the page then shows contribution.note instead.
// contribution.draft  — unverified suggestions, never rendered. Move lines into
//                       `points` once you have confirmed them.
// gallery             — [index into `screens`, short caption].
// ---------------------------------------------------------------------------
const PAGE = {
  vitalis: {
    classification: "Academic Capstone",
    blurb:
      "A fitness web application that combines workout tracking, nutrition monitoring, GPS activity tracking, and AI-assisted coaching in one installable platform with camera-based exercise tracking.",
    cardTech: ["React", "Express.js", "MySQL", "Prisma"],
    headerTech: ["React", "Express.js", "MySQL", "Prisma", "MediaPipe"],
    overview:
      "VITALIS brings fitness tracking into one app instead of several single-purpose ones. Users set a goal, follow a training plan, log workouts and meals, record runs on a GPS map, and get coaching based on their own data. It is built as an installable web app so it works on a phone, where the camera and GPS are.",
    features: [
      "Camera workout tracking with repetition counting",
      "Meal logging by camera scan, gallery upload or manual entry",
      "GPS activity map with live distance and pace",
      "AI coach that falls back gracefully when AI services are unavailable",
    ],
    contribution: {
      note: "VITALIS was built as a team capstone project. I'm happy to walk through my specific responsibilities in an interview.",
      points: [],
      draft: [
        "Developed responsive interfaces using React.",
        "Built Express.js API endpoints backed by MySQL and Prisma.",
        "Integrated the AI coach and camera-based exercise tracking.",
      ],
    },
    gallery: [
      [1, "Nutrition: calorie tracker and meal scan"],
      [2, "Activity map: live GPS, distance and pace"],
      [3, "Plans: structured programs by level and goal"],
      [4, "Profile: goals and body metrics"],
    ],
    highlights:
      "AI services can be slow, rate-limited or unavailable. The coach applies a daily quota, falls back between models and caches responses, and without AI keys the app uses a static fallback instead of failing. Camera exercise tracking runs in the browser, using pose detection to count repetitions. Delivered and deployed as an academic capstone; production usage has not been measured.",
  },
  tabulation: {
    classification: "Freelance Project",
    blurb:
      "A judging and tabulation system that simplifies competition scoring through configurable criteria, weighted scores, and automated rankings for school events.",
    cardTech: ["React", "Node.js", "Express.js", "MySQL"],
    headerTech: ["React", "Node.js", "Express.js", "MySQL"],
    overview:
      "Tabulation replaces paper score sheets and spreadsheets at school events. Administrators set up contests, criteria, judges and contestants, and each judge scores on their own screen. The system computes weighted totals and rankings as scores come in, so results are ready as soon as the last judge submits.",
    features: [
      "Criteria with weights that must total 100%",
      "Judge scoring screen with live totals and ranks",
      "Average-based and rank-sum ranking",
      "AI-generated judge screens, separate from official scoring",
    ],
    contribution: {
      note: "Built as a freelance project for school events at USAL. I'm happy to walk through my specific responsibilities in an interview.",
      points: [],
      draft: [
        "Developed the admin and judge interfaces using React.",
        "Developed configurable scoring and ranking logic.",
        "Built the Node.js and Express.js API with a MySQL database.",
      ],
    },
    gallery: [
      [0, "Judge terminal: weighted criteria, total and rank"],
      [1, "Admin overview: contestants, judges and criteria"],
      [2, "AI prompt: provider selection and theme presets"],
      [3, "AI prompt: criteria generation for a contest"],
    ],
    highlights:
      "Official results must be reproducible, so ranking is plain arithmetic on stored scores. AI is limited to generating the judge screen and summarizing results, and it never changes a score or rank. Criteria, weights and the judge screen theme are configured per contest rather than hard-coded, so one system fits debates, pageants and dance contests.",
  },
  poultryscan: {
    classification: "Freelance Project",
    blurb:
      "An AI-assisted poultry assessment application that helps users identify visible health concerns from phone photos and monitor poultry records.",
    cardTech: ["React", "Python", "FastAPI", "MySQL"],
    headerTech: ["React", "Python", "FastAPI", "MySQL", "ONNX Runtime"],
    overview:
      "PoultryScan gives a farmer or inspector a quick, structured look at birds using only a phone. It guides the photo capture, finds the chickens, checks that the image is good enough, and returns per-bird results with a clear status. Weight, fat and oil figures are visual estimates, not measurements.",
    features: [
      "Guided camera scan for one bird or a group",
      "Image quality and distance checks before analysis",
      "AI-assisted visual assessment with an explicit “unclear” result",
      "Dashboard of recent scans and alerts",
    ],
    contribution: {
      note: "",
      points: [
        "Developed the React PWA frontend with guided camera capture and on-device chicken detection.",
        "Built the FastAPI backend scan pipeline: image validation, detection checks and AI provider fallback.",
        "Implemented the rule-based weight, oil and market-readiness logic.",
        "Wrote automated backend and frontend tests, and deployed on Vercel and Render.",
      ],
      draft: [],
    },
    gallery: [
      [0, "Landing page: photo-based poultry screening"],
      [1, "Dashboard: scans, health rate and alerts"],
      [2, "Scan result: detected bird with estimates"],
    ],
    highlights:
      "AI providers can hit quota limits or fail, and photos are often unclear. A provider chain with fallback and a bounded retry keeps scans completing when local evidence is enough, and anything the system cannot establish is reported as “unclear” instead of guessed. Image quality and distance are validated before processing. The app does not claim diagnostic accuracy.",
  },
  plantaid: {
    classification: "Freelance Project",
    blurb:
      "A plant care application that identifies plants from photos, assesses visible plant health, and schedules weather-aware care reminders.",
    cardTech: ["React", "Firebase", "Vercel", "Gemini"],
    headerTech: ["React", "Firebase", "Vercel", "Plant.id", "Gemini"],
    overview:
      "PlantAid is built around one idea: the app should create the work, not the user. Scan or search for a plant, read its care guide, and save it to a digital garden. The app generates watering, feeding and pest-check tasks from the guide, then adjusts them to the weather forecast and sends reminders.",
    features: [
      "Plant identification from a photo",
      "Visible plant health assessment",
      "Care tasks generated automatically",
      "Watering moved when rain is forecast",
    ],
    contribution: {
      note: "",
      points: [
        "Developed the React application and its responsive interface.",
        "Integrated Firebase authentication and Firestore for garden data.",
        "Built serverless functions that proxy third-party APIs and keep keys on the server.",
        "Developed weather-aware care scheduling and covered it with Node tests.",
      ],
      draft: [],
    },
    gallery: [
      [0, "Today: forecast, insight and My Plants"],
      [1, "Scan result: identification and health status"],
    ],
    highlights:
      "When rain is forecast, a daily server job moves watering tasks and labels them as moved due to rain. A plant is called healthy only from positive evidence: an empty reply, a timeout or poor image quality becomes “not assessed”. Third-party API keys were moved off the client into serverless proxies.",
  },
};

export const PROJECTS = RAW.map((p) => {
  const page = PAGE[p.slug];
  const all = page.gallery.map(([i, caption]) => ({ ...p.screens[i], caption }));
  // The header already shows the cover, so the gallery leaves it out whenever
  // three or more other screenshots remain; short galleries keep every image.
  const others = all.filter((g) => g.src !== p.cover.src);
  return {
    ...p,
    ...page,
    title: p.name,
    link: p.live,
    gallery: others.length >= 3 ? others : all,
  };
});

export const getProject = (slug) => PROJECTS.find((p) => p.slug === slug);
