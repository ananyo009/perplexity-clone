import { AIMessage, HumanMessage, SystemMessage } from "@langchain/core/messages";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatMistralAI } from "@langchain/mistralai";
import sendEmail from "./email.services.js"
import { createAgent } from "langchain";
import * as z from "zod";
import { tool } from "langchain";
import { searchInternet } from "./search.services.js";

const Geminimodel = new ChatGoogleGenerativeAI({
  model: "gemini-3.1-flash-lite",
  apiKey: process.env.GOOGLE_API_KEY,
});



const Mistralmodel = new ChatMistralAI({
  model: "mistral-small-latest",
  apiKey: process.env.MISTRAL_API,
});

const emailTool = tool(sendEmail, {
  name: "emailTool",
  description: "Send email to the consumer.",
  schema: z.object({
    to: z.string().describe("the email of user to whom email is sent"),
    subject: z.string().describe("subject on which email is to be sent"),
    html: z.string().describe("html content for email"),
  }),
});

const Searchtool = tool(
  searchInternet,
  {
    name: "searchtool",
    description: "for searching over the internet for relevant data",
    schema: z.object({
      query:z.string().describe("the query sent by the user")
    })
  }
)

const agent = createAgent({
  model: Geminimodel,
  tools:[emailTool,Searchtool]
})

export async function generateMessage(messages) {
  const response = await agent.invoke({
    messages: messages.map((msg) => {
      if (msg.role == "user") {
        return new HumanMessage(msg.content)
      } else if (msg.role == "ai") {
        return new AIMessage(msg.content);
      }
        throw new Error(`Unhandled message role: ${msg.role}`);
    })
   
  });

   const lastMessage = response.messages[response.messages.length - 1];
   return lastMessage.content;

  // return response.text;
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