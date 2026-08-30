import express from "express";
import { deleteChats, getChats, getMessages, sendMessage } from "../controller/chat.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const chatRouter = express.Router();



chatRouter.post("/message", authMiddleware, sendMessage)
chatRouter.get("/getchats", authMiddleware, getChats)
chatRouter.get("/:chatId/getmessages", getMessages)
chatRouter.delete("/:chatId/deleteChat",authMiddleware,deleteChats)



export default chatRouter;