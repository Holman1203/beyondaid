# Beyond Aid Empowerment Foundation — Website

React + TypeScript + Tailwind CSS (Vite), Lucide icons, React Router.

## Run
```
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Editing content
All text lives in **`src/content/site.ts`**: contact details, vision/mission/values, programmes, projects, impact figures, news, documents.
Anything marked `placeholder: true` shows a "Sample content" badge — replace it and remove the flag once verified.
Impact figures: set real numbers and `impactIsPlaceholder = false`.
Approved PDFs: put them in `public/documents/` and list them under `documents`.

## Admin editor (no coding)
Open `/admin` (not linked in the menu). Edit any section, then:
- **Save preview**: shows your edits on this browser only, to check them.
- **Download content.json**: put this file in `public/` and redeploy to publish for everyone.
`/admin` changes nothing live by itself, so it needs no login; whoever can upload files to the site controls publishing.
For multi-user editing with logins and instant publishing, a hosted backend (e.g. Supabase) would be the next step.

## Forms
Forms validate on the client. Set `VITE_FORM_ENDPOINT` in a `.env` file (e.g. a Formspree URL) to deliver submissions; without it the site runs in demo mode and nothing is sent.

## Donations
No payment is implemented. Connect an approved gateway in `src/pages/GetInvolved.tsx` (the `#donate` section).

## Deploy
Static site — deploy `/dist` to Vercel/Netlify/any host. Add an SPA fallback so all routes serve `index.html`.
