# Indie Game Lore Wiki

A community-driven lore wiki for indie games like Hollow Knight and Celeste. Users can post character analyses, fan theories, location lore, and vote on entries.

## How to run

### 1. Set up database
Run `server/setup.sql` in MySQL — includes real Hollow Knight lore as seed data.

### 2. Run backend
```bash
cd server
npm install
node index.js
```

### 3. Run frontend
```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173

## Features
- Browse lore entries by game and type (character / theory / location / lore)
- Upvote / downvote entries — best theories rise to top
- Add your own entries with a name
- Pre-seeded with Hollow Knight and Celeste lore

## Tech Stack
- React + TailwindCSS (frontend)
- Node.js + Express (backend)
- MySQL (database)
