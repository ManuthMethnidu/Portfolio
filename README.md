# Manuth Methnidu — Developer Portfolio

Fast, responsive developer portfolio for [Manuth Methnidu](https://methnidu.dpdns.org/), built with **React 19**, **TypeScript**, **Vite 6**, **Tailwind CSS v4**, **Motion**, **Lenis**, and **Zustand**.

## Features

- **Editorial Motion & Smooth Scroll**: Non-blocking session-aware greeting loader, scroll-velocity marquee, shared-layout category filters (`All`, `Apps`, `EdTech`, `Web`), magnetic buttons, and a spring-driven desktop project preview cursor.
- **Full Project Showcase**:
  - **Selected Work**: OpenWalley, Echoes, Verity, DFD Master, A/L ICT MCQ Platform, Nexa E-Sports, Maths Carnival, and Personal Portfolio.
  - **Worked On**: Echora (cinema, series, anime, manga, live sports & radio streaming platform).
- **Accessible & Fast**: Optimized WebP assets, single semantic `<h1>`, keyboard-friendly About dialog and mobile menu, skip link, and `prefers-reduced-motion` support across CSS and Motion.
- **SEO, LLM & MCP Ready**:
  - Complete Open Graph, Twitter Card, canonical URL, `noscript` fallback, and JSON-LD `@graph` (`Person`, `WebSite`, `ItemList`) in `index.html`
  - AI/search crawler friendly [`public/robots.txt`](public/robots.txt) and image-aware [`public/sitemap.xml`](public/sitemap.xml)
  - [`public/llms.txt`](public/llms.txt) and [`public/llms-full.txt`](public/llms-full.txt) following `llmstxt.org`
  - Static structured API at [`public/portfolio.json`](public/portfolio.json)
  - MCP discovery manifest at [`public/.well-known/mcp.json`](public/.well-known/mcp.json)
  - Zero-dependency local stdio MCP server at [`mcp/server.mjs`](mcp/server.mjs)

## Development

```bash
npm install
npm run dev       # http://localhost:3000
npm run lint      # TypeScript check
npm run build     # Production build to dist/
npm run preview   # Preview dist/
```

## Running the MCP Server

Start the zero-dependency stdio MCP server exposing `get_profile`, `list_projects`, `get_project`, and `search_projects` plus `portfolio://profile`, `portfolio://projects`, and `portfolio://llms`:

```bash
npm run mcp
```

Example MCP client configuration:

```json
{
  "mcpServers": {
    "manuth-portfolio": {
      "command": "node",
      "args": ["/absolute/path/to/Portfolio/mcp/server.mjs"]
    }
  }
}
```
