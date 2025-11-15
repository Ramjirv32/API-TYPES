"use client";
import { useEffect, useState } from "react";
import io from "socket.io-client";
import SSE from "./com/SSE";
import Websocket from "./com/Websocket";
import EDAVisualizer from "./com/EDA/page";

type TabType = "cricket" | "webhooks" | "eda";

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
        <div className="flex items-center justify-center">
          <button
            onClick={() => setActiveTab("eda")}
            className={`px-6 py-4 text-lg font-semibold transition-colors ${
              activeTab === "eda"
                ? "border-b-2 border-cyan-400 text-cyan-400"
                : "text-gray-400 hover:text-white"
            }`}
          >
            🎯 Event-Driven Architecture
          </button>
          <button
            onClick={() => setActiveTab("cricket")}
            className={`px-6 py-4 text-lg font-semibold transition-colors ${
              activeTab === "cricket"
                ? "border-b-2 border-green-400 text-green-400"
                : "text-gray-400 hover:text-white"
            }`}
          >
            🏏 Live Cricket Scores
          </button>
          <button
            onClick={() => setActiveTab("webhooks")}
            className={`px-6 py-4 text-lg font-semibold transition-colors ${
              activeTab === "webhooks"
                ? "border-b-2 border-blue-400 text-blue-400"
                : "text-gray-400 hover:text-white"
            }`}
          >
            📡 Webhook Dashboard
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="min-h-[calc(100vh-80px)]">
        {activeTab === "eda" && <EDAVisualizer />}
        {activeTab === "cricket" && <SSE />}
        {activeTab === "webhooks" && <Websocket />}
      </div>
    </main>
  );
}
