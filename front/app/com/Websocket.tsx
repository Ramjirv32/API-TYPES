"use client";
import { useEffect, useState } from "react";
import io from "socket.io-client";
import Theory from "../components/Theory";

interface WebhookItem {
  event: string;
  receivedAt?: string;
  _id?: string;
}

export default function HomePage() {
  const [webhooks, setWebhooks] = useState<WebhookItem[]>([]);
  const [message, setMessage] = useState("");
  const [currentUser, setCurrentUser] = useState<"ramji" | "ramji2">("ramji");

  const theoryData = {
    title: "WebSocket",
    description: "WebSocket is a protocol providing full-duplex communication channels over a single TCP connection. Unlike HTTP's request-response model, WebSocket allows both client and server to send messages independently at any time after the initial handshake.",
    howItWorks: [
      "Client initiates WebSocket handshake via HTTP upgrade request",
      "Server accepts and upgrades connection to WebSocket protocol",
      "Persistent bidirectional connection established",
      "Both sides can send messages anytime without requesting",
      "Connection stays open until explicitly closed by either side"
    ],
    useCases: [
      "Real-time chat applications",
      "Live gaming and multiplayer",
      "Collaborative editing tools",
      "Trading platforms"
    ],
    advantages: [
      "True bidirectional real-time communication",
      "Low latency for instant updates",
      "Efficient - no HTTP overhead per message",
      "Server can push without client request"
    ],
    disadvantages: [
      "More complex than HTTP to implement",
      "Stateful connections harder to scale",
      "Some proxies and firewalls may block",
      "Requires connection management"
    ]
  };

  useEffect(() => {
    const socket = io("http://localhost:6001", {
      transports: ["websocket", "polling"],
    });

    fetch("http://localhost:6001/getall")
      .then((res) => res.json())
      .then((data) => setWebhooks(data.data || []));

    socket.on("new_webhook", (newData) => {
      console.log("new webhook received:", newData);
      setWebhooks((prev) => [newData, ...prev]);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const chatMessage = `${currentUser}: ${message}`;
    
    try {
      await fetch("http://localhost:6001/web", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event: chatMessage }),
      });
      setMessage("");
    } catch (error) {
      console.error("Failed to send message:", error);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  const parseMessage = (event: string) => {
    const colonIndex = event.indexOf(":");
    if (colonIndex === -1) return { user: "", message: event };
    return {
      user: event.substring(0, colonIndex),
      message: event.substring(colonIndex + 1).trim(),
    };
  };

  const renderChatBox = (user: "ramji" | "ramji2") => {
    const isActive = currentUser === user;
    const userColor = user === "ramji" ? "cyan" : "purple";

    return (
      <div className={`flex-1 bg-slate-900/50 backdrop-blur-sm border-2 rounded-2xl p-6 shadow-xl transition-all ${
        isActive 
          ? user === "ramji" 
            ? "border-cyan-500 shadow-cyan-500/20" 
            : "border-purple-500 shadow-purple-500/20"
          : "border-slate-800"
      }`}>
        <div className="flex items-center justify-between mb-4">
          <h2 className={`text-2xl font-bold ${
            user === "ramji" ? "text-cyan-400" : "text-purple-400"
          }`}>
            {user === "ramji" ? "Ramji" : "Ramji2"}
          </h2>
          <button
            onClick={() => setCurrentUser(user)}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              isActive
                ? user === "ramji"
                  ? "bg-cyan-600 text-white shadow-lg shadow-cyan-500/20"
                  : "bg-purple-600 text-white shadow-lg shadow-purple-500/20"
                : "bg-slate-700 text-slate-300 hover:bg-slate-600"
            }`}
          >
            {isActive ? "Active" : "Switch"}
          </button>
        </div>

        <div className="bg-slate-800/50 rounded-xl p-4 h-[450px] overflow-y-auto mb-4 flex flex-col">
          {webhooks.length === 0 ? (
            <div className="flex items-center justify-center h-full text-slate-500">
              <div className="text-center">
                <div className="text-5xl mb-4">💬</div>
                <p>No messages yet</p>
              </div>
            </div>
          ) : (
            <div className="space-y-3 mt-auto">
              {webhooks.slice().reverse().map((item, index) => {
                const { user: msgUser, message } = parseMessage(item.event);
                const isFromThisUser = msgUser === user;

                if (msgUser !== "ramji" && msgUser !== "ramji2") {
                  return null;
                }

                return (
                  <div
                    key={item._id || index}
                    className={`flex ${isFromThisUser ? "justify-end" : "justify-start"}`}
                  >
                    <div className="max-w-[85%]">
                      <div className={`px-4 py-2 rounded-2xl ${
                        msgUser === "ramji"
                          ? "bg-gradient-to-br from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-500/20"
                          : "bg-gradient-to-br from-purple-600 to-violet-600 text-white shadow-lg shadow-purple-500/20"
                      }`}>
                        <p className="break-words">{message}</p>
                      </div>
                      {item.receivedAt && (
                        <div className={`text-xs mt-1 ${isFromThisUser ? "text-right" : "text-left"} text-slate-500`}>
                          {new Date(item.receivedAt).toLocaleTimeString()}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex gap-3">
          <input
            type="text"
            value={isActive ? message : ""}
            onChange={(e) => isActive && setMessage(e.target.value)}
            onKeyPress={(e) => isActive && handleKeyPress(e)}
            placeholder={isActive ? "Type message..." : "Switch to this user to type"}
            disabled={!isActive}
            className={`flex-1 px-4 py-3 bg-slate-800 rounded-xl border border-slate-700 outline-none transition-all placeholder:text-slate-500 text-white ${
              isActive 
                ? user === "ramji"
                  ? "focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  : "focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                : "opacity-50 cursor-not-allowed"
            }`}
          />
          <button
            onClick={sendMessage}
            disabled={!isActive}
            className={`px-6 py-3 rounded-xl font-semibold transition-all shadow-lg ${
              user === "ramji"
                ? "bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 shadow-cyan-500/20 hover:shadow-cyan-500/40"
                : "bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 shadow-purple-500/20 hover:shadow-purple-500/40"
            } text-white ${isActive ? "hover:scale-105" : "opacity-50 cursor-not-allowed"}`}
          >
            Send
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6">
      <div className="max-w-[1600px] mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent mb-2">
            WebSocket Chat
          </h1>
          <p className="text-slate-400">Real-time messaging between two users</p>
        </div>
        
        <Theory {...theoryData} />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {renderChatBox("ramji")}
          {renderChatBox("ramji2")}
        </div>
      </div>
    </div>
  );
}
