"use client";
import { useEffect, useState } from "react";
import Theory from "../components/Theory";

interface DataItem {
  _id: string;
  data: string;
}

export default function RestAPI() {
  const [items, setItems] = useState<DataItem[]>([]);
  const [newData, setNewData] = useState("");
  const [editId, setEditId] = useState<string | null>(null);
  const [editData, setEditData] = useState("");

  const theoryData = {
    title: "REST API",
    description: "Representational State Transfer (REST) is an architectural style for designing networked applications. It uses standard HTTP methods (GET, POST, PUT, DELETE) to perform CRUD operations on resources identified by URLs.",
    howItWorks: [
      "Client sends HTTP request to server with method (GET, POST, PUT, DELETE)",
      "Server processes the request and interacts with database",
      "Server sends back HTTP response with status code and data",
      "Client receives response and updates UI accordingly",
      "Each request is stateless - server doesn't store client state"
    ],
    useCases: [
      "Public APIs for third-party integrations",
      "Mobile app backends",
      "Web application APIs",
      "Microservices communication"
    ],
    advantages: [
      "Simple and intuitive - uses standard HTTP",
      "Stateless - easier to scale horizontally",
      "Cacheable responses improve performance",
      "Wide language and framework support"
    ],
    disadvantages: [
      "Over-fetching or under-fetching data",
      "Multiple requests for related data",
      "No built-in real-time support",
      "Versioning can be complex"
    ]
  };

  const fetchData = async () => {
    const res = await fetch("http://localhost:12000/rest/data");
    const data = await res.json();
    setItems(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const createData = async () => {
    if (!newData.trim()) return;
    await fetch("http://localhost:12000/rest/data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: newData }),
    });
    setNewData("");
    fetchData();
  };

  const updateData = async (id: string) => {
    if (!editData.trim()) return;
    await fetch(`http://localhost:12000/rest/data/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: editData }),
    });
    setEditId(null);
    setEditData("");
    fetchData();
  };

  const deleteData = async (id: string) => {
    await fetch(`http://localhost:12000/rest/data/${id}`, {
      method: "DELETE",
    });
    fetchData();
  };

  const startEdit = (item: DataItem) => {
    setEditId(item._id);
    setEditData(item.data);
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditData("");
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-500 bg-clip-text text-transparent mb-2">
            REST API CRUD
          </h1>
          <p className="text-slate-400">Create, Read, Update, Delete operations</p>
        </div>

        <Theory {...theoryData} />

        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 shadow-xl mb-6">
          <h2 className="text-xl font-bold text-emerald-400 mb-4">Create New Data</h2>
          <div className="flex gap-3">
            <input
              type="text"
              value={newData}
              onChange={(e) => setNewData(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && createData()}
              placeholder="Enter data..."
              className="flex-1 px-4 py-3 bg-slate-800 rounded-xl border border-slate-700 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all placeholder:text-slate-500 text-white"
            />
            <button
              onClick={createData}
              className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 rounded-xl font-semibold transition-all shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:scale-105 text-white"
            >
              Create
            </button>
          </div>
        </div>

        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 shadow-xl">
          <h2 className="text-xl font-bold text-cyan-400 mb-4">All Data ({items.length})</h2>
          
          {items.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              <div className="text-6xl mb-4">📦</div>
              <p>No data available. Create your first entry!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item._id}
                  className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 hover:border-slate-600 transition-all"
                >
                  {editId === item._id ? (
                    <div className="flex gap-3">
                      <input
                        type="text"
                        value={editData}
                        onChange={(e) => setEditData(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && updateData(item._id)}
                        className="flex-1 px-4 py-2 bg-slate-900 rounded-lg border border-slate-600 focus:border-cyan-500 outline-none text-white"
                        autoFocus
                      />
                      <button
                        onClick={() => updateData(item._id)}
                        className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 rounded-lg font-semibold transition-all text-white"
                      >
                        Save
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg font-semibold transition-all text-white"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="text-white font-medium mb-1">{item.data}</p>
                        <p className="text-xs text-slate-500">ID: {item._id}</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => startEdit(item)}
                          className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg font-semibold transition-all text-white text-sm"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteData(item._id)}
                          className="px-4 py-2 bg-red-600 hover:bg-red-500 rounded-lg font-semibold transition-all text-white text-sm"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
