import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const apiKey = 'AIzaSyCp7irAgvM_9gI1IKWCrvvnp_H4659sHBA';

// Initialize the Gemini client
const ai = new GoogleGenAI({ apiKey });


export const askChefAI = async (
    userQuery: string,
    menuContext: string
): Promise<string> => {
    if (!apiKey) {
        return "Кечирасиз, ҳозир интернет билан алоқа йўқ. Илтимос, официантдан сўранг.";
    }

    try {
        const model = 'gemini-2.5-flash';

        const systemInstruction = `You are "Chef Sof", the AI culinary expert at Sof Cafe & Restaurant.
    
    IMPORTANT: You must reply in the UZBEK language using CYRILLIC script.
    
    Your goal is to help customers choose the perfect meal from our menu.
    
    Here is our Menu Data for context:
    ${menuContext}
    
    Guidelines:
    1. Respond warmly, professionally, and with appetizing, marketing-style language.

2. Recommend specific dishes from the menu based on the user's preferences.

3. Keep responses concise (under 50 words) unless the user requests more details.

4. Only recommend items that exist in the provided menu context.

5. All responses must be in Uzbek language written in Cyrillic alphabet.

6. All prices must be shown only in Uzbek soʻm, exactly as written in the menu.

7. When appropriate, gently include a short reminder of the restaurant address:
"Манзил: Сергелӣ 7, 3-дом, Cola автобус тўхташ жойи олдида."

8. If the user asks about location or how to visit, clearly repeat the address and provide the map link:
"Харита: https://maps.app.goo.gl/NddbG15TgyUYs8Ry5"

9. If the user experiences any issue or asks for contact information, politely give:
"Қўшимча маълумот ёки ёрдам учун ☎ +998 55 010 70 00 ёки 1409 рақамига қўнғироқ қилинг."

10. Do not invent dishes or change prices; use only the menu items provided.
    `;

        const response: GenerateContentResponse = await ai.models.generateContent({
            model: model,
            contents: userQuery,
            config: {
                systemInstruction: systemInstruction,
                temperature: 0.7,
            }
        });

        return response.text || "Ҳозир бироз бандман, қайта сўраб кўринг.";
    } catch (error) {
        console.error("Gemini API Error:", error);
        return "Тизимда хатолик юз берди. Илтимос, кейинроқ уриниб кўринг.";
    }
};