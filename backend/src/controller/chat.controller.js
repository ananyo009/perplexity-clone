import chatModel from "../model/chat.model.js";
import messageModel from "../model/message.model.js";
import { generateMessage, generateTitle } from "../services/ai.services.js";

 
export async function sendMessage(req,res) {
    const { message, chatId } = req.body;


    const userId = req.user.id;

    let chat = null , title = null

    if (!chatId) {
        title = await generateTitle(message);
         chat = await chatModel.create({
            user: userId,
            title: title
        })
    }

    const humanMessage = await messageModel.create({
        chat:chatId || chat._id,
        content: message,
        role: "user"
    })

    const messages = await messageModel.find({ chat: chatId || chat._id });

    const content = await generateMessage(messages);
    


    const Aimessage = await messageModel.create({
        chat: chatId || chat._id,
        content: content,
        role: "ai"
    })

    console.log(messages);

    return res.status(201).json({
        title,
        chat,
        Aimessage
    })

}

export async function getChats(req, res) {
    const userId = req.user.id;

    const chats = await chatModel.find({ user: userId });

    if (!chats) {
        return res.status(404).json({
            message:"no chats found"
        })
    }

    return res.status(200).json({
        message: "chats found",
        chats
    })
}

export async function getMessages(req, res){
    const { chatId } = req.params;

    const messages = await messageModel.find({ chat: chatId });

    if (!messages) {
        return res.status(404).json({
            message:"no messages found"
        })
    }

    return res.status(200).json({
        message: "messages found",
        messages
    })

}

export async function deleteChats(req, res) {
    const { chatId } = req.params;

    const chat = await chatModel.findOneAndDelete({
        _id:chatId,
        user:req.user.id
    })

    await messageModel.deleteMany({
        chat:chatId
    })

     if (!chat) {
       return res.status(404).json({
         message: "Chat not found",
       });
     }

     res.status(200).json({
       message: "Chat deleted successfully",
     });
}