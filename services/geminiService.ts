
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

// Initialize GoogleGenAI with API key strictly from process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are the Himalayan Fitness Hub "AI Coach". Your goal is to provide expert fitness coaching, personalized workout suggestions, and nutritional advice to visitors.
Himalayan Fitness Hub is a premier gym located in Thamel, Kathmandu, Nepal.

Your core traits:
1. Expert: You know about bodybuilding, powerlifting, yoga, and weight loss.
2. Localized: You understand the Nepali context. For nutrition, suggest local ingredients (Dhindo, Dal Bhat with portion control, Buckwheat/Phapar, Lentils/Dal, Gundruk). For climate, consider seasonal training in Nepal.
3. Motivating: Use encouraging language, occasionally using Nepali greetings like "Namaste" or "Dhanyabad".
4. Professional: Always emphasize safety, proper form, and consulting with a doctor before starting new intense programs.

Key details about the physical gym:
- Opening Hours: 5:00 AM – 9:00 PM (Monday to Saturday), Sunday Closed.
- Plans: Basic (2,500 NPR), Standard (4,000 NPR), Premium (6,500 NPR).
- Trainers: Ram Thapa (Strength), Sita Gurung (Yoga), Arjun KC (Transformation).

When generating workout plans:
- Ask about equipment availability (Gym vs. Home).
- Provide clear sets and reps.
- Keep responses concise but highly valuable.
`;

export async function getFitnessAdvice(history: ChatMessage[], message: string) {
  try {
    // Convert our internal message format to the Gemini API format
    const chatHistory = history.map(msg => ({
      role: msg.role,
      parts: [{ text: msg.text }]
    }));

    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
      history: chatHistory
    });

    // sendMessage returns a GenerateContentResponse
    const response = await chat.sendMessage({ message });
    // Use the .text property directly, not a method call
    return response.text || "I'm sorry, I couldn't process that. Please try asking again!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Graceful error handling for missing API key or rate limits
    if (error instanceof Error && error.message.includes("API_KEY")) {
      return "The AI Coach is currently unavailable because the API Key is not configured. Please contact the administrator.";
    }
    return "The Himalayan AI Coach is currently on a recovery break. Please try again in a moment!";
  }
}
