# Clothing Rail

An interactive clothing collection built with React, TypeScript, Vite, and Tailwind CSS. Browse ten garments on the rail or open one from the collection index to see its front, side, and back. All 30 product images are served from the project.

## Live demo

Use the button below to create a Netlify deployment. After the first successful deploy, copy the production URL from **Domain management → Production domains** and add it to the README.

<!-- Replace the example address with your production URL, then uncomment this line.
[Open the live demo](https://your-site-name.netlify.app)
-->

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/ayushsahu093-hue/clothingbrand-)

## Run locally

Use Node.js 24 and npm. From the repository root, run:

```sh
npm ci
npm run dev
```

Open [the local development server](http://localhost:5173) or the address Vite prints.

To build and preview the production site locally, run:

```sh
npm run build
npm run preview
```

## Deploy your GitHub branch to Netlify

For automatic deploys from this repository, choose **Add new project → Import an existing project** in Netlify, connect GitHub, and select `clothingbrand-` with `main` as the production branch. Keep the base directory at the repository root. [Netlify repository deployment guide](https://docs.netlify.com/start/quickstarts/deploy-from-repository/)

The root [`netlify.toml`](netlify.toml) selects Node.js 24, runs `npm run build`, and publishes `dist`. It installs the development tools and optional native packages used by Vite and Tailwind. The site requires no project secrets or API keys.

## Project structure

| Path | Purpose |
| --- | --- |
| [`src/components/clothing-rail-demo.tsx`](src/components/clothing-rail-demo.tsx) | Collection names, prices, and image paths |
| [`src/components/ui/product-rail-gallery.tsx`](src/components/ui/product-rail-gallery.tsx) | Interactive rail and garment detail panel |
| [`public/garments/`](public/garments/) | Transparent front, side, and back PNGs |
