"use client";
import { useState } from "react";

interface TheoryProps {
  title: string;
  description: string;
  howItWorks: string[];
  useCases: string[];
  advantages: string[];
  disadvantages: string[];
}

export default function Theory({
  title,
  description,
  howItWorks,
  useCases,
  advantages,
  disadvantages,
}: TheoryProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mb-6">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-4 shadow-xl hover:border-slate-700 transition-all flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <div className="text-2xl">📚</div>
          <span className="text-xl font-bold text-slate-100">Learn: {title}</span>
        </div>
        <div className={`text-slate-400 transition-transform ${isOpen ? "rotate-180" : ""}`}>
          ▼
        </div>
      </button>

      {isOpen && (
        <div className="mt-4 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 shadow-xl animate-in slide-in-from-top duration-300">
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-cyan-400 mb-2">What is it?</h3>
              <p className="text-slate-300 leading-relaxed">{description}</p>
            </div>

            <div>
              <h3 className="text-lg font-bold text-purple-400 mb-3">How It Works</h3>
              <div className="space-y-2">
                {howItWorks.map((step, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center text-xs font-bold">
                      {index + 1}
                    </div>
                    <p className="text-slate-300 flex-1">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-bold text-green-400 mb-3">Advantages</h3>
                <ul className="space-y-2">
                  {advantages.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-green-400 mt-1">✓</span>
                      <span className="text-slate-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-bold text-red-400 mb-3">Disadvantages</h3>
                <ul className="space-y-2">
                  {disadvantages.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-red-400 mt-1">✗</span>
                      <span className="text-slate-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-yellow-400 mb-3">Use Cases</h3>
              <div className="grid md:grid-cols-2 gap-2">
                {useCases.map((useCase, index) => (
                  <div key={index} className="flex items-center gap-2 bg-slate-800/50 rounded-lg p-2">
                    <span className="text-yellow-400">→</span>
                    <span className="text-slate-300">{useCase}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
