<<<<<<< HEAD
# Tech Pooja AI — Neon 3D Website

React + Vite + Three.js (React Three Fiber) website in the neon purple/cyan style of the Tech Pooja AI promo video.

## Run (Windows / VS Code)
1. Unzip and open the `tech-pooja-ai-website` folder in VS Code.
2. Terminal → New Terminal, then run `npm install`.
3. Run `npm run dev` and open the `http://localhost:...` link.

Build for publishing: `npm run build` (output in `dist/`).

## What's inside
- `src/Scene3D.jsx` — the 3D hero: rotating particle AI brain, glossy 3D objects (rings, knot, stars, cubes, braces, code tag, bulb, document, database, magnifier, chat bubble, play button, hearts) that pop in per slide, stars, sparkles, mouse parallax.
- `src/App.jsx` — 4-slide hero (Home, Learning, Projects, Videos; auto-plays, pauses on hover), About with 3D tilting photo, Learning, Projects (AI Knowledge Assistant), AI Tools, Videos, Contact.
- `src/styles.css` — neon theme and mobile layout.

## Before publishing
- In `src/App.jsx`, replace `YOUR-EMAIL@example.com` with the real email.
- Check the Instagram link (`INSTAGRAM` at the top of `src/App.jsx`).
- Add real links for the project and the reel cards.

## Contact section (3D + working form)
Files: `src/contact/ContactSection.jsx` (layout, 3D visual, form), `src/contact/ContactScene.jsx` (Three.js globe, orbit rings, particles, camera parallax), `src/contact/sendMessage.js` (validation + sending), `src/contact/contact.css` (styles). Banner art: `public/contact-banner-art.jpg` (left side of your Contact banner image). The left side is a sliding banner: slide 1 is the banner art, slide 2 is the 3D globe view; it auto-slides every 6.5s, pauses on hover, and can be swiped on phones. To add another slide, add an entry to `visualSlides` in `ContactSection.jsx`. Portrait: `public/pooja-contact.jpg` (a tighter crop of `public/pooja-photo.jpg`; the original is unchanged).

No new npm packages were needed. The form sends through **Formspree** (free plan available).

### Connect the form (5 minutes)
1. Go to https://formspree.io, sign up, and click **New Form**. Use the email address where you want to receive messages.
2. Copy the form ID: the endpoint looks like `https://formspree.io/f/abcdwxyz`, so the ID is `abcdwxyz`.
3. In the project folder, copy `.env.example` to a new file named `.env`, and set `VITE_FORMSPREE_FORM_ID=abcdwxyz`.
4. Restart `npm run dev`, send yourself a test message, and confirm the email arrives (Formspree asks you to confirm the first submission).
5. When you publish (Netlify, Vercel, etc.), add the same `VITE_FORMSPREE_FORM_ID` variable in the hosting site's environment settings, then rebuild.

Until the ID is set, the form shows "The contact form isn't connected yet" instead of pretending the message was sent. `.env` is in `.gitignore`, so it won't be committed.

### What the form does
- Required fields; name at least 2 characters; phone 7–15 digits (`+`, spaces, dashes allowed); valid email; message at least 20 characters. Errors show under each field.
- While sending, the button is disabled with a spinner, and repeat clicks are ignored. Success only appears after Formspree confirms; failures, timeouts and network errors show a red message.
- A hidden "honeypot" field quietly drops spam bots.
- `prefers-reduced-motion` turns the animations off. Mobile uses fewer particles and a lower render resolution.
=======
# Tech Pooja AI — 3D Animated Portfolio

## Requirements
- Node.js 18.18+ (Node.js 20 LTS recommended)
- npm

## Run locally
1. Extract the ZIP and open this folder in VS Code.
2. Open Terminal in this folder.
3. Run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually http://localhost:5173).

## Build for production
```bash
npm run build
npm run preview
```

## Personalize before publishing
- In `src/App.jsx`, replace the About copy with your real bio.
- Replace the sample project cards with actual projects, screenshots and live demo links.
- Update the services to match work you can deliver.
- Replace every `YOUR-EMAIL@example.com` with your real business email.
- Add your actual social links.
- The project cards are sample concepts; do not present them as completed client work until you replace them with real work.

## Deploy to Vercel
1. Push this folder to GitHub.
2. Import the repository at https://vercel.com.
3. Select Vite.
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy.

## Contact form note
The sample form uses `mailto:` and opens the visitor's email application. For reliable lead collection, connect a backend or form service before production.

## 3D note
The hero uses procedural Three.js geometry, so it runs without external 3D assets. You can later add optimized `.glb` models through `useGLTF` from `@react-three/drei`.
>>>>>>> origin/premium-3d-upgrade
