# Accessibility for Flyers, Blurbs, and Web Pages

*Part of the AI for Librarians guide. Accessibility is not a separate project. It is part of doing the work well.*

A program flyer that looks lovely but cannot be read by a screen reader excludes the people it was meant to invite. A collection blurb that uses three metaphors and a font size of nine is harder than it needs to be. The good news is that accessibility improves the work for everyone, and most of the fixes take minutes.

This chapter covers the practical checks for the things small libraries make most often: flyers, program handouts, catalog blurbs, social posts, and simple web pages. It also covers where AI can help and where it quietly gets accessibility wrong.

## Start with plain language

Plain language is the highest-leverage accessibility choice. It helps people with cognitive disabilities, people reading in a second language, people in a hurry, and people using screen readers.

A few habits:

- Use short sentences. One idea per sentence.
- Prefer everyday words. "Help" beats "facilitate." "Use" beats "utilize."
- Put the most important information first: what, when, where, who, and how to ask for help.
- Write instructions in order. Number the steps.
- Avoid all caps for long text. It is harder to read and screen readers may spell it out.
- Expand acronyms the first time: "assistive listening device (ALD)."
- Say "people with disabilities," not "the disabled." Person-first or identity-first is a personal choice; when unsure, ask.

### A plain-language before and after

**Before:**

> In order to facilitate maximal community participation in our forthcoming informational session, prospective attendees are requested to communicate any requisite accommodations to library personnel in advance of the event.

**After:**

> Want to come to the information session? Tell us by [DATE] if you need an accommodation, such as a sign language interpreter, captioning, or a large-print handout. Call [PHONE] or email [EMAIL].

The second version is clearer, warmer, and easier to translate. It also tells people exactly what to do.

## Flyer and handout checklist

Print this list and keep it near the design computer.

- [ ] Body text is at least 12 point; 14 point or larger is better for older adults.
- [ ] The font is simple and readable. Avoid thin scripts and all-caps paragraphs.
- [ ] Contrast between text and background is strong. Dark text on a light background is the safest choice.
- [ ] Information is not conveyed by color alone. If a session is "full," write "Full," not just a red dot.
- [ ] Headings are real headings, not just bold or larger text, in digital documents.
- [ ] Images have alt text in digital versions, or a short description next to the image in print.
- [ ] The flyer says how to request an accommodation, with a contact method and a deadline.
- [ ] The event location is described: room number, elevator access, parking, and transit if relevant.
- [ ] QR codes have a short written URL beside them, so someone without a phone can still find the page.
- [ ] The file is tagged for accessibility if you export to PDF.

### Contrast in plain terms

Contrast is how much the text stands out from the background. Light gray text on white looks elegant on a designer's monitor and disappears on a phone in sunlight. Use dark text on light backgrounds for body copy. If you must use light text, put it on a dark, solid color, not a photo.

You do not need a design degree. Many word processors and free contrast checkers will tell you whether a pair passes. A simple rule: if you have to squint, it fails.

## Alt text that actually helps

Alt text is a short description of an image for someone who cannot see it. It is not a caption and it is not a keyword list.

**Bad alt text:** "image" or "flyer" or "books."

**Better alt text:** "A stack of picture books on a wooden table beside a paper sign that reads 'Story Time, Saturday 10 a.m.'"

**For a decorative image:** use empty alt text so the screen reader skips it. A decorative swoosh does not need a description.

**For a complex chart:** give a one-sentence summary and point to a longer description or data table.

AI can draft alt text, but check it. Tools often describe what is literally in the image and miss the point, or invent details. For a flyer, the important thing may be the event name and date, not the color of the border. Read the draft out loud and ask: would this help someone understand the image's role?

## Catalog and collection blurbs

A collection blurb has to work in a small space, often next to a cover image and a "place hold" button.

- Lead with what the book is and who it is for.
- Keep sentences short and the tone warm.
- Avoid spoilers and vague praise ("a tour de force") in favor of concrete description.
- Include format and accessibility notes where your catalog supports them: large print, audiobook, braille, described video.
- Use sentence case for titles and headings unless your catalog style says otherwise.
- Do not rely on color or cover art to convey genre or reading level.

If you use AI to draft a blurb, give it the book's real description and a word limit, then edit for accuracy. AI is good at trimming and rephrasing. It is bad at knowing whether a book is appropriate for a given age group. That is your call.

## Social posts and email

The same rules apply with a few extras.

- Write the important information in the post text, not only inside the image.
- Put the event date and time in plain text so it can be copied and read aloud.
- Use camel case for hashtags: #LibraryProgram, not #libraryprogram, so screen readers can parse the words.
- Add alt text to images using the platform's alt-text field when available.
- Do not use emoji as the only way to convey meaning.
- Keep link text descriptive: "Sign up for the seed swap," not "click here."

## Web pages and the library site

If you maintain even a small library page, these choices matter.

- Use one main heading per page and a logical order of headings.
- Make link text say where it goes.
- Keep navigation consistent from page to page.
- Make sure the page works with a keyboard alone: Tab moves forward, Shift+Tab moves back, and focus is visible.
- Add a "skip to main content" link at the top.
- Use real buttons and links, not clickable divs.
- Give forms visible labels, not just placeholder text.
- Caption videos and provide transcripts for audio.
- Do not set text in images of text. Use real text.
- Test at 200% zoom. Content should reflow, not disappear.

The static site that accompanies this guide is built with these habits: semantic headings, a skip link, visible focus, high contrast, and print styles. You can view its source as a starting point for your own pages.

## Where AI helps and where it hurts

AI can be a useful accessibility assistant if you keep it on a short leash.

**Good uses:**

- Rewriting a dense paragraph at a lower reading level, then checking it.
- Suggesting a simpler word for a jargon term.
- Drafting alt text that you review against the image.
- Generating a checklist of accommodations to consider.
- Converting a bulleted list into a clear numbered sequence.

**Risky uses:**

- Trusting AI alt text without looking at the image.
- Asking AI to "make it accessible" without checking the result.
- Using AI to generate a PDF layout that loses headings and reading order.
- Letting AI choose colors without checking contrast.
- Assuming an AI transcript is accurate for names, accents, or technical terms.

The pattern is the same as everywhere else in this guide: the tool drafts, the human checks. For a broader review routine, see [Verification habits for busy staff](05-verification-habits.md).

## A five-minute accessibility pass

Before you publish or print, do these five things:

1. **Read it out loud.** Awkward sentences and missing words show up fast.
2. **Zoom to 200%** on a screen. Does the layout hold?
3. **Tab through it** if it is digital. Can you reach everything?
4. **Check the contrast** of text against background.
5. **Ask the accommodation question:** does this tell people how to ask for help?

Five minutes will not catch everything, but it catches most of the problems that reach the public.

## Your takeaway

Accessibility is a set of small, repeatable choices, not a specialist certification. Plain language, strong contrast, real headings, useful alt text, and a clear accommodation line will make your flyers and pages better for everyone who walks through the door.

**Try this today:** take your most recent flyer and add one line: "Need an accommodation? Contact [NAME] at [PHONE/EMAIL] by [DATE]." Then check the body text size. That is a real improvement, today.

Next: [Verification habits for busy staff](05-verification-habits.md).
