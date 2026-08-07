# Priority Events — Full Stack Website

**Luxury Wedding & Event Management | New Delhi, India**

## Stack
- Frontend: React + Vite + Tailwind CSS + Framer Motion
- Backend: Node.js + Express + MongoDB Atlas
- Images: Cloudinary | Auth: JWT

## Quick Start

### Frontend
```bash
cd frontend && npm install
cp .env.example .env
npm run dev
```

### Backend
```bash
cd backend && npm install
cp .env.example .env
node server.js
```

## Deployment
- Frontend → Vercel (build `dist/`)
- Backend → Render
- DB → MongoDB Atlas

## Seed Admin User
Run in Mongo shell after first deploy:
```js
const bcrypt = require('bcryptjs')
const hash = bcrypt.hashSync('YourPassword123', 12)
db.users.insertOne({ name:"Admin", email:"admin@priorityevents.in", password: hash, role:"admin" })
```
