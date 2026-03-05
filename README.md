# VideoTube Backend API

Node.js + Express + MongoDB backend for VideoTube.

## Base URL
```
https://videotube-backend.onrender.com
```

## Stack
- **Node.js** + **Express** — REST API
- **MongoDB Atlas** — database
- **JWT** — authentication
- **bcryptjs** — password hashing
- **Render** — deployment

## API Endpoints

### Auth
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/auth/register` | ❌ | Create account |
| POST | `/api/auth/login` | ❌ | Sign in |
| GET | `/api/auth/me` | ✅ | Get current user |
| PUT | `/api/auth/profile` | ✅ | Update profile |

### User Data (all require Bearer token)
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/user/sync` | Get all user data at once |
| GET/POST/DELETE | `/api/user/history` | Watch history |
| DELETE | `/api/user/history/:videoId` | Remove one video |
| GET/POST | `/api/user/liked` | Liked videos (POST toggles) |
| GET/POST | `/api/user/watchlater` | Watch Later (POST toggles) |
| GET/POST | `/api/user/subscriptions` | Subscriptions (POST toggles) |
| GET/POST | `/api/user/playlists` | Playlists |
| DELETE | `/api/user/playlists/:id` | Delete playlist |
| POST | `/api/user/playlists/:id/videos` | Toggle video in playlist |

## Local Setup

```bash
git clone https://github.com/AkhilKandrakoti/videotube-backend
cd videotube-backend
npm install
cp .env.example .env
# Fill in .env with your values
npm run dev
```

## Environment Variables

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your_32_char_secret_here
JWT_EXPIRES_IN=30d
FRONTEND_URL=https://videotube-nine.vercel.app
```

## Deploy to Render (Free)

1. Push this folder to a new GitHub repo: `videotube-backend`
2. Go to [render.com](https://render.com) → New → Web Service
3. Connect your `videotube-backend` repo
4. Set environment variables in Render dashboard
5. Deploy — free tier spins down after inactivity (first request ~30s)
