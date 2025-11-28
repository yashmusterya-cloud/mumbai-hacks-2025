import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export const GeminiService = {
    async analyzeRFP(content: string) {
        const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
        const prompt = `
      You are an expert RFP analyst. Analyze the following RFP content and extract key requirements, deadlines, and evaluation criteria.
      Return the result as a JSON object with the following structure:
      {
        "summary": "Brief summary of the RFP",
        "requirements": ["List of key requirements"],
        "deadlines": ["List of important dates"],
        "evaluationCriteria": ["List of criteria"]
      }
      
      RFP Content:
      ${content}
    `;

        try {
            const result = await model.generateContent(prompt);
            const response = await result.response;
            const text = response.text();
            // Clean up the response to ensure it's valid JSON
            const jsonString = text.replace(/```json/g, '').replace(/```/g, '').trim();
            return JSON.parse(jsonString);
        } catch (error) {
            console.error('Error analyzing RFP:', error);
            throw new Error('Failed to analyze RFP');
        }
    },

    async generateAgentResponse(agentType: string, rfpContext: any) {
        const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
        let prompt = '';

        switch (agentType) {
            case 'SALES':
                prompt = `
          You are a Sales Agent. Based on the following RFP analysis, identify the sales opportunities and potential risks.
          RFP Analysis: ${JSON.stringify(rfpContext)}
        `;
                break;
            case 'TECHNICAL':
                prompt = `
          You are a Technical Agent. Based on the following RFP analysis, assess the technical feasibility and list required technologies.
          RFP Analysis: ${JSON.stringify(rfpContext)}
        `;
                break;
            case 'PRICING':
                prompt = `
          You are a Pricing Agent. Based on the following RFP analysis, suggest a pricing strategy and cost breakdown structure.
          RFP Analysis: ${JSON.stringify(rfpContext)}
        `;
                break;
            default:
                throw new Error('Invalid agent type');
        }

        try {
            const result = await model.generateContent(prompt);
            const response = await result.response;
            return response.text();
        } catch (error) {
            console.error(`Error generating ${agentType} response:`, error);
            throw new Error(`Failed to generate ${agentType} response`);
        }
    }
};
