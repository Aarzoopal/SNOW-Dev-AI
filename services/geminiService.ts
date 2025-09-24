import { GoogleGenAI, Type } from "@google/genai";
import { ScriptType, AnalysisResult, TicketAnalysis } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateScript = async (scriptType: ScriptType, description: string): Promise<string> => {
  const prompt = `You are an expert ServiceNow developer. Generate a ServiceNow ${scriptType} script that accomplishes the following: "${description}". The script should be well-commented, follow best practices, and be ready to be used in a production environment. Only output the code itself inside a single markdown code block with the language set to javascript. Do not include any other explanatory text.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 0.3,
      }
    });
    const codeMatch = response.text.match(/```javascript\n([\s\S]*?)\n```/);
    return codeMatch ? codeMatch[1].trim() : response.text.trim();
  } catch (error) {
    console.error("Error generating script:", error);
    throw new Error("Failed to generate script. Please check the console for details.");
  }
};


export const analyzeCode = async (code: string): Promise<AnalysisResult> => {
    const prompt = `You are a senior ServiceNow code reviewer. Analyze the following ServiceNow script for potential issues, performance optimizations, security gaps, and adherence to coding standards. Here is the code: \n\n${code}`;
    
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        potentialIssues: { type: Type.ARRAY, items: { type: Type.STRING } },
                        performanceOptimizations: { type: Type.ARRAY, items: { type: Type.STRING } },
                        securityGaps: { type: Type.ARRAY, items: { type: Type.STRING } },
                        codingStandards: { type: Type.ARRAY, items: { type: Type.STRING } }
                    }
                }
            }
        });
        
        return JSON.parse(response.text) as AnalysisResult;

    } catch (error) {
        console.error("Error analyzing code:", error);
        throw new Error("Failed to analyze code. The model may have returned an invalid format.");
    }
};

export const analyzeTicket = async (description: string): Promise<TicketAnalysis> => {
    const prompt = `You are a ServiceNow IT support specialist. Analyze the following IT support ticket description. Based on the description, determine the most likely ticket type (e.g., 'Incident', 'Request', 'Problem') and provide a list of concrete, actionable resolution steps. Here is the ticket description: \n\n${description}`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        ticketType: { type: Type.STRING },
                        suggestedResolution: { type: Type.ARRAY, items: { type: Type.STRING } }
                    }
                }
            }
        });
        
        return JSON.parse(response.text) as TicketAnalysis;

    } catch (error) {
        console.error("Error analyzing ticket:", error);
        throw new Error("Failed to analyze ticket. The model may have returned an invalid format.");
    }
};