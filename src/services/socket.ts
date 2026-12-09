import { io, Socket } from "socket.io-client";

export const APP_URL = "http://localhost:3000";

export const socket: Socket = io(APP_URL,{ 
    autoConnect: true,
})