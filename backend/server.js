import app from './src/app.js';
import dotenv from 'dotenv';
import connectDB from './src/config/database.js';
import http from "http"
import { socketInit } from './src/socket/server.socket.js';
dotenv.config();


connectDB();



const httpServer = http.createServer(app);
socketInit(httpServer)



httpServer.listen(3000, () => {
    console.log("server is running on port 3000")
})