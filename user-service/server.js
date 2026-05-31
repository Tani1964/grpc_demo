const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const PROTO_PATH = `${__dirname}/../proto/user.proto`;

const packageDef = protoLoader.loadSync(PROTO_PATH)
const grpcObject = grpc.loadPackageDefinition(packageDef)
const userPackage = grpcObject.user

const users = [
    { id: 1, name: 'Alice', email: 'alice@example.com' },
    { id: 2, name: 'Bob', email: 'bob@example.com' }
];

function GetUser(call, callback) {
    const user = users[call.request.id];
    if (user) {
        callback(null, user);
    } else {
        callback(new Error('User not found'));
    }}

function CreateUser(call, callback) {
    const id = Date.now().toString();
    const user = { id, name: call.request.name, email: call.request.email };
    users.push(user);
    callback(null, user);
}


const server = new grpc.Server();

server.addService(userPackage.UserService.service, { GetUser, CreateUser });

server.bindAsync('0.0.0.0:50051', grpc.ServerCredentials.createInsecure(), (err, port) => {
    if (err) {
        console.error('Failed to bind server:', err);
        return;
    }
    console.log(`Server running on port ${port}`);
    server.start();
});