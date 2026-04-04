# GridGuard Frontend (Next.js)

This app serves both rider and admin experiences for GridGuard.

## Production Links

Frontend base URL:
- https://frontend-seven-umber-66.vercel.app

Rider routes:
- https://frontend-seven-umber-66.vercel.app/login
- https://frontend-seven-umber-66.vercel.app/verify
- https://frontend-seven-umber-66.vercel.app/dashboard
- https://frontend-seven-umber-66.vercel.app/map
- https://frontend-seven-umber-66.vercel.app/history
- https://frontend-seven-umber-66.vercel.app/profile

Admin routes:
- https://frontend-seven-umber-66.vercel.app/admin
- https://frontend-seven-umber-66.vercel.app/admin/login
- https://frontend-seven-umber-66.vercel.app/overview
- https://frontend-seven-umber-66.vercel.app/admin-live-map
- https://frontend-seven-umber-66.vercel.app/partners
- https://frontend-seven-umber-66.vercel.app/payouts
- https://frontend-seven-umber-66.vercel.app/fraud
- https://frontend-seven-umber-66.vercel.app/analytics
- https://frontend-seven-umber-66.vercel.app/support
- https://frontend-seven-umber-66.vercel.app/finance
- https://frontend-seven-umber-66.vercel.app/audit

Backend API (production):
- https://gridguard-api-production.up.railway.app

## Local Development

Install dependencies and run:

```bash
npm install
npm run dev
```

Local URL:
- http://localhost:3000

## Environment

Create `frontend/.env.local` using `frontend/.env.local.example`.

Required values:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_WS_URL=ws://localhost:8000
NEXT_PUBLIC_APP_ENV=development
```

For Vercel production:

```env
NEXT_PUBLIC_API_URL=https://gridguard-api-production.up.railway.app
NEXT_PUBLIC_WS_URL=wss://gridguard-api-production.up.railway.app
NEXT_PUBLIC_APP_ENV=production
```
