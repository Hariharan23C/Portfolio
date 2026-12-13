/* All editable content: roles, projects, experience, skills.
   Add a project by copying one object: it appears on the Home and Projects
   pages and gets its own page at project.html?id=yourid.
   "roles" lists on each item decide what gets highlighted in the hero switch.
   ai = AI/ML, web = Full stack, sec = Cybersecurity, data = Data analysis */
window.SITE = {
  interests: [
    { name: "Cybersecurity", text: "Scam detection and explaining warning signs.", projects: ["trustlens"] },
    { name: "Data analytics", text: "Studying economic indicators to forecast inflation.", projects: ["inflation"] },
    { name: "AI, Generative AI and AI Engineering", text: "Exploring AI/ML, generative AI and practical workflows with large language models.", projects: ["skinscreen", "codeguardian", "inflation"] }
  ],
  projects: [
    { id: "trustlens", category: "Security", name: "TrustLens AI",
      steps: ["Paste a link, email, offer or message, or add a PDF or poster", "The rule-based engine runs the matching check", "You get a 0 to 100 risk score with reasons"], tagline: "Scam and fraud checker", demo: "trust", status: "Live",
      summary: "Checks whether a link, email, job offer, message, PDF or poster looks real or fake, and explains why.",
      problem: "Students are often targeted by fake offers, phishing links and scam messages.",
      built: "A Flask and SQLite app with a rule-based engine for six kinds of checks and a 0 to 100 risk score with reasons.",
      result: "A deployed, working scam-detection dashboard with explainable results.",
      stack: ["Python", "Flask", "SQLite", "JavaScript"],
      live: "https://trustlens-ai-uo22.onrender.com/", github: "https://github.com/Hariharan23C/TrustLens-AI", image: "" },
    { id: "codeguardian", category: "AI/ML", name: "CodeGuardian AI",
      steps: ["Paste the code you do not understand", "The Flask API sends it to Google Gemini", "The explanation comes back as structured JSON and is shown on the page"], tagline: "Explains unfamiliar code", demo: "code", status: "Live",
      summary: "Paste unfamiliar code and get a plain-language explanation in seconds.",
      problem: "Developers lose time trying to understand code they did not write.",
      built: "A JavaScript frontend and a Flask REST API that sends code to the Google Gemini API and returns structured JSON.",
      result: "A live tool that explains code in real time.",
      stack: ["Python", "Flask", "REST API", "Gemini API", "JavaScript"],
      live: "https://codeguardian-ai-22r6.onrender.com/", github: "https://github.com/Hariharan23C/CodeGuardian-AI", image: "" },
    { id: "translatorx", category: "Web", name: "TranslatorX",
      steps: ["Type the text and choose a language", "The Flask backend translates it", "Listen to the result or copy it"], tagline: "100+ languages", demo: "translate", status: "Live",
      summary: "Translate text across more than 100 languages, listen to it and copy it in one tap.",
      problem: "People need a quick way to translate text without clutter.",
      built: "A Flask translation backend with a JavaScript frontend that adds text-to-speech and one-tap copy.",
      result: "A public app that translates text across 100+ languages.",
      stack: ["Python", "Flask", "JavaScript", "Text-to-speech"],
      live: "https://translator-x.onrender.com/", github: "https://github.com/Hariharan23C/Translator-X", image: "" },
    { id: "skinscreen", category: "AI/ML", name: "Explainable AI Skin Disease Screening",
      steps: ["Take or upload a photo of the skin", "The image quality is rated Poor, Good or Excellent", "Poor images are retaken and Good images are enhanced first", "A MobileNetV2 deep learning model screens the image", "Grad-CAM and SHAP show what the model based its result on"],
      tagline: "Final-year team project", demo: "skin", status: "In progress",
      summary: "An AI-based online screening system that checks a skin photo and explains its result.",
      problem: "A screening result is hard to trust when you cannot see why the model gave it.",
      built: "Our four-member team is building it. The design covers image quality checks, a MobileNetV2 model, visual explanations, and guidance on risk and whether to see a doctor. It is a screening aid, not a diagnosis.",
      result: "In development as my final-year project.",
      stack: ["Deep learning", "MobileNetV2", "Grad-CAM", "SHAP"], live: "", github: "", image: "" },
    { id: "inflation", category: "AI/ML", name: "Inflation Forecasting Engine",
      steps: ["Gather indicators such as grocery prices, bank transactions, unemployment and crude oil", "Explore the data", "Show the forecast on a dashboard (in development)"], tagline: "AI/ML internship at Anudip Foundation", demo: "forecast", status: "In progress",
      summary: "A website that studies economic indicators to forecast inflation.",
      problem: "Inflation depends on many connected indicators that are hard to see together.",
      built: "With a team, I work on exploratory data analysis and the dashboard design.",
      result: "In development at Anudip Foundation.",
      stack: ["Python", "Data analysis", "Dashboard UI"], live: "", github: "", image: "" }
  ],

  experience: [
    { role: "AI/ML Intern", org: "Anudip Foundation", period: "Dec 2026 to present",
      text: "Exploratory data analysis and dashboard design for the Inflation Forecasting Engine." },
    { role: "Cyber Security Intern", org: "Prompt Infotech, Coimbatore", period: "Dec 2025 to Jan 2026",
      text: "Cybersecurity fundamentals, networking concepts and security best practices." },
    { role: "MERN Stack Intern", org: "App Innovation Technologies Pvt. Ltd.", period: "01 Jul 2025 – 07 Jul 2025",
      text: "Successfully completed a MERN Stack internship, contributing to development work and demonstrating professionalism, dedication and technical skills." }
  ],

  /* [name, level, roles]   level 3 = used in projects, 2 = working knowledge, 1 = learning */
  levels: { 3: "used in my projects", 2: "working knowledge", 1: "basic knowledge" },
  skills: [
    { group: "Languages", items: [["Python",1,["ai","web","data","sec"]],["JavaScript",1,["web"]],["SQL",1,["data","web"]],["Java",1,[]]] },
    { group: "AI, Generative AI and LLMs", items: [["Generative AI concepts",2,["ai"]],["Working with LLM tools: ChatGPT, Claude, Gemini and DeepSeek",2,["ai"]],["Google Gemini API",2,["ai"]],["Exploratory data analysis",1,["ai","data"]]] },
    { group: "Security", items: [["Security fundamentals",2,["sec"]],["Computer networks",2,["sec"]]] },
    { group: "Web and APIs", items: [["Flask",3,["web","ai"]],["REST API design",3,["web"]],["HTML",3,["web"]],["CSS",3,["web"]],["React",2,["web"]],["Node.js and Express",2,["web"]]] },
    { group: "Databases", items: [["SQLite",3,["web","data"]],["MySQL",2,["web","data"]]] },
    { group: "Tools", items: [["Git and GitHub",3,[]],["VS Code",3,[]],["Render",3,["web"]],["Microsoft Office",3,["data"]]] }
  ]
};
