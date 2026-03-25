# Node.js WebSocket Starter

A simple WebSocket service built with Node.js and TypeScript that can send and receive text messages from clients.

## Features

- WebSocket server with TypeScript
- Send and receive text messages
- Echo messages back to sender
- Broadcast messages to all connected clients
- Simple HTML client for testing

## Installation

```bash
npm install
```

## Build

```bash
npm run build
```

## Run

```bash
npm start
```

Or build and run in one command:

```bash
npm run dev
```

## Testing

1. Start the server: `npm run dev`
2. Open `client.html` in your web browser
3. The client will automatically connect to `ws://localhost:8080`
4. Type messages and send them to test the WebSocket communication

## Server Features

- Accepts connections on port 8080
- Sends welcome message to new clients
- Echoes received messages back to sender
- Broadcasts messages to all other connected clients
- Handles both JSON and plain text messages
- Graceful shutdown on SIGINT

## Client Features

- Connect/Disconnect buttons
- Send text messages
- Visual status indicator
- Message history with timestamps
- Auto-connect on page load
