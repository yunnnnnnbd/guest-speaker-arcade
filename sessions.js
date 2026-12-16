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
    title: "Connect & Influence Through LinkedIn",
    speaker: "Cindy Leong, LinkedIn",
    role: "Head of Scaled Agency Growth, APAC · LinkedIn Marketing Solutions",
    date: "13 Nov 2026",
    recap: [
      "LinkedIn has 1.3B+ members (427M+ in APAC, 5.5M in Singapore) and 71M companies. It grew from “the job site” to “the feed” to today's ecosystem of creators, video and executive thought leadership",
      "Its first-party data powers targeting by company, industry, size, job title, seniority, function and skills, plus account, contact, retargeting and predictive audiences",
      "B2B buying is slow and collective: the 95:5 rule (most buyers aren't in market today), 10.1-month journeys, buying groups of 6 (SMB) to 20+ (enterprise), and 40–60% of deals lost to indecision",
      "Four rules: fear of messing up beats fear of missing out; sell buyability, not capability; reach the hidden buyers in the whole group; let your customers sell for you",
      "Vendors are 20x more likely to be bought when the whole buying group knows them. After shortlisting, previous success (4x) and heavy recommendation (3x) beat a better product or a lower price",
      "Millennials and Gen Z now make up most B2B buyers. They expect ungated content, video and AI transparency",
      "GEO: 83% of AI-assisted searches end without a click and 94% of buying groups ask LLMs before talking to sales. LinkedIn is the #2 most cited domain in AI search and #1 for professional queries",
      "To get cited: structured, data-rich, original content (articles 800–1,200 words, posts 200–300), posted 2–3x a week by real experts with 3K+ followers and 10+ comments. Paid amplification powers the loop that earns citations"
    ],
    reflection:
`I came in thinking of LinkedIn as a place for CVs and job posts. Cindy showed it as the platform where professional decisions get made, and, more surprisingly, as one of the main sources AI assistants trust when they answer professional questions.

The rule that stayed with me is "sell buyability, not capability". The top reason buyers chose a vendor was feeling they could defend the decision if it went wrong. That changes how I think about B2B messaging: the job is to make the whole buying group feel safe and aligned, not to list more features.

The GEO part felt very practical. If 83% of AI-assisted searches end without a click, then being cited inside the answer is the new first page. Clear headings, real data, fresh long-form articles and credible people posting regularly are habits I can start with my own profile now, not only when I manage a brand.`,
    games: [
      {
        key: "rules", type: "pick", tag: "B2B buying", name: "Which Rule Is It?",
        blurb: "Match each moment to Cindy's 4 rules",
        how: "Each card is a moment in a B2B deal. Pick the rule from Cindy's talk that explains it.",
        cardLabel: "Deal moment",
        outro: "B2B buying is a group decision made under risk. Win the group's confidence, not just the expert's attention.",
        choices: [
          { label: "Rule 1", sub: "fear of messing up > FOMO" },
          { label: "Rule 2", sub: "sell buyability, not capability" },
          { label: "Rule 3", sub: "reach the hidden buyers" },
          { label: "Rule 4", sub: "let customers sell for you" }
        ],
        items: [
          { prompt: "No competitor won the deal. The buying group simply couldn't agree, and it stalled.", answer: 0, why: "Indecision is the enemy: about 40% of deals get stuck because the buyer group can't agree." },
          { prompt: "A CFO hesitates because a failed rollout would be blamed on her.", answer: 0, why: "Fear of messing up is stronger than fear of missing out." },
          { prompt: "Instead of listing 50 features, the campaign gives buyers a business case they can defend to their board.", answer: 1, why: "The top job to be done (34%) was feeling you could defend the decision if it went wrong." },
          { prompt: "Messaging focuses on helping the buyer group feel aligned and the decision feel easy.", answer: 1, why: "3 of the top 5 decision drivers are about group dynamics, not price or features." },
          { prompt: "Marketing only targets the IT head. Finance and procurement have never heard of you.", answer: 2, why: "Only 4% of purchases went to vendors known by just a few decision makers." },
          { prompt: "Run awareness ads to the whole buying group: finance, operations, IT and procurement.", answer: 2, why: "Vendors are 20x more likely to be bought when the whole buying group knows them." },
          { prompt: "You're shortlisted with two rivals. Reference calls with happy customers tip the decision.", answer: 3, why: "Once vendors are shortlisted, peer voices decide who gets bought." },
          { prompt: "Amplify a client's post about their results with your product.", answer: 3, why: "Previous success (4x) and heavy recommendation (3x) beat a better product or a lower price." }
        ]
      },
      {
        key: "cite", type: "pick", tag: "GEO", name: "Will AI Cite It?",
        blurb: "Spot content LLMs like to quote",
        how: "Based on Cindy's data on AI citations, is this piece of LinkedIn content more or less likely to be cited by AI search?",
        cardLabel: "Content",
        outro: "Citable content is structured, specific, fresh and written by credible people. Relevance beats reach.",
        choices: [
          { label: "More likely cited", sub: "structured, expert, fresh" },
          { label: "Less likely cited", sub: "thin, stale or opinion only" }
        ],
        items: [
          { prompt: "A 1,000-word LinkedIn article with clear headings and a numbered list.", answer: 0, why: "Target articles of 800–1,200 words. 100% of top-cited articles used lists and 92% used clear headings." },
          { prompt: "A short personal update about your weekend.", answer: 1, why: "AI models cite new knowledge and depth more often than opinion pieces or personal updates." },
          { prompt: "A “how to choose” guide with hard data and named tools.", answer: 0, why: "67% of top-cited articles include hard data and 75% name companies or tools." },
          { prompt: "Reposting an old post from two years ago.", answer: 1, why: "LLMs favour fresh content: 48% of AI-cited content was published in the last 3 months." },
          { prompt: "An expert with 4,000 followers who posts 2–3 times a week and gets 15 thoughtful comments.", answer: 0, why: "Activate voices with 3K+ followers, aim for 10+ comments, and post 2–3x a week." },
          { prompt: "A viral meme from a huge account with no real expertise behind it.", answer: 1, why: "You don't need virality: relevance, clarity and expertise matter more than reach. 35% of citations came from members with under 10K followers." },
          { prompt: "A native video from a real engineer, with a text caption explaining the idea.", answer: 0, why: "Native video + text context + a credible human voice is the strongest signal LinkedIn can generate." },
          { prompt: "A long post copied from the company website, with no headings, data or examples.", answer: 1, why: "72% of AI-cited content is original, and citable content is structured and specific." }
        ]
      },
      {
        key: "loop", type: "order", tag: "Paid + organic", name: "Power the Loop",
        blurb: "How paid helps earn AI citations",
        how: "Paid amplification doesn't buy citations. Put the loop in the order it actually works.",
        outro: "Paid media boosts engagement, engagement gets content indexed, and indexed content gets recommended and discovered again.",
        steps: [
          { text: "Put paid amplification behind a strong organic post", tag: "Paid" },
          { text: "It earns more engagement and signals", tag: "Signal" },
          { text: "LLMs index the content", tag: "Index" },
          { text: "AI recommends it in answers", tag: "Cite" },
          { text: "More people discover the brand, starting the loop again", tag: "Discover" }
        ]
      },
      {
        key: "format", type: "pick", tag: "Ad formats", name: "Pick the Format",
        blurb: "Match each brief to a LinkedIn ad",
        how: "Each card is a campaign need. Pick the LinkedIn ad format from Cindy's deck that fits best.",
        cardLabel: "Campaign need",
        outro: "Each format does one job well: trusted voices, events, stories in slides, video, conversations or the big screen.",
        choices: [
          { label: "Thought Leader Ads", sub: "boost a person's post" },
          { label: "Event Ads", sub: "promote an event or livestream" },
          { label: "Carousel Ads", sub: "swipeable cards" },
          { label: "Video Ads", sub: "video in the feed" },
          { label: "Conversation Ads", sub: "chat with choice buttons" },
          { label: "Connected TV Ads", sub: "on the big screen" }
        ],
        items: [
          { prompt: "Your CEO wrote a post about your new product. Boost it exactly as he wrote it.", answer: 0, why: "Thought Leader Ads promote an individual's own post, like the LinkedIn CEO's example in the deck." },
          { prompt: "Get sign-ups for a live panel on trusted AI next Wednesday.", answer: 1, why: "Event Ads promote an event, with the date and a View event button." },
          { prompt: "Show four product benefits as cards people can swipe through.", answer: 2, why: "Carousel Ads tell a story across several swipeable cards." },
          { prompt: "Share your brand vlog in the feed of marketing managers.", answer: 3, why: "Video Ads play in the feed." },
          { prompt: "Send a message with two buttons: “Tell me more” and “Visit website”.", answer: 4, why: "Conversation Ads let people choose their own path inside LinkedIn Messaging." },
          { prompt: "Reach professionals while they stream shows on their TV at home.", answer: 5, why: "Connected TV Ads take LinkedIn targeting to the big screen." },
          { prompt: "Let an engineer's post about team culture reach more candidates.", answer: 0, why: "Employee voices are more credible than a brand page, and paid posts by individuals are more likely to show up in AI answers." },
          { prompt: "Walk a buyer through a product demo story, step by step, in one ad.", answer: 2, why: "A carousel turns a sequence into swipeable cards." }
        ]
      },
      {
        key: "quiz", type: "quiz", tag: "Recap", name: "Quick Quiz",
        blurb: "7 questions on the whole session",
        how: "Seven questions on the numbers and ideas from Cindy's talk.",
        items: [
          { q: "How many members does LinkedIn have worldwide?",
            options: ["500M+", "900M+", "1.3B+", "2B+"],
            answer: 2, why: "1.3B+ members, growing at double digits year over year, with 427M+ in APAC." },
          { q: "What does the 95:5 rule say about B2B buyers?",
            options: ["95% of buyers use LinkedIn", "Most buyers are not in market today", "95% of deals close within 5 months", "5% of brands win 95% of deals"],
            answer: 1, why: "Only a small share of buyers are in market at any moment, so brands must be remembered before the need appears." },
          { q: "What share of B2B deals is lost to indecision rather than to competitors?",
            options: ["5–10%", "15–20%", "40–60%", "Over 90%"],
            answer: 2, why: "Buying groups are large, and fear of messing up stalls 40–60% of deals." },
          { q: "How much more likely is a vendor to be bought when the whole buying group knows it?",
            options: ["2x", "5x", "10x", "20x"],
            answer: 3, why: "20x more likely than when it's recommended only by experts." },
          { q: "What share of AI-assisted searches end without a single click?",
            options: ["23%", "48%", "83%", "100%"],
            answer: 2, why: "83%, which is why being cited inside the AI answer matters more than ranking." },
          { q: "Where does LinkedIn rank among the domains cited by major AI search platforms?",
            options: ["#1 overall", "#2 overall, and #1 for professional queries", "Top 10", "It isn't cited"],
            answer: 1, why: "LinkedIn is the #2 most cited domain across AI search and the #1 source for professional queries." },
          { q: "How many more AI citations do long-form LinkedIn articles earn than standard posts?",
            options: ["1.5x", "3x", "6.5x", "20x"],
            answer: 2, why: "Long-form articles earn 6.5x more AI citations, so aim for 800–1,200 words." }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 4,
    status: "live",
    title: "What We're Seeing in 2026, and What's Coming in 2027",
    speaker: "Vitaliy Nechaev, Cape.io",
    role: "Head of ASEAN, Cape.io",
    date: "27 Nov 2026",
    recap: [
      "Market rules change every 10 years. Vitaliy's own career math: 5 years = 5 jobs = 5x salary, moving from Microsoft to Xerox",
      "Relationships drive results: his sales projection was US$1.0M and the real number was US$11.5M. Ask yourself how many coffee meetings, dinners and flights it takes. His book tip: Never Eat Alone by Keith Ferrazzi",
      "Building a business goes from 1 to 20 to 100 customers, with early clients such as Mediacorp and ZEISS",
      "Cash takes time: a US$100,000 deal can run from first contact (Jun 2027) to purchase order (Jan 2028), invoice (Mar 2028) and payment (Jun 2028)",
      "Staying in Singapore: in professional services at age 25, the salary needed is SGD 7,010 a month for 10 points and SGD 11,014 for 20 points",
      "When you're young, be in Asia. Go where competition is thin, not where the crowd already is. Your network is the only asset that follows you from job to job",
      "Cape.io: the key visual is only the tip of the iceberg. Underneath: plan the campaign, build interactive templates, hyper-personalise, publish to Meta, TikTok, Google and X, then monitor and A/B test",
      "Automation cuts manual ad production by 70% and lifts ad performance by 30%. Feed-powered creative and versioning keep offers, prices, themes and languages up to date at scale"
    ],
    reflection:
`Vitaliy's talk was the most personal of the term. Instead of a product pitch, he started with his own career math: five jobs in five years, each one a step up, and a sales result more than ten times his own projection. His point was that the gap came from people, not spreadsheets: the coffee meetings, dinners and flights behind every deal.

The slide that hit closest to home was about staying in Singapore. Seeing the actual salary needed at 25 made my job search feel concrete. So did his advice to go where competition is thin and to treat my network as the one asset that comes with me from job to job.

On the Cape.io side, the iceberg image explained marketing operations well: the key visual everyone sees sits on top of planning, templates, personalisation, publishing and testing. Automating that hidden part is what lets a team spend its time on the creative.`,
    games: [
      {
        key: "iceberg", type: "order", tag: "Cape.io", name: "Under the Iceberg",
        blurb: "Order the work below the key visual",
        how: "The key visual is only the tip of the iceberg. Put the work underneath it in Cape's order.",
        outro: "Plan, template, personalise, publish, then measure and improve. That hidden work is what Cape automates.",
        steps: [
          { text: "Plan your campaign in one unified marketing platform", tag: "Plan" },
          { text: "Create interactive templates in Cape's Creative Command Centre", tag: "Create" },
          { text: "Hyper-personalise the offer: geo-targeting, pricing, available seats", tag: "Personalise" },
          { text: "Publish every campaign from Cape to Meta, TikTok, Google and X", tag: "Publish" },
          { text: "Monitor impressions, clicks, CTR and engagement, and A/B test", tag: "Improve" }
        ]
      },
      {
        key: "versioning", type: "pick", tag: "Creative versioning", name: "Pick the Lever",
        blurb: "Which versioning change is it?",
        how: "Cape's creative versioning has four levers. Pick the one each change uses.",
        cardLabel: "Change",
        outro: "One template, four levers: offers, product details, brand themes and local markets. Build once, scale endlessly.",
        choices: [
          { label: "Tailor offers", sub: "deadlines, disclaimers, dates" },
          { label: "Refresh product details", sub: "names, live prices, images" },
          { label: "Adapt brand themes", sub: "colours, logos, visuals" },
          { label: "Localise", sub: "language, local promos, stores" }
        ],
        items: [
          { prompt: "Move the sale's end date forward to add urgency.", answer: 0, why: "Deadlines and campaign dates are part of tailoring the offer." },
          { prompt: "Update the legal disclaimer for a new promotion.", answer: 0, why: "Sublines and legal disclaimers sit under tailored offers." },
          { prompt: "A price dropped overnight. Show the new price in every ad.", answer: 1, why: "Live pricing comes from the product feed." },
          { prompt: "Swap in a product that is actually in stock.", answer: 1, why: "Refreshing product names and imagery keeps ads matched to inventory." },
          { prompt: "Switch the ads to Lunar New Year colours.", answer: 2, why: "Seasonal colours and visual themes are brand-theme changes." },
          { prompt: "Run the same ad for a sub-brand with its own logo.", answer: 2, why: "Logos and themes adapt for sub-brands." },
          { prompt: "Run the ad in Bahasa Indonesia with a Jakarta-only promotion.", answer: 3, why: "Language and local promotions make a global campaign feel local." },
          { prompt: "Show the address of each viewer's nearest store.", answer: 3, why: "Store and franchise details are localisation." }
        ]
      },
      {
        key: "career", type: "pick", tag: "Career", name: "Would Vitaliy Agree?",
        blurb: "Test his career advice",
        how: "Does each career move match Vitaliy's advice, or go against it?",
        cardLabel: "Career move",
        outro: "Move while you're young, go where it's less crowded, and invest in people. Your network travels with you.",
        choices: [
          { label: "Matches his advice", sub: "he'd say go for it" },
          { label: "Goes against it", sub: "he'd push back" }
        ],
        items: [
          { prompt: "Stay ten years in your first job because it feels safe.", answer: 1, why: "Market rules change every 10 years, and his own path was 5 jobs in 5 years." },
          { prompt: "Spend your early career in Asia.", answer: 0, why: "“When you are young, you need to be in Asia.”" },
          { prompt: "Pick the market where everyone in your class is already applying.", answer: 1, why: "Go where competition is thin, not where the crowd already is." },
          { prompt: "Keep in touch with old colleagues and clients after you change jobs.", answer: 0, why: "Your network is the only asset that follows you from job to job." },
          { prompt: "Skip coffee meetings and only send cold emails.", answer: 1, why: "He counts coffee meetings, dinners and flights. Relationships are how deals happen." },
          { prompt: "Starting a business? Plan for about a year between first contact and getting paid.", answer: 0, why: "His example ran from first contact in June 2027 to payment in June 2028." },
          { prompt: "Send him a one-slide ASEAN go-to-market vision.", answer: 0, why: "That's exactly what he asked for, alongside the Cape.io internship for 2027." },
          { prompt: "Treat your first projection as the most you can achieve.", answer: 1, why: "He projected US$1.0M and delivered US$11.5M." }
        ]
      },
      {
        key: "cash", type: "order", tag: "Own business", name: "Contact to Cash",
        blurb: "How long until a deal pays?",
        how: "Vitaliy's example of a US$100,000 deal. Put the milestones in order.",
        outro: "First contact in June 2027, money in the bank in June 2028. Building a business takes patience and runway.",
        steps: [
          { text: "First contact with the client", tag: "Jun 2027" },
          { text: "Purchase order for US$100,000", tag: "Jan 2028" },
          { text: "Send the invoice", tag: "Mar 2028" },
          { text: "+US$100,000 arrives in the bank", tag: "Jun 2028" }
        ]
      },
      {
        key: "quiz", type: "quiz", tag: "Recap", name: "Quick Quiz",
        blurb: "7 questions on the whole session",
        how: "Seven questions across Vitaliy's talk.",
        items: [
          { q: "What is Vitaliy's career formula?",
            options: ["1 job for life", "5 years = 5 jobs = 5x salary", "10 years = 2 jobs = 2x salary", "Stay until you're promoted twice"],
            answer: 1, why: "He moved fast between roles, including Microsoft and Xerox, and his salary grew with each move." },
          { q: "His sales projection was US$1.0M. What was the real number?",
            options: ["US$0.5M", "US$1.2M", "US$5M", "US$11.5M"],
            answer: 3, why: "More than ten times his projection, which he linked to relationships and networking." },
          { q: "Which book did he recommend?",
            options: ["Never Eat Alone", "Zero to One", "Atomic Habits", "Good to Great"],
            answer: 0, why: "Never Eat Alone by Keith Ferrazzi: success one relationship at a time." },
          { q: "In professional services at age 25, what monthly salary earns 10 points to stay in Singapore?",
            options: ["SGD 4,500", "SGD 7,010", "SGD 11,014", "SGD 15,000"],
            answer: 1, why: "SGD 7,010 for 10 points (65th percentile of local PMETs); SGD 11,014 for 20 points." },
          { q: "According to Vitaliy, which asset follows you from job to job?",
            options: ["Your job title", "Your salary", "Your network", "Your company laptop"],
            answer: 2, why: "“Your network is the only asset that follows you from job to job.”" },
          { q: "What results does Cape.io report from automating ad production?",
            options: ["-70% manual work, +30% ad performance", "-30% manual work, +70% ad performance", "-50% budget, +50% reach", "No measurable change"],
            answer: 0, why: "Less manual production frees teams to focus on creative quality, which improves performance." },
          { q: "What does feed-powered creative do?",
            options: ["Posts ads at random times", "Connects live product, inventory, pricing and location data so ads update automatically", "Writes captions with AI", "Buys media on TV"],
            answer: 1, why: "Creative stays current as the data changes, at scale and on-brand." }
        ]
      }
    ]
  },
  {
    id: 5,
    status: "live",
    title: "Fragmented Search & Creative Effectiveness",
    speaker: "Shiva Grover & Melissa Yik, M&C Saatchi Performance",
    role: "Associate Director, Strategy (Global) · Country Director",
    note: "The slides for this session weren't shared, so these notes are compiled from classmates' notes.",
    date: "4 Dec 2026",
    recap: [
      "Search is fragmented: people move between TikTok, Google, Reddit and ChatGPT depending on what they need",
      "Social video works for demonstrations, inspiration and reviews; classic search is for specific information and transactions. One piece of content can't do every job",
      "Reddit is one of the top three content drivers for GEO. Real community conversations feed AI answers, so brands should take part honestly and never fake them",
      "Human creators outperformed AI influencers by up to 15x: lived experience, cultural nuance and trust still make people engage",
      "Creative is the new targeting: as automated buying such as Meta Advantage+ moves to broad targeting, the idea in the ad helps it find the right audience",
      "So test genuinely different ideas (humour, demonstrations, everyday moments, episodic stories), not just a new colour or a line of copy"
    ],
    reflection:
`I used to think of "search" as one box on Google. This session showed me that people now search everywhere: a TikTok video to see a product in action, Reddit for honest opinions, ChatGPT for a quick summary, and Google when they already know what they want to buy. Each place needs a different kind of content.

The idea that changed my thinking most was "creative is the new targeting". I had always seen targeting as a settings page. If the platform's AI decides who sees the ad, then the idea itself has to signal who it's for, and testing has to compare real ideas, not button colours.

It also connected with what we heard about GEO from LinkedIn. Brands need to be clear enough for machines to understand, and human enough, through real creators and real conversations, for people to care.`,
    games: [
      {
        key: "where", type: "pick", tag: "Fragmented search", name: "Where Would They Search?",
        blurb: "Match the need to the platform",
        how: "People pick a platform based on what they need. For each need, pick where it's most likely to happen.",
        cardLabel: "Need",
        outro: "One piece of content can't do every job. Map the need, then make content for the place where it happens.",
        choices: [
          { label: "Social video", sub: "TikTok: demos, inspiration, reviews" },
          { label: "Search engine", sub: "Google: specific info, buying" },
          { label: "Community", sub: "Reddit: real discussions" },
          { label: "AI assistant", sub: "ChatGPT: a summarised answer" }
        ],
        items: [
          { prompt: "See how a hair styler actually works on real hair.", answer: 0, why: "Social video is strong for demonstrations." },
          { prompt: "Find a restaurant's opening hours and book a table.", answer: 1, why: "Specific information and transactions still go to classic search." },
          { prompt: "Read what long-time owners honestly think of a stroller after a year.", answer: 2, why: "Community threads hold real, detailed experiences." },
          { prompt: "Get one summarised comparison of three laptops for a student budget.", answer: 3, why: "AI assistants pull sources together into one answer." },
          { prompt: "Find outfit ideas for a friend's wedding.", answer: 0, why: "Social video is where people go for inspiration." },
          { prompt: "Buy a specific phone model at the best price today.", answer: 1, why: "A clear transaction is a classic search job." },
          { prompt: "Ask people who took a course whether it was worth the money.", answer: 2, why: "Honest peer opinions live in community discussions." },
          { prompt: "Plan a three-day Bali itinerary in a single answer.", answer: 3, why: "Asking an AI assistant for a ready-made plan is now common." }
        ]
      },
      {
        key: "test", type: "pick", tag: "Creative testing", name: "Real Test or Just a Tweak?",
        blurb: "Is it a genuinely different idea?",
        how: "When creative does the targeting, you should test different ideas. Is each test a genuinely different idea, or just a small tweak?",
        cardLabel: "A/B test",
        outro: "Different ideas reach different people. Tiny tweaks just tell the algorithm the same thing twice.",
        choices: [
          { label: "Different idea", sub: "new angle, new audience" },
          { label: "Just a tweak", sub: "same idea, small change" }
        ],
        items: [
          { prompt: "A humour sketch vs. a straight product demonstration.", answer: 0, why: "Humour and demos are different ideas that can attract different people." },
          { prompt: "The same ad with a blue button vs. a green button.", answer: 1, why: "A colour change doesn't give the algorithm a new audience signal." },
          { prompt: "A one-off ad vs. an episodic story told over five videos.", answer: 0, why: "Episodic storytelling is a different creative idea." },
          { prompt: "Swapping one word in the headline.", answer: 1, why: "Changing a line of copy is a tweak, not a new idea." },
          { prompt: "A polished studio shot vs. an everyday moment filmed at home.", answer: 0, why: "Everyday moments feel different and can reach a different audience." },
          { prompt: "The same video with a different thumbnail crop.", answer: 1, why: "Same idea, small visual change." },
          { prompt: "A creator's honest testimonial vs. a brand voice-over explainer.", answer: 0, why: "Who speaks and how changes the whole idea." },
          { prompt: "Moving the logo from the top-left to the top-right corner.", answer: 1, why: "A layout nudge isn't a new idea." }
        ]
      },
      {
        key: "geo-ok", type: "pick", tag: "GEO & creators", name: "Smart Move or Bad Idea?",
        blurb: "Judge each GEO and creator tactic",
        how: "Based on the session, is each tactic a smart move, or one to avoid?",
        cardLabel: "Tactic",
        outro: "Feed AI answers with clear facts and real conversations, and keep human creators at the centre.",
        choices: [
          { label: "Smart move", sub: "credible and human" },
          { label: "Bad idea", sub: "fake or short-sighted" }
        ],
        items: [
          { prompt: "Have the brand's experts answer real questions openly in a Reddit thread.", answer: 0, why: "Genuine community discussion feeds GEO." },
          { prompt: "Post fake reviews from made-up Reddit accounts.", answer: 1, why: "Community conversations matter for GEO, but brands should never fake or manipulate them." },
          { prompt: "Publish clear, structured product information that AI can read.", answer: 0, why: "Brands need to be clear enough for machines to understand." },
          { prompt: "Replace all human creators with AI influencers to save money.", answer: 1, why: "Human creators outperformed AI influencers by up to 15x." },
          { prompt: "Use AI to make many variations, and let people choose the story.", answer: 0, why: "AI helps with variations and experiments; humans bring insight and nuance." },
          { prompt: "Make one video and use it for every platform and every need.", answer: 1, why: "One piece of content can't do every job across fragmented search." },
          { prompt: "Invite real customers to share honest experiences.", answer: 0, why: "Credible conversations build trust with people and with AI." },
          { prompt: "Pay people to upvote brand posts so they look popular.", answer: 1, why: "That manipulates the conversation instead of earning it." }
        ]
      },
      {
        key: "quiz", type: "quiz", tag: "Recap", name: "Quick Quiz",
        blurb: "6 questions on the whole session",
        how: "Six questions across the session.",
        items: [
          { q: "What does “fragmented search” mean?",
            options: ["Google results are split into pages", "People search across TikTok, Google, Reddit and ChatGPT depending on the need", "Search ads are cheaper in small markets", "Websites break content into short sections"],
            answer: 1, why: "Search now happens on many platforms, each for a different kind of need." },
          { q: "What is social video especially good for?",
            options: ["Checking opening hours", "Demonstrations, inspiration and reviews", "Paying bills", "Legal research"],
            answer: 1, why: "Classic search is more often used for specific information and transactions." },
          { q: "Which platform was described as one of the top three content drivers for GEO?",
            options: ["Pinterest", "Reddit", "Snapchat", "Twitch"],
            answer: 1, why: "Real community conversations on Reddit feed AI answers." },
          { q: "By how much did human creators outperform AI influencers?",
            options: ["Up to 2x", "Up to 5x", "Up to 15x", "They performed the same"],
            answer: 2, why: "Lived experience, cultural nuance and trust still drive engagement." },
          { q: "What does “creative is the new targeting” mean?",
            options: ["Designers now set the budget", "With broad automated buying, the ad's idea helps it find the right audience", "Targeting no longer matters at all", "Ads should target creative professionals"],
            answer: 1, why: "Tools like Meta Advantage+ use the creative itself as a signal for who to reach." },
          { q: "Which is the better creative test?",
            options: ["Blue vs. green button", "Two headlines one word apart", "A humour sketch vs. a product demo", "Logo top-left vs. top-right"],
            answer: 2, why: "Test genuinely different ideas, not small tweaks." }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 6,
    status: "live",
    title: "TikTok: Creativity, Community & Commerce",
    speaker: "Yinren Peh, TikTok",
    role: "Global Business Solutions, TikTok",
    note: "The slides for this session weren't shared, so these notes are compiled from classmates' notes.",
    date: "4 Dec 2026",
    recap: [
      "Not just a Gen Z dance app: TikTok communities cover beauty, gaming, tech, finance, fitness and more. Target passions and behaviours, not one generation",
      "One journey from discovery to purchase: entertaining content creates awareness, creators and demos build trust, and shopping features turn interest into action",
      "The value exchange: give entertainment, useful information or emotional relevance in return for attention. Make content people choose to watch, not ads they endure",
      "Start with about 70% creator-led and 30% brand-led content, then adapt the mix to the objective. Creators bring relatable demos and social proof; the brand keeps positioning and product facts clear",
      "Attention is more than views: MAU, DAU, time spent and the DAU/MAU ratio each show a different side. Share of eyeball = MAU × time spent",
      "AI makes production easier, but volume doesn't guarantee engagement. Human insight still picks the story, format and cultural reference"
    ],
    reflection:
`I arrived thinking of TikTok as an entertainment app for teenagers. Yinren showed it as a full journey: people discover a product in a funny video, trust it after a creator demonstrates it, and buy it without leaving the app. For someone interested in e-commerce, that loop from content to checkout was the most useful part of the term.

The 70:30 split stuck with me because it is so concrete. Let creators carry most of the content, because people trust them, and keep the brand's part for what only the brand can say: positioning and accurate product facts.

My main takeaway is that attention has to be earned. Making more content with AI is easy now, but if nobody would choose to watch it, the volume doesn't matter.`,
    games: [
      {
        key: "journey", type: "pick", tag: "Discovery to purchase", name: "Which Stage Is It?",
        blurb: "Awareness, trust or action?",
        how: "TikTok covers the whole journey. Is each piece of content mainly creating awareness, building trust, or turning interest into action?",
        cardLabel: "Content",
        outro: "Entertain to get noticed, demonstrate to earn trust, then make buying easy. Creativity and performance work together.",
        choices: [
          { label: "Awareness", sub: "entertaining content" },
          { label: "Trust", sub: "creators & demos" },
          { label: "Action", sub: "shopping features" }
        ],
        items: [
          { prompt: "A funny trend video where the product appears in the joke.", answer: 0, why: "Entertaining content creates awareness." },
          { prompt: "A creator tests the product honestly on camera.", answer: 1, why: "Creators and demonstrations build trust." },
          { prompt: "Tap the product link and check out without leaving TikTok.", answer: 2, why: "Shopping features turn interest into action." },
          { prompt: "A step-by-step tutorial showing how to use it.", answer: 1, why: "Demonstrations show it works, which builds trust." },
          { prompt: "A viral challenge that gets people talking about the brand.", answer: 0, why: "Challenges spread the brand to new people." },
          { prompt: "A live stream with a limited-time offer and a buy button.", answer: 2, why: "That moves interest straight to purchase." },
          { prompt: "A creator compares it with what they used before.", answer: 1, why: "Relatable comparisons add social proof." },
          { prompt: "An entertaining behind-the-scenes skit from the brand team.", answer: 0, why: "Content people enjoy watching gets the brand noticed." }
        ]
      },
      {
        key: "mix", type: "pick", tag: "70:30 mix", name: "Creator or Brand?",
        blurb: "Who should make this content?",
        how: "Yinren suggested about 70% creator-led and 30% brand-led content. Who should make each piece?",
        cardLabel: "Content piece",
        outro: "Creators bring relatable demos and social proof. The brand keeps positioning and product facts clear.",
        choices: [
          { label: "Creator-led", sub: "≈70%: demos, social proof" },
          { label: "Brand-led", sub: "≈30%: positioning, facts" }
        ],
        items: [
          { prompt: "Using the serum in a real morning routine.", answer: 0, why: "Relatable demonstrations are what creators do best." },
          { prompt: "The exact ingredients, price and promo terms.", answer: 1, why: "Product facts should come clearly from the brand." },
          { prompt: "An honest first-impressions review.", answer: 0, why: "Reviews from creators work as social proof." },
          { prompt: "The launch video that explains what the brand stands for.", answer: 1, why: "Positioning is the brand's job." },
          { prompt: "A duet reacting to other users' results.", answer: 0, why: "Joining community conversations feels natural for creators." },
          { prompt: "The official guide to which shade suits which skin tone.", answer: 1, why: "Accurate product guidance belongs with the brand." },
          { prompt: "A “day in my life” video where the product fits in naturally.", answer: 0, why: "Creators make the product feel at home in a community." },
          { prompt: "The safety and usage information for a new product.", answer: 1, why: "Facts that must be exact should be brand-led." }
        ]
      },
      {
        key: "metrics", type: "match", tag: "Attention", name: "Read the Attention",
        blurb: "Match each metric to its meaning",
        how: "Attention is more than a view count. Match each metric to what it measures.",
        outro: "Reach, frequency and depth each tell a different part of the attention story.",
        pairs: [
          { term: "MAU", def: "People who use the app at least once in a month" },
          { term: "DAU", def: "People who use the app on a given day" },
          { term: "Time spent", def: "How long people stay on the app" },
          { term: "DAU/MAU ratio", def: "How often monthly users come back every day" },
          { term: "Share of eyeball", def: "MAU multiplied by time spent" }
        ]
      },
      {
        key: "quiz", type: "quiz", tag: "Recap", name: "Quick Quiz",
        blurb: "6 questions on the whole session",
        how: "Six questions across the session.",
        items: [
          { q: "How should brands think about TikTok's audience?",
            options: ["As Gen Z only", "By passions and behaviours across many communities", "By device type", "As people who only dance"],
            answer: 1, why: "Communities span beauty, gaming, tech, finance, fitness and more, across age groups." },
          { q: "What is the “value exchange” on TikTok?",
            options: ["Pay creators per view", "Give entertainment, useful information or emotional relevance in return for attention", "Trade followers between brands", "Offer discounts for every view"],
            answer: 1, why: "Make content people choose to watch, not ads they have to sit through." },
          { q: "What creator-to-brand content mix did Yinren suggest as a starting point?",
            options: ["50:50", "70:30", "30:70", "90:10"],
            answer: 1, why: "About 70% creator-led and 30% brand-led, adjusted to the objective." },
          { q: "How is “share of eyeball” calculated?",
            options: ["DAU ÷ MAU", "Views × likes", "MAU × time spent", "Followers ÷ posts"],
            answer: 2, why: "It looks at depth as well as reach." },
          { q: "What does the DAU/MAU ratio tell you?",
            options: ["How many ads were shown", "How often monthly users come back daily", "How long videos are", "How many creators a brand uses"],
            answer: 1, why: "It's a frequency signal: a higher ratio means people return more often." },
          { q: "What did Yinren say about AI and content?",
            options: ["AI should replace creators", "More AI content guarantees engagement", "AI makes production easier, but human insight still chooses the story and cultural fit", "AI content is banned on TikTok"],
            answer: 2, why: "Volume doesn't guarantee engagement. Quality and cultural judgement still matter." }
        ]
      }
    ]
  }
];
