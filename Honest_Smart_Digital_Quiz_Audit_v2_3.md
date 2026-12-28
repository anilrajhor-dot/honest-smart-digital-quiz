# Honest Smart Digital Quiz: audit, versions 2.1 to 2.3, and book revision 1.1

28 December 2026. Live app checked: version 2.0 (repo commit of 27 Dec 2026). Book checked against: Honest. Smart. Digital. (534-page PDF, 28 Dec 2026).

## Summary

- All 400 questions were checked against the book, in English and Hindi. No answer key was wrong.
- 89 questions needed a correction. All 89 are fixed in version 2.1. The bank is still 400 questions with A/B/C/D 100 each.
- The app itself worked: every mode, both languages, scoring, saving progress, certificate and offline use passed. Version 2.1 adds book page references, resume of an unfinished quiz and a few fixes.
- Eight points in the book itself are listed at the end for you to decide. The book was not changed.

## Question findings (89 questions)

| Problem | Questions | Fixed how |
|---|---|---|
| Wrong chapter reference | 46 | Moved to the chapter that holds the answer |
| Hindi wording or meaning | 23 | Hindi rewritten to match the English |
| Explanation does not match the book | 21 | Explanation rewritten in the book's words |
| Two answers could be argued, or two options repeat | 12 | One option or the stem reworded |
| Explanation relies on a point not in the book | 6 | Explanation rests on what the book says |
| Calculation slip | 3 | Figures corrected |

Some questions had more than one problem, so the rows add to more than 89.

**Most important:**
- **Chapter block shift:** questions marked Chapters 56 to 61 were really from Chapters 60 to 65, and those marked 63 and 64 were from Chapters 56 and 57. This looks like the chapter numbers from an earlier edition. Examples: HSD-221 to HSD-227 (now Chapter 60), HSD-095 to HSD-100 (now Chapter 64), HSD-022 (now 61), HSD-023 and HSD-024 (now 62).
- **Chapter 107 questions:** HSD-264, 265, 268, 269 and 270 are about the AI-honesty material in Chapter 60 (p.290). They now point there.
- **HSD-275 and HSD-276 (stock days):** the keyed answers were "30 days" and "36 days". The correct figures are 30.4 and 36.5 days, and the formula is in Chapter 74 (p.359).
- **HSD-286 and HSD-287:** Chapter 34 calls the figure after supplier credit "your cycle in days", so a careful reader could pick another option. The question now says "money is locked up in stock and debtors for N days".
- **HSD-164:** the explanation said a one-month reserve "leaves no cushion". The book (p.224) sets one month as the minimum and says to aim for three.
- **HSD-173:** the EMI key ₹43,985 was right, but option B showed the wrong 12 per cent EMI (now ₹44,489).
- **HSD-185 (Hindi):** "कर-रहित लाभ" (tax-free) changed to "गैर-कर लाभ" (non-tax benefits), as in the book.
- **HSD-255:** reworded to a fake "merchant" UPI request, since person-to-person collect requests were stopped by NPCI in October 2025.

The Excel file's "Changes in 2.1" sheet lists every changed question and the fields that changed.

## App checks (version 2.0 live, and version 2.1)

Tested in a headless Chrome browser at 360, 390, 412 and 1024 pixels wide.

- **Passed in both versions:** Chapter, Quick, Test and Daily 5 modes; English and Hindi; Test Mode hides answers until submit; scoring; certificate; progress saved after reload; offline reload after first visit; no sideways scrolling; no script errors.
- **Scoring check:** answering every keyed option gives 10/10.
- **Upgrade check:** progress saved by version 2.0 is read by version 2.1 unchanged.
- **Fixed in 2.1:** "Questions answered" counted skipped Test Mode questions as answered.

## What is new in version 2.1

1. **Book page on every answer:** "Book: Chapter 37, page 169: Working Out Your Limit…" under each explanation and in the review.
2. **Chapter Quiz:** "All topics (any chapter)" is now the first choice, and each chapter in the list shows its title.
3. **Continue an unfinished quiz:** if the phone closes the app mid-quiz, the home screen offers "Continue quiz" or "Discard it". Test Mode keeps its timer.
4. **Add to Home Screen:** manifest.json and two icons.
5. **Question bank files:** CSV, Excel and PDF rebuilt with Book_Page and Chapter_Title columns.

## Not tested

- A real phone, iPhone Safari, and installing to the home screen.
- Read-aloud voices (the test browser has none).
- The live site after upload.

## Version 2.2 (added after your yes)

- 4 new questions, so every one of the 108 chapters has questions again: HSD-401 and HSD-402 on Chapter 58 (recovery calls, settling a quality dispute; pages 273-274), and HSD-403 and HSD-404 on Chapter 59 (overtrading warning sign, testing before expanding; pages 278 and 283).
- The bank now has 404 questions, with A/B/C/D 101 each. The app's home screen count updates by itself, and the CSV, Excel and PDF are rebuilt.
- Tested the same way as 2.1, plus a 4-question Chapter 58-59 quiz in both languages (all keyed answers score 4/4).

**The book still says 400 in three places (for you to decide):**
1. Page 10, How to Use This Book: "with 400 questions in English and Hindi".
2. Page 524, Also by the Author, and Free Tools: "Test yourself on this book: 400 free questions in English and Hindi."
3. Page 533, Your Next Step: "Take the Honest Smart Digital Quiz: 400 free questions in English and Hindi, from every chapter of this book."

"Over 400 questions" would cover future additions too.

## Book revision 1.1 and quiz version 2.3 (added after your yes)

The book was amended as revision 1.1 (see Honest_Smart_Digital_Change_List.docx): pages 3, 10, 227, 381, 405, 496, 524 and 533. The page count is still 534 and no page number moved, so the quiz page references are unchanged.

Quiz 2.3 changes one question to match: HSD-164 now follows the amended page 227 checklist ("at least one instalment; aim for three").

## Open points

- **Chapters 58 and 59:** their old questions belonged to Chapters 62 and 63. Version 2.2 adds two new questions for each.
- **HSD-066 and HSD-068 (break-even):** the arithmetic is right, but the book never shows how to work out break-even.
- **Existing users' chapter map:** progress kept on phones from version 2.0 still uses the old chapter numbers for the moved questions, so the chapter map may show a few chapters wrongly until they practise again.
- **Acceptance_Report.md** in the repo describes the 25 December version. It does not affect the app.

## Possible errors in the book (for you to decide)

1. **p.496, Factory licence row:** "10 or more workers with power, or 20 or more without" is the Factories Act, 1948 limit. Under the OSH Code, 2020, in force from 21 November 2025, it is generally 20 with power and 40 without. Please confirm against the official notification.
2. **p.381, Mukhtiar:** "His grandfather's shop across the street…" reads as Mukhtiar's grandfather, though he is first-generation. Suggested: "Across the street, Bunty's grandfather's shop had been selling cloth for sixty years, and Bunty, the grandson, now ran it."
3. **p.405:** "Their orders are large and they are less likely to disappear and a good supply record makes your name known." needs a comma after "disappear".
4. **p.168:** 75 per cent of ₹57.53 lakh is ₹43.15 lakh, which rounds to ₹43.2 lakh, not ₹43.1 lakh. The book uses 43.1 so the two parts add to 57.5.
5. **p.224 and p.227:** the chapter says "at least one month of instalments, and aim for three"; the checklist says "one or two instalments".
6. **p.115-116 and p.359:** stock days are measured against sales in Chapter 26 and against cost of goods sold in Chapter 74. Chapter 26 also says to check every month, while its checklist and p.359 say every quarter.
7. **p.154 and p.168:** Chapter 34 calls the figure after supplier credit "your cycle in days"; Chapter 37 uses "days money is locked up". Not wrong, but readers may mix them up.
8. **p.498:** total interest ₹2,74,823 against ₹2,74,820 from the rounded EMI. Rounding only.

All other worked examples checked (pp.30, 42, 44, 63, 71, 83, 96, 101, 119, 139, 155, 169-173, 178, 227, 229, 247, 351, 447, 498-499, 501-502, 509, 515) add up correctly.
