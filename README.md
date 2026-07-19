# 🕸 Spider Web Guide

A galaxy-themed college orientation site. Every interest area is a glowing
"strand" on a spider web — click the center to see your profile, click a
node to swing into that thread (Technology, Leadership, Research,
Creativity, Entrepreneurship, Sports).

```
spider-web-guide/
├── frontend/            → the actual site (open this to preview it)
│   ├── index.html
│   ├── style.css
│   └── script.js
├── server/               → Node/Express + MySQL backend
│   ├── server.js
│   ├── schema.sql
│   ├── package.json
│   └── .env.example
├── .gitignore
└── README.md
```

## Tech stack

| Layer      | Tech                                   |
|------------|-----------------------------------------|
| Structure  | HTML5                                   |
| Styling    | CSS3 (custom properties, no framework)  |
| Behavior   | JavaScript (ES6+)                       |
| Server     | Node.js + Express.js                    |
| Database   | MySQL                                   |

**About React:** the frontend is built as a single-page vanilla JS app —
this mirrors the exact "one DOM, `showPage()` toggles `.active`" architecture
in the original spec, and it's what's in `frontend/`. Because the whole UI
is already componentized into small render functions (`buildWeb()`,
`openStrand()`, `buildDept()`, `buildFaq()`, `buildFees()`), it drops into
React function components with very little rewriting if you want to convert
it later — each of those functions becomes a component, and `STRANDS` /
`DEPARTMENTS` / `FAQS` become props or context. Say the word and I'll do
that conversion as a follow-up.

## 1. Preview it right now (no install needed)

Just open `frontend/index.html` in a browser. Everything — login, the web,
strands, FAQ, fees, departments, first aid — works with mock data, no
backend required.

## 2. Run the full stack locally

**Requirements:**
- Node.js 18+ and npm
- MySQL 8+ (only needed if you want real persistence instead of the mock API)

```bash
cd spider-web-guide/server
npm install
cp .env.example .env        # then edit .env with your MySQL credentials
mysql -u root -p < schema.sql
npm start
```

Visit `http://localhost:3000` — Express serves the frontend and the mock
`/api/register` and `/api/login` routes.

## 3. Push it to GitHub

```bash
cd spider-web-guide
git init
git add .
git commit -m "Initial commit — Spider Web Guide"
git branch -M main
git remote add origin https://github.com/<your-username>/spider-web-guide.git
git push -u origin main
```

(Create the empty repo on GitHub first — github.com → New repository — then
copy its URL into the `git remote add` command above.)

## 4. Deploying so it's live on a link

- **Frontend only** (fastest): drag the `frontend/` folder into
  [Netlify Drop](https://app.netlify.com/drop), or enable **GitHub Pages**
  on the repo (Settings → Pages → deploy from `main` / `frontend`).
- **Full stack**: Render, Railway, or Fly.io can run `server/` directly
  (they all support "Node + MySQL" as a one-click template) — point them at
  your GitHub repo and set the same environment variables from `.env.example`.

## About the screen recording

I can't record a live screen capture myself — I don't have a browser I can
click through and export video from in this environment. Two easy options
once the site is running:

- **Windows/Mac/Linux:** [OBS Studio](https://obsproject.com) (free) — record
  your screen while you click through Login → Web → a Strand → Profile →
  FAQ → Fees → Departments → First Aid → Logout.
- **Quick + no install:** Loom (browser extension) or the built-in screen
  recorder in Chrome DevTools' Recorder panel, which can also replay the
  flow automatically.

If you'd like, I can instead generate an **animated GIF walkthrough** or a
short **step-by-step storyboard with screenshots** of each page next —
just say so.
