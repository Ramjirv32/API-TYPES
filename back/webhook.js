import express from "express";
import mongoose, { mongo } from "mongoose";

const app = express();


app.use(express.json());


await mongoose.connect("mongodb://localhost:27017/WebhookDemo");
const webhookLogSchema = new mongoose.Schema({
    payload: mongoose.Schema.Types.Mixed,
    receivedAt: { type: Date, default: Date.now },
});

const Webhook = mongoose.model("WebhookLog", webhookLogSchema);
app.post("/webhokkrecivedpath",async (req,res)=>{
    const n = new Webhook({
        payload:req.body,
    });
   await  n.save();
    console.log("Webhook received:", req.body);
    res.status(200).json({message:"Webhook received successfully"});
});
app.get("/sending-payload-to-webhook", async (req, res) => {
  try {
    const webhookUrl = "http://localhost:9000/webhokkrecivedpath";
    const data = {
      paymentId: "12345",
      status: "completed",
      amount: 100.0,
    };

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const d = await response.json();

    const total = await mongoose.connection.db
      .collection("webhooklogs")
      .countDocuments();

    console.log("Response from webhook:", d);
    console.log("Total webhook logs in DB:", total);

    res.status(200).json({
      message: `Payload sent. Payload count is ${total}`,
      response: d,
    });
  } catch (error) {
    console.error("Error", error);
    res.status(500).json({ message: "Err", error: error.message });
  }
});


app.listen(9000,(req,res)=>{
    console.log("Webhook server is running on port 9000");
})