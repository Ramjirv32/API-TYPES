import grpc from '@grpc/grpc-js';
import protoLoader from '@grpc/proto-loader';

const packdef = protoLoader.loadSync('hello.proto');
const helloProto = grpc.loadPackageDefinition(packdef).hello;


const server = new grpc.Server();

server.addService(helloProto.service,{

    sayHello: (call, callback) => {
        const name = call.request.name;
        callback(null, { message: `Hello, ${name}!` });
    }
})

server.bindAsync('0.0.0.0:50051', grpc.ServerCredentials.createInsecure(), () => {
    server.start();
    console.log('gRPC server running at http://0.0.0.0:50051');
});