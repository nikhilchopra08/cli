import "dotenv/config";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

async function listModels() {
  const models = await genAI.getGenerativeModel({ model: "gemini-pro" }); // Dummy model to get list
  // Wait, the SDK doesn't have a direct listModels method on the client instance the same way Python does.
  // We use the REST API or the generativeAI object's fetch method.
  
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`);
  const data = await response.json();
  console.log(JSON.stringify(data, null, 2));
}

listModels().catch(console.error);
