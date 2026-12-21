# Manoj Kandan Mohan: portfolio

A static site in plain HTML, CSS and JavaScript. There is nothing to install or build.

## Run it in VS Code

1. Choose File > Open Folder and pick `manoj-portfolio`.
2. Accept the prompt to install the recommended Live Server extension.
3. Right-click `index.html` and choose Open with Live Server.

You can also double-click `index.html` to open it in a browser.

## Where to edit

| To change | Open |
| --- | --- |
| Intro, Nest and Verano summaries, experience, contact | `index.html` |
| Every case study: text, facts, results and screenshots | `js/cases.js` |
| The other 39 Behance projects | `js/more.js` |
| Extra Behance screens added to each case study | `js/screens.js` |
| Project cards and the case study view | `js/main.js` |
| Colours and layout | `css/style.css` |
| Screenshots | `img/` as WebP (keep the same file names) |
| Résumé page and PDF | `resume.html`; print it to `resume.pdf` (one A4 page) |
| Views, likes and shares | `js/stats.js` and `api/stats.js` (Upstash Redis on Vercel) |
| Page listing views, likes and shares for every project | `views.html` |
| Design process sections added to case studies that lacked a stage | `js/process.js` |
| 60-second summary and design process steps at the top of every case study | `js/steps.js` and `css/steps.css` |
| Short on time? tour for recruiters on the home page | `index.html` (section `#tour`) and `css/steps.css` |
| Company logos and which projects they belong to | `js/logos.js` and `img/logos/` |
| Countries that each project was read in | `api/stats.js` (country code only) and `js/stats.js` |
| Skip link, at-a-glance box, small-image sizing | `js/extras.js` |
| Share preview, search details | `og.jpg`, `favicon.svg`, `robots.txt`, `sitemap.xml`, the `<head>` of `index.html` |

## Put it online

Every push to `main` is published to https://manojkandan.vercel.app by Vercel, usually within a minute.
To set it up again elsewhere, import the GitHub repository in Vercel with the Other preset and no build command.
