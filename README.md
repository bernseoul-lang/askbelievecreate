<div align="center">

<img src="assets/banner.svg" alt="Dream Believe Create banner" width="100%"/>

# 🌸 Dream • Language • Ask • Believe • Create 🌸

### A cute pink website for young girls who want to achieve their dreams ✨

[![Live Demo](https://img.shields.io/badge/✨_Live_Demo-ff7eb6?style=for-the-badge&logo=googlechrome&logoColor=white)](https://bernseoul-lang.github.io/askbelievecreate/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)](#)
[![Vite](https://img.shields.io/badge/Vite-8-ffb6d9?style=for-the-badge&logo=vite&logoColor=white)](#)
[![Deploy](https://img.shields.io/github/actions/workflow/status/bernseoul-lang/askbelievecreate/deploy.yml?style=for-the-badge&label=deploy&color=c9a3ff)](https://github.com/bernseoul-lang/askbelievecreate/actions/workflows/deploy.yml)

</div>

---

## 💖 About

**Dream • Believe • Create** is a sparkly, pink, single-page website designed to encourage
young girls to dream big, speak kindly to themselves, ask brave questions, believe in
their own magic, and create the life they imagine — one small step at a time.

> "She believed she could, so she did." 💫

## 🔗 Try it live

👉 **[bernseoul-lang.github.io/askbelievecreate](https://bernseoul-lang.github.io/askbelievecreate/)**

## 🌟 What's inside

| Section | What it's about |
|---|---|
| 🌙 **Dream** | Encouragement to imagine big, bold dreams |
| 💬 **Language** | Swapping negative self-talk for kind, confident words |
| ❓ **Ask** | Prompts to stay curious and keep learning |
| 💖 **Believe** | A reminder that belief turns dreams into plans |
| 🎨 **Create** | An interactive "Make a Wish" box to write down a dream |

## 🎀 Preview

<div align="center">
<img src="assets/footer.svg" alt="cute pink footer decoration" width="100%"/>
</div>

The site features:
- 🌸 Floating sparkles, hearts, and butterflies drifting across the screen
- 👑 A bouncing crown header
- 🎨 Soft pink & lavender gradients with hand-styled cards
- ✨ An interactive wish-making box that responds with encouragement

## 🛠️ Tech stack

| Layer | Choice | Why |
|---|---|---|
| UI | **React 19** | Functional components, hooks (`useState`, `useMemo`) for the wish form and sparkle field |
| Build tool | **Vite 8** | Instant HMR dev server, fast esbuild-based production bundling |
| Styling | Plain **CSS** (custom properties, no UI library) | Full control over the hand-tuned pink theme and CSS animations |
| Deployment | **GitHub Actions → GitHub Pages** | CI builds the app and publishes `dist/` on every push to `main` |
| Linting | **ESLint** (flat config) with `eslint-plugin-react-hooks` | Catches hook-rule violations and unused code |

### Architecture

The page is composed of small, single-responsibility components:

```
App
├── Sparkles          ← background particle field (useSparkles hook + useMemo)
├── Header             ← title, crown, in-page nav
├── Dream / Language / Ask / Believe   ← static content sections (Section wrapper)
├── Create             ← controlled form, local state, no backend
└── Footer
```

- `useSparkles` (custom hook) generates a memoized array of particles with randomized
  position/timing — computed once per mount, not on every re-render.
- `Section` is a small reusable layout component (`id`, `step`, `title`, children) so each
  content section shares the same card styling without duplicating markup.
- `Create` demonstrates basic controlled-input state management (`useState` for the
  textarea value and the resulting encouragement message).

## 🚀 Run it locally

```bash
git clone https://github.com/bernseoul-lang/askbelievecreate.git
cd askbelievecreate
npm install
npm run dev       # start the Vite dev server with HMR
npm run build     # production build → dist/
npm run preview   # preview the production build locally
npm run lint       # run ESLint
```

Or skip all that and just visit the [live demo](https://bernseoul-lang.github.io/askbelievecreate/).

## 📁 Project structure

```
askbelievecreate/
├── .github/workflows/deploy.yml   ← CI: build & deploy to GitHub Pages
├── index.html                      ← Vite entry HTML
├── src/
│   ├── main.jsx                    ← React root
│   ├── App.jsx                     ← composes all sections
│   ├── index.css                   ← global pink theme styles
│   ├── hooks/
│   │   └── useSparkles.js          ← background particle generator hook
│   └── components/
│       ├── Sparkles.jsx
│       ├── Header.jsx
│       ├── Section.jsx
│       ├── Dream.jsx
│       ├── Language.jsx
│       ├── Ask.jsx
│       ├── Believe.jsx
│       ├── Create.jsx
│       └── Footer.jsx
├── assets/                         ← README banner/footer illustrations (SVG)
├── public/                         ← static assets served as-is (favicon)
├── vite.config.js
└── package.json
```

---

<div align="center">

Made with 💗 for every girl who dreams big.

</div>
