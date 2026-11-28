# AI Usage Report

**Student:** Khaled Alanazi (202338530)
**Assignment:** Assignment 4: Personal Web Application (final)

> **Before you submit (Khaled):** set the date in the declaration (section 8) on the day you submit, tick the last two checks in section 5 only after you have really done them (the phone and the video), read the whole report once to check that every sentence is true for you, then delete this box.

---

## 1. Usage Log

One row per AI conversation (`C01`, `C02`, ...) or AI-generated artifact (`A01`, `A02`, ...).

| ID | Tool (model) | Date | Purpose | Files affected | What you changed and how you verified it |
|----|--------------|------|---------|----------------|------------------------------------------|
| C01 | Claude Code (Claude Sonnet 5.5) | 2026-11-28 | I gave it the Assignment 4 brief and my Assignment 3 repository and asked it to complete the assignment. It chose and built the command palette, the reading-progress bar and section highlight, the share metadata and structured data, the Content-Security-Policy, the 404 page, `robots.txt` and `sitemap.xml`; wrote the English and Arabic text for them; ran Lighthouse and an accessibility checker; wrote and ran a cross-browser feature test; and drafted the README, technical documentation, user guide, this report and the presentation. | `index.html`, `css/styles.css`, `js/i18n.js`, `js/script.js`, `js/palette.js`, `404.html`, `robots.txt`, `sitemap.xml`, `README.md`, `docs/technical-documentation.md`, `docs/user-guide.md`, `docs/ai-usage-report.md`, `presentation/script.md` | While testing, Claude found and fixed its own problems: the first palette demo query ("git") ran *Open my GitHub profile* instead of the section, so the query and the narration were changed; the `/` shortcut threw an error when the event target was not an element; the security policy blocked Lighthouse from reading `robots.txt` (SEO 92 → 100); the header button's accessible name did not match its visible shortcut (fixed after testing variants with the checker); a palette focus ring was doubled; and the recorded offline demo missed the button until the scene scrolled it into view. It verified the work with Lighthouse (100 in all four categories on mobile and desktop), a 55-check feature test (55 of 55 in Chrome 157 and in WebKit 27.2, at 1280 px and 375 px), checks in the Claude desktop app's browser, and a `file://` start-up test. Full list in `docs/technical-documentation.md` (*Verification*). My own edits and checks are in section 5. |
| A01 | Claude Code (Claude Sonnet 5.5) | 2026-11-28 | The 1200 × 630 share picture: Claude wrote a small HTML card from my existing hero artwork and headline font, and rendered it to an image with headless Chrome. | `assets/images/og-image.jpg` | Viewed the picture and moved the headline up so it did not touch the small text. It uses only my own artwork and wording. |
| A02 | Claude Code (Claude Sonnet 5.5) | 2026-11-28 | The slides: a 10-slide HTML page using the site's colours and fonts, with real screenshots of the site, exported to PDF by headless Chrome. | `presentation/slides.pdf` | Viewed each slide, fixed an overflowing diagram and cropped screenshots so the palette is readable. Every number on the slides comes from the results in `docs/technical-documentation.md`. |
| A03 | Claude Code (Claude Sonnet 5.5) | 2026-11-28 | The demo video: a scripted browser session recorded the live demonstration (with an on-screen pointer and captions), and `ffmpeg` joined the slides and the demo into one MP4. **The voice-over is my own voice**, recorded by me. The AI only processed it: noise reduction and loudness, finding the start of each section with a speech-recognition model (faster-whisper, running on my computer, used only to find timings), cutting it into sections, and re-timing the slides and the screen recording to fit my pace. | `presentation/demo-video.mp4` | Checked sync by viewing frames; found and re-recorded two scenes (wrong palette query, offline step out of view); re-recorded the whole demo after I recorded my voice so each step lasts as long as my narration. The final video is 6:35. The first rebuild of the video lost all sound after 34 seconds, because of a mistake in the audio-cutting command (a fade-out time was read against the wrong timeline); it was found when I reported it, fixed, and checked by transcribing the final audio and comparing it with my recording (797 of 799 words present, no dropout). |
| A04 | Claude Code (Claude Sonnet 5.5) | 2026-11-28 | The speaker script (and a plain version to read aloud), with a timeline made from the real clip lengths. | `presentation/script.md`, `presentation/read-aloud-script.md` | I read the plain version aloud, changing some words (for example my own introduction). The timeline is recalculated from the final video. |
| A05 | Claude Code (Claude Sonnet 5.5) | 2026-11-28 | Test and recording tools (a Playwright feature test, the demo recorder, Lighthouse runs, a static server, and the speech-recognition and audio-cutting scripts). They are development tools and are **not** in the repository. | none in the repository | Copied into the AI Evidence ZIP (`artifacts/`) so the numbers in the documentation can be checked. |

The full conversation and the first versions of each file go in the AI Evidence ZIP (see section 8).

I did not use any other AI tool for this assignment.

### AI used for the presentation (declared)

| Part | AI use |
| --- | --- |
| Slides | Designed and written by Claude Code (A02) |
| Script | Written by Claude Code (A04); I read it aloud with small wording changes |
| Voice-over | **My own voice**, recorded by me. AI only cleaned the audio, found section timings with a speech-recognition model that ran on my computer, and cut it into sections. It did not write or change my words |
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
5. **Presentation.** The slides, the script, the recorded demo, and the editing that matched everything to my recorded voice (see the table above).
6. **Documentation.** The README, the technical documentation (architecture, the palette, the security policy, challenges resolved / unresolved / planned, verification), the user guide and this report.

### Decisions made while building

These were made by the AI during the conversation, and I need to review them (see section 5):

- **A command palette** as the innovation, instead of a game, an animation or an AI chatbot, because it is useful, testable and accessible.
- **A `<meta>` Content-Security-Policy**, because GitHub Pages cannot send headers; the single inline theme script is allowed by its hash, not by `unsafe-inline`.
- **Classic scripts, no build step, no dependencies**, to keep the project readable and double-clickable, as in earlier assignments.
- **Test tools stay out of the repository**, so the project still has no dependencies.
- **A first version of the video with a synthetic voice**, replaced by my own recording once I had made it; the final video uses only my voice.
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
- **The presentation is mostly AI-made.** The slides, the script and the editing came from Claude Code. What is mine is the voice, my wording changes, and the explanations I give. I need to be able to present and answer questions about it without the script.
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

I chose this change after using the live site and looking at the first version. Claude Code typed the edit for me, because I told it exactly what I wanted: after being offered a few options, I picked a thicker bar (4 px instead of 3 px) and the gold colour `#efc47d` instead of the terracotta accent.

| File | What I changed | Why |
| --- | --- | --- |
| `css/styles.css` | The reading-progress bar at the top of the page is now **4 px thick** (was 3 px) and **gold `#efc47d`** (was the terracotta accent colour) | I wanted the bar to be easier to notice, and the gold is a warm colour that already appears in my toolkit section. I know the trade-off: gold is lighter, so it stands out more on the dark hero and the green toolkit section than on the cream sections |
| `presentation/demo-video.mp4` | I recorded my own voice-over in one take (about 6 minutes), reading `presentation/read-aloud-script.md` and changing some words, including my introduction | I wanted the presentation to be in my own voice instead of a synthetic one. The AI then cleaned the audio, and matched the slides and the demo to my timing |
| `docs/technical-documentation.md`, `docs/user-guide.md` | Updated the description of the bar to "4 px gold" | The documentation has to match the code |

My own checks:

- [x] I pressed Ctrl + K (or ⌘ K) on my computer and tried at least five commands.
- [x] I opened the site in another browser: **Safari on a Mac**.
- [ ] I opened the live site on my phone and used the command palette (Menu → Command menu).
- [ ] I watched the whole video and checked that the slides and demo match what the site really does.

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

The hardest parts of this assignment for me were the code of the command palette and the Content-Security-Policy.

In the palette, the idea that confused me most was `aria-activedescendant`. I did not understand how a person using a screen reader could know which command is highlighted when the keyboard focus never leaves the text box. The explanation I was given is that the input keeps the focus and points to the highlighted option by its `id`, so a screen reader announces that option while the arrow keys move the highlight. The Content-Security-Policy confused me in two ways. First, I did not understand why the one inline script (the one that sets the theme) is allowed by a *hash* instead of being allowed in general. The answer is that the hash is a fingerprint of that exact script, so the browser runs only that one and blocks any other inline script, which keeps the policy strict. Second, I did not understand why `'self'` had to be added to `connect-src`: my own strict policy had blocked Lighthouse from reading `robots.txt`, which cost 8 points of the SEO score until the same-origin requests were allowed.

This taught me that a security setting can break the tools that visit your site, so it has to be tested after every change, and that accessibility is not only about colours and labels but also about how the keyboard and the screen reader work together. I also learned how much a project gains from measuring: Lighthouse and the feature tests found problems I would not have seen by looking at the page. I tested the site myself with Ctrl/⌘ + K and in Safari on my Mac, and I changed the progress bar myself, which helped me find where the page's styles live. I still need to practise explaining `aria-activedescendant` and the policy hash in my own words, and next time I want to try writing a small part of the code myself before asking the AI for help.

---

## 8. Declaration

AI evidence: the full, unedited conversation(s) and the first versions of the AI-written files are in `202338530-KhaledAlanazi-assignment4-ai-evidence.zip` (`conversations/` and `artifacts/`), submitted on Blackboard with the repository link. They are not committed to this repository.

> I declare that this report and the attached evidence document all of my AI use in this assignment, with complete and unedited conversations, and that I understand and can explain all the code I submitted. I understand that undeclared AI use or a false declaration will be treated as plagiarism according to KFUPM regulations.

**Name:** Khaled Alanazi
**ID:** 202338530
**Date:** TODO (the day you submit)
