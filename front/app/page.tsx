"use client";
import { useEffect, useState } from "react";
import io from "socket.io-client";


interface WebhookItem {
  event: string;
  receivedAt?: string;
}


export default function HomePage() {
  const [webhooks, setWebhooks] = useState<WebhookItem[]>([]);

  useEffect(() => {
    const socket = io("http://localhost:11000", {
      transports: ["websocket", "polling"],
    });

    fetch("http://localhost:11000/getall")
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

  
  return (
    <main className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <h1 className="text-3xl font-bold mb-6">real-time webhook dashboard</h1>
      <div className="w-full max-w-2xl bg-white shadow-md rounded-lg p-4">
        {webhooks.length === 0 ? (
          <p className="text-gray-500 text-center py-10">
            waiting for webhook events...
          </p>
        ) : (
          <ul className="divide-y divide-gray-200">
            {webhooks.map((item, index) => (
              <li key={index} className="py-3 flex flex-col">
                <span className="font-semibold text-lg text-blue-700">
                  event: {item.event}
                </span>
                <span className="text-sm text-gray-600">
                  received:{" "}
                  {item.receivedAt
                    ? new Date(item.receivedAt).toLocaleString()
                    : "now"}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
