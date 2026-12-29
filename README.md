# 🦅 lorythehawk.github.io

Personal website of **Lorenzo Ferraioli**, M.Sc. Banking & Finance student at UCSC Milan, on exchange at Kozminski University, Warsaw.

👉 **Live:** https://lorythehawk.github.io

## ✨ Features

- 🫧 Liquid Glass design: glass cards over soft light, dark and light theme that follows the device
- 📈 A playful animated "stock chart" of my career (hover the dots!)
- 🎯 Internship badge: Investment Banking (M&A / ECM) or Capital Markets from January 2027
- 🗂️ Projects: Vintage Cars investment case, VaR & Expected Shortfall model, rgeassociated.it and this site
- 📖 Readable extracts of the two finance projects and of my bachelor thesis on Cat Bonds
- 🧭 Floating menu: a compact pill on desktop, a menu panel and an iOS-style tab bar on phones
- 📰 Finance ticker tape with very serious market data (COFFEE ▲ +42%)
- 🇮🇹 / 🇬🇧 Language switch and ☀️ / 🌙 light-dark theme
- 🎬 Count-up stats, skill bars and scroll animations
- 🦅 Easter egg: click the logo in the top-left corner

## 🛠️ Built with

Plain **HTML, CSS and JavaScript**: no frameworks, no build step. Hosted for free on **GitHub Pages**.

```
index.html   → content (English) and inlined CSS: design, themes, animations
script.js    → Italian translations, chart, ticker, interactions
fonts/       → self-hosted Inter and JetBrains Mono (OFL)
check-i18n.js → checks that every text has its Italian version (runs on every push)
```

Run it locally with a small web server, so the fonts load (browsers block them on files opened from disk):

```
npx http-server .
```

Before publishing a text change: `node check-i18n.js`.

## 📄 License

Code under the [MIT License](LICENSE). Personal content © Lorenzo Ferraioli.
