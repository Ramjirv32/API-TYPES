"use client";
import { useEffect, useState } from "react";
import io from "socket.io-client";
import SSE from "./com/SSE";
import Websocket from "./com/Websocket";
import Webhook from "./com/Webhook";
import EDAVisualizer from "./com/EDA/page";
import RestAPI from "./com/RestAPI";
import GraphQL from "./com/GraphQL";
import GRPC from "./com/GRPC";

type TabType = "cricket" | "websocket" | "webhook" | "eda" | "rest" | "graphql" | "grpc";

interface WebhookItem {
  event: string;
  receivedAt?: string;
}

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<TabType>("eda");

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      {/* Navigation Tabs */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="flex items-center justify-center flex-wrap">
          <button
            onClick={() => setActiveTab("eda")}
            className={`px-6 py-4 text-lg font-semibold transition-colors ${
              activeTab === "eda"
                ? "border-b-2 border-cyan-400 text-cyan-400"
                : "text-gray-400 hover:text-white"
            }`}
          >
            ⌛ EDA
          </button>
          <button
            onClick={() => setActiveTab("rest")}
            className={`px-6 py-4 text-lg font-semibold transition-colors ${
              activeTab === "rest"
                ? "border-b-2 border-emerald-400 text-emerald-400"
                : "text-gray-400 hover:text-white"
            }`}
          >
            🔄 REST
          </button>
          <button
            onClick={() => setActiveTab("graphql")}
            className={`px-6 py-4 text-lg font-semibold transition-colors ${
              activeTab === "graphql"
                ? "border-b-2 border-pink-400 text-pink-400"
                : "text-gray-400 hover:text-white"
            }`}
          >
            🔮 GraphQL
          </button>
          <button
            onClick={() => setActiveTab("grpc")}
            className={`px-6 py-4 text-lg font-semibold transition-colors ${
              activeTab === "grpc"
                ? "border-b-2 border-orange-400 text-orange-400"
                : "text-gray-400 hover:text-white"
            }`}
          >
            ⚡ gRPC
          </button>
          <button
            onClick={() => setActiveTab("cricket")}
            className={`px-6 py-4 text-lg font-semibold transition-colors ${
              activeTab === "cricket"
                ? "border-b-2 border-green-400 text-green-400"
                : "text-gray-400 hover:text-white"
            }`}
          >
            🏏 SSE
          </button>
          <button
            onClick={() => setActiveTab("websocket")}
            className={`px-6 py-4 text-lg font-semibold transition-colors ${
              activeTab === "websocket"
                ? "border-b-2 border-blue-400 text-blue-400"
                : "text-gray-400 hover:text-white"
            }`}
          >
            📡 WebSocket
          </button>
          <button
            onClick={() => setActiveTab("webhook")}
            className={`px-6 py-4 text-lg font-semibold transition-colors ${
              activeTab === "webhook"
                ? "border-b-2 border-purple-400 text-purple-400"
                : "text-gray-400 hover:text-white"
            }`}
          >
            🪝 Webhook
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="min-h-[calc(100vh-80px)]">
        {activeTab === "eda" && <EDAVisualizer />}
        {activeTab === "rest" && <RestAPI />}
        {activeTab === "graphql" && <GraphQL />}
        {activeTab === "grpc" && <GRPC />}
        {activeTab === "cricket" && <SSE />}
        {activeTab === "websocket" && <Websocket />}
        {activeTab === "webhook" && <Webhook />}
      </div>
    </main>
  );
}
