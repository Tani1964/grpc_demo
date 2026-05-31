const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const PROTO_PATH = `${__dirname}/../proto/user.proto`;

const packageDef = protoLoader.loadSync(PROTO_PATH)
const grpcObject = grpc.loadPackageDefinition(packageDef)
const userPackage = grpcObject.user;

const client = new userPackage.UserService('localhost:50051', grpc.credentials.createInsecure());

module.exports = client;