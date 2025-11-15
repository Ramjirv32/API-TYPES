import express from "express";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import amqp from "amqplib";
import authenticated from "../auth-service/server.js";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors({ origin: 'http://localhost:3000' }));

const port = 11000;

const orderSchema = new mongoose.Schema({
    productId: String,
    price: String,
    userId: String,
    status: String,
});

const Order = mongoose.model("Order", orderSchema);

mongoose.connect("mongodb://localhost:27017/API").then(() => {
    console.log("Connected to MongoDB");
}).catch((err) => {
    console.error("Error connecting to MongoDB", err);
});

async function connectRabbitMQ() {
    try {
        const connection = await amqp.connect("amqp://localhost:5672");
        const channel = await connection.createChannel();
        await channel.assertQueue("ORDER");
        console.log("Connected to RabbitMQ");

        channel.consume("ORDER", async (data) => {
            const { productId, price, userId } = JSON.parse(data.content);
            const newOrder = new Order({
                productId,
                price,
                userId,
                status: "ORDERED",
            });
            await newOrder.save();
            console.log("Order created", newOrder);
            channel.ack(data);
        });
    } catch (error) {
        console.error("Error connecting to RabbitMQ", error);
    }
}
connectRabbitMQ();

app.get("/", (req, res) => {
    res.send("Order service is running");
});

app.listen(port, () => {
    console.log(`Order service running on port ${port}`);
});