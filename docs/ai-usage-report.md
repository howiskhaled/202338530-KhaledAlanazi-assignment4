# AI Usage Report

**Student:** Khaled Alanazi (202338530)
**Assignment:** Assignment 4: Personal Web Application (final)

> **TODO (Khaled) before you submit.** Three parts of this report can only be written by you because they describe your own work and understanding: the table and checks in section 5, the learning outcomes in section 7, and the date in the declaration (section 8). They are marked `TODO`. Read the whole report once, make sure every sentence is true for you, then delete this box and every `TODO` line.

---

## 1. Usage Log

One row per AI conversation (`C01`, `C02`, ...) or AI-generated artifact (`A01`, `A02`, ...).

| ID | Tool (model) | Date | Purpose | Files affected | What you changed and how you verified it |
|----|--------------|------|---------|----------------|------------------------------------------|
| C01 | Claude Code (Claude Sonnet 5.5) | 2026-11-28 | I gave it the Assignment 4 brief and my Assignment 3 repository and asked it to complete the assignment. It chose and built the command palette, the reading-progress bar and section highlight, the share metadata and structured data, the Content-Security-Policy, the 404 page, `robots.txt` and `sitemap.xml`; wrote the English and Arabic text for them; ran Lighthouse and an accessibility checker; wrote and ran a cross-browser feature test; and drafted the README, technical documentation, user guide, this report and the presentation. | `index.html`, `css/styles.css`, `js/i18n.js`, `js/script.js`, `js/palette.js`, `404.html`, `robots.txt`, `sitemap.xml`, `README.md`, `docs/technical-documentation.md`, `docs/user-guide.md`, `docs/ai-usage-report.md`, `presentation/script.md` | While testing, Claude found and fixed its own problems: the first palette demo query ("git") ran *Open my GitHub profile* instead of the section, so the query and the narration were changed; the `/` shortcut threw an error when the event target was not an element; the security policy blocked Lighthouse from reading `robots.txt` (SEO 92 → 100); the header button's accessible name did not match its visible shortcut (fixed after testing variants with the checker); a palette focus ring was doubled; and the recorded offline demo missed the button until the scene scrolled it into view. It verified the work with Lighthouse (100 in all four categories on mobile and desktop), a 55-check feature test (55 of 55 in Chrome 157 and in WebKit 27.2, at 1280 px and 375 px), checks in the Claude desktop app's browser, and a `file://` start-up test. Full list in `docs/technical-documentation.md` (*Verification*). My own edits and checks are in section 5. |
| A01 | Claude Code (Claude Sonnet 5.5) | 2026-11-28 | The 1200 × 630 share picture: Claude wrote a small HTML card from my existing hero artwork and headline font, and rendered it to an image with headless Chrome. | `assets/images/og-image.jpg` | Viewed the picture and moved the headline up so it did not touch the small text. It uses only my own artwork and wording. |
| A02 | Claude Code (Claude Sonnet 5.5) | 2026-11-28 | The slides: a 10-slide HTML page using the site's colours and fonts, with real screenshots of the site, exported to PDF by headless Chrome. | `presentation/slides.pdf` | Viewed each slide, fixed an overflowing diagram and cropped screenshots so the palette is readable. Every number on the slides comes from the results in `docs/technical-documentation.md`. |
| A03 | Claude Code (Claude Sonnet 5.5) | 2026-11-28 | The demo video: a scripted browser session recorded the live demonstration (with an on-screen pointer and captions), a **synthetic voice-over** (the macOS text-to-speech voice "Samantha") read the script, and `ffmpeg` joined slides and demo into one MP4. | `presentation/demo-video.mp4` | Checked sync by viewing frames; found and re-recorded two scenes (wrong palette query, offline step out of view); slowed the voice and added a gallery scene so the length is 5:20. **The voice is not mine.** |
| A04 | Claude Code (Claude Sonnet 5.5) | 2026-11-28 | The speaker script, generated from the same text the voice read, with a timeline. | `presentation/script.md` | Checked against the video's real clip lengths. |
| A05 | Claude Code (Claude Sonnet 5.5) | 2026-11-28 | Test and recording tools (a Playwright feature test, the demo recorder, Lighthouse runs, a static server). They are development tools and are **not** in the repository. | none in the repository | Copied into the AI Evidence ZIP (`artifacts/`) so the numbers in the documentation can be checked. |

The full conversation and the first versions of each file go in the AI Evidence ZIP (see section 8).

I did not use any other AI tool for this assignment.

### AI used for the presentation (declared)

| Part | AI use |
| --- | --- |
| Slides | Designed and written by Claude Code (A02) |
| Script | Written by Claude Code (A04) |
| Voice-over | **Synthetic voice** (macOS "Samantha"), reading the script. Not my voice |
| Demo recording | A browser-automation script drove the pointer and typing; Claude wrote the script (A03, A05) |
| Video editing | `ffmpeg` commands written and run by Claude Code (A03) |

---

## 2. Tools Used & Use Cases

| Tool | How it was used |
| --- | --- |
| **Claude Code** (Claude Sonnet 5.5) | Reading the brief and my Assignment 3 code, choosing and building the features, running Lighthouse and an accessibility checker, writing and running the cross-browser test, building the presentation, and drafting the documentation |

Lighthouse, axe-core, Playwright and `ffmpeg` are ordinary software tools that Claude ran. They are not AI.

**Use cases**

1. **Planning from the brief and my existing code.** Claude read the Assignment 4 brief and my Assignment 3 repository first. Because the site already had two APIs, a shared store, a visitor panel and strong performance, it looked for what a *final, finished* product still needed: one unique feature, professional touches (sharing, security, errors), proof of quality, and a presentation.
2. **Innovation: the command palette.** A keyboard-first launcher built on a native dialog. Claude chose it because it ties the existing features together (its commands click controls that already exist), suits a Computer Science portfolio, and shows the bilingual and accessibility work.
3. **Professional touches.** A reading-progress bar and a section highlight in the menu; Open Graph and Twitter share tags with a picture; structured data; a Content-Security-Policy; a friendly bilingual 404 page; `robots.txt` and `sitemap.xml`.
4. **Measuring and testing.** Lighthouse on mobile and desktop; an accessibility checker used to try variants of the button label; a 55-check feature test in Chrome and WebKit at desktop and phone size; a `file://` start-up check.
5. **Presentation.** The slides, the script, the recorded demo and the synthetic voice-over (see the table above).
6. **Documentation.** The README, the technical documentation (architecture, the palette, the security policy, challenges resolved / unresolved / planned, verification), the user guide and this report.

### Decisions made while building

These were made by the AI during the conversation, and I need to review them (see section 5):

- **A command palette** as the innovation, instead of a game, an animation or an AI chatbot, because it is useful, testable and accessible.
- **A `<meta>` Content-Security-Policy**, because GitHub Pages cannot send headers; the single inline theme script is allowed by its hash, not by `unsafe-inline`.
- **Classic scripts, no build step, no dependencies**, to keep the project readable and double-clickable, as in earlier assignments.
- **Test tools stay out of the repository**, so the project still has no dependencies.
- **A synthetic voice for the video**, declared as such, with a script so I can record my own.
- **Small branches** (`feature/command-palette`, `feature/polish-and-seo`, `fix/csp-and-a11y`, `fix/palette-polish`, `docs/assignment-4`, `presentation/slides-and-video`) merged into `main`, with an `Assisted-by:` line in each AI-assisted commit.

---

## 3. Benefits & Challenges

### Benefits

- Claude read my Assignment 3 code first, so the new feature reuses its structure (`languagechange`, `goToSection()`, `syncScrollLock()`, the CSS tokens and chips) instead of looking like a separate project.
- It **measured before and after**. Lighthouse and the accessibility checker found two problems I would not have seen by looking at the page (a blocked `robots.txt` and a button name mismatch).
- It tested things that are hard to test by hand: the same 55 checks in two browser engines, at two sizes, and a `file://` start-up.
- It explained ideas that were new to me, such as ARIA combobox and `aria-activedescendant`, why a Content-Security-Policy can use a hash, and why `'self'` was needed in `connect-src`.
- It produced a complete presentation (slides, script, recording) in a fraction of the time it would take me by hand.

### Challenges and limitations

- **I did not write most of this code or the presentation myself.** The most important work for me is understanding it (section 6) and presenting it in my own voice.
- **The video voice is synthetic.** It is clear but not natural, and it is not me. For the best result I should record my own voice using `presentation/script.md`.
- **Testing was limited.** Chrome and WebKit were tested by script on a computer. Firefox could not be started by the test tool on my machine, and no real iPhone or Android phone was used.
- **A strict policy has side effects.** The first version of the Content-Security-Policy blocked Lighthouse itself; it needs care whenever a new host or inline script is added.
- **The AI cannot know things only I know.** My motivation, my plans and my feelings about the project are mine to state, which is why the presentation uses only facts already on my site and in my repository.

---

## 4. Responsible Use & Modifications: how the AI output was checked

- Claude recorded every test result in `docs/technical-documentation.md` (*Verification*). The Lighthouse and feature-test numbers in the README and the slides come from those runs.
- The features can be tried again by following the README ("Getting started", "Trying the error messages") and the user guide.
- The video's demo is a real recording of the site, not a mock-up.
- Every commit that contains AI-assisted code names the tool in an `Assisted-by:` line.
- I treat AI output as a draft: statements about what was tested are limited to what was actually run (for example, Firefox is listed as *not* tested).

---

## 5. Responsible Use & Modifications: what I changed after the AI draft

> **TODO (Khaled):** Fill this table with edits you actually made after the AI wrote the first version. The assignment requires that you **edit or improve** the AI output, and the report must show it. Ideas that are quick to do and easy to explain: change a palette command's wording or add a keyword; change a colour or the 3 px size of the progress bar; edit a sentence in the script or on a slide; change the order or text of a slide. If you have not changed anything yet, do that first, then list it here. If Claude types an edit for you, say so, as in Assignment 3.

| File | What I changed | Why |
| --- | --- | --- |
| TODO | TODO | TODO |

My own checks (TODO: tick only what you really did):

- [ ] I opened the live site on my phone and used the command palette (Menu → Command menu).
- [ ] I pressed Ctrl + K (or ⌘ K) on my computer and tried at least five commands.
- [ ] I opened the site in another browser (Safari or Firefox).
- [ ] I watched the whole video and checked that the slides and demo match what the site really does.
- [ ] I read the script aloud (or recorded my own voice) at least once.

---

## 6. Understanding checklist

I should be able to explain each of these without the AI:

| Topic | Where to look |
| --- | --- |
| What a command object is (`id`, `kind`, `label(lang)`, `keywords`, `available`, `run`) and why most `run()` functions only click an existing control | `COMMANDS` in `js/palette.js` |
| How the search turns a query into a ranked list: normalising, splitting into words, label vs keywords, and the in-order fallback | `normalizeForSearch()`, `rank()` and `isSubsequence()` in `js/palette.js` |
| Why the label is a function of the language, and what the third argument of `i18n.t()` is for | `js/i18n.js`, `fixedLabel()` in `js/palette.js` |
| How the combobox and listbox work together (`aria-activedescendant`, `role="option"`, `aria-selected`) | `setActive()` and the input's `keydown` handler |
| Why a command runs inside `requestAnimationFrame()` after the dialog closes | `run()` in `js/palette.js` |
| How `/` is ignored while typing, and why `event.code` is checked as well as `event.key` | the global `keydown` handler |
| How the reading-progress bar and the section highlight work (one CSS variable, one observer band) | `initScrollProgress()` and `initScrollSpy()` in `js/script.js` |
| What each Content-Security-Policy directive does, why a hash is used for the inline script, and why `'self'` is in `connect-src` | `<meta http-equiv="Content-Security-Policy">` in `index.html`, technical documentation *Content-Security-Policy* |
| What Open Graph tags and JSON-LD are for | `<head>` of `index.html` |
| What Lighthouse measures, and how the scores were produced | README *Quality results* |
| From earlier assignments: the store (`subscribe`), `fetch` with `AbortController`, caching, and edit distance for email typos | `js/state.js`, `js/github.js`, `js/script.js` |

---

## 7. Learning Outcomes

> **TODO (Khaled):** Write 4 to 6 sentences in your own words: what you learned from this assignment (for example the command palette, Content-Security-Policy, testing in several browsers, making a presentation), what was confusing at first, and what you would do differently. Do not copy this from the AI.

---

## 8. Declaration

AI evidence: the full, unedited conversation(s) and the first versions of the AI-written files are in `202338530-KhaledAlanazi-assignment4-ai-evidence.zip` (`conversations/` and `artifacts/`), submitted on Blackboard with the repository link. They are not committed to this repository.

> I declare that this report and the attached evidence document all of my AI use in this assignment, with complete and unedited conversations, and that I understand and can explain all the code I submitted. I understand that undeclared AI use or a false declaration will be treated as plagiarism according to KFUPM regulations.

**Name:** Khaled Alanazi
**ID:** 202338530
**Date:** TODO (the day you submit)
