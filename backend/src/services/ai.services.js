import { AIMessage, HumanMessage, SystemMessage } from "@langchain/core/messages";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatMistralAI } from "@langchain/mistralai";

const Geminimodel = new ChatGoogleGenerativeAI({
  model: "gemini-3.1-flash-lite",
  apiKey: process.env.GOOGLE_API_KEY,
});



const Mistralmodel = new ChatMistralAI({
  model: "mistral-small-latest",
  apiKey: process.env.MISTRAL_API,
});

export async function generateMessage(messages) {
  const response = await Geminimodel.invoke(messages.map((msg) => {
    if (msg.role == "user") {
      return new HumanMessage(msg.content)
    } else if (msg.role == "ai") {
      return new AIMessage(msg.content);
    }
  }));

  return response.text;
}

export async function generateTitle(message) {
  const response = await Mistralmodel.invoke([
    new SystemMessage (`You are a title generator. Given a user's message, generate a short, descriptive title that summarizes its main topic or intent.
`),
    new HumanMessage(
      `
      Generate a title for the chat conversation :
      "${message}"
      `
    )
  ])
  
  return response.text;
}