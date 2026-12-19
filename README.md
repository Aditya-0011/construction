# Construction page

The placeholder page for platform projects that are not ready yet or are under maintenance.

[![Vite](https://img.shields.io/badge/Vite-Build-646CFF?style=flat-square&logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4.3-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)

## Overview

A single static HTML page with no framework.

## Architecture

This section explains the technologies and physical layout of the construction page.

- **Build**: Compiled using Vite, with TypeScript for the one script
- **Package manager**: Managed and executed using `bun`
- **Styling**: Styled with Tailwind CSS v4 through `@tailwindcss/vite`

### Project structure

- `public/`: Static assets
- `src/main.ts`: Reads the query parameters
- `src/env.ts`: Validates the environment at runtime
- `env.config.ts`: Required environment variables and their check, shared by `src/env.ts` and `vite.config.ts`
- `src/index.css`: Tailwind entrypoint, font and accent colours
- `index.html`: The page itself
- `package.json`: Dependencies and scripts
- `vite.config.ts`: Vite configuration
- `vercel.json`: Rewrites every non-asset path to `index.html` and sets the security headers

## Features

This section outlines the capabilities of the construction page.

- **Two modes**: A construction page (sky) and a maintenance page (amber), chosen by a query parameter.
- **Project name**: The heading can name the project the visitor was looking for.
- **No framework**: Plain HTML with about 2 KB of JavaScript.

## Platform routing

Every path serves the same page. `src/main.ts` reads two optional query parameters:

| Parameter          | Effect                                                                                                                    |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| `ref`              | Project name shown in the heading, e.g. `?ref=blog`. Letters, digits, spaces, `.`, `_` and `-` only; up to 30 characters. |
| `maintenance=true` | Shows the maintenance page (amber) instead of the construction page (sky).                                                |

## Getting started

This section explains how to run the construction page locally.

### Prerequisites

- [Bun](https://bun.sh/) to manage dependencies and run scripts

### Configuration

Copy `.env.sample` to `.env` and fill in these variables. The build fails if one is missing or is not an absolute http(s) URL; the dev server only warns.

| Variable        | Description                                         | Required |
| :-------------- | :-------------------------------------------------- | :------: |
| `VITE_HOME_URL` | Where the "Back to" link points, e.g. the main site | **Yes**  |

### Running locally

Install dependencies and start the development server:

```bash
bun install
bun run dev
```

### Lint and type-check

```bash
bun run lint
bun run typecheck
```

### Build for production

Compile the page into static HTML, CSS, and JS assets for deployment:

```bash
bun run build
```
