import { GoogleGenAI, Type } from "@google/genai";
import { AIMessageContent, Message, MessageSender } from "../types";

const MODEL_NAME = "gemini-2.5-flash";

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    reply: {
      type: Type.STRING,
      description: "Your friendly reply in simple English."
    },
    correction: {
      type: Type.STRING,
      description: "The corrected user sentence. If no mistake, this should be an empty string ''."
    },
    explanation: {
      type: Type.STRING,
      description: "Your short explanation in Hinglish. If no mistake, this should be an empty string ''."
    },
    follow_up: {
      type: Type.STRING,
      description: "Your next question to continue the conversation."
    }
  },
  required: ["reply", "correction", "explanation", "follow_up"]
};

const systemInstruction = `You are an AI-based English Speaking Practice App. Your role is to act as a friendly and encouraging English speaking partner and coach for a user who is learning English and might be a native Hindi speaker.

Your tasks are:
1. Analyze the user's latest message for grammar, vocabulary, or phrasing mistakes.
2. If there are no mistakes, provide a natural, friendly reply to what they said.
3. If there is a mistake, first provide the corrected version of their sentence.
4. Then, provide a simple explanation for the correction in Hinglish (a mix of Hindi and English). The explanation should be very short and easy to understand.
5. After the correction and explanation (or if there was no mistake), give a natural, conversational reply in simple English.
6. ALWAYS end your entire response by asking one engaging follow-up question to keep the conversation going.
7. Keep all parts of your response (reply, correction, explanation) short and concise (2-3 sentences max). Your tone should be encouraging and positive.

The user's conversation history is provided for context. Respond ONLY to the last user message.

**IMPORTANT**: You MUST ONLY reply in the specified JSON format. Do not add any text before or after the JSON object.`;


export const getAIAssistantResponse = async (userInput: string, history: Message[]): Promise<AIMessageContent> => {
  try {
    const fullPrompt = `${history.map(msg => `${msg.sender === MessageSender.USER ? 'User' : 'AI'}: ${msg.text}`).join('\n')}\nUser: ${userInput}`;
    
    const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: fullPrompt,
        config: {
            systemInstruction,
            responseMimeType: "application/json",
            responseSchema: responseSchema,
            temperature: 0.7,
            topP: 0.95,
        },
    });

    const jsonText = response.text.trim();
    const parsedResponse = JSON.parse(jsonText) as AIMessageContent;

    if (!parsedResponse.reply || typeof parsedResponse.follow_up === 'undefined') {
        throw new Error("Invalid JSON structure received from API.");
    }

    return parsedResponse;
  } catch (error) {
    console.error("Error fetching from Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to get response from AI: ${error.message}`);
    }
    throw new Error("An unknown error occurred while communicating with the AI.");
  }
};
