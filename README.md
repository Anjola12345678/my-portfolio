# Michael Akintunde — Portfolio

A personal portfolio built with React, Vite, and Tailwind CSS, with scroll
animations (AOS) and interactive motion (Framer Motion), plus a light/dark
mode toggle.

## Run it locally

1. Open this folder in VS Code.
2. Open a terminal (Terminal -> New Terminal) and run:

   npm install
   npm run dev

3. Open the URL shown in the terminal (usually http://localhost:5173).

## Edit your content

All the text on the site (name, bio, skills, projects, experience, contact info)
lives in one file: src/data/portfolio.js. Edit that file and the whole site
updates -- you don't need to touch any component code.

## Dark mode

Click the sun/moon icon in the top navbar (desktop and mobile) to switch
between light and dark. The choice is saved in the browser (localStorage) and
respects the visitor's system preference on their first visit. Colors for both
modes are defined as CSS variables in src/index.css -- edit the `.dark { ... }`
block there to tune the dark palette.

## Animations

- AOS (Animate On Scroll) handles section reveal animations as you scroll --
  configured in src/App.jsx, applied via `data-aos="..."` attributes on
  elements.
- Framer Motion handles interactive animation: the hero's entrance sequence,
  button/card hover and tap effects, the mobile menu open/close, and the
  theme toggle icon swap.

## Build for deployment

   npm run build

This creates a dist/ folder with the production-ready site, which you can
deploy to Vercel, Netlify, GitHub Pages, or any static host.

## Project structure

src/
  components/   -> Navbar, Hero, About, Skills, Experience, Projects, Contact, Footer, ThemeToggle
  hooks/        -> useTheme.js (dark/light mode logic)
  data/         -> portfolio.js (all your editable content)
  index.css     -> theme tokens (light + dark colors, fonts) and global styles
  App.jsx       -> assembles all sections, initializes AOS
