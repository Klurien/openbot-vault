# OpenBot Vault — backend setup (Supabase, ~5 minutes)

The static catalog (4,045 scraped bots + 1,000,000 Lab presets) works with **no backend**.
The account / upload / community-feed features need this one-time setup.

## 1. Create the project
1. Go to https://supabase.com → **New project** (free tier is enough).
2. Pick a region close to your visitors; set a database password and save it.
3. Wait ~2 minutes for provisioning.

## 2. Create the schema
- Open **SQL Editor → New query**, paste the entire contents of
  [`supabase/schema.sql`](supabase/schema.sql), and click **Run**.
- This creates `profiles, bots, posts, comments, likes, follows, reports, notifications`,
  Row-Level Security policies, triggers, and the private `bots` + public `posts-media` buckets.

## 3. Add the keys to the site
- In Supabase: **Project Settings → API**
  - Copy **Project URL** and **anon / public** key.
- Edit `site/assets/js/config.js`:
  ```js
  window.OB_CONFIG = {
    SUPABASE_URL: 'https://YOUR-PROJECT.supabase.co',
    SUPABASE_ANON_KEY: 'YOUR-ANON-PUBLIC-KEY'
  };
  ```
- Commit & push — GitHub Actions redeploys automatically.
- The anon key is safe in browser code; RLS protects every table.
  **Never** put the `service_role` key in frontend code.

## 4. Auth providers (optional but recommended)
- **Authentication → Providers → Email**: leave email confirmations on, or turn off for quick testing.
- **GitHub / Google**: enable the provider, paste OAuth client id/secret, and add the
  Supabase callback URL shown there to your OAuth app. Site redirect URL:
  `https://klurien.github.io/openbot-vault/community.html`.

## 5. Deploy the Edge Functions (optional — hardening)
The upload wizard already validates in the browser and RLS forces `status='pending'`.
Functions add server-side validation and gated downloads from the private bucket.
```bash
npm i -g supabase
supabase login
supabase link --project-ref YOUR_PROJECT_REF
supabase functions deploy validate-bot
supabase functions deploy bot-download
```
Then Community bot download buttons hit
`https://YOUR-PROJECT.supabase.co/functions/v1/bot-download?id=<uuid>` automatically.

## 6. Moderation
- New uploads land in `bots` with `status='pending'` and are **not** publicly listed.
- In **Table Editor → bots**, review `report` + the XML in Storage, then set `status='approved'`.
- Make yourself an admin:
  ```sql
  update public.profiles set role = 'admin' where username = 'YOUR_USERNAME';
  ```

## Notes / safety
- Uploaded XML is never executed server-side.
- Files are capped at 2 MB and content-hashed (SHA-1) for duplicate detection.
- The private `bots` bucket is only reachable via the `bot-download` function
  (approved = public; pending = owner/moderator).
