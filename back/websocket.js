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
app.use(express.json());
app.use(cors({ origin: '*' }));

await mongoose.connect("mongodb://localhost:27017/API");

const webhookSchema = new mongoose.Schema({
    event:String,
    receivedAt: { type: Date, default: Date.now },

})

const Webhook = mongoose.model("Webhook", webhookSchema);
const sockectserver = new Server(server, {
    cors: { origin: '*' }
})

sockectserver.on("connection",(socket)=>{
    console.log("new client connected:", socket.id);

    socket.on("disconnect",()=>{
        console.log("client disconnected:", socket.id);
    });
});


app.post("/web",async(req,res)=>{
    const  newdata= new Webhook({
        event:req.body.event,
    });
    await newdata.save();

    sockectserver.emit("new_webhook",newdata);

    res.status(200).json({message:"webhook received",data:newdata});
});


app.get("/getall",async(req,res)=>{
    const webhooks= await Webhook.find().sort({receivedAt:-1});
    res.status(200).json({data:webhooks});
});


const PORT =11000;
server.listen(PORT, () => {
  console.log(`webhook server running on port ${PORT}`);
}); 