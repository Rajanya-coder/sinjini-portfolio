# Sinjini Rajguru — React Portfolio

A multi-page, responsive React portfolio with soft glassmorphism, light/dark theme toggle, Framer Motion transitions, project detail pages and downloadable resume.

## Run locally

1. Install Node.js (LTS recommended).
2. Extract this project.
3. Open a terminal in the project folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Personalise before publishing

- Replace `public/profile.jpg` with Sinjini's actual portrait. Use a well-lit, professional photo cropped vertically.
- Replace `public/resume.pdf` with the latest approved resume PDF. The supplied resume is included as a starting point.
- Update project content and links in `src/App.jsx` when project details or links change.
- The internship certificate is stored at `public/internship-certificate.pdf`.
- Project and internship screenshots are stored in `public/` and referenced from `src/App.jsx`.
- Add a repository URL for the Tea Sales Forecasting project if she has a public repository.
- Replace the supplied resume with the latest approved version before publishing.

## Pages

- `/` — Home
- `/about` — About, skills and education
- `/projects` — Project gallery
- `/projects/tea-sales-forecasting` — Tea sales project details
- `/projects/wine-quality-prediction` — Wine quality project details
- `/projects/credit-card-fraud-detection` — Fraud detection project details
- `/experience` — Detailed internship experience, project gallery and completion certificate
- `/contact` — Contact links

## Notes

- This is a frontend-only portfolio. The contact page uses email/social links; it does not submit a backend contact form.
- The profile photo uses a fallback monogram until `public/profile.jpg` is added.
- Project cards and project-detail pages use the supplied screenshots. The internship page includes four dashboard screenshots.
- Deploy to Vercel or another static hosting provider after running `npm run build`.


## Adding the two remaining certificate PDFs

A Certifications page is available at `/certifications`. Two PDFs are already included in `public/certificates/`. To add the other two certificates, save the downloaded PDFs directly inside that same folder using these exact filenames:

- `databases-sql-data-science-python.pdf` — Databases and SQL for Data Science with Python (IBM / Coursera)
- `cyber-security-fundamentals.pdf` — Cyber Security Fundamentals (University of London / Coursera)

Do not put these files in `src`. They belong in `public/certificates`. The page already links to these filenames, so no code changes are needed after adding them.
