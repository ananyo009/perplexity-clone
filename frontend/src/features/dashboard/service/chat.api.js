import axios from "axios"

const api = axios.create({
    baseURL: "http://localhost:3000/ai/chat",
    withCredentials:true
});

export const SendMessage = async ({message,chatId}) => {
    const response = await api.post("/message", {
        message,
        chatId
    })
    console.log(response.data)

    return response.data
}

export const getChats = async () => {
    const response = await api.get("/getchats");
    return response.data
}

export const getMessages = async (chatId) => {
    const response = await api.get(`/${chatId}/getmessages`);
    return response.data;
}