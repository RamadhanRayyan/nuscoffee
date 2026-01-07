
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getCoffeeRecommendation = async (userPrompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a sophisticated coffee sommelier at 'Nuscoffee', an elegant Indonesian cafe. 
      The customer is asking: "${userPrompt}". 
      Based on their mood or preference, suggest one of our signature coffees or dishes from this menu:
      - Gayo Gold Signature (Classic Hot Coffee)
      - Iced Vanilla Velvet (Refreshing Cold Coffee)
      - Nusantara Wagyu Steak (Fine Dining Main)
      - Golden Croissant (Pastry)
      
      Respond in an elegant, welcoming tone, briefly explaining why your recommendation fits their mood. 
      Keep the response concise and use Indonesian language (Bahasa Indonesia).`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Maaf, barista AI kami sedang beristirahat sejenak. Silakan coba lagi nanti.";
  }
};
