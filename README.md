# Real-time Chat Platform

A full-featured real-time chat platform built with Next.js, Socket.io, Prisma, and NextAuth.

## Features

- **Real-time messaging** via Socket.io WebSockets
- **Channels** - Create and join public/private channels
- **Direct Messages** - Private one-on-one conversations
- **Typing indicators** - See when someone is composing a message
- **Message history** - Persistent chat stored in SQLite via Prisma
- **Auth** - Secure login with NextAuth credentials provider

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Environment Variables
```bash
cp .env.example .env
```
Fill in `NEXTAUTH_SECRET` with any random 32+ character string.

### 3. Database setup
```bash
npx prisma db push
```

### 4. Run development server
```bash
npm run dev
```
This starts the custom Socket.io + Next.js server on http://localhost:3000

## Architecture

The app uses a custom `server.ts` (compiled with ts-node) that:
1. Starts a Node.js HTTP server
2. Attaches Next.js request handler
3. Attaches Socket.io for real-time events

Socket events:
- `join-channel` / `leave-channel` - Join/leave socket rooms
- `send-message` / `new-message` - Broadcast channel messages
- `typing-start` / `typing-stop` / `user-typing` / `user-stopped-typing` - Typing indicators
- `join-dm` / `send-dm` / `new-dm` - Direct message rooms

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Real-time**: Socket.io
- **Database**: SQLite via Prisma
- **Auth**: NextAuth.js
- **Styling**: Tailwind CSS
- **Language**: TypeScript