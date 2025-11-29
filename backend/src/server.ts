import express from 'express';
import * as http from "node:http";
import {RawData, WebSocketServer, WebSocket} from "ws";
import {IWSClientMsg} from "./model/interfaces";
import {clearImmediate} from "node:timers";
import {wsBroadcast} from "./ws.server.service";

const app = express();

app.use(express.json());

const server = http.createServer(app);

const connectedClients: Map<string, WebSocket> = new Map();

const PORT = 3000;

const wss = new WebSocketServer({ server });

wss.on('connection', (ws:WebSocket, req) => {
    console.log('New client connected');

    ws.on('message', (data:RawData) => {
        const msg:IWSClientMsg = JSON.parse(data.toString());
        switch(msg.type) {
            case 'REGISTER': {
                const clientId = msg.msg;

                if(!clientId || clientId == ""){
                    ws.send(JSON.stringify({type: 'ERROR', msg: `${msg.type}: No client ID provided`}));
                    break;
                }
                if(connectedClients.has(clientId)){
                    ws.send(JSON.stringify({type: 'ERROR', msg: `${msg.type}: Client ID already registered`}));
                    break;
                }
                connectedClients.set(clientId, ws);
                ws.send(JSON.stringify({ type: 'REGISTERED', msg: `you are successfully registered` }));
                break;
            }
            case 'PING': {
                const clientId = msg.msg;
                if(!clientId || clientId == ""){
                    ws.send(JSON.stringify({type: 'ERROR', msg: `${msg.type}: No client ID provided`}));
                    break;
                }
                if(!connectedClients.has(clientId)){
                    ws.send(JSON.stringify({type: 'ERROR', msg: `${msg.type}: No client with specified ClientId`}));
                    break;
                }
                wsBroadcast(connectedClients,{type: 'PONG', msg: 'Pong!'});
                break;
            }
        }
    })
})

app.post('/api/toClient', (req, res) => {
    const clientId = req.body?.clientId;
    if(!clientId || clientId == ""){
        res.status(400).send('No client ID provided');
        return;
    }
    if(!connectedClients.has(clientId)){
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
    if(!clientId || clientId == ""){
        res.status(400).send('No client ID provided');
        return;
    }
    if(!connectedClients.has(clientId)){
        res.status(404).send('No connection with specified ClientId');
        return;
    }
    wsBroadcast(connectedClients,{type: 'PONG', msg: 'Pong!'});
    res.status(200).send('Ping message sent to all clients');
});

server.listen(PORT, () => {
    console.log(`Listening on port ${PORT}`);
})