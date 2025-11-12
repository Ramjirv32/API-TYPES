import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import {gql, ApolloServer} from "apollo-server-express";
// import Item from "./models/Item.js";
const app= express();


const port = 4000;
// app.use(express.json());
app.use(cors());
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

  type Mutation {
    createItem(input: CreateItemInput!): Item
  }

    type Query{
        hello: String
    }


`;


const resolvers = {
  Query: {
    hello: () => "GraphQL Insert Ready",
  },
  Mutation: {
    createItem: async (_, { input }) => {
      const newItem = new Item(input);
      return await newItem.save();
    },
  },
  Item: {
    id: (parent) => parent._id.toString(),
  },
};
async function startServer() {
  await mongoose.connect("mongodb://localhost:27017/API"); // ✅ Move here

  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  await server.start();
  server.applyMiddleware({
    app,
    path: "/graphql",
    bodyParserConfig: false,
  });

  app.listen(port, () => {
    console.log(`🚀 Server running at http://localhost:${port}/graphql`);
  });
}

startServer();
