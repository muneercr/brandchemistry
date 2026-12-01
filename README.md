# Brand Chemistry — React website

Stack: React 18 + Vite + Framer Motion (plain CSS).

```bash
npm install
npm run dev
npm run build   # -> dist/
```

- Copy / services / FAQ / **team (placeholder data)**: `src/data.js`
- Team photos: `public/team-1.jpg` … `team-4.jpg` (1200×1500) — replace with real portraits
- Colors & type: CSS variables at top of `src/styles.css`
- Contact form: `src/components/Contact.jsx` (TODO: connect a backend)
- Do not commit `node_modules` (see `.gitignore`)

## Enquiries (contact form)
The form posts to `https://formsubmit.co/ajax/brand.chemistry.co@gmail.com` (see `src/components/Contact.jsx`).
**One-time activation:** after deploying, submit the form once yourself. FormSubmit emails
brand.chemistry.co@gmail.com an "Activate Form" link — click it. After that every enquiry arrives in that inbox
(check Spam the first time). If sending ever fails, visitors get a "send by email instead" link.
