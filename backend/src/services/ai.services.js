import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash-lite",
  apiKey: process.env.GOOGLE_API_KEY,
});


export const getAIResponse = () => {
    model.invoke("who is the goat of football in one word?").then((response) => {
        console.log(response.text);
    })
}
