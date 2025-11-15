import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import {gql, ApolloServer} from "apollo-server-express";

const app = express();
const port = 8000;

app.use(cors({ origin: 'http://localhost:3000' }));
// await mongoose.connect("mongodb://localhost:27017/API");


const ItemSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
});

const Item= mongoose.model('Item',ItemSchema);


const typeDefs=gql`
    type Item{
        id:ID!
        name:String
        description:String
        price:Float
    }

    input CreateItemInput {
        name: String
        description: String
        price: Float
    }

    input UpdateItemInput {
        name: String
        description: String
        price: Float
    }

    type Query{
        hello: String
        items: [Item]
        item(id: ID!): Item
    }

    type Mutation {
        createItem(input: CreateItemInput!): Item
        updateItem(id: ID!, input: UpdateItemInput!): Item
        deleteItem(id: ID!): String
    }
`;


const resolvers = {
  Query: {
    hello: () => "GraphQL Ready",
    items: async () => await Item.find(),
    item: async (_, { id }) => await Item.findById(id),
  },
  Mutation: {
    createItem: async (_, { input }) => {
      const newItem = new Item(input);
      return await newItem.save();
    },
    updateItem: async (_, { id, input }) => {
      return await Item.findByIdAndUpdate(id, input, { new: true });
    },
    deleteItem: async (_, { id }) => {
      await Item.findByIdAndDelete(id);
      return "Item deleted successfully";
    },
  },
  Item: {
    id: (parent) => parent._id.toString(),
  },
};
async function startServer() {
  await mongoose.connect("mongodb://localhost:27017/API"); 
  console.log("Connected to MongoDB");

  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  await server.start();
  server.applyMiddleware({
    app,
    path: "/graphql",
  });

  app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/graphql`);
  });
}

startServer();
