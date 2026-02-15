
import { GoogleGenAI } from "@google/genai";

/**
 * Fetches AI-generated food advice based on the product name.
 * Uses Gemini 3 Flash Preview for efficient text generation.
 * Specifically requests output in Bengali for this theme.
 */
export const getAIFoodAdvice = async (productName: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a short 2-sentence health benefit and a quick cooking tip for ${productName}, emphasizing organic qualities. Please provide the response strictly in Bengali language.`,
      config: {
        temperature: 0.7,
      }
    });
    return response.text || "কোনো পরামর্শ পাওয়া যায়নি।";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "এই মুহূর্তে এআই পরামর্শ লোড করা সম্ভব হচ্ছে না।";
  }
};
