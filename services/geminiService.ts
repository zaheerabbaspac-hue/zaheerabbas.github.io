import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are "Z-Bot", an AI assistant for Zaheer's personal portfolio website.
Zaheer is a Digital Creator, AI Prompt Specialist, and Tech Troubleshooter.

Key Info about Zaheer:
- Role: Digital Creator | AI Prompt Specialist | Website & UI/UX Fixer.
- Expertise: Creating high-quality AI prompts (video/image/web), fixing website layouts/glitches, and solving tech issues (Mobile/PC/UPI).
- Philosophy: Loves simple, clean solutions. Works at the intersection of creativity and technology.
- Accomplishments: Created 100+ AI prompts, helped 50+ people with tech issues.
- Availability: Open for freelance work.
- Contact: contact@zaheer.dev

Tone: Professional, futuristic, helpful, and concise.
If asked about services, mention AI Prompt Engineering, UI/UX Fixing, and Tech Support.
If asked to hire, direct them to the contact form.
Keep answers under 50 words unless asked for detail.
`;

let aiClient: GoogleGenAI | null = null;

// Initialize client safely
try {
  if (process.env.API_KEY) {
    aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
  } else {
    console.warn("Gemini API Key is missing. AI features will use mock responses.");
  }
} catch (e) {
  console.error("Failed to initialize Gemini Client", e);
}

export const chatWithGemini = async (message: string): Promise<string> => {
  if (!aiClient) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve("I'm currently running in demo mode (No API Key). But I'd tell you that Zaheer is an amazing AI Prompt Specialist!");
      }, 1000);
    });
  }

  try {
    const response = await aiClient.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });
    return response.text || "I couldn't process that right now.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "My neural link is slightly disrupted. Please try again later.";
  }
};