
import { GoogleGenAI } from "@google/genai";
import { SignalPoint } from "../types";

export const analyzeSignal = async (data: SignalPoint[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const telemetry = data.slice(-30).map(p => ({
    ts: p.time,
    in: p.ingress.toFixed(2),
    out: p.egress.toFixed(2),
    t: p.threatLevel.toFixed(2)
  }));

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `You are a Senior SOC Analyst. Analyze this network telemetry for a multi-national corporation.
    Telemetry: ${JSON.stringify(telemetry)}.
    Threshold: 0.75. 
    Identify if there is a DDoS, Data Exfiltration, or APT (Advanced Persistent Threat) pattern.
    Provide a 2-sentence executive summary including the 'Immediate Action' required.`,
    config: {
      temperature: 0.4,
      maxOutputTokens: 500,
      thinkingConfig: { thinkingBudget: 250 },
    }
  });

  return response.text;
};
