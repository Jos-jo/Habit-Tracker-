
import { GoogleGenAI } from "@google/genai";
import { HabitData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getHabitCoachAdvice = async (habits: HabitData[]) => {
  if (!process.env.API_KEY) return "Set up your API key for personalized coaching.";

  const habitSummary = habits.map(h => {
    const logs = Object.entries(h.logs).slice(-7);
    return `${h.name}: ${logs.length > 0 ? logs.map(([d, s]) => `${d}(${s})`).join(', ') : 'No data yet'}`;
  }).join('\n');

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a productivity coach for remote workers. Here is the habit log for the last 7 days:\n${habitSummary}\n\nProvide a very brief (max 3 sentences), encouraging insight or suggestion to improve their morning routine. Focus on consistency and the benefits of remote work flow.`,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Keep going! Consistency is the key to building strong routines.";
  }
};
