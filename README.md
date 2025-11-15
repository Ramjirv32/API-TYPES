# API Communication Patterns Learning Platform

Learn 5 different API communication patterns through interactive demos with real-time visualizations.

## Quick Start

**Prerequisites**: 
- Bun runtime installed
- MongoDB running on port 27017
- RabbitMQ running on port 5672

**Terminal 1 - Backend**:
```bash
cd /home/ramji/Desktop/api/back
bun install
cd EDA/auth-service && bun install && cd ../..
cd EDA/order-service && bun install && cd ../..
cd EDA/product-service && bun install && cd ../..
bun start
```

**Terminal 2 - Frontend**:
```bash
cd /home/ramji/Desktop/api/front
bun install
bun dev
```

Open browser: **http://localhost:3000**

## What You'll Learn

### 1. Event-Driven Architecture (EDA)
Three microservices communicating via RabbitMQ message queue.

**Services**:
- **Auth Service** (9000) - User registration and JWT authentication
- **Product Service** (10000) - Product CRUD and order placement
- **Order Service** (11000) - Consumes orders from queue

**Flow**: Register → Login → Create Product → Place Order → Order Processed Automatically

**Why Use It**: Services are loosely coupled, scale independently, and communicate asynchronously.

### 2. REST API
Traditional HTTP methods for CRUD operations on port 12000.

**Endpoints**:
- `POST /rest/data` - Create
- `GET /rest/data` - Read all
- `GET /rest/data/:id` - Read one
- `PUT /rest/data/:id` - Update
- `DELETE /rest/data/:id` - Delete

**Why Use It**: Simple, widely supported, great for basic CRUD operations.

### 3. GraphQL
Query language for APIs with single endpoint `/graphql` on port 8000.

**Operations**:
- **Queries**: `items`, `item(id)` - Fetch data
- **Mutations**: `createItem`, `updateItem`, `deleteItem` - Modify data

**Why Use It**: Get exactly what you need in one request, no over/under-fetching.

### 4. Server-Sent Events (SSE)
Server pushes real-time updates to client on port 5000.

**Demo**: Live cricket scores updating every 5 seconds

**Why Use It**: Simple server-to-client push, automatic reconnection, uses standard HTTP.

### 5. WebSocket
Bidirectional real-time communication on port 6001.

**Demo**: Two-user chat with instant message delivery

**Why Use It**: Full-duplex communication, both sides can send anytime, perfect for chat and gaming.

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                   Frontend (Port 3000)                      │
│         Next.js with Interactive Visualizations             │
└─────────────────────────────────────────────────────────────┘
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    Backend Services                          │
├─────────────────┬──────────────┬───────────────┬────────────┤
│ SSE (5000)      │ WebSocket    │ Webhook       │ GraphQL    │
│ REST (12000)    │ (6001)       │ (7000)        │ (8000)     │
└─────────────────┴──────────────┴───────────────┴────────────┘
                            ▼
┌─────────────────────────────────────────────────────────────┐
│           Event-Driven Microservices                         │
├──────────────────┬─────────────────┬─────────────────────────┤
│ Auth (9000)      │ Product (10000) │ Order (11000)           │
│ JWT Auth         │ Product CRUD    │ Queue Consumer          │
└──────────────────┴─────────────────┴─────────────────────────┘
                            ▼
┌─────────────────────────────────────────────────────────────┐
│              Infrastructure Layer                            │
├──────────────────────────┬──────────────────────────────────┤
│ MongoDB (27017)          │ RabbitMQ (5672, 15672)          │
└──────────────────────────┴──────────────────────────────────┘
```

## Learning Features

Each tab in the frontend includes:
- **📚 Theory Section** - Click to expand and learn the concepts
- **🎯 Interactive Demo** - Try real API calls
- **🔄 Visual Flows** - See data movement step-by-step
- **⚡ Live Status** - Real-time connection indicators
- **📊 Data Preview** - View request/response data

## Learning Path

1. **REST API** (15 min) - Start with familiar HTTP methods
2. **GraphQL** (15 min) - See how it differs from REST
3. **SSE** (10 min) - Watch server push in action
4. **WebSocket** (15 min) - Try bidirectional chat
5. **Event-Driven** (30 min) - Complete microservices flow

## Port Reference

| Service | Port | Purpose |
|---------|------|---------|
| Frontend | 3000 | Next.js UI |
| SSE | 5000 | Server-Sent Events |
| WebSocket | 6001 | Real-time Chat |
| Webhook | 7000 | Event Receiver |
| GraphQL | 8000 | Query API |
| Auth Service | 9000 | JWT Authentication |
| Product Service | 10000 | Product Management |
| Order Service | 11000 | Order Processing |
| REST API | 12000 | CRUD Operations |
| MongoDB | 27017 | Database |
| RabbitMQ | 5672 | Message Queue |
| RabbitMQ UI | 15672 | Management Console |

## Technology Stack

- **Runtime**: Bun
- **Backend**: Express.js
- **Frontend**: Next.js 16 with React
- **Database**: MongoDB
- **Message Queue**: RabbitMQ
- **Real-time**: Socket.IO, SSE
- **API**: REST, GraphQL, WebSocket
- **Auth**: JWT
- **Styling**: Tailwind CSS

## Troubleshooting

**MongoDB Connection Failed**
- Ensure MongoDB is running: `sudo systemctl start mongod`
- Check status: `systemctl status mongod`

**RabbitMQ Connection Failed**
- Ensure RabbitMQ is running: `sudo systemctl start rabbitmq-server`
- Wait 10 seconds after starting RabbitMQ
- Check status: `systemctl status rabbitmq-server`

**Port Already in Use**
- Check ports 3000-12000 are available
- Kill conflicting processes: `lsof -ti:PORT | xargs kill -9`

**CORS Errors**
- Frontend must run on port 3000
- Backend services are configured for localhost:3000

**Module Not Found**
- Run `bun install` in back, front, and all EDA service folders

## Project Structure

```
api/
├── README.md                   Complete documentation
├── back/                       Backend services
│   ├── package.json
│   ├── SSE.JS                  Server-Sent Events
│   ├── websocket.js            WebSocket server
│   ├── webhook.js              Webhook receiver
│   ├── graphql.js              GraphQL API
│   ├── Restapi.js              REST API
│   └── EDA/                    Event-Driven services
│       ├── auth-service/
│       ├── product-service/
│       └── order-service/
└── front/                      Frontend Next.js
    ├── package.json
    └── app/
        ├── page.tsx            Main navigation
        ├── components/
        │   └── Theory.tsx      Learning component
        └── com/
            ├── RestAPI.tsx
            ├── GraphQL.tsx
            ├── SSE.tsx
            ├── Websocket.tsx
            └── EDA/
                └── page.tsx
```
