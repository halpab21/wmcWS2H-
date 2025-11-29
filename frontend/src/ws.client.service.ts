import type { IWSClientMsg } from "./model/interfaces.js";

let ws: WebSocket | null = null;
let messageQueue: any[] = [];

export const connectWs = () => {
    if(ws != null){
        appendError("CLIENT: WS already connected");
        return;
    }
    ws = new WebSocket("ws://localhost:3000/ws");

    ws.onopen = () => {
        for (const msg of messageQueue) {
            ws!.send(msg);
        }
        messageQueue = [];
    };

    ws.onmessage = (e) => {
        const serverMsg = JSON.parse(e.data.toString());

        switch (serverMsg.type) {
            case "REGISTERED": {
                appendConsole(serverMsg.msg);
                break;
            }
            case "VERIFICATION": {
                appendConsole(serverMsg.msg);
                break;
            }
            case "PONG": {
                appendConsole(serverMsg.msg);
                break;
            }
            case "ERROR": {
                appendError(serverMsg.msg);
                break;
            }
        }
    };
};

export const registerWs = (clientId: string) => {
    if (!ws) {
        appendError("CLIENT: No WS connection established yet");
        return;
    }
    const registerMsg: IWSClientMsg = {
        type: "REGISTER",
        msg: clientId,
    };
    safeSend(registerMsg);
};

export const pingWs = (clientId: string) => {
    if (!ws) {
        appendError("CLIENT: No WS connection established yet");
        return;
    }
    safeSend({ type: "PING", msg: clientId });
};

export const safeSend = (data: any) => {
    const json = JSON.stringify(data);
    if (ws?.readyState === WebSocket.OPEN) {
        ws.send(json);
    } else {
        messageQueue.push(json);
    }
};

export const appendError = (msg:string) =>{
    const errorTypo = document.getElementById("errorTypo");
    const errorEnd = document.getElementById("errorEnd");

    if (errorTypo) errorTypo.innerText += msg + "\n\n";
    if (errorEnd) errorEnd.scrollIntoView({ behavior: "smooth" });
}
export const appendConsole = (msg:string) =>{
    const consoleTypo = document.getElementById("consoleTypo");
    const consoleEnd = document.getElementById("consoleEnd");

    if (consoleTypo) consoleTypo.innerText += msg + "\n\n";
    if (consoleEnd) consoleEnd.scrollIntoView({ behavior: "smooth" });
}
