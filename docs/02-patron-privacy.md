# Patron Privacy at the Desk

*Part of the AI for Librarians guide. This chapter is practical guidance, not legal advice. Check your state law, district policy, and institutional counsel where it matters.*

Library ethics already tell us to protect patron privacy. AI tools add a new doorway to the same room. The risk is not that the tool is evil. The risk is that a helpful moment at a busy desk becomes a data leak because the prompt box felt like a private notebook.

## The postcard rule

Treat everything you type into a public AI tool as if it could be read aloud in the staff room.

Most consumer AI products store prompts, may review them for safety or quality, and may use them to improve the service depending on your settings. Some let you turn off training and history. Many do not offer a binding promise for your institution. You usually cannot see where the words go after you press enter.

So use this rule:

> If the patron would be uncomfortable hearing it read aloud in the staff room, it does not go in the prompt box.

That covers names, addresses, phone numbers, email addresses, library card numbers, dates of birth, grades, health details, immigration status, disability information, and the content of someone's reference question.

## The redaction habit

You can still get useful help without exposing a person. Replace identifying details with stable placeholders.

| Instead of | Type |
| --- | --- |
| "Maria Gonzalez, card 2048100, owes $4.50" | "[PATRON], card [NUMBER], owes [AMOUNT]" |
| "My son has an IEP and is in 3rd grade" | "[STUDENT] has an IEP and is in [GRADE]" |
| "Email jane@example.com about the hold" | "Email [EMAIL] about the hold" |
| A screenshot of a patron's account | A typed sentence with no account details |

Then do the human step: put the real detail back yourself, on your own system, after the draft is done. The AI never needs the identifier to help with the wording.

### A redaction example

A patron wants a letter asking for a library fine waiver. They are embarrassed and do not want to write it alone.

**Risky prompt:**

> Write a letter for Maria Gonzalez, card 2048100, who owes $4.50 for a book her grandson lost, and whose phone is 555-0142.

**Safer prompt:**

> Write a short, polite letter asking a library to waive a [AMOUNT] fine for a lost children's book. The reason is a family emergency. Keep it under 120 words, warm but not dramatic. Use [NAME] and [CARD NUMBER] as placeholders.

The second prompt produces the same help. The patron fills in the real details, or you do it with them at the desk. No one's information goes to a company that did not need it.

## What never goes into a prompt

Make this list visible near the desk. It is shorter than a policy and easier to remember.

- Full names combined with library card numbers, addresses, or phone numbers.
- Student records, IEP or 504 details, grades, discipline notes, or family contact information.
- Health information, including why someone needs a large-print book or a homebound delivery.
- Immigration status, court dates, or anything a patron shares in confidence.
- Passwords, staff logins, Wi-Fi keys, alarm codes, or internal network details.
- Photos of patrons, children, or staff without written permission.
- Whole licensed articles, e-books, or test files that a contract forbids you to share.
- Anything a patron asked you to keep private.

If you are unsure, leave it out. A slightly less specific prompt is almost always enough.

## School libraries: the higher stakes

School staff handle records about minors. Even when a tool is "approved," the safest practice is to avoid student-identifying data unless your district has explicitly cleared that specific use and tool.

Use a three-step habit:

1. **De-identify before drafting.** Use "Student A," "Period 3," or "a ninth grader."
2. **Keep the real version local.** Draft with placeholders, then complete the document in your district's approved system.
3. **Ask before you share.** If a vendor, a conference, or a colleague asks for an example, use a fictional composite, never a real student.

If a teacher pastes student work into a chatbot on their own, that is a teachable moment, not a scandal. Say what the concern is, offer a placeholder workflow, and point them to the district policy. For a shared staff tool, see the [Staff AI-use checklist](08-staff-ai-checklist.md).

## Vendor and tool questions

Not every tool is the same. Before your library adopts one, ask these questions in plain language. You do not need to be a lawyer to ask them.

- **What do you do with our prompts and uploaded files?** Do you train on them? For how long do you keep them?
- **Can we turn off history and training?** Is that a setting we control, or a promise in a contract?
- **Where is the data stored?** Which country and which subcontractors?
- **Who can see our content?** Support staff? Reviewers? Contractors?
- **What happens when we cancel?** Is our data deleted, and on what timeline?
- **Do you have a data processing agreement** we can review with our counsel?
- **How do you handle a deletion request from a patron?**
- **What accessibility documentation do you provide?** A tool that staff cannot use is not a solution.

Write the answers down. A vendor's verbal "we're private" is not a setting you can audit. For a fuller policy review process, see [Reviewing your AI policy](03-policy-review.md).

## Account and device hygiene

Small habits prevent most accidents.

- Use a library-managed account for work prompts, not a personal account.
- Turn off chat history and model training where the product allows it.
- Do not sync a work browser profile to a personal phone.
- Clear shared-device sessions at the end of a shift, especially on a public desk computer.
- Keep a separate browser profile for patron-facing help so a patron does not see your other tabs.
- Never let a patron type a password into a tool on a library device. Offer a private moment or a paper alternative instead.
- Log out of any tool that holds patron information before you walk away.

## When something goes wrong

Mistakes happen. The goal is to contain them quickly and learn without blaming.

1. **Stop.** Close the conversation or the tool. Do not keep typing to "fix" it.
2. **Write down what happened** while it is fresh: the tool, the rough time, what kind of information was shared, and whether an account was involved. Do not copy the sensitive text into a new document.
3. **Tell the right person.** That might be your supervisor, privacy officer, IT contact, or district data steward. Follow your institution's incident process.
4. **Protect the patron.** If a card or account was exposed, help them change what needs changing.
5. **Fix the route, not just the person.** Add a placeholder, a sign, a setting change, or a short training moment so the same path is less likely next time.

A near miss is worth reporting. It is cheaper than a breach and it makes the next policy revision concrete.

## A privacy script for the desk

When a patron asks for help with an AI tool and you need to set a boundary:

> "I can help you with the wording. I am going to leave out your account number and address, and we will add those back at the end. That way the tool only sees the part it needs."

If a patron wants to paste something private:

> "You are welcome to, but I want you to know that these tools can keep what you type. If you would like, we can use placeholders and keep the private details here with us."

If a colleague asks you to run something through AI:

> "I can draft it, but not with student names or card numbers in it. Send me the version with placeholders and I will get you a draft."

For more ready-to-use language, see [Printable desk scripts](06-desk-scripts.md).

## Your takeaway

Privacy at the AI desk is not a technical mystery. It is the same instinct you already use when you lower your voice for a sensitive question. The postcard rule, the redaction habit, and a short never-list will handle most situations.

**Try this today:** pick the three most common requests at your desk and write a placeholder version of each. Keep them on a note card. The next time a patron asks, you will already have a safe path.

Next: [Reviewing your AI policy](03-policy-review.md).
