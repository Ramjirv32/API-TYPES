"use client";
import { useEffect, useState } from "react";
import Theory from "../components/Theory";

interface Item {
  id: string;
  name: string;
  description: string;
  price: number;
}

export default function GraphQLPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [editId, setEditId] = useState<string | null>(null);
  const [editData, setEditData] = useState({ name: "", description: "", price: "" });
  const [lastQuery, setLastQuery] = useState("");
  const [showQuery, setShowQuery] = useState(false);

  const theoryData = {
    title: "GraphQL",
    description: "GraphQL is a query language for APIs that allows clients to request exactly the data they need. Unlike REST with multiple endpoints, GraphQL has a single endpoint where clients specify their data requirements using queries and mutations.",
    howItWorks: [
      "Client defines exact data structure needed in a query",
      "Single POST request sent to /graphql endpoint",
      "Server resolves query by fetching from multiple sources if needed",
      "Server returns JSON matching the exact query structure",
      "No over-fetching or under-fetching of data"
    ],
    useCases: [
      "Complex data requirements with nested relations",
      "Mobile apps with bandwidth constraints",
      "Aggregating data from multiple sources",
      "Rapidly evolving APIs"
    ],
    advantages: [
      "Fetch exactly what you need - no more, no less",
      "Single request for complex data",
      "Strong typing with schema",
      "Great developer tools and introspection"
    ],
    disadvantages: [
      "More complex server implementation",
      "Caching is more difficult",
      "Learning curve for query language",
      "File uploads require special handling"
    ]
  };

  const fetchItems = async () => {
    const query = `
      query {
        items {
          id
          name
          description
          price
        }
      }
    `;

    setLastQuery(query);
    const res = await fetch("http://localhost:8000/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    });

    const data = await res.json();
    setItems(data.data.items);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const createItem = async () => {
    if (!name.trim() || !description.trim() || !price) return;

    const mutation = `
      mutation {
        createItem(input: {
          name: "${name}"
          description: "${description}"
          price: ${price}
        }) {
          id
          name
          description
          price
        }
      }
    `;

    setLastQuery(mutation);
    setShowQuery(true);
    
    await fetch("http://localhost:8000/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: mutation }),
    });

    setName("");
    setDescription("");
    setPrice("");
    fetchItems();
  };

  const updateItem = async (id: string) => {
    if (!editData.name.trim() || !editData.description.trim() || !editData.price) return;

    const mutation = `
      mutation {
        updateItem(id: "${id}", input: {
          name: "${editData.name}"
          description: "${editData.description}"
          price: ${editData.price}
        }) {
          id
          name
          description
          price
        }
      }
    `;

    setLastQuery(mutation);
    setShowQuery(true);

    await fetch("http://localhost:8000/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: mutation }),
    });

    setEditId(null);
    setEditData({ name: "", description: "", price: "" });
    fetchItems();
  };

  const deleteItem = async (id: string) => {
    const mutation = `
      mutation {
        deleteItem(id: "${id}")
      }
    `;

    setLastQuery(mutation);
    setShowQuery(true);

    await fetch("http://localhost:8000/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: mutation }),
    });

    fetchItems();
  };

  const startEdit = (item: Item) => {
    setEditId(item.id);
    setEditData({
      name: item.name,
      description: item.description,
      price: item.price.toString(),
    });
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditData({ name: "", description: "", price: "" });
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-500 bg-clip-text text-transparent mb-2">
            GraphQL API
          </h1>
          <p className="text-slate-400">Query and mutate data with GraphQL</p>
        </div>

        <Theory {...theoryData} />

        {showQuery && lastQuery && (
          <div className="bg-slate-900/80 backdrop-blur-sm border border-pink-500/30 rounded-2xl p-6 shadow-xl mb-6">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-lg font-bold text-pink-400">📝 Last GraphQL Operation</h2>
              <button
                onClick={() => setShowQuery(false)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                ✕
              </button>
            </div>
            <pre className="bg-slate-950 rounded-xl p-4 overflow-x-auto text-sm text-green-400 border border-slate-700">
              {lastQuery.trim()}
            </pre>
            <p className="text-xs text-slate-500 mt-2">
              This is the actual GraphQL query/mutation sent to the server
            </p>
          </div>
        )}

        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 shadow-xl mb-6">
          <h2 className="text-xl font-bold text-pink-400 mb-4">Create New Item</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              className="px-4 py-3 bg-slate-800 rounded-xl border border-slate-700 focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 outline-none transition-all placeholder:text-slate-500 text-white"
            />
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description"
              className="px-4 py-3 bg-slate-800 rounded-xl border border-slate-700 focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 outline-none transition-all placeholder:text-slate-500 text-white"
            />
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Price"
              className="px-4 py-3 bg-slate-800 rounded-xl border border-slate-700 focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 outline-none transition-all placeholder:text-slate-500 text-white"
            />
            <button
              onClick={createItem}
              className="px-6 py-3 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 rounded-xl font-semibold transition-all shadow-lg shadow-pink-500/20 hover:shadow-pink-500/40 hover:scale-105 text-white"
            >
              Create
            </button>
          </div>
        </div>

        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 shadow-xl">
          <h2 className="text-xl font-bold text-indigo-400 mb-4">All Items ({items.length})</h2>

          {items.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              <div className="text-6xl mb-4">📊</div>
              <p>No items available. Create your first item!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 hover:border-slate-600 transition-all"
                >
                  {editId === item.id ? (
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                      <input
                        type="text"
                        value={editData.name}
                        onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                        className="px-4 py-2 bg-slate-900 rounded-lg border border-slate-600 focus:border-indigo-500 outline-none text-white"
                      />
                      <input
                        type="text"
                        value={editData.description}
                        onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                        className="px-4 py-2 bg-slate-900 rounded-lg border border-slate-600 focus:border-indigo-500 outline-none text-white"
                      />
                      <input
                        type="number"
                        value={editData.price}
                        onChange={(e) => setEditData({ ...editData, price: e.target.value })}
                        className="px-4 py-2 bg-slate-900 rounded-lg border border-slate-600 focus:border-indigo-500 outline-none text-white"
                      />
                      <button
                        onClick={() => updateItem(item.id)}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg font-semibold transition-all text-white"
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
                      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <p className="text-xs text-slate-500 mb-1">Name</p>
                          <p className="text-white font-medium">{item.name}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500 mb-1">Description</p>
                          <p className="text-white">{item.description}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500 mb-1">Price</p>
                          <p className="text-green-400 font-bold">${item.price}</p>
                        </div>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <button
                          onClick={() => startEdit(item)}
                          className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg font-semibold transition-all text-white text-sm"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteItem(item.id)}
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
