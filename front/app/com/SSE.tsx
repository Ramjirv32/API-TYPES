"use client";
import { useEffect, useState } from "react";

interface Score {
  abd: number;
  kohli: number;
  partnership: number;
}

export default function Page() {
  const [score, setScore] = useState<Score | null>(null);

  useEffect(() => {
    const eventSource = new EventSource("http://localhost:9000/scores");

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

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] bg-gray-900 text-white py-10">
      {score ? (
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg w-96 text-center">
          <p className="text-lg mb-2">
            <span className="font-semibold text-green-400">ABD:</span>{" "}
            {score.abd} runs
          </p>
          <p className="text-lg mb-2">
            <span className="font-semibold text-blue-400">Kohli:</span>{" "}
            {score.kohli} runs
          </p>
          <p className="text-xl mt-4">
            <span className="font-semibold text-yellow-400">Partnership:</span>{" "}
            {score.partnership}
          </p>
        </div>
      ) : (
        <p className="text-gray-400">Waiting for live updates...</p>
      )}
    </div>
  );
}
