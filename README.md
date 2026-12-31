# TalentDesk — Recruitment Pipeline

A recruiter workflow prototype for organizing candidate records by application stage. Built with **HTML, CSS and JavaScript**, it demonstrates pipeline management without making automated hiring decisions.

**Live demo:** https://smart-recruitment-platform-red.vercel.app  
**Source:** https://github.com/Mehek-04/smart-recruitment-platform

## Product capabilities
- View candidates grouped by application stage.
- Search by candidate name, role or skill.
- Move candidates between pipeline stages.
- Open candidate profile summaries.
- Add candidate records.
- Persist demo records in browser localStorage.

## Engineering highlights
- Data-driven pipeline rendering.
- Form validation and candidate creation flow.
- Search and stage filtering.
- Browser persistence and Node.js smoke checks.
- Clear separation between recruiter workflow support and hiring decisions.

## Run locally
Open `index.html` in a modern browser.

Run checks with Node.js:
```bash
npm test
npm run check
```

## Responsible use and scope
All candidate records are fictional. Data stays in the current browser only; there is no server, login, external candidate source or automated ranking. This demo must not be used to make real employment decisions. Recruiters should use consistent, job-related criteria and human review.

## Production engineering roadmap
A production platform would need authenticated recruiter accounts, role-based access, secure candidate data storage, consent and retention controls, audit logs, input validation and access reviews.

## Interview discussion
Explain how you would model candidate-stage transitions, preserve an audit trail and protect sensitive candidate information in a real system.
