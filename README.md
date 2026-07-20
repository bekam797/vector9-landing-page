# VECTOR/9 Landing Page

A cinematic, responsive landing page for a fictional orbital traffic intelligence company. It combines an editorial interface with a real-time WebGL2 shader background.

> VECTOR/9 is a fictional brand. The company name, statistics, email address, and product claims are placeholder content for this demo.

## Features

- Real-time WebGL2 background with scroll and pointer interaction
- Responsive desktop and mobile layouts
- Animated section reveals with reduced-motion support
- Interactive platform capability tabs
- Mobile navigation
- Custom SVG brand mark and favicon
- No image assets, database, API, or environment variables required

## Tech stack

- Next.js 16 with the App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Lucide React icons
- Raw WebGL2 and GLSL, without Three.js

## Requirements

- Node.js 20.9 or newer
- npm 10 or newer is recommended
- A browser with WebGL2 support

Check your Node.js version:

```bash
node --version
```

If you use `nvm`, run `nvm use`. The included `.nvmrc` selects Node.js 22.

## Run locally

```bash
git clone https://github.com/bekam797/vector9-landing-page.git
cd vector9-landing-page
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available commands

```bash
npm run dev        # Start the local development server
npm run typecheck  # Check TypeScript without creating output
npm run build      # Create a production build
npm run start      # Run the production build
```

For a production preview:

```bash
npm run build
npm run start
```

## Customize the page

### Brand, copy, navigation, and email

Edit [`app/page.tsx`](./app/page.tsx). The fictional contact address appears as `mission@vector9.space`; replace every occurrence before publishing.

The capability content is stored in the `capabilities` array near the top of the file. Update that array to change the interactive platform panel without changing its layout.

### Colors, typography, and layout

Edit [`app/globals.css`](./app/globals.css). The primary signal color is `#ff4d24`. Search for that value to change the accent consistently.

The page uses local system fonts, so it does not depend on an external font service. You can replace the `--font-sans` and `--font-mono` values in the `@theme` block.

### Shader background

Edit [`components/shader-background.tsx`](./components/shader-background.tsx).

Useful controls:

- `elapsed * 0.15` controls automatic animation speed.
- `scrollOffsetRef` controls how strongly scrolling moves through the scene.
- `dpr` controls render resolution and GPU cost.
- The three overlay elements at the bottom of the component control text readability.

The shader requires WebGL2. Keep the attribution comment and read [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md) before redistributing or using it commercially.

### Metadata and favicon

- Update title and description in [`app/layout.tsx`](./app/layout.tsx).
- Replace [`public/icon.svg`](./public/icon.svg) with your own favicon.

## Deploy

### Vercel

1. Push the repository to GitHub.
2. Import the repository into Vercel.
3. Keep the detected Next.js settings.
4. Deploy. No environment variables are required.

### Other Node.js hosts

Use these commands:

```bash
npm install
npm run build
npm run start
```

The host must provide Node.js 20.9 or newer.

## Before publishing your version

- Replace the fictional VECTOR/9 brand and business claims.
- Replace `mission@vector9.space` with your email or form.
- Replace the favicon and metadata.
- Add a social sharing image for your domain.
- Confirm your rights to use and redistribute the shader. See [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md).
- Test performance on a real mobile device. WebGL performance varies by GPU.
- Run `npm run typecheck` and `npm run build`.

## Project structure

```text
app/
  globals.css                 Global styles and visual system
  layout.tsx                  Metadata and root layout
  page.tsx                    Page content and interactions
components/
  shader-background.tsx       WebGL2 renderer and GLSL shader
public/
  icon.svg                    Site favicon
```
