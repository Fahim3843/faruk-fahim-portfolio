# Faruk Fahim — Next.js 3D Portfolio

## প্রয়োজন
- Node.js 20.9 বা তার পরের LTS সংস্করণ
- npm

## লোকালি চালানো
```bash
npm install
npm run dev
```
তারপর http://localhost:3000 খুলুন।

## Production build
```bash
npm run build
npm run start
```

## Vercel deployment
1. এই ফোল্ডার GitHub repository-তে push করুন।
2. Vercel-এ New Project → Import Git Repository নির্বাচন করুন।
3. Framework preset Next.js রাখুন; build command `next build` (default) এবং output directory ফাঁকা রাখুন।
4. Deploy করুন।

## AWS Amplify
Amplify Hosting-এ GitHub repository connect করুন। Next.js SSR support-এর জন্য Amplify-এর বর্তমান Next.js compute support ব্যবহার করুন; সাধারণ static export হিসেবে configure করবেন না।

## Stack
- Next.js App Router + React + TypeScript
- Three.js via React Three Fiber + Drei
- Framer Motion
- Lenis smooth scroll
- Lucide icons

## Notes
- Portrait: `public/images/faruk-fahim.webp`
- Contact and social links are based on details provided in the conversation.
- CDN Google Fonts require internet access. System fallback fonts are included.
- 3D canvas uses capped device pixel ratio and compact instanced particles. For low-end devices, reduce `Sparkles` count or disable the scene using a media query.
- Credentials and project claims are supplied content, not independently verified.


## Readability & Performance Update
- Body text, navigation, cards and project descriptions now use larger sizes and stronger contrast.
- Added a practice highlights strip and a four-step working approach section.
- Reduced 3D geometry and particle counts and capped render pixel ratio for smoother performance on more PCs.
- Accessibility focus states and mobile layout refinements added.
