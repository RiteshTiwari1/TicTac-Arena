# TicTac Arena - Multiplayer Tic-Tac-Toe

A production-ready, real-time multiplayer Tic-Tac-Toe game with server-authoritative architecture using **Nakama** as the backend and **React** as the frontend.

## Architecture

```
┌─────────────┐     WebSocket/REST     ┌──────────────┐     SQL     ┌────────────┐
│  React App  │ ◄──────────────────────► │ Nakama Server │ ◄──────── │ PostgreSQL │
│  (Vite+TS)  │      Port 7350         │  (TypeScript) │            │            │
└─────────────┘                         └──────────────┘            └────────────┘
```

### Server-Authoritative Design

All game logic runs on the Nakama server. The client is a thin rendering layer that:
- Sends move intents (position 0-8)
- Receives validated game state updates
- Cannot manipulate game state directly

This prevents cheating — the server validates every move before applying it.

### Design Choices

| Decision | Choice | Why |
|----------|--------|-----|
| Backend | Nakama (TypeScript) | Built-in auth, matchmaking, leaderboards, WebSocket |
| Frontend | React + Vite + Tailwind | Fast dev, mobile-responsive |
| Database | PostgreSQL | Simple, reliable, Nakama-supported |
| Auth | Email + Password | Persistent identity, unique emails, non-unique display names |
| Matchmaking | RPCs | Full control over room creation and auto-match |

## Features

### Core
- **Server-Authoritative Game Logic** — all moves validated server-side
- **Email Authentication** — sign up / log in with email & password
- **Auto Matchmaking** — find a random opponent, with 30s timeout
- **Room System** — create/join rooms via match ID
- **Real-time Updates** — WebSocket-based live game state
- **Disconnect Handling** — opponent wins by forfeit if a player leaves

### Bonus
- **Leaderboard** — global ranking with win/loss/draw stats and scores
- **Turn Timer** — 30-second timed mode with auto-forfeit on timeout
- **Concurrent Games** — multiple isolated game sessions simultaneously

## Project Structure

```
TicTac Arena/
├── docker-compose.yml          # Nakama + PostgreSQL
├── server/
│   ├── src/
│   │   ├── constants.ts        # Op codes, tick rate, scoring
│   │   ├── types.ts            # GameState, PlayerState interfaces
│   │   ├── utils.ts            # Win detection, move validation
│   │   ├── leaderboard.ts      # Score tracking & player stats
│   │   ├── match_handler.ts    # 7 match lifecycle callbacks
│   │   ├── match_rpc.ts        # RPCs: create_match, find_match
│   │   └── main.ts             # InitModule entry point
│   ├── build/index.js          # Compiled output (generated)
│   ├── local.yml               # Nakama config
│   └── package.json
├── client/
│   ├── src/
│   │   ├── config/             # Nakama connection config
│   │   ├── services/           # Auth, match, leaderboard services
│   │   ├── context/            # AuthContext, MatchContext
│   │   ├── pages/              # Login, Lobby, Game, Result
│   │   ├── components/         # Board, Cell, Timer, PlayerInfo, Leaderboard
│   │   └── types/              # Game types and op codes
│   ├── vite.config.ts
│   └── package.json
└── README.md
```

## Setup & Installation

### Prerequisites

- **Docker** & **Docker Compose**
- **Node.js** >= 18
- **npm**

### 1. Clone and install

```bash
git clone <repo-url>
cd tictac-arena

# Server dependencies
cd server && npm install

# Client dependencies
cd ../client && npm install
```

### 2. Build the server

```bash
cd server && npm run build
```

### 3. Start Nakama + PostgreSQL

```bash
# From project root
docker-compose up -d
```

Verify Nakama is running: http://localhost:7351 (login: `admin` / `password`)

### 4. Start the frontend

```bash
cd client && npm run dev
```

Opens at http://localhost:5173

## Testing Multiplayer

1. Start backend: `docker-compose up -d`
2. Start frontend: `cd client && npm run dev`
3. Open **normal browser** → sign up with email A
4. Open **incognito window** → sign up with email B (different account)
5. Click "Find Random Match" in both windows
6. Play the game — moves appear in real-time

### Test Scenarios

- **Full game**: Play to win/draw, verify leaderboard updates
- **Timed mode**: Toggle timed mode on, wait 30s — auto-forfeit triggers
- **Disconnect**: Close one window mid-game — other player wins by forfeit
- **Room system**: Create room in window 1, copy match ID, join from window 2
- **Search timeout**: Click Find Match alone, wait 30s — returns to lobby

## API Reference

### RPCs

| RPC | Payload | Response |
|-----|---------|----------|
| `create_match` | `{timedMode: bool}` | `{matchId: string}` |
| `find_match` | `{timedMode: bool}` | `{matchId: string}` |

### Op Codes (WebSocket)

| Code | Direction | Data |
|------|-----------|------|
| 1 | Client → Server | `{position: 0-8}` |
| 2 | Server → Client | Full game state |
| 3 | Server → Client | `{winner, reason, winningCombo}` |
| 4 | Server → Client | `{remainingSeconds}` |
| 5 | Server → Client | `{reason}` (move rejected) |

## Deployment (AWS EC2)

### 1. Launch EC2 instance

- AMI: Ubuntu 22.04
- Instance type: t2.micro (free tier) or t3.small
- Security group: open ports 80, 443, 7350

### 2. Install Docker on EC2

```bash
sudo apt update && sudo apt install -y docker.io docker-compose-plugin
sudo usermod -aG docker $USER
```

### 3. Clone and run

```bash
git clone <repo-url>
cd tictac-arena

# Build server
cd server && npm install && npm run build && cd ..

# Start Nakama
docker compose up -d

# Build frontend
cd client && npm install && npm run build && cd ..

# Serve with nginx
sudo apt install -y nginx
sudo cp -r client/dist/* /var/www/html/
```

### 4. Configure environment

Create `client/.env.production`:
```env
VITE_NAKAMA_HOST=<your-ec2-public-ip>
VITE_NAKAMA_PORT=7350
VITE_NAKAMA_USE_SSL=false
```

Rebuild frontend after setting env vars: `cd client && npm run build`
