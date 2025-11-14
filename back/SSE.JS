import express from 'express';
import mongoose from 'mongoose';

const app = express();


app.use(express.json());

await mongoose.connect('mongodb://localhost:27017/API');

const scoreSchema = new mongoose.Schema({
    ABD: Number,
    Kohli: Number,
    partnership: Number,
    lastUpdated: { type: Date, default: Date.now },
});

const Score = mongoose.model('Score', scoreSchema);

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
        console.log('New score saved:', newScore);
    }, 5000); 
}

livecricketscorestimualtor();

let clients = [];

app.get('/scores', async(req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('Access-Control-Allow-Origin', '*');

    clients.push(res);
    console.log("Client connected:", clients.length);

    const latestScore = await Score.findOne().sort({ lastUpdated: -1 });
    if (latestScore) {
        res.write(`data: ${JSON.stringify({ fullDocument: latestScore })}\n\n`);
    }

    req.on("close", () => {
        clients = clients.filter(c => c !== res);
        console.log("Client disconnected:", clients.length);
    });
});

const change = Score.collection.watch();

change.on("change", (v) => {
  console.log(" DB Change detected:", v);

  clients.forEach(c => {
    c.write(`data: ${JSON.stringify(v)}\n\n`);
  });
});

app.listen(9000,(req,res) =>{
    console.log("Server is running on port 9000");
} )
