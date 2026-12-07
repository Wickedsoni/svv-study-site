# ISM Arena: Sector Archive

An exam-prep study site for **Information Storage and Management (21CSE359T)**, SRM 2021 regulation, 75-mark end-semester paper. It has a cinematic, Hunger Games-inspired look and works fully offline.

**Live:** https://svv.garvitmaheshwari.in

## What's inside

| | |
|---|---|
| Syllabus topics | 52 across 5 units ("sectors"), each taught as a 9-part lesson |
| Exam questions | 145, including all 60 Part B/C PYQs from the 21CSE359T papers (Nov 2024 to May 2026) with model answers |
| Flashcards | 129 |
| Quiz MCQs | 121, per unit plus a 30-question mixed mock |
| Numericals | 18 worked problems, plus a formula sheet and exam calculators |

The 9 lesson steps for each topic are: simple meaning, a real-life analogy (many from Android apps), a diagram to redraw from memory, key points, formulas with a worked numerical, a mnemonic, how to write the 2-mark and long answers, common mistakes, and a self-check.

Other parts of the site:

- **Big picture** for each unit: groups the syllabus topics into a few core ideas and shows where topics overlap.
- **Syllabus and PYQ analysis:** the paper pattern (Part A 20×1, Part B 5×8 either/or, Part C 1×15), how often each topic has been asked, and predicted questions.
- **Threat level** badges (H / M / L) on every topic, based on how often it has been asked.
- **Last-minute revision** sheets, printable per unit or for the whole syllabus.
- **Notes and progress:** your answers, notes and progress are saved in the browser's localStorage under the prefix `ism:`. The *My notes & backup* page exports and imports them.

## The arena theme

- **Two looks.** Dark *Arena* is the default; the **ARENA / CAPITOL** button switches to the light *Capitol* look. Both use muted charcoal or ivory with brass accents, plus a slim arrowhead cursor and a sighting-ring cursor over anything clickable.
- **Book quotes.** A short, attributed line from Suzanne Collins' *Hunger Games* books opens every topic, unit and quiz.
- **Cleared moments.** Clearing a topic, or a whole sector, shows a full-screen moment with a quote.
- **Arena lens.** Each unit page has a table that explains the unit's concepts through the arena. For example, a backup is a hidden stash, RPO is how many days of supplies you can afford to lose, and multipathing is a second escape route.
- **Arena mnemonics.** All 52 topics have a Hunger Games mnemonic that uses the same letters as the regular one. For example, disk parts are "**P**eeta **S**erves **H**ot **A**pple **C**akes" (Platter, Spindle, Head, Actuator, Controller).

The visuals are original, with no franchise logos or artwork. The quotes are brief and attributed, and are included for personal study.

## Run it locally

There is no build step. It's plain HTML, CSS and JavaScript.

- **Windows:** double-click `Open ISM Study Kit.bat`.
- **Any OS:** open `index.html` in a browser.

To serve it locally instead: `python -m http.server`, then visit http://localhost:8000.

## Project layout

```
index.html, unit.html, topic.html, ...   one HTML shell per page type
js/app.js          renders every page from the data files
js/diagrams.js     inline SVG diagram helpers
css/style.css      base styles + arena theme
fonts/             Cormorant Garamond, Inter, IBM Plex Mono (SIL OFL, licences included)
data/unit1-5.js    topics, lessons, diagrams, flashcards, quizzes
data/exam.js       papers, pattern, syllabus map, PYQs with answers, predictions
data/formulas.js   formula sheet and numericals (with self-checks)
data/arena.js      book quotes and per-unit arena lens
data/arena-mn.js   arena mnemonics for every topic
```

To add or fix content, edit the files in `data/`. The pages pick up the changes on the next reload.

## Deployment

Every push to `main` deploys automatically on Vercel to `svv.garvitmaheshwari.in`, and to `svv-study-site.vercel.app` as well. The repository and domain still carry the name "svv" because this repo first hosted the Software Verification & Validation study site. That version is kept in the git history at commit `41cb499`.
