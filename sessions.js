/*
  GUEST SPEAKER ARCADE — CONTENT FILE
  One entry per guest speaker session. To add a session: change status to "live" and fill in
  title, speaker, date, recap (key takeaways), reflection and games.

  Game types (see script.js for details):
    quiz  — items: [{ q, options: [..], answer: index (0 = first), why }]
    pick  — choices: [{ label, sub }], items: [{ prompt, answer: index into choices, why }]
    order — steps: [{ text, tag }] written in the correct order (the game shuffles them)
    match — pairs: [{ term, def }]
*/
window.ARCADE_SESSIONS = [
  /* ------------------------------------------------------------------ */
  {
    id: 1,
    status: "live",
    title: "Vibe Coding",
    speaker: "LaunchLab",
    role: "Yibo, Nirvan & Rishabh on building with Claude Design, Claude Code, GitHub and Vercel",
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
    reflection:
`Before this session I assumed building a website meant learning to code first. What changed for me was seeing the work as a chain of tools, each with one job: Claude Design for the look, Claude Code for the build, GitHub to keep every version, and Vercel to put it online.

The slide I keep coming back to is the "bad prompt" one, because it was almost exactly how I would have asked. Writing the role, goal, audience and expected output first felt slow, but it is the same discipline as writing a brief during my PR internship. A vague request gets a vague result, from people and from AI.

This site is my own proof of the session: a marketer can now ship a working product, not only a mock-up.`,
    games: [
      {
        key: "ship", type: "order", tag: "Workflow", name: "Ship It",
        blurb: "Order the steps from idea to live site",
        how: "Tap the steps in the order you'd do them, from a design idea to a live Vercel link.",
        outro: "Design, build, push, deploy. Once Vercel is connected, every push updates the live site.",
        steps: [
          { text: "Describe the look you want in Claude Design", tag: "Design" },
          { text: "Share → “Handoff to Claude Code…”", tag: "Design" },
          { text: "Claude Code builds index.html, styles.css and script.js", tag: "Build" },
          { text: "Create a new public repository on github.com", tag: "GitHub" },
          { text: "Ask Claude Code to commit everything and push it to the repo", tag: "GitHub" },
          { text: "Sign in to vercel.com with GitHub and import the repo", tag: "Vercel" },
          { text: "Click Deploy and get a live public link", tag: "Vercel" },
          { text: "Push a fix later: Vercel redeploys on its own", tag: "Vercel" }
        ]
      },
      {
        key: "files", type: "pick", tag: "File types", name: "Which File?",
        blurb: "HTML, CSS or JS for each change",
        how: "Each card is a change someone wants on their site. Pick the file you'd open to make it.",
        cardLabel: "Change request",
        outro: "index.html is what people read, styles.css is how it looks, script.js is what it does.",
        choices: [
          { label: "index.html", sub: "words & structure" },
          { label: "styles.css", sub: "the look" },
          { label: "script.js", sub: "the behaviour" }
        ],
        items: [
          { prompt: "Rename the main button from “Play” to “Start game”.", answer: 0, why: "The words on the page live in index.html." },
          { prompt: "Make the session tabs violet instead of black.", answer: 1, why: "Colours are part of the look: styles.css." },
          { prompt: "Show a score that goes up when you answer correctly.", answer: 2, why: "Reacting to a click and counting is behaviour: script.js." },
          { prompt: "Add a footer with a link to the GitHub repository.", answer: 0, why: "A new element on the page is structure: index.html." },
          { prompt: "Use a rounder font for every heading.", answer: 1, why: "Fonts are styling: styles.css." },
          { prompt: "Put the game cards in one column on a phone.", answer: 1, why: "How the layout changes on small screens is styles.css." },
          { prompt: "Shuffle the answer options each time a game starts.", answer: 2, why: "Code that runs and changes the order is script.js." },
          { prompt: "Remember which games are cleared after a refresh.", answer: 2, why: "Saving progress in the browser is behaviour: script.js." }
        ]
      },
      {
        key: "git", type: "pick", tag: "GitHub", name: "Git Moves",
        blurb: "Fork, clone, commit, push, PR or merge",
        how: "Read each moment from a real project and pick the Git move that fits.",
        cardLabel: "Moment",
        outro: "Most Git actions just move your work between two copies: your computer and GitHub.",
        choices: [
          { label: "Fork" }, { label: "Clone" }, { label: "Commit" },
          { label: "Push" }, { label: "Pull request" }, { label: "Merge" }
        ],
        items: [
          { prompt: "A classmate shares a starter repo. You want your own copy on your GitHub account without touching theirs.", answer: 0, why: "Fork makes your own copy of someone else's repo, on GitHub." },
          { prompt: "You want the repo's files on your laptop so you can edit them.", answer: 1, why: "Clone copies a repo from GitHub down to your computer." },
          { prompt: "You rewrote the homepage headline. Save a snapshot with the note “New headline”.", answer: 2, why: "A commit saves a snapshot with a message, on your computer only." },
          { prompt: "Your teammate can't see your new headline on GitHub. What did you forget?", answer: 3, why: "Push sends your saved commits up to GitHub." },
          { prompt: "Group project: you want teammates to review your changes before they go in.", answer: 4, why: "A pull request proposes changes so others can comment and approve." },
          { prompt: "Your teammate approved the pull request. Combine it into the main version.", answer: 5, why: "Merge adds the approved changes to the main project." },
          { prompt: "Solo project connected to Vercel. You've committed a fix. Which move updates the live site?", answer: 3, why: "Vercel watches the repo, so every push triggers a new deploy." }
        ]
      },
      {
        key: "backend", type: "pick", tag: "Backends", name: "Can the Site Do It Alone?",
        blurb: "Spot what needs Supabase or an API",
        how: "Can a plain HTML/CSS/JS site do this by itself, or does it need a backend like Supabase or a live API?",
        cardLabel: "Feature",
        outro: "A static site forgets everyone and only knows its own files. Users, saved data and live info need another computer.",
        choices: [
          { label: "Site does it alone", sub: "HTML, CSS and JS in your files" },
          { label: "Needs a backend or API", sub: "Supabase, logins, live data" }
        ],
        items: [
          { prompt: "Show the list of guest speakers you typed into the page.", answer: 0, why: "It's already in your files, so the site can show it by itself." },
          { prompt: "Let classmates create an account and log in.", answer: 1, why: "Sign-up adds a row to a user table on another computer: that's Supabase auth." },
          { prompt: "Show a class leaderboard with everyone's scores.", answer: 1, why: "Other people's scores have to be stored on a server." },
          { prompt: "Shuffle quiz questions and show your score at the end.", answer: 0, why: "Scoring in the moment is just script.js." },
          { prompt: "Show today's weather in Singapore.", answer: 1, why: "A site only knows its own files. Live data comes from an API." },
          { prompt: "Change a card's colour when you hover over it.", answer: 0, why: "That's styles.css. No other computer is involved." },
          { prompt: "Save a sign-up form so the organiser can read it next week.", answer: 1, why: "Keeping data for later needs a database." },
          { prompt: "Open a pop-up with a speaker's bio when you click their name.", answer: 0, why: "The bio is in your files and script.js shows it." }
        ]
      },
      {
        key: "quiz", type: "quiz", tag: "Recap", name: "Quick Quiz",
        blurb: "7 questions on the whole session",
        how: "Seven questions across the whole session.",
        items: [
          { q: "What is the right order of the vibe coding workflow?",
            options: ["Build → Design → Deploy", "Design → Build → Deploy", "Deploy → Design → Build", "Design → Deploy → Build"],
            answer: 1, why: "First you design (Claude Design), then you build (Claude Code), then you deploy (Vercel or tiiny.host)." },
          { q: "You just made a commit. Where are your changes now?",
            options: ["Live on the website", "On GitHub, waiting for review", "Saved locally on your computer", "Deleted until you push"],
            answer: 2, why: "A commit saves a snapshot locally. Nothing reaches GitHub until you push." },
          { q: "What does Vercel do once it is connected to your GitHub repository?",
            options: ["Turns the code into a live site and redeploys on every push", "Stores a backup of your code", "Reviews your pull requests", "Writes the code for you"],
            answer: 0, why: "GitHub stores the code. Vercel turns it into a live site and redeploys each time you push." },
          { q: "What are GitHub's three jobs, according to the session?",
            options: ["Design, Build, Deploy", "Store, Share, Collaborate", "Fork, Clone, Merge", "Host, Sell, Track"],
            answer: 1, why: "GitHub stores your files and history, lets you share them, and lets a team collaborate." },
          { q: "In Claude Design, where do you find “Handoff to Claude Code…”?",
            options: ["In the Share menu", "In the chat box", "In GitHub settings", "On Vercel's dashboard"],
            answer: 0, why: "Open Share in the top right; the handoff option sits among the export options." },
          { q: "Your site needs users to log in and save their data. What do you add?",
            options: ["A second index.html", "More commits", "Supabase", "A fork of the repository"],
            answer: 2, why: "Supabase adds login and a database, which a static site can't do alone." },
          { q: "Which of these is NOT an ingredient of a good prompt?",
            options: ["Role and goal", "Audience and pages", "Style and expected output", "The number of lines of code"],
            answer: 3, why: "Good prompts include role, goal, audience, pages, style and expected output." }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 2,
    status: "live",
    title: "Building an AI Marketing Team",
    speaker: "Nick Goh, Yellow Pages",
    role: "CMO, Yellow Pages Singapore · CEO, INSPIRO Consulting",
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
    reflection:
`Nick's session made "AI in marketing" concrete for me. Instead of one chatbot doing everything, he split the work into roles the way an agency would, and gave each role one skill and one clear output.

What struck me most was step 4 of the handoff chain: a person still approves the strategy before anything is produced. The LV Terra case also showed where AI should stop. Unverified material claims stayed marked [to verify], and Claude declined to put a real ambassador's face on a generated model. In luxury, where trust and heritage are the product, that restraint matters as much as speed.

The creative scores were humbling too. The pretty desert shot lost to a simple hand on the clasp, because the second image actually showed the idea. I want to build a small brief-to-review chain like this for my own projects.`,
    games: [
      {
        key: "chain", type: "order", tag: "Workflow", name: "Build the Handoff Chain",
        blurb: "Put the AI team in the right order",
        how: "Tap the steps in the order Nick's AI marketing team works, from the brief email to sign-off.",
        outro: "Brief, check, strategy, human approval, then production and review. Each step hands a clear output to the next.",
        steps: [
          { text: "A “Marketing Brief” email arrives and the scheduled task picks it up", tag: "Trigger" },
          { text: "Brief Writer drafts the brief from the Project context", tag: "Planning" },
          { text: "Brief Validator critiques it in a fresh chat and lists the top fixes", tag: "Planning" },
          { text: "Strategist digests the validated brief and shapes the Big Idea", tag: "Planning" },
          { text: "You approve it and save it to the knowledge base", tag: "Human" },
          { text: "Designer and Copywriter create key visuals and channel copy", tag: "Production" },
          { text: "Reviewer checks brand voice and gives sign-off", tag: "Production" }
        ]
      },
      {
        key: "roles", type: "pick", tag: "Team roles", name: "Who's On It?",
        blurb: "Hand each task to the right team member",
        how: "Each card is a task on the LV Terra campaign. Pick who on the AI team handles it.",
        cardLabel: "Task",
        outro: "Every role has one job and one output, so the next role always knows what it is working from.",
        choices: [
          { label: "Brief Writer" }, { label: "Brief Validator" }, { label: "Strategist" },
          { label: "Designer" }, { label: "Copywriter" }, { label: "Reviewer" }, { label: "You (human)" }
        ],
        items: [
          { prompt: "Turn the client's goal, audience, budget and timing into a first draft brief.", answer: 0, why: "The Brief Writer drafts the brief from Project context." },
          { prompt: "Open a new chat and check the brief's objective, audience, message and metric.", answer: 1, why: "The Validator reviews with fresh eyes and returns a verdict plus top fixes." },
          { prompt: "Write a Big Idea one-pager: “Nothing to Explain”.", answer: 2, why: "The Strategist digests the validated brief and develops the Big Idea." },
          { prompt: "Generate key visual concepts through the Higgsfield connector.", answer: 3, why: "The Designer / Art Director creates KVs, using connectors like Higgsfield." },
          { prompt: "Write the Instagram caption, Story frames and hashtags.", answer: 4, why: "The Copywriter adapts the messaging hierarchy for each channel." },
          { prompt: "Check that the final post sounds like Louis Vuitton and delivers the Big Idea.", answer: 5, why: "The Reviewer checks brand voice and gives edits and sign-off." },
          { prompt: "Approve the strategy and save it to the knowledge base.", answer: 6, why: "Step 4 is a person. Nothing goes into production without human approval." },
          { prompt: "Build the core promise, supporting messages and proof points.", answer: 4, why: "The messaging hierarchy is the Copywriter's work." }
        ]
      },
      {
        key: "verify", type: "pick", tag: "Guardrails", name: "Publish or Hold?",
        blurb: "Spot what still needs checking",
        how: "Can this line or asset go out as it is, or must it be held until someone verifies it or signs it off?",
        cardLabel: "Copy or asset",
        outro: "AI can draft fast, but claims, likenesses and placeholders need a person to check them before anything is published.",
        choices: [
          { label: "Ready to publish", sub: "sourced and safe" },
          { label: "Hold", sub: "needs verification or sign-off" }
        ],
        items: [
          { prompt: "Call to action: “Discover Terra at the link in bio.”", answer: 0, why: "A plain call to action makes no claim that needs checking." },
          { prompt: "“Made with up to 90% recycled material.”", answer: 1, why: "That figure came from press coverage of another LV product. It can't be reused for Terra." },
          { prompt: "Heritage line: “The craft the Maison has refined since 1854.”", answer: 0, why: "1854 comes from the brand guide, an approved source." },
          { prompt: "Swap a real LV ambassador's face onto the AI-generated model.", answer: 1, why: "It would imply an endorsement she never gave. Use a fictional model or properly licensed photos." },
          { prompt: "“Terra uses plant-based leather alternatives.” (No percentage or certification supplied yet.)", answer: 1, why: "Environmental credentials are hypothetical until substantiated, so they stay marked [to verify]." },
          { prompt: "Alt text describing what is in the image.", answer: 0, why: "Describing the picture is accessibility copy, not a claim." },
          { prompt: "Hashtags: #LouisVuitton #Terra #[LV ambassador]", answer: 1, why: "The bracketed tag is still a placeholder. Fill it or remove it first." },
          { prompt: "Headline: “Nothing to explain.”", answer: 0, why: "It's the approved Big Idea and makes no factual claim." }
        ]
      },
      {
        key: "quiz", type: "quiz", tag: "Recap", name: "Quick Quiz",
        blurb: "7 questions on the whole session",
        how: "Seven questions across the whole session.",
        items: [
          { q: "In Nick Goh's handoff chain, what does the Brief Validator do?",
            options: ["Writes the first draft of the brief", "Critiques the brief in a fresh chat and lists the top fixes", "Creates the key visuals", "Posts the campaign on Instagram"],
            answer: 1, why: "The Validator checks objective, audience, message and metric, and gives a verdict plus top fixes." },
          { q: "Why does the Brief Validator work in a new chat?",
            options: ["New chats are cheaper", "So it is not biased by the conversation that wrote the brief", "Because skills only run in new chats", "To keep the brief secret"],
            answer: 1, why: "A fresh chat gives fresh eyes: the reviewer isn't influenced by the reasoning that produced the draft." },
          { q: "What started the Marketing Brief Builder automatically each day?",
            options: ["A Slack message", "A scheduled task that checks the inbox for a 'Marketing Brief' email", "A new GitHub push", "A calendar invite"],
            answer: 1, why: "A daily scheduled task finds the latest 'Marketing Brief' email and runs the skill on it." },
          { q: "What was the Big Idea for the fictional Louis Vuitton Terra launch?",
            options: ["Save the Planet in Style", "Nothing to Explain", "Green is the New Black", "Made in Singapore"],
            answer: 1, why: "She doesn't want a sustainable bag; she wants a bag she never has to justify." },
          { q: "Which three agency lenses did the Creative Review Scorer use?",
            options: ["WPP, Publicis, Omnicom", "BBH, Ogilvy, McCann", "Meta, TikTok, Google", "Effie, Cannes, D&AD"],
            answer: 1, why: "Each piece got a BBH, Ogilvy and McCann score, plus strengths, weaknesses and one suggestion." },
          { q: "The Instagram Story scored 5.7/10. How did the single feed post do?",
            options: ["It scored higher, 7.2/10", "It scored lower, 4.3/10", "Both scored the same", "It wasn't scored"],
            answer: 1, why: "The Story sequenced the idea and had a real craft frame; the post was one pretty but generic image." },
          { q: "Why did the “hand on the clasp” visual score higher than the desert shot?",
            options: ["It used a celebrity", "It showed the idea in the picture: desire and craft, with no caption needed", "It had more text", "It was shot in a real boutique"],
            answer: 1, why: "In the desert post the idea lived only in the headline. The clasp shot made desire and craft visible." }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 3,
    status: "live",
    title: "LinkedIn in the Era of LLMs: from SEO to GEO",
    speaker: "Cindy Leong, LinkedIn",
    role: "Head of Scaled Agency Development, APAC",
    date: "13 Nov 2026",
    recap: [
      "LinkedIn is the world's largest professional network: 1 billion+ members, including executives from every Fortune 500 company",
      "Four revenue lines: Talent Solutions, Marketing Solutions, Sales Solutions and Premium Subscriptions",
      "Cindy Leong leads LinkedIn's Scaled Agency team in APAC, helping independent agencies build their skills and drive value for clients on LinkedIn",
      "SEO to GEO: SEO helps you rank in search results; GEO (generative engine optimisation) helps your brand get found and cited in answers written by LLMs such as ChatGPT, Gemini and Perplexity",
      "LinkedIn targets people by professional identity: job title, industry, company size and professional interests, which suits B2B and career-driven campaigns",
      "Campaign Manager estimates audience size as you build: location comes first, 300 members is the minimum to serve, 50,000+ is recommended",
      "Ad formats: Sponsored Content, Thought Leader Ads, Lead Gen Forms (leads without leaving LinkedIn) and Message Ads; the Insight Tag tracks conversions and Accelerate uses AI to build and optimise campaigns"
    ],
    reflection:
`I used to think of LinkedIn as a place for CVs and job posts. Cindy's session showed it as a media platform where a B2B brand can reach people by job title, industry and company size, which no consumer platform does as precisely.

The idea that stayed with me is the move from SEO to GEO. If more people ask an AI assistant instead of typing into a search bar, a brand also has to be the source those answers quote. That rewards clear, credible expert content over keyword tricks, and it makes thought leadership from real employees more valuable, not less.

It also made me look at my own profile differently. As someone aiming for brand marketing in APAC, I want my experience and posts written so that both a recruiter and an AI can understand what I do.`,
    games: [
      {
        key: "seo-geo", type: "pick", tag: "Search", name: "SEO or GEO?",
        blurb: "Search ranking or AI answers?",
        how: "Is each goal or tactic about ranking in search results (SEO) or being found and cited in AI-generated answers (GEO)?",
        cardLabel: "Goal or tactic",
        outro: "SEO wins the results page. GEO wins the answer an AI assistant writes. Brands now need both.",
        choices: [
          { label: "SEO", sub: "rank in search results" },
          { label: "GEO", sub: "get cited in AI answers" }
        ],
        items: [
          { prompt: "Reach page one of Google for “B2B CRM software”.", answer: 0, why: "Ranking on a results page is classic SEO." },
          { prompt: "Get your brand named when someone asks ChatGPT “Which CRM suits a small agency?”", answer: 1, why: "Being part of an AI assistant's answer is what GEO aims for." },
          { prompt: "Research keywords and write better page titles and meta descriptions.", answer: 0, why: "Keywords and meta tags help pages rank in search engines." },
          { prompt: "Be cited as a source in a Perplexity answer.", answer: 1, why: "GEO is about being the source an LLM quotes and links to." },
          { prompt: "Earn backlinks from other sites to raise your domain's ranking.", answer: 0, why: "Backlinks are a traditional ranking signal for search engines." },
          { prompt: "Publish clear, factual expert answers that an AI can summarise and credit.", answer: 1, why: "Content that is easy to quote and attribute is more likely to appear in generated answers." },
          { prompt: "Win more clicks from the search results page.", answer: 0, why: "Click-through from the results page is an SEO metric." },
          { prompt: "Appear inside Google's AI-generated summary above the results.", answer: 1, why: "That summary is written by a generative model, so it's a GEO goal." }
        ]
      },
      {
        key: "format", type: "pick", tag: "Ad formats", name: "Pick the Format",
        blurb: "Match each brief to a LinkedIn ad",
        how: "Each card is a campaign need. Pick the LinkedIn ad format that fits best.",
        cardLabel: "Campaign need",
        outro: "Feed reach, a trusted voice, in-platform leads or a direct message: each format does one job well.",
        choices: [
          { label: "Sponsored Content", sub: "brand posts in the feed" },
          { label: "Thought Leader Ads", sub: "boost an employee's post" },
          { label: "Lead Gen Forms", sub: "leads without leaving LinkedIn" },
          { label: "Message Ads", sub: "direct to the inbox" }
        ],
        items: [
          { prompt: "Your CEO wrote a post about AI in HR. Boost it exactly as she wrote it.", answer: 1, why: "Thought Leader Ads promote a person's own post, not the company page." },
          { prompt: "Collect webinar sign-ups without sending people to a landing page.", answer: 2, why: "Lead Gen Forms capture details inside LinkedIn, pre-filled from the profile." },
          { prompt: "Send a personal event invite to 2,000 targeted HR directors.", answer: 3, why: "Message Ads land in members' LinkedIn inboxes." },
          { prompt: "Put the company page's new case-study post in front of IT managers.", answer: 0, why: "Sponsored Content promotes a brand's post in the feed." },
          { prompt: "Get demo requests from finance leads with as little friction as possible.", answer: 2, why: "A pre-filled form inside LinkedIn removes the extra step of a website visit." },
          { prompt: "Amplify an engineer's post about team culture to attract talent.", answer: 1, why: "Employee voices feel more credible than a brand post." },
          { prompt: "Run a brand video in the feed of marketing managers in Singapore.", answer: 0, why: "Video in the feed is Sponsored Content." },
          { prompt: "Offer a free conference pass in a one-to-one message.", answer: 3, why: "A direct, personal offer suits Message Ads." }
        ]
      },
      {
        key: "serve", type: "pick", tag: "Audience size", name: "Will It Serve?",
        blurb: "Read Campaign Manager's estimate",
        how: "Campaign Manager shows an estimated audience as you build. Will this campaign serve, and is it big enough?",
        cardLabel: "Audience estimate",
        outro: "Under 300 won't serve. It can run from 300, but LinkedIn recommends 50,000+ so the AI has room to optimise.",
        choices: [
          { label: "Won't serve", sub: "under 300" },
          { label: "Serves, but small", sub: "300 to 49,999" },
          { label: "Recommended", sub: "50,000+" }
        ],
        items: [
          { prompt: "CFOs at fintech start-ups in Singapore: about 180 members.", answer: 0, why: "Below 300 the campaign can't run. Widen the titles or the location." },
          { prompt: "Marketing managers in Singapore: about 62,000 members.", answer: 2, why: "Above 50,000, the recommended size." },
          { prompt: "HR directors at companies of 1,000+ staff in Malaysia: about 4,800 members.", answer: 1, why: "It will serve, but it is under the recommended 50,000." },
          { prompt: "Software engineers across APAC: about 2.1 million members.", answer: 2, why: "Well above the recommended size." },
          { prompt: "Heads of procurement at logistics firms in Vietnam: about 120 members.", answer: 0, why: "Too small to serve. Add related job titles or nearby markets." },
          { prompt: "Luxury retail store managers in Singapore: about 950 members.", answer: 1, why: "Above the 300 minimum, but small." },
          { prompt: "IT decision-makers in Australia: about 310,000 members.", answer: 2, why: "Comfortably above 50,000." },
          { prompt: "Brand managers in beauty companies in Hong Kong: about 2,300 members.", answer: 1, why: "It serves, but it's far below the recommended size." }
        ]
      },
      {
        key: "quiz", type: "quiz", tag: "Recap", name: "Quick Quiz",
        blurb: "7 questions on the whole session",
        how: "Seven questions across the whole session.",
        items: [
          { q: "What was the theme of Cindy Leong's talk?",
            options: ["From TV to TikTok", "From SEO to GEO", "From B2C to D2C", "From cookies to clean rooms"],
            answer: 1, why: "The talk was “LinkedIn in the Era of LLMs: from SEO to GEO”." },
          { q: "What does GEO aim for that classic SEO does not?",
            options: ["Ranking higher in Google's blue links", "Getting your brand found and cited in AI-generated answers", "Lower cost per click", "More followers on a company page"],
            answer: 1, why: "SEO targets search rankings. GEO targets the answers written by LLMs like ChatGPT, Gemini and Perplexity." },
          { q: "Which of these is NOT one of LinkedIn's revenue lines?",
            options: ["Talent Solutions", "Marketing Solutions", "Sales Solutions", "Retail Media Solutions"],
            answer: 3, why: "LinkedIn earns from Talent, Marketing and Sales Solutions, plus Premium Subscriptions." },
          { q: "What does Cindy Leong's Scaled Agency team focus on?",
            options: ["Selling Premium subscriptions to students", "Helping independent agencies in APAC", "Moderating LinkedIn content", "Building LinkedIn's AI models"],
            answer: 1, why: "Her team builds independent agencies' capabilities so they can drive value for clients on LinkedIn." },
          { q: "Which targeting makes LinkedIn especially strong for B2B campaigns?",
            options: ["Music taste and hashtags", "Job title, industry, company size and professional interests", "Recent purchases on the platform", "Phone model and app usage"],
            answer: 1, why: "LinkedIn targets people by professional identity, which is what B2B campaigns need." },
          { q: "In Campaign Manager, which setting must you choose first?",
            options: ["Budget", "Ad format", "Location", "Job title"],
            answer: 2, why: "Location is required, so set it before adding other targeting." },
          { q: "What does the LinkedIn Insight Tag do?",
            options: ["Writes ad copy with AI", "Tracks leads and conversions from your ads", "Verifies company pages", "Translates posts"],
            answer: 1, why: "It's LinkedIn's tracking pixel for leads and conversions." }
        ]
      }
    ]
  },

  { id: 4, status: "soon" },
  { id: 5, status: "soon" },
  { id: 6, status: "soon" }
];
