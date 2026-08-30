import { createSlice } from "@reduxjs/toolkit";

const chatSlice = createSlice({
    name: "chat",
    initialState: {
        chats: {},
        isLoading: false,
        currentChatid: null,
        error : null
    },
    reducers: {
        createNewchat: (state, action) => {
            const { title, chatId } = action.payload
            state.chats[chatId] = {
                id: chatId,
                title,
                messages: [],
            }
        },
        addnewMessage: (state, action) =>{
    const { chatId, content, role } = action.payload
            state.chats[chatId].messages.push({content,role})
        },
        addMessages: (state, action)=>{
            const { chatId, messages } = action.payload
            state.chats[chatId].messages.push(...messages);
        },
        setChats: (state, action) => {
            state.chats = action.payload
        },
        setLoading: (state, action) => {
            state.isLoading = action.payload
        },
        setcurrentChatid: (state, action) => {
            state.currentChatid = action.payload
        },
        setError: (state, action) => {
            state.error = action.payload
        }

    }
})

export const { setChats, setLoading, setError, setcurrentChatid, createNewchat, addnewMessage , addMessages } = chatSlice.actions
export default chatSlice.reducer