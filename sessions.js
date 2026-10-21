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
  { id: 2, status: "soon" },
  { id: 3, status: "soon" },
  { id: 4, status: "soon" },
  { id: 5, status: "soon" },
  { id: 6, status: "soon" }
];
