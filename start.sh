#!/bin/bash

echo "Starting All Services..."
echo ""
echo "📡 Backend Services:"
echo "  - SSE Server:         http://localhost:5000"
echo "  - WebSocket Server:   http://localhost:6000"
echo "  - Webhook Server:     http://localhost:7000"
echo "  - GraphQL Server:     http://localhost:8000/graphql"
echo "  - Auth Service:       http://localhost:9000"
echo "  - Product Service:    http://localhost:10000"
echo "  - Order Service:      http://localhost:11000"
echo ""
echo "🌐 Frontend:"
echo "  - Next.js App:        http://localhost:3000"
echo ""
echo "Starting backend..."
cd back && bun start &

echo "Starting frontend..."
cd front && bun dev
