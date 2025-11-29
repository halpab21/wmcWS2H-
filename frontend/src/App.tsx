import { useState } from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Typography from "@mui/material/Typography";
import { connectWs, registerWs, pingWs } from "./ws.client.service";

function App() {
    const [clientId, setClientId] = useState("");

    return (
        <div
            style={{
                display: "flex",
                width: "100vw",
                height: "100vh",
                justifyContent: "center",
                alignItems: "center",
                gap: "2vw",
            }}
        >

            <Card
                sx={{
                    width: "17vw",
                    height: "35vh",
                    p: 3,
                    bgcolor: "#181818",
                    color: "white",
                    borderRadius: 2,
                }}
            >
                <CardHeader
                    title="Console"
                    sx={{ color: "white", textAlign: "center" }}
                />

                <CardContent
                    id="consoleContainer"
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 2,
                        overflowY: "auto",
                        height: "75%",
                    }}
                >
                    <Typography
                        id="consoleTypo"
                        variant="body2"
                        color="white"
                        sx={{ whiteSpace: "pre-wrap", fontFamily: '"JetBrains Mono", monospace'  }}
                    />
                    <div id="consoleEnd"></div>
                </CardContent>
            </Card>

            <Card
                sx={{
                    width: "17vw",
                    height: "35vh",
                    p: 3,
                    bgcolor: "#181818",
                    color: "white",
                    borderRadius: 2,
                }}
            >
                <CardHeader
                    title="Websocket Controller"
                    sx={{ color: "white", textAlign: "center" }}
                />

                <CardContent
                    sx={{ display: "flex", flexDirection: "column", gap: 2 }}
                >
                    <Button variant="contained" color="primary" onClick={connectWs}>
                        Connect
                    </Button>

                    <TextField
                        label="Client ID"
                        value={clientId}
                        onChange={(e) => setClientId(e.target.value)}
                        fullWidth
                        variant="outlined"
                        color="primary"
                        slotProps={{
                            input: { sx: { color: "white" } },
                            inputLabel: { sx: { color: "white" } },
                        }}
                    />

                    <Button
                        variant="contained"
                        color="primary"
                        onClick={() => registerWs(clientId)}
                    >
                        Register
                    </Button>

                    <Button
                        variant="contained"
                        color="primary"
                        onClick={() => pingWs(clientId)}
                    >
                        Ping
                    </Button>
                </CardContent>
            </Card>

            <Card
                sx={{
                    width: "17vw",
                    height: "35vh",
                    p: 3,
                    bgcolor: "#181818",
                    color: "white",
                    borderRadius: 2,
                }}
            >
                <CardHeader
                    title="Error"
                    sx={{ color: "white", textAlign: "center" }}
                />

                <CardContent
                    id="errorContainer"
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 2,
                        overflowY: "auto",
                        height: "75%",
                    }}
                >
                    <Typography
                        id="errorTypo"
                        variant="body2"
                        color="white"
                        sx={{ whiteSpace: "pre-wrap", fontFamily: '"JetBrains Mono", monospace'  }}
                    />
                    <div id="errorEnd"></div>
                </CardContent>
            </Card>

        </div>
    );
}

export default App;
