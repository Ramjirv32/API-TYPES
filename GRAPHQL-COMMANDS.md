# GraphQL Commands & Testing

## 🚀 Quick Start

1. **Start the backend**:
   ```bash
   cd back
   bun start
   ```

2. **Visit GraphQL Playground**: `http://localhost:8000/graphql`

---

## 📝 GraphQL Queries & Mutations

### **1. Fetch All Items (Query)**
```graphql
query {
  items {
    id
    name
    description
    price
  }
}
```

### **2. Fetch Single Item (Query)**
```graphql
query {
  item(id: "YOUR_ITEM_ID") {
    id
    name
    description
    price
  }
}
```

### **3. Create Item (Mutation)**
```graphql
mutation {
  createItem(input: {
    name: "Laptop"
    description: "High-performance laptop"
    price: 1200.00
  }) {
    id
    name
    description
    price
  }
}
```

### **4. Update Item (Mutation)**
```graphql
mutation {
  updateItem(id: "YOUR_ITEM_ID", input: {
    name: "Gaming Laptop"
    description: "RGB gaming laptop"
    price: 1500.00
  }) {
    id
    name
    description
    price
  }
}
```

### **5. Delete Item (Mutation)**
```graphql
mutation {
  deleteItem(id: "YOUR_ITEM_ID")
}
```

---

## 🧪 Testing with cURL

### **Query All Items**
```bash
curl -X POST http://localhost:8000/graphql \
  -H "Content-Type: application/json" \
  -d '{"query":"{ items { id name description price } }"}'
```

### **Create Item**
```bash
curl -X POST http://localhost:8000/graphql \
  -H "Content-Type: application/json" \
  -d '{"query":"mutation { createItem(input: { name: \"Phone\", description: \"Smartphone\", price: 800 }) { id name description price } }"}'
```

### **Delete Item**
```bash
curl -X POST http://localhost:8000/graphql \
  -H "Content-Type: application/json" \
  -d '{"query":"mutation { deleteItem(id: \"YOUR_ITEM_ID\") }"}'
```

---

## 🔍 MongoDB Commands

### **View All Items in Database**
```bash
mongosh

use API
db.items.find()
```

### **Count Items**
```bash
db.items.countDocuments()
```

### **Clear All Items**
```bash
db.items.deleteMany({})
```

### **Insert Sample Data**
```bash
db.items.insertMany([
  { name: "Keyboard", description: "Mechanical keyboard", price: 120 },
  { name: "Mouse", description: "Wireless mouse", price: 50 },
  { name: "Monitor", description: "4K monitor", price: 400 }
])
```

---

## 💡 Frontend Features

The GraphQL frontend (`http://localhost:3000`) now shows:

✅ **Real GraphQL queries/mutations** - Not REST API calls  
✅ **Last operation display** - See the actual GraphQL sent  
✅ **CRUD operations** - Create, Read, Update, Delete  
✅ **MongoDB storage** - Data persists in database  
✅ **Theory section** - Learn how GraphQL works  

---

## 🆚 GraphQL vs REST Comparison

| Feature | GraphQL | REST |
|---------|---------|------|
| Endpoint | Single `/graphql` | Multiple `/items`, `/items/:id` |
| Data Fetching | Request exactly what you need | Fixed response structure |
| Over-fetching | ❌ No | ✅ Yes |
| Multiple Resources | Single request | Multiple requests |
| Type Safety | ✅ Built-in schema | Manual validation |

---

## 🎯 Key Concepts

1. **Query** - Read data (like GET in REST)
2. **Mutation** - Modify data (like POST/PUT/DELETE in REST)
3. **Schema** - Type definitions for your API
4. **Resolver** - Functions that fetch the data
5. **Single Endpoint** - All operations go to `/graphql`

---

## 🛠️ How It Works

```
Frontend (React)
    ↓ POST /graphql with query/mutation
Apollo Server (Express)
    ↓ Resolves query using schema
MongoDB (Database)
    ↓ Returns data
Apollo Server
    ↓ JSON response matching query structure
Frontend (React)
```

The frontend now displays the actual GraphQL query/mutation when you perform operations, making it clear it's **real GraphQL**, not REST!
