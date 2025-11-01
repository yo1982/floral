
import { GoogleGenAI } from "@google/genai";

// Assume process.env.API_KEY is configured in the environment
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("Gemini API key not found. AI features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const geminiService = {
  generateBouquetDescription: async (theme: string): Promise<string> => {
    if (!API_KEY) {
      return Promise.resolve("AI features are currently disabled. Please configure an API key.");
    }
    
    try {
      const prompt = `You are a world-class floral designer. Create a short, elegant, and appealing description (2-3 sentences) for a flower bouquet based on the following theme. Do not use markdown.

Theme: "${theme}"

Description:`;

      const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt,
          config: {
            temperature: 0.8,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 150,
          }
      });
      
      return response.text.trim();

    } catch (error) {
      console.error("Error generating bouquet description:", error);
      throw new Error("Failed to communicate with the Gemini API.");
    }
  },
};

export default geminiService;
