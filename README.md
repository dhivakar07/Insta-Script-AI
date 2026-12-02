# InstaScript AI

AI-powered Instagram Reels script writer for creators, influencers, businesses, and marketers. Built with the MERN stack and Google Gemini.

## Stack

- **Frontend:** React (Vite), Tailwind CSS, React Router, Axios, Lucide
- **Backend:** Node.js, Express, JWT auth, rate limiting
- **Database:** MongoDB + Mongoose
- **AI:** Google Gemini via `@google/genai` (API key stays on the server)

## Local setup

### 1. MongoDB Atlas

1. Create a cluster and database user.
2. Allow your IP (or `0.0.0.0/0` for local testing).
3. Copy the connection string.

### 2. Gemini API key

Create a key in [Google AI Studio](https://aistudio.google.com/apikey). Never put this key in the frontend.

### 3. Backend

```bash
cd backend
copy .env.example .env
```

Fill in:

```
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://...
JWT_SECRET=use-a-long-random-string
JWT_EXPIRES_IN=7d
GEMINI_API_KEY=your-key
GEMINI_MODEL=gemini-2.5-flash
FRONTEND_URL=http://localhost:5173
```

```bash
npm install
npm run dev
```

API health check: `http://localhost:5000/api/health`

### 4. Frontend

```bash
cd frontend
copy .env.example .env
```

`.env` can stay empty for local Vite proxy, or set:

```
VITE_API_URL=http://localhost:5000
```

```bash
npm install
npm run dev
```

Open `http://localhost:5173`, register an account, then generate a Reel script.

## API

| Method | Path | Auth | Description |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | No | Register |
| POST | `/api/auth/login` | No | Login |
| GET | `/api/auth/me` | Yes | Current user |
| POST | `/api/scripts/generate` | Yes | Generate with Gemini |
| POST | `/api/scripts/save` | Yes | Save a script |
| GET | `/api/scripts/history` | Yes | History (`?saved=true` for saved only) |
| GET | `/api/scripts/:id` | Yes | Get one script |
| DELETE | `/api/scripts/:id` | Yes | Delete a script |
| POST | `/api/tools/hooks` | Yes | 10 hooks |
| POST | `/api/tools/captions` | Yes | Captions |
| POST | `/api/tools/hashtags` | Yes | Hashtags |
| POST | `/api/tools/rewrite` | Yes | Rewrite |
| POST | `/api/tools/shorten` | Yes | Shorten |
| POST | `/api/tools/ideas` | Yes | 10 Reel ideas |
| POST | `/api/tools/translate` | Yes | Translate EN/TA/HI |

## Deploy

### Frontend — Vercel

1. Import the repo and set **Root Directory** to `frontend`.
2. Framework: Vite.
3. Environment variable:
   - `VITE_API_URL` = your Render backend URL, e.g. `https://instascript-ai-api.onrender.com`
4. Deploy.

### Backend — Render

1. New Web Service, root directory `backend`.
2. Build: `npm install`
3. Start: `npm start`
4. Environment variables (from `backend/.env.example`):
   - `MONGO_URI`
   - `JWT_SECRET`
   - `GEMINI_API_KEY`
   - `FRONTEND_URL` = your Vercel URL (`https://your-app.vercel.app`)
   - `NODE_ENV=production`
5. After the first deploy, add the Render URL to Atlas Network Access if needed.

### Database — MongoDB Atlas

Use the same cluster URI in Render. Restrict network access to Render + your IP.

## Project structure

```
frontend/src/{components,pages,services,hooks,assets,context,constants}
backend/{config,controllers,models,routes,middleware,services,server.js}
```
