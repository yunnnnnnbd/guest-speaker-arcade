# Guest Speaker Arcade

_Started 2026-10-21 12:50 UTC_

---

## User

Role: You are an expert educational web designer and front-end developer.

Goal: Create a responsive website called "Guest Speaker Arcade" for my ESSEC Digital Platforms course. It has one tab per guest speaker session this semester. Each tab is an interactive game that helps students consolidate what they learned in that session.

Target audience: Master's business students (non-coders) and our professor.

Structure:
1. Header with site name and a "games cleared" counter
2. A row of tabs, one per session (Session 1 to Session 6). Sessions that haven't happened yet show "Coming soon"
3. Each live tab contains 3 mini-games: a multiple-choice quiz, a "match the terms" game, and a true/false round, each with instant feedback and an explanation

Session 1 content — "Vibe Coding" by LaunchLab (9 Oct 2026):
- Workflow: Design (Claude Design) → Build (Claude Code) → Deploy (Vercel / tiiny.host)
- GitHub: Store, Share, Collaborate. Terms: Fork, Clone, Commit, Push, Pull Request, Merge
- Commit saves locally, Push sends to GitHub; Push = no review, PR = team review
- GitHub stores code; Vercel turns it into a live site and redeploys on every push
- index.html = content, styles.css = look, script.js = behaviour
- Limits of a static site: it forgets users and only knows its own files; Supabase adds login and a database
- Good prompts include role, goal, audience, pages, style and expected output

Design style: modern, playful but clean, light background, bold headings, friendly typography, mobile-first.

Output: Easy to expand — adding a new session should only mean adding content, not redesigning.

## Assistant

_[tool: write_file]_

_[tool: dc_write]_

_[tool: ready_for_verification]_

I've built Guest Speaker Arcade. Session 1 is live with all three games: a 7-question quiz, a 6-term GitHub matching game and a 7-statement True or False round. Every answer gets instant feedback with an explanation. Sessions 2 to 6 show "Coming soon", and the "games cleared" counter in the header saves progress in each student's browser. A check of the page is still running.

- **Adding a session:** open `sessions.js`, change that session's `status` to `"live"` and fill in its title, speaker, date, recap and questions. The notes at the top of the file explain the format, and the layout doesn't need touching.
- **Cheat sheet:** each live session also shows a panel with the key ideas from your notes, next to the games.
- **Scoring:** a game counts as cleared once a student finishes it, whatever their score. Each game card shows their best score.

