# Deploying A² TemplateHub to Vercel

This project is two Vercel projects from one GitHub repository:

| Vercel project | Root Directory | Framework | Purpose |
|---|---|---|---|
| `a2-templatehub-web` | `frontend` | Vite | The public website (templates, editor, About page) |
| `a2-templatehub-api` | `backend` | Other (Node serverless) | The enquiry API (`/api/*`) |

Deploy the **backend first**, because the frontend needs its URL.

## 0. Prerequisites

- A GitHub account with access to `kathir-v-73/templatehub`.
- A free Vercel account at <https://vercel.com/signup> (sign in with GitHub).
- Node.js 20 or newer (only needed for local checks).

## 1. Push the latest code to GitHub

```bash
git add -A
git commit -m "Restructure into frontend and backend, add enquiry API and deployment guide"
git push origin main
```

Check that `.env` files are **not** in the commit (`git status` should not list them).

## 2. Deploy the backend (API)

1. Open <https://vercel.com/new> and choose **Import** next to `kathir-v-73/templatehub`.
2. Set **Project Name** to `a2-templatehub-api`.
3. Set **Root Directory** to `backend` (click **Edit**, select the `backend` folder).
4. **Framework Preset**: leave as *Other*. Build and install commands come from `backend/vercel.json`.
5. Expand **Environment Variables** and add:
   - `CORS_ORIGIN` = the frontend URL you will get in step 3, for example `https://a2-templatehub-web.vercel.app`.
     You can enter a temporary value now and update it after step 3.
6. Click **Deploy** and wait for the build to finish.
7. Open `https://<your-api>.vercel.app/api/health`. You should see `{"status":"ok", ...}`.

## 3. Deploy the frontend (website)

1. On Vercel, click **Add New… → Project** and import `kathir-v-73/templatehub` again.
2. Set **Project Name** to `a2-templatehub-web`.
3. Set **Root Directory** to `frontend`.
4. **Framework Preset**: *Vite* (detected automatically). Output directory `dist`.
5. Under **Environment Variables** add:
   - `VITE_API_BASE_URL` = `https://<your-api>.vercel.app/api` (the backend URL from step 2, **including** `/api`).
6. Click **Deploy**.
7. Open the frontend URL. Check the home page, a template preview, and the About page form.

## 4. Connect the two projects

1. Copy the frontend URL (for example `https://a2-templatehub-web.vercel.app`).
2. Open the **a2-templatehub-api** project → **Settings → Environment Variables**.
3. Edit `CORS_ORIGIN` so it equals the frontend URL. Add more origins separated by commas if you use a custom domain.
4. Go to **Deployments**, open the latest deployment, click **⋯ → Redeploy**.

## 5. Verify production

```bash
curl https://<your-api>.vercel.app/api/health
curl https://<your-api>.vercel.app/api/brand/company
curl -X POST https://<your-api>.vercel.app/api/inquiries \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","message":"Testing the enquiry form."}'
```

Expected: health returns `ok`, company returns the company JSON, and the POST returns `201` with a reference.
Then submit the About page form in the browser.

## 6. Custom domain (optional)

Vercel → project → **Settings → Domains**. Add your domain and follow the DNS instructions. After adding a domain to the frontend, update `CORS_ORIGIN` on the API and redeploy.

## Troubleshooting

| Symptom | Cause and fix |
|---|---|
| Build fails with "Cannot find module" | Root Directory is wrong. It must be `frontend` or `backend`, not the repo root. |
| Form says "Could not reach the server" | `VITE_API_BASE_URL` is missing or wrong. Set it in the frontend project and **redeploy** (Vite reads it at build time). |
| Browser shows a CORS error | `CORS_ORIGIN` on the API does not match the frontend URL exactly (protocol and no trailing slash). Fix it and redeploy the API. |
| Refreshing a template page gives 404 | `frontend/vercel.json` rewrites are missing. Make sure the Root Directory is `frontend`. |
| `/api/...` returns 404 on the API | Root Directory must be `backend`, so `backend/vercel.json` is used. |

## Local checks before deploying

```bash
cd backend  && npm ci && npm run build && npm test
cd frontend && npm ci && npm run build
```

Both commands must finish without errors before you push.
