# Labish Roopani

[View my portfolio](https://portfolio-eight-lyart-95.vercel.app/) · [GitHub](https://github.com/LabishRoopani)

I build Flutter apps and Python tools. This site brings together my projects, work at ClusterCrew, education, certificates and résumé.

## Previews

![Desktop homepage](docs/desktop.png)

<img src="docs/mobile.png" width="300" alt="Mobile homepage with the navigation collapsed">

## How it works

- React and Vite, with plain CSS and locally bundled DM Sans and Instrument Serif.
- The work section pairs lightweight WebP previews with full-resolution galleries. Use the arrow keys to browse and Escape to close.
- The GitHub section checks public repositories against a curated list. The list remains usable if GitHub is unavailable.
- Formspree handles contact messages. The form validates input before submission. No email credentials are stored in the client.

## Run locally

Use a current Node.js LTS release with npm. From the project directory run

```sh
npm ci
npm run dev
```

For a production preview run

```sh
npm run build
npm run preview
```

Vite writes the production site to `dist/`. On Vercel use the Vite preset, build command `npm run build` and output directory `dist`. No environment variables are required for the current setup.

## Maintenance

Project text and gallery paths live in `src/data/portfolioData.js`. The preview indexes refer to the gallery in zero-based order. When changing a preview, add a matching WebP file in `public/previews/`. Repository summaries live in `src/components/GitHubSection.jsx`.

Before publishing a fork, replace the Formspree endpoint in `src/App.jsx`, personal assets, links and metadata with your own.
