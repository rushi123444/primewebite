# Prime Content Management Agency website
React (Vite) frontend + Python contact API. No PHP.

## Run locally
    npm install
    npm run dev
`npm run dev` serves the frontend only. To test the Python API locally, use `npx vercel dev`.

## Deploy on Vercel
1. Upload this folder to a GitHub repository.
2. In Vercel: Add New > Project > import the repository (preset: Vite) > Deploy.
   Or from this folder run: `npx vercel --prod`
3. For the email form, add environment variables in Settings > Environment Variables:
   - SMTP_USER = team.contentmanager@gmail.com
   - SMTP_PASS = Gmail App Password (Google Account > turn on 2-Step Verification > App passwords)
4. Redeploy, then send a test enquiry.

Never put the password in the code. The WhatsApp buttons work without any setup.

## Edit content
- Number, email, services, packages: `src/content.js` (email also in `api/contact.py`; set CONTACT_TO to override)
- Headline: `src/App.jsx`
- Colours and layout: `src/styles.css`
- Hero visual: `src/HeroScene.jsx`
