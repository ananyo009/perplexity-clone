import { io } from "socket.io-client";

const socket = io("http://localhost:3000", {
    withCredentials: true,
})

const intializeSocket = () => {
    socket.on("connect", () => {
        console.log("connected to socket.io server")
    })
}

export default intializeSocket;