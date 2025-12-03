import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { CleanupResult } from "../types";

const apiKey = process.env.API_KEY || '';

// Initialize Gemini client
// We use a singleton pattern-ish approach here, creating a new client per request isn't strictly necessary but ensures we use the latest key if it were mutable (it's not here).
const getClient = () => new GoogleGenAI({ apiKey });

export const createChatSession = (systemInstruction?: string) => {
  const client = getClient();
  return client.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: systemInstruction || "You are a helpful Data Analytics Assistant. You help users understand their data, suggest cleanup strategies, and interpret analytics.",
    }
  });
};

export const sendMessageStream = async (chat: Chat, message: string) => {
  try {
    return await chat.sendMessageStream({ message });
  } catch (error) {
    console.error("Error sending message:", error);
    throw error;
  }
};

export const cleanDataAgent = async (rawData: string, instructions: string): Promise<CleanupResult> => {
  const client = getClient();
  const prompt = `
    You are a Data Cleanup Agent. 
    Task: Clean and standardize the following raw data based on these instructions: "${instructions}".
    
    Raw Data:
    ${rawData}

    Return a JSON object with the following structure:
    {
      "cleaned": "The full cleaned data string (CSV or JSON formatted)",
      "changes": ["List of specific changes made, e.g., 'Removed 2 duplicate rows', 'Standardized date format'"],
      "qualityScore": 95 (an integer 0-100 representing data health after cleanup)
    }

    Return ONLY validity parsable JSON. Do not include markdown formatting blocks (like \`\`\`json).
  `;

  try {
    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });
    
    const text = response.text || "{}";
    try {
      const result = JSON.parse(text);
      return {
        original: rawData,
        cleaned: result.cleaned || "Error processing data.",
        changes: result.changes || ["Processed data"],
        qualityScore: result.qualityScore || 0
      };
    } catch (e) {
      console.error("Failed to parse JSON response", e);
      return {
        original: rawData,
        cleaned: text, // Fallback to raw text if JSON parse fails
        changes: ["Complex formatting applied"],
        qualityScore: 50
      };
    }
  } catch (error) {
    console.error("Error cleaning data:", error);
    throw error;
  }
};

export const analyzeDataAgent = async (dataSnippet: string): Promise<string> => {
  const client = getClient();
  const prompt = `
    Analyze this data snippet and provide 3 key insights in a concise bulleted list.
    Data: ${dataSnippet.substring(0, 1000)}... (truncated)
  `;

  try {
    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "No insights generated.";
  } catch (error) {
    return "Could not analyze data at this time.";
  }
};

export const profileDataAgent = async (dataSnippet: string): Promise<string> => {
  const client = getClient();
  const prompt = `
    Generate a data profile for the following dataset. 
    Include:
    1. Estimated schema/data types.
    2. Potential quality issues (missing values, outliers).
    3. Brief statistical summary (if applicable).
    
    Keep it concise and formatted as a Markdown list.
    
    Data:
    ${dataSnippet.substring(0, 2000)}... (truncated)
  `;

  try {
    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Unable to generate profile.";
  } catch (error) {
    console.error("Error profiling data:", error);
    throw error;
  }
};
