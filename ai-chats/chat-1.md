# Claude Code chat 1

Converted by script from the chat history Claude Code saved. It holds every typed message and every reply as written. Left out: tool calls and their output, hidden reasoning, and notes the editor adds automatically.

---

## Me

<pasted_content id="3dbd">
Company search
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the Send your work tab by Thursday, 31 December at 11:59 pm India time.

The task: build a company search
People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:

Find companies by name, old name or company number, even with a spelling mistake
Show enough to tell two similar companies apart
Filter by state and status
Make it clear when nothing matches, and what to try next
Download the company list (CSV)

Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

How clear and pleasant it is to use, the first time, with no instructions
Layout, typography, spacing and colour
How it looks and works on a phone as well as on a laptop
What it shows when the input is empty, wrong, or very long
What to send
Live link to the page. It must open for anyone, without signing in.
Code repository. A public GitHub link, with all your code pushed.
Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.
Without the AI chats and the video, the project is not reviewed.

The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

What you built. Open the page and use it, the way a customer would.
How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
The decisions you made. What did you choose, and why? What did you decide against?
How you steered the AI. What did you ask for, and where did you have to change its direction?
What the AI got wrong. Show us a real example.
How you fixed it. How did you notice, and what did you do?
Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

If you read from a script, we can’t take your project forward, because we can’t tell what you understand.

The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

What we look at
Does it work? We’ll search for misspelt names, old names and near-twins.
Is it well designed? Would a first-time visitor understand it and enjoy it?
How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
Do you understand what you built? Can you explain it simply?
</pasted_content id="3dbd">

check the tracker, lets start this project 

<pasted_content id="3dbd">
Send your work
We need all four, and every link must open for anyone without signing in. We test each link when you press Send and tell you which one to fix. You can send only once.

The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

What you built. Open the page and use it, the way a customer would.
How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
The decisions you made. What did you choose, and why? What did you decide against?
How you steered the AI. What did you ask for, and where did you have to change its direction?
What the AI got wrong. Show us a real example.
How you fixed it. How did you notice, and what did you do?
Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

If you read from a script, we can’t take your project forward, because we can’t tell what you understand.

Live page
The working page, open to anyone. Not a file and not localhost

https://your-project.vercel.app
GitHub repository
It must be public. We read your code from here, so push all of it

https://github.com/your-name/your-project
Your AI chats
Use each chat’s Share button and paste that link, one on each line, up to 10. The address in your browser bar is private. Also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository, with a chat-export browser extension. We don’t accept a project without it: we can’t always open share links, and a chat we can’t read counts as not sent

https://claude.ai/share/…

0 of 10 links

Video
YouTube (unlisted), Loom or Google Drive. About 5 minutes, 10 at most, with your screen, face and voice. Share it so anyone with the link can watch

https://www.loom.com/share/…
Anything we should know? optional

0 of 600 characters


I have read how to make the video and I followed it: I explain my project in my own words, and I don’t read from a script

My video shows my screen, face and voice, and every link opens without signing in
</pasted_content id="3dbd">

---

## Claude

I found no FileSure tracker in this folder, your other projects or a Notion search, so I'm making one from the two pages you pasted.

I created [TRACKER.md](TRACKER.md) with the requirements, checks and submission items. The deadline is **Thursday 31 December, 11:59 pm IST**, three days from now, and you can submit only once.

**What I need from you: the company list.** I didn't find it in Downloads. On the task page, use "Download the company list (CSV)" and save the file into this project folder. The search depends on its columns and on how messy the names are, so I want to see it before writing the search.

**What I'd suggest building**
- **Static page, no server.** 600 rows can be searched in the browser, so there is less to break or explain.
- **Plain HTML, CSS and TypeScript with Vite.** The search logic goes in its own tested file, which makes it easy to change in the live round.
- **Our own matching rules instead of only a fuzzy library.** We would handle "Pvt Ltd" vs "Private Limited", old names, company numbers and typos, and could explain why each result ranked where it did.
- **Hosting on Vercel.**

AI steering is the largest share of the score (35 points), so make these your decisions. Tell me in your own words what you'd keep or change. It also helps to say what you think a CA or lawyer needs to see to tell two similar companies apart.

**Before you publish this chat:** they want your AI chats unedited, in a public repo. This one already holds tool output you may not want public, including company names from your Notion job-search pages and some file names from your Downloads folder. Check the export before pushing it. It's also safer not to have me browse Notion or your other folders again for this task.

---

## Me

i meant the tracker in the memory, in artifacts

---

## Claude

Found it: the Daily tracker lists the FileSure project, due 31 Dec, and links an applications tracker. I'll check that for anything about this role.

Your Daily tracker has it: the [FileSure project](https://careers.filesure.in/project), a company search page, due **31 December at 11:59 pm**. I didn't open the separate applications tracker, since the brief you pasted already has the requirements. The build checklist is in [TRACKER.md](TRACKER.md).

**Start a new chat for the build.** This one now contains your Daily tracker, including job applications, an assessment score and a company whose bug report you marked private. FileSure wants your chats in a public repo, so:

- When you export this chat, include only the messages, not the tool results, and read it before pushing. That matters most for the private report.
- I saved a note for this project so a new chat knows the deadline and stays inside this folder.

**Before the new chat**, download the company list (CSV) from the task page into this folder. Then open with something like this, changed to your own words and choices:

> Read TRACKER.md and the CSV in this folder. Before writing code, tell me what is messy or confusing in the data, especially near-twin names and old names. Then propose how search should rank results, and wait for me to agree.

That makes the AI look at the data first and leaves the ranking decision with you, which you can then explain in the video.

Your tracker also shows the **GEMINI assessment closing at 2:58 am tonight** and still unticked, so do that first if you haven't.

---

## Me

started a new chat and imported the csv, pls keep guiding me through prompts

---

## Claude

The CSV is there: 600 rows with seven columns. I'll take a quick look, so I can check what the other chat tells you.

The data gives you a good story for the video. **Near-twins are the main problem:** many companies have exactly the same name, sometimes in the same state too. So a result has to show more than name and state.

Send this as your first message in the new chat (if you've already sent something, paste me its reply instead):

> I'm building a company search page for CAs, lawyers and business owners, to go live on filesure.in. Read TRACKER.md and companies.csv. Don't write code yet. First tell me:
> 1. What makes searching this data hard? Count the duplicate and near-duplicate names and the old names, with real examples.
> 2. What should each result show so a CA can tell two companies with the same name apart?
> 3. What could a user type that would break a simple search?

**Check the answer against these facts, which I counted from the file:**

| Fact | Count |
|---|---|
| Companies | 600 |
| Have an old name | 90 |
| Rows repeating another row's exact name | 176 |
| States | 10 |
| Statuses | 4 (Active, Strike Off, Amalgamated, Under Liquidation) |

The file has no directors or address. To tell twins apart you only have company number, state, incorporation date, status, paid-up capital and old name. If it suggests showing anything else, correct it.

**Before you reply to it, decide these two things:**
1. Which of those details matters most to a CA, and why?
2. When someone types a name shared by five companies, what order should they appear in?

Paste its answer here with your own view, even a rough one, and I'll help you push back. The next steps are ranking rules, then tests with misspelt names, then the page design, then the phone check.

Treat my prompts as a starting point and reword them in your own voice. You'll need to explain these choices yourself, and this chat counts as one of the chats you submit.

---

## Me

<pasted_content id="3dbd">
I've read TRACKER.md and checked all 600 rows. I haven't written any app code. The file is clean, with no missing required fields, bad dates or duplicate company numbers. The difficulty is that names don't identify a company.

What is confusing
Near-twin names

Every name is one of 25 first words plus one of 12 trade words, then an ending such as "India Private Limited".
Identical names: 321 companies share their full name with at least one other, treating "(India)" and "India" as the same.
Same name apart from the ending: this covers 517 of 600 companies, in groups of up to 7. There are seven Manthan Logistics companies, for example.
State doesn't always separate them: 26 of the 138 identical-name groups have two or more companies in the same state. State, year and status together separate every group, so each result needs all three plus the company number.
Old names

90 companies have an old name, and 77 of those old names match another company's current name, ignoring endings.
Eight old names belong to two or three companies each.
35 old names use "Pvt Ltd", while current names always use "Private Limited".
The file doesn't say when a name changed, so we can only show "Formerly X".
Other points

The industry digits in the company number don't fit the names: textile companies have 44 different two-digit prefixes. I wouldn't show an industry.
The CSV is in the main folder, but the tracker expects it in data/. I'd move it when we build.
Proposed ranking
I'd ignore capitals, punctuation and extra spaces, and treat "Pvt Ltd" as "Private Limited". Results then come in this order:

Company number: full number first, then part of one. The last six digits are unique, so they work alone.
Exact current name
Exact old name, labelled "Formerly X"
Same current name, different ending
Same old name, different ending
Partial match: every typed word starts a word in the name, current names before old.
Spelling mistakes, labelled "Close match". I'd allow one wrong letter in words of 4–7 letters and two in longer words. The words here are at least three letters apart, so one mistake can't point to two different words.
Ties: Active companies come first, then the newest. State and status filters remove results but never reorder them. If nothing matches, the page suggests the closest names.

Example: "Vasundhra Healthcare Pvt Ltd"

#	Result	State	Year	Status	Why
1	Vasundhra Healthcare Private Limited	Kerala	2019	Active	Exact name
2	Vasundhra Healthcare Private Limited	Kerala	2013	Under Liquidation	Exact name
3	Westbrooke Foods Private Limited	Kerala	2017	Active	Formerly this name
4	Vasundhra Healthcare India Private Limited	Karnataka	2019	Active	Different ending
5	Vasundhra Healthcare India Private Limited	Delhi	2011	Amalgamated	Different ending
The most debatable choice is putting an exact old name (3) above a current name with a different ending (4). I recommend it because someone typing a full old name probably has an old document and wants that company. When several companies share the exact name, the page should also say so, for example "2 companies have this exact name; check state and year".

Do you agree with this ranking, including exact old names above different endings and Active companies first in ties, or would you change anything before I start building?
</pasted_content id="3dbd">

---

## Claude

Before you answer it, I'll check its numbers against the file.

Its numbers are right: I checked each count against the file and they all match. So the thing to push on is what it left out, not the data.

**Its ranking is sound, but it has four gaps:**

| Gap | Why it matters |
|---|---|
| No ending typed, such as "vasundhra healthcare" | Probably the most common search, and the tiers don't say where it lands |
| A filter hides the only match | The page would say "nothing found" although the company exists, and the brief asks what to try next |
| Swapped letters ("Mantahn") or a split word ("Blue Peak") | A one-wrong-letter rule can miss both |
| Its "one mistake can't point to two words" | True for these 37 words, but not for filesure.in's real register |

**On its question:** I'd keep both of its choices. Old names collide with current names so often (77 of 90) that an exact old name deserves a high place, as long as the row clearly says "Formerly X". Decide if you agree. The case against is that someone typing a current name may see an unrelated-looking company above the near-twins.

**Then reply with something like this, using your own opinion in the first line:**

> I agree with [old names above different endings / Active first], because [your reason]. Before you build, answer these:
> 1. Where does a search with no ending land, like "vasundhra healthcare"?
> 2. If my state or status filter hides the match, what does the page say?
> 3. Do "Mantahn Logistics" and "Blue Peak Infra" still find the company?
> 4. This has to work on filesure.in with far more than 600 companies. Which of your rules depend on this small file?
>
> Then write these cases as tests, build the search logic in its own file with no page yet, and show me the test results.

Building the search before the page means you can check the ranking by itself. When it finishes, paste me the test results and we'll try to break it before moving to the design.

---

## Me

<pasted_content id="3dbd">
The search logic is built in search.js, with no page yet, and all 25 tests pass. You can rerun them with npm test; it takes about 8 seconds.

Your questions as tests
Case	Result
"vasundhra healthcare"	✅ Four current companies, then Westbrooke Foods as "Formerly…"
Filters hide everything	✅ Says so, counts the hidden matches and names the best one
Filters leave only weaker matches	✅ Says a better match is hidden, and which
Filters hide an identical twin	✅ "1 more company with this exact name is hidden by your filters"
"Mantahn Logistics"	✅ All seven Manthan Logistics companies
"Blue Peak Infra"	✅ All three Bluepeak Infra companies, ranked as the same name
The other tests in search.test.js cover the agreed ranking and empty, wrong and very long input. They also search for all 600 companies by number, name and old name, and try over 1,000 single-letter mistakes. None of those mistakes brought up a wrong name.

Can the tests be trusted?
I broke eight rules on purpose, one at a time. The tests caught seven and missed one: "Blue Peak Infra" was still found, but ranked too low. I tightened that test, and now all eight are caught.

At filesure.in's size
With 100,000 companies (mostly made-up names), a search took 0.3–0.7 seconds on this computer, compared with 1–4 milliseconds for 600. That's fine for this task, but the full site would need a search index on a server.

Small choices I made
Among close matches, the fewest mistakes come first.
A partial company number needs at least five characters, so "2019" alone finds nothing.
Searches are limited to 100 characters.
A full company number with one or two wrong characters still shows as a close match.
One decision for you
"Vasundhra Healthcare India" currently puts a company without "India" in its name first. The agreed rules treat every different ending the same, so Active and newest decide the order. A misspelt full name has the same problem: "Mantahn Logistics Pvt Ltd" ranks the "Limited" company above an older "India Private Limited" one.

I recommend that, within steps 4, 5 and 7, names containing all the ending words the person typed come first, before the Active and newest tie-breaks.

Should I add that ending rule before I start on the page?
</pasted_content id="3dbd">

---

## Claude

I'll run its tests and try a few searches it didn't mention.

All 25 tests pass when I run them, and it moved the CSV into `data/`. **I did find a miss: `M/s Chandika Textiles Pvt. Ltd.` returns nothing**, although the company is in the file. "M/s" is common on Indian invoices and legal papers, so CAs and lawyers may well paste it.

Run `node` yourself or try it once the page is up, so you've seen it fail. It's a good candidate for "what the AI got wrong" in your video: it passed 25 tests and still missed an ordinary input.

**On its question, I'd say yes.** If someone types "India", the names with "India" should come first. Send something like this:

> Yes, add the ending rule: someone who types "India" means it. I also found a bug: "M/s Chandika Textiles Pvt. Ltd." returns no match. Why did your tests miss it? Fix it, check for other things people copy from documents, such as "(I)", "Messrs" or a company number pasted along with the name, and add tests. Don't start the page yet.

**Then comes the page.** Design and presentation are worth 25 points together, so decide these before you prompt it:
- **First screen:** just a search box, or a box with a few example searches? I'd show examples (a misspelling, an old name, a number), so a first-time visitor sees what it can do.
- **Results:** cards or a table? I'd use one card layout that works on phone and laptop, with state, year, status and company number easy to compare between twins.
- **Look:** plain and serious, like a records tool. Do you want it close to filesure.in's colours, without copying its logo or branding?

Tell me your choices, or paste its next reply, and I'll help with the design prompt.

---

## Me

<pasted_content id="3dbd">
The "M/s" bug is fixed and the ending rule is in. All 75 tests pass, and I haven't started the page.

Why my tests missed it
I built every test search from names already in the CSV, so none looked like text from an invoice or letter. Even the check that finds all 600 companies only fed the file's own names back in.

When I added document-style tests, 39 of the 70 tests at that point failed, almost all of them document cases. Even CIN: U63241UP2023PTC100000 found nothing.

What works now
Pasted text	What happens
"M/s", "M/S.", "Messrs"	Ignored
"(I)", "(P) Ltd.", "P. Ltd.", "PvtLtd"	Read as India, Private or Limited
Name with its company number, or a whole CSV row	Shows only that company
Number and name that disagree	Number's company first, with "…belongs to X, which is not the name you typed"
Number not in the file	Says so, then shows matches for the name
Number with one or two misread characters, such as O for 0	Closest number first, with a note
"X (formerly known as Y)"	The company with both names comes first
"To, The Director, …" or an address after the name	Finds the name inside the text and says so
Ending rule: "Vasundhra Healthcare India" now lists both India companies first, and "Mantahn Logistics Pvt Ltd" puts the "Limited" company last.

Checking the tests this time
All 600 companies: each is now also searched in one of 12 document styles.
Deliberate breaks: I broke 16 rules one at a time. Two got past the tests at first, so I strengthened those tests, and now all 16 are caught.
Worth knowing
New rule: finding a name inside longer text goes beyond the ranking we agreed. It only runs when the whole text has no better match than a spelling mistake.
Longer limit: searches can now be 200 characters instead of 100, because a pasted CSV row was being refused.
Speed: a long paste took about 3.5 seconds with 100,000 companies, against 0.03 seconds with 600. The full site would need a search index on a server.
Still imperfect: "Mantahn Logistics Limited" lists the "Private Limited" companies first, because their names also contain "Limited". I'd leave it, since people often shorten "Private Limited" to "Limited".
The logic is in search.js, and most of the new tests are in search.test.js.

Are you happy with the name-inside-text rule, and shall I start on the page?
</pasted_content id="3dbd">

---

## Claude

The 75 tests pass here too. **The name-inside-text rule is useful but has a fault you should fix before approving it:**

| You type | It shows | Labelled |
|---|---|---|
| Chandika Textiles **Exports** Private Limited | Chandika Textiles Private Limited | "Same name" |
| **New** Chandika Textiles | Chandika Textiles Private Limited | "Same name" |

Those are not the same name. The message above the results does say the name was found inside your text, but a CA scanning the labels could take it for the company they meant. Showing it is fine; calling it the same isn't.

**Send this:**

> Keep the name-inside-text rule, but "Chandika Textiles Exports Private Limited" shows Chandika Textiles labelled "Same name". That's wrong and risky for a CA checking a company. Label these "Name found in your text", say clearly that no company has the exact name typed, and add a test.
>
> Then build the page as a static site with plain HTML, CSS and JavaScript, using search.js. Before writing it, show me a simple layout for phone and laptop. What I want:
> - One search box, with a few examples to click: a misspelling, an old name, a company number
> - Result cards showing name, "Formerly X", state, incorporation date, status, paid-up capital and company number, so twins are easy to compare
> - State and status filters, a CSV download, and helpful empty and no-match screens
> - Plain and serious, like a records tool. Don't copy FileSure's logo or branding

Change any of those choices that you'd do differently. When it shows you the layout, look at it as a first-time visitor on a phone: **is there anything you wouldn't understand?** Paste it here with your reaction, even one line.

---

## Me

<pasted_content id="3dbd">
The label is fixed and all 82 tests pass. I also broke 20 rules on purpose, and the tests caught every one. I haven't written any page code yet; the layout is below.

The label fix
"Chandika Textiles Exports Private Limited" now labels all five results "Name found in your text", under this message:

No company has the exact name you typed. These results have a name that appears inside your text, and may be different companies.

"Shree" and "New" had it worse: "Shree Chandika Textiles Private Limited" was being labelled "Exact name". It now gets the same warning.
Addresses get the warning too: the search can't tell "Lucknow" from "Exports", so any extra words trigger it.
Number plus a slightly different name: you still get the number's company, but the page now says the name isn't exactly the same.
</pasted_content id="3dbd">

<pasted_content id="3dbd">
Other screens
Before a search: one line on what you can type, plus the examples. Choosing only a state or status lists those companies.
No match: "Nothing matches 'Everline Hotels'", then the closest names as buttons, and what to try next.
Hidden by filters: the message naming the best hidden match, with a "Clear filters" button.
Choices I'd make
Results update as you type, 50 at a time with a "Show more" button.
The CSV holds every result you've found, not just the 50 on screen. With no search or filter, it's all 600.
The search and filters go in the page address, so a result can be bookmarked or sent.
Look: white background, dark text, one muted blue, a standard system font and no logo. Status is always written out, never shown by colour alone.
Shall I build the page to this layout, or would you change anything first?
</pasted_content id="3dbd">

---

## Claude

All 82 tests pass here too, and there's still no page code. **The layout is good, so approve it with these changes:**

- **Indian formats.** Show paid-up capital as ₹1.42 crore, not 14200000, and dates as 22 Jul 2023.
- **Name the download.** "Download 7 results (CSV)" tells people what they get. Keep a "Download all 600" option as well, since the brief asks for the company list.
- **Twins.** The details that differ (state, date, status) should line up in the same place on every card, so the eye can scan down them.
- **Long input.** A 200-character paste mustn't be repeated in full inside "Nothing matches…" or push the page sideways on a phone.

Cut anything you don't care about, add your own, and send:

> Yes, build it to that layout, with these changes: [your list]. Make it work at 360px wide and with a keyboard only. Then open it yourself, take screenshots at phone and laptop size of the first screen, a twin search, no match, hidden-by-filters and a very long input, and tell me what looks wrong before I look.

**While it builds, set up the accounts you'll need to publish:**
1. Sign in to GitHub and create an empty **public** repository.
2. Sign in to Vercel with that GitHub account.

When it's done, open the page on your own phone or a narrow browser window and use it without reading its summary. Type a few names badly, including one with "M/s". Tell me the first thing that confused you; that's likely your best video example of steering it yourself.

---

## Me

how to test and what

---

## Claude

The page is built and running on your laptop. **Open http://localhost:4173** in your browser. If it doesn't load, run `npm start` in the project folder.

**Try these.** I checked the counts against the search code, not by clicking through the page.

| Type this | You should see |
|---|---|
| `Mantahn Logistics` | 7 Manthan Logistics companies, despite the typo |
| `Everline Foods Pvt Ltd` | Quillon Agro India, shown as formerly Everline Foods |
| `U63241UP2023PTC100000` | 1 company |
| `M/s Chandika Textiles Pvt. Ltd.` | 5 companies |
| `Blue Peak Infra` | 3 Bluepeak companies |
| `Chandika Textiles Exports Private Limited` | A warning that no company has that exact name |
| `Everline Hotels` | No match, with suggestions |
| `pvt ltd` | A prompt to type more of the name |
| The company number again, with state set to Kerala | A message that the filter is hiding it, and a way to clear it |

**Then check the page itself:**
1. **Phone:** press F12, then Ctrl+Shift+M, and pick a width of 360. Nothing should scroll sideways.
2. **Keyboard only:** use Tab and Enter to search, filter and clear.
3. **Long input:** paste a whole paragraph into the box.
4. **CSV:** download it, open it, and check the row count matches what the button says.
5. **Reload and Back:** after a search, your search and filters should still be there.

**What to watch for.** Ask yourself: would a first-time visitor know what to do? Can you tell two companies with the same name apart without rereading? Is anything crowded or cut off?

Write down what bothers you in your own words and take a screenshot, then send it to the build chat like this:

> I tested the page. [What I did], I saw [what happened], I expected [what I wanted]. Fix this and add a test.

Paste me what you find too. You can test on your real phone once it's on Vercel.

---

## Me

give me a test for long input

---

## Claude

Paste each of these into the search box, at phone width (360).

**1. A company name buried in a sentence (under 200 characters)**
```
To, The Director, Manthan Logistics Private Limited, Second Floor, Sunrise Complex, MG Road, Bengaluru. Subject: overdue payment for services
```
Expect Manthan Logistics results, with a warning that no company has the exact name you typed.

**2. One long word with no spaces**
```
abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyz
```
Expect a no-match message. The word should wrap or be shortened, and the page shouldn't scroll sideways.

**3. Over the 200-character limit**
```
This is a very long piece of text that somebody copied from a letter by mistake and pasted into the search box. It goes on and on without naming any company, and it is much longer than the two hundred characters that the search allows, so the page should say so clearly.
```
Expect: "That is too long to search. Use up to 200 characters."

**Also check:** after each paste, can you clear the box easily and search again? If the message leaves someone stuck, or doesn't say what to do next, note that for the build chat.

---

## Me

yes, all the tests pass

---

## Claude

The tests pass, and your download looks right: the header plus 33 rows, matching the filename. **Next is publishing.** Do it today so there's time left for the video.

**1. Send this to the build chat:**

> Testing is done. Now get it ready to publish. Write a short README for the reviewers: what it does, how to run and test it, how search ranks results, the decisions I made and what I rejected, and the limits at filesure.in's size. Then start git, check that nothing private or unneeded would be committed, and commit. Don't push yet.

Read the README before going on. **Fix anything that claims you decided something you didn't**, because they may ask you about it.

**2. GitHub.** Create an empty **public** repository, without a README, and give the build chat its link:
> Push to [repository link].

**3. Vercel.** Click **Add New → Project**, import the repository, choose the preset **Other**, leave the build settings empty and deploy.

**4. Check the live link** in a private window and on your real phone. Run the Manthan typo, the old name and the CSV download.

**5. AI chats come last**, once you've finished talking to both. Don't push an export of this chat without checking it, because of the private items from earlier. Ask me then, and I'll convert the saved chat files to Markdown with the messages only, for you to read before pushing.

Send me the live link when you have it, and I'll help you prepare the video points, in your words and with no script.

---

## Me

<pasted_content id="3dbd">
Written for: the FileSure reviewers.

The README is written and everything is committed on main. Nothing has been pushed. I also installed a fresh copy by following the README, and all 88 search tests and 60 browser checks passed there.

What's in the commit
Included: 18 files: the page, search code, tests, company list and README.md. I found no emails, passwords or paths from your computer in them.
Left out: TRACKER.md, installed packages and test output. The tracker is still in your folder.
Before you push
Set the author. Git was going to put your personal Gmail on the commit, which would become public. I used the placeholder "Take-home author" for this project only.
Add your AI chats. Your tracker says every chat must be in ai-chats/, and that folder doesn't exist yet. When it does, add a link to it in the README, which currently says only "Built with Claude Code".
Check those chats for private details. This chat's command output includes your Gmail address and your Windows username. If the chats must be published unedited, ask FileSure whether you may hide those.
Check the README sounds like you
The decisions table is written as "I", using the choices we made in this chat. Read it closely, since you may be asked about any row in the video.
It says 100,000 companies take about 0.2 seconds for a normal search and 2 seconds for a long paste. I measured that again today on the final code, and it's faster than the figures I gave you earlier.
The two links about company numbers go to commercial guides, not the official registry.
What name and GitHub username should I put on the commit? With those, I can replace the placeholder and use GitHub's private no-reply address instead of your Gmail.
</pasted_content id="3dbd">

---

## Claude

I'll read the README myself before you push.

The README is accurate to what I've seen of the search, and it reads clearly. I didn't rerun its test counts or speed figures.

**Reply to the build chat with your own details:**

> Put [your full name] on the commit, with my GitHub no-reply address: [paste it]. My GitHub username is [username]. Then push to [repository link].

To find the no-reply address, go to GitHub → Settings → Emails and tick **Keep my email addresses private**. It looks like `12345678+username@users.noreply.github.com`. Use your real name, since this is a job application.

**On your Gmail and Windows username in the chats:** a messages-only export leaves out command output, which is where they appear. I'll check the converted files for both before you push. If you're unsure whether leaving out command output counts as "unedited", a short email to FileSure settles it. There are still three days.

**Check you can defend these README rows.** Answer them here in a sentence each, in your own words, without looking:
1. Why does an exact old name rank above a current name with a different ending?
2. Why is "Chandika Textiles Exports" not labelled "Same name"?
3. What breaks first if this had every company in India?

They're likely questions for the video and the live round. I'll tell you where an answer is unclear or wrong, but the wording stays yours.

---

## Me

why shouldnt kunwarshub go on there, or my actual email?

---

## Claude

They can both go on there. There's no rule against either, and it's your call.

- **kunwarshub** is fine as the username and works as the commit name too. I suggested your full name only because reviewers can match it to your application more easily.
- **Your actual email** is fine as well. The one cost is that anyone can read it from a public repository's commits, including spam scrapers, and it's awkward to remove after pushing. The build chat held it back so it wouldn't be published without you knowing.

If you want both, send this to the build chat:

> Use kunwarshub as the commit author name, with my own Gmail as the email. I know it will be public. Then push to [repository link].

Check that the same Gmail is on your GitHub account, so the commit links to your profile. And if you're happy for it to be public, its appearance in the chat exports is no longer a worry either.

---

## Me

also they asked about chats as well right, this one wont be going, since its not related to the actual project, i just took help for prompts and prep, and its claude code as a vs code extension how do i even export this chat?

---

## Claude

On leaving this one out: I'd include it. FileSure asked for "every conversation you had with AI for this task", and prompts and prep for the task fall under that. The build chat also visibly follows wording drafted here, so leaving it out would make those prompts look like they were all yours. It's your submission, but this could get it rejected if it came out, for instance in the live round.

It also shows you checking results, testing, and questioning choices, which counts toward AI steering. For export, I'll see what's saved on your machine.

Two saved chats are there: this one and the build chat. I'll write a small converter that keeps every typed message and reply, and skips tool output.

I saved both chats as Markdown in [ai-chats/](ai-chats/). Nothing is committed or pushed.

| File | Chat | Your messages |
|---|---|---|
| [chat-1.md](ai-chats/chat-1.md) | This one: planning, prompts and testing | 13 |
| [chat-2.md](ai-chats/chat-2.md) | The build chat | 7 |

**Read both before pushing**, and check your own messages are there in full.

My scan found no Gmail address, Windows username path or private company name. It did find these in chat-1, in my replies:
- mentions of your Daily tracker, job applications and Notion job-search pages
- a mention of a bug report marked private, without the company's name
- a reminder that names your **GEMINI assessment**, so FileSure would see you applied there

I'd leave them in, since FileSure asked for unedited chats. If any of it matters to you, ask them whether you may black out those lines, and mark clearly where you did.

**These copies stop before this reply.** When you've finished with both chats, ask me to run the export again, then have the build chat commit `ai-chats/`, link it from the README and push. The brief mentions share links only for Claude.ai and ChatGPT, so these files are what you send for Claude Code.

---

## Me

nahh its fine, nothing important after this chat

---

## Claude

Fine, they stay as they are. I'll run the export once more so it includes our latest messages.
