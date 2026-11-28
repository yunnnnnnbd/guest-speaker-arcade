/*
  GUEST SPEAKER ARCADE — CONTENT FILE
  To add a session: find its entry below, change status to "live",
  and fill in title, speaker, date, recap and the three games.
  quiz:  { q, options: [..], answer: index of correct option (0 = first), why }
  match: { term, def }
  tf:    { statement, answer: true/false, why }
*/
window.ARCADE_SESSIONS = [
  {
    id: 1,
    status: "live",
    title: "Vibe Coding",
    speaker: "LaunchLab",
    date: "9 Oct 2026",
    recap: [
      "Workflow: Design (Claude Design) → Build (Claude Code) → Deploy (Vercel / tiiny.host)",
      "GitHub: Store, Share, Collaborate. Terms: Fork, Clone, Commit, Push, Pull Request, Merge",
      "Commit saves locally, Push sends to GitHub; Push = no review, PR = team review",
      "GitHub stores code; Vercel turns it into a live site and redeploys on every push",
      "index.html = content, styles.css = look, script.js = behaviour",
      "Limits of a static site: it forgets users and only knows its own files; Supabase adds login and a database",
      "Good prompts include role, goal, audience, pages, style and expected output"
    ],
    games: {
      quiz: [
        { q: "What is the right order of the vibe coding workflow?",
          options: ["Build → Design → Deploy", "Design → Build → Deploy", "Deploy → Design → Build", "Design → Deploy → Build"],
          answer: 1,
          why: "First you design (Claude Design), then you build (Claude Code), then you deploy (Vercel or tiiny.host)." },
        { q: "You just made a commit. Where are your changes now?",
          options: ["Live on the website", "On GitHub, waiting for review", "Saved locally on your computer", "Deleted until you push"],
          answer: 2,
          why: "A commit saves a snapshot locally. Nothing reaches GitHub until you push." },
        { q: "You want a teammate to check your changes before they go into the main project. What do you open?",
          options: ["A Push", "A Fork", "A Clone", "A Pull Request"],
          answer: 3,
          why: "A Push goes straight in with no review. A Pull Request asks the team to review first." },
        { q: "What does Vercel do once it is connected to your GitHub repository?",
          options: ["Turns the code into a live site and redeploys on every push", "Stores a backup of your code", "Reviews your pull requests", "Writes the code for you"],
          answer: 0,
          why: "GitHub stores the code. Vercel turns it into a live site and redeploys automatically each time you push." },
        { q: "You want to change the colours and fonts of your site. Which file do you edit?",
          options: ["index.html", "styles.css", "script.js", "README.md"],
          answer: 1,
          why: "index.html is the content, styles.css is the look, script.js is the behaviour." },
        { q: "Your site needs users to log in and save their data. What do you add?",
          options: ["A second index.html", "More commits", "Supabase", "A fork of the repository"],
          answer: 2,
          why: "A static site forgets users and only knows its own files. Supabase adds login and a database." },
        { q: "Which of these is NOT one of the ingredients of a good prompt?",
          options: ["Role and goal", "Audience and pages", "Style and expected output", "The number of lines of code"],
          answer: 3,
          why: "Good prompts include role, goal, audience, pages, style and expected output." }
      ],
      match: [
        { term: "Fork", def: "Make your own copy of someone else's repository on GitHub" },
        { term: "Clone", def: "Download a repository from GitHub to your computer" },
        { term: "Commit", def: "Save a snapshot of your changes locally" },
        { term: "Push", def: "Send your local commits to GitHub, with no review" },
        { term: "Pull Request", def: "Ask the team to review your changes before they are added" },
        { term: "Merge", def: "Combine approved changes into the main project" }
      ],
      tf: [
        { statement: "Pushing to GitHub means your teammates review your code first.", answer: false,
          why: "Push = no review. A Pull Request is what triggers a team review." },
        { statement: "A commit immediately updates the code on GitHub.", answer: false,
          why: "A commit only saves locally. You need to push to send it to GitHub." },
        { statement: "Once Vercel is connected, every push redeploys the live site.", answer: true,
          why: "Vercel watches your GitHub repository and redeploys on every push." },
        { statement: "script.js controls how the page looks.", answer: false,
          why: "styles.css controls the look. script.js controls the behaviour." },
        { statement: "GitHub's three jobs are to Store, Share and Collaborate.", answer: true,
          why: "GitHub stores your code, lets you share it, and lets a team collaborate on it." },
        { statement: "A static site can remember a user between visits on its own.", answer: false,
          why: "A static site forgets users. You need something like Supabase for login and a database." },
        { statement: "A good prompt should state the audience and the expected output.", answer: true,
          why: "Role, goal, audience, pages, style and expected output all belong in a good prompt." }
      ]
    }
  },
  {
    id: 2,
    status: "live",
    title: "Building an AI Marketing Team",
    speaker: "Nick Goh, Yellow Pages",
    date: "30 Oct 2026",
    recap: [
      "A lite agentic workflow: each marketing role becomes a Claude skill, working inside one Claude Project that holds the brand context",
      "Planning team: Brief Writer drafts the brief → Brief Validator critiques it in a fresh chat → Strategist turns it into a Big Idea one-pager",
      "Production team: Designer / Art Director makes key visuals (via connectors like Higgsfield) → Copywriter builds the messaging hierarchy per channel → Reviewer checks brand voice and signs off",
      "Step 4 of the handoff chain is you: a human approves the work and saves it to the knowledge base before production starts",
      "The email trigger: a scheduled task checks the inbox for a 'Marketing Brief' email every day and runs the Brief Builder skill on it",
      "Case: Louis Vuitton Terra (fictional), Singapore launch, S$300,000. Big Idea: 'Nothing to Explain', a bag she never has to justify",
      "Messaging hierarchy: core promise → supporting messages → proof points → call to action. Unverified claims stay marked [to verify]",
      "The Creative Review Scorer rates work against the brief through BBH, Ogilvy and McCann lenses. The image must show the idea, not only the headline"
    ],
    games: {
      quiz: [
        { q: "In Nick Goh's handoff chain, what does the Brief Validator do?",
          options: ["Writes the first draft of the brief", "Critiques the brief in a fresh chat and lists the top fixes", "Creates the key visuals", "Posts the campaign on Instagram"],
          answer: 1,
          why: "The Validator reads the brief with fresh eyes in a new chat, checks objective, audience, message and metric, and gives a verdict plus top fixes." },
        { q: "Why does the Brief Validator work in a new chat?",
          options: ["New chats are cheaper", "So it is not biased by the conversation that wrote the brief", "Because skills only run in new chats", "To keep the brief secret"],
          answer: 1,
          why: "A fresh chat gives 'fresh eyes': the reviewer is not influenced by the reasoning that produced the draft." },
        { q: "Which step in the six-step handoff chain belongs to a human?",
          options: ["Step 1: Brief Writer", "Step 3: Strategist", "Step 4: approve and save to the knowledge base", "Step 6: Reviewer"],
          answer: 2,
          why: "Step 4 is 'You': a person approves the strategy and saves it to the knowledge base before production begins." },
        { q: "What started the Marketing Brief Builder automatically each day?",
          options: ["A Slack message", "A scheduled task that checks the inbox for a 'Marketing Brief' email", "A new GitHub push", "A calendar invite"],
          answer: 1,
          why: "The email trigger: a daily scheduled task finds the latest 'Marketing Brief' email and runs the Brief Builder skill on it." },
        { q: "What was the Big Idea for the fictional Louis Vuitton Terra launch?",
          options: ["Save the Planet in Style", "Nothing to Explain", "Green is the New Black", "Made in Singapore"],
          answer: 1,
          why: "'Nothing to Explain': she doesn't want a sustainable bag, she wants a bag she never has to justify. Beauty is the reason to buy." },
        { q: "Which role builds the messaging hierarchy and adapts it per channel?",
          options: ["Strategist", "Designer / Art Director", "Copywriter", "Reviewer"],
          answer: 2,
          why: "The Copywriter builds the core promise, supporting messages and proof points, then adapts the copy for each platform." },
        { q: "The 'hand on the clasp' visual scored higher than the desert shot. Why?",
          options: ["It used a celebrity", "It showed the idea in the picture: desire and craft, with no caption needed", "It had more text", "It was shot in a real boutique"],
          answer: 1,
          why: "The desert post was pretty but generic, so the idea lived only in the headline. The clasp shot made desire and craft visible." }
      ],
      match: [
        { term: "Brief Writer", def: "Drafts the brief from Project context: goal, audience, budget, timing" },
        { term: "Brief Validator", def: "Checks objective, audience, message and metric, then lists top fixes" },
        { term: "Strategist", def: "Digests the validated brief and develops the Big Idea one-pager" },
        { term: "Designer / Art Director", def: "Creates key visual concepts using connectors such as Higgsfield" },
        { term: "Copywriter", def: "Builds the messaging hierarchy and channel-by-channel copy" },
        { term: "Reviewer", def: "Checks the work against brand voice and gives edits and sign-off" }
      ],
      tf: [
        { statement: "In this workflow, each AI 'team member' is a Claude skill working inside one Project.", answer: true,
          why: "Brief Builder, Brief Validator, Researcher Strategist, KV Concept Builder and the others are skills sharing the Project's context." },
        { statement: "The AI team can go straight from brief to final ads with no human approval.", answer: false,
          why: "Step 4 is a human: you approve the strategy and save it to the knowledge base before production." },
        { statement: "The Designer creates key visuals through connectors such as Higgsfield.", answer: true,
          why: "Connectors let Claude call image and video tools like Higgsfield to produce KV concepts." },
        { statement: "If a material claim isn't verified yet, the AI should invent a convincing figure.", answer: false,
          why: "Unverified claims stay marked [to verify]. Environmental credentials must be substantiated before anything is published." },
        { statement: "The Creative Review Scorer judged the work through BBH, Ogilvy and McCann lenses.", answer: true,
          why: "Each piece got three agency-style scores plus strengths, weaknesses and one suggestion." },
        { statement: "The 3-frame Instagram Story scored lower than the single feed post.", answer: false,
          why: "The Story scored 5.7/10 and the post 4.3/10: the Story sequenced the idea and had a real craft frame." },
        { statement: "The session opened with industry news about agencies merging and jobs shifting toward AI.", answer: true,
          why: "Headlines included WPP folding Ogilvy, VML and AKQA into one creative banner, and companies cutting jobs as investment shifts to AI." }
      ]
    }
  },
  {
    id: 3,
    status: "live",
    title: "LinkedIn in the Era of LLMs: from SEO to GEO",
    speaker: "Cindy Leong, LinkedIn",
    date: "13 Nov 2026",
    recap: [
      "LinkedIn is the world's largest professional network: 1 billion+ members, including executives from every Fortune 500 company",
      "Four revenue lines: Talent Solutions, Marketing Solutions, Sales Solutions and Premium Subscriptions",
      "Cindy Leong is Head of Scaled Agency Development, APAC: she leads the team that supports independent agencies so they can drive value for clients on LinkedIn",
      "SEO to GEO: SEO helps you rank in search results; GEO (generative engine optimisation) helps your brand get found and cited in answers written by LLMs such as ChatGPT, Gemini and Perplexity",
      "LinkedIn targets people by professional identity: job title, industry, company size and professional interests, which suits B2B and career-driven campaigns",
      "Campaign Manager estimates audience size as you build: location comes first, 300 members is the minimum to serve, 50,000+ is recommended",
      "Ad formats: Sponsored Content, Thought Leader Ads, Lead Gen Forms (leads without leaving LinkedIn) and Message Ads; the Insight Tag tracks conversions and Accelerate uses AI to build and optimise campaigns"
    ],
    games: {
      quiz: [
        { q: "What was the theme of Cindy Leong's talk?",
          options: ["From TV to TikTok", "From SEO to GEO", "From B2C to D2C", "From cookies to clean rooms"],
          answer: 1,
          why: "The talk was 'LinkedIn in the Era of LLMs: from SEO to GEO'." },
        { q: "What does GEO aim for that classic SEO does not?",
          options: ["Ranking higher in Google's blue links", "Getting your brand found and cited in AI-generated answers", "Lower cost per click", "More followers on a company page"],
          answer: 1,
          why: "SEO targets search-result rankings. GEO, generative engine optimisation, targets the answers written by LLMs like ChatGPT, Gemini and Perplexity." },
        { q: "Which of these is NOT one of LinkedIn's revenue lines?",
          options: ["Talent Solutions", "Marketing Solutions", "Sales Solutions", "Retail Media Solutions"],
          answer: 3,
          why: "LinkedIn earns from Talent Solutions, Marketing Solutions, Sales Solutions and Premium Subscriptions." },
        { q: "What does Cindy Leong's Scaled Agency team focus on?",
          options: ["Selling Premium subscriptions to students", "Empowering independent agencies in APAC", "Moderating LinkedIn content", "Building LinkedIn's AI models"],
          answer: 1,
          why: "As Head of Scaled Agency Development, APAC, she builds agencies' capabilities so they can drive value for their clients on LinkedIn." },
        { q: "Which targeting makes LinkedIn especially strong for B2B campaigns?",
          options: ["Music taste and hashtags", "Job title, industry, company size and professional interests", "Recent purchases on the platform", "Phone model and app usage"],
          answer: 1,
          why: "LinkedIn targets people by their professional identity, which is exactly what B2B and career-driven campaigns need." },
        { q: "In Campaign Manager, what is the minimum audience size needed for an ad to serve?",
          options: ["50", "300", "5,000", "1 million"],
          answer: 1,
          why: "300 members is the minimum to serve; 50,000+ is the recommended size." },
        { q: "You want leads without sending people off LinkedIn. Which format do you use?",
          options: ["Message Ads", "Thought Leader Ads", "Lead Gen Forms", "Sponsored Content"],
          answer: 2,
          why: "Lead Gen Forms capture contact details inside LinkedIn, pre-filled from the member's profile." }
      ],
      match: [
        { term: "SEO", def: "Optimising content to rank in search engine results" },
        { term: "GEO", def: "Optimising content to be found and cited in AI-generated answers" },
        { term: "Thought Leader Ads", def: "Promote an employee's or executive's own post in the feed" },
        { term: "Lead Gen Forms", def: "Capture leads without users leaving LinkedIn" },
        { term: "Insight Tag", def: "LinkedIn's pixel for tracking leads and conversions" },
        { term: "Accelerate", def: "LinkedIn's AI that builds and auto-optimises campaigns" }
      ],
      tf: [
        { statement: "LinkedIn has more than 1 billion members worldwide.", answer: true,
          why: "It is the world's largest professional network, with executives from every Fortune 500 company." },
        { statement: "LinkedIn makes all its money from advertising.", answer: false,
          why: "Revenue comes from four lines: Talent, Marketing and Sales Solutions, plus Premium Subscriptions." },
        { statement: "GEO is about being visible in answers written by AI assistants, not only in search rankings.", answer: true,
          why: "As people ask LLMs instead of searching, brands also need to be found and cited in AI-generated answers." },
        { statement: "Cindy Leong's team mainly works with large holding-company agencies.", answer: false,
          why: "Her Scaled Agency team in APAC focuses on empowering independent agencies." },
        { statement: "In Campaign Manager, you set location first because it is required.", answer: true,
          why: "Location is a required field, and the audience estimate updates as you add targeting." },
        { statement: "An audience of 5,000 members is the recommended size on LinkedIn.", answer: false,
          why: "5,000 can serve (the minimum is 300), but LinkedIn recommends 50,000+." },
        { statement: "LinkedIn is a natural fit for B2B campaigns because it targets by job title, industry and company size.", answer: true,
          why: "Professional targeting lets B2B brands reach decision-makers directly." }
      ]
    }
  },
  { id: 4, status: "soon" },
  { id: 5, status: "soon" },
  { id: 6, status: "soon" }
];
