# rahuld.me

Portfolio and resume for Rahul Dahake, a senior frontend and full-stack web developer. Live at [rahuld.me](https://rahuld.me/).

The site is static HTML, CSS, and JavaScript. There is no build step and no package manager.

## Pages

- `index.html` — portfolio: WebGL background, project work, timeline, and contact
- `resume.html` — printable resume

## Layout

```
index.html
resume.html
css/styles.css
js/main.js           entry module
js/webgl-hero.js     pointer-reactive WebGL field, with a 2D canvas fallback
js/architecture.js   systems section
js/motion.js         scroll and cursor motion
```

`js/main.js` is loaded as an ES module, so the pages need to be served over HTTP. Opening `index.html` directly from the file system will not run the scripts.

## Run locally

Node is used only to serve these files. Nothing in the site is written in another language.

From this folder:

```bash
npx serve
```

Then open the URL it prints (usually [http://localhost:3000](http://localhost:3000)). The resume is at `/resume.html`.

Motion respects `prefers-reduced-motion`. If WebGL is unavailable, the hero falls back to a 2D canvas.
