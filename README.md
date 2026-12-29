# Company Records Search

**Live site: https://filesure-project.onrender.com/**

Search 600 sample companies by name, old name or company number. Built for checking a company when many share almost the same name.

- Finds misspelt names, old names, part of a company number, and text pasted from a document ("M/s Chandika Textiles (P) Ltd.").
- Every result says why it matched, and shows state, date, status, capital and company number in the same place on each card.
- Filters by state and status, and says when a filter is hiding a match.
- Downloads the results, or all 600 companies, as CSV.

It is plain HTML, CSS and JavaScript with no build step. Built with Claude Code; every message and reply up to publishing is in [ai-chats](ai-chats/).

## Run and test

Needs a recent version of Node (tested with 26). Double-clicking `index.html` won't work, because browsers block it from loading the company list.

```
npm start                 # then open http://localhost:4173

npm ci                    # once, before the browser tests
npx playwright install chromium webkit
npm test                  # 88 search and format tests
npm run test:page         # 20 browser tests at each of 3 sizes: laptop, Android, small iPhone
```

| File | What it does |
|---|---|
| `search.js` | Matching, ranking, filters and messages. Knows nothing about the page |
| `app.js`, `index.html`, `style.css` | The page |
| `format.js` | Dates, crore and lakh, CSV |
| `data/companies.csv` | The company list |

## How results are ranked

Capitals, punctuation and "M/s" are ignored, and "Pvt Ltd" is read as "Private Limited". Then the best match comes first:

1. Company number, full or part
2. Exact current name
3. Exact old name
4. Same current name with a different ending, or no ending typed
5. Same old name with a different ending, or no ending typed
6. Every typed word starts a word in the name
7. Spelling mistakes: one in a word of 4 to 7 letters, two in a longer word

Within a step, names containing the ending words you typed come first, then Active companies, then the newest. Among spelling mistakes, the fewest come first.

If nothing better than step 7 is found, the search looks for a company name inside the text. This handles an address or "To, The Director". These results are labelled "Name found in your text", with a warning that no company has the exact name typed.

## Decisions, and what I rejected

The data drove most of these. 321 of the 600 companies share their full name with another, and 77 of the 90 old names match another company's current name if you ignore the ending.

| Decision | Rejected | Why |
|---|---|---|
| An exact old name ranks above a current name with a different ending | All current names first | Someone typing a full old name probably has an old document and wants that company |
| Typed ending words count | Treating every different ending alike | Someone who types "India" means it |
| "Name found in your text", with a warning | Labelling it "Same name" | "Chandika Textiles Exports" may be a different company from "Chandika Textiles" |
| Swapped letters count as one mistake | Counting each wrong letter | "Mantahn" for "Manthan" counted as two mistakes and found nothing |
| Say what the filters are hiding | "No results" | The company exists, and the reader should know |
| Don't show an industry | Reading it from the company number | In this file, the industry digits don't fit the names |
| The results CSV says why each company matched | Company details only | A doubtful match should still look doubtful in Excel |

## Limits at filesure.in's size

These choices suit 600 companies and would need to change for a full register:

- **Speed.** Every search checks every company in the browser. With 100,000 mostly made-up companies, a normal search took about 0.2 seconds on my laptop, and a long paste about 2 seconds. A full register needs a search index on a server.
- **Spelling.** This file uses only 37 different name words, all far apart. Real names include pairs like Tata and Data, so spelling matches would need stricter limits.
- **Company numbers.** The last six digits are unique here, but [real ones are numbered within each registrar's register](https://myhq.in/blog/cin-number), and [a number can be reissued](https://razorpay.com/rize/blogs/?p=789). Each company would need a history of numbers and old names. This file has one of each.
- **Names.** LLP and other endings, "&" for "and", and names typed in Indian scripts are not handled.
- **Ties.** Active, then newest, is enough for a few dozen results but not for thousands.

The iPhone tests use Safari's engine on a computer, not a real phone.
