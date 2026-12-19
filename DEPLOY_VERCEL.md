# Deploy on Vercel (frontend) + Render (API) + Supabase (database)

Vercel hosts the **frontend only**. The API needs a normal server (search jobs run in the background, documents are written to disk),
so it goes on Render; the database on Supabase. All three have free tiers.

## Step 1: Supabase (database)
1. supabase.com > New project. Choose a database password made only of letters and digits (no @ : / # ?), and save it.
2. Project > Connect > choose **Session pooler** (not Direct, not Transaction) and copy the connection string. Render free uses IPv4 and the Direct connection is IPv6-only.
3. Turn it into: `postgresql+psycopg://postgres.xxxx:PASSWORD@HOST:5432/postgres`
   (replace the `postgresql://` prefix by `postgresql+psycopg://`; if the password has special characters, URL-encode them).

## Step 2 (simplest): create your account on Render
In Render, fill `OWNER_EMAIL` and `OWNER_PASSWORD` (12 characters or more) when creating the service. On first start the account is created
(only if none exists). **Then delete both variables** in Render > Environment and redeploy. Skip the PC method below.

### Alternative: create your account from your own PC, one time
```
cd backend
pip install -r requirements.txt
DATABASE_URL="postgresql+psycopg://..." SECRET_KEY="any-long-text-for-this-step" python -m scripts.create_owner
```
(Windows PowerShell: `$env:DATABASE_URL="..."; $env:SECRET_KEY="..."; python -m scripts.create_owner`)

## Step 3: GitHub
Create a **private** repo and push the project (the `.gitignore` already excludes `.env`, `node_modules`, `.next`):
```
git init && git add . && git commit -m "QHSE Job Hunter"
git branch -M main && git remote add origin https://github.com/YOU/qhse-job-hunter.git && git push -u origin main
```

## Step 4: Render (API)
1. render.com > New > **Blueprint** > pick the repo (it reads `render.yaml`).
2. Fill: `DATABASE_URL` (step 1), `CORS_ORIGINS` (put `https://placeholder.vercel.app` for now), Adzuna keys (optional).
3. After deploy, open `https://YOUR-API.onrender.com/health`: it must answer `{"status":"ok"}`. Keep this URL.
   Free plan sleeps when idle: the first request after a pause takes about a minute.

## Step 5: Vercel (frontend)
1. vercel.com > Add New > Project > import the repo.
2. **Root Directory: `frontend`**. Framework: Next.js (auto).
3. Environment Variables: `BACKEND_URL` = `https://YOUR-API.onrender.com`
4. Deploy. (If you forget BACKEND_URL the build stops with a clear message.)
5. Back on Render, set `CORS_ORIGINS` to your real Vercel URL and redeploy the API.

## Step 6: first login
Open your Vercel URL > log in with the account from step 2 > Security: enable MFA > CV maître: fill your real data.

## Step 7: scheduled agent (free)
GitHub repo > Settings > Secrets and variables > Actions: add `DATABASE_URL`, `SECRET_KEY` (the same as Render's), `ADZUNA_APP_ID`, `ADZUNA_APP_KEY`.
The workflow `.github/workflows/agent.yml` then runs a search cycle every 6 hours (Actions tab > Run workflow to test).

## If something fails
- Login loops or 401: `COOKIE_SECURE=true` needs HTTPS (Vercel and Render are HTTPS). Check `BACKEND_URL` has no typo.
- 502/504 on first request: the Render free API was asleep; retry after a minute.
- Documents disappear after a Render redeploy: the free disk is temporary. Regenerate them from the Offres page.
- Not verified here: running on PostgreSQL/Supabase (tests ran on SQLite). If a database error shows in Render logs, send it to me.
