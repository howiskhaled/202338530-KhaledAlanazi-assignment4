# Presentation script

**Length:** 5:20 (the brief asks for 5 to 7 minutes). **Files:** [`slides.pdf`](slides.pdf) (10 slides) and [`demo-video.mp4`](demo-video.mp4).

## How this was made, and a note on the voice

The slides, this script and the video were drafted by **Claude Code** (Claude Sonnet 5.5) and are declared in [`../docs/ai-usage-report.md`](../docs/ai-usage-report.md). The demonstration part of the video is a real screen recording of the site, driven by a script (a browser automation tool moves the pointer and types), with on-screen captions added during recording. The **voice-over is synthetic**: it was produced with the macOS text-to-speech voice "Samantha", not recorded by me. The slides were exported from an HTML page to PDF, and the clips were joined with `ffmpeg`.

Some words are spelled out for the synthetic voice (for example "S W E three sixty three" and "Mee-zan-ee-tee"); say them normally when you read. You can present this live, or record your own voice: read the text below while the slides (or the screen recording) play. Each section lists when it starts in the video.

## Timeline

| From | To | Part of the brief | What is on screen |
| --- | --- | --- | --- |
| 0:00 | 0:14 | 1. Introduction | Slide 1: Title |
| 0:14 | 0:42 | 1. Introduction | Slide 2: Objective and motivation |
| 0:42 | 1:00 | 1. Introduction | Slide 3: Four assignments, one product |
| 1:00 | 1:19 | 2. Technical demonstration | Slide 4: The command palette |
| 1:19 | 1:35 | 2. Technical demonstration | Slide 5: Live data and shared state |
| 1:35 | 3:14 | 2. Technical demonstration | Live demonstration of the site (screen recording) |
| 3:14 | 3:39 | 2. Technical demonstration | Slide 6: Architecture |
| 3:39 | 4:05 | 2. Technical demonstration | Slide 7: AI integration |
| 4:05 | 4:42 | 3. Technical deep dive | Slide 8: The hardest parts |
| 4:42 | 4:58 | 3. Technical deep dive | Slide 9: Innovative solutions and lessons |
| 4:58 | 5:20 | 4. Conclusion | Slide 10: Outcome and thanks |

## Narration

### 0:00 · Slide 1: Title

> Hello, I'm Khaled Alanazi, a Computer Science student. This is my final portfolio web application for S W E three sixty three, Assignment four. I call it: Driven by curiosity.

### 0:14 · Slide 2: Objective and motivation

> The objective was one complete, polished and deployed application that brings the whole course together. I built it with plain H T M L, C S S and JavaScript, with no frameworks, so that I understand every part. My motivation is simple. I like turning ideas into things people can use, and I like understanding how systems work. The site works in English and Arabic, in light and dark, on phones and on desktops.

### 0:42 · Slide 3: Four assignments, one product

> It grew over four assignments. First the foundation. Then the toolkit search and the Wikipedia feature. Then live GitHub data and a shared state store. This final version adds a command palette, reading progress, share previews, a security policy and a four oh four page.

### 1:00 · Slide 4: The command palette

> Two highlights before the live demo. First, my innovation: a command palette. Press Control K, or slash, anywhere, and choose from seventeen commands. It searches in English and in Arabic, and it is built on a native dialog, so it works with a keyboard and a screen reader.

### 1:19 · Slide 5: Live data and shared state

> Second, live data and shared state. The GitHub list comes straight from the public A P I, with filtering, sorting and clear error messages. A small state store remembers the visitor's choices, and nothing ever leaves the browser.

### 1:35 · Live demonstration of the site (screen recording)

**Scroll: progress bar and section highlight**

> Here is the live site. As I scroll, a thin progress bar fills at the top, and the menu underlines the section I am in.

**Palette: Ctrl + K, type “github list”, Enter**

> Now the palette. I press Control K, type github list, and jump straight to my live GitHub list.

**GitHub list: Coursework chip, sort by name**

> The list is read live from GitHub. I can filter by coursework and sort by name, and the page remembers my choice.

**Mizanyti gallery: open, three arrow keys, Escape**

> The project section also has the Mee-zan-ee-tee gallery, my iOS finance app. It opens in a native dialog, the arrow keys move through seven screenshots, and Escape closes it.

**Visitor panel: save “Sara”, choose recruiter, timer, forget button**

> The visitor panel uses the shared store. I save a name, choose recruiter, and the greeting and the suggestions change. Other features subscribe to the same store, so one choice can update another part of the page. And one button forgets everything.

**Toolkit search “js”, then the Wikipedia section**

> The toolkit filters while I type. Further down, a random Wikipedia article loads in the current language.

**Offline test and recovery**

> Errors are handled gracefully. If I go offline and ask for another article, the page says what happened and what to do next. When I reconnect and try again, it recovers.

**Palette: dark mode, Arabic, back to English**

> Back in the palette, I can switch to dark mode, and to Arabic, and the whole layout flips to right to left.

**Contact form: email typo suggestion**

> Finally, the contact form catches email typos. Gmial becomes Gmail with one click. It is a demo, so nothing is sent.

### 3:14 · Slide 6: Architecture

> Here is the architecture. The site is six small scripts and no framework. They never call each other directly. They share three things: a language change event, a tiny publish and subscribe store, and the controls that already exist on the page. That is why the palette is such a small file. Network calls go only to GitHub and Wikipedia, and a content security policy limits what the page can load.

### 3:39 · Slide 7: AI integration

> On AI integration: I used Claude Code to plan, build, test and document. But the work was measured, not just trusted. Lighthouse scored one hundred in every category, a fifty five check test passed in Chrome and in Safari's engine, and an accessibility checker found a real bug. Everything is declared in my A I usage report, including these slides, this script and this synthetic voice.

### 4:05 · Slide 8: The hardest parts

> Now the hardest parts. Resolved: my strict security policy blocked Lighthouse from reading robots dot text, which cost eight S E O points. Allowing same-origin requests fixed it. The accessibility checker also flagged the shortcut button, and testing small variants showed that parentheses broke its name. Unresolved: the contact form still sends nothing, because it needs a server. Firefox could not be launched by my test tool, and I have not yet tested a real phone. Planned: a real contact form, a case study for each project, and running the tests on every push.

### 4:42 · Slide 9: Innovative solutions and lessons

> Lessons learned. Measure first, then change. Test security rules in a real browser, with the tools that visit your site. Plan for a second language from day one. And with AI, understand every line, because that is what makes the work yours.

### 4:58 · Slide 10: Outcome and thanks

> To conclude, the portfolio is live, bilingual, accessible and fast, with no frameworks and no trackers. The repository includes a user guide, technical documentation and my A I usage report. Next, I want to add a real contact form and a case study for Mee-zan-ee-tee. Thank you for watching.
