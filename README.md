# Forma Studio

A responsive architecture archive built with semantic HTML, CSS Grid and vanilla JavaScript. Nine fictional briefs pair architectural photographs with notes on materials, light and space.

![Desktop archive](template/previews/preview-1440.png)

[Mobile screenshot](template/previews/preview-390.png) · [Interaction code](frontend/src/studio.js) · [Browser checks](frontend/tests/check.py)

## Explore locally

Run `pnpm dev` from the repository root and visit [Forma](http://127.0.0.1:8187). No bundler or external API is required.

- Cycle through featured work and open a project. Copy its URL to share that detail view on the same deployment.
- Search by city, name or year within a category. Switch between photography and compact list layouts.
- Save a project and reload. Favorites use local storage in the current browser and fall back to memory if storage is unavailable.
- Open a detail with the keyboard and press Escape to dismiss the native dialog. The interface respects reduced motion preferences.

## Verify

Keep the server running. In a second terminal run `pip install playwright`, `playwright install chromium` and `pnpm test`. The suite checks image decoding, navigation, deep links, persistence, filtering and layout at widths of 320, 390 and 1440 pixels. Set CAPTURE=1 to regenerate screenshots.

## Image credits

Photos are illustrative and used under the [Unsplash License](https://unsplash.com/license). All project names, locations and specifications are fictional.
- [1497366754035-f200968a6e72](https://images.unsplash.com/photo-1497366754035-f200968a6e72)
- [1511818966892-d7d671e672a2](https://images.unsplash.com/photo-1511818966892-d7d671e672a2)
- [1518005020951-eccb494ad742](https://images.unsplash.com/photo-1518005020951-eccb494ad742)
- [1600047509807-ba8f99d2cdde](https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde)
- [1600210492486-724fe5c67fb0](https://images.unsplash.com/photo-1600210492486-724fe5c67fb0)
- [1600566753086-00f18fb6b3ea](https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea)
- [1600585154340-be6161a56a0c](https://images.unsplash.com/photo-1600585154340-be6161a56a0c)
- [1600607687920-4e2a09cf159d](https://images.unsplash.com/photo-1600607687920-4e2a09cf159d)
- [1613490493576-7fde63acd811](https://images.unsplash.com/photo-1613490493576-7fde63acd811)

## Workspace

Use Node 24, pnpm 10.28.2 and Python 3 for local development. Run `pnpm install --frozen-lockfile` and `pnpm build` to combine `frontend/src` with `template/index.html` in `frontend/dist`. Alternatively serve the source with `docker compose up`. Both servers accept PORT from .env.
