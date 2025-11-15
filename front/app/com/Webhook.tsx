"use client";
import { useState } from "react";

export default function Webhook() {
  const [response, setResponse] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const sendWebhook = async () => {
    setLoading(true);
    setResponse("");
    
    try {
      const res = await fetch("http://localhost:7000/sending-payload-to-webhook");
      const data = await res.json();
      setResponse(JSON.stringify(data, null, 2));
    } catch (err) {
      if (err instanceof Error) {
        setResponse(`Error: ${err.message}`);
      } else {
        setResponse("An unknown error occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
              🪝 Webhook
            </h1>
            <p className="text-gray-300 text-lg">
              Event-driven HTTP callbacks for real-time notifications
            </p>
          </div>

          {/* Theory Section */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 mb-8 border border-purple-500/20 shadow-xl">
            <h2 className="text-2xl font-bold mb-4 text-purple-400">
              📚 What are Webhooks?
            </h2>
            <div className="space-y-4 text-gray-300">
              <p>
                <strong className="text-purple-300">Webhooks</strong> are automated messages sent from apps when
                something happens. They are event-driven HTTP callbacks that enable real-time
                communication between services.
              </p>
              <div className="bg-gray-900/50 rounded-lg p-4 border-l-4 border-purple-500">
                <p className="font-semibold text-purple-300 mb-2">How Webhooks Work:</p>
                <ol className="list-decimal list-inside space-y-2">
                  <li>An event occurs in the source system (e.g., payment completed)</li>
                  <li>The source system sends an HTTP POST request to a predefined URL</li>
                  <li>The receiving server processes the payload and acknowledges receipt</li>
                  <li>The source system logs the successful delivery</li>
                </ol>
              </div>
              <div className="grid md:grid-cols-2 gap-4 mt-4">
                <div className="bg-purple-900/20 rounded-lg p-4 border border-purple-500/30">
                  <p className="font-semibold text-purple-300 mb-2">✅ Benefits:</p>
                  <ul className="list-disc list-inside space-y-1 text-sm">
                    <li>Real-time event notifications</li>
                    <li>No polling required</li>
                    <li>Reduces server load</li>
                    <li>Simple HTTP-based protocol</li>
                  </ul>
                </div>
                <div className="bg-pink-900/20 rounded-lg p-4 border border-pink-500/30">
                  <p className="font-semibold text-pink-300 mb-2">🎯 Use Cases:</p>
                  <ul className="list-disc list-inside space-y-1 text-sm">
                    <li>Payment confirmations</li>
                    <li>CI/CD pipeline triggers</li>
                    <li>Email notifications</li>
                    <li>Third-party integrations</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Section */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20 shadow-xl">
            <h2 className="text-2xl font-bold mb-6 text-purple-400">
              🚀 Test Webhook
            </h2>
            
            <div className="space-y-6">
              <div className="bg-gray-900/50 rounded-lg p-6 border border-purple-500/30">
                <h3 className="text-lg font-semibold mb-3 text-purple-300">
                  Webhook Flow:
                </h3>
                <div className="space-y-2 text-sm text-gray-300">
                  <p className="flex items-center gap-2">
                    <span className="text-purple-400">1️⃣</span> 
                    Click button → Triggers webhook sender (Port 7000)
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="text-purple-400">2️⃣</span>
                    Sender POSTs payment data to receiver (Port 9000)
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="text-purple-400">3️⃣</span>
                    Receiver stores payload in MongoDB
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="text-purple-400">4️⃣</span>
                    Response shows total webhook count
                  </p>
                </div>
              </div>

              <button
                onClick={sendWebhook}
                disabled={loading}
                className={`w-full py-4 rounded-xl font-semibold text-lg transition-all ${
                  loading
                    ? "bg-gray-600 cursor-not-allowed"
                    : "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg hover:shadow-purple-500/50"
                }`}
              >
                {loading ? "⏳ Sending Webhook..." : "📤 Send Webhook"}
              </button>

              {response && (
                <div className="bg-gray-900/70 rounded-xl p-6 border border-purple-500/30">
                  <h3 className="text-lg font-semibold mb-3 text-purple-300">
                    Response:
                  </h3>
                  <pre className="text-sm text-gray-300 overflow-x-auto whitespace-pre-wrap">
                    {response}
                  </pre>
                </div>
              )}
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-8 bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/10">
            <p className="text-gray-400 text-sm">
              <strong className="text-purple-300">Technical Details:</strong> This demo simulates a payment webhook.
              The sender service (port 7000) triggers a webhook to the receiver (port 9000), which stores
              the event in MongoDB and returns a count of total webhooks received.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
