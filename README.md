# TicTac Arena - Multiplayer Tic-Tac-Toe

A real-time multiplayer Tic-Tac-Toe game with server-authoritative architecture.

## Tech Stack

Nakama (TypeScript) | React + Vite + Tailwind | PostgreSQL | Docker | AWS EC2

## Architecture

```
React App  ◄── WebSocket/REST ──►  Nakama Server  ◄── SQL ──►  PostgreSQL
```

Server-authoritative — all game logic runs on Nakama. The client sends move intents, the server validates and broadcasts state. No cheating possible.

## Features

- **Server-Authoritative Game Logic** — moves validated server-side
- **Email Authentication** — sign up / log in with email & password
- **Auto Matchmaking** — find random opponent, 30s timeout
- **Room System** — create/join rooms via match ID
- **Real-time WebSocket** — live game state updates
- **Disconnect Handling** — forfeit on leave
- **Leaderboard** — global ranking with win/loss/draw scores
- **Turn Timer** — 30s timed mode with auto-forfeit

## Project Structure

```
├── docker-compose.yml        # Nakama + PostgreSQL
├── server/src/
│   ├── main.ts               # Entry point
│   ├── match_handler.ts      # Match lifecycle callbacks
│   ├── match_rpc.ts          # RPCs: create_match, find_match
│   ├── leaderboard.ts        # Score tracking
│   ├── utils.ts              # Win detection, move validation
│   ├── constants.ts          # Op codes, config
│   └── types.ts              # Interfaces
├── client/src/
│   ├── pages/                # Login, Lobby, Game, Result
│   ├── components/           # Board, Timer, Leaderboard
│   ├── services/             # Auth, match, leaderboard
│   └── context/              # AuthContext, MatchContext
```

## Setup

```bash
# Clone
git clone https://github.com/RiteshTiwari1/TicTac-Arena.git
cd TicTac-Arena

# Server
cd server && npm install && npm run build && cd ..

# Start Nakama + PostgreSQL
docker-compose up -d

# Client
cd client && npm install && npm run dev
```

Opens at http://localhost:5173 | Nakama console at http://localhost:7351 (admin/password)

## Test Multiplayer

1. Open app in normal browser — sign up with email A
2. Open incognito — sign up with email B
3. Click "Find Random Match" in both — play!
