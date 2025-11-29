import {WebSocket} from "ws";
import {IWSServerMsg} from "./model/interfaces";

export const wsBroadcast = (connectedClients:Map<string, WebSocket>, data:IWSServerMsg) => {
    connectedClients.forEach((client:WebSocket) => {
        client.send(JSON.stringify(data));
    });
}