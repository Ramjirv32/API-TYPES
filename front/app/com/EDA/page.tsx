"use client";
import { useState } from "react";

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
      case "pending": return "bg-gray-700 border-gray-600";
      case "active": return "bg-blue-900 border-blue-500 animate-pulse";
      case "success": return "bg-green-900 border-green-500";
      case "error": return "bg-red-900 border-red-500";
    }
  };

  const getStepIcon = (status: Step["status"]) => {
    switch (status) {
      case "pending": return "⏳";
      case "active": return "🔄";
      case "success": return "✓";
      case "error": return "✗";
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Event-Driven Architecture Visualizer
        </h1>
        <p className="text-center text-gray-400 mb-8">Watch how microservices communicate via RabbitMQ</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Controls */}
          <div className="space-y-6">
            {/* Step 1: Register/Login */}
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <h2 className="text-2xl font-bold mb-4 text-blue-400">Step 1: Authentication</h2>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 outline-none"
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 outline-none"
                />
                <input
                  type="email"
                  placeholder="Email (for register)"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 outline-none"
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleRegister}
                    className="flex-1 bg-green-600 hover:bg-green-700 px-4 py-2 rounded font-semibold transition"
                  >
                    Register
                  </button>
                  <button
                    onClick={handleLogin}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded font-semibold transition"
                  >
                    Login
                  </button>
                </div>
                {token && (
                  <div className="text-xs text-green-400 break-all">
                    Token: {token.substring(0, 30)}...
                  </div>
                )}
              </div>
            </div>

            {/* Step 2: Create Product */}
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <h2 className="text-2xl font-bold mb-4 text-purple-400">Step 2: Create Product</h2>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Product Name"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-700 rounded border border-gray-600 focus:border-purple-500 outline-none"
                />
                <input
                  type="number"
                  placeholder="Price"
                  value={productPrice}
                  onChange={(e) => setProductPrice(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-700 rounded border border-gray-600 focus:border-purple-500 outline-none"
                />
                <button
                  onClick={handleCreateProduct}
                  disabled={!token}
                  className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed px-4 py-2 rounded font-semibold transition"
                >
                  Create Product
                </button>
                {productId && (
                  <div className="text-xs text-purple-400 break-all">
                    Product ID: {productId}
                  </div>
                )}
              </div>
            </div>

            {/* Step 3: Place Order */}
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <h2 className="text-2xl font-bold mb-4 text-orange-400">Step 3: Place Order</h2>
              <button
                onClick={handlePlaceOrder}
                disabled={!token || !productId}
                className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-gray-600 disabled:cursor-not-allowed px-4 py-2 rounded font-semibold transition"
              >
                Place Order (Triggers EDA Flow)
              </button>
              <p className="text-sm text-gray-400 mt-2">
                This will send message through RabbitMQ to Order Service
              </p>
            </div>
          </div>

          {/* Flow Visualization */}
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <h2 className="text-2xl font-bold mb-4 text-yellow-400">📊 Real-time Flow</h2>
            
            {steps.length === 0 ? (
              <div className="text-center text-gray-500 py-20">
                <div className="text-6xl mb-4">🎯</div>
                <p>Start by registering or logging in to see the flow</p>
              </div>
            ) : (
              <div className="space-y-4">
                {steps.map((step, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border-2 transition-all ${getStepColor(step.status)}`}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">{getStepIcon(step.status)}</span>
                      <div className="flex-1">
                        <div className="font-bold text-lg">{step.service}</div>
                        <div className="text-sm text-gray-300">{step.message}</div>
                      </div>
                    </div>
                    {step.data && (
                      <pre className="text-xs bg-gray-900 p-2 rounded mt-2 overflow-auto">
                        {JSON.stringify(step.data, null, 2)}
                      </pre>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Architecture Diagram */}
        <div className="mt-8 bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="text-2xl font-bold mb-4 text-center text-cyan-400">🏗️ Architecture Flow</h2>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <div className="text-center">
              <div className="bg-blue-600 px-6 py-4 rounded-lg font-bold">Auth Service<br/>:9000</div>
            </div>
            <div className="text-3xl">→</div>
            <div className="text-center">
              <div className="bg-purple-600 px-6 py-4 rounded-lg font-bold">Product Service<br/>:10000</div>
            </div>
            <div className="text-3xl">→</div>
            <div className="text-center">
              <div className="bg-orange-600 px-6 py-4 rounded-lg font-bold">RabbitMQ<br/>Queue</div>
            </div>
            <div className="text-3xl">→</div>
            <div className="text-center">
              <div className="bg-green-600 px-6 py-4 rounded-lg font-bold">Order Service<br/>:11000</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
