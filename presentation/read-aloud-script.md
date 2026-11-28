# Read-aloud script (for recording your own voice)

Plain wording, ready to read. The video is **5:20**. Record **one audio file per part** (the 19 parts below), so each one can be placed exactly where it belongs. **"Max"** is the longest the part can be without changing the video. If a part runs longer, tell me and I will stretch that slide.

**Tips**
- Quiet room, phone about a hand's width from your mouth, one take per part. Pause for a breath before and after each part.
- Speak a little slower than normal. Smile on the first and last parts.
- Change any words so they sound like you. Keep the facts (numbers, names) the same.
- Save as MP3, named `01.mp3`, `02.mp3` … so the order is clear.
- Say "SWE three-six-three", "Driven by curiosity", and "Mizanyti" (Mee-zan-ee-tee).

---

## 1. Introduction

**01 · Slide 1 (title) · max 12 s**
Hello, I'm Khaled Alanazi, a Computer Science student. This is my final portfolio web application for SWE 363, Assignment 4. I call it "Driven by curiosity."

**02 · Slide 2 (objective and motivation) · max 25 s**
The objective was one complete, polished and deployed application that brings the whole course together. I built it with plain HTML, CSS and JavaScript, with no frameworks, so that I understand every part. My motivation is simple: I like turning ideas into things people can use, and I like understanding how systems work. The site works in English and Arabic, in light and dark, on phones and on desktops.

**03 · Slide 3 (four assignments) · max 16 s**
It grew over four assignments. First the foundation. Then the toolkit search and the Wikipedia feature. Then live GitHub data and a shared state store. This final version adds a command palette, reading progress, share previews, a security policy and a 404 page.

## 2. Technical demonstration

**04 · Slide 4 (command palette) · max 17 s**
Two highlights before the live demo. First, my innovation: a command palette. Press Control K, or slash, anywhere, and choose from seventeen commands. It searches in English and in Arabic, and it is built on a native dialog, so it works with a keyboard and a screen reader.

**05 · Slide 5 (live data and shared state) · max 13 s**
Second, live data and shared state. The GitHub list comes straight from the public API, with filtering, sorting and clear error messages. A small state store remembers the visitor's choices, and nothing ever leaves the browser.

*Now the live demo (screen recording). Each part starts when its action starts.*

**06 · Demo: scroll · max 7 s**
Here is the live site. As I scroll, a thin progress bar fills at the top, and the menu underlines the section I am in.

**07 · Demo: palette · max 6 s**
Now the palette. I press Control K, type "github list", and jump straight to my live GitHub list.

**08 · Demo: GitHub list · max 7 s**
The list is read live from GitHub. I can filter by coursework and sort by name, and the page remembers my choice.

**09 · Demo: gallery · max 7 s**
The project section also has the Mizanyti gallery, my iOS finance app. It opens in a native dialog, the arrow keys move through seven screenshots, and Escape closes it.

**10 · Demo: visitor panel · max 11 s**
The visitor panel uses the shared store. I save a name, choose recruiter, and the greeting and the suggestions change. Other features subscribe to the same store, so one choice can update another part of the page. And one button forgets everything.

**11 · Demo: toolkit and Wikipedia · max 7 s**
The toolkit filters while I type. Further down, a random Wikipedia article loads in the current language.

**12 · Demo: offline test · max 10 s**
Errors are handled gracefully. If I go offline and ask for another article, the page says what happened and what to do next. When I reconnect and try again, it recovers.

**13 · Demo: dark mode and Arabic · max 12 s**
Back in the palette, I can switch to dark mode, and to Arabic, and the whole layout flips to right to left.

**14 · Demo: contact form · max 9 s**
Finally, the contact form catches email typos. "Gmial" becomes "Gmail" with one click. It is a demo, so nothing is sent.

**15 · Slide 6 (architecture) · max 23 s**
Here is the architecture. The site is six small scripts and no framework. They never call each other directly. They share three things: a language-change event, a tiny publish-and-subscribe store, and the controls that already exist on the page. That is why the palette is such a small file. Network calls go only to GitHub and Wikipedia, and a content security policy limits what the page can load.

**16 · Slide 7 (AI integration) · max 23 s**
On AI integration: I used Claude Code to plan, build, test and document. But the work was measured, not just trusted. Lighthouse scored one hundred in every category, a fifty-five-check test passed in Chrome and in Safari's engine, and an accessibility checker found a real bug. Everything is declared in my AI usage report, including these slides and this script.

## 3. Technical deep dive

**17 · Slide 8 (the hardest parts) · max 35 s**
Now the hardest parts. Resolved: my strict security policy blocked Lighthouse from reading robots.txt, which cost eight SEO points. Allowing same-origin requests fixed it. The accessibility checker also flagged the shortcut button, and testing small variants showed that parentheses broke its name. Unresolved: the contact form still sends nothing, because it needs a server. Firefox could not be launched by my test tool, and I have not yet tested a real phone. Planned: a real contact form, a case study for each project, and running the tests on every push.

**18 · Slide 9 (innovation and lessons) · max 15 s**
Lessons learned. Measure first, then change. Test security rules in a real browser, with the tools that visit your site. Plan for a second language from day one. And with AI, understand every line, because that is what makes the work yours.

## 4. Conclusion

**19 · Slide 10 (outcome) · max 19 s**
To conclude, the portfolio is live, bilingual, accessible and fast, with no frameworks and no trackers. The repository includes a user guide, technical documentation and my AI usage report. Next, I want to add a real contact form and a case study for Mizanyti. Thank you for watching.

---

*Fix before you record:* in part 16 I removed "this synthetic voice", because the voice will be yours. If you also want to say that you used AI for the slides and the editing, keep "including these slides and this script". Tell me, and I will update the AI report so it matches.
