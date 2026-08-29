# Connecting the admin panel

The storefront works with no setup — it serves the content committed in
`content/seed/`. To **edit** content from `/admin` and have changes appear on the
live site, connect a free Supabase project. ~10 minutes, one time.

## 1. Create the project

1. Sign up at [supabase.com](https://supabase.com) → **New project**.
2. Pick a name, a strong database password, and a region near your visitors.
3. Wait for it to finish provisioning.

## 2. Create the tables

1. In the project, open **SQL Editor → New query**.
2. Paste the entire contents of [`supabase/schema.sql`](./supabase/schema.sql) and
   click **Run**. It creates the tables, locks them down with RLS, and creates a
   public `media` storage bucket.

You do **not** need to add any rows — the app inserts the baseline content the
first time it reads from an empty project.

## 3. Get the keys

**Settings → API**:

| Value | Env var |
|---|---|
| Project URL | `NEXT_PUBLIC_SUPABASE_URL` |
| `service_role` key (under "Project API keys", click reveal) | `SUPABASE_SERVICE_ROLE_KEY` |

The `service_role` key is a secret. It is only ever used on the server. Never
prefix it with `NEXT_PUBLIC_`.

## 4. Set the environment variables

**Local:** create `.env.local` in the project root:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...
ADMIN_PASSWORD=something-strong
ADMIN_SESSION_SECRET=a-long-random-string
```

**Vercel / Netlify:** add the same four variables in the project's
Environment Variables settings, then redeploy.

Generate a session secret with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## 5. Use it

1. Restart `npm run dev` (or redeploy).
2. Go to `/admin`, sign in with `ADMIN_PASSWORD`.
3. The dashboard should say **"Supabase connected"**. Edit anything —
   products, collections, journal, site text, imagery — and reload the
   storefront to see it.

## Notes

- **Images** uploaded in the panel go to the Supabase `media` bucket and are
  served through `next/image`. The storefront's `next.config.ts` already allows
  the `*.supabase.co` host.
- **Performance:** the storefront currently renders every page on demand
  (`export const dynamic = "force-dynamic"` in `app/(store)/layout.tsx`) so
  edits are instant. For higher traffic, switch that to ISR and call
  `revalidateTag` from the admin API routes — the write helpers already
  `revalidatePath("/", "layout")`.
- **Resetting:** to wipe back to the seed, delete the rows (or drop and re-run
  `schema.sql`); the app re-seeds an empty project on next load.
