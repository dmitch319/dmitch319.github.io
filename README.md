# Dylan Mitchell — Portfolio Site

A static resume/portfolio site: about section, and horizontally-scrolling
project and experience cards that each link to their own detail page.

No build step, no dependencies — just HTML/CSS/JS. Works great on GitHub
Pages.

## 1. Put your content in

- **`index.html`** — swap in your name, tagline, bio, and links (search for
  "Your Name" / "you@example.com" / "yourhandle").
- **`assets/img/profile.jpg`** — replace with your actual photo (portrait
  orientation, roughly 4:5, looks best — that's what the frame is sized for).
- **`assets/resume.pdf`** — add your resume PDF here if you want the
  "Resume (PDF)" link in the About section to work; otherwise remove that link.

## 2. Add your real projects and experience

Each project/experience card on `index.html` links to its own page:

- `projects/*.html` — one file per project
- `experiences/*.html` — one file per job/role

There are three filled-in **examples** in each folder (as placeholder
content to show the intended structure), plus a **`TEMPLATE.html`** in
each folder for you to copy when adding a new one:

```
cp projects/TEMPLATE.html projects/my-new-project.html
```

Edit the new file's content, then add a matching card to `index.html`
inside the `<div class="rail">` for that section:

```html
<a class="card" href="projects/my-new-project.html">
  <div class="card-meta">2026 · personal project</div>
  <h3>My New Project</h3>
  <p>One-line description of what it does.</p>
  <div class="tags"><span>Tech</span><span>Tech</span></div>
  <div class="go">Read the writeup →</div>
</a>
```

Once you have your real content, delete the three example pages
(`neural-style-transfer.html`, `dining-hall-predictor.html`, etc., and the
matching experience ones) if you don't want them, and remove their cards
from `index.html`.

## 3. Deploy to GitHub Pages

**Option A — user site (`yourname.github.io`)**

1. Create a new GitHub repo named exactly `yourusername.github.io`.
2. Push this folder's contents to the `main` branch of that repo.
3. Go to the repo's **Settings → Pages** and confirm the source is set to
   the `main` branch, root folder. (User sites are usually enabled
   automatically.)
4. Your site is live at `https://yourusername.github.io`.

**Option B — project site (`yourname.github.io/some-repo`)**

1. Create a repo with any name, e.g. `portfolio`.
2. Push this folder's contents to `main`.
3. Go to **Settings → Pages**, set source to the `main` branch, root folder.
4. Your site is live at `https://yourusername.github.io/portfolio`.

```bash
# from inside this folder
git init
git add .
git commit -m "Initial portfolio site"
git branch -M main
git remote add origin https://github.com/yourusername/yourusername.github.io.git
git push -u origin main
```

It can take a minute or two after the first push for the site to go live.

## Notes

- The card rails scroll with trackpad/touch naturally, and also support
  click-and-drag with a mouse (see `js/main.js`).
- Fonts (Space Grotesk, IBM Plex Sans, IBM Plex Mono) load from Google
  Fonts via the `<link>` tags in each page's `<head>`. If you'd rather not
  depend on Google Fonts, download them and self-host, then update those
  links.
- Everything is plain HTML/CSS — no framework, so it's easy to hand-edit
  and easy for anyone reviewing your resume site's code to follow.
