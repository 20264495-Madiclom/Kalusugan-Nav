# Kalusugan Nav PH

Bilingual (English / Tagalog) guide to PhilHealth benefits. Plain HTML5, CSS3 and JavaScript only. No frameworks.

## Files
- `index.html` (Home), `register.html`, `benefits.html`, `guide.html`, `faq.html`, `aid.html`, `references.html`
- 13 benefit pages: `b-*.html`
- `css/style.css` one stylesheet for the whole site (shared rules first, then rules for a single page, each scoped to that page's `<body class="p-...">`)
- `js/script.js` shared script: EN/TL toggle (saved between pages) and the situation pickers on Benefits and Guide
- `img/` photos used on the site (credits are listed on `references.html`)

## Before you submit
- Fill in the channel name and title for each YouTube link in the credits table on `references.html`.
- The rubric allows 3 or fewer external video links and at least 5 videos. The site currently links 6 YouTube videos and hosts none. Keep 3 of the links and add 2 or more videos you made yourself (put them in a `video/` folder with a `<video>` element, a poster image and a transcript or captions).
- Confirm the source and license of the photos marked "source to be confirmed" on `references.html`.
- Ask a Tagalog speaker to review the Tagalog text.

## Publish on GitHub Pages
1. Create a repository and upload everything in this folder to the root.
2. Settings > Pages > Deploy from branch `main` / root.
3. Put the live URL and the repo link in your submission.
