# API Server Ports

## Backend Services

| Service | Port | Description |
|---------|------|-------------|
| **SSE** | 5000 | Server-Sent Events (Cricket Scores) |
| **WebSocket** | 6001 | Real-time Webhook Events |
| **Webhook** | 7000 | Webhook Receiver |
| **GraphQL** | 8000 | GraphQL API |
| **Auth Service** | 9000 | EDA Authentication |
| **Product Service** | 10000 | EDA Product Management |
| **Order Service** | 11000 | EDA Order Processing |

## Frontend

| Service | Port | Description |
|---------|------|-------------|
| **Next.js** | 3000 | Frontend Application |

## Infrastructure

| Service | Port | Description |
|---------|------|-------------|
| **MongoDB** | 27017 | Database |
| **RabbitMQ** | 5672 | Message Queue |

## Quick Start

### Start All Backend Services
```bash
cd back && bun start
```

This will start:
- SSE Server (5000)
- WebSocket Server (6000)
- Webhook Server (7000)
- GraphQL Server (8000)
- Auth Service (9000)
- Product Service (10000)
- Order Service (11000)

### Start Frontend
```bash
cd front && bun dev
```

### Start Everything (from root)
```bash
bun start
```
