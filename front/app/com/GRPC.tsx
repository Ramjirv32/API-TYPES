"use client";
import { useState } from "react";
import Theory from "../components/Theory";

export default function GRPCPage() {
  const [name, setName] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const theoryData = {
    title: "gRPC",
    description: "gRPC (gRPC Remote Procedure Call) is a high-performance RPC framework developed by Google. It uses Protocol Buffers for serialization and HTTP/2 for transport, enabling efficient communication between services with strongly typed contracts.",
    howItWorks: [
      "Define service contract in .proto file with Protocol Buffers",
      "Generate client and server code from .proto file",
      "Server implements the service methods",
      "Client calls remote methods as if they were local",
      "Data is serialized with Protocol Buffers (binary format)"
    ],
    useCases: [
      "Microservices communication",
      "Real-time streaming services",
      "Mobile to backend communication",
      "IoT device communication"
    ],
    advantages: [
      "High performance with binary serialization",
      "Strongly typed contracts with .proto files",
      "Built-in code generation for multiple languages",
      "Bi-directional streaming support"
    ],
    disadvantages: [
      "Not natively supported in browsers",
      "Requires HTTP/2 infrastructure",
      "Binary format harder to debug",
      "Learning curve for Protocol Buffers"
    ]
  };

  const sendGreeting = async () => {
    if (!name.trim()) return;

    setLoading(true);
    try {
      const res = await fetch("http://localhost:13000/grpc/hello", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });

      const data = await res.json();
      setResponse(data.message || JSON.stringify(data));
    } catch (err) {
      setResponse(`Error: ${err instanceof Error ? err.message : 'Unknown error'}`);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      sendGreeting();
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black bg-gradient-to-r from-orange-400 via-red-400 to-pink-500 bg-clip-text text-transparent mb-2">
            gRPC API
          </h1>
          <p className="text-slate-400">High-performance RPC with Protocol Buffers</p>
        </div>

        <Theory {...theoryData} />

        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 shadow-xl mb-6">
          <h2 className="text-xl font-bold text-orange-400 mb-4">Call gRPC Service</h2>
          <div className="flex gap-3">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter your name"
              className="flex-1 px-4 py-3 bg-slate-800 rounded-xl border border-slate-700 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all placeholder:text-slate-500 text-white"
            />
            <button
              onClick={sendGreeting}
              disabled={loading}
              className="px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 rounded-xl font-semibold transition-all shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 hover:scale-105 text-white disabled:opacity-50"
            >
              {loading ? "Calling..." : "Call RPC"}
            </button>
          </div>
        </div>

        {response && (
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 shadow-xl">
            <h2 className="text-xl font-bold text-green-400 mb-4">Response</h2>
            <div className="bg-slate-800/50 rounded-xl p-4">
              <p className="text-white text-lg">{response}</p>
            </div>
          </div>
        )}

        <div className="mt-6 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 shadow-xl">
          <h3 className="text-lg font-bold text-slate-100 mb-3">How It Works</h3>
          <div className="space-y-2 text-sm text-slate-300">
            <p>1. Frontend sends HTTP POST to REST Gateway (port 13000)</p>
            <p>2. Gateway converts HTTP to gRPC call</p>
            <p>3. gRPC server processes request (port 50051)</p>
            <p>4. Response sent back through gateway to frontend</p>
          </div>
        </div>
      </div>
    </div>
  );
}
