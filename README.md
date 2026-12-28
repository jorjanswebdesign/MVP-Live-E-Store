# Eyeberry Gold - MVP Live Store
Mobile-first. Default Theme: Style 7 Blueberry Blue Premium. Toggle: Style 1 Senior Friendly (large text/buttons).

## Stack
Next.js (Vercel) + Supabase (DB/Storage/Auth Google) + CMS Admin via Vercel ENV

## 1. Supabase
1. Create project at supabase.com
2. SQL Editor > run `supabase/schema.sql`
3. Authentication > Providers > Google > Enable. Add Client ID/Secret from Google Cloud.
4. Authentication > URL Configuration: Site URL = your Vercel URL, Redirect = https://YOUR-VERCEL/auth/callback and http://localhost:3000/auth/callback
5. Storage: create public bucket `products`

## 2. Vercel ENV
Copy `.env.example` values into Vercel Project > Settings > Environment Variables.
CMS admin login uses ADMIN_EMAIL / ADMIN_PASSWORD from ENV (no DB user needed).

## 3. GitHub + Vercel
```bash
git init && git add . && git commit -m "Eyeberry MVP"
git branch -M main
git remote add origin https://github.com/YOURNAME/eyeberry-store.git
git push -u origin main
```
Then Vercel > Add New Project > Import repo > Deploy.

## 4. Local
```bash
cp .env.example .env.local
npm install && npm run dev
```
Routes: / store, /live, /cart, /login (Google), /admin (CMS), /admin/login
