# 🚀 Web Dev Internship — Task 5: GitHub Pages Deployment

## 🌐 Live Site
**https://\<your-username\>.github.io**

---

## 📁 Project Files

```
portfolio/
├── index.html   ← Main HTML page
├── style.css    ← All styles + media queries
├── app.js       ← JavaScript interactivity
└── README.md    ← This file
```

---

## ⚡ Complete Deployment Guide (Step by Step)

### STEP 1 — Create the GitHub Repository

1. Log in to **github.com**
2. Click **"+"** → **"New repository"**
3. Name it exactly: `<your-username>.github.io`
   - Example: if your username is `arjunsharma`, name it `arjunsharma.github.io`
4. Set visibility to **Public**
5. Click **"Create repository"**

---

### STEP 2 — Set Up Git Locally

```bash
# Check if Git is installed
git --version

# Configure your identity (first time only)
git config --global user.name  "Your Name"
git config --global user.email "you@email.com"
```

---

### STEP 3 — Clone the Repo

```bash
# Clone the empty repo to your machine
git clone https://github.com/<username>/<username>.github.io.git

# Move into the folder
cd <username>.github.io
```

---

### STEP 4 — Add Your Files

```bash
# Copy index.html, style.css, app.js into the folder
# Then check what's there:
ls -la
```

---

### STEP 5 — Commit & Push

```bash
# Stage all files
git add .

# Commit with a message
git commit -m "🚀 Initial portfolio deployment"

# Push to GitHub (main branch)
git push origin main
```

---

### STEP 6 — Enable GitHub Pages

1. Go to your repo on GitHub
2. Click **Settings** → **Pages** (left sidebar)
3. Under **"Branch"** → select `main` → folder `/root`
4. Click **Save**
5. Wait 2–3 minutes
6. Visit **https://\<username\>.github.io** 🎉

---

### STEP 7 — Update the Site Later

```bash
# Make changes to your files, then:
git add .
git commit -m "✨ Update portfolio with new project"
git push origin main
# GitHub Pages auto-deploys in ~1 minute
```

---

## 🌿 Git Commands Reference

| Command | What it does |
|---|---|
| `git init` | Initialize a new repo |
| `git clone <url>` | Clone a remote repo locally |
| `git status` | Show changed files |
| `git add .` | Stage all changes |
| `git add <file>` | Stage one file |
| `git commit -m "msg"` | Save a snapshot |
| `git push origin main` | Upload to GitHub |
| `git pull origin main` | Download latest changes |
| `git log --oneline` | View commit history |
| `git diff` | See unstaged changes |
| `git branch` | List branches |
| `git checkout -b feature` | Create + switch to new branch |
| `git merge feature` | Merge branch into current |
| `git revert <hash>` | Undo a commit (safe) |
| `git reset --hard HEAD~1` | Undo last commit (destructive) |

---

## 📐 What's on the Portfolio Page

| Section | Features |
|---|---|
| **Header** | Fixed nav, scroll-triggered blur, mobile hamburger menu |
| **Hero** | Typing animation, code window, gradient name, scroll indicator |
| **About** | Stats counter, tech badge cloud |
| **Skills** | Animated progress bars (Intersection Observer) |
| **Projects** | 6 internship projects with tags, links |
| **Contact** | Contact details + working form |
| **Footer** | Copyright, social links |

---

## 🧠 Concepts Demonstrated

- **Git workflow**: init → add → commit → push
- **GitHub Pages**: free static hosting from a repo
- **Static vs dynamic**: HTML/CSS/JS files served directly — no server needed
- **Version control**: every change tracked, reversible
- **Continuous deployment**: push to main → site auto-updates

---

## 💡 Interview Q&A

**1. What is Git and why use it?**
Git is a distributed version control system that tracks changes to files over time. It lets you revert to previous versions, collaborate without overwriting each other's work, and maintain a full history of every change.

**2. How do you push code to GitHub?**
`git add .` → `git commit -m "message"` → `git push origin main`. You need to have the remote URL configured (done automatically after cloning).

**3. What is GitHub Pages?**
A free static hosting service built into GitHub. Any repo named `username.github.io` or any repo with Pages enabled automatically serves its HTML/CSS/JS files as a live website.

**4. Static vs dynamic websites?**
Static: pre-built HTML/CSS/JS files served as-is — no server processing. Dynamic: server generates HTML on each request (PHP, Node.js, Django). GitHub Pages only supports static sites.

**5. How do you revert commits in Git?**
Safe: `git revert <hash>` creates a new commit that undoes the change (history preserved). Destructive: `git reset --hard HEAD~1` removes the last commit entirely (use with caution).

**6. What is branching?**
A branch is an independent line of development. `git checkout -b feature` creates a new branch. You develop there without affecting `main`, then merge when ready.

**7. Explain pull requests.**
A PR is a request to merge changes from one branch into another. On GitHub, it allows code review, comments, and CI checks before merging. Essential in team workflows.

**8. How to resolve merge conflicts?**
Git marks conflicting lines with `<<<<<<`, `=======`, `>>>>>>>`. Open the file, manually choose which changes to keep, remove the markers, then `git add` and `git commit`.

**9. How to host a website for free?**
GitHub Pages (static sites), Netlify (static + serverless), Vercel (static + Next.js), Render (full-stack). For this task: GitHub Pages via `username.github.io`.

**10. What is continuous deployment?**
Automatically deploying code to production whenever changes are pushed to a specific branch. GitHub Pages does this — push to `main` → site updates within ~1 minute, no manual steps.
