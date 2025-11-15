"use client";
import { useEffect, useState } from "react";
import Theory from "../components/Theory";

interface Score {
  abd: number;
  kohli: number;
  partnership: number;
}

export default function Page() {
  const [score, setScore] = useState<Score | null>(null);
  const [countdown, setCountdown] = useState(5);
  const [clients, setClients] = useState(1);

  const theoryData = {
    title: "Server-Sent Events (SSE)",
    description: "SSE is a server push technology enabling servers to send real-time updates to clients over HTTP. Unlike WebSocket which is bidirectional, SSE is unidirectional (server to client) and uses a simple text-based protocol over regular HTTP.",
    howItWorks: [
      "Client creates EventSource connection to server endpoint",
      "Server keeps HTTP connection open with Content-Type: text/event-stream",
      "Server pushes data as text messages whenever updates occur",
      "Client receives messages through onmessage event handler",
      "Connection automatically reconnects if dropped"
    ],
    useCases: [
      "Live sports scores and updates",
      "Stock price tickers",
      "News feeds and notifications",
      "Server monitoring dashboards"
    ],
    advantages: [
      "Simple to implement - uses standard HTTP",
      "Automatic reconnection built-in",
      "Works with existing infrastructure",
      "Lower overhead than polling"
    ],
    disadvantages: [
      "One-way communication only",
      "Limited to text data",
      "Browser connection limits",
      "Not suitable for high-frequency updates"
    ]
  };

  useEffect(() => {
    const eventSource = new EventSource("http://localhost:5000/scores");

    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        console.log("Incoming event:", data);

        if (data.fullDocument) {
          const doc = data.fullDocument;
          setScore({
            abd: doc.ABD,
            kohli: doc.Kohli,
            partnership: doc.partnership,
          });
          setCountdown(5);
        }
      } catch (err) {
        console.error("Invalid SSE data", err);
      }
    };

    eventSource.onerror = (err) => {
      console.error("SSE error:", err);
    };

    return () => eventSource.close();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          return 5;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const openNewClient = () => {
    window.open(window.location.href, '_blank');
    setClients(prev => prev + 1);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white py-10 px-4">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black bg-gradient-to-r from-green-400 via-blue-400 to-yellow-500 bg-clip-text text-transparent mb-2">
            Live Cricket Scores
          </h1>
          <p className="text-slate-400">Real-time updates via Server-Sent Events</p>
        </div>

        <Theory {...theoryData} />

        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 shadow-xl mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-slate-300 font-semibold">Connected Clients: {clients}</span>
            </div>
            <button
              onClick={openNewClient}
              className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 rounded-lg font-semibold transition-all shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 hover:scale-105"
            >
              + New Client
            </button>
          </div>

          <div className="bg-slate-800/50 rounded-xl p-4 mb-4 text-center">
            <div className="text-sm text-slate-400 mb-2">Next update in</div>
            <div className="text-5xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              {countdown}s
            </div>
          </div>

          {score ? (
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-green-600/20 to-green-800/20 border border-green-700/50 p-4 rounded-xl">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-green-400 text-lg">ABD</span>
                  <span className="text-3xl font-bold text-white">{score.abd}</span>
                  <span className="text-slate-400">runs</span>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-600/20 to-blue-800/20 border border-blue-700/50 p-4 rounded-xl">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-blue-400 text-lg">Kohli</span>
                  <span className="text-3xl font-bold text-white">{score.kohli}</span>
                  <span className="text-slate-400">runs</span>
                </div>
              </div>

              <div className="bg-gradient-to-r from-yellow-600/20 to-orange-800/20 border border-yellow-700/50 p-4 rounded-xl">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-yellow-400 text-lg">Partnership</span>
                  <span className="text-3xl font-bold text-white">{score.partnership}</span>
                  <span className="text-slate-400">runs</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="text-5xl mb-4">🏏</div>
              <p className="text-slate-400">Waiting for live updates...</p>
            </div>
          )}
        </div>

        <div className="text-center text-sm text-slate-500">
          <p>Each client receives updates independently via SSE</p>
        </div>
      </div>
    </div>
  );
}
