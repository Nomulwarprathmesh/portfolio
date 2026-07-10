# TODO - Prisma DB Configuration Fix

- [ ] Update `frontend/prisma/schema.prisma` datasource block to use `url = env("DATABASE_URL")`.
- [ ] Update `frontend/prisma.config.ts` to ensure datasource url is `env("DATABASE_URL")`.
- [ ] Create/Update `frontend/.env.local` with the provided Neon Postgres `DATABASE_URL`.
- [ ] Ensure `.gitignore` ignores `.env.local`.
- [ ] Re-search for `postgresql://` occurrences and ensure none are hardcoded in source.
- [ ] Run `npm test`/`npm run lint`/`npx prisma validate` (as available) from `frontend/`.

