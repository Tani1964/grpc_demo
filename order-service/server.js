const userClient = require('./userClient');

const orders = [
    { id: 1, userId: 1, item: 'Laptop', quantity: 1 },
    { id: 2, userId: 2, item: 'Phone', quantity: 2 }
];


function CreateOrder(call, callback) {
    const {userId, item, quantity} = call.request;

    userClient.GetUser({ id: userId }, (err, user) => {
        if (err) {
            callback(new Error('User not found'));
            return;
        }

        const id = Date.now().toString();
        const order = { id, userId, item, quantity };
        orders.push(order);
        callback(null, order);
    });
}


function GetOrder(call, callback) {
    const order = orders.find(o => o.id === call.request.id);
    if (order) {
        callback(null, order);
    } else {
        callback(new Error('Order not found'));
    }
}

const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const PROTO_PATH = `${__dirname}/../proto/order.proto`;

const packageDef = protoLoader.loadSync(PROTO_PATH)
const grpcObject = grpc.loadPackageDefinition(packageDef)


const server = new grpc.Server();

server.addService(grpcObject.order.OrderService.service, {
    CreateOrder,
    GetOrder
})

server.bindAsync('0.0.0.0:50052', grpc.ServerCredentials.createInsecure(), (err, port) => {
    if (err) {
        console.error('Failed to bind server:', err);
        return;
    }
    console.log(`Server running on port ${port}`);
    server.start();
});