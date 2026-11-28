# Khaled Alanazi | Personal Portfolio (Assignment 4: Final Web Application)

My personal portfolio, built with plain **HTML, CSS and JavaScript**: no framework, no build step, no backend. This is the final version for SWE 363 (Assignment 4). It brings together everything from the earlier assignments and adds a command palette, share previews, a security policy, a 404 page and measured quality. The site works in **English and Arabic** (with right-to-left layout), in **light and dark** mode, on phones and desktops.

**Live site:** <https://howiskhaled.github.io/202338530-KhaledAlanazi-assignment4/> (see [Deploying](#deploying-to-github-pages))
**Presentation:** [`presentation/slides.pdf`](presentation/slides.pdf), [`presentation/demo-video.mp4`](presentation/demo-video.mp4) and [`presentation/script.md`](presentation/script.md)

## What the site does

| Area | What you can do |
| --- | --- |
| **Command palette** (new, my innovation) | Press **Ctrl + K** (⌘ K on a Mac) or **/** to open a launcher: type to jump to any section or run an action (switch theme or language, open the gallery, load a Wikipedia article, show a visitor path, open my GitHub). It works in English and Arabic, and by keyboard, mouse or touch. |
| **Make this visit yours** | Save your first name, say whether you are a recruiter, a fellow student or just curious, and get a path and greeting to match. A visit timer counts only the time the page is visible. Everything stays in your browser, and one button forgets it. |
| **Live from GitHub** | My public repositories read from the GitHub API: friendly titles, languages, stars, "Updated 3 days ago", filter by group and sort five ways. Handles offline, slow, rate-limit and failure cases with a saved-copy fallback. |
| **The toolkit** | Search the tools I am learning while you type, and filter by group. |
| **Something new to learn** | A random Wikipedia article in the language you are reading, with loading and error states. |
| **Mizanyti gallery** | Seven screenshots of my iOS app in a keyboard- and swipe-friendly viewer. |
| **Contact form** | Validation, email typo detection ("Did you mean gmail.com?"), progress, and a topic-aware confirmation. It is a demo: nothing is sent. |
| **Polish** | Reading-progress bar, current-section highlight, scroll animations (with a pause control and reduced-motion support), a friendly 404 page, and a preview card when the link is shared. |

A full guide for visitors is in [`docs/user-guide.md`](docs/user-guide.md).

## How the assignments built up

| Assignment | Added |
| --- | --- |
| 1 | The foundation: responsive page, time-of-day greeting, theme toggle, gallery, validated form, English / Arabic |
| 2 | Toolkit search and filter, Wikipedia API, animated form feedback |
| 3 | GitHub API, shared state store, visitor panel, form logic, performance work (Lighthouse 88 → 99) |
| **4** | **Command palette, reading progress and section highlight, share metadata, Content-Security-Policy, 404 page, cross-browser testing, presentation** |

## Tech stack

| Layer | Choice |
| --- | --- |
| Markup | HTML5 (`<dialog>`, `<template>`, `srcset`, ARIA combobox and listbox) |
| Styling | CSS3 (custom properties, Grid, Flexbox, keyframes, mobile-first media queries, right-to-left rules) |
| Behaviour | Vanilla JavaScript (ES2020: `fetch`, `async`/`await`, `AbortController`, `IntersectionObserver`, `Intl` formatters, a publish/subscribe store) |
| Data | [GitHub REST API](https://docs.github.com/en/rest/repos/repos#list-repositories-for-a-user) and [Wikipedia REST API](https://en.wikipedia.org/api/rest_v1/) (public, no key); `localStorage` and `sessionStorage` |
| Fonts | Locally hosted, subset Inter (English) and Tajawal (Arabic), WOFF2 |
| Security | `Content-Security-Policy` meta tag, untrusted data written only as text, links and images accepted only from known hosts |

## Project structure

```
.
├── README.md
├── index.html
├── 404.html                  friendly page for addresses that do not exist
├── robots.txt, sitemap.xml
├── css/
│   └── styles.css
├── js/
│   ├── i18n.js               English / Arabic text, language switcher, dates and numbers
│   ├── state.js              shared store for visitor preferences
│   ├── script.js             shared helpers, theme, menu, gallery, toolkit, Wikipedia, form
│   ├── visitor.js            visitor panel: name, visitor type, visit timer
│   ├── github.js             live GitHub repositories with filter and sort
│   └── palette.js            command palette (new)
├── assets/
│   ├── fonts/                Inter and Tajawal (subset WOFF2) with their licences
│   └── images/               favicon, hero artwork, profile photo, Mizanyti screenshots (WebP), share image
├── docs/
│   ├── ai-usage-report.md
│   ├── technical-documentation.md
│   └── user-guide.md
├── presentation/
│   ├── slides.pdf
│   ├── demo-video.mp4
│   └── script.md
└── .gitignore
```

## Getting started (run locally)

You need only a web browser. The GitHub and Wikipedia sections also need an internet connection.

**Option 1: open the file**

1. Download or clone this repository.
2. Double-click `index.html`.

**Option 2: run a local server** (recommended, closer to a real deployment)

```bash
git clone https://github.com/howiskhaled/202338530-KhaledAlanazi-assignment4.git
cd 202338530-KhaledAlanazi-assignment4
python3 -m http.server 8000
```

Then open <http://localhost:8000>. On Windows use `py -m http.server 8000`. The **Live Server** extension in VS Code works too. Press **Ctrl + K** to try the command palette.

**Resetting the site:** press **Forget everything about me** in the visitor panel, or clear the site data in your browser (Developer tools → Application → Storage → Clear site data).

### Trying the error messages

Open the browser's developer tools, then:

- **Offline:** in the **Network** tab set throttling to **Offline**, then press **Show me another** in *Something new to learn*. You should see "You seem to be offline." and a **Try again** button. Set the network back to normal and press it again.
- **GitHub list offline:** in **Application → Local Storage** delete the `github-repos` key and reload at the top of the page. Set throttling to **Offline**, then scroll to *What I'm building now*.
- **404 page:** add any made-up name to the address, for example `/missing`, on the live site.

### Deploying to GitHub Pages

1. Push the repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. After a minute or two the site is live at the link at the top of this README. If the site moves to another address, update the link in `index.html`, `robots.txt` and `sitemap.xml`.

## Quality results

Lighthouse 12.6 in headless Chrome against a local server that compresses responses like GitHub Pages. Scores were the same in repeated runs, and the deployed site gave the same 100s.

| | Performance | Accessibility | Best practices | SEO | Largest Contentful Paint | Page weight |
| --- | --- | --- | --- | --- | --- | --- |
| Mobile | **100** | **100** | **100** | **100** | 0.9 s | 213 KB |
| Desktop | **100** | **100** | **100** | **100** | 0.3 s | 213 KB |

**Feature test.** A script of 55 checks covers the features at desktop (1280 px) and phone (375 px, touch) size, plus dark mode, Arabic, reloading with saved preferences, and the 404 page. All 55 passed in **Google Chrome 157** and **WebKit 27.2** (the engine behind Safari), with no console or page errors. Firefox could not be launched by the test tool on my computer, so it has not been tested automatically. The site uses only standard features that current Chrome, Edge, Firefox and Safari support. Details are in [`docs/technical-documentation.md`](docs/technical-documentation.md) (*Verification*).

## AI usage summary

I used **Claude Code** (Claude Sonnet 5.5) for this assignment. I gave it the Assignment 4 brief and my Assignment 3 repository. It chose and built the new features (the command palette, the reading progress and section highlight, the share metadata, the security policy and the 404 page), measured the site with Lighthouse and an accessibility checker, ran the cross-browser feature test, wrote the English and Arabic text for the new features, and drafted the documentation and the presentation (slides, script and the editing of the demo video). The voice-over in the video is my own voice, recorded by me; the AI tools only cleaned the audio and matched the slides and screen recording to my timing. Every AI-assisted commit has an `Assisted-by:` line. The usage log, what I changed afterwards and my declaration are in [`docs/ai-usage-report.md`](docs/ai-usage-report.md). The AI Evidence ZIP is submitted separately on Blackboard and is not part of this repository.

## Documentation

- [`docs/user-guide.md`](docs/user-guide.md): how to use every feature, keyboard shortcuts, what to do when something goes wrong, what the site remembers
- [`docs/technical-documentation.md`](docs/technical-documentation.md): architecture, how each feature works, the security policy, design decisions, challenges (resolved, unresolved, planned), verification
- [`docs/ai-usage-report.md`](docs/ai-usage-report.md): how AI was used, the usage log and the declaration
- [`presentation/`](presentation): slides, speaker script and demo video

## Author

**Khaled Alanazi** (ID 202338530), Computer Science student
GitHub: [@howiskhaled](https://github.com/howiskhaled)  
khaledfaisal.com
