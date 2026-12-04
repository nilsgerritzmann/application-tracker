# Application Tracker

A single page tool that runs a whole job search. It replaces a Notion job list with a pipeline board, a day planner, a job radar and an assistant. I built it with Claude as a side project during my own job search and use it every day.

![Pipeline overview](docs/screenshot.png)

## What it does

- **Pipeline board** with six phases (saved, cover letter, applied, test, interviews, offer). Each column shows one card at a time, the next ones stick out below as tabs. Scroll to page through a column.
- **Detail window** per application with interview rounds, next step and due date, contact, notes, learnings and an automatic history.
- **Day planner** that reads the calendar, ticks off finished blocks and shows how much time is left for learning in quiet weeks.
- **Job radar** with scored job postings. One click moves a posting onto the saved list.
- **Weekly stats** for applications sent, replies, learning hours and mental maths practice.
- **Mental maths trainer** with timed sessions and an error analysis.
- **Assistant** that can read and change the pipeline and calendar with tools, for example "move Contoso to test and plan 90 minutes of practice".
- **Three looks**: Classic, Soft Light and Graphite Night.

![Detail window](docs/detail.png)

## How it is built

- One HTML file (`index.html`), no framework and no build step. Plain JavaScript, CSS variables for the looks.
- In its original form it runs as a Claude artifact and talks to a managed database, Google Calendar, Gmail, Notion and web search through the Claude runtime (`window.claude.use(...)`).
- `demo.js` is a small stand in for that runtime. It provides an in browser database, a demo calendar and sample data, so everything can be tried without an account. Changes are kept in the browser's local storage.

## Run the demo

Open `index.html` in a browser. Nothing else is needed.

To serve it, for example with GitHub Pages, publish the repository root. To reset the demo data, run `__COCKPIT_DEMO__.reset()` in the browser console.

Features that need Claude itself (assistant, interview dossiers, cover letter drafts, Gmail suggestions) are not part of the demo and show a short notice instead.

## Notes

- All names, companies and postings in the demo are made up.
- The prompts in the code are in German because the tool was built for German job postings. The interface is English.
- Before using it for real, replace the placeholder profile text (`PROFIL`) in `index.html` and the Notion link (`RADAR`).

## License

MIT, see `LICENSE`.
