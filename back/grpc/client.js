import grpcClient from 'grpc-client';
import protoloaderlclient from '@grpc/proto-loader';

const packdefclient = protoloaderlclient.loadSync('hello.proto');
const helloProtoclient = grpcClient.loadPackageDefinition(packdefclient).hello;

const client = new helloProtoclient('localhost:50051', grpcClient.credentials.createInsecure());

client.sayHello({ name: 'Ramji' }, (err, response) => {
    if (err) {
        console.error('Error calling gRPC service:', err);
    } else {
        console.log('gRPC Response:', response.message);
    }
});