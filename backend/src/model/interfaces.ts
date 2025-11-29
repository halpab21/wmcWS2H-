import {WSClientMsgType, WSServerMsgType} from "./types.js";

export interface IWSClientMsg {
    type: WSClientMsgType;
    msg?: string;
}

export interface IWSServerMsg {
    type: WSServerMsgType;
    msg?: string;
}