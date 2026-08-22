import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = process.env.GEMINI_API_KEY || '';
const genAI = new GoogleGenerativeAI(apiKey);

export async function POST(req) {
  try {
    const { message, language } = await req.json();

    if (!apiKey) {
      return Response.json({ reply: "AI key is not configured, but I can help you complete the form manually!" });
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const systemPrompt = `You are an accessible, empathetic AI helper for an inclusive Indian government portal.
    Keep answers under 3 short sentences. Speak clearly using easy language.
    Respond in the requested language tag: ${language}.`;

    const result = await model.generateContent(`${systemPrompt}\nUser Question: ${message}`);
    const replyText = result.response.text();

    return Response.json({ reply: replyText });
  } catch (err) {
    console.error('Gemini API Error:', err);
    return Response.json({ reply: "Sorry, I encountered an issue. Please try again." }, { status: 500 });
  }
}