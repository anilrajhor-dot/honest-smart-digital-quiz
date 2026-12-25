# Honest. Smart. Digital. Quiz - Final Fix Acceptance Report (25 Dec 2026)

## 1. Option-length cue: DONE
Rank of the correct answer by option length (1 = longest, 4 = shortest).

| | Longest | 2nd | 3rd | Shortest |
|---|---|---|---|---|
| English | 108 (27.0%) | 117 (29.2%) | 97 (24.2%) | 78 (19.5%) |
| Hindi | 102 (25.5%) | 124 (31.0%) | 88 (22.0%) | 86 (21.5%) |

- Correct-longest: English 27.0%, Hindi 25.5% (was 2nd-longest in 64.5% before).
- Highest rank share: English 29.2%, Hindi 31.0% (limit 32%). Lowest: English 19.5%, Hindi 21.5% (limit 18%).
- Length ties between correct and another option: 0 in English, 0 in Hindi. Duplicate options: 0.
- Only option wording was edited. Questions, correct options, explanations, chapters unchanged (checked against previous bank).
- Lengthened distractors carry added plausible detail; no filler tails. Repeated-tail scan (last 3 words of every option, English and Hindi): no phrase is used as a tail in more than 5 questions among lengthened options; the only repeated endings are short natural wrong-options such as "Hide it from the bank" (2 questions).

## 2. Topic A difficulty: DONE
- Medium to Hard (Topic A): HSD-002, 012, 014, 022, 039, 040
- Hard to Medium (elsewhere): HSD-124, 138, 327, 337, 362, 378
- Totals unchanged: Easy 160 / Medium 160 / Hard 80.

## 3. Hindi polish: DONE
Search for " ?" in all Hindi text (questions, options, explanations): 0 results. Source text has no space before "?" or "।". In the PDF, the font spacing may make a small visual gap; the text itself has none.

## 4. Unchanged checks: DONE
- 400 questions; A/B/C/D = 100/100/100/100.
- Chapter coverage 108/108.
- English/Hindi parity kept; numbers and rupee amounts identical.
- Draw rule: at most 2 same-template calculation questions in any 10-question quiz (implemented, kept).
- Mobile tests (360/390/412 px), Hindi font >= 16px, no external requests: passed.
- Service worker cache bumped to hsdq-v3 so installed copies refresh.
