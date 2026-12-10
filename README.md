<div align="center">

<img src="public/og.png" alt="Sarthak Patil: MLOps Engineer and AI Researcher" width="100%" />

# sarthakpatil.in

**The portfolio of Sarthak Patil: MLOps engineer, AI researcher and full-stack developer.**
A monochrome single-page site with liquid-glass surfaces, a liquid cursor, inertial scrolling and live GitHub analytics.

[**Live site**](https://sarthakpatil.vercel.app) · [Résumé](https://sarthakpatil.vercel.app/SarthakPatil.pdf) · [GitHub](https://github.com/Precise-Goals) · [LinkedIn](https://linkedin.com/in/sarthaktpatil) · [Writing](https://preciseblogs.pages.dev)

![React 19](https://img.shields.io/badge/React-19-111?logo=react&logoColor=fff)
![Vite](https://img.shields.io/badge/Vite-8-111?logo=vite&logoColor=fff)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-111?logo=tailwindcss&logoColor=fff)
![Lenis](https://img.shields.io/badge/Lenis-smooth%20scroll-111)
![Deploy](https://img.shields.io/badge/deploy-Vercel-111?logo=vercel&logoColor=fff)

</div>

---

## Four monochrome themes

The site uses no colour, only light, weight and motion. Each theme is designed on its own rather than auto-inverted, and switching wipes the new theme in as a circle from the button you clicked.

| Obsidian | Graphite |
| :---: | :---: |
| ![Obsidian theme](docs/theme-obsidian.jpg) | ![Graphite theme](docs/theme-graphite.jpg) |
| **Mist** | **Paper** |
| ![Mist theme](docs/theme-mist.jpg) | ![Paper theme](docs/theme-paper.jpg) |

## Highlights

- **Selected work, animated.** Each project card shows how the system works:
  - **Horizon:** a full self-healing loop. A node fails, the watchdog confirms after three missed heartbeats, the root cause is found, and services restart tier by tier in topological order.
  - **Intel agent framework:** the OpenVINO 1.6× speedup.
  - **Expendry:** the 50-token daily cap.
  - **FinVoice:** a multilingual waveform.
  - **Segmentia:** a segmentation-mask sweep.
  - **Falitric:** a 72-hour forecast.
- **Liquid glass.** Frosted surfaces with specular edges and a pointer-tracked sheen. Chromium adds true refraction through an SVG displacement map (`backdrop-filter: url(#liquid-glass)`).
- **Liquid cursor.** A glass lens that trails the pointer, stretches along its velocity, swells over controls, shows labels and pulls buttons magnetically. Fine pointers only.
- **Inertial scroll.** [Lenis](https://github.com/darkroomengineering/lenis) with eased anchor navigation, kept in sync with native scroll so observers keep working.
- **Live proof of work.** A GitHub contribution calendar, repository and follower counts, language mix, yearly cadence and stars vs forks. Everything falls back to a bundled snapshot if the network fails.
- **Project archive.** 16 projects filterable by AI/ML, Web3, Full-stack, DevOps and Mobile.
- **Experience, recognition and testimonials,** including client words from the Precise Goals freelance years.

| Work | Analytics |
| :---: | :---: |
| ![Selected work](docs/work.jpg) | ![GitHub analytics](docs/analytics.jpg) |

## Performance and accessibility

- No UI framework or animation library: CSS transitions plus a few targeted `requestAnimationFrame` loops. Lenis (a few kB gzipped) is the only runtime addition besides React.
- Every animation loop pauses off-screen, and the cursor loop sleeps when idle. The waveform updates the SVG directly instead of re-rendering React.
- Real backdrop refraction is limited to small surfaces (nav, menus, cursor). Large cards use a solid tinted glass so scrolling stays at 60 fps.
- `prefers-reduced-motion` turns off inertial scroll, autoplay, ambient motion and reveals.
- Keyboard focus rings, 44 px tap targets, a skip link, ARIA on menus, the carousel and charts, and no horizontal overflow from 375 px up.

## SEO and metadata

- Canonical URL, Open Graph `profile` and a 1200×630 `og.png`, plus a Twitter `summary_large_image` card.
- A `schema.org/Person` JSON-LD block listing education, skills and social profiles.
- `robots.txt`, `sitemap.xml`, `site.webmanifest`, an SVG favicon and PNG touch and manifest icons.
- `vercel.json` sets long-lived caching for hashed assets and sensible security headers.

## Run locally

```bash
bun install        # or: npm install
bun run dev        # http://localhost:5173
bun run build      # production build → dist/
bun run preview    # serve the build
bun run lint
```

## Edit the content

All copy lives in **[`src/data/profile.js`](src/data/profile.js)**: profile, stats, featured work, archive, experience, research, GitHub snapshot, skills, wins, leadership, certifications and testimonials. Every section renders from that file.

| Area | File |
| --- | --- |
| Design tokens, themes, glass, layout | `src/index.css` |
| Theme state + circular wipe | `src/hooks/useTheme.js` |
| Smooth scroll | `src/hooks/useSmoothScroll.js` |
| Scroll reveals | `src/hooks/useInView.js` |
| Cursor + magnetic buttons | `src/components/Cursor.jsx` |
| SVG refraction filters | `src/components/GlassDefs.jsx` |
| Hero dot field | `src/components/Hero.jsx` |
| Project illustrations | `src/components/Visuals.jsx` |
| GitHub charts | `src/components/Analytics.jsx` |

To swap the résumé, replace `public/SarthakPatil.pdf`. For design rules, see [`DESIGN.md`](DESIGN.md).

## Deploy

The site deploys to Vercel with zero config: import the repo, choose the Vite preset, and deploy. If the domain changes, update the canonical and OG URLs in `index.html`, `public/robots.txt`, `public/sitemap.xml` and `profile.site` in `src/data/profile.js`.

---

<div align="center">
<sub>Designed and built by <a href="https://github.com/Precise-Goals">Sarthak Patil</a> · Pune, India</sub>
</div>
