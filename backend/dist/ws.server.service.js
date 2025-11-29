"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.wsBroadcast = void 0;
const wsBroadcast = (connectedClients, data) => {
    connectedClients.forEach((client) => {
        client.send(JSON.stringify(data));
    });
};
exports.wsBroadcast = wsBroadcast;
