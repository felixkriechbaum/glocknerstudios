<p align="center">
  <img src="public/favicon.svg" width="80" alt="Glocknerstudios Logo" />
</p>

<h1 align="center">Glocknerstudios</h1>

<p align="center">
  <strong>Indie developer from Austria, building web apps & SaaS with heart.</strong>
</p>

<p align="center">
  <a href="https://glocknerstudios.at">glocknerstudios.at</a> ·
  <a href="https://assetlink.app">AssetLink</a> ·
  <a href="https://sharedplates.at">SharedPlates</a>
</p>

---

## What's this?

My personal developer portfolio — a minimal, fast single-page site showcasing the projects I build in my free time. Designed to look professional without feeling corporate.

## Projects

| Project | Description |
|---------|-------------|
| **[AssetLink](https://assetlink.app)** | Game asset library in the cloud — upload, preview, organize, export for Unity/Godot |
| **[SharedPlates](https://sharedplates.at)** | Community platform for sharing and discovering recipes |

## Tech

- **Nuxt 4.5** — Vue 3, file-based routing, SSR
- **Tailwind CSS 4.3** — utility-first styling
- **Font Awesome Pro** — icons
- **Space Grotesk + DM Sans** — typography
- **Docker** — containerized deployment
- **GitHub Actions** — CI/CD to GHCR

## Running locally

```bash
bun install
bun run dev
```

## Deployment

Pushes to `main` build a Docker image and auto-deploy via [Dobservator](https://github.com/felixkriechbaum/dobservator).

```bash
docker build --build-arg FONTAWESOME_NPM_AUTH_TOKEN=<token> -t glocknerstudios .
```

## About me

I'm Felix — software developer from Austria. I work with Vue/Nuxt, .NET, TypeScript, and everything in between. When I'm not coding, you'll find me cycling, playing badminton, or climbing.

---

<p align="center">
  <sub>Built with coffee, curiosity, and mountain air.</sub>
</p>
