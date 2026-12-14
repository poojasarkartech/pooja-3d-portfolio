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
