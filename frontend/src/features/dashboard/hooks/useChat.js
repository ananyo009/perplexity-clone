import { initializeSocket } from "../service/chat.socket";
import { SendMessage, getChats, getMessages } from "../service/chat.api";
import { useDispatch } from "react-redux"
import { setError, setChats, setLoading, setcurrentChatid, createNewchat, addnewMessage, addMessages } from "../chat.slice";


export const useChat = () => {

    const dispatch = useDispatch();

    async function handleSendMessage({ message, chatId }) {
      dispatch(setLoading(true));
      try {
        const response = await SendMessage({ message, chatId });
        const { chat, Aimessage } = response;

        const resolvedChatId = chat?._id || chatId;

        if (!chatId && chat) {
          dispatch(createNewchat({ chatId: chat._id, title: chat.title }));
        }

        dispatch(
          addnewMessage({
            chatId: resolvedChatId,
            content: message,
            role: "user",
          }),
        );
        dispatch(
          addnewMessage({
            chatId: resolvedChatId,
            content: Aimessage.content,
            role: Aimessage.role,
          }),
        );
        dispatch(setcurrentChatid(resolvedChatId));
      } catch (err) {
        console.error("handleSendMessage failed:", err);
        // dispatch some error state here so the UI doesn't just hang
      } finally {
        dispatch(setLoading(false));
      }
    }

    async function handlegetChats() {
        dispatch(setLoading(true))
        const response = await getChats();
        const { chats } = response;
          dispatch(
            setChats(
              chats.reduce((acc, chat) => {
                acc[chat._id] = {
                  id: chat._id,
                  title: chat.title,
                  messages: [],
                  lastUpdated: chat.updatedAt,
                };
                return acc;
              }, {}),
            ),
          );
          dispatch(setLoading(false));

    }
    
    async function handlegetMessages(chatId,chats) {
      dispatch(setLoading(true))
      if (chats[chatId]?.messages.length === 0) {
        const response = await getMessages(chatId);
        const { messages } = response;
        const formatedmsg = messages.map((msg) => (
          {
            message: msg.content,
            role: msg.role
          }
        ))
        dispatch(addMessages({
          chatId: chatId,
          messages: formatedmsg
        }))
      }
        dispatch(setcurrentChatid(chatId))
        dispatch(setLoading(false))
    }

    return { initializeSocket, handleSendMessage , handlegetChats, handlegetMessages }
}