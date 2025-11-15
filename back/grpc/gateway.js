import grpc from '@grpc/grpc-js';
import protoLoader from '@grpc/proto-loader';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());
app.use(cors({ origin: 'http://localhost:3000' }));

const PROTO_PATH = path.join(__dirname, 'proto', 'greeter.proto');
const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true
});

const hello = grpc.loadPackageDefinition(packageDefinition).hello;

const server = new grpc.Server();

server.addService(hello.Greeter.service, {
    SayHello: (call, callback) => {
        const name = call.request.name;
        callback(null, { message: `Hello, ${name}!` });
    }
});

server.bindAsync('0.0.0.0:50051', grpc.ServerCredentials.createInsecure(), (err, port) => {
    if (err) {
        console.error('Failed to start gRPC server:', err);
        return;
    }
    console.log(`gRPC server running on port ${port}`);
});

const client = new hello.Greeter('localhost:50051', grpc.credentials.createInsecure());

app.post('/grpc/hello', (req, res) => {
    const { name } = req.body;
    
    client.SayHello({ name }, (error, response) => {
        if (error) {
            return res.status(500).json({ error: error.message });
        }
        res.json(response);
    });
});

app.get('/', (req, res) => {
    res.send('gRPC REST Gateway running on port 13000');
});

const PORT = 13000;
app.listen(PORT, () => {
    console.log(`REST Gateway running on port ${PORT}`);
});
