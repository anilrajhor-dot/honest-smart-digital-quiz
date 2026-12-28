# Honest Smart Digital Quiz - Changelog

## Version 2.3 (28 Dec 2026)
- Matches book revision 1.1. HSD-164 (loan reserve) now follows the amended checklist on page 227: keep at least one instalment in reserve and aim for three. Options and explanations updated in English and Hindi; the answer is still C.
- No other question changed, and no book page numbers moved.
- Question bank CSV, Excel and PDF rebuilt. Service worker cache v9.

## Version 2.2 (28 Dec 2026)
- 4 new questions so every chapter with teaching content is covered again: HSD-401 and HSD-402 (Chapter 58, disputes and recovery calls, pages 273-274) and HSD-403 and HSD-404 (Chapter 59, growing the right way and overtrading, pages 278 and 283).
- The bank now has 404 questions, A/B/C/D = 101 each, Easy/Medium/Hard = 161/162/81. The home screen count updates by itself.
- Question bank CSV, Excel and PDF rebuilt with the 4 new questions.
- Service worker cache v8 so returning visitors get this version.
- Note: the Daily 5 set for a given day is drawn from the larger bank, so it differs from the set version 2.1 would have shown.

## Version 2.1 (28 Dec 2026)
Checked all 400 questions against the final book (534 pages, 28 Dec 2026). No answer key was wrong. 89 questions corrected; still 400 questions, A/B/C/D = 100 each.
- Chapter references: 46 questions pointed to the wrong chapter (for example, questions marked Chapter 56-61 were really from Chapters 60-65). All now point to the chapter that holds the answer.
- Book page on every answer: after each answer and in the review, the app shows "Book: Chapter N, page P" with the chapter title.
- Explanations: 21 explanations corrected to match the book's own words (for example HSD-164 reserve rule, HSD-297 15-day payment rule, HSD-170 penal charges).
- Calculations: HSD-275 and HSD-276 stock days now 30.4 and 36.5 days (were rounded wrongly); HSD-173 EMI distractors corrected.
- Two possible answers removed: 12 questions had a second defensible option or a repeated option (for example HSD-286, HSD-287, HSD-260, HSD-232).
- Hindi: 23 questions corrected (for example HSD-185 "गैर-कर लाभ", not "कर-रहित लाभ").
- Chapter Quiz: new "All topics (any chapter)" choice, and each chapter now shows its title.
- Unfinished quiz: if the app closes mid-quiz, a "Continue quiz" card appears on the home screen (Test Mode timer included).
- Progress: "Questions answered" now counts only questions actually answered (Test Mode skipped questions were counted before).
- Add to Home Screen: new manifest.json, icon-192.png and icon-512.png.
- Service worker cache v7 so returning visitors get this version.
- Question bank CSV, Excel and PDF rebuilt; new Book_Page and Chapter_Title columns; Excel sheet "Changes in 2.1" lists every changed question.
Still: no login, no personal data, no ads, offline after first visit.


## Version 2.0 (27 Dec 2026)
New, borrowed from the Banker-Doctor quiz style: no question content changed (400 questions, A/B/C/D 100 each).
- Navy and gold header, hero banner, gold Start Learning button.
- Daily 5 Challenge: same 5 questions for everyone each day, streak and 28-day calendar.
- Learning dashboard: accuracy, chapters practised, chapter map (108), last 7 days chart, strong and weak chapters, score history chart.
- 10 badges (answers, streaks, perfect score, chapters mastered). New badge is shown on the result page.
- Revision mode: practise chapters scored below 60%.
- Light/dark theme, text size A / A+ / A++, celebration on/off, How to use, feedback email (no personal data).
- Service worker cache v6 so returning visitors get this version.
Still: no login, no personal data, offline, 16px minimum text.

## Version 1.x
Earlier fixes (blind Test Mode, certificate, share text, email report, Hindi polish).
