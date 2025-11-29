"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const http = __importStar(require("node:http"));
const ws_1 = require("ws");
const ws_server_service_1 = require("./ws.server.service");
const app = (0, express_1.default)();
app.use(express_1.default.json());
const server = http.createServer(app);
const connectedClients = new Map();
const PORT = 3000;
const wss = new ws_1.WebSocketServer({ server });
wss.on('connection', (ws, req) => {
    console.log('New client connected');
    ws.on('message', (data) => {
        const msg = JSON.parse(data.toString());
        switch (msg.type) {
            case 'REGISTER': {
                const clientId = msg.msg;
                if (!clientId || clientId == "") {
                    ws.send(JSON.stringify({ type: 'ERROR', msg: `${msg.type}: No client ID provided` }));
                    break;
                }
                if (connectedClients.has(clientId)) {
                    ws.send(JSON.stringify({ type: 'ERROR', msg: `${msg.type}: Client ID already registered` }));
                    break;
                }
                connectedClients.set(clientId, ws);
                ws.send(JSON.stringify({ type: 'REGISTERED', msg: `you are successfully registered` }));
                break;
            }
            case 'PING': {
                const clientId = msg.msg;
                if (!clientId || clientId == "") {
                    ws.send(JSON.stringify({ type: 'ERROR', msg: `${msg.type}: No client ID provided` }));
                    break;
                }
                if (!connectedClients.has(clientId)) {
                    ws.send(JSON.stringify({ type: 'ERROR', msg: `${msg.type}: No client with specified ClientId` }));
                    break;
                }
                (0, ws_server_service_1.wsBroadcast)(connectedClients, { type: 'PONG', msg: 'Pong!' });
                break;
            }
        }
    });
});
app.post('/api/toClient', (req, res) => {
    const clientId = req.body?.clientId;
    if (!clientId || clientId == "") {
        res.status(400).send('No client ID provided');
        return;
    }
    if (!connectedClients.has(clientId)) {
        res.status(404).send('No connection with specified ClientId');
        return;
    }
    connectedClients.get(clientId)?.send(JSON.stringify({
        type: 'VERIFICATION',
        msg: 'you are successfully verified with REST API'
    }));
    res.status(200).send('Success! this is a valid clientId');
});
app.post('/api/ping', (req, res) => {
    const clientId = req.body?.clientId;
    if (!clientId || clientId == "") {
        res.status(400).send('No client ID provided');
        return;
    }
    if (!connectedClients.has(clientId)) {
        res.status(404).send('No connection with specified ClientId');
        return;
    }
    (0, ws_server_service_1.wsBroadcast)(connectedClients, { type: 'PONG', msg: 'Pong!' });
    res.status(200).send('Ping message sent to all clients');
});
server.listen(PORT, () => {
    console.log(`Listening on port ${PORT}`);
});
