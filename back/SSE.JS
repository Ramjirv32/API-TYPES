import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

const app = express();
const port = 5000;

app.use(express.json());
app.use(cors({ origin: 'http://localhost:3000' }));

await mongoose.connect('mongodb://localhost:27017/API');
console.log("MongoDB connected");

const scoreSchema = new mongoose.Schema({
    ABD: Number,
    Kohli: Number,
    partnership: Number,
    lastUpdated: { type: Date, default: Date.now },
});

const Score = mongoose.model('Score', scoreSchema);

let clients = [];
let latestScore = null;

function livecricketscorestimualtor(){
    setInterval(async()=>{
       
        const abdScore = Math.floor(Math.random() * 100);
        const kohliScore = Math.floor(Math.random() * 100);
        const partnership = abdScore + kohliScore;

        const newScore = new Score({
            ABD: abdScore,
            Kohli: kohliScore,
            partnership: partnership,
        });

        await newScore.save();
        latestScore = newScore;
        console.log(`New score - ABD: ${abdScore}, Kohli: ${kohliScore}, Partnership: ${partnership}`);
        
        clients.forEach(client => {
            client.write(`data: ${JSON.stringify({ fullDocument: newScore })}\n\n`);
        });
    }, 5000); 
}

livecricketscorestimualtor();

app.get('/scores', async(req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('Access-Control-Allow-Origin', '*');

    clients.push(res);
    console.log("Client connected, total:", clients.length);

    if (latestScore) {
        res.write(`data: ${JSON.stringify({ fullDocument: latestScore })}\n\n`);
    }

    req.on("close", () => {
        clients = clients.filter(c => c !== res);
        console.log("Client disconnected, total:", clients.length);
    });
});

app.listen(port, () => {
    console.log(`SSE Server running on port ${port}`);
});
