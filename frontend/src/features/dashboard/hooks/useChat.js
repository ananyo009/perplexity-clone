import { initializeSocket } from "../service/chat.socket";
import { SendMessage, getChats, getMessages } from "../service/chat.api";
import { useDispatch } from "react-redux"
import { setError, setChats, setLoading, setcurrentChatid, createNewchat, addnewMessage } from "../chat.slice";


export const useChat = () => {

    const dispatch = useDispatch();

    async function handleSendMessage({ message, chatId }) {
            dispatch(setLoading(true))
            const response = await SendMessage({ message, chatId })
            const { chat, Aimessage } = response;
            if (!chatId) {
                dispatch(createNewchat({
                    chatId: chat._id,
                    title: chat.title
                }))
            }
              dispatch(
                addnewMessage({
                  chatId: chat._id|| chatId,
                  content: message,
                  role: "user",
                }),
              );
            dispatch(addnewMessage(
                {
                    chatId: chat._id ||chatId,
                    content: Aimessage.content,
                    role: Aimessage.role
                }
            ))
            dispatch(setcurrentChatid(chat._id))
    }

    return { initializeSocket, handleSendMessage }
}