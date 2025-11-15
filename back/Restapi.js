import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

const app = express();
app.use(express.json());
app.use(cors({ origin: 'http://localhost:3000' }));

const port = 12000;

const restSchema = new mongoose.Schema({
    data: String,
});

const RestData = mongoose.model("RestData", restSchema);

mongoose.connect("mongodb://localhost:27017/API").then(() => {
    console.log("Connected to MongoDB");
}).catch((err) => {
    console.error("Error connecting to MongoDB", err);
});

app.post("/rest/data", async (req, res) => {
    const { data } = req.body;
    const newData = new RestData({ data });
    await newData.save();
    res.status(201).json({ message: "Data saved successfully", data: newData });
});

app.get("/rest/data", async (req, res) => {
    const allData = await RestData.find();
    res.json(allData);
});

app.get("/rest/data/:id", async (req, res) => {
    const item = await RestData.findById(req.params.id);
    if (!item) {
        return res.status(404).json({ message: "Data not found" });
    }
    res.json(item);
});

app.put("/rest/data/:id", async (req, res) => {
    const { data } = req.body;
    const updated = await RestData.findByIdAndUpdate(
        req.params.id,
        { data },
        { new: true }
    );
    if (!updated) {
        return res.status(404).json({ message: "Data not found" });
    }
    res.json({ message: "Data updated successfully", data: updated });
});

app.delete("/rest/data/:id", async (req, res) => {
    const deleted = await RestData.findByIdAndDelete(req.params.id);
    if (!deleted) {
        return res.status(404).json({ message: "Data not found" });
    }
    res.json({ message: "Data deleted successfully" });
});

app.get("/", (req, res) => {
    res.send("REST API service is running");
});

app.listen(port, () => {
    console.log(`REST API service running on port ${port}`);
});