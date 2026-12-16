# forma-studio frontend
Run pnpm install --frozen-lockfile from the workspace root with Node 24 and pnpm 10.28.2. Use pnpm dev on port 8187, pnpm lint and pnpm build. The static export lands in frontend/out. Copy frontend/.env.example to frontend/.env.local to customize the page title before building.

Routes and global styles live in app. Components render the UI, hooks manage browser state, services handle persistence and lib contains reusable logic. Keep data, public assets and types separate. Next generates next-env.d.ts automatically.
