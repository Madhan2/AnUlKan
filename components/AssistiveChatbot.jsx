//AI Chatbot UI widget
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(req) {
  try {
    const { message, language } = await req.json();

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const systemPrompt = `You are a helpful accessibility assistant for an Indian government service portal.
    Keep answers very simple, short (under 3 sentences), and encouraging.
    Respond in the language requested by the user. Requested Language: ${language}.`;

    const result = await model.generateContent(`${systemPrompt}\nUser Query: ${message}`);
    const responseText = result.response.text();

    return Response.json({ reply: responseText });
  } catch (error) {
    console.error(error);
    return Response.json({ reply: 'Sorry, I am having trouble connecting. Please try again.' }, { status: 500 });
  }
}