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
