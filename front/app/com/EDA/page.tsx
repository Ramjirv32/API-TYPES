"use client";
import { useState } from "react";
import Theory from "../../components/Theory";

interface Step {
  service: string;
  status: "pending" | "active" | "success" | "error";
  message: string;
  data?: any;
}

export default function EDAVisualizer() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productId, setProductId] = useState("");
  const [steps, setSteps] = useState<Step[]>([]);

  const theoryData = {
    title: "Event-Driven Architecture (EDA)",
    description: "Event-Driven Architecture is a design pattern where microservices communicate through events via a message broker. Services publish events when something happens, and other services subscribe to events they're interested in, enabling loose coupling and asynchronous processing.",
    howItWorks: [
      "Service performs action and publishes event to message queue",
      "Message broker (RabbitMQ) receives and stores event",
      "Subscribed services receive event notification",
      "Each service processes event independently and asynchronously",
      "Services can publish new events, creating event chains"
    ],
    useCases: [
      "Order processing and fulfillment",
      "Payment and notification systems",
      "Inventory management",
      "Microservices communication"
    ],
    advantages: [
      "Loose coupling between services",
      "Services can scale independently",
      "Asynchronous processing improves resilience",
      "Easy to add new services without changing existing ones"
    ],
    disadvantages: [
      "Complex debugging and tracing",
      "Event ordering can be challenging",
      "Eventual consistency vs immediate consistency",
      "Requires message broker infrastructure"
    ]
  };

  const updateStep = (service: string, status: Step["status"], message: string, data?: any) => {
    setSteps((prev) => {
      const existing = prev.findIndex((s) => s.service === service);
      const newStep = { service, status, message, data };
      if (existing >= 0) {
        const updated = [...prev];
        updated[existing] = newStep;
        return updated;
      }
      return [...prev, newStep];
    });
  };

  const resetSteps = () => setSteps([]);

  const handleRegister = async () => {
    resetSteps();
    updateStep("Auth Service", "active", "Sending registration request...");
    
    try {
      const res = await fetch("http://localhost:9000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, email }),
      });
      const data = await res.json();
      
      if (res.ok) {
        updateStep("Auth Service", "success", "User registered successfully", data);
      } else {
        updateStep("Auth Service", "error", data.message || "Registration failed");
      }
    } catch (error) {
      updateStep("Auth Service", "error", "Connection failed");
    }
  };

  const handleLogin = async () => {
    resetSteps();
    updateStep("Auth Service", "active", "Authenticating user...");
    
    try {
      const res = await fetch("http://localhost:9000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      
      if (res.ok) {
        setToken(data.token);
        updateStep("Auth Service", "success", "Login successful! Token generated", { token: data.token.substring(0, 20) + "..." });
      } else {
        updateStep("Auth Service", "error", data.message || "Login failed");
      }
    } catch (error) {
      updateStep("Auth Service", "error", "Connection failed");
    }
  };

  const handleCreateProduct = async () => {
    resetSteps();
    updateStep("Auth Service", "active", "Verifying token...");
    
    try {
      const res = await fetch("http://localhost:10000/create/product", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: productName,
          description: "Product description",
          price: parseFloat(productPrice),
        }),
      });
      const data = await res.json();
      
      if (res.ok) {
        updateStep("Auth Service", "success", "Token verified ✓");
        updateStep("Product Service", "success", "Product created in MongoDB", data.product);
        setProductId(data.product._id);
      } else {
        updateStep("Auth Service", "error", data.message || "Authentication failed");
      }
    } catch (error) {
      updateStep("Product Service", "error", "Connection failed");
    }
  };

  const handlePlaceOrder = async () => {
    resetSteps();
    updateStep("Auth Service", "active", "Verifying token...");
    
    try {
      const res = await fetch("http://localhost:10000/product/order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({ productId }),
      });
      const data = await res.json();
      
      if (res.ok) {
        updateStep("Auth Service", "success", "Token verified ✓");
        updateStep("Product Service", "active", "Finding product in MongoDB...");
        
        setTimeout(() => {
          updateStep("Product Service", "success", "Product found! Sending to RabbitMQ...");
          updateStep("RabbitMQ", "active", "Message queued in ORDER queue");
          
          setTimeout(() => {
            updateStep("RabbitMQ", "success", "Message delivered to Order Service");
            updateStep("Order Service", "active", "Processing order...");
            
            setTimeout(() => {
              updateStep("Order Service", "success", "Order saved to MongoDB ✓", { status: "ORDERED" });
            }, 800);
          }, 800);
        }, 800);
      } else {
        updateStep("Auth Service", "error", data.message || "Authentication failed");
      }
    } catch (error) {
      updateStep("Product Service", "error", "Connection failed");
    }
  };

  const getStepColor = (status: Step["status"]) => {
    switch (status) {
      case "pending": return "bg-slate-800/50 border-slate-700";
      case "active": return "bg-cyan-500/10 border-cyan-500 shadow-lg shadow-cyan-500/20 animate-pulse";
      case "success": return "bg-emerald-500/10 border-emerald-500 shadow-lg shadow-emerald-500/20";
      case "error": return "bg-rose-500/10 border-rose-500 shadow-lg shadow-rose-500/20";
    }
  };

  const getStepIcon = (status: Step["status"]) => {
    switch (status) {
      case "pending": return "⏳";
      case "active": return "⚡";
      case "success": return "✓";
      case "error": return "✗";
    }
  };

  const getStepTextColor = (status: Step["status"]) => {
    switch (status) {
      case "pending": return "text-slate-400";
      case "active": return "text-cyan-400";
      case "success": return "text-emerald-400";
      case "error": return "text-rose-400";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      <div className="max-w-[1600px] mx-auto p-6 lg:p-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center text-2xl">
              ⚡
            </div>
            <h1 className="text-5xl font-black bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
              Event-Driven Architecture
            </h1>
          </div>
          <p className="text-slate-400 text-lg">Microservices with RabbitMQ Message Queue</p>
        </div>

        <Theory {...theoryData} />

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <div className="space-y-5">
            <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 shadow-xl">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                  <span className="text-cyan-400">🔐</span>
                </div>
                <h2 className="text-xl font-bold text-slate-100">Step 1: Authentication</h2>
              </div>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-800 rounded-xl border border-slate-700 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all placeholder:text-slate-500"
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-800 rounded-xl border border-slate-700 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all placeholder:text-slate-500"
                />
                <input
                  type="email"
                  placeholder="Email (for registration)"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-800 rounded-xl border border-slate-700 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all placeholder:text-slate-500"
                />
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button
                    onClick={handleRegister}
                    className="px-4 py-3 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 rounded-xl font-semibold transition-all shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:scale-105"
                  >
                    Register
                  </button>
                  <button
                    onClick={handleLogin}
                    className="px-4 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 rounded-xl font-semibold transition-all shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-105"
                  >
                    Login
                  </button>
                </div>
                {token && (
                  <div className="mt-3 p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl">
                    <div className="text-xs text-emerald-400 font-mono break-all">
                      🔑 {token.substring(0, 40)}...
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 shadow-xl">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  <span className="text-purple-400">📦</span>
                </div>
                <h2 className="text-xl font-bold text-slate-100">Step 2: Create Product</h2>
              </div>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Product Name"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-800 rounded-xl border border-slate-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all placeholder:text-slate-500"
                />
                <input
                  type="number"
                  placeholder="Price"
                  value={productPrice}
                  onChange={(e) => setProductPrice(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-800 rounded-xl border border-slate-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all placeholder:text-slate-500"
                />
                <button
                  onClick={handleCreateProduct}
                  disabled={!token}
                  className="w-full px-4 py-3 bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 disabled:from-slate-700 disabled:to-slate-700 disabled:cursor-not-allowed rounded-xl font-semibold transition-all shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 hover:scale-105 disabled:scale-100 disabled:shadow-none"
                >
                  Create Product
                </button>
                {productId && (
                  <div className="mt-3 p-3 bg-purple-500/10 border border-purple-500/30 rounded-xl">
                    <div className="text-xs text-purple-400 font-mono break-all">
                      🆔 {productId}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 shadow-xl">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 bg-orange-500/20 rounded-lg flex items-center justify-center">
                  <span className="text-orange-400">🛒</span>
                </div>
                <h2 className="text-xl font-bold text-slate-100">Step 3: Place Order</h2>
              </div>
              <button
                onClick={handlePlaceOrder}
                disabled={!token || !productId}
                className="w-full px-4 py-3 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 disabled:from-slate-700 disabled:to-slate-700 disabled:cursor-not-allowed rounded-xl font-semibold transition-all shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 hover:scale-105 disabled:scale-100 disabled:shadow-none"
              >
                Trigger EDA Flow
              </button>
              <p className="text-xs text-slate-400 mt-3 text-center">
                Sends message via RabbitMQ to Order Service
              </p>
            </div>
          </div>

          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 shadow-xl min-h-[600px]">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <span className="text-blue-400">📊</span>
              </div>
              <h2 className="text-xl font-bold text-slate-100">Real-time Flow Monitor</h2>
            </div>
            
            {steps.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-[500px] text-slate-500">
                <div className="w-24 h-24 bg-slate-800/50 rounded-2xl flex items-center justify-center mb-6">
                  <span className="text-5xl">⌛</span>
                </div>
                <p className="text-lg font-medium">Waiting for action...</p>
                <p className="text-sm text-slate-600 mt-2">Execute steps to visualize the flow</p>
              </div>
            ) : (
              <div className="space-y-4">
                {steps.map((step, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-xl border-2 transition-all ${getStepColor(step.status)}`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`text-3xl ${getStepTextColor(step.status)}`}>
                        {getStepIcon(step.status)}
                      </div>
                      <div className="flex-1">
                        <div className={`font-bold text-lg ${getStepTextColor(step.status)}`}>
                          {step.service}
                        </div>
                        <div className="text-sm text-slate-300 mt-1">{step.message}</div>
                        {step.data && (
                          <pre className="text-xs bg-slate-950/50 p-3 rounded-lg mt-3 overflow-auto border border-slate-800 text-slate-400 font-mono">
                            {JSON.stringify(step.data, null, 2)}
                          </pre>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-8 shadow-xl">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-8 h-8 bg-indigo-500/20 rounded-lg flex items-center justify-center">
              <span className="text-indigo-400">🏗️</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-100">Architecture Flow</h2>
          </div>
          <div className="flex items-center justify-center gap-6 flex-wrap">
            <div className="flex flex-col items-center">
              <div className="w-40 h-24 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-xl shadow-lg shadow-cyan-500/20 flex flex-col items-center justify-center">
                <div className="text-2xl mb-1">🔐</div>
                <div className="font-bold">Auth Service</div>
                <div className="text-xs opacity-70">:9000</div>
              </div>
            </div>
            <div className="text-3xl text-cyan-400">→</div>
            <div className="flex flex-col items-center">
              <div className="w-40 h-24 bg-gradient-to-br from-purple-600 to-violet-600 rounded-xl shadow-lg shadow-purple-500/20 flex flex-col items-center justify-center">
                <div className="text-2xl mb-1">📦</div>
                <div className="font-bold">Product Service</div>
                <div className="text-xs opacity-70">:10000</div>
              </div>
            </div>
            <div className="text-3xl text-purple-400">→</div>
            <div className="flex flex-col items-center">
              <div className="w-40 h-24 bg-gradient-to-br from-orange-600 to-red-600 rounded-xl shadow-lg shadow-orange-500/20 flex flex-col items-center justify-center">
                <div className="text-2xl mb-1">⚡</div>
                <div className="font-bold">RabbitMQ</div>
                <div className="text-xs opacity-70">Message Queue</div>
              </div>
            </div>
            <div className="text-3xl text-orange-400">→</div>
            <div className="flex flex-col items-center">
              <div className="w-40 h-24 bg-gradient-to-br from-emerald-600 to-green-600 rounded-xl shadow-lg shadow-emerald-500/20 flex flex-col items-center justify-center">
                <div className="text-2xl mb-1">🛒</div>
                <div className="font-bold">Order Service</div>
                <div className="text-xs opacity-70">:11000</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
