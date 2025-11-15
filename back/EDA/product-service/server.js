import express from "express";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import amqp from "amqplib";
import authenticated from "../auth-service/server.js";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors({ origin: 'http://localhost:3000' }));

const port = 10000;

const productSchema = new mongoose.Schema({
    name: String,
    description: String,
    price: Number,
});

const Product = mongoose.model("Product", productSchema);

let channel;

mongoose.connect("mongodb://localhost:27017/API").then(() => {
    console.log("Connected to MongoDB");
}).catch((err) => {
    console.error("Error connecting to MongoDB", err);
});

async function connectRabbitMQ() {
    try {
        const connection = await amqp.connect("amqp://localhost:5672");
        channel = await connection.createChannel();
        await channel.assertQueue("ORDER");
        console.log("Connected to RabbitMQ");
    } catch (error) {
        console.error("Error connecting to RabbitMQ", error);
    }
}
connectRabbitMQ();

app.post("/create/product", authenticated, async (req, res) => {
    const { name, description, price } = req.body;
    const newProduct = new Product({ name, description, price });
    await newProduct.save();
    res.status(201).json({ message: "Product created successfully", product: newProduct });
});

app.post("/product/order", authenticated, async (req, res) => {
    const { productId } = req.body;
    const product = await Product.findById(productId);
    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }
    channel.sendToQueue("ORDER", Buffer.from(JSON.stringify({
        productId: product._id,
        price: product.price,
        userId: req.userId,
    })));
    res.status(200).json({ message: "Order placed successfully" });
});

app.get("/", (req, res) => {
    res.send("Product service is running");
});

app.listen(port, () => {
    console.log(`Product service running on port ${port}`);
});