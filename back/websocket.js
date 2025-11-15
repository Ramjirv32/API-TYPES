import express from "express";
import axios, { HttpStatusCode } from "axios";
import mongoose from "mongoose";
import { Server } from "socket.io";
import http from "http";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
const app = express();
const server = http.createServer(app);
const port = 6001;

app.use(express.json());
app.use(cors({ origin: 'http://localhost:3000' }));

await mongoose.connect("mongodb://localhost:27017/API");
console.log("MongoDB connected");

const webhookSchema = new mongoose.Schema({
    event: String,
    receivedAt: { type: Date, default: Date.now },
});

const Webhook = mongoose.model("Webhook", webhookSchema);

const sockectserver = new Server(server, {
    cors: { 
        origin: 'http://localhost:3000',
        methods: ["GET", "POST"]
    }
});

sockectserver.on("connection", (socket) => {
    console.log("Client connected:", socket.id);

    socket.on("disconnect", () => {
        console.log("Client disconnected:", socket.id);
    });
});

app.post("/web", async (req, res) => {
    console.log("Webhook received:", req.body);
    const newdata = new Webhook({
        event: req.body.event,
    });
    await newdata.save();

    sockectserver.emit("new_webhook", newdata);
    console.log("Webhook saved and broadcasted");

    res.status(200).json({ message: "webhook received", data: newdata });
});

app.get("/getall", async (req, res) => {
    console.log("Fetching all webhooks");
    const webhooks = await Webhook.find().sort({ receivedAt: -1 });
    res.status(200).json({ data: webhooks });
});

server.listen(port, () => {
    console.log(`WebSocket Server running on port ${port}`);
}); 