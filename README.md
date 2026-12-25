# Portfolio
## Run on your PC (needs Node.js)
    npx wrangler d1 execute portfolio --local --file=schema.sql
    npx wrangler pages dev
Open http://localhost:8788. Local articles are separate from online ones.
If `.dev.vars` is missing, create it with the line `DEV=1`.

## Put it online
1. `npx wrangler login`, then `npx wrangler d1 create portfolio`. Paste the id into wrangler.toml.
2. `npx wrangler d1 execute portfolio --remote --file=schema.sql`
3. Push this folder to a **private** GitHub repo.
4. Cloudflare dashboard > Workers & Pages > create a Pages project from that repo. Build command: empty.
5. Protect it with Cloudflare Access (Zero Trust), allowing only your email. Cover both `your-project.pages.dev` and `*.your-project.pages.dev`.
6. Copy your team domain and the Access application's AUD tag into wrangler.toml, then push again.
   (Preview addresses have a different AUD, so articles load on the main address only.)

## Backup
    npx wrangler d1 export portfolio --remote --output=backup.sql
